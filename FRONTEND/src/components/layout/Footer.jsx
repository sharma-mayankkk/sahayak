import { Link } from "react-router-dom";
import { Heart, Compass, ShieldCheck } from "lucide-react";

function Footer() {
  return (
    <footer className="relative mt-12 overflow-hidden bg-[#263D2D] text-white">

      {/* Decorative Background */}
      <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full border border-white/[0.07]" />
      <div className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full border border-white/[0.07]" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">

        {/* INTRODUCTION */}
        <div className="border-b border-white/15 py-9">
          <h2 className="max-w-2xl font-heading text-3xl font-semibold leading-tight !text-white sm:text-4xl">
            The right support can change a{" "}
            <span className="!text-[#E5BD83] italic">life.</span>
          </h2>

          <p className="mt-3 max-w-lg text-sm leading-6 text-white/75">
            Discover government schemes, understand their benefits
            and find the support you deserve.
          </p>
        </div>

        {/* MAIN FOOTER */}
        <div className="grid gap-8 py-9 sm:grid-cols-2 lg:grid-cols-[1.5fr_0.7fr_0.8fr] lg:gap-12">

          {/* BRAND */}
          <div>
            <Link
              to="/"
              className="inline-flex items-center font-body text-[29px] font-bold tracking-[-1.8px] text-white"
            >
              sahayak<span className="text-[#D5A879]">.</span>
            </Link>

            <p className="mt-3 max-w-sm text-xs leading-6 text-white/65">
              Making government schemes easier to discover,
              understand and access. Because knowing your
              opportunities is the first step forward.
            </p>

            <div className="mt-4 flex items-center gap-2 text-xs text-white/60">
              <Compass size={15} className="text-[#D5A879]" />
              Discover. Understand. Move forward.
            </div>
          </div>

          {/* NAVIGATION */}
          <div>
            <h4 className="mb-4 text-[10px] font-bold uppercase tracking-[0.17em] text-[#D5A879]">
              Navigation
            </h4>

            <div className="flex flex-col items-start gap-3">
              <Link to="/" className="text-xs text-white/65 transition-colors hover:text-white">
                Home
              </Link>

              <Link to="/schemes" className="text-xs text-white/65 transition-colors hover:text-white">
                Explore schemes
              </Link>

              <Link to="/profile" className="text-xs text-white/65 transition-colors hover:text-white">
                Your profile
              </Link>
            </div>
          </div>

          {/* COMMITMENT */}
          <div>
            <h4 className="mb-4 text-[10px] font-bold uppercase tracking-[0.17em] text-[#D5A879]">
              Our commitment
            </h4>

            <div className="flex items-start gap-3">
              <ShieldCheck size={18} className="mt-0.5 shrink-0 text-[#A9C49F]" />

              <div>
                <p className="text-xs font-semibold text-white">
                  Information first
                </p>
                <p className="mt-1 text-xs leading-5 text-white/60">
                  Helping people make informed decisions.
                </p>
              </div>
            </div>

            <div className="mt-4 flex items-center gap-2 text-xs text-white/60">
              <Heart size={13} className="text-[#D5A879]" />
              Built to make opportunities accessible.
            </div>
          </div>

        </div>

        {/* BOTTOM BAR */}
        <div className="flex flex-col gap-3 border-t border-white/15 py-5 sm:flex-row sm:items-center sm:justify-between">

          <p className="text-[11px] text-white/55">
            © {new Date().getFullYear()} SAHAYAK. All rights reserved.
          </p>

          <p className="max-w-xl text-[10px] leading-5 text-white/55 sm:text-right">
            Independent information platform. Not affiliated with any
            government department. Verify details through official sources.
          </p>

        </div>

      </div>
    </footer>
  );
}

export default Footer;