const File = require("../models/File");
const FileShare = require("../models/FileShare");
const ShareLink = require("../models/ShareLink");
const path = require("path");

exports.uploadfile = async (req, res) => {
  const files = req.files;

  const savedFiles = await Promise.all(
    files.map((file) =>
      File.create({
        owner: req.userId,
        filename: file.originalname,
        originalname: file.originalname,
        mimetype: file.mimetype,
        size: file.size,
        path: file.path,
      })
    )
  );
  res.status(201).json({ files: savedFiles });
};

exports.getFiles = async (req, res) => {
  const files = await File.find({ owner: req.userId });
  res.status(200).json({ files });
};

exports.downloadFile = async (req, res) => {
  const { fileId } = req.params;
  const { token } = req.query;

  const file = await File.findById(fileId);
  if (!file) {
    return res.status(404).json({ message: "File not found" });
  }

  let isAuthorized = false;

  // 1️⃣ Owner check
  if (file.owner.toString() === req.userId) {
    isAuthorized = true;
  }

  // 2️⃣ Shared user check
  if (!isAuthorized) {
    const shared = await FileShare.findOne({
      file: fileId,
      sharedWith: req.userId,
      $or: [{ expiresAt: null }, { expiresAt: { $gt: new Date() } }],
    });

    if (shared) isAuthorized = true;
  }

  //  Share link check
  if (!isAuthorized && token) {
    const shareLink = await ShareLink.findOne({
      token,
      file: fileId,
      expiresAt: { $gt: new Date() },
    });

    if (shareLink) isAuthorized = true;
  }

  if (!isAuthorized) {
    return res.status(403).json({ message: "Access denied" });
  }

  const filePath = path.resolve(file.path);
  res.download(filePath, file.originalname);
};
