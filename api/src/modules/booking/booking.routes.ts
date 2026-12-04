import { Router } from "express";

import { requireRole } from "../../middleware/require-role.ts";
import bookingController from "./booking.controller.ts";

export const bookingRouter = Router();

// PERM-004: only an authenticated Passenger may submit a booking. Staff
// cannot create bookings (BINV-018).
bookingRouter.post(
  "/",
  requireRole("PASSENGER"),
  bookingController.createBooking
);

// A Passenger may read only their own booking; Staff may read any booking.
// Ownership is enforced by the booking service, not the route.
bookingRouter.get(
  "/:bookingId",
  requireRole("PASSENGER", "OPERATOR", "ADMIN"),
  bookingController.getBooking
);
