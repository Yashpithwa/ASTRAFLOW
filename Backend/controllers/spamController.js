import axios from "axios";
import User from "../models/User.js"; // make sure you have User model

export const SpamCheck = async (req, res) => {
  try {
    const { text, userId } = req.body;

    if (!text) return res.status(400).json({ message: "Text is required" });
    if (!userId) return res.status(400).json({ message: "User ID is required" });

    // Fetch user
    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ message: "User not found" });
    if ((user.points || 0) < 5) return res.status(400).json({ message: "Not enough points" });

    // Deduct 5 points
    user.points = user.points - 5;
    await user.save();

    // Call spam check model
    const response = await axios.post("http://127.0.0.1:7000/predict", { text });

    res.json({
      ...response.data,
      pointsLeft: user.points, // send remaining points to frontend
    });
  } catch (err) {
    console.log("Error:", err.message);
    res.status(500).json({ message: "Failed to check spam" });
  }
};
