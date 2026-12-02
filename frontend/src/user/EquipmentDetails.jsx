import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import UserNavbar from "../components/UserNavbar";
import Footer from "../components/Footer";

const API_URL = import.meta.env.VITE_API_URL;

function EquipmentDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [equipment, setEquipment] = useState(null);
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(true);
  const [booking, setBooking] = useState(false);
  const user = localStorage.getItem("farmUser") ? JSON.parse(localStorage.getItem("farmUser")) : null;

  const today = new Date().toISOString().slice(0, 10);

  useEffect(() => {
    loadEquipment();
  }, [id]);

  async function loadEquipment() {
    try {
      const response = await fetch(`${API_URL}/api/equipment/${id}`);
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || "Equipment not found");
      }
      setEquipment(data);
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  }

  const estimatedDays = useMemo(() => {
    if (!startDate || !endDate) return 0;
    const start = new Date(`${startDate}T00:00:00`);
    const end = new Date(`${endDate}T00:00:00`);
    if (end < start) return 0;
    return Math.floor((end - start) / 86400000) + 1;
  }, [startDate, endDate]);

  async function submitBooking(event) {
    event.preventDefault();
    setMessage("");
    setSuccess(false);

    if (!user) {
      navigate("/login");
      return;
    }

    setBooking(true);
    try {
      const response = await fetch(`${API_URL}/api/bookings`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId: user._id, equipmentId: id, startDate, endDate }),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || "Booking request failed");
      }
      setSuccess(true);
      setMessage(`${data.message}. Total price: ₹${data.booking.totalPrice}`);
      setStartDate("");
      setEndDate("");
    } catch (error) {
      setMessage(error.message);
    } finally {
      setBooking(false);
    }
  }

  if (loading) {
    return <div className="page-shell"><UserNavbar /><div className="flex-1 py-24 text-center font-semibold text-[#71806c]">Loading details...</div><Footer /></div>;
  }

  if (!equipment) {
    return (
      <div className="page-shell">
        <UserNavbar />
        <div className="mx-auto max-w-3xl px-5 py-20 text-center">
          <h1 className="text-3xl font-black text-[#17351f]">Equipment not available</h1>
          <p className="mt-3 text-[#71806c]">{message}</p>
          <Link to="/equipment" className="mt-6 inline-block rounded-full bg-[#2f6038] px-5 py-3 font-bold text-white">Back to equipment</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="page-shell">
      <UserNavbar />
      <main className="mx-auto max-w-7xl px-5 py-10 lg:px-8">
        <Link to="/equipment" className="text-sm font-bold text-[#51705a] hover:underline">← Back to equipment</Link>

        <div className="mt-6 grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
          <section>
            <div className="overflow-hidden rounded-[2rem] border border-[#dfe7d8] bg-white p-3 shadow-lg shadow-[#35593d]/8">
              <img src={`/images/${equipment.image}`} alt={equipment.name} className="h-[430px] w-full rounded-[1.45rem] object-cover" />
            </div>
            <div className="mt-6 grid gap-4 grid-cols-2 lg:grid-cols-4">
              <div className="glass-card rounded-2xl p-4"><p className="text-xs font-bold uppercase tracking-wider text-[#819078]">Category</p><p className="mt-1 font-black text-[#31503a]">{equipment.category}</p></div>
              <div className="glass-card rounded-2xl p-4"><p className="text-xs font-bold uppercase tracking-wider text-[#819078]">Condition</p><p className="mt-1 font-black text-[#31503a]">{equipment.condition || "New"}</p></div>
              <div className="glass-card rounded-2xl p-4"><p className="text-xs font-bold uppercase tracking-wider text-[#819078]">Location</p><p className="mt-1 font-black text-[#31503a]">{equipment.location}</p></div>
              <div className="glass-card rounded-2xl p-4"><p className="text-xs font-bold uppercase tracking-wider text-[#819078]">Status</p><p className="mt-1 font-black text-[#31503a]">{equipment.available ? "Available" : "Unavailable"}</p></div>
            </div>
          </section>

          <section className="glass-card h-fit rounded-[2rem] p-6 sm:p-8">
            <p className="text-sm font-black uppercase tracking-[0.18em] text-[#6d8657]">{equipment.category}</p>
            <h1 className="mt-2 text-4xl font-black tracking-tight text-[#17351f]">{equipment.name}</h1>
            <p className="mt-4 leading-7 text-[#687563]">{equipment.description}</p>

            <div className="mt-6 flex items-end justify-between rounded-2xl bg-[#eef4e9] p-5">
              <div><p className="text-sm font-semibold text-[#6f7d69]">Rental price</p><p className="text-3xl font-black text-[#2f6038]">₹{equipment.pricePerDay}</p></div>
              <p className="pb-1 text-sm font-bold text-[#6f7d69]">per day</p>
            </div>

            <form onSubmit={submitBooking} className="mt-6 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <label><span className="mb-2 block text-sm font-bold text-[#31503a]">Start date</span><input className="form-input" type="date" min={today} value={startDate} onChange={(e) => setStartDate(e.target.value)} required /></label>
                <label><span className="mb-2 block text-sm font-bold text-[#31503a]">End date</span><input className="form-input" type="date" min={startDate || today} value={endDate} onChange={(e) => setEndDate(e.target.value)} required /></label>
              </div>

              {estimatedDays > 0 && (
                <div className="rounded-2xl border border-[#dbe5d4] bg-[#f8faf6] p-4 text-sm text-[#5f6f5a]">
                  Estimated: <strong>{estimatedDays} day{estimatedDays > 1 ? "s" : ""}</strong> × ₹{equipment.pricePerDay} = <strong>₹{estimatedDays * equipment.pricePerDay}</strong>. Final price is calculated again by the backend.
                </div>
              )}

              {message && <p className={`rounded-2xl px-4 py-3 text-sm font-semibold ${success ? "bg-[#e6f3e2] text-[#2f6939]" : "bg-[#fdebea] text-[#9c433b]"}`}>{message}</p>}

              <button disabled={!equipment.available || booking} className="w-full rounded-2xl bg-[#2f6038] px-5 py-3 font-bold text-white hover:bg-[#254d2d] disabled:cursor-not-allowed disabled:opacity-50">
                {!equipment.available ? "Currently Unavailable" : booking ? "Sending request..." : user ? "Send Booking Request" : "Login to Book"}
              </button>
            </form>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default EquipmentDetails;
