// useEffect runs code automatically when the component first loads on the screen
// useMemo remembers complex calculations so we don't have to redo them unnecessarily
// useState remembers data (like the list of equipment)
import { useEffect, useMemo, useState } from "react";
import UserNavbar from "../components/UserNavbar";
import EquipmentCard from "../components/EquipmentCard";
import Footer from "../components/Footer";

const API_URL = import.meta.env.VITE_API_URL;

function EquipmentList() {
  
  // === STATE VARIABLES ===
  // Remembers the full list of equipment we download from the backend
  const [equipment, setEquipment] = useState([]);
  
  // Remembers what the user typed in the search bar
  const [search, setSearch] = useState("");
  
  // Remembers which category they selected in the dropdown menu
  const [category, setCategory] = useState("All");
  
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);

  // === USE EFFECT ===
  // Because the second argument is `[]` (an empty array), 
  // this code ONLY runs exactly ONE time when the page first loads!
  useEffect(() => {
    loadEquipment();
  }, []);

  // This function fetches data from our backend
  async function loadEquipment() {
    try {
      // 1. Send a GET request to our backend
      const response = await fetch(`${API_URL}/api/equipment`);
      // 2. Parse the JSON response
      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.message || "Could not load equipment");
      }
      
      // 3. Save the data into our React state so it shows up on screen!
      setEquipment(data);
    } catch (error) {
      setMessage(error.message);
    } finally {
      // 4. Hide the "Loading..." text
      setLoading(false);
    }
  }

  // === USE MEMO ===
  // This looks at our equipment list and automatically extracts a list of unique categories.
  // We use `useMemo` so it doesn't recalculate this list every time the user types a letter in the search bar.
  const categories = useMemo(() => {
    // 1. Look at every item and pull out just its category string.
    // 2. Put it in a `Set` (which automatically deletes duplicates!).
    // 3. Add "All" to the beginning of the list.
    return ["All", ...new Set(equipment.map((item) => item.category).filter(Boolean))];
  }, [equipment]);

  // === FILTER LOGIC ===
  // This takes our huge list of equipment and filters it down based on the search bar and category dropdown
  const filteredEquipment = equipment.filter((item) => {
    // Combine the name, category, and location into one long string to search through
    const text = `${item.name} ${item.category} ${item.location}`.toLowerCase();
    
    // Does our long string contain the word they typed in the search bar?
    const matchesSearch = text.includes(search.toLowerCase());
    
    // Is the dropdown set to "All", OR does it exactly match this item's category?
    const matchesCategory = category === "All" || item.category === category;
    
    // Keep this item ONLY if it matches BOTH conditions!
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="page-shell">
      <UserNavbar />
      <main className="mx-auto max-w-7xl px-5 py-12 lg:px-8">
        
        {/* === HEADER === */}
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.18em] text-[#6d8657]">Equipment Yard</p>
            <h1 className="mt-2 text-4xl font-black tracking-tight text-[#17351f]">Find the right machine for your field</h1>
            <p className="mt-3 max-w-2xl leading-7 text-[#6f7b69]">All equipment shown here comes directly from the local MongoDB database after the admin adds it.</p>
          </div>
          <div className="rounded-2xl bg-[#edf3e8] px-5 py-3 text-sm font-bold text-[#42604a]">
            {/* Show how many items exist in total! */}
            {equipment.length} equipment item{equipment.length === 1 ? "" : "s"}
          </div>
        </div>

        {/* === SEARCH & FILTER BAR === */}
        <div className="mt-8 grid gap-3 rounded-[1.5rem] border border-[#dfe7d8] bg-white p-4 shadow-sm md:grid-cols-[1fr_220px]">
          
          <input
            className="form-input"
            value={search} // Controlled by our search state
            onChange={(event) => setSearch(event.target.value)} // Updates state when typed
            placeholder="Search by name, category or location..."
          />
          
          <select className="form-input" value={category} onChange={(event) => setCategory(event.target.value)}>
            {/* Map over our unique categories to create <option> tags automatically */}
            {categories.map((item) => <option key={item}>{item}</option>)}
          </select>
        </div>

        {message && <p className="mt-6 rounded-2xl bg-[#fdebea] p-4 font-semibold text-[#9c433b]">{message}</p>}

        {/* === MAIN CONTENT === */}
        {loading ? (
          // IF WAITING FOR BACKEND:
          <div className="py-20 text-center font-semibold text-[#71806c]">Loading equipment...</div>
        ) : filteredEquipment.length === 0 ? (
          // IF NO DATA WAS FOUND:
          <div className="mt-8 rounded-[2rem] border border-dashed border-[#ccd8c4] bg-[#f7f9f3] p-12 text-center">
            <div className="text-4xl">🌾</div>
            <h2 className="mt-4 text-xl font-black text-[#31503a]">No equipment found</h2>
            <p className="mt-2 text-[#71806c]">If the database is empty, login as admin and add the first equipment item.</p>
          </div>
        ) : (
          // IF WE HAVE DATA:
          <div className="mt-8 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {/* Take our filtered list, and render one <EquipmentCard> for every single item! */}
            {filteredEquipment.map((item) => <EquipmentCard key={item._id} item={item} />)}
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}

export default EquipmentList;
