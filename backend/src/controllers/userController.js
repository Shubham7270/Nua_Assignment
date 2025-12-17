const User = require("../models/User");

exports.getUsersByEmails = async (req, res) => {
  const { emails } = req.body;

  const users = await User.find({
    email: { $in: emails },
  }).select("_id email");

  res.json(users);
};
