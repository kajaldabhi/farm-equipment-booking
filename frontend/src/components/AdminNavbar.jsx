import { Link, NavLink, useNavigate } from "react-router-dom";

function AdminNavbar() {
  const navigate = useNavigate();
  const storedAdmin = localStorage.getItem("farmAdmin");
  const admin = storedAdmin ? JSON.parse(storedAdmin) : null;

  function logout() {
    localStorage.removeItem("farmAdmin");
    navigate("/admin/login");
  }

  const linkClass = ({ isActive }) =>
    `rounded-xl px-4 py-2 text-sm font-semibold transition ${
      isActive ? "bg-white text-[#274e30] shadow-sm" : "text-[#dfe9dc] hover:bg-white/10"
    }`;

  return (
    <header className="sticky top-0 z-40 bg-[#1f4327] text-white shadow-lg shadow-[#17351f]/10">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-4 lg:px-8">
        <Link to="/admin/dashboard" className="flex items-center gap-3">
          <div className="grid h-10 w-10 place-items-center rounded-2xl bg-[#d7e3b9] text-xl text-[#1f4327]">⚙️</div>
          <div>
            <p className="font-black tracking-tight">FarmEquip Admin</p>
            <p className="text-xs text-[#bcd1b7]">Control Center</p>
          </div>
        </Link>

        <nav className="order-3 flex w-full items-center justify-center gap-1 md:order-2 md:w-auto">
          <NavLink to="/admin/dashboard" className={linkClass}>Dashboard</NavLink>
          <NavLink to="/admin/equipment" className={linkClass}>Equipment</NavLink>
          <NavLink to="/admin/bookings" className={linkClass}>Bookings</NavLink>
        </nav>

        <div className="order-2 flex items-center gap-2 md:order-3">
          <span className="hidden text-sm text-[#c9dbc5] sm:inline">{admin?.name || "Admin"}</span>
          <button onClick={logout} className="rounded-xl border border-white/20 px-3 py-2 text-sm font-semibold hover:bg-white/10">Logout</button>
        </div>
      </div>
    </header>
  );
}

export default AdminNavbar;
