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
  },
  {
    name: "Agriculture",
    description: "Financial support for farmers.",
    icon: Sprout,
  },
  {
    name: "Healthcare",
    description: "Medical assistance and health coverage.",
    icon: HeartPulse,
  },
  {
    name: "Social Welfare",
    description: "Support for individuals and families.",
    icon: Users,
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
    <main className="bg-background">

      {/* HERO */}

      <section className="bg-white">
        <div className="page-container grid items-center gap-8 py-10 sm:gap-10 sm:py-12 lg:grid-cols-2 lg:gap-12 lg:py-14">

          <div>
            <p className="mb-4 text-sm font-semibold text-primary">
              Government schemes, made easier to find.
            </p>

            <h1 className="max-w-xl text-4xl leading-[1.12] tracking-tight text-text-primary sm:text-5xl lg:text-6xl">
              Find the support
              <span className="block text-primary">
                you deserve.
              </span>
            </h1>

            <p className="mt-5 max-w-md text-sm leading-7 text-text-secondary sm:text-base">
              Discover government schemes, check eligibility and
              understand how to apply.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link to="/profile" className="btn-primary">
                Check eligibility
              </Link>

              <Link to="/schemes" className="btn-secondary">
                Explore schemes
              </Link>
            </div>
          </div>

          {/* HERO IMAGE */}

          <div className="aspect-square w-full overflow-hidden rounded-2xl bg-[#EDF2F8]">
            <img
              src="/images/sahayak-hero.png"
              alt="SAHAYAK - Making government support easier to access"
              className="h-full w-full object-cover"
            />
          </div>

        </div>
      </section>

      {/* CATEGORIES */}

      <section className="section-spacing">
        <div className="page-container">

          <div className="mb-10">
            <h2 className="text-4xl text-text-primary sm:text-5xl">
              Explore by category
            </h2>
            <p className="mt-3 text-sm text-text-secondary">
              Find support based on your needs.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((category) => {
              const Icon = category.icon;

              return (
                <Link
                  key={category.name}
                  to={`/schemes?category=${encodeURIComponent(category.name)}`}
                  className="card card-interactive p-6"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-light text-primary">
                    <Icon size={23} strokeWidth={1.7} />
                  </div>

                  <h3 className="mt-7 text-2xl text-text-primary">
                    {category.name}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-text-secondary">
                    {category.description}
                  </p>

                  <span className="mt-6 inline-block text-sm font-semibold text-primary">
                    Explore category
                  </span>
                </Link>
              );
            })}
          </div>

        </div>
      </section>

      {/* FEATURED SCHEMES */}

      <section className="section-spacing border-y border-border bg-white">
        <div className="page-container">

          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-4xl text-text-primary sm:text-5xl">
                Featured schemes
              </h2>
              <p className="mt-3 text-sm text-text-secondary">
                Explore available government assistance.
              </p>
            </div>

            <Link
              to="/schemes"
              className="text-sm font-semibold text-primary hover:underline"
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
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {schemes.map((scheme, index) => (
                <Link
                  key={scheme._id || scheme.id || index}
                  to={`/schemes/${scheme._id || scheme.id}`}
                  className="card card-interactive flex min-h-[260px] flex-col p-6"
                >
                  <span className="text-xs font-semibold text-primary">
                    {scheme.category || "Government scheme"}
                  </span>

                  <h3 className="mt-5 text-2xl leading-snug text-text-primary">
                    {scheme.name}
                  </h3>

                  <p className="mt-3 line-clamp-3 text-sm leading-6 text-text-secondary">
                    {typeof scheme.description === "string"
                      ? scheme.description
                      : "Explore scheme benefits and eligibility requirements."}
                  </p>

                  <div className="mt-auto flex items-center justify-between border-t border-border pt-5">
                    <span className="flex items-center gap-2 text-xs text-text-secondary">
                      <MapPin size={14} />
                      {scheme.state || "All India"}
                    </span>

                    <span className="text-sm font-semibold text-primary">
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
            <h2 className="text-4xl text-text-primary sm:text-5xl">
              How SAHAYAK works
            </h2>

            <p className="mt-3 text-sm leading-7 text-text-secondary">
              Getting started is simple. Follow these three steps.
            </p>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {steps.map((step) => {
              const Icon = step.icon;

              return (
                <div key={step.number} className="card p-7">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-primary">
                      {step.number}
                    </span>

                    <Icon size={22} className="text-primary" />
                  </div>

                  <h3 className="mt-8 text-2xl text-text-primary">
                    {step.title}
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-text-secondary">
                    {step.description}
                  </p>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* FINAL CTA */}

      <section className="px-4 pb-16 sm:px-6 sm:pb-20">
        <div className="page-container">
          <div className="rounded-2xl bg-primary px-7 py-12 text-white sm:px-12 sm:py-14">

            <h2 className="max-w-2xl text-4xl leading-tight text-white sm:text-5xl">
              Find support that fits your needs.
            </h2>

            <p className="mt-4 max-w-lg text-sm leading-7 text-white/75">
              Check your eligibility and explore government schemes
              that may be relevant to you.
            </p>

            <Link
              to="/profile"
              className="mt-7 inline-flex rounded-lg bg-white px-6 py-3.5 text-sm font-semibold text-primary transition-colors hover:bg-primary-light"
            >
              Check eligibility
            </Link>

          </div>
        </div>
      </section>

    </main>
  );
}

export default Home;