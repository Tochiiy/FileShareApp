import multer from "multer";

const storage = multer.memoryStorage();

const fileFilter = (req, file, cb) => {
    //  list of all document MIME types
    const allowedMimeTypes = [
        // PDFs
        "application/pdf",
        
        // Plain Text
        "text/plain",
        
        // Microsoft Word (.doc and .docx)
        "application/msword",
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
        
        // Microsoft Excel (.xls and .xlsx)
        "application/vnd.ms-excel",
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        
        // Microsoft PowerPoint (.ppt and .pptx)
        "application/vnd.ms-powerpoint",
        "application/vnd.openxmlformats-officedocument.presentationml.presentation",
        
        // OpenDocument formats (LibreOffice / OpenOffice)
        "application/vnd.oasis.opendocument.text",        // .odt
        "application/vnd.oasis.opendocument.spreadsheet", // .ods
        "application/vnd.oasis.opendocument.presentation" // .odp
    ];

    if (allowedMimeTypes.includes(file.mimetype)) {
        cb(null, true); // Accept the document
    } else {
        cb(new Error("Invalid file type. Only document files (PDF, DOCX, XLSX, TXT, etc.) are allowed!"), false);
    }
};

export const upload = multer({ 
    storage: storage,
    fileFilter: fileFilter,
    limits: {
        fileSize: 10 * 1024 * 1024 // Bumping limit to 10MB since documents can be large
    }
});