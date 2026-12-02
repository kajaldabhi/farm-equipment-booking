import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const API_URL = import.meta.env.VITE_API_URL;

function AdminLogin() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  function handleChange(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setMessage("");
    setLoading(true);

    try {
      const response = await fetch(`${API_URL}/api/admin/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Admin login failed");
      }

      localStorage.setItem("farmAdmin", JSON.stringify(data.admin));
      navigate("/admin/dashboard");
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#17351f] px-5 py-14 text-white">
      <div className="mx-auto grid max-w-5xl overflow-hidden rounded-[2rem] border border-white/10 bg-[#21482a] shadow-2xl md:grid-cols-[1fr_1.05fr]">
        <div className="relative hidden min-h-[610px] overflow-hidden md:block">
          <img src="/images/harvester.jpg" alt="Farm equipment" className="absolute inset-0 h-full w-full object-cover opacity-55" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#17351f] via-[#17351f]/50 to-transparent" />
          <div className="absolute bottom-0 p-10">
            <div className="mb-4 inline-flex rounded-full bg-white/15 px-4 py-2 text-sm font-bold backdrop-blur">Admin Workspace</div>
            <h1 className="text-4xl font-black leading-tight">Manage equipment and booking decisions.</h1>
            <p className="mt-4 max-w-sm leading-7 text-[#d9e8d4]">This login checks the admin document you manually create in MongoDB Compass.</p>
          </div>
        </div>

        <div className="bg-[#fbfcf7] p-7 text-[#17351f] sm:p-10 md:p-12">
          <Link to="/" className="text-sm font-bold text-[#5c775f] hover:underline">← User website</Link>
          <div className="mt-14">
            <div className="grid h-14 w-14 place-items-center rounded-2xl bg-[#dfead3] text-2xl">🛡️</div>
            <p className="mt-6 text-xs font-black uppercase tracking-[0.18em] text-[#6d8657]">Administrator</p>
            <h2 className="mt-2 text-3xl font-black">Admin Login</h2>
            <p className="mt-3 leading-6 text-[#71806c]">Use the email and password stored in the local <strong>admins</strong> collection.</p>

            <form onSubmit={handleSubmit} className="mt-8 space-y-5">
              <label className="block">
                <span className="mb-2 block text-sm font-bold text-[#31503a]">Admin email</span>
                <input className="form-input" type="email" name="email" value={form.email} onChange={handleChange} placeholder="admin@farm.com" required />
              </label>
              <label className="block">
                <span className="mb-2 block text-sm font-bold text-[#31503a]">Password</span>
                <input className="form-input" type="password" name="password" value={form.password} onChange={handleChange} placeholder="admin123" required />
              </label>

              {message && <p className="rounded-2xl bg-[#fdebea] px-4 py-3 text-sm font-semibold text-[#9c433b]">{message}</p>}

              <button disabled={loading} className="w-full rounded-2xl bg-[#234b2c] px-5 py-3 font-bold text-white hover:bg-[#1d3f25] disabled:opacity-60">
                {loading ? "Checking admin..." : "Enter Admin Panel"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminLogin;
