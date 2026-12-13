"use server"

import { forms, isFormId, validateForm, type FormState } from "@/lib/forms"
import { storeSubmission } from "@/lib/submissions"

export async function submitForm(formId: string, prev: FormState, formData: FormData): Promise<FormState> {
  const attempt = (prev?.attempt ?? 0) + 1

  if (!isFormId(formId)) {
    return { status: "error", message: "This form could not be found. Please refresh the page and try again.", attempt }
  }

  const def = forms[formId]
  const { values, errors } = validateForm(def, formData)

  if (Object.keys(errors).length > 0) {
    return {
      status: "invalid",
      message: "Please review the highlighted fields and try again.",
      errors,
      values,
      attempt,
    }
  }

  try {
    const result = await storeSubmission(formId, values)
    if (!result.stored) {
      return {
        status: "not-connected",
        message:
          "Your entries look good, but online submissions are not connected yet, so this information was not saved or sent. Please check back soon.",
        values,
        attempt,
      }
    }
    return { status: "success", message: def.successMessage, attempt }
  } catch {
    return {
      status: "error",
      message: "Something went wrong while sending your submission. Please try again in a moment.",
      values,
      attempt,
    }
  }
}
