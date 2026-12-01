const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/auth');
const { handleSingleUpload } = require('../middleware/upload');

router.post('/', authMiddleware, handleSingleUpload('file'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ success: false, message: 'No file uploaded. Attach a file using field name "file".' });
  }
  const fileUrl = `${req.protocol}://${req.get('host')}/uploads/${req.file.filename}`;
  return res.status(201).json({
    success: true,
    message: 'File uploaded successfully.',
    file_url: fileUrl,
    filename: req.file.filename,
    original_name: req.file.originalname,
    mimetype: req.file.mimetype,
    size: req.file.size,
  });
});

module.exports = router;
