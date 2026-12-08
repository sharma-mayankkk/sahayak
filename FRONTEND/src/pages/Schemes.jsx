import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  Search,
  GraduationCap,
  Sprout,
  HeartPulse,
  Users,
  MapPin,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  X,
  RotateCcw,
  FileText,
} from "lucide-react";

import api from "../services/api";

const categories = [
  { name: "All", icon: null },
  { name: "Education", icon: GraduationCap },
  { name: "Agriculture", icon: Sprout },
  { name: "Healthcare", icon: HeartPulse },
  { name: "Social Welfare", icon: Users },
];

const getSchemeList = (data) => {
  if (Array.isArray(data)) return data;

  const lists = [
    data?.schemes,
    data?.data?.schemes,
    data?.data,
    data?.results,
  ];

  return lists.find(Array.isArray) || [];
};

const getPagination = (data) => {
  const pagination =
    data?.pagination ||
    data?.data?.pagination ||
    data?.meta ||
    {};

  return {
    totalPages: Number(pagination.totalPages || 1),
  };
};

const getBenefitDetails = (benefits) => {
  const first = Array.isArray(benefits)
    ? benefits[0]
    : benefits;

  if (!first) return null;

  if (typeof first === "string") {
    return { description: first, amount: null };
  }

  if (typeof first === "object") {
    return {
      description: first.description || "View scheme details",
      amount: first.amount || null,
    };
  }

  return null;
};

function Schemes() {
  const [searchParams, setSearchParams] = useSearchParams();

  const [category, setCategory] = useState(
    searchParams.get("category") || "All"
  );

  const [searchInput, setSearchInput] = useState("");
  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("All locations");

  const [schemes, setSchemes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [retryCount, setRetryCount] = useState(0);

  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  // Debounced search
  useEffect(() => {
    const timer = setTimeout(() => {
      setSearch(searchInput.trim());
      setCurrentPage(1);
    }, 350);

    return () => clearTimeout(timer);
  }, [searchInput]);

  // Sync category with URL
  useEffect(() => {
    const urlCategory = searchParams.get("category") || "All";

    if (urlCategory !== category) {
      setCategory(urlCategory);
      setCurrentPage(1);
    }
  }, [searchParams]);

  const handleCategoryChange = (selectedCategory) => {
    setCategory(selectedCategory);
    setCurrentPage(1);

    const params = new URLSearchParams(searchParams);

    if (selectedCategory === "All") {
      params.delete("category");
    } else {
      params.set("category", selectedCategory);
    }

    setSearchParams(params);
  };

  // Fetch schemes
  useEffect(() => {
    let active = true;

    const fetchSchemes = async () => {
      try {
        setLoading(true);
        setError("");

        const params = {
          page: currentPage,
          limit: 12,
        };

        if (category !== "All") {
          params.category = category;
        }

        if (location !== "All locations") {
          params.state = location;
        }

        if (search) {
          params.search = search;
        }

        const response = await api.get("/schemes", { params });

        if (!active) return;

        setSchemes(getSchemeList(response.data));
        setTotalPages(getPagination(response.data).totalPages);
      } catch (err) {
        if (!active) return;

        console.error("Error fetching schemes:", err);
        setError("Unable to load schemes. Please try again.");
        setSchemes([]);
      } finally {
        if (active) setLoading(false);
      }
    };

    fetchSchemes();

    return () => {
      active = false;
    };
  }, [category, location, search, currentPage, retryCount]);

  const clearFilters = () => {
    setSearchInput("");
    setSearch("");
    setCategory("All");
    setLocation("All locations");
    setCurrentPage(1);
    setSearchParams({});
  };

  const hasFilters =
    category !== "All" ||
    location !== "All locations" ||
    searchInput.trim() !== "";

  return (
    <div className="min-h-screen bg-background">

      {/* MAIN CONTENT */}
      <section className="mx-auto max-w-7xl px-6 py-10 md:px-10 md:py-14">

        {/* PAGE TITLE + SEARCH */}
        <div className="flex flex-col justify-between gap-6 border-b border-border pb-8 md:flex-row md:items-end">

          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-terracotta">
              Discover government support
            </p>

            <h1 className="font-heading text-3xl tracking-tight text-primary md:text-4xl">
              Explore schemes
            </h1>

            <p className="mt-2 text-sm text-muted">
              Find benefits and opportunities that match your needs.
            </p>
          </div>

          {/* SEARCH */}
          <div className="flex w-full items-center rounded-lg border border-border bg-white px-3 transition focus-within:border-primary/50 focus-within:shadow-sm md:max-w-sm">
            <Search size={19} className="shrink-0 text-muted" />

            <input
              type="text"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Search schemes..."
              className="w-full bg-transparent px-3 py-3 text-sm text-charcoal outline-none placeholder:text-muted/70"
            />

            {searchInput && (
              <button
                onClick={() => setSearchInput("")}
                aria-label="Clear search"
                className="text-muted hover:text-primary"
              >
                <X size={17} />
              </button>
            )}
          </div>
        </div>

        {/* FILTER BAR */}
        <div className="flex flex-col justify-between gap-5 py-7 lg:flex-row lg:items-center">

          <div className="flex flex-wrap items-center gap-2">
            {categories.map((item) => {
              const Icon = item.icon;
              const active = category === item.name;

              return (
                <button
                  key={item.name}
                  onClick={() => handleCategoryChange(item.name)}
                  className={`flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-all duration-200 ${
                    active
                      ? "border-primary bg-primary text-white"
                      : "border-border bg-white text-charcoal hover:border-primary/40 hover:bg-sage/50"
                  }`}
                >
                  {Icon && <Icon size={15} />}
                  {item.name}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2 text-sm text-muted">
              <MapPin size={16} />
              Location
            </div>

            <select
              value={location}
              onChange={(e) => {
                setLocation(e.target.value);
                setCurrentPage(1);
              }}
              className="rounded-lg border border-border bg-white px-3 py-2 text-sm text-charcoal outline-none focus:border-primary"
            >
              <option value="All locations">All locations</option>
              <option value="Madhya Pradesh">Madhya Pradesh</option>
            </select>

            {hasFilters && (
              <button
                onClick={clearFilters}
                className="flex items-center gap-1.5 text-sm text-muted transition hover:text-terracotta"
              >
                <RotateCcw size={14} />
                Reset
              </button>
            )}
          </div>
        </div>

        {/* RESULTS HEADING */}
        <div className="mb-6 flex items-center justify-between border-b border-border pb-4">
          <div>
            <h2 className="text-base font-semibold text-charcoal">
              {category === "All" ? "All schemes" : category}
            </h2>

            <p className="mt-1 text-xs text-muted">
              Browse available government schemes and their benefits.
            </p>
          </div>
        </div>

        {/* LOADING */}
        {loading && (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, index) => (
              <div
                key={index}
                className="animate-pulse rounded-xl border border-border bg-white p-6"
              >
                <div className="mb-5 h-5 w-24 rounded bg-sage" />
                <div className="mb-3 h-6 w-3/4 rounded bg-sage" />
                <div className="mb-2 h-3 w-full rounded bg-sage" />
                <div className="h-3 w-5/6 rounded bg-sage" />
                <div className="mt-8 h-8 w-28 rounded bg-sage" />
              </div>
            ))}
          </div>
        )}

        {/* ERROR */}
        {!loading && error && (
          <div className="rounded-xl border border-red-200 bg-red-50 px-6 py-12 text-center">
            <p className="text-sm font-medium text-red-800">{error}</p>

            <button
              onClick={() => setRetryCount((count) => count + 1)}
              className="mt-4 text-sm font-semibold text-primary underline underline-offset-4"
            >
              Try again
            </button>
          </div>
        )}

        {/* EMPTY */}
        {!loading && !error && schemes.length === 0 && (
          <div className="rounded-xl border border-dashed border-border bg-white px-6 py-16 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-sage text-primary">
              <FileText size={22} />
            </div>

            <h3 className="mt-4 font-heading text-xl text-primary">
              No schemes found
            </h3>

            <p className="mt-2 text-sm text-muted">
              Try changing your search or category filters.
            </p>

            <button
              onClick={clearFilters}
              className="btn-primary mt-5"
            >
              Clear filters
            </button>
          </div>
        )}

        {/* SCHEME CARDS */}
        {!loading && !error && schemes.length > 0 && (
          <>
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">

              {schemes.map((scheme) => {
                const schemeId =
                  scheme._id || scheme.id || scheme.slug;

                const benefit = getBenefitDetails(scheme.benefits);

                return (
                  <article
                    key={schemeId}
                    className="group flex flex-col rounded-xl border border-border bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/25 hover:shadow-[0_12px_35px_rgba(24,61,53,0.07)]"
                  >
                    <div className="mb-5 flex items-center justify-between">
                      <span className="rounded-full bg-sage px-3 py-1.5 text-xs font-semibold text-primary">
                        {scheme.category || "Government Scheme"}
                      </span>

                      <ArrowUpRight
                        size={18}
                        className="text-muted transition duration-200 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-terracotta"
                      />
                    </div>

                    <h3 className="font-heading text-xl leading-snug text-primary">
                      {scheme.name}
                    </h3>

                    <p className="mt-3 line-clamp-3 text-sm leading-6 text-muted">
                      {scheme.description ||
                        "Explore this scheme to understand its benefits and eligibility criteria."}
                    </p>

                    {benefit && (
                      <div className="mt-5 border-l-2 border-terracotta pl-3">
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-muted">
                          Key benefit
                        </p>

                        <p className="mt-1 text-sm font-medium leading-5 text-charcoal">
                          {benefit.description}
                        </p>

                        {benefit.amount && (
                          <p className="mt-1 text-sm font-semibold text-primary">
                            {benefit.amount}
                          </p>
                        )}
                      </div>
                    )}

                    <div className="mt-auto border-t border-border pt-5">
                      <div className="mb-4 flex items-center gap-2 text-xs text-muted">
                        <MapPin size={14} />
                        {scheme.state || "Location not specified"}
                      </div>

                      <Link
                        to={`/schemes/${schemeId}`}
                        className="flex items-center justify-between text-sm font-semibold text-primary transition hover:text-terracotta"
                      >
                        View scheme details
                        <ArrowUpRight size={17} />
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* PAGINATION */}
            {totalPages > 1 && (
              <div className="mt-12 flex items-center justify-center gap-5">
                <button
                  disabled={currentPage <= 1}
                  onClick={() => {
                    setCurrentPage((page) => page - 1);
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className="flex items-center gap-2 rounded-lg border border-border px-4 py-2.5 text-sm text-charcoal transition hover:bg-sage disabled:opacity-40"
                >
                  <ChevronLeft size={16} />
                  Previous
                </button>

                <span className="text-sm text-muted">
                  Page <strong className="text-primary">{currentPage}</strong> of {totalPages}
                </span>

                <button
                  disabled={currentPage >= totalPages}
                  onClick={() => {
                    setCurrentPage((page) => page + 1);
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className="flex items-center gap-2 rounded-lg border border-border px-4 py-2.5 text-sm text-charcoal transition hover:bg-sage disabled:opacity-40"
                >
                  Next
                  <ChevronRight size={16} />
                </button>
              </div>
            )}
          </>
        )}
      </section>
    </div>
  );
}

export default Schemes;