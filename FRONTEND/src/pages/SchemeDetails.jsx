import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  CheckCircle2,
  FileText,
  ExternalLink,
  IndianRupee,
  Info,
  MapPin,
  ClipboardList,
  GraduationCap,
  LoaderCircle,
} from "lucide-react";

import api from "../services/api";
import SchemeChatbot from "../components/schemes/SchemeChatbot";

const formatLabel = (value) =>
  String(value)
    .replace(/([A-Z])/g, " $1")
    .replace(/^./, (char) => char.toUpperCase());

const formatValue = (value) => {
  if (Array.isArray(value)) return value.join(", ");
  if (typeof value === "boolean") return value ? "Yes" : "No";
  if (value === null || value === undefined || value === "") return "Not specified";
  return String(value);
};

const getOfficialUrl = (scheme) => {
  const url =
    scheme?.application?.url ||
    scheme?.officialSource?.url ||
    scheme?.officialSource?.link ||
    scheme?.officialSource?.website ||
    (typeof scheme?.officialSource === "string"
      ? scheme.officialSource
      : "");

  return typeof url === "string" && /^https?:\/\//i.test(url) ? url : "";
};

const getList = (value) => {
  if (Array.isArray(value)) return value.filter(Boolean);
  if (typeof value === "string" && value.trim()) {
    return value
      .split(/\n|(?<=[.!?])\s+/)
      .map((item) => item.trim())
      .filter(Boolean);
  }
  return [];
};

function SectionHeading({ icon: Icon, title, description }) {
  return (
    <div className="mb-8">
      <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E7E9DC] text-[#405C43]">
          <Icon size={21} />
        </div>

        <h2 className="font-heading text-2xl font-semibold text-[#304835] sm:text-3xl">
          {title}
        </h2>
      </div>

      {description && (
        <p className="mt-3 max-w-3xl text-sm leading-7 text-[#777267] sm:text-base">
          {description}
        </p>
      )}
    </div>
  );
}

function DetailCard({ children, className = "" }) {
  return (
    <div
      className={`rounded-2xl border border-[#DED8CA] bg-white p-7 shadow-[0_4px_18px_rgba(48,72,53,0.04)] sm:p-9 lg:p-10 ${className}`}
    >
      {children}
    </div>
  );
}

function BulletList({ items }) {
  if (!items.length) {
    return <p className="text-sm text-[#777267]">No information provided.</p>;
  }

  return (
    <ul className="space-y-4">
      {items.map((item, index) => (
        <li key={index} className="flex items-start gap-3">
          <span className="mt-[9px] h-2 w-2 shrink-0 rounded-full bg-[#B96F52]" />
          <span className="text-sm leading-7 text-[#514F47] sm:text-base">
            {typeof item === "object"
              ? item.name || item.description || JSON.stringify(item)
              : item}
          </span>
        </li>
      ))}
    </ul>
  );
}

function SchemeDetails() {
  const { id } = useParams();

  const [scheme, setScheme] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchScheme = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await api.get(`/schemes/${id}`);

        const data =
          response.data?.scheme ||
          response.data?.data?.scheme ||
          response.data?.data ||
          response.data;

        setScheme(data);
      } catch (err) {
        console.error("Scheme details error:", err);
        setError(
          err.response?.data?.message ||
          "Unable to load scheme details. Please try again."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchScheme();
  }, [id]);

  if (loading) {
    return (
      <div className="page-container flex min-h-[65vh] items-center justify-center">
        <div className="flex flex-col items-center gap-4 text-[#405C43]">
          <LoaderCircle className="animate-spin" size={34} />
          <p className="text-sm text-[#777267]">Loading scheme details...</p>
        </div>
      </div>
    );
  }

  if (error || !scheme) {
    return (
      <div className="page-container py-24 text-center">
        <h2 className="font-heading text-3xl text-[#304835]">
          Scheme not found
        </h2>
        <p className="mt-4 text-[#777267]">
          {error || "The requested scheme could not be found."}
        </p>
        <Link to="/schemes" className="btn-primary mt-8 inline-flex">
          Back to Schemes
        </Link>
      </div>
    );
  }

  const eligibility = scheme.eligibility || {};
  const benefits = scheme.benefits || {};
  const application = scheme.application || {};

  const requiredDocuments = getList(scheme.requiredDocuments);
  const applicationInstructions = getList(application.instructions);
  const additionalCriteria = getList(eligibility.additionalCriteria);

  const officialUrl = getOfficialUrl(scheme);

  const eligibilityFields = [
    ["Minimum Age", eligibility.minAge],
    ["Maximum Age", eligibility.maxAge],
    ["Gender", eligibility.gender],
    ["Eligible Categories", eligibility.categories],
    ["Eligible Occupations", eligibility.occupations],
    ["Annual Income Limit", eligibility.incomeLimit],
  ].filter(([, value]) => {
    return value !== undefined && value !== null && value !== "";
  });

  return (
    <main className="page-container pb-28 pt-10 sm:pt-14">
      {/* Back navigation */}
      <Link
        to="/schemes"
        className="mb-10 inline-flex items-center gap-2 text-sm font-medium text-[#405C43] transition hover:text-[#B96F52]"
      >
        <ArrowLeft size={17} />
        Back to Schemes
      </Link>

      {/* Scheme introduction */}
      <section className="mb-14 border-b border-[#DED8CA] pb-12">
        <div className="mb-5 flex flex-wrap items-center gap-3">
          <span className="rounded-full bg-[#E7E9DC] px-4 py-2 text-xs font-semibold uppercase tracking-wide text-[#405C43]">
            {scheme.category}
          </span>

          <span className="flex items-center gap-2 text-sm text-[#777267]">
            <MapPin size={15} />
            {scheme.state || "All India"}
          </span>
        </div>

        <h1 className="max-w-4xl font-heading text-4xl font-semibold leading-[1.2] text-[#304835] sm:text-5xl lg:text-[56px]">
          {scheme.name}
        </h1>

        <p className="mt-7 max-w-4xl text-base leading-8 text-[#777267] sm:text-lg sm:leading-9">
          {scheme.description}
        </p>

        {officialUrl && (
          <a
            href={officialUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary mt-9 inline-flex items-center gap-3 !text-white"
          >
            Official Website
            <ExternalLink size={17} />
          </a>
        )}
      </section>

      <div className="space-y-12">
        {/* Benefits */}
        <DetailCard>
          <SectionHeading
            icon={IndianRupee}
            title="Scheme Benefits"
            description="Understand the financial assistance and other benefits offered under this scheme."
          />

          {typeof benefits === "string" ? (
            <p className="text-base leading-8 text-[#514F47]">
              {benefits}
            </p>
          ) : (
            <div className="space-y-5">
              {benefits.description && (
                <p className="text-base leading-8 text-[#514F47]">
                  {benefits.description}
                </p>
              )}

              {benefits.amount && (
                <div className="mt-7 rounded-xl border border-[#E5D8C8] bg-[#FAF8F3] p-6 sm:p-8">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#B96F52]">
                    Financial Benefit
                  </p>
                  <p className="mt-3 font-heading text-2xl font-semibold text-[#304835] sm:text-3xl">
                    {benefits.amount}
                  </p>
                </div>
              )}

              {!benefits.description && !benefits.amount && (
                <p className="text-sm text-[#777267]">
                  Benefit details are not currently available.
                </p>
              )}
            </div>
          )}
        </DetailCard>

        {/* Eligibility */}
        <DetailCard>
          <SectionHeading
            icon={GraduationCap}
            title="Eligibility Criteria"
            description="Review the conditions applicants may need to satisfy before applying for this scheme."
          />

          {eligibilityFields.length > 0 && (
            <div className="grid gap-5 sm:grid-cols-2">
              {eligibilityFields.map(([label, value]) => (
                <div
                  key={label}
                  className="rounded-xl border border-[#E8E3D9] bg-[#FAF9F6] p-6"
                >
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#898477]">
                    {label}
                  </p>
                  <p className="mt-3 text-base font-medium leading-7 text-[#304835]">
                    {formatValue(value)}
                  </p>
                </div>
              ))}
            </div>
          )}

          {additionalCriteria.length > 0 && (
            <div className="mt-9 border-t border-[#E8E3D9] pt-8">
              <h3 className="mb-5 text-lg font-semibold text-[#304835]">
                Additional Criteria
              </h3>
              <BulletList items={additionalCriteria} />
            </div>
          )}

          {eligibilityFields.length === 0 && additionalCriteria.length === 0 && (
            <p className="text-sm text-[#777267]">
              Detailed eligibility information is not currently available.
            </p>
          )}
        </DetailCard>

        {/* Required documents */}
        <DetailCard>
          <SectionHeading
            icon={FileText}
            title="Required Documents"
            description="Keep the following documents ready before starting your application."
          />

          <BulletList items={requiredDocuments} />
        </DetailCard>

        {/* Application process */}
        <DetailCard>
          <SectionHeading
            icon={ClipboardList}
            title="Application Process"
            description="Follow these instructions to apply for the scheme."
          />

          {application.mode && (
            <div className="mb-7 rounded-xl bg-[#FAF8F3] p-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#898477]">
                Application Mode
              </p>
              <p className="mt-2 text-base font-medium text-[#304835]">
                {application.mode}
              </p>
            </div>
          )}

          <BulletList items={applicationInstructions} />

          {officialUrl && (
            <div className="mt-9 border-t border-[#E8E3D9] pt-8">
              <a
                href={officialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary inline-flex items-center gap-3 !text-white"
              >
                Apply here
                <ExternalLink size={17} />
              </a>
            </div>
          )}
        </DetailCard>
      </div>

      {/* Important note */}
      <div className="mt-12 flex items-start gap-4 rounded-xl border border-[#E5D8C8] bg-[#FAF8F3] p-6 sm:p-8">
        <Info className="mt-1 shrink-0 text-[#B96F52]" size={21} />
        <div>
          <h3 className="font-semibold text-[#304835]">
            Important Information
          </h3>
          <p className="mt-2 text-sm leading-7 text-[#777267]">
            The information displayed here is for general guidance.
            Eligibility and application requirements may change. Always verify
            the latest details on the official government website before
            applying. Final approval is subject to the concerned authority.
          </p>
        </div>
      </div>

      {/* Floating AI assistant */}
      <SchemeChatbot
        schemeId={scheme._id}
        schemeName={scheme.name}
      />
    </main>
  );
}

export default SchemeDetails;