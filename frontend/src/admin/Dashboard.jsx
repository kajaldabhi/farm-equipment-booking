import { useEffect, useState } from "react";
import { Link, Navigate } from "react-router-dom";
import AdminNavbar from "../components/AdminNavbar";

const API_URL = import.meta.env.VITE_API_URL;

function Dashboard() {
  const admin = localStorage.getItem("farmAdmin");
  const [equipment, setEquipment] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (admin) loadDashboard();
  }, []);

  async function loadDashboard() {
    try {
      const [equipmentResponse, bookingResponse] = await Promise.all([
        fetch(`${API_URL}/api/equipment`),
        fetch(`${API_URL}/api/bookings`),
      ]);
      const equipmentData = await equipmentResponse.json();
      const bookingData = await bookingResponse.json();

      if (!equipmentResponse.ok) throw new Error(equipmentData.message || "Could not load equipment");
      if (!bookingResponse.ok) throw new Error(bookingData.message || "Could not load bookings");

      setEquipment(equipmentData);
      setBookings(bookingData);
    } catch (error) {
      setMessage(error.message);
    }
  }

  if (!admin) return <Navigate to="/admin/login" replace />;

  const confirmed = bookings.filter((item) => item.status === "confirmed").length;
  const pending = bookings.filter((item) => item.status === "pending").length;
  const totalValue = bookings.filter((item) => item.status === "confirmed").reduce((sum, item) => sum + Number(item.totalPrice || 0), 0);

  const cards = [
    ["Equipment", equipment.length, "Machines in catalogue", "🚜"],
    ["Pending", pending, "Waiting for decision", "⏳"],
    ["Confirmed", confirmed, "Approved bookings", "✅"],
    ["Booked Value", `₹${totalValue}`, "Confirmed total", "₹"],
  ];

  return (
    <div className="min-h-screen bg-[#f4f6ef]">
      <AdminNavbar />
      <main className="mx-auto max-w-7xl px-5 py-10 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.18em] text-[#6d8657]">Overview</p>
            <h1 className="mt-2 text-4xl font-black tracking-tight text-[#17351f]">Farm control dashboard</h1>
            <p className="mt-2 text-[#71806c]">A simple view of local MongoDB equipment and booking activity.</p>
          </div>
          <div className="flex gap-2">
            <Link to="/admin/equipment" className="rounded-xl bg-[#2f6038] px-4 py-3 text-sm font-bold text-white">+ Add Equipment</Link>
            <Link to="/admin/bookings" className="rounded-xl border border-[#ced9c7] bg-white px-4 py-3 text-sm font-bold text-[#31503a]">Review Bookings</Link>
          </div>
        </div>

        {message && <p className="mt-6 rounded-2xl bg-[#fdebea] p-4 font-semibold text-[#9c433b]">{message}</p>}

        <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {cards.map(([title, value, text, icon]) => (
            <div key={title} className="rounded-[1.6rem] border border-[#dfe7d8] bg-white p-6 shadow-sm">
              <div className="flex items-start justify-between">
                <div><p className="text-sm font-bold text-[#788574]">{title}</p><p className="mt-2 text-3xl font-black text-[#17351f]">{value}</p></div>
                <div className="grid h-11 w-11 place-items-center rounded-2xl bg-[#edf3e8] text-xl text-[#2f6038]">{icon}</div>
              </div>
              <p className="mt-4 text-sm text-[#819078]">{text}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <section className="rounded-[1.75rem] border border-[#dfe7d8] bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div><p className="text-sm font-bold text-[#71806c]">Latest requests</p><h2 className="mt-1 text-2xl font-black text-[#17351f]">Recent bookings</h2></div>
              <Link to="/admin/bookings" className="text-sm font-bold text-[#2f6038] hover:underline">View all</Link>
            </div>

            <div className="mt-5 space-y-3">
              {bookings.slice(0, 5).map((booking) => (
                <div key={booking._id} className="flex flex-col gap-2 rounded-2xl bg-[#f7f9f4] p-4 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="font-black text-[#31503a]">{booking.equipmentName}</p>
                    <p className="mt-1 text-sm text-[#71806c]">{booking.userName} · {booking.startDate} → {booking.endDate}</p>
                  </div>
                  <span className="rounded-full bg-white px-3 py-1 text-xs font-black uppercase tracking-wider text-[#59705c]">{booking.status}</span>
                </div>
              ))}
              {bookings.length === 0 && <p className="rounded-2xl border border-dashed border-[#d3ddcc] p-8 text-center text-[#71806c]">No booking requests yet.</p>}
            </div>
          </section>

          <section className="rounded-[1.75rem] bg-[#234b2c] p-7 text-white shadow-xl shadow-[#17351f]/10">
            <p className="text-xs font-black uppercase tracking-[0.18em] text-[#bfd5b8]">Admin flow</p>
            <h2 className="mt-2 text-2xl font-black">Keep the workflow simple</h2>
            <div className="mt-6 space-y-5">
              {[
                ["1", "Add equipment", "Create records from Manage Equipment."],
                ["2", "Receive requests", "Users choose dates from equipment details."],
                ["3", "Confirm carefully", "The backend blocks overlapping confirmed dates."],
              ].map(([num, title, text]) => (
                <div key={num} className="flex gap-4">
                  <div className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-white/12 font-black">{num}</div>
                  <div><p className="font-black">{title}</p><p className="mt-1 text-sm leading-6 text-[#d6e5d2]">{text}</p></div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}

export default Dashboard;
