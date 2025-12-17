const express = require("express");
const auth = require("../middleware/auth");
const { shareWithUsers } = require("../controllers/shareController");

const router = express.Router();

router.post("/file/:fileId", auth, shareWithUsers);

module.exports = router;
