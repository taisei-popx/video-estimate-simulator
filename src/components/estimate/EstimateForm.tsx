"use client";

import { useState, useCallback } from "react";
import { useEstimateStore } from "@/store/useEstimateStore";
import { useEstimateCalculation } from "@/hooks/useEstimateCalculation";
import { EstimateHeader } from "./EstimateHeader";
import { EstimateSummary } from "./EstimateSummary";
import { CategorySection } from "./shared/CategorySection";
import type { Estimate, LineItem } from "@/types/estimate";

interface EstimateFormProps {
  estimateId: string;
}

export function EstimateForm({ estimateId }: EstimateFormProps) {
  const estimate = useEstimateStore((s) =>
    s.estimates.find((e) => e.id === estimateId)
  );
  const updateEstimateField = useEstimateStore((s) => s.updateEstimateField);
  const updateLineItem = useEstimateStore((s) => s.updateLineItem);
  const removeLineItem = useEstimateStore((s) => s.removeLineItem);
  const addLineItem = useEstimateStore((s) => s.addLineItem);
  const toggleCategoryExpanded = useEstimateStore(
    (s) => s.toggleCategoryExpanded
  );

  const calculation = useEstimateCalculation(estimate);
  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);

  const handleExportPdf = useCallback(async () => {
    if (!estimate || !calculation) return;
    setIsGeneratingPdf(true);
    try {
      const { generateEstimatePdf } = await import("@/lib/pdf-generate");
      await generateEstimatePdf(estimate, calculation);
    } catch (error) {
      console.error("PDF generation error:", error);
    } finally {
      setIsGeneratingPdf(false);
    }
  }, [estimate, calculation]);

  if (!estimate || !calculation) {
    return (
      <div className="flex flex-col items-center justify-center h-64 text-primary/50 gap-3">
        <span className="text-4xl">&#9825;</span>
        <span className="font-bold">見積もりが見つかりません</span>
      </div>
    );
  }

  return (
    <div className="pb-20">
      <EstimateHeader
        estimate={estimate}
        onUpdate={(updates) => updateEstimateField(estimate.id, updates)}
      />

      <div className="space-y-0">
        {estimate.categories.map((category, index) => (
          <CategorySection
            key={category.id}
            category={category}
            categoryIndex={index}
            onToggleExpanded={() =>
              toggleCategoryExpanded(estimate.id, category.id)
            }
            onUpdateLineItem={(itemId, updates) =>
              updateLineItem(estimate.id, category.id, itemId, updates)
            }
            onRemoveLineItem={(itemId) =>
              removeLineItem(estimate.id, category.id, itemId)
            }
            onAddLineItem={() => addLineItem(estimate.id, category.id)}
          />
        ))}
      </div>

      <EstimateSummary
        calculation={calculation}
        taxRate={estimate.taxRate}
        onExportPdf={handleExportPdf}
        isGeneratingPdf={isGeneratingPdf}
      />
    </div>
  );
}
