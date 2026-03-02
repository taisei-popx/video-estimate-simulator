"use client";

import { Button } from "@/components/ui/button";
import type { EstimateCalculation } from "@/types/estimate";
import { formatCurrency } from "@/lib/format";

interface EstimateSummaryProps {
  calculation: EstimateCalculation;
  taxRate: number;
  onExportPdf: () => void;
  isGeneratingPdf: boolean;
}

export function EstimateSummary({
  calculation,
  taxRate,
  onExportPdf,
  isGeneratingPdf,
}: EstimateSummaryProps) {
  return (
    <div className="sticky bottom-0 z-10 bg-background border-t border-border shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)]">
      <div className="max-w-6xl mx-auto px-6 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-6">
            <div className="text-sm">
              <span className="text-muted-foreground">小計: </span>
              <span className="font-semibold tabular-nums">
                {formatCurrency(calculation.subtotal)}
              </span>
            </div>
            <div className="text-sm">
              <span className="text-muted-foreground">
                消費税({Math.round(taxRate * 100)}%):{" "}
              </span>
              <span className="font-semibold tabular-nums">
                {formatCurrency(calculation.taxAmount)}
              </span>
            </div>
            <div className="text-lg">
              <span className="text-muted-foreground">合計: </span>
              <span className="font-bold tabular-nums text-primary">
                {formatCurrency(calculation.total)}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Button
              onClick={onExportPdf}
              disabled={isGeneratingPdf}
              className="h-9"
            >
              {isGeneratingPdf ? (
                <>
                  <svg
                    className="animate-spin -ml-1 mr-2 h-4 w-4"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                    />
                  </svg>
                  PDF生成中...
                </>
              ) : (
                <>
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="mr-1"
                  >
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                    <polyline points="7 10 12 15 17 10" />
                    <line x1="12" y1="15" x2="12" y2="3" />
                  </svg>
                  PDF出力
                </>
              )}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
