import express from 'express';
import upload from './multer.js';
import FileModel from './modal.js'; // your Mongoose model

const router = express.Router();
// Upload file
// Upload route
router.post("/upload", upload.single("file"), async (req, res) => {
  try {
    const file = req.file;

    // Ensure unique 6-digit ID
    let fileId;
    do {
      fileId = Math.floor(100000 + Math.random() * 900000).toString();
    } while (await FileModel.findOne({ id: fileId }));

    const newFile = new FileModel({
  id: fileId,
  url: file.path,       // Cloudinary URL
  public_id: file.filename,
  originalName: file.originalname,  // <-- store original name with extension
  expiresAt: new Date(Date.now() + 10 * 60 * 1000)
});


    await newFile.save();
    res.json({ message: "File uploaded successfully", fileId });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

router.get("/download/:id", async (req, res) => {
  try {
    const record = await FileModel.findOne({ id: req.params.id });
    if (!record) return res.status(404).json({ error: "File not found or expired" });

    // Force download with original filename and extension
    const downloadName = record.originalName || record.id;
return res.redirect(`${record.url}?fl_attachment=${encodeURIComponent(downloadName)}`);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

export default router;
