// Import mongoose to validate and create ObjectIds
const mongoose = require("mongoose");

// The URL of our React frontend. We need this for CORS security.
const FRONTEND_URL = "http://localhost:5173";

/**
 * Browsers block requests from different ports by default (e.g. 5173 to 5000) for security.
 * This function adds "CORS" headers to tell the browser it is safe.
 */
function setCorsHeaders(res) {
  res.setHeader("Access-Control-Allow-Origin", FRONTEND_URL); // Allow React to connect
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, PUT, PATCH, DELETE, OPTIONS"); // Allow these request types
  res.setHeader("Access-Control-Allow-Headers", "Content-Type"); // Allow JSON content
}

/**
 * A helper function to easily send JSON responses back to the frontend.
 * Normally in Express you just write `res.json()`, but here we build it ourselves.
 */
function sendJson(res, statusCode, data) {
  setCorsHeaders(res); // Always attach the security headers
  res.writeHead(statusCode, { "Content-Type": "application/json" }); // Set HTTP status code (e.g., 200)
  res.end(JSON.stringify(data)); // Convert our Javascript object to a JSON string and send it
}

/**
 * A helper function to read the body (the data) of an incoming POST/PUT request.
 */
function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let body = "";

    // As data streams in, chunk by chunk, add it to our `body` string
    req.on("data", (chunk) => {
      body += chunk;

      // Security measure: if the body is too massive, reject it to prevent crashing our server
      if (body.length > 1_000_000) {
        reject(new Error("Request body is too large"));
        req.destroy(); // Stop receiving data
      }
    });

    // When the request finishes sending all data
    req.on("end", () => {
      // If there is no data, resolve with an empty object
      if (!body) {
        resolve({});
        return;
      }

      // Try to turn the JSON text string into a real Javascript object
      try {
        resolve(JSON.parse(body));
      } catch (error) {
        // If it isn't valid JSON, reject with an error
        reject(new Error("Invalid JSON request body"));
      }
    });

    // If an error happens while reading data, reject
    req.on("error", reject);
  });
}

/**
 * A helper function to check if an ID is a valid MongoDB ID.
 * MongoDB IDs must be a specific 24-character hexadecimal format.
 */
function getObjectId(id) {
  if (!id || !mongoose.Types.ObjectId.isValid(id)) {
    return null; // Not valid
  }
  const objectId = new mongoose.Types.ObjectId(id);
  // Double check that it converted correctly
  return objectId.toString() === String(id) ? objectId : null;
}

/**
 * A helper function to clean up email addresses by removing spaces and making them lowercase
 */
function cleanEmail(email = "") {
  return String(email).trim().toLowerCase();
}

/**
 * A helper function to convert a date string "YYYY-MM-DD" into a true Date object
 */
function parseDateOnly(value) {
  // Use regex to ensure it strictly matches exactly 4 digits - 2 digits - 2 digits
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value || "")) {
    return null;
  }

  // Split the string by the dash to get year, month, and day
  const [year, month, day] = value.split("-").map(Number);
  // Create a new UTC date (Months in Javascript start at 0, so subtract 1)
  const date = new Date(Date.UTC(year, month - 1, day));

  // Verify that Javascript didn't "auto-correct" an impossible date (like Feb 30th to March 2nd)
  if (
    date.getUTCFullYear() !== year ||
    date.getUTCMonth() !== month - 1 ||
    date.getUTCDate() !== day
  ) {
    return null;
  }

  return date;
}

/**
 * A helper function to figure out how many days a booking lasts
 */
function calculateBookingDays(startDate, endDate) {
  const start = parseDateOnly(startDate);
  const end = parseDateOnly(endDate);

  // If dates are invalid, or if the end date happens before the start date, return null
  if (!start || !end || end < start) {
    return null;
  }

  // Calculate the difference in milliseconds, then convert that to days
  const oneDay = 24 * 60 * 60 * 1000; // milliseconds in a day
  return Math.floor((end - start) / oneDay) + 1; // Add 1 because a same-day booking counts as 1 day
}

// Export all these functions so we can use them in other files!
module.exports = {
  setCorsHeaders,
  sendJson,
  readJsonBody,
  getObjectId,
  cleanEmail,
  calculateBookingDays,
};
