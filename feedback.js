const express = require("express");
const Feedback = require("../models/Feedback");

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const name = typeof req.body.name === "string" ? req.body.name.trim() : "";
    const rating = Number(req.body.rating);

    if (!name || name.length > 60) {
      return res.status(400).json({ message: "Please enter a name (up to 60 characters)." });
    }
    if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
      return res.status(400).json({ message: "Please select a rating from 1 to 5 stars." });
    }

    await Feedback.create({ name, rating });
    return res.status(201).json({ message: "Thank you! Your feedback has been submitted." });
  } catch (error) {
    console.error("Feedback submission failed:", error.message);
    return res.status(500).json({ message: "Something went wrong. Please try again." });
  }
});

module.exports = router;
