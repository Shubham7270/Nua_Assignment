const File = require("../models/File");
const FileShare = require("../models/FileShare");
const User = require("../models/User");

exports.shareWithUsers = async (req, res) => {
  //   console.log("req.userId:", req.userId);

  const { fileId } = req.params;
  const { userIds, expiresAt } = req.body;

  // Check file exists
  const file = await File.findById(fileId);
  if (!file) {
    return res.status(404).json({ message: "File not found" });
  }

  // Only owner can share
  if (file.owner.toString() !== req.userId) {
    return res.status(403).json({ message: "Not authorized" });
  }

  // Validate users
  const users = await User.find({ _id: { $in: userIds } });
  if (users.length !== userIds.length) {
    return res.status(400).json({ message: "One or more users invalid" });
  }

  // Create share records
  const shares = await Promise.all(
    userIds.map((userId) =>
      FileShare.create({
        file: fileId,
        sharedWith: userId,
        expiresAt: expiresAt || null,
      })
    )
  );

  res.status(201).json(shares);
};

exports.getSharedWithMe = async (req, res) => {
  const shares = await FileShare.find({
    sharedWith: req.userId,
    $or: [{ expiresAt: null }, { expiresAt: { $gt: new Date() } }],
  }).populate("file");

  const files = shares.map((share) => share.file);
  res.json(files);
};
