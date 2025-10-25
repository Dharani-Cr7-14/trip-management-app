import mongoose from "mongoose";

const enrollmentSchema = new mongoose.Schema({
  userId: String,
  tripId: String,
  name: String,
  email: String,
  date: String,
  preference: String,
});

export default mongoose.model("Enrollment", enrollmentSchema);
