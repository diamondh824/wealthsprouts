"use client"

import { useActionState } from "react"
import { AlertCircle, CheckCircle2, Info, Loader2 } from "lucide-react"
import { submitForm } from "@/app/actions"
import { forms, type FieldDef, type FormId, type FormState, type FormValues } from "@/lib/forms"

const initialState: FormState = { status: "idle", attempt: 0 }

const inputClass =
  "w-full rounded-md border border-navy/25 bg-paper px-3 py-2.5 text-ink placeholder:text-ink/50 focus:border-blue focus:outline-2 focus:outline-blue/30 aria-[invalid=true]:border-[#b3261e]"

export function SiteForm({ formId }: { formId: FormId }) {
  const def = forms[formId]
  const [state, action, pending] = useActionState(submitForm.bind(null, formId), initialState)

  if (state.status === "success") {
    return (
      <div role="status" className="flex flex-col items-start gap-3 rounded-lg border border-blue/30 bg-light-blue p-6">
        <CheckCircle2 aria-hidden="true" className="size-8 text-blue" />
        <p className="font-heading text-xl font-bold text-navy">Submission received</p>
        <p className="text-pretty text-ink">{state.message}</p>
      </div>
    )
  }

  return (
    <form key={state.attempt} action={action} noValidate className="flex flex-col gap-5">
      {state.message && <FormMessage state={state} />}

      <div className="grid gap-5 sm:grid-cols-2">
        {def.fields.map((field) => (
          <Field
            key={field.name}
            formId={formId}
            field={field}
            value={state.values?.[field.name]}
            error={state.errors?.[field.name]}
          />
        ))}
      </div>

      <p className="text-xs text-ink/70">
        Fields marked with <span aria-hidden="true">*</span>
        <span className="sr-only">an asterisk</span> are required.
      </p>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <button
          type="submit"
          disabled={pending}
          className="inline-flex items-center justify-center gap-2 rounded-md bg-navy px-6 py-3 font-heading font-bold text-paper transition-colors hover:bg-blue disabled:cursor-not-allowed disabled:opacity-70"
        >
          {pending && <Loader2 aria-hidden="true" className="size-4 animate-spin" />}
          {pending ? "Submitting\u2026" : def.submitLabel}
        </button>
      </div>

      <p className="flex items-start gap-2 rounded-md bg-cream px-3 py-2 text-xs text-ink/80">
        <Info aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-blue" />
        <span>
          Online form storage is not connected yet. Saving and delivering submissions requires a connected database
          (such as Neon) or an email service (such as Resend).
        </span>
      </p>
    </form>
  )
}

function FormMessage({ state }: { state: FormState }) {
  const isInfo = state.status === "not-connected"
  return (
    <div
      role="alert"
      className={`flex items-start gap-3 rounded-md border p-4 text-sm ${
        isInfo ? "border-gold bg-cream text-navy" : "border-[#b3261e]/40 bg-paper text-[#b3261e]"
      }`}
    >
      {isInfo ? (
        <Info aria-hidden="true" className="mt-0.5 size-5 shrink-0" />
      ) : (
        <AlertCircle aria-hidden="true" className="mt-0.5 size-5 shrink-0" />
      )}
      <p>{state.message}</p>
    </div>
  )
}

function Field({
  formId,
  field,
  value,
  error,
}: {
  formId: FormId
  field: FieldDef
  value?: FormValues[string]
  error?: string
}) {
  const id = `${formId}-${field.name}`
  const errorId = `${id}-error`
  const hintId = `${id}-hint`
  const describedBy = [field.hint ? hintId : null, error ? errorId : null].filter(Boolean).join(" ") || undefined
  const span = field.half ? "" : "sm:col-span-2"
  const stringValue = typeof value === "string" ? value : ""

  const label = (
    <>
      {field.label}
      {field.required && (
        <span aria-hidden="true" className="text-blue">
          {" *"}
        </span>
      )}
    </>
  )

  const errorText = error && (
    <p id={errorId} className="flex items-center gap-1.5 text-sm text-[#b3261e]">
      <AlertCircle aria-hidden="true" className="size-4" />
      {error}
    </p>
  )

  if (field.type === "consent") {
    return (
      <div className={`flex flex-col gap-1.5 ${span}`}>
        <label htmlFor={id} className="flex items-start gap-3 text-sm text-ink">
          <input
            id={id}
            name={field.name}
            type="checkbox"
            defaultChecked={stringValue === "on"}
            required={field.required}
            aria-invalid={error ? true : undefined}
            aria-describedby={describedBy}
            className="mt-1 size-4 shrink-0 accent-blue"
          />
          <span>{label}</span>
        </label>
        {errorText}
      </div>
    )
  }

  if (field.type === "checkboxes") {
    const picked = Array.isArray(value) ? value : []
    return (
      <fieldset className={`flex flex-col gap-2 ${span}`} aria-describedby={describedBy}>
        <legend className="mb-2 text-sm font-bold text-navy">{label}</legend>
        <div className="grid gap-2 sm:grid-cols-2">
          {field.options?.map((option) => (
            <label key={option} className="flex items-center gap-3 rounded-md border border-navy/15 px-3 py-2 text-sm">
              <input
                type="checkbox"
                name={field.name}
                value={option}
                defaultChecked={picked.includes(option)}
                className="size-4 accent-blue"
              />
              {option}
            </label>
          ))}
        </div>
        {errorText}
      </fieldset>
    )
  }

  const common = {
    id,
    name: field.name,
    required: field.required,
    defaultValue: stringValue,
    autoComplete: field.autoComplete,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": describedBy,
    className: inputClass,
  }

  return (
    <div className={`flex flex-col gap-1.5 ${span}`}>
      <label htmlFor={id} className="text-sm font-bold text-navy">
        {label}
      </label>
      {field.type === "textarea" ? (
        <textarea {...common} rows={4} />
      ) : field.type === "select" ? (
        <select {...common}>
          <option value="">Select an option</option>
          {field.options?.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      ) : (
        <input {...common} type={field.type} inputMode={field.type === "email" ? "email" : undefined} />
      )}
      {field.hint && (
        <p id={hintId} className="text-xs text-ink/70">
          {field.hint}
        </p>
      )}
      {errorText}
    </div>
  )
}
