import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowRight,
  ClipboardList,
  ShieldCheck,
} from "lucide-react";

import api from "../services/api";
import { useUser } from "../context/useUser";

const states = [
  "Andhra Pradesh",
  "Arunachal Pradesh",
  "Assam",
  "Bihar",
  "Chhattisgarh",
  "Goa",
  "Gujarat",
  "Haryana",
  "Himachal Pradesh",
  "Jharkhand",
  "Karnataka",
  "Kerala",
  "Madhya Pradesh",
  "Maharashtra",
  "Manipur",
  "Meghalaya",
  "Mizoram",
  "Nagaland",
  "Odisha",
  "Punjab",
  "Rajasthan",
  "Sikkim",
  "Tamil Nadu",
  "Telangana",
  "Tripura",
  "Uttar Pradesh",
  "Uttarakhand",
  "West Bengal",
  "Delhi",
  "Jammu and Kashmir",
  "Ladakh",
  "Puducherry",
];

const emptyProfile = {
  name: "",
  age: "",
  gender: "",
  state: "Madhya Pradesh",
  district: "",
  category: "",
  annualIncome: "",
  occupation: "",
  educationLevel: "",
  isDisabled: false,
};

function Profile() {
  const navigate = useNavigate();
  const { user, saveUser } = useUser();

  const [form, setForm] = useState(() => ({
    ...emptyProfile,
    ...(user || {}),
  }));

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const updateField = (event) => {
    const { name, value, type, checked } = event.target;

    setForm((current) => ({
      ...current,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setError("");
    setSubmitting(true);

    try {
      const payload = {
        ...form,
        age: Number(form.age),
        annualIncome: Number(form.annualIncome),
      };

      const response = user?._id
        ? await api.put(`/users/${user._id}`, payload)
        : await api.post("/users", payload);

      const savedUser = response.data?.user;

      if (!savedUser?._id) {
        throw new Error("The profile response was incomplete.");
      }

      saveUser(savedUser);

      const eligibilityResponse = await api.get(
        `/eligibility/${savedUser._id}`
      );

      const eligibilityData = eligibilityResponse.data;

      localStorage.setItem(
        "sahayakEligibility",
        JSON.stringify(eligibilityData)
      );

      navigate("/dashboard", {
        state: { eligibility: eligibilityData },
      });
    } catch (err) {
      console.error("Profile or eligibility request failed:", err);

      setError(
        err.response?.data?.message ||
        err.message ||
        "We couldn't save your profile or check eligibility. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="page-shell">
      <div className="page-container grid gap-10 py-12 lg:grid-cols-[260px_minmax(0,1fr)] lg:py-16">

        {/* LEFT INFORMATION */}
        <aside>
          <p className="editorial-kicker">
            Eligibility notes
          </p>

          <h1 className="mt-5 text-[42px] leading-tight">
            Tell us about
            <em className="block font-normal text-primary">
              your life.
            </em>
          </h1>

          <p className="mt-5 text-sm leading-7 text-text-secondary">
            A few details help us understand your circumstances
            and identify government schemes that may suit you.
            Results are guidance, not a guarantee of approval.
          </p>

          <div className="mt-8 hidden border-l border-[#DED8CA] pl-5 lg:block">
            <div className="mb-6 flex gap-3">
              <span className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary-light text-primary">
                <ClipboardList size={16} strokeWidth={1.6} />
              </span>

              <div>
                <p className="text-sm font-semibold text-primary">
                  Step 1 of 1
                </p>

                <p className="mt-1 text-xs leading-5 text-text-secondary">
                  Basic profile details
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <span className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#F1E6D1] text-terracotta">
                <ShieldCheck size={16} strokeWidth={1.6} />
              </span>

              <div>
                <p className="text-sm font-semibold text-primary">
                  Your result
                </p>

                <p className="mt-1 text-xs leading-5 text-text-secondary">
                  Scheme-by-scheme guidance
                </p>
              </div>
            </div>
          </div>
        </aside>

        {/* PROFILE FORM */}
        <form
          onSubmit={handleSubmit}
          className="card animate-reveal p-6 sm:p-8"
        >
          <div className="mb-7">
            <h2 className="text-2xl text-text-primary">
              Personal information
            </h2>

            <p className="mt-2 text-sm text-text-secondary">
              Fill in your details to discover relevant schemes.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">

            {/* NAME */}
            <label className="sm:col-span-2">
              <span className="form-label">
                Full name
              </span>

              <input
                className="form-input"
                name="name"
                value={form.name}
                onChange={updateField}
                placeholder="Enter your full name"
                required
              />
            </label>

            {/* AGE */}
            <label>
              <span className="form-label">
                Age
              </span>

              <input
                className="form-input"
                name="age"
                type="number"
                min="1"
                max="120"
                value={form.age}
                onChange={updateField}
                placeholder="Enter your age"
                required
              />
            </label>

            {/* GENDER */}
            <label>
              <span className="form-label">
                Gender
              </span>

              <select
                className="form-input"
                name="gender"
                value={form.gender}
                onChange={updateField}
                required
              >
                <option value="">Select gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </label>

            {/* STATE */}
            <label>
              <span className="form-label">
                State
              </span>

              <select
                className="form-input"
                name="state"
                value={form.state}
                onChange={updateField}
                required
              >
                <option value="">Select state</option>

                {states.map((state) => (
                  <option key={state} value={state}>
                    {state}
                  </option>
                ))}
              </select>
            </label>

            {/* DISTRICT */}
            <label>
              <span className="form-label">
                District
              </span>

              <input
                className="form-input"
                name="district"
                value={form.district}
                onChange={updateField}
                placeholder="Enter your district"
                required
              />
            </label>

            {/* CATEGORY */}
            <label>
              <span className="form-label">
                Social category
              </span>

              <select
                className="form-input"
                name="category"
                value={form.category}
                onChange={updateField}
                required
              >
                <option value="">Select category</option>
                <option value="General">General</option>
                <option value="OBC">OBC</option>
                <option value="SC">SC</option>
                <option value="ST">ST</option>
                <option value="EWS">EWS</option>
              </select>
            </label>

            {/* OCCUPATION */}
            <label>
              <span className="form-label">
                Current occupation
              </span>

              <select
                className="form-input"
                name="occupation"
                value={form.occupation}
                onChange={updateField}
                required
              >
                <option value="">Select occupation</option>
                <option value="Student">Student</option>
                <option value="Farmer">Farmer</option>
                <option value="Employed">Employed</option>
                <option value="Unemployed">Unemployed</option>
                <option value="Self Employed">Self Employed</option>
                <option value="Other">Other</option>
              </select>
            </label>

            {/* INCOME */}
            <label>
              <span className="form-label">
                Annual family income (₹)
              </span>

              <input
                className="form-input"
                name="annualIncome"
                type="number"
                min="0"
                value={form.annualIncome}
                onChange={updateField}
                placeholder="e.g. 200000"
                required
              />

              <span className="mt-1 block text-xs text-text-secondary">
                Enter your approximate annual family income.
              </span>
            </label>

            {/* EDUCATION */}
            <label>
              <span className="form-label">
                Education level
              </span>

              <select
                className="form-input"
                name="educationLevel"
                value={form.educationLevel}
                onChange={updateField}
              >
                <option value="">Select education level</option>
                <option value="Below 10th">Below 10th</option>
                <option value="10th Pass">10th Pass</option>
                <option value="12th Pass">12th Pass</option>
                <option value="Diploma">Diploma</option>
                <option value="Undergraduate">Undergraduate</option>
                <option value="Postgraduate">Postgraduate</option>
                <option value="Other">Other</option>
              </select>
            </label>

            {/* DISABILITY */}
            <label className="flex min-h-[48px] items-center gap-3 sm:col-span-2">
              <input
                name="isDisabled"
                type="checkbox"
                checked={Boolean(form.isDisabled)}
                onChange={updateField}
                className="h-4 w-4 accent-[#405C43]"
              />

              <span className="text-sm text-text-primary">
                I am a person with a disability.
              </span>
            </label>

          </div>

          {/* ERROR */}
          {error && (
            <div
              role="alert"
              className="mt-6 rounded-lg border border-[#D7B0A1] bg-[#F8EDE7] px-4 py-3 text-sm text-[#7F4838]"
            >
              {error}
            </div>
          )}

          {/* SUBMIT */}
          <div className="mt-8 flex flex-col-reverse gap-3 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">

            <p className="text-xs leading-5 text-text-secondary">
              Your profile is saved on this device and used to
              evaluate available schemes.
            </p>

            <button
              type="submit"
              disabled={submitting}
              className="btn-primary shrink-0 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {submitting ? "Checking..." : "Check eligibility"}

              {!submitting && <ArrowRight size={16} />}
            </button>

          </div>
        </form>
      </div>
    </main>
  );
}

export default Profile;