import Booking from "../models/Booking.js";

/**
 * GET /api/bookings/slots?date=YYYY-MM-DD
 */
export async function getSlotsForDate(req, res) {
  try {
    const { date } = req.query;
    if (!date) return res.status(400).json({ error: "date required (YYYY-MM-DD)" });

    const bookings = await Booking.find({ date }).select("timeSlot -_id").lean();
    const booked = bookings.map(b => b.timeSlot);
    return res.json({ booked });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Server error" });
  }
}

/**
 * POST /api/bookings
 * body: { name, email, phone, service, date, timeSlot, notes }
 */
export async function createBooking(req, res) {
  try {
    const { name, email, phone, service, date, timeSlot, notes } = req.body;
    if (!name || !email || !date || !timeSlot) {
      return res.status(400).json({ error: "name, email, date and timeSlot required" });
    }

    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
      return res.status(400).json({ error: "date must be YYYY-MM-DD" });
    }

    // check existing (best-effort before save)
    const exists = await Booking.findOne({ date, timeSlot }).exec();
    if (exists) {
      return res.status(409).json({ error: "Selected time slot already booked" });
    }

    const booking = new Booking({ name, email, phone, service, date, timeSlot, notes });
    await booking.save();

    // OPTIONAL: send email/whatsapp here

    return res.status(201).json({ success: true, booking });
  } catch (err) {
    // handle unique index race condition
    if (err.code === 11000) {
      return res.status(409).json({ error: "Selected slot already booked" });
    }
    console.error(err);
    return res.status(500).json({ error: "Server error" });
  }
}

/** optional admin list */
export async function getBookings(req, res) {
  try {
    const bookings = await Booking.find().sort({ date: 1, timeSlot: 1 }).limit(1000).lean();
    res.json({ bookings });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "server error" });
  }
}
