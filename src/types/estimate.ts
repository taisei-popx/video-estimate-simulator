// ========== 見積もり全体 ==========
export interface Estimate {
  id: string;
  projectName: string;
  clientName: string;
  clientAddress: string;
  issueDate: string; // YYYY-MM-DD
  validUntil: string; // YYYY-MM-DD
  companyName: string;
  companyAddress: string;
  companyTel: string;
  notes: string;
  taxRate: number; // 0.10 = 10%
  categories: EstimateCategory[];
  createdAt: string;
  updatedAt: string;
}

// ========== カテゴリ ==========
export type CategoryType =
  | "planning"
  | "shooting"
  | "post_production"
  | "misc";

export const CATEGORY_LABELS: Record<CategoryType, string> = {
  planning: "企画・ディレクション費",
  shooting: "撮影費",
  post_production: "ポストプロダクション費",
  misc: "その他費用",
};

export interface EstimateCategory {
  id: string;
  type: CategoryType;
  label: string;
  sortOrder: number;
  isExpanded: boolean;
  lineItems: LineItem[];
}

// ========== 明細行 ==========
export type CalculationType =
  | "unit_quantity" // 単価 x 数量
  | "unit_quantity_days" // 単価 x 数量 x 日数
  | "fixed"; // 一式（固定額）

export const CALCULATION_TYPE_LABELS: Record<CalculationType, string> = {
  unit_quantity: "単価×数量",
  unit_quantity_days: "単価×数量×日数",
  fixed: "一式",
};

export interface LineItem {
  id: string;
  name: string;
  description: string;
  calculationType: CalculationType;
  unitPrice: number;
  quantity: number;
  unit: string;
  days: number;
  amount: number; // 自動計算
  sortOrder: number;
}

// ========== テンプレート ==========
export interface EstimateTemplate {
  id: string;
  name: string;
  description: string;
  categories: EstimateCategory[];
  isPreset: boolean;
  createdAt: string;
}

// ========== 計算結果 ==========
export interface EstimateCalculation {
  categorySubtotals: Record<string, number>;
  subtotal: number;
  taxAmount: number;
  total: number;
}
