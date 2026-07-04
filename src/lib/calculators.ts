import type { ComponentType } from "react";
import {
  Landmark,
  HeartPulse,
  Sigma,
  Sparkles,
  type LucideIcon,
} from "lucide-react";

export type DomainId = "finance" | "health" | "math" | "everyday";

export interface Domain {
  id: DomainId;
  name: string;
  tagline: string;
  description: string;
  icon: LucideIcon;
  color: string;
  color2: string;
}

export interface CalculatorMeta {
  slug: string;
  domain: DomainId;
  name: string;
  short: string;
  description: string;
  keywords: string[];
}

export const domains: Record<DomainId, Domain> = {
  finance: {
    id: "finance",
    name: "Finance",
    tagline: "Money, decoded",
    description:
      "Loans, interest, savings and discounts — see exactly where your money goes and grows.",
    icon: Landmark,
    color: "var(--domain-finance)",
    color2: "var(--domain-finance-2)",
  },
  health: {
    id: "health",
    name: "Health & Fitness",
    tagline: "Know your numbers",
    description:
      "BMI, calories, body composition and hydration — practical health math, explained simply.",
    icon: HeartPulse,
    color: "var(--domain-health)",
    color2: "var(--domain-health-2)",
  },
  math: {
    id: "math",
    name: "Math & Science",
    tagline: "Precision, instantly",
    description:
      "A full scientific calculator plus percentages, equations and unit conversions.",
    icon: Sigma,
    color: "var(--domain-math)",
    color2: "var(--domain-math-2)",
  },
  everyday: {
    id: "everyday",
    name: "Everyday",
    tagline: "Small sums, sorted",
    description:
      "The quick calculations that come up constantly — tips, ages, dates and grades.",
    icon: Sparkles,
    color: "var(--domain-everyday)",
    color2: "var(--domain-everyday-2)",
  },
};

export const domainOrder: DomainId[] = ["finance", "health", "math", "everyday"];

export const calculators: CalculatorMeta[] = [
  {
    slug: "loan-emi",
    domain: "finance",
    name: "Loan & EMI Calculator",
    short: "Monthly payments & amortization",
    description:
      "Work out your monthly installment, total interest and full repayment schedule for any loan.",
    keywords: ["loan", "emi", "mortgage", "amortization", "installment"],
  },
  {
    slug: "compound-interest",
    domain: "finance",
    name: "Compound Interest",
    short: "Grow a lump sum over time",
    description:
      "See how a one-time investment compounds over the years, with any contribution frequency.",
    keywords: ["compound", "interest", "investment", "growth"],
  },
  {
    slug: "savings-goal",
    domain: "finance",
    name: "Savings Goal (SIP)",
    short: "Regular contributions to a target",
    description:
      "Find out how much to save each month to hit a target, or what a recurring plan will grow to.",
    keywords: ["sip", "savings", "goal", "recurring", "invest"],
  },
  {
    slug: "discount",
    domain: "finance",
    name: "Discount & Sales Tax",
    short: "Final price after % off + tax",
    description:
      "Stack a discount percentage and a sales tax rate to get the real final price instantly.",
    keywords: ["discount", "sale", "tax", "price", "percent off"],
  },
  {
    slug: "bmi",
    domain: "health",
    name: "BMI Calculator",
    short: "Body Mass Index & category",
    description:
      "Calculate Body Mass Index from height and weight, with the WHO category it falls into.",
    keywords: ["bmi", "body mass index", "weight"],
  },
  {
    slug: "calorie-bmr",
    domain: "health",
    name: "BMR & Calorie Needs",
    short: "Daily calories for your goal",
    description:
      "Estimate your Basal Metabolic Rate and daily calorie needs for maintaining, cutting or bulking.",
    keywords: ["bmr", "calorie", "tdee", "metabolism", "diet"],
  },
  {
    slug: "body-fat",
    domain: "health",
    name: "Body Fat Percentage",
    short: "US Navy tape-measure method",
    description:
      "Estimate body fat percentage from a few tape measurements using the US Navy method.",
    keywords: ["body fat", "composition", "navy method"],
  },
  {
    slug: "water-intake",
    domain: "health",
    name: "Water Intake",
    short: "Daily hydration target",
    description:
      "A daily water intake target based on your weight, activity level and climate.",
    keywords: ["water", "hydration", "intake"],
  },
  {
    slug: "scientific",
    domain: "math",
    name: "Scientific Calculator",
    short: "Full keypad with memory & history",
    description:
      "Trig, logs, powers, roots and a running history — a proper scientific calculator.",
    keywords: ["scientific", "calculator", "trig", "log"],
  },
  {
    slug: "percentage",
    domain: "math",
    name: "Percentage Calculator",
    short: "Every percentage question, solved",
    description:
      "What is X% of Y, what percent is X of Y, and percentage change — all in one place.",
    keywords: ["percentage", "percent", "change"],
  },
  {
    slug: "quadratic",
    domain: "math",
    name: "Quadratic Equation Solver",
    short: "Roots, vertex & discriminant",
    description:
      "Solve ax² + bx + c = 0 with real or complex roots, plus the vertex and discriminant.",
    keywords: ["quadratic", "equation", "roots", "algebra"],
  },
  {
    slug: "unit-converter",
    domain: "math",
    name: "Unit Converter",
    short: "Length, weight, temperature & more",
    description:
      "Convert between length, weight, temperature, area and volume units instantly.",
    keywords: ["unit", "convert", "metric", "imperial", "temperature"],
  },
  {
    slug: "tip",
    domain: "everyday",
    name: "Tip Calculator",
    short: "Split the bill fairly",
    description:
      "Calculate a tip and split the total bill evenly across any number of people.",
    keywords: ["tip", "bill", "split", "restaurant"],
  },
  {
    slug: "age",
    domain: "everyday",
    name: "Age Calculator",
    short: "Exact age in years, months, days",
    description:
      "Find an exact age — or the time until a future date — down to the day.",
    keywords: ["age", "birthday", "date"],
  },
  {
    slug: "date-difference",
    domain: "everyday",
    name: "Date Difference",
    short: "Days between two dates",
    description:
      "Count the exact number of days, weeks and business days between two dates.",
    keywords: ["date", "difference", "days between", "duration"],
  },
  {
    slug: "gpa",
    domain: "everyday",
    name: "GPA Calculator",
    short: "Weighted grade point average",
    description:
      "Compute a weighted GPA across courses with different credit hours and letter grades.",
    keywords: ["gpa", "grade", "grade point average", "school"],
  },
];

export function getCalculator(domain: string, slug: string) {
  return calculators.find((c) => c.domain === domain && c.slug === slug);
}

export function calculatorsByDomain(domain: DomainId) {
  return calculators.filter((c) => c.domain === domain);
}

export type CalculatorComponent = ComponentType;
