import { useMemo } from "react";
import { calculateEstimate } from "@/lib/calculation";
import type { Estimate, EstimateCalculation } from "@/types/estimate";

export function useEstimateCalculation(
  estimate: Estimate | undefined
): EstimateCalculation | null {
  return useMemo(() => {
    if (!estimate) return null;
    return calculateEstimate(estimate);
  }, [estimate]);
}
