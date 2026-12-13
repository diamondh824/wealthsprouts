import {
  Calculator,
  Car,
  CreditCard,
  House,
  type LucideIcon,
  Percent,
  PiggyBank,
  Receipt,
  Store,
  Tag,
  Wallet,
} from "lucide-react"

export type MathTopic = {
  title: string
  short: string
  icon: LucideIcon
  points: string[]
}

export const mathTopics: MathTopic[] = [
  {
    title: "The Money in Your Math",
    short: "Everyday Money Math",
    icon: Percent,
    points: [
      "Fractions, decimals, and percentages.",
      "Comparing amounts and calculating differences.",
      "Using math to make informed decisions.",
    ],
  },
  {
    title: "Paycheck Math",
    short: "Paycheck Math",
    icon: Wallet,
    points: [
      "Hourly wages and annual salaries.",
      "Gross pay and take-home pay.",
      "Overtime and pay frequency.",
      "Payroll deductions.",
    ],
  },
  {
    title: "Savings Math",
    short: "Savings Math",
    icon: PiggyBank,
    points: [
      "Setting savings goals.",
      "Calculating how much to save.",
      "Savings timelines.",
      "Simple and compound interest.",
    ],
  },
  {
    title: "Spending Math",
    short: "Spending Math",
    icon: Tag,
    points: ["Discounts and sale prices.", "Sales tax.", "Unit pricing.", "Comparing products and purchases."],
  },
  {
    title: "Credit & Interest Math",
    short: "Credit & Interest Math",
    icon: CreditCard,
    points: ["Credit card interest.", "Minimum payments.", "Loan costs.", "Debt repayment calculations."],
  },
  {
    title: "Car Buying & Transportation Math",
    short: "Car Buying Math",
    icon: Car,
    points: [
      "Down payments.",
      "Loan amounts and payment comparisons.",
      "Total vehicle ownership costs.",
      "Auto insurance premiums and deductibles.",
    ],
  },
  {
    title: "Housing & Independent Living Math",
    short: "Housing & Rent Math",
    icon: House,
    points: ["Rent and security deposits.", "Utility costs.", "Splitting expenses.", "Apartment affordability."],
  },
  {
    title: "Taxes & Everyday Financial Math",
    short: "Taxes & W-2 Math",
    icon: Receipt,
    points: [
      "Understanding W-2 information.",
      "Federal income tax concepts.",
      "Tax withholding versus tax liability.",
      "Inflation and purchasing power.",
    ],
  },
  {
    title: "Business Math",
    short: "Business Math",
    icon: Store,
    points: ["Revenue and expenses.", "Profit calculations.", "Pricing.", "Business growth."],
  },
]

export const realWorldExamples = [
  "Budgeting for prom",
  "Reading an electricity bill",
  "Everyday banking math",
  "Saving for a major purchase",
]

export const calculatorIcon = Calculator
