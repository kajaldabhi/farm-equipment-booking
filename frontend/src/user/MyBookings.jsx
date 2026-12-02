import { useEffect, useState } from "react";
import { Link, Navigate } from "react-router-dom";
import UserNavbar from "../components/UserNavbar";
import Footer from "../components/Footer";

const API_URL = import.meta.env.VITE_API_URL;

function MyBookings() {
  const storedUser = localStorage.getItem("farmUser");
  const user = storedUser ? JSON.parse(storedUser) : null;
  const [bookings, setBookings] = useState([]);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) loadBookings();
  }, []);

  async function loadBookings() {
    try {
      const response = await fetch(`${API_URL}/api/bookings/user/${user._id}`);
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || "Could not load bookings");
      setBookings(data);
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  }

  if (!user) return <Navigate to="/login" replace />;

  const statusClass = {
    pending: "bg-[#fff3cd] text-[#7d6420]",
    confirmed: "bg-[#e4f4df] text-[#2d6738]",
    rejected: "bg-[#fde5e2] text-[#984137]",
  };

  return (
    <div className="page-shell">
      <UserNavbar />
      <main className="mx-auto max-w-6xl px-5 py-12 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.18em] text-[#6d8657]">Your activity</p>
            <h1 className="mt-2 text-4xl font-black tracking-tight text-[#17351f]">My Bookings</h1>
            <p className="mt-2 text-[#71806c]">Track pending, confirmed and rejected equipment requests.</p>
          </div>
          <Link to="/equipment" className="rounded-full bg-[#2f6038] px-5 py-3 text-center text-sm font-bold text-white">Book Equipment</Link>
        </div>

        {message && <p className="mt-6 rounded-2xl bg-[#fdebea] p-4 font-semibold text-[#9c433b]">{message}</p>}

        {loading ? (
          <div className="py-20 text-center font-semibold text-[#71806c]">Loading bookings...</div>
        ) : bookings.length === 0 ? (
          <div className="mt-8 rounded-[2rem] border border-dashed border-[#ccd8c4] bg-[#f7f9f3] p-12 text-center">
            <div className="text-4xl">📋</div>
            <h2 className="mt-4 text-xl font-black text-[#31503a]">No booking requests yet</h2>
            <p className="mt-2 text-[#71806c]">Browse equipment and send your first request.</p>
          </div>
        ) : (
          <div className="mt-8 space-y-4">
            {bookings.map((booking) => (
              <article key={booking._id} className="grid gap-5 rounded-[1.75rem] border border-[#dfe7d8] bg-white p-5 shadow-sm md:grid-cols-[110px_1fr_auto] md:items-center">
                <img src={`/images/${booking.equipmentImage || "tractor.jpg"}`} alt={booking.equipmentName} className="h-24 w-full rounded-2xl object-cover md:w-28" />
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <h2 className="text-xl font-black text-[#17351f]">{booking.equipmentName}</h2>
                    <span className={`rounded-full px-3 py-1 text-xs font-black uppercase tracking-wider ${statusClass[booking.status] || "bg-gray-100 text-gray-700"}`}>{booking.status}</span>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm text-[#6d7868]">
                    <span>📅 {booking.startDate} → {booking.endDate}</span>
                    <span>⏱ {booking.durationDays} day{booking.durationDays > 1 ? "s" : ""}</span>
                    <span>₹{booking.pricePerDay}/day</span>
                  </div>
                </div>
                <div className="rounded-2xl bg-[#f1f5ed] px-5 py-4 text-left md:text-right">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#819078]">Total</p>
                  <p className="mt-1 text-2xl font-black text-[#2f6038]">₹{booking.totalPrice}</p>
                </div>
              </article>
            ))}
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}

export default MyBookings;
