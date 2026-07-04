import dynamic from "next/dynamic";
import type { ComponentType } from "react";

export const calculatorComponents: Record<string, ComponentType> = {
  "finance/loan-emi": dynamic(() => import("./finance/loan-emi")),
  "finance/compound-interest": dynamic(() => import("./finance/compound-interest")),
  "finance/savings-goal": dynamic(() => import("./finance/savings-goal")),
  "finance/discount": dynamic(() => import("./finance/discount")),

  "health/bmi": dynamic(() => import("./health/bmi")),
  "health/calorie-bmr": dynamic(() => import("./health/calorie-bmr")),
  "health/body-fat": dynamic(() => import("./health/body-fat")),
  "health/water-intake": dynamic(() => import("./health/water-intake")),

  "math/scientific": dynamic(() => import("./math/scientific")),
  "math/percentage": dynamic(() => import("./math/percentage")),
  "math/quadratic": dynamic(() => import("./math/quadratic")),
  "math/unit-converter": dynamic(() => import("./math/unit-converter")),

  "everyday/tip": dynamic(() => import("./everyday/tip")),
  "everyday/age": dynamic(() => import("./everyday/age")),
  "everyday/date-difference": dynamic(() => import("./everyday/date-difference")),
  "everyday/gpa": dynamic(() => import("./everyday/gpa")),
};
