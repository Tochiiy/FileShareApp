import { useState, useEffect } from "react";
import {
  uploadFile,
  getAllFiles,
  deleteFile,
  downloadFile,
} from "../services/FileService";

// Export the hook so other components can use it
export const useFiles = () => {
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [success, setSuccess] = useState(null);
  const [error, setError] = useState(null);

  const fetchFiles = async () => {
    setLoading(true);
    try {
      const data = await getAllFiles();
      setFiles(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Updated to accept 'file' and 'email' to match your FileService
  const handleUpload = async (file, email) => {
    try {
      setLoading(true);
      setSuccess(null);
      setError(null);

      const data = await uploadFile(file, email);

      setFiles((prevFiles) => [...prevFiles, data.file]);
      setSuccess(data.message);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (Id, code) => {
    try {
      setLoading(true);
      setSuccess(null);
      setError(null);

      const data = await deleteFile(Id, code);

      setFiles((prevFiles) => prevFiles.filter((file) => file._id !== Id));
      setSuccess(data.message);
    } catch (err) {
      setError(err.message || "Failed to delete file");
    } finally {
      setLoading(false);
    }
  };

  // Added a quick wrapper so your UI can trigger downloads easily
  const handleDownload = (Id) => {
    downloadFile(Id);
  };

  // Auto-clear success/error messages after 3 seconds
  useEffect(() => {
    if (success || error) {
      const timer = setTimeout(() => {
        setSuccess(null);
        setError(null);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [success, error]);

  // Fetch files on initial mount
  useEffect(() => {
    fetchFiles();
  }, []);

  // Return all necessary state and functions
  return {
    files,
    loading,
    success,
    error,
    fetchFiles,
    handleUpload,
    handleDelete,
    handleDownload,
  };
};
