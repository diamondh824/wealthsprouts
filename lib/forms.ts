export type FieldType = "text" | "email" | "url" | "select" | "textarea" | "checkboxes" | "consent"

export type FieldDef = {
  name: string
  label: string
  type: FieldType
  required?: boolean
  options?: string[]
  autoComplete?: string
  half?: boolean
  maxLength?: number
  hint?: string
}

export type FormDef = {
  fields: FieldDef[]
  submitLabel: string
  successMessage: string
}

const consentProgram: FieldDef = {
  name: "consent",
  type: "consent",
  required: true,
  label: "I agree to receive program updates from The Earning Curve by email. I can unsubscribe at any time.",
}

export const forms = {
  program: {
    submitLabel: "Join the Interest List",
    successMessage:
      "Thank you for your interest in The Earning Curve. We've received your information and will share updates as the program develops. Submitting this form does not guarantee enrollment or participation.",
    fields: [
      { name: "firstName", label: "First name", type: "text", required: true, autoComplete: "given-name", half: true },
      { name: "lastName", label: "Last name", type: "text", required: true, autoComplete: "family-name", half: true },
      { name: "email", label: "Email address", type: "email", required: true, autoComplete: "email" },
      {
        name: "role",
        label: "I am a",
        type: "select",
        half: true,
        options: ["Student", "Parent or Guardian", "Educator", "Youth Organization", "Workforce Partner", "Other"],
      },
      {
        name: "ageRange",
        label: "Age range of intended participant",
        type: "select",
        half: true,
        options: ["14\u201317", "18\u201322", "23\u201324", "Other"],
      },
      {
        name: "interest",
        label: "What interests you most?",
        type: "select",
        options: [
          "Banking",
          "Savings",
          "Credit",
          "Investing",
          "Workforce Readiness",
          "Financial Independence",
          "Multiple Areas",
        ],
      },
      { name: "comments", label: "Additional comments", type: "textarea", hint: "Optional" },
      consentProgram,
    ],
  },
  younger: {
    submitLabel: "Get Updates",
    successMessage: "Thank you for your interest! We'll share updates as these educational resources become available.",
    fields: [
      { name: "firstName", label: "First name", type: "text", required: true, autoComplete: "given-name", half: true },
      { name: "email", label: "Email address", type: "email", required: true, autoComplete: "email", half: true },
      {
        name: "role",
        label: "I am a",
        type: "select",
        half: true,
        options: ["Parent", "Guardian", "Educator", "Youth Organization", "Other"],
      },
      {
        name: "resource",
        label: "Which resource interests you?",
        type: "select",
        half: true,
        options: ["Bayou Book", "Money Maggie", "Both"],
      },
      { name: "comments", label: "Comments", type: "textarea", hint: "Optional" },
      {
        name: "consent",
        type: "consent",
        required: true,
        label: "I agree to receive updates about younger learner resources from The Earning Curve by email.",
      },
    ],
  },
  partnership: {
    submitLabel: "Submit Partnership Inquiry",
    successMessage:
      "Thank you for reaching out to The Earning Curve. Your inquiry has been received. We look forward to learning more about your organization and the opportunity you're exploring.",
    fields: [
      { name: "firstName", label: "First name", type: "text", required: true, autoComplete: "given-name", half: true },
      { name: "lastName", label: "Last name", type: "text", required: true, autoComplete: "family-name", half: true },
      { name: "email", label: "Work email", type: "email", required: true, autoComplete: "work email", half: true },
      { name: "organization", label: "Organization name", type: "text", required: true, autoComplete: "organization", half: true },
      { name: "website", label: "Organization website", type: "url", hint: "Optional", autoComplete: "url", half: true },
      { name: "jobRole", label: "Your role", type: "text", required: true, autoComplete: "organization-title", half: true },
      {
        name: "orgType",
        label: "Organization type",
        type: "select",
        required: true,
        half: true,
        options: [
          "School or Educational Institution",
          "Youth-Serving Organization",
          "Workforce Development Organization",
          "Community Organization",
          "Church or Faith-Based Organization",
          "Library or Educational Resource Provider",
          "Other",
        ],
      },
      { name: "location", label: "Location", type: "text", required: true, half: true, hint: "City and state" },
      {
        name: "youthServed",
        label: "Approximate number of young people served",
        type: "select",
        half: true,
        options: ["Fewer than 25", "25\u2013100", "101\u2013500", "More than 500", "Not sure yet"],
      },
      { name: "ageGroup", label: "Age group served", type: "text", half: true, hint: "For example: ages 14\u201318" },
      {
        name: "areas",
        label: "Areas of interest",
        type: "checkboxes",
        options: [
          "Math & Academic Learning",
          "Financial & Workforce Readiness",
          "Younger Learner Resources",
          "Workshops & Events",
          "Educational Materials",
          "Other",
        ],
      },
      { name: "explore", label: "What would you like to explore?", type: "textarea", required: true },
      { name: "additional", label: "Additional information", type: "textarea", hint: "Optional" },
    ],
  },
  contact: {
    submitLabel: "Send Message",
    successMessage: "Thank you for contacting The Earning Curve. Your message has been received.",
    fields: [
      { name: "firstName", label: "First name", type: "text", required: true, autoComplete: "given-name", half: true },
      { name: "lastName", label: "Last name", type: "text", required: true, autoComplete: "family-name", half: true },
      { name: "email", label: "Email", type: "email", required: true, autoComplete: "email", half: true },
      { name: "organization", label: "Organization", type: "text", hint: "Optional", autoComplete: "organization", half: true },
      {
        name: "role",
        label: "I am a",
        type: "select",
        required: true,
        half: true,
        options: [
          "Parent",
          "Guardian",
          "Student",
          "Educator",
          "School",
          "Youth Organization",
          "Workforce Partner",
          "Other",
        ],
      },
      {
        name: "topic",
        label: "What are you contacting us about?",
        type: "select",
        required: true,
        half: true,
        options: [
          "Math & Academic Learning",
          "Financial & Workforce Readiness",
          "Younger Learner Resources",
          "Partnership Opportunities",
          "General Question",
        ],
      },
      { name: "message", label: "Message", type: "textarea", required: true },
    ],
  },
} satisfies Record<string, FormDef>

export type FormId = keyof typeof forms

export type FormValues = Record<string, string | string[]>

export type FormState = {
  status: "idle" | "invalid" | "not-connected" | "success" | "error"
  message?: string
  errors?: Record<string, string>
  values?: FormValues
  attempt: number
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export function isFormId(value: unknown): value is FormId {
  return typeof value === "string" && Object.hasOwn(forms, value)
}

export function validateForm(def: FormDef, formData: FormData) {
  const values: FormValues = {}
  const errors: Record<string, string> = {}

  for (const field of def.fields) {
    const limit = field.maxLength ?? (field.type === "textarea" ? 2000 : 200)

    if (field.type === "checkboxes") {
      const picked = formData
        .getAll(field.name)
        .filter((v): v is string => typeof v === "string" && (field.options ?? []).includes(v))
      values[field.name] = picked
      if (field.required && picked.length === 0) errors[field.name] = "Please choose at least one option."
      continue
    }

    if (field.type === "consent") {
      const checked = formData.get(field.name) === "on"
      values[field.name] = checked ? "on" : ""
      if (field.required && !checked) errors[field.name] = "Please confirm you would like to receive updates."
      continue
    }

    const raw = formData.get(field.name)
    const value = typeof raw === "string" ? raw.trim() : ""
    values[field.name] = value

    if (!value) {
      if (field.required) errors[field.name] = `${field.label} is required.`
      continue
    }
    if (value.length > limit) {
      errors[field.name] = `Please keep this under ${limit} characters.`
    } else if (field.type === "email" && !EMAIL_PATTERN.test(value)) {
      errors[field.name] = "Please enter a valid email address, like name@example.com."
    } else if (field.type === "url" && !isHttpUrl(value)) {
      errors[field.name] = "Please enter a full web address, like https://example.org."
    } else if (field.type === "select" && !(field.options ?? []).includes(value)) {
      errors[field.name] = "Please choose one of the listed options."
    }
  }

  return { values, errors }
}

function isHttpUrl(value: string) {
  try {
    const url = new URL(value)
    return url.protocol === "http:" || url.protocol === "https:"
  } catch {
    return false
  }
}
