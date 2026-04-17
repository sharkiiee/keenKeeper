import React from "react";
import { Clock3, House } from "lucide-react";
import { NavLink } from "react-router-dom";
import { ChartSpline } from 'lucide-react';

const navItems = [
  { to: "/", label: "Home", icon: House, end: true },
  { to: "/timeline", label: "Timeline", icon: Clock3 },
  { to: "/stats", label: "Stats", icon: ChartSpline },
];

const Navbar = () => {
  return (
    <header className="border-b border-[#d8e1dc] bg-white">
      <div className="mx-auto flex h-auto max-w-350 flex-col items-center justify-between gap-3 px-5 py-3 sm:h-18 sm:flex-row sm:gap-0 sm:py-0">
        <NavLink
          to="/"
          className="inline-flex items-center gap-[0.55rem] text-[#0e1c16] no-underline"
          end
        >
          <img
            src="/logo.webp"
            alt="KeenKeeper"
            className="h-[90%] object-contain"
          />
        </NavLink>

        <nav
          className="inline-flex items-center gap-2"
          aria-label="Main navigation"
        >
          {navItems.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                [
                  "inline-flex items-center gap-1.5 rounded-sm border px-2.5 py-1.5 text-[0.78rem] no-underline transition-all duration-200",
                  isActive
                    ? "border-[#244D3F] bg-[#244D3F] text-white"
                    : "border-transparent bg-transparent text-[#5f6f68] hover:bg-[#edf2ef] hover:text-[#214336]",
                ].join(" ")
              }
            >
              <Icon size={14} aria-hidden="true" />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
