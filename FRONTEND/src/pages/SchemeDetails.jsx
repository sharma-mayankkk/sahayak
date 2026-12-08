import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  FileText,
  ExternalLink,
  GraduationCap,
  MapPin,
  AlertCircle,
  RotateCcw,
  ClipboardList,
} from "lucide-react";

import api from "../services/api";

// Format object keys into readable labels
const formatLabel = (key) => {
  return key
    .replace(/([A-Z])/g, " $1")
    .replace(/_/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());
};

// Safely format values without rendering objects directly
const formatValue = (value) => {
  if (value === null || value === undefined || value === "") {
    return "Not specified";
  }

  if (typeof value === "boolean") {
    return value ? "Yes" : "No";
  }

  if (Array.isArray(value)) {
    return value.map(formatValue).join(", ");
  }

  if (typeof value === "object") {
    return Object.entries(value)
      .filter(([key, item]) => item !== null && item !== undefined && item !== "")
      .map(([key, item]) => `${formatLabel(key)}: ${formatValue(item)}`)
      .join(" · ");
  }

  return String(value);
};

// Extract scheme from different possible API response structures
const extractScheme = (data) => {
  return (
    data?.scheme ||
    data?.data?.scheme ||
    data?.data ||
    data
  );
};

// Normalize benefits
const getBenefits = (benefits) => {
  if (!benefits) return [];

  return Array.isArray(benefits) ? benefits : [benefits];
};

// Normalize documents
const getDocuments = (documents) => {
  if (!documents) return [];

  return Array.isArray(documents) ? documents : [documents];
};

// Normalize application information
const getApplicationSteps = (application) => {
  if (!application) return [];

  if (Array.isArray(application)) {
    return application;
  }

  if (typeof application === "string") {
    return [application];
  }

  if (typeof application === "object") {
    if (Array.isArray(application.steps)) {
      return application.steps;
    }

    return Object.entries(application)
      .filter(([, value]) => value !== null && value !== undefined && value !== "")
      .map(([key, value]) => ({
        title: formatLabel(key),
        description: value,
      }));
  }

  return [];
};

// Get official source URL
const getOfficialUrl = (source) => {
  if (typeof source === "string") return source;

  if (source && typeof source === "object") {
    return source.url || source.link || source.website || "";
  }

  return "";
};

function SchemeDetails() {
  const { id } = useParams();

  const [scheme, setScheme] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    let active = true;

    const fetchScheme = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await api.get(`/schemes/${id}`);

        if (!active) return;

        const schemeData = extractScheme(response.data);

        if (!schemeData || !schemeData.name) {
          throw new Error("Invalid scheme response");
        }

        setScheme(schemeData);
      } catch (err) {
        if (!active) return;

        console.error("Failed to fetch scheme:", err);
        setError(
          "We couldn't load this scheme. It may have been removed or is temporarily unavailable."
        );
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    fetchScheme();

    return () => {
      active = false;
    };
  }, [id, retryCount]);

  // LOADING
  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <div className="mx-auto max-w-5xl animate-pulse px-6 py-12 md:px-10">
          <div className="mb-10 h-4 w-32 rounded bg-sage" />
          <div className="mb-4 h-10 w-2/3 rounded bg-sage" />
          <div className="mb-12 h-4 w-1/2 rounded bg-sage" />

          <div className="grid gap-6 md:grid-cols-2">
            <div className="h-48 rounded-xl bg-sage" />
            <div className="h-48 rounded-xl bg-sage" />
          </div>

          <div className="mt-8 h-64 rounded-xl bg-sage" />
        </div>
      </div>
    );
  }

  // ERROR
  if (error || !scheme) {
    return (
      <div className="flex min-h-[65vh] items-center justify-center bg-background px-6">
        <div className="max-w-md text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-red-50 text-red-600">
            <AlertCircle size={25} />
          </div>

          <h2 className="mt-5 font-heading text-2xl text-primary">
            Scheme unavailable
          </h2>

          <p className="mt-3 text-sm leading-6 text-muted">
            {error || "We couldn't find the requested scheme."}
          </p>

          <div className="mt-6 flex justify-center gap-3">
            <button
              onClick={() => setRetryCount((count) => count + 1)}
              className="btn-primary flex items-center gap-2"
            >
              <RotateCcw size={15} />
              Try again
            </button>

            <Link to="/schemes" className="btn-secondary">
              Go back
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const benefits = getBenefits(scheme.benefits);
  const documents = getDocuments(scheme.requiredDocuments);
  const applicationSteps = getApplicationSteps(scheme.application);
  const officialUrl = getOfficialUrl(scheme.officialSource);

  const eligibility =
    scheme.eligibility && typeof scheme.eligibility === "object"
      ? scheme.eligibility
      : null;

  return (
    <div className="min-h-screen bg-background">

      <div className="mx-auto max-w-5xl px-6 py-9 md:px-10 md:py-12">

        {/* BACK NAVIGATION */}
        <Link
          to="/schemes"
          className="mb-9 inline-flex items-center gap-2 text-sm font-medium text-muted transition hover:text-primary"
        >
          <ArrowLeft size={16} />
          Back to schemes
        </Link>

        {/* SCHEME INTRODUCTION */}
        <header className="border-b border-border pb-9">

          <div className="mb-5 flex flex-wrap items-center gap-3">
            <span className="rounded-full bg-sage px-3 py-1.5 text-xs font-semibold text-primary">
              {scheme.category || "Government Scheme"}
            </span>

            {scheme.state && (
              <span className="flex items-center gap-1.5 text-xs text-muted">
                <MapPin size={14} />
                {scheme.state}
              </span>
            )}
          </div>

          <h1 className="max-w-3xl font-heading text-3xl leading-tight tracking-tight text-primary md:text-5xl">
            {scheme.name}
          </h1>

          <p className="mt-5 max-w-3xl text-sm leading-7 text-muted md:text-base">
            {scheme.description ||
              "Detailed information about this government scheme."}
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              to="/profile"
              className="btn-primary inline-flex items-center gap-2"
            >
              Check my eligibility
              <ArrowUpRight size={17} />
            </Link>

            {officialUrl && (
              <a
                href={officialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary inline-flex items-center gap-2"
              >
                Official website
                <ExternalLink size={15} />
              </a>
            )}
          </div>
        </header>

        {/* BENEFITS */}
        <section className="border-b border-border py-9">
          <div className="mb-6">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-terracotta">
              What you receive
            </p>

            <h2 className="mt-2 font-heading text-2xl text-primary">
              Scheme benefits
            </h2>
          </div>

          {benefits.length > 0 ? (
            <div className="grid gap-4 sm:grid-cols-2">
              {benefits.map((benefit, index) => {
                const description =
                  typeof benefit === "string"
                    ? benefit
                    : benefit?.description || "Scheme benefit";

                const amount =
                  typeof benefit === "object"
                    ? benefit?.amount
                    : null;

                return (
                  <div
                    key={index}
                    className="flex gap-4 rounded-xl border border-border bg-white p-5"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-sage text-primary">
                      <CheckCircle2 size={19} />
                    </div>

                    <div>
                      <p className="text-sm leading-6 text-charcoal">
                        {description}
                      </p>

                      {amount && (
                        <p className="mt-2 text-sm font-semibold text-primary">
                          {amount}
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <p className="text-sm text-muted">
              Benefit information is not currently available.
            </p>
          )}
        </section>

        {/* ELIGIBILITY */}
        <section className="border-b border-border py-9">
          <div className="mb-6">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-terracotta">
              Before applying
            </p>

            <h2 className="mt-2 font-heading text-2xl text-primary">
              Eligibility criteria
            </h2>

            <p className="mt-2 text-sm text-muted">
              Check these conditions before proceeding with your application.
            </p>
          </div>

          {eligibility && Object.keys(eligibility).length > 0 ? (
            <div className="divide-y divide-border rounded-xl border border-border bg-white px-5">
              {Object.entries(eligibility)
                .filter(
                  ([key, value]) =>
                    key !== "_id" &&
                    key !== "__v" &&
                    value !== null &&
                    value !== undefined &&
                    value !== ""
                )
                .map(([key, value]) => (
                  <div
                    key={key}
                    className="flex flex-col gap-1 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6"
                  >
                    <span className="text-sm text-muted">
                      {formatLabel(key)}
                    </span>

                    <span className="text-sm font-medium text-charcoal sm:text-right">
                      {formatValue(value)}
                    </span>
                  </div>
                ))}
            </div>
          ) : (
            <p className="text-sm text-muted">
              Detailed eligibility criteria are not currently available.
            </p>
          )}
        </section>

        {/* REQUIRED DOCUMENTS */}
        <section className="border-b border-border py-9">
          <div className="mb-6">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-terracotta">
              Keep these ready
            </p>

            <h2 className="mt-2 font-heading text-2xl text-primary">
              Required documents
            </h2>
          </div>

          {documents.length > 0 ? (
            <div className="grid gap-3 sm:grid-cols-2">
              {documents.map((document, index) => {
                const documentName =
                  typeof document === "string"
                    ? document
                    : document?.name ||
                      document?.title ||
                      document?.description ||
                      "Required document";

                return (
                  <div
                    key={index}
                    className="flex items-center gap-3 rounded-lg border border-border bg-white px-4 py-4"
                  >
                    <FileText
                      size={18}
                      className="shrink-0 text-terracotta"
                    />

                    <span className="text-sm text-charcoal">
                      {documentName}
                    </span>
                  </div>
                );
              })}
            </div>
          ) : (
            <p className="text-sm text-muted">
              Document information is not currently available.
            </p>
          )}
        </section>

        {/* APPLICATION PROCESS */}
        <section className="border-b border-border py-9">
          <div className="mb-6">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-terracotta">
              How to apply
            </p>

            <h2 className="mt-2 font-heading text-2xl text-primary">
              Application process
            </h2>
          </div>

          {applicationSteps.length > 0 ? (
            <div className="space-y-5">
              {applicationSteps.map((step, index) => {
                const title =
                  typeof step === "object"
                    ? step.title || step.name || `Step ${index + 1}`
                    : `Step ${index + 1}`;

                const description =
                  typeof step === "object"
                    ? step.description || step.details || step.instruction
                    : step;

                return (
                  <div key={index} className="flex gap-4">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-semibold text-white">
                      {index + 1}
                    </div>

                    <div className="pt-1">
                      <h3 className="text-sm font-semibold text-charcoal">
                        {title}
                      </h3>

                      {description && (
                        <p className="mt-1 text-sm leading-6 text-muted">
                          {formatValue(description)}
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <p className="text-sm text-muted">
              Application instructions are not currently available.
            </p>
          )}
        </section>

        {/* FINAL ELIGIBILITY CTA */}
        <section className="mt-9 rounded-xl bg-primary p-7 text-white md:p-10">
          <div className="flex flex-col justify-between gap-7 md:flex-row md:items-center">
            <div>
              <div className="mb-3 flex items-center gap-2 text-sm text-white/70">
                <ClipboardList size={17} />
                Your next step
              </div>

              <h2 className="font-heading text-2xl md:text-3xl">
                Could you be eligible?
              </h2>

              <p className="mt-2 max-w-lg text-sm leading-6 text-white/70">
                Check how your profile matches the eligibility conditions
                of this scheme.
              </p>
            </div>

            <Link
              to="/profile"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-[#F6F4ED] px-5 py-3 text-sm font-semibold text-primary transition hover:bg-white"
            >
              Check eligibility
              <ArrowUpRight size={17} />
            </Link>
          </div>
        </section>

        {/* DISCLAIMER */}
        <p className="mt-6 text-xs leading-5 text-muted">
          Eligibility information is provided for preliminary guidance only.
          Final eligibility and approval are determined by the concerned
          government department. Please verify the latest details through
          the official scheme source before applying.
        </p>
      </div>
    </div>
  );
}

export default SchemeDetails;