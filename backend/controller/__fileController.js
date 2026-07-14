import axios from "axios";
import cloudinary from "../config/cloudinary.js";
import File from "../models/file.js";
import streamifier from "streamifier";
import nodemailer from "nodemailer";

const getFileType = (mimetype) => {
  if (!mimetype) return "other";
  if (mimetype.startsWith("image/")) return "image";
  if (mimetype.startsWith("application/pdf") || mimetype.startsWith("pdf"))
    return "pdf";
  return "other";
};

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

export const uploadFile = async (req, res) => {
  try {
    const file = req.file;
    const { email } = req.body;

    if (!file) {
      return res.status(400).json({ message: "No file uploaded" });
    }

    if (!email) {
      return res
        .status(400)
        .json({
          message:
            "Recipient email address is required to receive the deletion code",
        });
    }

    const { originalname, mimetype, buffer, size } = file;
    const fileType = getFileType(mimetype);

    const deleteCode = Math.floor(1000 + Math.random() * 9000).toString();

    const result = await new Promise((resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream(
        { resource_type: "auto" },
        (error, result) => {
          if (error) reject(error);
          else resolve(result);
        },
      );
      streamifier.createReadStream(buffer).pipe(stream);
    });

    const newFile = await File.create({
      fileName: originalname,
      fileURL: result.secure_url,
      publicID: result.public_id,
      fileType,
      fileSize: size,
      uploaderEmail: email,
      deleteCode,
    });

    const mailOptions = {
      from: `"Secure File Share" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: "🔑 Your File Deletion Secret Code",
      html: `
                <div style="font-family: sans-serif; padding: 20px; border: 1px solid #eee; border-radius: 5px;">
                    <h2>File Uploaded Successfully!</h2>
                    <p>Your file <strong>${originalname}</strong> has been hosted safely.</p>
                    <p>If you wish to remove this file in the future, use the secure PIN code below:</p>
                    <div style="font-size: 24px; font-weight: bold; background: #f4f4f4; padding: 10px; display: inline-block; letter-spacing: 2px; margin: 10px 0;">
                        ${deleteCode}
                    </div>
                    <p style="color: #777; font-size: 12px;">If you didn't request this upload, you can safely ignore this inbox alert.</p>
                </div>
            `,
    };

    await transporter.sendMail(mailOptions);

    return res.status(201).json({
      message:
        "File uploaded successfully! 🎉 The deletion PIN has been routed to your Gmail.",
      file: newFile,
    });
  } catch (error) {
    console.error("UPLOAD/EMAIL ERROR:", error);
    return res
      .status(500)
      .json({ message: "Upload or secure email routing failed ⛔" });
  }
};

export const getFiles = async (req, res) => {
  try {
    const files = await File.find().sort({ createdAt: -1 });
    return res.status(200).json({ files });
  } catch (error) {
    console.error("FETCH ERROR:", error);
    return res
      .status(500)
      .json({
        message: "There was a problem fetching files from the server 😔",
      });
  }
};

export const downloadFile = async (req, res) => {
  try {
    const { id } = req.params;
    const file = await File.findById(id);

    if (!file) {
      return res.status(404).json({ message: "Sorry ❌ file 🗃️ not found" });
    }

    const response = await axios.get(file.fileURL, { responseType: "stream" });
    res.setHeader(
      "Content-Disposition",
      `attachment; filename="${file.fileName}"`,
    );
    res.setHeader("Content-Type", "application/octet-stream");
    response.data.pipe(res);
  } catch (error) {
    console.error("DOWNLOAD ERROR:", error);
    return res.status(500).json({ message: "Download failed" });
  }
};

export const deleteFile = async (req, res) => {
  try {
    const { id } = req.params;
    const { code } = req.body;

    const file = await File.findById(id);

    if (!file) {
      return res.status(404).json({ message: "Sorry ❌ file 🗃️ not found" });
    }

    // Verified against the database record that was emailed earlier
    if (file.deleteCode && file.deleteCode !== code) {
      return res
        .status(403)
        .json({ message: "Unauthorized ⛔ Invalid deletion code" });
    }

    await cloudinary.uploader.destroy(file.publicID);
    await File.findByIdAndDelete(id);

    return res.status(200).json({ message: "File 🗃️ deleted successfully ✅" });
  } catch (error) {
    console.error("DELETE ERROR:", error);
    return res.status(500).json({ message: "Delete failed" });
  }
};
