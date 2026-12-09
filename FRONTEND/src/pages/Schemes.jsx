import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  Search,
  GraduationCap,
  Sprout,
  HeartPulse,
  Users,
  MapPin,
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
    <div className="page-shell min-h-screen">
      <section className="mx-auto max-w-7xl px-6 py-10 md:px-10 md:py-14">

        {/* PAGE TITLE + SEARCH */}
        <div className="flex flex-col justify-between gap-6 border-b border-border pb-8 md:flex-row md:items-end">
          <div>
            <p className="editorial-kicker">
              Discover government support
            </p>

            <h1 className="mt-4 text-[42px] tracking-tight md:text-[52px]">
              Explore schemes
            </h1>

            <p className="mt-3 text-sm leading-7 text-muted">
              Find benefits and opportunities that match your needs.
            </p>
          </div>

          {/* SEARCH */}
          <div className="flex w-full items-center rounded-[9px_12px_8px_11px] border border-border bg-white px-3 transition focus-within:border-primary/50 focus-within:shadow-sm md:max-w-sm">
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
                  className={`flex items-center gap-2 rounded-[8px_11px_7px_10px] border px-4 py-2 text-sm font-medium transition-all duration-200 ${active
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
        <div className="mb-7 flex items-center justify-between border-b border-border pb-4">
          <div>
            <h2 className="text-base font-semibold text-charcoal">
              {category === "All" ? "All schemes" : category}
            </h2>

            <p className="mt-2 text-xs text-muted">
              Browse available government schemes and their benefits.
            </p>
          </div>
        </div>

        {/* LOADING */}
        {loading && (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, index) => (
              <div
                key={index}
                className="animate-pulse rounded-xl border border-border bg-white p-7"
              >
                <div className="mb-6 h-6 w-24 rounded-full bg-sage/40" />
                <div className="mb-4 h-7 w-3/4 rounded bg-sage/40" />
                <div className="mb-3 h-3 w-full rounded bg-sage/30" />
                <div className="h-3 w-5/6 rounded bg-sage/30" />
                <div className="mt-8 h-16 rounded bg-sage/30" />
                <div className="mt-8 h-10 w-32 rounded bg-sage/30" />
              </div>
            ))}
          </div>
        )}

        {/* ERROR */}
        {!loading && error && (
          <div className="rounded-xl border border-red-200 bg-red-50 px-6 py-12 text-center">
            <p className="text-sm font-medium text-red-800">
              {error}
            </p>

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
            <div className="grid items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3">
              {schemes.map((scheme) => {
                const schemeId =
                  scheme._id || scheme.id || scheme.slug;

                const benefit = getBenefitDetails(scheme.benefits);

                return (
                  <article
                    key={schemeId}
                    className="card card-interactive flex h-full flex-col p-7 sm:p-8"
                  >
                    {/* CATEGORY */}
                    <div className="mb-5">
                      <span className="badge">
                        {scheme.category || "Government Scheme"}
                      </span>
                    </div>

                    {/* TITLE */}
                    <h3 className="min-h-[60px] font-heading text-[23px] leading-[1.3] text-primary">
                      {scheme.name}
                    </h3>

                    {/* DESCRIPTION */}
                    <p className="mt-4 min-h-[78px] line-clamp-3 text-sm leading-7 text-muted">
                      {scheme.description ||
                        "Explore this scheme to understand its benefits and eligibility criteria."}
                    </p>

                    {/* BENEFITS */}
                    {benefit && (
                      <div className="mt-6 rounded-lg border-l-[3px] border-terracotta bg-[#FAF8F3] px-4 py-4">
                        <p className="text-[11px] font-bold uppercase tracking-wider text-muted">
                          Key benefit
                        </p>

                        <p className="mt-2 text-sm leading-6 text-charcoal">
                          {benefit.description}
                        </p>

                        {benefit.amount && (
                          <p className="mt-2 text-sm font-semibold text-primary">
                            {benefit.amount}
                          </p>
                        )}
                      </div>
                    )}

                    {/* FOOTER */}
                    <div className="mt-auto border-t border-border pt-6">
                      <div className="mb-5 flex items-center gap-2 text-sm text-muted">
                        <MapPin size={15} className="shrink-0" />
                        <span>
                          {scheme.state || "Location not specified"}
                        </span>
                      </div>

                      <Link
                        to={`/schemes/${schemeId}`}
                        className="btn-secondary inline-flex w-full justify-center sm:w-auto"
                      >
                        View scheme details
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* PAGINATION */}
            {totalPages > 1 && (
              <div className="mt-14 flex items-center justify-center gap-5">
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
                  Page{" "}
                  <strong className="text-primary">{currentPage}</strong>{" "}
                  of {totalPages}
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