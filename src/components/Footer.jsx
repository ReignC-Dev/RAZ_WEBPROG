import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="border-t border-[#111827]/10 bg-[#f9fafb] text-[#111827]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-[1.2fr_0.9fr_0.9fr]">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-[#6b7280]">
              Clutch Notes
            </p>

            <h2 className="mt-4 text-2xl font-semibold tracking-[-0.04em] text-[#111827]">
              Fast coverage, sharp analysis, and clutch-time storytelling.
            </h2>

            <p className="mt-4 max-w-xl text-sm leading-7 text-[#374151]">
              ClutchPlay Daily delivers NBA game breakdowns, player insights,
              trade updates, and highlight-driven coverage designed for fans who
              want clarity and depth in every possession.
            </p>
          </div>

          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-[#6b7280]">
              Quick links
            </p>

            <nav className="mt-4 flex flex-col gap-3 text-sm text-[#111827]">
              <Link to="/" className="transition hover:text-[#2563eb]">
                Home
              </Link>
              <Link to="/about" className="transition hover:text-[#2563eb]">
                About
              </Link>
              <Link to="/articles" className="transition hover:text-[#2563eb]">
                Articles
              </Link>
              <Link to="/signin" className="transition hover:text-[#2563eb]">
                Sign In
              </Link>
              <Link to="/signup" className="transition hover:text-[#2563eb]">
                Sign Up
              </Link>
            </nav>
          </div>

          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-[#6b7280]">
              Stay updated
            </p>

            <p className="mt-4 max-w-sm text-sm leading-7 text-[#374151]">
              Follow ClutchPlay Daily for consistent NBA coverage across games,
              players, and league storylines throughout the season.
            </p>

            <div className="mt-6 rounded-3xl border border-[#111827]/10 bg-white p-4 text-sm text-[#374151]">
              Email:{" "}
              <span className="font-semibold text-[#111827]">
                hello@clutchplaydaily.com
              </span>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-[#111827]/10 pt-6 text-sm text-[#6b7280] sm:flex sm:items-center sm:justify-between">
          <p>
            Built like a playbook: structured, fast, and made for every NBA fan.
          </p>
          <p>&copy; {new Date().getFullYear()} ClutchPlay Daily.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;