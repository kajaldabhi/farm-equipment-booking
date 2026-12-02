// Link is used to go to another page (like clicking an <a> tag in normal HTML)
// NavLink is like Link, but it knows if it is the "active" page (e.g. if you are on /home, the Home link highlights)
// useNavigate is a tool that lets us send the user to another page via code (like after they log out)
import { Link, NavLink, useNavigate } from "react-router-dom";

function UserNavbar() {
  const navigate = useNavigate(); // Get our navigation tool

  // Check the browser's "localStorage" to see if someone is logged in
  // LocalStorage is a small database inside the user's browser that remembers data even if they close the tab
  const storedUser = localStorage.getItem("farmUser");
  
  // If we found a user string, turn it back into a Javascript object. Otherwise, set it to null.
  const user = storedUser ? JSON.parse(storedUser) : null;

  // This function runs when the user clicks the Logout button
  function logout() {
    // 1. Delete their data from the browser's memory
    localStorage.removeItem("farmUser");
    // 2. Send them back to the login page immediately
    navigate("/login");
  }

  // A helper function to style our navigation links
  // If `isActive` is true (meaning the user is currently on this page), we make the button dark green
  // If false, we make it light green text with a hover effect
  const linkClass = ({ isActive }) =>
    `rounded-full px-4 py-2 text-sm font-medium transition ${
      isActive
        ? "bg-[#2f6038] text-white"
        : "text-[#31503a] hover:bg-[#edf3e8]"
    }`;

  return (
    // The <header> contains our navigation bar
    <header className="sticky top-0 z-40 border-b border-[#dfe7d8] bg-[#fbfcf7]/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 lg:px-8">
        
        {/* === LOGO SECTION === */}
        {/* Clicking this always takes you to the home page "/" */}
        <Link to="/" className="flex items-center gap-3">
          <div className="grid h-10 w-10 place-items-center rounded-2xl bg-[#2f6038] text-xl text-white shadow-sm">
            🌾
          </div>
          <div>
            <p className="text-lg font-black tracking-tight text-[#17351f]">FarmEquip</p>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#7b8f74]">Booking Hub</p>
          </div>
        </Link>

        {/* === DESKTOP NAVIGATION LINKS === */}
        <nav className="hidden items-center gap-1 md:flex">
          {/* We use the linkClass function from earlier to automatically style these! */}
          <NavLink to="/" className={linkClass}>Home</NavLink>
          <NavLink to="/equipment" className={linkClass}>Equipment</NavLink>
          
          {/* We ONLY show the "My Bookings" link if a user is currently logged in! */}
          {user && <NavLink to="/my-bookings" className={linkClass}>My Bookings</NavLink>}
        </nav>

        {/* === LOGIN / LOGOUT BUTTONS === */}
        <div className="flex items-center gap-2">
          {/* Does the 'user' variable exist? */}
          {user ? (
            // IF YES: Show their name and a Logout button
            <>
              <div className="hidden rounded-full bg-[#eef4e9] px-4 py-2 text-sm font-semibold text-[#31503a] sm:block">
                Hi, {user.name}
              </div>
              <button onClick={logout} className="rounded-full border border-[#cfdbc7] px-4 py-2 text-sm font-semibold text-[#31503a] hover:bg-white">
                Logout
              </button>
            </>
          ) : (
            // IF NO: Show Login and Register buttons
            <>
              <Link to="/login" className="rounded-full px-4 py-2 text-sm font-semibold text-[#31503a] hover:bg-[#edf3e8]">Login</Link>
              <Link to="/register" className="rounded-full bg-[#2f6038] px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-[#254d2d]">Register</Link>
            </>
          )}
        </div>
      </div>

      {/* === MOBILE NAVIGATION LINKS === */}
      {/* These only show up on small screens (like phones) because of the "md:hidden" CSS class */}
      <nav className="flex items-center justify-center gap-1 border-t border-[#edf0e8] px-3 py-2 md:hidden">
        <NavLink to="/" className={linkClass}>Home</NavLink>
        <NavLink to="/equipment" className={linkClass}>Equipment</NavLink>
        {user && <NavLink to="/my-bookings" className={linkClass}>Bookings</NavLink>}
      </nav>
    </header>
  );
}

export default UserNavbar;
