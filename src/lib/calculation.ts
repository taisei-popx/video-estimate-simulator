import type { LineItem, EstimateCategory, Estimate, EstimateCalculation } from "@/types/estimate";

export function calculateLineItemAmount(item: LineItem): number {
  switch (item.calculationType) {
    case "unit_quantity":
      return item.unitPrice * item.quantity;
    case "unit_quantity_days":
      return item.unitPrice * item.quantity * item.days;
    case "fixed":
      return item.unitPrice;
    default:
      return 0;
  }
}

export function calculateCategorySubtotal(category: EstimateCategory): number {
  return category.lineItems.reduce((sum, item) => {
    return sum + calculateLineItemAmount(item);
  }, 0);
}

export function calculateEstimate(estimate: Estimate): EstimateCalculation {
  const categorySubtotals: Record<string, number> = {};
  let subtotal = 0;

  for (const category of estimate.categories) {
    const catSubtotal = calculateCategorySubtotal(category);
    categorySubtotals[category.id] = catSubtotal;
    subtotal += catSubtotal;
  }

  const taxAmount = Math.floor(subtotal * estimate.taxRate);
  const total = subtotal + taxAmount;

  return { categorySubtotals, subtotal, taxAmount, total };
}
