import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: String,
  enrolledTrips: [{ type: mongoose.Schema.Types.ObjectId, ref: "Trip" }]
});

export default mongoose.model("User", userSchema);
