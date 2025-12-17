const express = require("express");
const auth = require("../middleware/auth");
const upload = require("../utils/upload");
const {
  uploadfile,
  getFiles,
  downloadFile,
} = require("../controllers/fileController");
const { getSharedWithMe } = require("../controllers/shareController");

const router = express.Router();

router.post("/upload", auth, upload.array("files", 10), uploadfile);
router.get("/my", auth, getFiles);
router.get("/shared-with-me", auth, getSharedWithMe);
router.get("/download/:fileId", auth, downloadFile);

module.exports = router;
