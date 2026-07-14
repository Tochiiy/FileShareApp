import axios from "axios";

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api/files";

// Fetch all metadata documents
export const getAllFiles = async () => {
  const response = await axios.get(`${API_BASE_URL}`);
  return response.data.files;
};

// Process the multipart form upload
export const uploadFile = async (file, email) => {
  const formData = new FormData();
  formData.append("file", file);
  formData.append("email", email);
  const response = await axios.post(`${API_BASE_URL}/upload`, formData);
  return response.data;
};

// Send deletion payload
export const deleteFile = async (id, code) => {
  const response = await axios.delete(`${API_BASE_URL}/delete/${id}`, {
    data: { code },
  });
  return response.data;
};

// Point window at download proxy
export const downloadFile = (id) => {
  window.open(`${API_BASE_URL}/download/${id}`, "_blank");
};
