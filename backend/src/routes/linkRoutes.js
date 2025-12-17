const express = require("express");
const auth = require("../middleware/auth");
const {
  createShareLink,
  accessViaLink,
} = require("../controllers/linkController");

const router = express.Router();

router.post("/file/:fileId", auth, createShareLink);
router.get("/:token", auth, accessViaLink);

module.exports = router;
