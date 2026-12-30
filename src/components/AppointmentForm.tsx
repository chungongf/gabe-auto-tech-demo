"use client";

import { FormEvent, ReactNode, useId, useMemo, useState } from "react";
import { PhoneLink } from "@/components/PhoneLink";
import { SERVICE_OPTIONS, SITE } from "@/lib/site";
import {
  FieldErrors,
  validateEmailOptional,
  validateName,
  validatePhone,
  validateProblem,
  validateRequired,
  validateVehicle,
} from "@/lib/validation";

export type FormVariant = "hero" | "full" | "short";

type FormValues = {
  name: string;
  phone: string;
  email: string;
  vehicle: string;
  service: string;
  problem: string;
  preferredDate: string;
  preferredTime: string;
};

const EMPTY: FormValues = {
  name: "",
  phone: "",
  email: "",
  vehicle: "",
  service: "",
  problem: "",
  preferredDate: "",
  preferredTime: "",
};

type AppointmentFormProps = {
  variant: FormVariant;
  heading?: string;
  intro?: string;
};

function fieldClass(hasError: boolean): string {
  return `tap-target mt-1 w-full rounded-lg border bg-white px-3 py-2.5 text-base text-charcoal shadow-sm ${
    hasError ? "border-signal" : "border-steel/20"
  }`;
}

function Field({
  id,
  label,
  error,
  className,
  children,
}: {
  id: string;
  label: ReactNode;
  error?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={className}>
      <label htmlFor={id} className="block text-sm font-semibold text-navy">
        {label}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} className="mt-1 text-sm font-medium text-signal">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export function AppointmentForm({ variant, heading, intro }: AppointmentFormProps) {
  const formId = useId();
  const [values, setValues] = useState<FormValues>(EMPTY);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitted, setSubmitted] = useState<FormValues | null>(null);

  const showEmail = variant === "full";
  const showService = variant === "full";
  const showDate = variant === "full";

  const summaryRows = useMemo(() => {
    if (!submitted) return [];
    const rows: Array<[string, string]> = [
      ["Name", submitted.name],
      ["Phone", submitted.phone],
    ];
    if (submitted.email) rows.push(["Email", submitted.email]);
    if (submitted.service) rows.push(["Service", submitted.service]);
    rows.push(["Vehicle", submitted.vehicle], ["Problem", submitted.problem]);
    if (submitted.preferredDate) rows.push(["Preferred date", submitted.preferredDate]);
    rows.push(["Preferred time", submitted.preferredTime]);
    return rows;
  }, [submitted]);

  function update<K extends keyof FormValues>(key: K, value: FormValues[K]) {
    setValues((current) => ({ ...current, [key]: value }));
  }

  function validate(next: FormValues): FieldErrors {
    const nextErrors: FieldErrors = {};
    const nameError = validateName(next.name);
    const phoneError = validatePhone(next.phone);
    const vehicleError = validateVehicle(next.vehicle);
    const problemError = validateProblem(next.problem);
    const timeError = validateRequired(next.preferredTime, "a preferred time");
    if (nameError) nextErrors.name = nameError;
    if (phoneError) nextErrors.phone = phoneError;
    if (vehicleError) nextErrors.vehicle = vehicleError;
    if (problemError) nextErrors.problem = problemError;
    if (timeError) nextErrors.preferredTime = timeError;
    if (showEmail) {
      const emailError = validateEmailOptional(next.email);
      if (emailError) nextErrors.email = emailError;
    }
    if (showService) {
      const serviceError = validateRequired(next.service, "the service needed");
      if (serviceError) nextErrors.service = serviceError;
    }
    if (showDate) {
      const dateError = validateRequired(next.preferredDate, "a preferred date");
      if (dateError) nextErrors.preferredDate = dateError;
    }
    return nextErrors;
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setSubmitted(null);
      return;
    }
    setSubmitted(values);
  }

  if (submitted) {
    return (
      <div
        className="rounded-2xl border border-amber/40 bg-white p-5 shadow-sm"
        role="status"
        aria-live="polite"
      >
        <p className="text-xs font-semibold uppercase tracking-wide text-signal">
          Demonstration confirmation
        </p>
        <h2 className="mt-2 font-heading text-2xl font-bold text-navy">
          Request captured on this page only
        </h2>
        <p className="mt-3 text-sm leading-6 text-muted">
          This form does not send a message to the shop. If you need service, call{" "}
          <PhoneLink className="font-semibold text-signal hover:text-signal-hover">
            {SITE.phoneDisplay}
          </PhoneLink>{" "}
          so a real visit can be scheduled.
        </p>
        <dl className="mt-5 divide-y divide-steel/10 rounded-xl border border-steel/10">
          {summaryRows.map(([label, value]) => (
            <div key={label} className="grid gap-1 px-4 py-3 sm:grid-cols-[10rem_1fr]">
              <dt className="text-sm font-semibold text-navy">{label}</dt>
              <dd className="text-sm text-charcoal">{value}</dd>
            </div>
          ))}
        </dl>
        <button
          type="button"
          className="tap-target mt-5 inline-flex items-center rounded-md bg-navy px-4 text-sm font-semibold text-white hover:bg-steel"
          onClick={() => {
            setSubmitted(null);
            setValues(EMPTY);
            setErrors({});
          }}
        >
          Start another request
        </button>
      </div>
    );
  }

  const ids = {
    name: `${formId}-name`,
    phone: `${formId}-phone`,
    email: `${formId}-email`,
    vehicle: `${formId}-vehicle`,
    service: `${formId}-service`,
    problem: `${formId}-problem`,
    preferredDate: `${formId}-preferred-date`,
    preferredTime: `${formId}-preferred-time`,
  };

  return (
    <form
      className="rounded-2xl border border-steel/10 bg-white p-5 shadow-sm"
      onSubmit={onSubmit}
      noValidate
    >
      {heading ? (
        <h2 className="font-heading text-xl font-bold text-navy sm:text-2xl">{heading}</h2>
      ) : null}
      {intro ? <p className="mt-2 text-sm leading-6 text-muted">{intro}</p> : null}

      <div className={`grid gap-4 ${heading || intro ? "mt-5" : ""} ${variant === "hero" ? "sm:grid-cols-2" : ""}`}>
        <Field id={ids.name} label="Name" error={errors.name}>
          <input
            id={ids.name}
            className={fieldClass(Boolean(errors.name))}
            name="name"
            autoComplete="name"
            value={values.name}
            onChange={(event) => update("name", event.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? `${ids.name}-error` : undefined}
          />
        </Field>

        <Field id={ids.phone} label="Phone" error={errors.phone}>
          <input
            id={ids.phone}
            className={fieldClass(Boolean(errors.phone))}
            name="phone"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            value={values.phone}
            onChange={(event) => update("phone", event.target.value)}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? `${ids.phone}-error` : undefined}
          />
        </Field>

        {showEmail ? (
          <Field
            id={ids.email}
            label={
              <>
                Email <span className="font-normal text-muted">(optional)</span>
              </>
            }
            error={errors.email}
          >
            <input
              id={ids.email}
              className={fieldClass(Boolean(errors.email))}
              name="email"
              type="email"
              autoComplete="email"
              value={values.email}
              onChange={(event) => update("email", event.target.value)}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? `${ids.email}-error` : undefined}
            />
          </Field>
        ) : null}

        <Field
          id={ids.vehicle}
          label="Vehicle Year/Make/Model"
          error={errors.vehicle}
          className={variant === "hero" ? "sm:col-span-2" : undefined}
        >
          <input
            id={ids.vehicle}
            className={fieldClass(Boolean(errors.vehicle))}
            name="vehicle"
            autoComplete="off"
            placeholder="2016 Honda Civic"
            value={values.vehicle}
            onChange={(event) => update("vehicle", event.target.value)}
            aria-invalid={Boolean(errors.vehicle)}
            aria-describedby={errors.vehicle ? `${ids.vehicle}-error` : undefined}
          />
        </Field>

        {showService ? (
          <Field id={ids.service} label="Service Needed" error={errors.service}>
            <select
              id={ids.service}
              className={fieldClass(Boolean(errors.service))}
              name="service"
              value={values.service}
              onChange={(event) => update("service", event.target.value)}
              aria-invalid={Boolean(errors.service)}
              aria-describedby={errors.service ? `${ids.service}-error` : undefined}
            >
              <option value="">Select a sample service</option>
              {SERVICE_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
              <option value="Something else">Something else</option>
            </select>
          </Field>
        ) : null}

        <Field
          id={ids.problem}
          label={variant === "full" ? "Problem description" : "Problem"}
          error={errors.problem}
          className={variant === "hero" ? "sm:col-span-2" : undefined}
        >
          <textarea
            id={ids.problem}
            className={`${fieldClass(Boolean(errors.problem))} min-h-28`}
            name="problem"
            value={values.problem}
            onChange={(event) => update("problem", event.target.value)}
            aria-invalid={Boolean(errors.problem)}
            aria-describedby={errors.problem ? `${ids.problem}-error` : undefined}
          />
        </Field>

        {showDate ? (
          <Field id={ids.preferredDate} label="Preferred Date" error={errors.preferredDate}>
            <input
              id={ids.preferredDate}
              className={fieldClass(Boolean(errors.preferredDate))}
              name="preferredDate"
              type="date"
              value={values.preferredDate}
              onChange={(event) => update("preferredDate", event.target.value)}
              aria-invalid={Boolean(errors.preferredDate)}
              aria-describedby={errors.preferredDate ? `${ids.preferredDate}-error` : undefined}
            />
          </Field>
        ) : null}

        <Field
          id={ids.preferredTime}
          label="Preferred Time"
          error={errors.preferredTime}
          className={variant === "hero" ? "sm:col-span-2" : undefined}
        >
          <input
            id={ids.preferredTime}
            className={fieldClass(Boolean(errors.preferredTime))}
            name="preferredTime"
            type={variant === "full" ? "time" : "text"}
            placeholder={variant === "full" ? undefined : "Weekday morning"}
            value={values.preferredTime}
            onChange={(event) => update("preferredTime", event.target.value)}
            aria-invalid={Boolean(errors.preferredTime)}
            aria-describedby={errors.preferredTime ? `${ids.preferredTime}-error` : undefined}
          />
        </Field>
      </div>

      <p className="mt-4 text-sm leading-6 text-muted">
        This demonstration form stays in your browser. Nothing is submitted to a server. Call{" "}
        <PhoneLink className="font-semibold text-signal hover:text-signal-hover">
          {SITE.phoneDisplay}
        </PhoneLink>{" "}
        to reach the shop.
      </p>

      <button
        type="submit"
        className="tap-target mt-4 inline-flex w-full items-center justify-center rounded-md bg-signal px-4 text-base font-semibold text-white hover:bg-signal-hover sm:w-auto"
      >
        Request Appointment
      </button>
    </form>
  );
}
