import { useEffect, useMemo, useState } from "react";
import { Navigate } from "react-router-dom";
import AdminNavbar from "../components/AdminNavbar";

const API_URL = import.meta.env.VITE_API_URL;

function ManageBookings() {
  const admin = localStorage.getItem("farmAdmin");
  const [bookings, setBookings] = useState([]);
  const [filter, setFilter] = useState("all");
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("success");
  const [workingId, setWorkingId] = useState("");

  useEffect(() => {
    if (admin) loadBookings();
  }, []);

  async function loadBookings() {
    try {
      const response = await fetch(`${API_URL}/api/bookings`);
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || "Could not load bookings");
      setBookings(data);
    } catch (error) {
      showMessage(error.message, "error");
    }
  }

  function showMessage(text, type = "success") {
    setMessage(text);
    setMessageType(type);
  }

  async function changeStatus(bookingId, status) {
    setWorkingId(bookingId);
    setMessage("");

    try {
      const response = await fetch(`${API_URL}/api/bookings/${bookingId}/status`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || "Could not update booking");
      showMessage(data.message);
      await loadBookings();
    } catch (error) {
      showMessage(error.message, "error");
    } finally {
      setWorkingId("");
    }
  }

  const filteredBookings = useMemo(() => {
    if (filter === "all") return bookings;
    return bookings.filter((booking) => booking.status === filter);
  }, [bookings, filter]);

  if (!admin) return <Navigate to="/admin/login" replace />;

  const statusClass = {
    pending: "bg-[#fff3cd] text-[#7d6420]",
    confirmed: "bg-[#e4f4df] text-[#2d6738]",
    rejected: "bg-[#fde5e2] text-[#984137]",
    completed: "bg-[#dbeafe] text-[#1e40af]",
  };

  return (
    <div className="min-h-screen bg-[#f4f6ef]">
      <AdminNavbar />
      <main className="mx-auto max-w-7xl px-5 py-10 lg:px-8">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.18em] text-[#6d8657]">Requests</p>
            <h1 className="mt-2 text-4xl font-black tracking-tight text-[#17351f]">Manage Bookings</h1>
            <p className="mt-2 text-[#71806c]">Confirm or reject user requests. Conflicting confirmed dates are blocked by the backend.</p>
          </div>

          <div className="flex flex-wrap gap-2 rounded-2xl bg-white p-2 shadow-sm">
            {["all", "pending", "confirmed", "completed", "rejected"].map((item) => (
              <button key={item} onClick={() => setFilter(item)} className={`rounded-xl px-4 py-2 text-sm font-bold capitalize ${filter === item ? "bg-[#2f6038] text-white" : "text-[#61705c] hover:bg-[#f1f5ed]"}`}>{item}</button>
            ))}
          </div>
        </div>

        {message && <p className={`mt-6 rounded-2xl px-4 py-3 font-semibold ${messageType === "success" ? "bg-[#e6f3e2] text-[#2f6939]" : "bg-[#fdebea] text-[#9c433b]"}`}>{message}</p>}

        <div className="mt-8 space-y-4">
          {filteredBookings.map((booking) => (
            <article key={booking._id} className="rounded-[1.75rem] border border-[#dfe7d8] bg-white p-5 shadow-sm">
              <div className="grid gap-5 lg:grid-cols-[120px_1fr_auto] lg:items-center">
                <img src={`/images/${booking.equipmentImage || "tractor.jpg"}`} alt={booking.equipmentName} className="h-28 w-full rounded-2xl object-cover lg:w-28" />

                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <h2 className="text-xl font-black text-[#17351f]">{booking.equipmentName}</h2>
                    <span className={`rounded-full px-3 py-1 text-xs font-black uppercase tracking-wider ${statusClass[booking.status] || "bg-gray-100 text-gray-700"}`}>{booking.status}</span>
                  </div>
                  <p className="mt-2 text-sm font-semibold text-[#4f6654]">Requested by {booking.userName} · {booking.userEmail}</p>
                  <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm text-[#71806c]">
                    <span>📅 {booking.startDate} → {booking.endDate}</span>
                    <span>⏱ {booking.durationDays} day{booking.durationDays > 1 ? "s" : ""}</span>
                    <span>₹{booking.pricePerDay}/day</span>
                    <strong className="text-[#2f6038]">Total ₹{booking.totalPrice}</strong>
                  </div>
                </div>

                <div className="flex gap-2 lg:flex-col">
                  <button disabled={workingId === booking._id || booking.status === "confirmed" || booking.status === "completed"} onClick={() => changeStatus(booking._id, "confirmed")} className="rounded-xl bg-[#2f6038] px-4 py-2 text-sm font-bold text-white disabled:cursor-not-allowed disabled:opacity-40">Confirm</button>
                  <button disabled={workingId === booking._id || booking.status === "rejected" || booking.status === "completed"} onClick={() => changeStatus(booking._id, "rejected")} className="rounded-xl bg-[#fdebea] px-4 py-2 text-sm font-bold text-[#984137] disabled:cursor-not-allowed disabled:opacity-40">Reject</button>
                  <button disabled={workingId === booking._id || booking.status === "completed" || booking.status === "pending" || booking.status === "rejected"} onClick={() => changeStatus(booking._id, "completed")} className="rounded-xl bg-[#1e40af] px-4 py-2 text-sm font-bold text-white disabled:cursor-not-allowed disabled:opacity-40">Completed</button>
                </div>
              </div>
            </article>
          ))}

          {filteredBookings.length === 0 && (
            <div className="rounded-[1.75rem] border border-dashed border-[#ccd8c4] bg-white p-12 text-center">
              <div className="text-4xl">📭</div>
              <h2 className="mt-4 text-xl font-black text-[#31503a]">No {filter === "all" ? "" : filter} bookings</h2>
              <p className="mt-2 text-[#71806c]">Booking requests will appear here after users submit them.</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

export default ManageBookings;
