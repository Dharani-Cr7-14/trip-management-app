import express from "express";
import Trip from "../models/Trip.js";
import Enrollment from "../models/Enrollment.js";

const router = express.Router();

// Get all trips
router.get("/", async (req, res) => {
  const trips = await Trip.find();
  res.json(trips);
});

// Create a new trip (for adding sample data)
router.post("/", async (req, res) => {
  try {
    const trip = new Trip(req.body);
    await trip.save();
    res.json({ message: "Trip created successfully", trip });
  } catch (err) {
    res.status(500).json({ message: "Error creating trip", error: err.message });
  }
});

// Enroll user for a trip
router.post("/enroll", async (req, res) => {
  try {
    const { userId, tripId, name, email, date, preference } = req.body;
    const enroll = new Enrollment({ userId, tripId, name, email, date, preference });
    await enroll.save();
    res.json({ message: "🎉 Enrollment successful!" });
  } catch (err) {
    res.status(500).json({ message: "Error enrolling for trip", error: err.message });
  }
});

// Rate a trip
router.post("/rate", async (req, res) => {
  try {
    const { tripId, rating } = req.body;
    const trip = await Trip.findById(tripId);
    if (!trip) return res.status(404).json({ message: "Trip not found" });

    trip.rating = ((trip.rating * trip.ratingsCount) + rating) / (trip.ratingsCount + 1);
    trip.ratingsCount += 1;
    await trip.save();

    res.json({ message: "⭐ Thanks for rating!", trip });
  } catch (err) {
    res.status(500).json({ message: "Error rating trip", error: err.message });
  }
});

export default router;
