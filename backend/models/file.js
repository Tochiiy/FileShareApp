import mongoose from "mongoose";

const fileSchema = new mongoose.Schema(
    {
        fileName: {
            type: String,
            required: true,
            trim: true
        },

        fileURL: {
            type: String,
            required: true
        },

        publicID: {
            type: String,
            required: true
        },

        fileType: {
            type: String,
            required: true,
            enum: ["image", "doc", "audio", "other", "pdf"]
        },

        fileSize: {
            
            type: Number, 
            required: true
        },
        
        // ADDED: Storing the uploader's email to track file ownership
        uploaderEmail: {
            type: String,
            required: true,
            trim: true,
            lowercase: true 
        },

        deleteCode: {
            type: String,
            required: true
        }
    },
    {
        // Enforces automatic 'createdAt' and 'updatedAt' tracking fields
        timestamps: true
    }
);


const File = mongoose.model("File", fileSchema);

export default File;