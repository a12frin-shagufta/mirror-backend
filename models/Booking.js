import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  phone: String,
  service: String,
  date: { type: String, required: true },      // store YYYY-MM-DD
  timeSlot: { type: String, required: true },  // e.g. "09:00-11:00"
  notes: String,
  paid: { type: Boolean, default: false },
  status: { type: String, default: "pending" }
}, { timestamps: true });

// unique index to prevent double-booking
bookingSchema.index({ date: 1, timeSlot: 1 }, { unique: true });

export default mongoose.model("Booking", bookingSchema);
