// Import helper functions
const { readJsonBody, getObjectId, sendJson } = require("../utils/helpers");
// Import Mongoose model
const Equipment = require("../models/Equipment");

/**
 * A helper function to format how equipment data looks before we send it to the frontend.
 * This ensures we send clean, consistent fields.
 */
function equipmentResponse(item) {
  return {
    _id: item._id,
    name: item.name,
    category: item.category,
    condition: item.condition || "New",
    description: item.description,
    pricePerDay: item.pricePerDay,
    location: item.location,
    image: item.image,
    available: item.available,
    createdAt: item.createdAt,
  };
}

// This function receives requests from server.js about equipment
async function handleEquipmentRoutes(req, res, path) {

  // This is a "Regular Expression" (Regex). It checks if the URL matches the pattern "/api/equipment/{some-id-here}"
  // If it does match, equipmentIdMatch[1] will contain the actual ID string.
  const equipmentIdMatch = path.match(/^\/api\/equipment\/([^/]+)$/);

  // ==========================================
  // ROUTE 1: GET ALL EQUIPMENT
  // ==========================================
  if (req.method === "GET" && path === "/api/equipment") {
    // 1. Ask Mongoose for ALL equipment, sorted newest first
    const equipment = await Equipment.find({}).sort({ createdAt: -1 });

    // 2. Format it nicely and send it back
    sendJson(res, 200, equipment.map(equipmentResponse));
    return true; // Tell server.js we handled it
  }

  // ==========================================
  // ROUTE 2: GET ONLY ONE SPECIFIC EQUIPMENT
  // ==========================================
  if (req.method === "GET" && equipmentIdMatch) {
    // 1. Get and validate the ID
    const equipmentId = getObjectId(equipmentIdMatch[1]);
    if (!equipmentId) {
      sendJson(res, 400, { message: "Invalid equipment id" });
      return true;
    }

    // 2. Look in the database using Mongoose findById
    const equipment = await Equipment.findById(equipmentId);
    if (!equipment) {
      sendJson(res, 404, { message: "Equipment not found" });
      return true;
    }

    // 3. We found it! Send it back.
    sendJson(res, 200, equipmentResponse(equipment));
    return true;
  }

  // ==========================================
  // ROUTE 3: ADMIN ADDS NEW EQUIPMENT
  // ==========================================
  if (req.method === "POST" && path === "/api/equipment") {
    const body = await readJsonBody(req);

    // Read and clean up all the inputs from the form
    const name = String(body.name || "").trim();
    const category = String(body.category || "").trim();
    const condition = String(body.condition || "New").trim();
    const description = String(body.description || "").trim();
    const location = String(body.location || "").trim();
    const image = String(body.image || "tractor.jpg").trim();
    const pricePerDay = Number(body.pricePerDay);
    const available = body.available !== false;

    // Validate required fields 
    // backend validators
    if (!name || !category || !description || !location || !Number.isFinite(pricePerDay) || pricePerDay <= 0) {
      sendJson(res, 400, { message: "Please enter all equipment details correctly" });
      return true;
    }

    // Insert new equipment using Mongoose Model
    const newEquipment = await Equipment.create({
      name,
      category,
      condition,
      description,
      location,
      image,
      pricePerDay,
      available,
    });

    sendJson(res, 201, { message: "Equipment added successfully", _id: newEquipment._id });
    return true;
  }

  // ==========================================
  // ROUTE 4: ADMIN UPDATES (EDITS) EQUIPMENT
  // ==========================================
  if (req.method === "PUT" && equipmentIdMatch) {
    const equipmentId = getObjectId(equipmentIdMatch[1]);
    if (!equipmentId) {
      sendJson(res, 400, { message: "Invalid equipment id" });
      return true;
    }

    const body = await readJsonBody(req);

    const name = String(body.name || "").trim();
    const category = String(body.category || "").trim();
    const condition = String(body.condition || "New").trim();
    const description = String(body.description || "").trim();
    const location = String(body.location || "").trim();
    const image = String(body.image || "tractor.jpg").trim();
    const pricePerDay = Number(body.pricePerDay);
    const available = body.available !== false;

    // backend validators   D) query
    if (!name || !category || !description || !location || !Number.isFinite(pricePerDay) || pricePerDay <= 0) {
      sendJson(res, 400, { message: "Please enter all equipment details correctly" });
      return true;
    }

    // Update using Mongoose findByIdAndUpdate

    //b) query  

    const updated = await Equipment.findByIdAndUpdate(
      equipmentId,
      {
        $set: {
          name,
          category,
          condition,
          description,
          location,
          image,
          pricePerDay,
          available,
          updatedAt: new Date(),
        },
      },
      {
        new: true,
        runValidators: true

      }
    );

    if (!updated) {
      sendJson(res, 404, { message: "Equipment not found" });
      return true;
    }

    sendJson(res, 200, { message: "Equipment updated successfully" });
    return true;
  }

  /* const updated = await Equipment.findByIdAndUpdate(
     equipmentId,
     {
       $set: {
         name,
         category,
         condition,
         description,
         location,
         image,
         pricePerDay,
         available,
         updatedAt: new Date(),
       },
     },
     {
       new: true,
       runValidators: true,
     }
   );*/

  // ==========================================
  // ROUTE 5: ADMIN DELETES EQUIPMENT
  // ==========================================
  if (req.method === "DELETE" && equipmentIdMatch) {
    const equipmentId = getObjectId(equipmentIdMatch[1]);
    if (!equipmentId) {
      sendJson(res, 400, { message: "Invalid equipment id" });
      return true;
    }

    // Delete using Mongoose findByIdAndDelete
    const deleted = await Equipment.findByIdAndDelete(equipmentId);
    if (!deleted) {
      sendJson(res, 404, { message: "Equipment not found" });
      return true;
    }

    sendJson(res, 200, { message: "Equipment deleted successfully" });
    return true;
  }

  // If the path didn't match any of our routes above, return false so server.js can keep searching
  return false;
}

module.exports = {
  handleEquipmentRoutes,
};
