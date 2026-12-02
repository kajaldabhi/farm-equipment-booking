// Import helper functions
const { readJsonBody, getObjectId, calculateBookingDays, sendJson } = require("../utils/helpers");
// Import Mongoose models
const Booking = require("../models/Booking");
const Equipment = require("../models/Equipment");
const User = require("../models/User");

// This function receives requests from server.js about bookings
async function handleBookingRoutes(req, res, path) {
  
  // ==========================================
  // ROUTE 1: USER CREATES A NEW BOOKING REQUEST
  // ==========================================
  if (req.method === "POST" && path === "/api/bookings") {
    const body = await readJsonBody(req);
    
    // Convert the user ID and equipment ID strings into proper ObjectIds
    const userId = getObjectId(String(body.userId || ""));
    const equipmentId = getObjectId(String(body.equipmentId || ""));
    
    // Read the start and end dates from the frontend form
    const startDate = String(body.startDate || "");
    const endDate = String(body.endDate || "");
    
    // Count how many days the user wants to rent it for
    const durationDays = calculateBookingDays(startDate, endDate);

    // Validate IDs
    if (!userId || !equipmentId) {
      sendJson(res, 400, { message: "Invalid user or equipment id" });
      return true;
    }

    // Validate dates
    if (!durationDays) {
      sendJson(res, 400, { message: "Please choose valid start and end dates" });
      return true;
    }

    // Logic Check: Don't allow bookings in the past
    const today = new Date();
    const todayText = new Date(Date.UTC(today.getFullYear(), today.getMonth(), today.getDate()))
      .toISOString()
      .slice(0, 10);
      
    if (startDate < todayText) {
      sendJson(res, 400, { message: "Start date cannot be in the past" });
      return true;
    }

    // Find the user and the equipment via Mongoose models
    const user = await User.findById(userId);
    const equipment = await Equipment.findById(equipmentId);

    if (!user) {
      sendJson(res, 404, { message: "User not found" });
      return true;
    }

    if (!equipment) {
      sendJson(res, 404, { message: "Equipment not found" });
      return true;
    }

    // If equipment is unavailable, reject
    if (!equipment.available) {
      sendJson(res, 409, { message: "This equipment is currently unavailable" });
      return true;
    }

    // Check for overlapping confirmed booking for this equipment
    const confirmedConflict = await Booking.findOne({
      equipmentId,
      status: "confirmed",
      startDate: { $lte: endDate },
      endDate: { $gte: startDate },
    });

    if (confirmedConflict) {
      sendJson(res, 409, {
        message: "This equipment is already confirmed for part of the selected dates",
      });
      return true;
    }

    // Total price calculation
    const totalPrice = durationDays * Number(equipment.pricePerDay);
    
    // Create new booking with Mongoose Model
    const newBooking = await Booking.create({
      userId,
      userName: user.name,
      userEmail: user.email,
      equipmentId,
      equipmentName: equipment.name,
      equipmentImage: equipment.image,
      startDate,
      endDate,
      durationDays,
      pricePerDay: Number(equipment.pricePerDay),
      totalPrice,
      status: "pending",
    });
    
    sendJson(res, 201, {
      message: "Booking request submitted successfully",
      booking: newBooking,
    });
    return true;
  }

  // ==========================================
  // ROUTE 2: GET ALL BOOKINGS (Admin Panel)
  // ==========================================
  if (req.method === "GET" && path === "/api/bookings") {
    const bookings = await Booking.find({}).sort({ createdAt: -1 });
    sendJson(res, 200, bookings);
    return true;
  }

  // ==========================================
  // ROUTE 3: GET BOOKINGS FOR ONE USER (User Panel)
  // ==========================================
  const userBookingsMatch = path.match(/^\/api\/bookings\/user\/([^/]+)$/);
  if (req.method === "GET" && userBookingsMatch) {
    const userId = getObjectId(userBookingsMatch[1]);
    if (!userId) {
      sendJson(res, 400, { message: "Invalid user id" });
      return true;
    }

    const bookings = await Booking.find({ userId }).sort({ createdAt: -1 });
    sendJson(res, 200, bookings);
    return true;
  }

  // ==========================================
  // ROUTE 4: ADMIN CONFIRMS OR REJECTS A BOOKING
  // ==========================================
  const bookingStatusMatch = path.match(/^\/api\/bookings\/([^/]+)\/status$/);
  if (req.method === "PATCH" && bookingStatusMatch) {
    const bookingId = getObjectId(bookingStatusMatch[1]);
    if (!bookingId) {
      sendJson(res, 400, { message: "Invalid booking id" });
      return true;
    }

    const body = await readJsonBody(req);
    const status = String(body.status || "").toLowerCase();
    
    if (!["confirmed", "rejected", "completed"].includes(status)) {
      sendJson(res, 400, { message: "Status must be confirmed, rejected, or completed" });
      return true;
    }

    const booking = await Booking.findById(bookingId);
    if (!booking) {
      sendJson(res, 404, { message: "Booking not found" });
      return true;
    }

    // Safety check if confirming
    if (status === "confirmed") {
      const conflict = await Booking.findOne({
        _id: { $ne: bookingId },
        equipmentId: booking.equipmentId,
        status: "confirmed",
        startDate: { $lte: booking.endDate },
        endDate: { $gte: booking.startDate },
      });

      if (conflict) {
        sendJson(res, 409, {
          message: "Cannot confirm: this equipment already has a confirmed booking for these dates",
        });
        return true;
      }
    }

    // Update status
    booking.status = status;
    booking.updatedAt = new Date();
    await booking.save();

    sendJson(res, 200, { message: `Booking ${status} successfully` });
    return true;
  }

  return false; 
}

module.exports = {
  handleBookingRoutes,
};
