import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import AdminNavbar from "../components/AdminNavbar";

const API_URL = import.meta.env.VITE_API_URL;

const emptyForm = {
  name: "",
  category: "Tractor",
  description: "",
  pricePerDay: "",
  location: "",
  image: "tractor.jpg",
  condition: "New",
  available: true,
};

const imageOptions = [
  "tractor.jpg",
  "harvester.jpg",
  "plough.jpg",
  "seeder.jpg",
  "cultivator.jpg",
  "sprayer.jpg",
];

function ManageEquipment() {
  const admin = localStorage.getItem("farmAdmin");
  const [equipment, setEquipment] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState("");
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("success");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (admin) loadEquipment();
  }, []);

  async function loadEquipment() {
    try {
      const response = await fetch(`${API_URL}/api/equipment`);
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || "Could not load equipment");
      setEquipment(data);
    } catch (error) {
      showMessage(error.message, "error");
    }
  }

  function showMessage(text, type = "success") {
    setMessage(text);
    setMessageType(type);
  }

  function handleChange(event) {
    const { name, value, type, checked } = event.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setSaving(true);
    setMessage("");

    const payload = { ...form, pricePerDay: Number(form.pricePerDay) };
    const url = editingId ? `${API_URL}/api/equipment/${editingId}` : `${API_URL}/api/equipment`;
    const method = editingId ? "PUT" : "POST";

    try {
      const response = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || "Could not save equipment");

      // c) query
      showMessage(data.message);     // Show success message
      setForm(emptyForm);            // Clear the form
      setEditingId("");              // Exit edit mode
      await loadEquipment();         // Refresh the equipment list

      
    } catch (error) {
      showMessage(error.message, "error");
    } finally {
      setSaving(false);
    }
  }

  /*async function handleSubmit(event) {
    event.preventDefault();
    setSaving(true);
    setMessage("");

    // Frontend validation
    if (
      !form.name.trim() ||
      !form.category.trim() ||
      !form.description.trim() ||
      !form.location.trim() ||
      !form.pricePerDay
    ) {
      showMessage("Please fill all required fields.", "error");
      setSaving(false);
      return;
    }

    const payload = { ...form, pricePerDay: Number(form.pricePerDay) };
    const url = editingId
      ? `${API_URL}/api/equipment/${editingId}`
      : `${API_URL}/api/equipment`;
    const method = editingId ? "PUT" : "POST";

    try {
      const response = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!response.ok)
        throw new Error(data.message || "Could not save equipment");

      showMessage(data.message);
      setForm(emptyForm);
      setEditingId("");
      await loadEquipment();
    } catch (error) {
      showMessage(error.message, "error");
    } finally {
      setSaving(false);
    }
  }*/

  //add edit

  function startEdit(item) {
    setEditingId(item._id);
    setForm({
      name: item.name,
      category: item.category,
      description: item.description,
      pricePerDay: item.pricePerDay,
      location: item.location,
      image: item.image,
      condition: item.condition || "New",
      available: item.available,
    });
    setMessage("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function cancelEdit() {
    setEditingId("");
    setForm(emptyForm);
    setMessage("");
  }

  async function deleteEquipment(id, name) {
    const shouldDelete = window.confirm(`Delete ${name}?`);
    if (!shouldDelete) return;

    try {
      const response = await fetch(`${API_URL}/api/equipment/${id}`, { method: "DELETE" });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || "Could not delete equipment");
      showMessage(data.message);
      await loadEquipment();
    } catch (error) {
      showMessage(error.message, "error");
    }
  }

  if (!admin) return <Navigate to="/admin/login" replace />;

  return (
    <div className="min-h-screen bg-[#f4f6ef]">
      <AdminNavbar />
      <main className="mx-auto max-w-7xl px-5 py-10 lg:px-8">
        <div>
          <p className="text-sm font-black uppercase tracking-[0.18em] text-[#6d8657]">Catalogue</p>
          <h1 className="mt-2 text-4xl font-black tracking-tight text-[#17351f]">Manage Equipment</h1>
          <p className="mt-2 text-[#71806c]">Add, edit or delete local equipment records. Nothing is inserted automatically.</p>
        </div>

        <div className="mt-8 grid gap-7 xl:grid-cols-[390px_1fr]">
          <section className="h-fit rounded-[1.75rem] border border-[#dfe7d8] bg-white p-6 shadow-sm xl:sticky xl:top-28">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-xs font-black uppercase tracking-[0.16em] text-[#7a8c71]">{editingId ? "Editing" : "New item"}</p>
                <h2 className="mt-1 text-2xl font-black text-[#17351f]">{editingId ? "Update equipment" : "Add equipment"}</h2>
              </div>
              <div className="grid h-11 w-11 place-items-center rounded-2xl bg-[#edf3e8] text-xl">🚜</div>
            </div>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <label className="block"><span className="mb-2 block text-sm font-bold text-[#31503a]">Name</span><input className="form-input" name="name" value={form.name} onChange={handleChange} placeholder="Mahindra Tractor" required /></label>
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-1">
                <label className="block"><span className="mb-2 block text-sm font-bold text-[#31503a]">Category</span><input className="form-input" name="category" value={form.category} onChange={handleChange} placeholder="Tractor" required /></label>
                <label className="block"><span className="mb-2 block text-sm font-bold text-[#31503a]">Price / day</span><input className="form-input" type="number" min="1" name="pricePerDay" value={form.pricePerDay} onChange={handleChange} placeholder="2500" required /></label>
              </div>
              <label className="block"><span className="mb-2 block text-sm font-bold text-[#31503a]">Location</span><input className="form-input" name="location" value={form.location} onChange={handleChange} placeholder="Ahmedabad" required /></label>
              <label className="block"><span className="mb-2 block text-sm font-bold text-[#31503a]">Local image</span><select className="form-input" name="image" value={form.image} onChange={handleChange}>{imageOptions.map((image) => <option key={image}>{image}</option>)}</select></label>
              <label className="block"><span className="mb-2 block text-sm font-bold text-[#31503a]">Description</span><textarea className="form-input min-h-28 resize-y" name="description" value={form.description} onChange={handleChange} placeholder="Short beginner-friendly equipment description..." required /></label>

              {/* new ADD */}
              <label className="block">
                <span className="mb-2 block text-sm font-bold text-[#31503a]">Condition</span>
                <select className="form-input" name="condition" value={form.condition} onChange={handleChange}>
                  {['New', 'Good', 'Needs Repair'].map((condition) => (
                    <option key={condition} value={condition}>{condition}</option>
                  ))}
                </select>
              </label>

              <label className="flex items-center gap-3 rounded-2xl bg-[#f6f8f3] p-4 text-sm font-bold text-[#31503a]"><input type="checkbox" name="available" checked={form.available} onChange={handleChange} className="h-4 w-4" /> Available for booking</label>

              {message && <p className={`rounded-2xl px-4 py-3 text-sm font-semibold ${messageType === "success" ? "bg-[#e6f3e2] text-[#2f6939]" : "bg-[#fdebea] text-[#9c433b]"}`}>{message}</p>}

              <div className="flex gap-2">
                <button disabled={saving} className="flex-1 rounded-2xl bg-[#2f6038] px-4 py-3 font-bold text-white hover:bg-[#254d2d] disabled:opacity-60">{saving ? "Saving..." : editingId ? "Update" : "Add Equipment"}</button>
                {editingId && <button type="button" onClick={cancelEdit} className="rounded-2xl border border-[#ced9c7] px-4 py-3 font-bold text-[#31503a]">Cancel</button>}
              </div>
            </form>
          </section>

          <section>
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-2xl font-black text-[#17351f]">Current catalogue</h2>
              <span className="rounded-full bg-[#e9efe4] px-4 py-2 text-sm font-bold text-[#53705a]">{equipment.length} items</span>
            </div>

            {equipment.length === 0 ? (
              <div className="rounded-[1.75rem] border border-dashed border-[#ccd8c4] bg-white p-12 text-center text-[#71806c]">No equipment yet. Use the form to create the first record.</div>
            ) : (
              <div className="grid gap-4 md:grid-cols-2">
                {equipment.map((item) => (
                  <article key={item._id} className="overflow-hidden rounded-[1.6rem] border border-[#dfe7d8] bg-white shadow-sm">
                    <img src={`/images/${item.image}`} alt={item.name} className="h-44 w-full object-cover" />
                    <div className="p-5">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          {/* The line below now shows both Category and Condition */}
                          <p className="text-xs font-black uppercase tracking-wider text-[#84917e]">{item.category} • {item.condition || "New"}</p>
                          <h3 className="mt-1 text-xl font-black text-[#17351f]">{item.name}</h3>
                        </div>
                        <span className={`rounded-full px-3 py-1 text-xs font-bold ${item.available ? "bg-[#e5f4df] text-[#2b6536]" : "bg-[#f7dfdc] text-[#984137]"}`}>{item.available ? "Available" : "Unavailable"}</span>
                      </div>
                      <p className="mt-3 line-clamp-2 text-sm leading-6 text-[#6d7868]">{item.description}</p>
                      <div className="mt-4 flex items-center justify-between border-t border-[#edf0e8] pt-4">
                        <div><p className="text-xs text-[#84917e]">{item.location}</p><p className="font-black text-[#2f6038]">₹{item.pricePerDay}/day</p></div>
                        <div className="flex gap-2">

                          {/*   add edit button */}
                          <button onClick={() => startEdit(item)} className="rounded-xl bg-[#edf3e8] px-3 py-2 text-sm font-bold text-[#31503a]">Edit</button>

                          <button onClick={() => deleteEquipment(item._id, item.name)} className="rounded-xl bg-[#fdebea] px-3 py-2 text-sm font-bold text-[#984137]">Delete</button>
                        </div>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>
        </div>
      </main>
    </div>
  );
}

export default ManageEquipment;
