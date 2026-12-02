import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="mt-auto border-t border-[#dfe7d8] bg-[#fbfcf7]/95">
      <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-7 text-sm text-[#667360] sm:flex-row sm:items-center sm:justify-between lg:px-8">
        <p>© 2026 FarmEquip Booking System</p>
        <Link to="/admin/login" target="_blank" rel="noopener noreferrer" className="font-semibold text-[#31503a] hover:underline">
          Admin Login
        </Link>
      </div>
    </footer>
  );
}

export default Footer;
