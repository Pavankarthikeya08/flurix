import { CloudinaryStorage } from "multer-storage-cloudinary";
import multer from "multer";
import cloudinary from "./cloud.js";

const storage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: {
    folder: "database2",
    resource_type: "raw",   // important for PDFs, PPTs, CSVs
    public_id: (req, file) => {
      const baseName = file.originalname
        .substring(0, file.originalname.lastIndexOf('.'))
        .replace(/[^a-zA-Z0-9-_]/g, '_');
      const timestamp = new Date()
        .toISOString()
        .replace(/T/, '_')
        .replace(/:/g, '-')
        .replace(/\..+/, '');
      return `${baseName}_${timestamp}`;
    },
  },
});

const upload = multer({ storage });
export default upload;
