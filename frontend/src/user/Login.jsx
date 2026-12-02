// useState is a React "Hook". It lets our component remember things (like what the user typed in a box)
import { useState } from "react";
// useNavigate lets us redirect the user to a different page after they log in
import { Link, useNavigate } from "react-router-dom";
import UserNavbar from "../components/UserNavbar";
import Footer from "../components/Footer";

// We read our backend URL from the frontend/.env file
const API_URL = import.meta.env.VITE_API_URL;

function Login() {
  const navigate = useNavigate();
  
  // === STATE VARIABLES ===
  // form: remembers the email and password the user is typing
  const [form, setForm] = useState({ email: "", password: "" });
  
  // message: remembers any error messages (like "Wrong password!") from the backend
  const [message, setMessage] = useState("");
  
  // loading: remembers if we are currently waiting for the backend to respond
  // We use this to disable the login button so they can't click it 5 times in a row!
  const [loading, setLoading] = useState(false);

  // This function runs EVERY time the user types a single letter in the input boxes
  function handleChange(event) {
    // We update our 'form' state. 
    // `event.target.name` is either "email" or "password"
    // `event.target.value` is whatever they typed
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  // This function runs when they click the "Login" button
  async function handleSubmit(event) {
    // preventDefault stops the browser from reloading the page (which is what forms normally do)
    event.preventDefault();
    
    setMessage(""); // Clear any old error messages
    setLoading(true); // Disable the button

    try {
      // 1. Send an HTTP POST request to our Node.js backend
      const response = await fetch(`${API_URL}/api/users/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        // Convert our JavaScript `form` object into a JSON string before sending it
        body: JSON.stringify(form),
      });
      
      // 2. Wait for the backend to reply, and parse its JSON answer
      const data = await response.json();

      // 3. If the backend sent an error status (like 401 Unauthorized), we "throw" an error to skip to the catch block
      if (!response.ok) {
        throw new Error(data.message || "Login failed");
      }

      // 4. SUCCESS! The backend said we are logged in.
      // Save the user's data (name, email, id) in the browser's localStorage so we remember them even if they refresh the page!
      localStorage.setItem("farmUser", JSON.stringify(data.user));
      
      // 5. Send them straight to the equipment page
      navigate("/equipment");
    } catch (error) {
      // If ANYTHING went wrong above, this code runs and displays the error message in red on the screen
      setMessage(error.message);
    } finally {
      // No matter if it succeeded or failed, we are done loading. Re-enable the button.
      setLoading(false);
    }
  }

  return (
    <div className="page-shell">
      <UserNavbar />
      <main className="soft-grid px-5 py-16">
        <div className="glass-card mx-auto max-w-md rounded-[2rem] p-7 sm:p-9">
          <div className="mx-auto mb-5 grid h-14 w-14 place-items-center rounded-2xl bg-[#e5eedc] text-2xl">🚜</div>
          <div className="text-center">
            <p className="text-xs font-black uppercase tracking-[0.18em] text-[#6d8657]">User Login</p>
            <h1 className="mt-2 text-3xl font-black text-[#17351f]">Back to your bookings</h1>
            <p className="mt-2 text-sm leading-6 text-[#71806c]">Login using the same email and password you registered with.</p>
          </div>

          {/* onSubmit connects our <form> to our handleSubmit function */}
          <form onSubmit={handleSubmit} className="mt-7 space-y-5">
            
            {/* EMAIL INPUT */}
            <label className="block">
              <span className="mb-2 block text-sm font-bold text-[#31503a]">Email</span>
              <input 
                className="form-input" 
                type="email" 
                name="email" // Must match the state name
                value={form.email} // Connected to React state
                onChange={handleChange} // Runs when they type
                required 
              />
            </label>
            
            {/* PASSWORD INPUT */}
            <label className="block">
              <span className="mb-2 block text-sm font-bold text-[#31503a]">Password</span>
              <input 
                className="form-input" 
                type="password" 
                name="password" // Must match the state name
                value={form.password} 
                onChange={handleChange} 
                required 
              />
            </label>

            {/* If the 'message' variable has text in it, display this red error box! */}
            {message && <p className="rounded-2xl bg-[#fdebea] px-4 py-3 text-sm font-semibold text-[#9c433b]">{message}</p>}

            {/* If 'loading' is true, this button is disabled and says "Logging in..." */}
            <button disabled={loading} className="w-full rounded-2xl bg-[#2f6038] px-5 py-3 font-bold text-white hover:bg-[#254d2d] disabled:opacity-60">
              {loading ? "Logging in..." : "Login"}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-[#71806c]">New here? <Link to="/register" className="font-bold text-[#2f6038]">Create account</Link></p>
          {/* Admin Login opens in a new tab because of target="_blank" */}
          <p className="mt-2 text-center text-sm text-[#71806c]">Are you an admin? <Link to="/admin/login" target="_blank" rel="noopener noreferrer" className="font-bold text-[#2f6038]">Admin Login</Link></p>
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default Login;
