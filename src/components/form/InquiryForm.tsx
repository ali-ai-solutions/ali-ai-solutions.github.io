import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { motion } from "framer-motion";
import { Loader2, CheckCircle2, AlertTriangle } from "lucide-react";
import {
  BUDGET_RANGES,
  CONTACT_API_URL,
  CONTACT_EMAIL,
  CONTACT_METHODS,
  INQUIRY_REASONS,
} from "../../lib/constants";

type FormValues = {
  name: string;
  email: string;
  phone: string;
  company: string;
  reason: string;
  message: string;
  budget: string;
  contactMethod: string;
  website: string; // honeypot — must stay empty
};

type SubmitState = "idle" | "loading" | "success" | "error";

const inputClass =
  "w-full rounded-xl border border-(--color-hairline) bg-(--color-surface)/60 px-4 py-3 text-sm text-(--color-ivory) placeholder:text-(--color-mist-dim) outline-none transition-all duration-300 focus:border-(--color-mocha) focus:shadow-[0_0_0_4px_rgba(234,88,12,0.12)]";

const labelClass = "text-xs font-semibold uppercase tracking-[0.12em] text-(--color-mist)";

export function InquiryForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    defaultValues: {
      reason: INQUIRY_REASONS[0],
      budget: BUDGET_RANGES[0],
      contactMethod: CONTACT_METHODS[0],
    },
  });

  const [state, setState] = useState<SubmitState>("idle");
  const mountedAt = useRef(Date.now());

  const onSubmit = async (values: FormValues) => {
    if (values.website) {
      // Honeypot tripped — silently pretend success without sending anywhere.
      setState("success");
      return;
    }
    if (Date.now() - mountedAt.current < 1500) {
      // Submitted implausibly fast — likely a bot. Treat as spam, no request sent.
      setState("success");
      return;
    }

    if (!CONTACT_API_URL) {
      console.error(
        "VITE_CONTACT_API_URL is not configured. See README for setting up the Cloudflare Worker endpoint."
      );
      setState("error");
      return;
    }

    setState("loading");
    try {
      const res = await fetch(CONTACT_API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: values.name,
          email: values.email,
          phone: values.phone,
          company: values.company,
          reason: values.reason,
          message: values.message,
          budget: values.budget,
          contactMethod: values.contactMethod,
        }),
      });

      if (!res.ok) throw new Error(`Request failed with ${res.status}`);

      setState("success");
      reset();
    } catch (err) {
      console.error("Inquiry submission failed", err);
      setState("error");
    }
  };

  if (state === "success") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-panel flex flex-col items-center gap-4 rounded-2xl p-10 text-center"
      >
        <CheckCircle2 className="text-(--color-mocha-light)" size={40} />
        <h3 className="text-2xl font-semibold text-(--color-ivory)">Inquiry received.</h3>
        <p className="max-w-sm text-sm leading-relaxed text-(--color-mist)">
          Thank you for reaching out. Ali will review your message and get
          back to you shortly.
        </p>
        <button
          type="button"
          onClick={() => setState("idle")}
          className="mt-2 text-xs font-semibold uppercase tracking-[0.15em] text-(--color-mocha-light) underline underline-offset-4"
        >
          Send another inquiry
        </button>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="glass-panel flex flex-col gap-5 rounded-2xl p-6 sm:p-8">
      {/* Honeypot field — hidden from real users, catches simple bots */}
      <input
        type="text"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute left-[-9999px] h-0 w-0 opacity-0"
        {...register("website")}
      />

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label htmlFor="name" className={labelClass}>
            Full Name *
          </label>
          <input
            id="name"
            className={inputClass}
            placeholder="Your name"
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "name-error" : undefined}
            {...register("name", { required: "Please enter your name." })}
          />
          {errors.name && (
            <span id="name-error" className="text-xs text-red-600">
              {errors.name.message}
            </span>
          )}
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="email" className={labelClass}>
            Email *
          </label>
          <input
            id="email"
            type="email"
            className={inputClass}
            placeholder="you@company.com"
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "email-error" : undefined}
            {...register("email", {
              required: "Please enter your email.",
              pattern: { value: /^\S+@\S+\.\S+$/, message: "Enter a valid email address." },
            })}
          />
          {errors.email && (
            <span id="email-error" className="text-xs text-red-600">
              {errors.email.message}
            </span>
          )}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label htmlFor="phone" className={labelClass}>
            Phone Number
          </label>
          <input
            id="phone"
            type="tel"
            className={inputClass}
            placeholder="+1 555 000 0000"
            {...register("phone")}
          />
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="company" className={labelClass}>
            Company / Business
          </label>
          <input
            id="company"
            className={inputClass}
            placeholder="Optional"
            {...register("company")}
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label htmlFor="reason" className={labelClass}>
            What do you need help with?
          </label>
          <select id="reason" className={inputClass} {...register("reason")}>
            {INQUIRY_REASONS.map((reason) => (
              <option key={reason} value={reason} className="bg-(--color-surface)">
                {reason}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="budget" className={labelClass}>
            Budget / Project Range
          </label>
          <select id="budget" className={inputClass} {...register("budget")}>
            {BUDGET_RANGES.map((range) => (
              <option key={range} value={range} className="bg-(--color-surface)">
                {range}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="message" className={labelClass}>
          Tell us about your challenge *
        </label>
        <textarea
          id="message"
          rows={5}
          className={`${inputClass} resize-none`}
          placeholder="Describe the problem, workflow or AI idea you'd like to discuss..."
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? "message-error" : undefined}
          {...register("message", { required: "Please describe your challenge." })}
        />
        {errors.message && (
          <span id="message-error" className="text-xs text-red-600">
            {errors.message.message}
          </span>
        )}
      </div>

      <div className="flex flex-col gap-3">
        <span className={labelClass}>Preferred Contact Method</span>
        <div className="flex flex-wrap gap-3">
          {CONTACT_METHODS.map((method) => (
            <label
              key={method}
              className="flex cursor-pointer items-center gap-2 rounded-full border border-(--color-hairline) px-4 py-2 text-sm text-(--color-mist) has-checked:border-(--color-mocha) has-checked:text-(--color-mocha-light)"
            >
              <input
                type="radio"
                value={method}
                className="accent-(--color-mocha)"
                {...register("contactMethod")}
              />
              {method}
            </label>
          ))}
        </div>
      </div>

      {state === "error" && (
        <div className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          <AlertTriangle size={16} />
          Something went wrong. Please try again, or email {CONTACT_EMAIL} directly.
        </div>
      )}

      <button
        type="submit"
        disabled={state === "loading"}
        className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-(--color-mocha) px-7 py-3.5 text-sm font-semibold text-(--color-ink) transition-colors duration-300 hover:bg-(--color-mocha-light) disabled:cursor-not-allowed disabled:opacity-70"
      >
        {state === "loading" ? (
          <>
            <Loader2 size={16} className="animate-spin" /> Sending...
          </>
        ) : (
          "Send Inquiry →"
        )}
      </button>
    </form>
  );
}
