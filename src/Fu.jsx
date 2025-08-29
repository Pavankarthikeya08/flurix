import React, { useState, useRef } from "react";
import { QRCodeCanvas } from "qrcode.react";

export const Fu = () => {
  const [file, setFile] = useState(null);
  const [progress, setProgress] = useState(0);
  const [fileId, setFileId] = useState(null);
  const [error, setError] = useState("");
  const fileInputRef = useRef(null);

  const API_BASE = "http://localhost:3000"; // backend port

  const handleFileChange = (e) => setFile(e.target.files[0]);

  const handleUpload = async () => {
    if (!file) return setError("Please select a file first.");
    setProgress(0);
    setError("");
    setFileId(null);

    const formData = new FormData();
    formData.append("file", file);

    try {
      const response = await fetch(`${API_BASE}/upload`, {
        method: "POST",
        body: formData
      });

      if (!response.ok) throw new Error(await response.text() || "Upload failed");

      const data = await response.json();
      setFileId(data.fileId);
      setProgress(100);
    } catch (err) {
      console.error(err);
      setError(err.message);
      setProgress(0);
    }
  };

  const handleCopy = () => {
    if (!fileId) return;
    navigator.clipboard.writeText(fileId);
    alert("File ID copied!");
  };

  return (
    <div className="max-w-3xl mx-auto p-6 bg-white shadow-lg rounded-xl mt-10">
      <h2 className="text-2xl font-bold mb-4 text-center">Upload a File</h2>

      {/* File Drop Zone */}
      <div
        className="border-2 border-dashed p-6 rounded-lg text-center cursor-pointer hover:border-blue-500"
        onClick={() => fileInputRef.current.click()}
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => { e.preventDefault(); if (e.dataTransfer.files[0]) setFile(e.dataTransfer.files[0]); }}
      >
        <input type="file" className="hidden" ref={fileInputRef} onChange={handleFileChange} />
        {!file ? <p>Click or drag a file here to upload</p> : <p>{file.name}</p>}
      </div>

      {/* Upload Button */}
      <button className="mt-4 w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700" onClick={handleUpload}>
        Upload
      </button>

      {/* Progress */}
      {progress > 0 && progress < 100 && (
        <div className="mt-4 bg-gray-200 rounded-full h-3">
          <div className="bg-blue-600 h-3 transition-all" style={{ width: `${progress}%` }}></div>
        </div>
      )}

      {/* Success */}
      {progress === 100 && fileId && (
        <div className="mt-4 text-center">
          <p className="text-green-600 font-semibold">File uploaded successfully!</p>
          <div className="mt-2 flex justify-center gap-2">
            <input type="text" readOnly value={fileId} className="border px-2 py-1 rounded w-full max-w-xs text-center" />
            <button onClick={handleCopy} className="bg-gray-200 px-3 py-1 rounded hover:bg-gray-300">Copy</button>
          </div>
          <div className="mt-4 flex justify-center">
            <QRCodeCanvas value={fileId} size={128} />
          </div>
        </div>
      )}

      {/* Error */}
      {error && <p className="text-red-600 mt-4 font-semibold text-center">{error}</p>}
    </div>
  );
};
