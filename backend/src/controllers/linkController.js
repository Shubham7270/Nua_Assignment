const File = require("../models/File");
const ShareLink = require("../models/ShareLink");
const generateToken = require("../utils/generateToken");

exports.createShareLink = async (req, res) => {
  console.log("FRONTEND_URL =>", process.env.FRONTEND_URL);

  const { fileId } = req.params;
  const { expiresAt } = req.body;

  const file = await File.findById(fileId);
  if (!file) {
    return res.status(404).json({ message: "File not found" });
  }

  // Only owner can create link
  if (file.owner.toString() !== req.userId) {
    return res.status(403).json({ message: "Not authorized" });
  }

  const token = generateToken();

  const shareLink = await ShareLink.create({
    file: fileId,
    token,
    expiresAt,
  });

  res.status(201).json({
    link: `${process.env.FRONTEND_URL}/shared/${token}`,
    expiresAt,
  });
};

exports.accessViaLink = async (req, res) => {
  const { token } = req.params;

  const shareLink = await ShareLink.findOne({ token }).populate("file");
  if (!shareLink) {
    return res.status(404).json({ message: "Invalid link" });
  }

  if (shareLink.expiresAt < new Date()) {
    return res.status(410).json({ message: "Link expired" });
  }

  // User must be logged in (auth middleware already ran)
  res.json(shareLink.file);
};
