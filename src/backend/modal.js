import mongoose from 'mongoose';
const { Schema, model } = mongoose;

function generateUniqueId() {
  return Math.floor(100000 + Math.random() * 900000).toString(); // 6-digit string
}

const fileSchema = new Schema({
  id: {
    type: String,
    unique: true,
    default: generateUniqueId, // auto-generate 6-digit ID
  },
  url: {
    type: String,
    required: true
  },
  public_id: {
    type: String,
    required: true
  },
  originalName: {      // <-- add this
    type: String,
    required: true
  },
  expiresAt: {
    type: Date,
    required: true
  }
});

// TTL index so Mongo deletes the file record automatically
fileSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

const FileModel = model('Data2', fileSchema, 'data2');

export default FileModel;


