import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

function Footer() {
  return (
    <footer className="border-t border-border bg-background">

      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-10">

        <div className="flex flex-col justify-between gap-10 sm:flex-row sm:items-start">

          {/* Brand */}
          <div>

            <Link
              to="/"
              className="text-[25px] font-bold tracking-[-1.5px] text-primary"
            >
              sahayak<span className="text-terracotta">.</span>
            </Link>

            <p className="mt-3 max-w-xs text-sm leading-6 text-text-secondary">
              Making government schemes easier to discover,
              understand and access.
            </p>

          </div>

          {/* Links */}
          <div className="flex flex-col gap-4 sm:items-end">

            <Link
              to="/schemes"
              className="text-sm text-text-secondary transition-colors hover:text-primary"
            >
              Explore schemes
            </Link>

            <Link
              to="/profile"
              className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:gap-3"
            >
              Check eligibility
              <ArrowUpRight size={15} />
            </Link>

          </div>

        </div>

        {/* Bottom */}
        <div className="mt-10 flex flex-col gap-3 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">

          <p className="text-xs text-text-secondary">
            © {new Date().getFullYear()} SAHAYAK.
          </p>

          <p className="text-xs text-text-secondary">
            Information for awareness and guidance.
          </p>

        </div>

      </div>

    </footer>
  );
}

export default Footer;