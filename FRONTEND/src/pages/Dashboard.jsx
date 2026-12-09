import { useEffect, useMemo, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  CheckCircle2,
  AlertCircle,
  XCircle,
  UserRound,
  RefreshCw,
  Search,
  MapPin,
} from "lucide-react";

import api from "../services/api";
import { useUser } from "../context/useUser";

function Dashboard() {
  const location = useLocation();
  const { user } = useUser();

  const [eligibility, setEligibility] = useState(
    location.state?.eligibility || null
  );

  const [schemes, setSchemes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (location.state?.eligibility) {
      setEligibility(location.state.eligibility);

      localStorage.setItem(
        "sahayakEligibility",
        JSON.stringify(location.state.eligibility)
      );
    } else {
      const savedEligibility = localStorage.getItem("sahayakEligibility");

      if (savedEligibility) {
        try {
          setEligibility(JSON.parse(savedEligibility));
        } catch {
          setError("Saved eligibility results could not be loaded.");
        }
      }
    }
  }, [location.state]);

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

        setSchemes(Array.isArray(schemeList) ? schemeList : []);
      } catch (err) {
        console.error("Failed to fetch schemes:", err);
        setError("Unable to load scheme information. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchSchemes();
  }, []);

  const schemeMap = useMemo(() => {
    return new Map(
      schemes.map((scheme) => [
        String(scheme._id || scheme.id),
        scheme,
      ])
    );
  }, [schemes]);

  const results = eligibility?.results || [];

  const getScheme = (result) => {
    return schemeMap.get(String(result.schemeId)) || null;
  };

  const potentiallyEligible = results.filter(
    (result) => result.status === "Potentially Eligible"
  );

  const moreInformationRequired = results.filter(
    (result) => result.status === "More Information Required"
  );

  const notMatching = results.filter(
    (result) => result.status === "Not Matching"
  );

  const summary = eligibility?.summary || {
    totalSchemes: results.length,
    potentiallyEligible: potentiallyEligible.length,
    moreInformationRequired: moreInformationRequired.length,
    notMatching: notMatching.length,
  };

  const ResultCard = ({ result }) => {
    const scheme = getScheme(result);

    const isEligible = result.status === "Potentially Eligible";
    const isUnknown = result.status === "More Information Required";

    const statusColor = isEligible
      ? "bg-[#E8EFE6] text-[#405C43]"
      : isUnknown
        ? "bg-[#F7EEDC] text-[#98702F]"
        : "bg-[#F8EDE7] text-[#9B5542]";

    const StatusIcon = isEligible
      ? CheckCircle2
      : isUnknown
        ? AlertCircle
        : XCircle;

    return (
      <article className="card flex h-full flex-col p-7 sm:p-8">

        {/* CATEGORY */}
        <div className="mb-5">
          <span className="badge">
            {result.category || scheme?.category || "Scheme"}
          </span>
        </div>

        {/* TITLE */}
        <h3 className="min-h-[58px] text-[23px] leading-[1.3] text-text-primary">
          {result.schemeName}
        </h3>

        {/* STATUS */}
        <div className="mt-4">
          <span
            className={`inline-flex items-center gap-2 rounded-full px-3 py-2 text-xs font-semibold ${statusColor}`}
          >
            <StatusIcon size={15} />
            {result.status}
          </span>
        </div>

        {/* DESCRIPTION */}
        <p className="mt-5 min-h-[78px] line-clamp-3 text-sm leading-7 text-text-secondary">
          {scheme?.description ||
            "Explore the scheme to understand its benefits and requirements."}
        </p>

        {/* LOCATION */}
        <div className="mt-5 flex items-center gap-2 text-sm text-text-secondary">
          <MapPin size={15} className="shrink-0" />
          <span>{scheme?.state || "All India"}</span>
        </div>

        {/* ELIGIBILITY CHECKS */}
        {result.checks?.length > 0 && (
          <div className="mt-6 border-t border-border pt-5">
            <p className="mb-4 text-xs font-bold uppercase tracking-wider text-text-secondary">
              Eligibility assessment
            </p>

            <div className="space-y-3">
              {result.checks.slice(0, 3).map((check, index) => (
                <div
                  key={`${check.field}-${index}`}
                  className="flex items-start justify-between gap-4"
                >
                  <span className="text-sm text-text-secondary">
                    {check.field}
                  </span>

                  <span
                    className={`text-right text-xs font-semibold ${
                      check.status === "MATCH"
                        ? "text-primary"
                        : check.status === "MISMATCH"
                          ? "text-[#9B5542]"
                          : "text-[#98702F]"
                    }`}
                  >
                    {check.status === "MATCH"
                      ? "Matches"
                      : check.status === "MISMATCH"
                        ? "Does not match"
                        : "Needs verification"}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* FOOTER */}
        <div className="mt-auto border-t border-border pt-6">
          {scheme ? (
            <Link
              to={`/schemes/${scheme._id || scheme.id}`}
              className="btn-secondary inline-flex w-full sm:w-auto"
            >
              Explore scheme
            </Link>
          ) : (
            <span className="text-sm text-text-secondary">
              Scheme details unavailable
            </span>
          )}
        </div>
      </article>
    );
  };

  const ResultSection = ({ title, description, items }) => {
    if (items.length === 0) return null;

    return (
      <section className="mt-14">
        <div className="mb-7">
          <h2 className="text-3xl text-text-primary">
            {title}
            <span className="ml-3 text-base text-text-secondary">
              ({items.length})
            </span>
          </h2>

          <p className="mt-3 max-w-2xl text-sm leading-7 text-text-secondary">
            {description}
          </p>
        </div>

        <div className="grid items-stretch gap-6 md:grid-cols-2 xl:grid-cols-3">
          {items.map((result, index) => (
            <ResultCard
              key={result.schemeId || index}
              result={result}
            />
          ))}
        </div>
      </section>
    );
  };

  if (!eligibility && !loading) {
    return (
      <main className="page-shell min-h-screen">
        <div className="page-container py-20 text-center">
          <AlertCircle
            size={40}
            className="mx-auto text-terracotta"
          />

          <h1 className="mt-5 text-3xl text-text-primary">
            No eligibility results found
          </h1>

          <p className="mt-3 text-sm text-text-secondary">
            Complete your profile to discover schemes that may suit you.
          </p>

          <Link
            to="/profile"
            className="btn-primary mt-7 inline-flex"
          >
            Complete your profile
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="page-shell min-h-screen">
      <div className="page-container py-12 lg:py-16">

        {/* HEADER */}
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="editorial-kicker">
              Your eligibility results
            </p>

            <h1 className="mt-4 text-[38px] leading-tight sm:text-[46px]">
              Welcome{user?.name ? `, ${user.name}` : ""}.
            </h1>

            <p className="mt-3 max-w-xl text-sm leading-7 text-text-secondary">
              Here are the government schemes we evaluated
              based on your profile.
            </p>
          </div>

          <Link
            to="/profile"
            className="btn-secondary inline-flex w-fit items-center gap-2"
          >
            <UserRound size={16} />
            Update profile
          </Link>
        </div>

        {/* SUMMARY */}
        <section className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <div className="card p-6">
            <p className="text-sm text-text-secondary">
              Total schemes checked
            </p>
            <p className="mt-4 text-3xl font-semibold text-text-primary">
              {summary.totalSchemes}
            </p>
          </div>

          <div className="card p-6">
            <p className="text-sm text-text-secondary">
              Potentially eligible
            </p>
            <p className="mt-4 text-3xl font-semibold text-primary">
              {summary.potentiallyEligible}
            </p>
          </div>

          <div className="card p-6">
            <p className="text-sm text-text-secondary">
              More information required
            </p>
            <p className="mt-4 text-3xl font-semibold text-[#98702F]">
              {summary.moreInformationRequired}
            </p>
          </div>

          <div className="card p-6">
            <p className="text-sm text-text-secondary">
              Not matching
            </p>
            <p className="mt-4 text-3xl font-semibold text-[#9B5542]">
              {summary.notMatching}
            </p>
          </div>
        </section>

        {/* LOADING */}
        {loading && (
          <div className="mt-12 text-center text-sm text-text-secondary">
            Loading scheme information...
          </div>
        )}

        {/* ERROR */}
        {error && (
          <div
            role="alert"
            className="mt-8 rounded-lg border border-[#D7B0A1] bg-[#F8EDE7] px-4 py-3 text-sm text-[#7F4838]"
          >
            {error}
          </div>
        )}

        {/* RESULTS */}
        {!loading && eligibility && (
          <>
            {results.length === 0 ? (
              <div className="mt-12 rounded-xl bg-background p-8 text-center">
                <Search
                  size={32}
                  className="mx-auto text-text-secondary"
                />

                <h2 className="mt-4 text-xl text-text-primary">
                  No schemes found
                </h2>

                <p className="mt-2 text-sm text-text-secondary">
                  There are currently no active schemes to evaluate.
                </p>
              </div>
            ) : (
              <>
                <ResultSection
                  title="Potentially eligible schemes"
                  description="These schemes match the conditions currently evaluated against your profile."
                  items={potentiallyEligible}
                />

                <ResultSection
                  title="More information required"
                  description="Some scheme conditions need additional verification before eligibility can be assessed."
                  items={moreInformationRequired}
                />

                <ResultSection
                  title="Other schemes"
                  description="These schemes currently have one or more conditions that do not match your profile."
                  items={notMatching}
                />
              </>
            )}
          </>
        )}

        {/* DISCLAIMER */}
        <div className="mt-16 border-t border-border pt-6">
          <p className="text-xs leading-6 text-text-secondary">
            These results are preliminary assessments based on the
            information provided and the scheme data available in
            SAHAYAK. They do not guarantee approval. Always verify
            eligibility and application details through the official
            government scheme portal.
          </p>
        </div>

        {/* ACTIONS */}
        <div className="mt-8 flex flex-wrap gap-4">
          <Link
            to="/schemes"
            className="btn-primary inline-flex"
          >
            Explore all schemes
          </Link>

          <Link
            to="/profile"
            className="btn-secondary inline-flex items-center gap-2"
          >
            <RefreshCw size={15} />
            Check again
          </Link>
        </div>

      </div>
    </main>
  );
}

export default Dashboard;