import { useState } from "react";

const DeleteModal = ({ isOpen, onClose, onConfirm }) => {
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Handle closing and resetting the state
  const handleClose = () => {
    setCode("");
    setError("");
    onClose();
  };

  const handleDelete = async () => {
    if (!code.trim()) {
      setError("Please enter the verification code.");
      return;
    }

    setLoading(true);
    setError(""); 

    try {
      
      await onConfirm(code);
      handleClose(); // Close and reset if successful
    } catch (err) {
      
      setError(err.message || "Invalid code or deletion failed.");
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md">
        <h3 className="text-lg font-bold mb-2">Confirm Deletion</h3>
        <p className="text-sm text-gray-600 mb-4">
          A verification code has been sent to your email. Please enter it below
          to securely delete this file.
        </p>

        {/* Input for the Nodemailer code */}
        <div className="mb-4">
          <label
            htmlFor="verificationCode"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Verification Code
          </label>
          <input
            id="verificationCode"
            type="text"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="Enter 6-digit code"
            className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-red-500"
            disabled={loading}
          />

          {/* Error Message Display */}
          {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
        </div>

        <div className="flex justify-end space-x-2">
          <button
            onClick={handleClose}
            className="px-4 py-2 bg-gray-200 text-gray-700 rounded hover:bg-gray-300 transition-colors"
            disabled={loading}
          >
            Cancel
          </button>
          <button
            onClick={handleDelete}
            className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition-colors disabled:opacity-50"
            disabled={loading || !code.trim()}
          >
            {loading ? "Verifying..." : "Delete File"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeleteModal;
