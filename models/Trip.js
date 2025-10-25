import mongoose from "mongoose";

const tripSchema = new mongoose.Schema({
  title: String,
  description: String,
  location: String,
  duration: Number,
  rating: { type: Number, default: 0 },
  ratingsCount: { type: Number, default: 0 },
});

export default mongoose.model("Trip", tripSchema);
