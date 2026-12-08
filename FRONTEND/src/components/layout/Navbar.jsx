import { useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ArrowUpRight, Menu, X } from "lucide-react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  const closeMenu = () => setMenuOpen(false);

  const navLinkClass = ({ isActive }) =>
    `text-[14px] font-medium transition-colors duration-200 ${
      isActive
        ? "text-primary"
        : "text-text-secondary hover:text-primary"
    }`;

  const scrollToSection = (sectionId) => {
    closeMenu();

    if (location.pathname !== "/") {
      window.location.href = `/#${sectionId}`;
      return;
    }

    document.getElementById(sectionId)?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-white/95 backdrop-blur-md">

      <div className="page-container flex h-[78px] items-center justify-between">

        {/* Logo */}
        <Link
          to="/"
          onClick={closeMenu}
          className="flex items-center"
        >
          <span className="text-[28px] font-bold tracking-[-1.8px] text-primary">
            sahayak<span className="text-terracotta">.</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-10 md:flex">

          <NavLink to="/" end className={navLinkClass}>
            Home
          </NavLink>

          <NavLink to="/schemes" className={navLinkClass}>
            Explore schemes
          </NavLink>

          <button
            onClick={() => scrollToSection("how-it-works")}
            className="text-[14px] font-medium text-text-secondary transition-colors hover:text-primary"
          >
            How it works
          </button>

        </nav>

        {/* Desktop CTA */}
        <Link
          to="/profile"
          className="btn-primary group hidden md:inline-flex"
        >
          Check eligibility
          <ArrowUpRight
            size={16}
            className="transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1"
          />
        </Link>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-border text-primary transition-colors hover:bg-primary-light md:hidden"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>

      </div>

      {/* Mobile Navigation */}
      {menuOpen && (
        <div className="border-t border-border bg-white px-5 pb-6 pt-3 md:hidden">

          <nav className="flex flex-col">

            <NavLink
              to="/"
              end
              onClick={closeMenu}
              className={({ isActive }) =>
                `border-b border-border py-4 text-sm font-medium ${
                  isActive ? "text-primary" : "text-text-secondary"
                }`
              }
            >
              Home
            </NavLink>

            <NavLink
              to="/schemes"
              onClick={closeMenu}
              className={({ isActive }) =>
                `border-b border-border py-4 text-sm font-medium ${
                  isActive ? "text-primary" : "text-text-secondary"
                }`
              }
            >
              Explore schemes
            </NavLink>

            <button
              onClick={() => scrollToSection("how-it-works")}
              className="border-b border-border py-4 text-left text-sm font-medium text-text-secondary"
            >
              How it works
            </button>

          </nav>

          <Link
            to="/profile"
            onClick={closeMenu}
            className="btn-primary mt-5 w-full"
          >
            Check eligibility
            <ArrowUpRight size={16} />
          </Link>

        </div>
      )}

    </header>
  );
}

export default Navbar;