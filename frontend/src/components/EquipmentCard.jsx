// Link is used to let users click the "View" button to go to a new page
import { Link } from "react-router-dom";

/**
 * EquipmentCard Component
 * This is a "reusable component". We can use this card on the Home page, 
 * the Equipment List page, or anywhere else we want to show a single piece of equipment.
 * 
 * It expects to receive an `item` object as a "prop" (property).
 * This `item` contains the details from the database (like name, price, and image).
 */
function EquipmentCard({ item }) {
  return (
    // The `<article>` is our main card container
    // It has a hover effect that makes it slightly float up and adds a shadow (`hover:-translate-y-1 hover:shadow-xl`)
    <article className="group overflow-hidden rounded-[1.75rem] border border-[#dfe7d8] bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#31503a]/10">
      
      {/* === IMAGE SECTION === */}
      <div className="relative h-52 overflow-hidden bg-[#edf2e8]">
        <img
          // We load the image directly from the public/images folder
          src={`/images/${item.image}`}
          alt={item.name}
          // `group-hover:scale-105` makes the image zoom in slightly when you hover over the card!
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        
        {/* AVAILABILITY BADGE */}
        {/* We use a ternary operator (?) to change the color based on if it's available or not */}
        <span className={`absolute left-4 top-4 rounded-full px-3 py-1 text-xs font-bold ${item.available ? "bg-[#e5f4df] text-[#2b6536]" : "bg-[#f7dfdc] text-[#984137]"}`}>
          {item.available ? "Available" : "Unavailable"}
        </span>
      </div>

      {/* === DETAILS SECTION === */}
      <div className="p-5">
        <div className="mb-3 flex items-start justify-between gap-3">
          
          {/* Category & Name */}
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#82927b]">{item.category}</p>
            <h3 className="mt-1 text-xl font-black text-[#17351f]">{item.name}</h3>
          </div>
          
          {/* Price Box */}
          <div className="rounded-2xl bg-[#f3f6ed] px-3 py-2 text-right">
            <p className="text-lg font-black text-[#2f6038]">₹{item.pricePerDay}</p>
            <p className="text-[11px] text-[#82927b]">per day</p>
          </div>
        </div>

        {/* Description */}
        {/* `line-clamp-2` automatically adds "..." if the description is more than 2 lines long! */}
        <p className="line-clamp-2 min-h-12 text-sm leading-6 text-[#667360]">{item.description}</p>
        
        {/* === BOTTOM FOOTER (Location & Button) === */}
        <div className="mt-4 flex items-center justify-between gap-3 border-t border-[#edf0e8] pt-4">
          <span className="text-sm font-medium text-[#667360]">📍 {item.location}</span>
          
          {/* 
            This Link points to `/equipment/{the_database_id}`.
            When clicked, React Router will load the EquipmentDetails page for this specific item!
          */}
          <Link to={`/equipment/${item._id}`} className="rounded-full bg-[#2f6038] px-4 py-2 text-sm font-bold text-white hover:bg-[#254d2d]">
            View
          </Link>
        </div>
      </div>
    </article>
  );
}

export default EquipmentCard;
