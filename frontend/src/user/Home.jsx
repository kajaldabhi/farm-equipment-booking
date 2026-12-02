import { Link } from "react-router-dom";
import UserNavbar from "../components/UserNavbar";
import Footer from "../components/Footer";

/**
 * Home Component
 * This is the very first page users see when they visit our website!
 * It is mostly a static "Landing Page" made of HTML and Tailwind CSS classes,
 * meaning it doesn't need to fetch data from the backend to display.
 */
function Home() {
  return (
    // 'page-shell' is a custom CSS class we made in index.css to set the background color
    <div className="page-shell">
      {/* We import our Navbar component so we don't have to copy-paste the header code on every single page! */}
      <UserNavbar />

      <main>
        {/* === HERO SECTION (The big intro area at the top) === */}
        <section className="soft-grid relative overflow-hidden">
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:py-24">
            
            {/* Left side: Text and Buttons */}
            <div>
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#d8e3cd] bg-white/80 px-4 py-2 text-sm font-bold text-[#42604a] shadow-sm">
                <span>🌱</span> Simple booking for smarter farming
              </div>
              <h1 className="max-w-3xl text-5xl font-black leading-[1.04] tracking-tight text-[#17351f] md:text-6xl">
                Farm equipment,
                <span className="block text-[#5f7c3f]">ready when you need it.</span>
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-[#657160]">
                Browse tractors, harvesters, ploughs and more. Choose dates, send a booking request, and track confirmation from one simple dashboard.
              </p>

              {/* Call to Action Buttons */}
              <div className="mt-8 flex flex-wrap gap-3">
                <Link to="/equipment" className="rounded-full bg-[#2f6038] px-6 py-3 font-bold text-white shadow-lg shadow-[#2f6038]/20 hover:bg-[#254d2d]">
                  Explore Equipment
                </Link>
                <Link to="/register" className="rounded-full border border-[#cad8c2] bg-white px-6 py-3 font-bold text-[#2f6038] hover:bg-[#f5f8f1]">
                  Create Account
                </Link>
              </div>

              {/* Small Stats Grid underneath the buttons */}
              <div className="mt-10 grid max-w-xl grid-cols-3 gap-3">
                {/* We use `.map()` here as a shortcut to render 3 small boxes without writing HTML 3 times */}
                {[['100%', 'Local data'], ['3 steps', 'Easy booking'], ['₹/day', 'Clear pricing']].map(([big, small]) => (
                  <div key={small} className="rounded-2xl border border-[#e1e7db] bg-white/75 p-4">
                    <p className="text-xl font-black text-[#2f6038]">{big}</p>
                    <p className="mt-1 text-xs font-semibold text-[#7e8b78]">{small}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right side: The big featured Image */}
            <div className="relative">
              {/* These empty divs just create the glowing blurry circles behind the image */}
              <div className="absolute -left-6 top-10 h-28 w-28 rounded-full bg-[#dce7bd] blur-2xl" />
              <div className="absolute -right-5 bottom-6 h-36 w-36 rounded-full bg-[#cfe2cf] blur-2xl" />
              
              <div className="relative overflow-hidden rounded-[2.25rem] border border-white bg-white p-3 shadow-2xl shadow-[#35593d]/15">
                <img src="/images/tractor.jpg" alt="Farm tractor" className="h-[470px] w-full rounded-[1.7rem] object-cover" />
                
                {/* A small floating card positioned over the bottom of the image */}
                <div className="absolute bottom-8 left-8 right-8 rounded-[1.5rem] border border-white/60 bg-white/90 p-5 shadow-xl backdrop-blur">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#83917d]">Featured</p>
                      <p className="mt-1 text-xl font-black text-[#17351f]">Modern Farm Equipment</p>
                    </div>
                    <div className="rounded-full bg-[#e9f2df] px-4 py-2 text-sm font-bold text-[#2e6338]">Ready to book</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* === HOW IT WORKS SECTION === */}
        <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
          <div className="mb-10 max-w-2xl">
            <p className="text-sm font-black uppercase tracking-[0.18em] text-[#6a8255]">How it works</p>
            <h2 className="mt-2 text-3xl font-black tracking-tight text-[#17351f] md:text-4xl">Three simple steps from field to booking</h2>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {/* Again, we map over an array of data to create 3 cards easily */}
            {[
              ['01', 'Browse', 'Compare available equipment, price per day, location and details.'],
              ['02', 'Request', 'Choose your dates. The backend calculates the total price automatically.'],
              ['03', 'Track', 'See whether the admin has confirmed or rejected your booking request.'],
            ].map(([number, title, text]) => (
              <div key={number} className="glass-card rounded-[1.75rem] p-6">
                <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#2f6038] font-black text-white">{number}</div>
                <h3 className="text-xl font-black text-[#17351f]">{title}</h3>
                <p className="mt-3 leading-7 text-[#687563]">{text}</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default Home;
