import { ArrowRight, CheckCircle2, Lock, Mail, User } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import AuthLayout from "../components/auth/AuthLayout.jsx";
import FormInput from "../components/auth/FormInput.jsx";
import { validateRegisterForm } from "../utils/authValidation.js";

/**
 * Frontend-only Registration page with client-side validation and demo feedback.
 */
export default function RegisterPage() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState({});
  const [demoSuccess, setDemoSuccess] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }

    if (demoSuccess) {
      setDemoSuccess(false);
    }
  }

  function handleSubmit(event) {
    event.preventDefault();

    const validationErrors = validateRegisterForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setDemoSuccess(false);
      return;
    }

    setErrors({});
    setFormData((prev) => ({
      ...prev,
      password: "",
      confirmPassword: "",
    }));
    setDemoSuccess(true);
  }

  return (
    <AuthLayout
      title="Create your workspace"
      subtitle="Preview the PrepPilot registration flow for college students."
      footer={
        <>
          Already have an account?{" "}
          <Link
            to="/login"
            className="font-semibold text-indigo-400 transition-colors hover:text-indigo-300"
          >
            Sign in
          </Link>
        </>
      }
    >
      {demoSuccess && (
        <div
          role="status"
          className="mb-5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-xs text-emerald-200"
        >
          <div className="flex items-start gap-2.5">
            <CheckCircle2
              className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400"
              aria-hidden="true"
            />
            <div>
              <p className="font-semibold text-emerald-300">
                Demo registration validation passed
              </p>
              <p className="mt-1 leading-relaxed text-emerald-200/90">
                This is a frontend-only preview—no real account was created or
                saved to a database.
              </p>
              <Link
                to="/dashboard"
                className="mt-2.5 inline-flex items-center gap-1.5 rounded-lg bg-emerald-500/20 px-3 py-1.5 font-semibold text-emerald-200 ring-1 ring-emerald-400/30 transition hover:bg-emerald-500/30"
              >
                Open Demo Dashboard
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <FormInput
          id="register-full-name"
          name="fullName"
          label="Full Name"
          type="text"
          value={formData.fullName}
          onChange={handleChange}
          placeholder="Mahesh Mali"
          autoComplete="name"
          icon={User}
          error={errors.fullName}
        />

        <FormInput
          id="register-email"
          name="email"
          label="Email Address"
          type="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="student@college.edu"
          autoComplete="email"
          icon={Mail}
          error={errors.email}
        />

        <FormInput
          id="register-password"
          name="password"
          label="Password"
          type="password"
          value={formData.password}
          onChange={handleChange}
          placeholder="Minimum 8 characters"
          autoComplete="new-password"
          icon={Lock}
          error={errors.password}
        />

        <FormInput
          id="register-confirm-password"
          name="confirmPassword"
          label="Confirm Password"
          type="password"
          value={formData.confirmPassword}
          onChange={handleChange}
          placeholder="Re-enter your password"
          autoComplete="new-password"
          icon={Lock}
          error={errors.confirmPassword}
        />

        <button
          type="submit"
          className="mt-2 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-violet-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 ring-1 ring-white/15 transition-all duration-200 hover:brightness-110"
        >
          Create Demo Account
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </form>
    </AuthLayout>
  );
}

