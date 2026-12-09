import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  GraduationCap,
  Sprout,
  HeartPulse,
  Users,
  ClipboardList,
  Search,
  FileText,
  MapPin,
} from "lucide-react";

import api from "../services/api";

const categories = [
  {
    name: "Education",
    description: "Scholarships and student assistance.",
    icon: GraduationCap,
    image: "/education.png",
    background: "#F1E6C8",
  },
  {
    name: "Agriculture",
    description: "Financial support for farmers.",
    icon: Sprout,
    image: "/farming.png",
    background: "#E8E5CF",
  },
  {
    name: "Healthcare",
    description: "Medical assistance and health coverage.",
    icon: HeartPulse,
    image: "/healthcare.png",
    background: "#E5EBE7",
  },
  {
    name: "Social Welfare",
    description: "Support for individuals and families.",
    icon: Users,
    image: "/welfare.png",
    background: "#F0DFD3",
  },
];

const steps = [
  {
    number: "01",
    title: "Create your profile",
    description: "Share a few basic details about yourself.",
    icon: ClipboardList,
  },
  {
    number: "02",
    title: "Check eligibility",
    description: "See which scheme requirements match your profile.",
    icon: Search,
  },
  {
    number: "03",
    title: "Explore schemes",
    description: "Understand benefits and application steps.",
    icon: FileText,
  },
];

function Home() {
  const [schemes, setSchemes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const fetchSchemes = async () => {
      try {
        const response = await api.get("/schemes");
        const payload = response.data;

        const schemeList = Array.isArray(payload)
          ? payload
          : payload.schemes ||
          payload.data?.schemes ||
          payload.data ||
          [];

        setSchemes(
          Array.isArray(schemeList) ? schemeList.slice(0, 3) : []
        );
      } catch (err) {
        console.error("Failed to fetch schemes:", err);
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    fetchSchemes();
  }, []);

  return (
    <main>
      {/* HERO */}
      <section className="border-b border-border">
        <div className="page-container grid items-center gap-8 py-10 lg:grid-cols-[0.92fr_1.08fr] lg:gap-12 lg:py-12">
          <div className="relative z-10">
            <p className="editorial-kicker">
              A companion for every need
            </p>

            <h1 className="mt-6 max-w-xl text-[44px] leading-[1.02] tracking-[-0.035em] sm:text-[58px] lg:text-[66px]">
              Find the support
              <em className="block font-normal text-primary">
                you deserve.
              </em>
            </h1>

            <p className="mt-6 max-w-[520px] text-[16px] leading-7 text-text-secondary">
              Discover government schemes, check whether they fit your
              circumstances, and understand the next step - in clear,
              human language.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/profile" className="btn-primary">
                Check eligibility
              </Link>

              <Link to="/schemes" className="btn-secondary">
                Explore schemes
              </Link>
            </div>
          </div>

          <div className="hero-artwork w-full">
            <img
              src="/hero-image.png"
              alt="Indian citizens discovering welfare, registration and scheme support"
              className="h-auto w-full object-contain"
            />

            <span className="painted-caption">
              Different lives. Shared support.
            </span>
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="section-spacing">
        <div className="page-container">
          <div className="mb-10">
            <p className="editorial-kicker">
              Find your chapter
            </p>

            <h2 className="mt-4 text-[38px] sm:text-[46px]">
              Explore by category
            </h2>

            <p className="mt-3 text-sm text-text-secondary">
              Begin with the kind of support you are looking for.
            </p>
          </div>

          <div className="grid items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((category) => (
              <Link
                key={category.name}
                to={`/schemes?category=${encodeURIComponent(category.name)}`}
                className="card card-interactive group flex h-full min-h-[340px] flex-col p-6"
              >
                <div className="flex h-36 w-full shrink-0 items-center justify-center">
                  <div
                    className="category-painting flex h-28 w-28 items-center justify-center"
                    style={{ background: category.background }}
                  >
                    <img
                      src={category.image}
                      alt=""
                      className="h-full w-full object-contain"
                    />
                  </div>
                </div>

                <div className="mt-5">
                  <h3 className="min-h-[30px] text-[24px] leading-tight text-text-primary">
                    {category.name}
                  </h3>

                  <p className="mt-3 min-h-[48px] text-sm leading-6 text-text-secondary">
                    {category.description}
                  </p>
                </div>

                <div className="mt-auto border-t border-border pt-5">
                  <span className="text-sm font-semibold text-primary transition group-hover:text-terracotta">
                    Explore category
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED SCHEMES */}
      <section className="section-spacing border-y border-border bg-white">
        <div className="page-container">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="editorial-kicker">
                Selected for you
              </p>

              <h2 className="mt-4 text-[38px] sm:text-[46px]">
                Featured schemes
              </h2>

              <p className="mt-3 text-sm text-text-secondary">
                Explore available government assistance.
              </p>
            </div>

            <Link
              to="/schemes"
              className="inline-flex w-fit border-b border-[#D5A64B] pb-1 text-sm font-semibold text-primary transition hover:text-terracotta"
            >
              View all schemes
            </Link>
          </div>

          {loading && (
            <div className="grid gap-5 md:grid-cols-3">
              {[1, 2, 3].map((item) => (
                <div
                  key={item}
                  className="h-64 animate-pulse rounded-xl bg-background"
                />
              ))}
            </div>
          )}

          {!loading && error && (
            <p className="rounded-xl bg-background p-8 text-sm text-text-secondary">
              Unable to load schemes. Please visit the scheme directory.
            </p>
          )}

          {!loading && !error && schemes.length === 0 && (
            <p className="rounded-xl bg-background p-8 text-sm text-text-secondary">
              No schemes are available at the moment.
            </p>
          )}

          {!loading && !error && schemes.length > 0 && (
            <div className="grid items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3">
              {schemes.map((scheme, index) => (
                <Link
                  key={scheme._id || scheme.id || index}
                  to={`/schemes/${scheme._id || scheme.id}`}
                  className="card card-interactive group flex h-full min-h-[320px] flex-col p-7 sm:p-8"
                >
                  <div className="flex flex-col items-start gap-7">
                    <span className="badge w-fit !mb-0">
                      {scheme.category || "Government scheme"}
                    </span>

                    <h3 className="line-clamp-2 min-h-[4rem] text-2xl leading-snug text-text-primary">
                      {scheme.name}
                    </h3>
                  </div>

                  <p className="mt-4 line-clamp-3 min-h-[5rem] text-sm leading-7 text-text-secondary">
                    {typeof scheme.description === "string"
                      ? scheme.description
                      : "Explore scheme benefits and eligibility requirements."}
                  </p>

                  <div className="mt-auto flex items-center justify-between border-t border-border pt-6">
                    <span className="flex items-center gap-2 text-xs text-text-secondary">
                      <MapPin size={14} />
                      {scheme.state || "All India"}
                    </span>

                    <span className="text-sm font-semibold text-primary transition group-hover:text-terracotta">
                      View details
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          )}

          <p className="mt-6 text-xs leading-5 text-text-secondary">
            Always verify eligibility and application details through
            the official government source.
          </p>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how-it-works" className="section-spacing">
        <div className="page-container">
          <div className="max-w-xl">
            <p className="editorial-kicker">
              A simple path
            </p>

            <h2 className="mt-4 text-[38px] sm:text-[46px]">
              How SAHAYAK works
            </h2>

            <p className="mt-3 text-sm leading-7 text-text-secondary">
              Getting started is simple. Follow these three steps.
            </p>
          </div>

          <div className="mt-10 grid items-stretch gap-5 md:grid-cols-3">
            {steps.map((step) => {
              const Icon = step.icon;

              return (
                <div
                  key={step.number}
                  className="card flex min-h-[190px] flex-col p-6"
                >
                  <div className="flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-[52%_48%_55%_45%] border border-[#C9C1AF] bg-primary-light text-sm font-bold text-primary">
                      {step.number}
                    </span>

                    <Icon
                      size={24}
                      strokeWidth={1.5}
                      className="text-terracotta"
                    />
                  </div>

                  <div className="mt-6">
                    <h3 className="text-2xl leading-tight text-text-primary">
                      {step.title}
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-text-secondary">
                      {step.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FINAL CTA - IMAGE */}
      <section className="px-4 pb-16 sm:px-6 sm:pb-20">
        <div className="page-container">
          <Link
            to="/profile"
            className="group block overflow-hidden rounded-[18px]"
          >
            <img
              src="/findSupport.png"
              alt="Find support that fits your needs. Check your eligibility and explore government schemes."
              className="h-auto w-full object-cover transition-transform duration-500 group-hover:scale-[1.01]"
            />
          </Link>
        </div>
      </section>
    </main>
  );
}

export default Home;