// Import routing components from react-router-dom
// Routes is a container for all our page routes
// Route defines a single URL path and which component should load for that path
import { Routes, Route } from "react-router-dom";

// === USER PAGES ===
import Home from "./user/Home";
import Register from "./user/Register";
import Login from "./user/Login";
import EquipmentList from "./user/EquipmentList";
import EquipmentDetails from "./user/EquipmentDetails";
import MyBookings from "./user/MyBookings";

// === ADMIN PAGES ===
import AdminLogin from "./admin/AdminLogin";
import Dashboard from "./admin/Dashboard";
import ManageEquipment from "./admin/ManageEquipment";
import ManageBookings from "./admin/ManageBookings";

/**
 * App Component
 * This is the main "router" for our entire frontend.
 * Whenever the user types a URL in their browser (like localhost:5173/login),
 * React looks through this list, finds a match, and renders that specific page.
 */
function App() {
  return (
    <Routes>
      {/* 
        When the path is just "/", load the <Home /> component. 
        Think of 'element' as "what should I show on the screen?"
      */}
      <Route path="/" element={<Home />} />
      <Route path="/register" element={<Register />} />
      <Route path="/login" element={<Login />} />
      <Route path="/equipment" element={<EquipmentList />} />
      
      {/* 
        The ":id" part makes this a "dynamic route". 
        It means if a user goes to /equipment/123 or /equipment/abc, 
        the EquipmentDetails page will load, and it can grab "123" or "abc" from the URL!
      */}
      <Route path="/equipment/:id" element={<EquipmentDetails />} />
      <Route path="/my-bookings" element={<MyBookings />} />

      {/* Admin specific routes */}
      <Route path="/admin/login" element={<AdminLogin />} />
      <Route path="/admin/dashboard" element={<Dashboard />} />
      <Route path="/admin/equipment" element={<ManageEquipment />} />
      <Route path="/admin/bookings" element={<ManageBookings />} />
    </Routes>
  );
}

// Export the App component so main.jsx can use it
export default App;
