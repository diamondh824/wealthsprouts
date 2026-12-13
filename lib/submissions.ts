import type { FormId, FormValues } from "@/lib/forms"

export type StoreResult = { stored: true } | { stored: false; reason: "not-connected" }

// Integration point: no database or email service is connected yet, so submissions
// cannot be saved or delivered. Connect one (for example Neon Postgres for storage,
// or Resend for email delivery) and persist `values` here, returning { stored: true }.
export async function storeSubmission(_formId: FormId, _values: FormValues): Promise<StoreResult> {
  return { stored: false, reason: "not-connected" }
}
