import express from "express";
import { getSlotsForDate, createBooking, getBookings } from "../controllers/bookingController.js";

const router = express.Router();

router.get("/slots", getSlotsForDate);
router.post("/", createBooking);
router.get("/", getBookings); // optional admin list

export default router;
