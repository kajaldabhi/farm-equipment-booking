// useState allows our component to remember what the user types in the text boxes
import { useState } from "react";
// Link is for clickable text links, useNavigate is for sending the user to a new page via code
import { Link, useNavigate } from "react-router-dom";
import UserNavbar from "../components/UserNavbar";
import Footer from "../components/Footer";

// Grab the backend URL from the .env file (Vite requires variables to start with VITE_)
const API_URL = import.meta.env.VITE_API_URL;

function Register() {
  const navigate = useNavigate(); // The tool to redirect the user
  
  // === STATE ===
  // We use one state object `form` to remember all 3 fields instead of making 3 separate states!
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  
  // Remembers error messages to show on screen
  const [message, setMessage] = useState("");
  
  // Remembers if we are waiting for the server, so we can disable the button
  const [loading, setLoading] = useState(false);

  // Runs every time they type in any of the 3 input boxes
  function handleChange(event) {
    // We copy all the old form data (`...form`), and then ONLY update the one they just typed in
    // e.g. if event.target.name is "email", it updates the email field.
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  // Runs when they click "Create Account"
  async function handleSubmit(event) {
    // Stop the browser from automatically refreshing the page
    event.preventDefault();
    
    // Reset our error message and disable the button
    setMessage("");
    setLoading(true);

    try {
      // 1. Send an HTTP POST request to our Node.js backend at the /api/users/register route
      const response = await fetch(`${API_URL}/api/users/register`, {
        method: "POST",
        // Tell the backend we are sending JSON data
        headers: { "Content-Type": "application/json" },
        // Convert our Javascript `form` object into a JSON string
        body: JSON.stringify(form),
      });
      
      // 2. Wait for the backend to reply and parse the JSON it sends back
      const data = await response.json();

      // 3. If the backend sent an error (like "Email already exists"), throw an error to trigger the catch block
      if (!response.ok) {
        throw new Error(data.message || "Registration failed");
      }

      // 4. Registration success! 
      // Save their new user info to localStorage so they are instantly logged in
      localStorage.setItem("farmUser", JSON.stringify(data.user));
      
      // 5. Send them to the equipment page
      navigate("/equipment");
    } catch (error) {
      // Show the red error message on the screen
      setMessage(error.message);
    } finally {
      // Re-enable the button no matter what happened
      setLoading(false);
    }
  }

  return (
    <div className="page-shell">
      <UserNavbar />
      <main className="soft-grid px-5 py-14">
        
        {/* We use a CSS grid to put the green info box on the left, and the form on the right */}
        <div className="mx-auto grid max-w-5xl overflow-hidden rounded-[2rem] border border-[#dfe7d8] bg-white shadow-2xl shadow-[#35593d]/10 md:grid-cols-[0.85fr_1.15fr]">
          
          {/* === LEFT SIDE (Hidden on mobile phones using 'hidden md:flex') === */}
          <div className="hidden bg-[#234b2c] p-10 text-white md:flex md:flex-col md:justify-between">
            <div>
              <p className="text-sm font-black uppercase tracking-[0.18em] text-[#c9dcbf]">Join FarmEquip</p>
              <h1 className="mt-4 text-4xl font-black leading-tight">Create your farmer account.</h1>
              <p className="mt-5 leading-7 text-[#dce8d7]">Register once, browse equipment, send booking requests and track every status update.</p>
            </div>
            <div className="rounded-3xl bg-white/10 p-5 text-sm leading-6 text-[#dce8d7]">No online payment, no cloud database, and no unnecessary complexity.</div>
          </div>

          {/* === RIGHT SIDE (The actual form) === */}
          <div className="p-7 sm:p-10">
            <p className="text-sm font-black uppercase tracking-[0.18em] text-[#6d8657]">User Registration</p>
            <h2 className="mt-2 text-3xl font-black text-[#17351f]">Welcome to FarmEquip</h2>
            <p className="mt-2 text-[#71806c]">Enter simple details to create your account.</p>

            {/* When they click the button, this triggers handleSubmit */}
            <form onSubmit={handleSubmit} className="mt-8 space-y-5">
              
              {/* NAME INPUT */}
              <label className="block">
                <span className="mb-2 block text-sm font-bold text-[#31503a]">Full name</span>
                <input 
                  className="form-input" 
                  name="name" 
                  value={form.name} // Connected to React state
                  onChange={handleChange} // Triggers whenever they type
                  placeholder="Kajal Patel" 
                  required 
                />
              </label>
              
              {/* EMAIL INPUT */}
              <label className="block">
                <span className="mb-2 block text-sm font-bold text-[#31503a]">Email</span>
                <input 
                  className="form-input" 
                  type="email" 
                  name="email" 
                  value={form.email} 
                  onChange={handleChange} 
                  placeholder="you@example.com" 
                  required 
                />
              </label>
              
              {/* PASSWORD INPUT */}
              <label className="block">
                <span className="mb-2 block text-sm font-bold text-[#31503a]">Password</span>
                <input 
                  className="form-input" 
                  type="password" 
                  name="password" 
                  value={form.password} 
                  onChange={handleChange} 
                  placeholder="Enter password" 
                  required 
                />
              </label>

              {/* Show error message if it exists */}
              {message && <p className="rounded-2xl bg-[#fdebea] px-4 py-3 text-sm font-semibold text-[#9c433b]">{message}</p>}

              {/* Submit button. It is disabled while `loading` is true */}
              <button disabled={loading} className="w-full rounded-2xl bg-[#2f6038] px-5 py-3 font-bold text-white shadow-lg shadow-[#2f6038]/15 hover:bg-[#254d2d] disabled:opacity-60">
                {loading ? "Creating account..." : "Create Account"}
              </button>
            </form>

            <p className="mt-6 text-center text-sm text-[#71806c]">Already registered? <Link to="/login" className="font-bold text-[#2f6038]">Login here</Link></p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default Register;
