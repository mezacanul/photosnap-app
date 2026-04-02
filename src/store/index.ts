import { create } from "zustand";
import type { PricingPeriod } from "@/types";

type PeriodState = {
  period: PricingPeriod;
  setPeriod: (period: PricingPeriod) => void;
};

export const usePricingPeriod = create<PeriodState>(
  (set) => ({
    period: "Monthly",
    setPeriod: (period: PricingPeriod) => set({ period }),
  })
);
