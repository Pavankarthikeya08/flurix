import React, { useState } from "react";

export const Fd = () => {
  const [fileId, setFileId] = useState("");
  const [error, setError] = useState("");

  const API_BASE = "http://localhost:3000"; // backend URL

  const downloadFile = () => {
    if (!fileId) return;
    window.open(`${API_BASE}/download/${fileId}`, "_blank");
  };

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white shadow-lg rounded-xl mt-10">
      <h2 className="text-2xl font-bold mb-4 text-center">Download a File</h2>

      <div className="flex gap-3">
        <input
          type="text"
          placeholder="Enter file ID"
          value={fileId}
          onChange={(e) => setFileId(e.target.value)}
          className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
        />
        <button
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
          onClick={downloadFile}
        >
          Download
        </button>
      </div>

      {error && <p className="text-red-600 mt-2">{error}</p>}
    </div>
  );
};
