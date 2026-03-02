import { pdf } from "@react-pdf/renderer";
import { createElement } from "react";
import { registerPdfFonts } from "./pdf-fonts";
import { EstimatePdfDocument } from "@/components/pdf/EstimatePdfDocument";
import type { Estimate, EstimateCalculation } from "@/types/estimate";

export async function generateEstimatePdf(
  estimate: Estimate,
  calculation: EstimateCalculation
): Promise<void> {
  registerPdfFonts();

  const doc = createElement(EstimatePdfDocument, { estimate, calculation });
  // @ts-expect-error - react-pdf types mismatch with React 19
  const blob = await pdf(doc).toBlob();

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `見積書_${estimate.projectName || "無題"}_${estimate.issueDate}.pdf`;
  link.click();
  URL.revokeObjectURL(url);
}
