import formatFileSize from "../utils/formatFileSize";
import { FileText, Download, Trash } from "lucide-react";

const FileCard = ({ file, openModel, onDownload }) => {
  // Fallbacks in case your backend uses different property names
  const fileName =
    file.originalName || file.filename || file.name || "Unknown File";
  const fileSize = file.size ? formatFileSize(file.size) : "Unknown Size";
  const uploadDate = file.createdAt
    ? new Date(file.createdAt).toLocaleDateString()
    : "";

  return (
    <div className="flex items-center justify-between p-4 bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition-shadow mb-3">
      {/* File Icon and Details */}
      <div className="flex items-center space-x-4 overflow-hidden">
        <div className="p-3 bg-blue-50 text-blue-600 rounded-full flex-shrink-0">
          <FileText size={24} />
        </div>

        <div className="flex flex-col truncate">
          <span
            className="text-sm font-semibold text-gray-800 truncate"
            title={fileName}
          >
            {fileName}
          </span>
          <span className="text-xs text-gray-500">
            {fileSize} {uploadDate && `• ${uploadDate}`}
          </span>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex items-center space-x-2 ml-4 flex-shrink-0">
        <button
          onClick={() => onDownload(file._id)}
          className="p-2 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-full transition-colors"
          title="Download File"
        >
          <Download size={20} />
        </button>

        <button
          onClick={() => openModel(file._id)}
          className="p-2 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-full transition-colors"
          title="Delete File"
        >
          <Trash size={20} />
        </button>
      </div>
    </div>
  );
};

export default FileCard;
