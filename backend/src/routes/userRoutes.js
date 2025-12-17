const express = require("express");
const auth = require("../middleware/auth");
const { getUsersByEmails } = require("../controllers/userController");

const router = express.Router();

router.post("/by-emails", auth, getUsersByEmails);

module.exports = router;
