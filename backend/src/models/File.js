const mongoose = require("mongoose");

const fileSchema = new mongoose.Schema(
  {
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
    filename: String,
    originalname: String,
    mimetype: String,
    size: Number,
    path: String,
  },
  { timestamps: true }
);

module.exports = mongoose.model("File", fileSchema);
