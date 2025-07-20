

const User = require("../models/User");

const checkPremiumExpiry = async (req, res, next) => {
  try {
    const firebaseUid = req.params.id; // You should get this from a decoded JWT
    const user = await User.findOne({ fitebaseUserID: firebaseUid });

    if (!user) return res.status(404).json({ message: "User not found" });

    const now = Date.now();
    if (user.premiumStatus && user.premiumTaken < now) {
      user.premiumStatus = false;
      user.premiumTaken = null;
      await user.save();
      console.log(`User ${user.email}'s premium expired during API call`);
    }

    req.user = user; // Attach updated user to request
    next();
  } catch (error) {
    console.error("Premium check error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = checkPremiumExpiry;
