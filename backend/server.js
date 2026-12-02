// Import (load) the 'dotenv' package to read variables from the .env file
require("dotenv").config();

// Import Node's built-in 'http' module which allows us to create a web server
const http = require("http");

// Import database connection functions from our db.js file
const { connectDB, getDB } = require("./db");

// Import helper functions that we reuse across our server
const { setCorsHeaders, sendJson } = require("./utils/helpers");

// Import our controllers, which contain the logic for different parts of our app
const { handleUserRoutes } = require("./controllers/userController");
const { handleEquipmentRoutes } = require("./controllers/equipmentController");
const { handleBookingRoutes } = require("./controllers/bookingController");

// Set the port to the one in our .env file, or use 5000 if not found
const PORT = Number(process.env.PORT) || 5000;

// This function runs every single time a request comes into our server
async function handleRequest(req, res) {
  // 1. Add CORS headers so our React frontend is allowed to talk to this backend
  setCorsHeaders(res);

  // 2. The browser automatically sends an 'OPTIONS' request before sending a POST/PUT request.
  // We must respond with a '204 No Content' success status to let it know it's allowed.
  if (req.method === "OPTIONS") {
    res.writeHead(204);
    res.end();
    return;
  }

  // 3. Figure out exactly which URL the user requested (e.g. "/api/equipment")
  const requestUrl = new URL(req.url, `http://${req.headers.host}`);
  const path = requestUrl.pathname;
  
  // 4. Get the active database connection
  const db = getDB();

  try {
    // 5. ROUTING: We check the URL path and hand it off to the right controller

    // If the URL starts with /api/users or is the admin login URL...
    if (path.startsWith("/api/users") || path === "/api/admin/login") {
      // Hand the request to the userController
      const matched = await handleUserRoutes(req, res, path, db);
      // If the controller successfully handled it, stop here
      if (matched) return;
    }

    // If the URL starts with /api/equipment...
    if (path.startsWith("/api/equipment")) {
      // Hand the request to the equipmentController
      const matched = await handleEquipmentRoutes(req, res, path, db);
      if (matched) return;
    }

    // If the URL starts with /api/bookings...
    if (path.startsWith("/api/bookings")) {
      // Hand the request to the bookingController
      const matched = await handleBookingRoutes(req, res, path, db);
      if (matched) return;
    }

    // 6. If we get here, none of the routes above matched the URL, so we send a 404 (Not Found)
    sendJson(res, 404, { message: "API route not found" });
  } catch (error) {
    // If ANY error happens in our code above, we catch it here and send a 500 (Internal Server Error)
    console.error(error);
    sendJson(res, 500, { message: error.message || "Internal server error" });
  }
}

// This function starts our application
async function startServer() {
  try {
    // First, wait for the database to connect successfully
    await connectDB();

    // Second, create the actual web server and tell it to use our `handleRequest` function
    const server = http.createServer(handleRequest);
    
    // Third, start listening for traffic on our Port (5000)
    server.listen(PORT, () => {
      console.log(`Server running at http://localhost:${PORT}`);
    });
  } catch (error) {
    // If the database fails to connect, log the error and crash the app
    console.error("Could not start server:", error.message);
    process.exit(1);
  }
}

// Actually call the function to start the server!
startServer();
