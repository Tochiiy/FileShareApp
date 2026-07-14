import express from "express";
import {
  uploadFile,
  getFiles,
  downloadFile,
  deleteFile,
} from "../controller/__fileController.js";
import { upload } from "../middleware/__uploadmiddleware.js";

const router = express.Router();

router.post("/upload", upload.single("file"), uploadFile);

router.get("/", getFiles);

router.get("/download/:id", downloadFile);

router.delete("/delete/:id", deleteFile);

export default router;
