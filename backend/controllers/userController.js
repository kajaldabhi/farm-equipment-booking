// Import helper functions that we wrote in helpers.js
const { readJsonBody, cleanEmail, sendJson } = require("../utils/helpers");

// This function receives requests from server.js and decides what to do with them
async function handleUserRoutes(req, res, path, db) {

  // ==========================================
  // ROUTE 1: USER REGISTRATION
  // ==========================================
  // If the user sends a POST request to "/api/users/register"
  if (req.method === "POST" && path === "/api/users/register") {
    // 1. Get the data out of the request body
    const body = await readJsonBody(req);

    // 2. Clean the data (trim removes accidental spaces from the start/end)
    const name = String(body.name || "").trim();
    const email = cleanEmail(body.email); // cleanEmail removes spaces and makes it lowercase
    const password = String(body.password || "");

    // 3. Validation: Make sure they actually sent us a name, email, and password
    if (!name || !email || !password) {
      // 400 means "Bad Request" (the user messed up)
      sendJson(res, 400, { message: "Name, email and password are required" });
      return true; // Return true to tell server.js that we successfully handled this request
    }

    // 4. Check the database to see if an account with this email already exists
    const existingUser = await db.collection("users").findOne({ email });
    if (existingUser) {
      // 409 means "Conflict" (this data already exists)
      sendJson(res, 409, { message: "A user with this email already exists" });
      return true;
    }

    // 5. If everything is good, insert the new user into the database!
    // IMPORTANT WARNING: Passwords here are saved as plain text, which is incredibly unsafe for real projects!
    const result = await db.collection("users").insertOne({
      name,
      email,
      password, // In a real app, this MUST be encrypted using something like bcrypt!
      role: "user",
      createdAt: new Date(),
    });

    // 6. Send a success message back to the frontend
    // 201 means "Created" successfully
    sendJson(res, 201, {
      message: "Registration successful",
      user: { _id: result.insertedId, name, email, role: "user" },
    });
    return true; // We handled it
  }

  // ==========================================
  // ROUTE 2: USER LOGIN
  // ==========================================
  if (req.method === "POST" && path === "/api/users/login") {
    const body = await readJsonBody(req);
    const email = cleanEmail(body.email);
    const password = String(body.password || "");

    // Look for a user in the database that has BOTH this exact email and this exact password
    const user = await db.collection("users").findOne({ email, password });

    // If we didn't find one, it means they typed something wrong
    if (!user) {
      // 401 means "Unauthorized" (wrong password)
      sendJson(res, 401, { message: "Invalid email or password" });
      return true;
    }

    // If we found them, send their data back so the frontend can log them in
    // 200 means "OK" (Success)
    sendJson(res, 200, {
      message: "Login successful",
      user: { _id: user._id, name: user.name, email: user.email, role: "user" },
    });
    return true;
  }

  // ==========================================
  // ROUTE 3: ADMIN LOGIN
  // ==========================================
  if (req.method === "POST" && path === "/api/admin/login") {
    const body = await readJsonBody(req);
    const email = cleanEmail(body.email);
    const password = String(body.password || "");

    // Notice we are looking in the "admins" collection here, not the "users" collection!
    const admin = await db.collection("admins").findOne({ email, password });
    if (!admin) {
      sendJson(res, 401, { message: "Invalid admin email or password" });
      return true;
    }

    sendJson(res, 200, {
      message: "Admin login successful",
      admin: {
        _id: admin._id,
        name: admin.name,
        email: admin.email,
        role: admin.role || "admin",
      },
    });
    return true;
  }

  // If the path didn't match any of our routes above, return false.
  // This tells server.js to keep looking in other controllers!
  return false;
}

// Export this function so server.js can use it
module.exports = {
  handleUserRoutes,
};
