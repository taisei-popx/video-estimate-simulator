import { create } from "zustand";
import { persist } from "zustand/middleware";
import { v4 as uuidv4 } from "uuid";
import type {
  Estimate,
  EstimateCategory,
  LineItem,
  CategoryType,
} from "@/types/estimate";
import { CATEGORY_LABELS } from "@/types/estimate";
import { DEFAULT_TAX_RATE } from "@/lib/constants";
import { formatDateISO } from "@/lib/format";
import { defaultLineItemsByCategory } from "@/data/default-line-items";
import { calculateLineItemAmount } from "@/lib/calculation";

function createDefaultCategories(): EstimateCategory[] {
  const types: CategoryType[] = ["planning", "shooting", "post_production", "misc"];
  return types.map((type, i) => ({
    id: uuidv4(),
    type,
    label: CATEGORY_LABELS[type],
    sortOrder: i,
    isExpanded: true,
    lineItems: defaultLineItemsByCategory[type].map((def, j) => ({
      id: uuidv4(),
      name: def.name,
      description: "",
      calculationType: def.calculationType,
      unitPrice: 0,
      quantity: def.calculationType === "fixed" ? 1 : 1,
      unit: def.unit,
      days: def.calculationType === "unit_quantity_days" ? 1 : 1,
      amount: 0,
      sortOrder: j,
    })),
  }));
}

function createNewEstimate(projectName: string): Estimate {
  const now = new Date();
  const validUntil = new Date(now);
  validUntil.setMonth(validUntil.getMonth() + 1);

  return {
    id: uuidv4(),
    projectName,
    clientName: "",
    clientAddress: "",
    issueDate: formatDateISO(now),
    validUntil: formatDateISO(validUntil),
    companyName: "",
    companyAddress: "",
    companyTel: "",
    notes: "",
    taxRate: DEFAULT_TAX_RATE,
    categories: createDefaultCategories(),
    createdAt: now.toISOString(),
    updatedAt: now.toISOString(),
  };
}

interface EstimateState {
  estimates: Estimate[];
  currentEstimateId: string | null;

  createEstimate: (projectName: string) => string;
  updateEstimateField: (id: string, updates: Partial<Estimate>) => void;
  deleteEstimate: (id: string) => void;
  duplicateEstimate: (id: string) => string;
  setCurrentEstimate: (id: string | null) => void;
  getCurrentEstimate: () => Estimate | undefined;

  addLineItem: (estimateId: string, categoryId: string) => void;
  updateLineItem: (
    estimateId: string,
    categoryId: string,
    itemId: string,
    updates: Partial<LineItem>
  ) => void;
  removeLineItem: (estimateId: string, categoryId: string, itemId: string) => void;

  toggleCategoryExpanded: (estimateId: string, categoryId: string) => void;
}

export const useEstimateStore = create<EstimateState>()(
  persist(
    (set, get) => ({
      estimates: [],
      currentEstimateId: null,

      createEstimate: (projectName: string) => {
        const estimate = createNewEstimate(projectName);
        set((state) => ({
          estimates: [...state.estimates, estimate],
          currentEstimateId: estimate.id,
        }));
        return estimate.id;
      },

      updateEstimateField: (id, updates) => {
        set((state) => ({
          estimates: state.estimates.map((e) =>
            e.id === id
              ? { ...e, ...updates, updatedAt: new Date().toISOString() }
              : e
          ),
        }));
      },

      deleteEstimate: (id) => {
        set((state) => ({
          estimates: state.estimates.filter((e) => e.id !== id),
          currentEstimateId:
            state.currentEstimateId === id ? null : state.currentEstimateId,
        }));
      },

      duplicateEstimate: (id) => {
        const state = get();
        const original = state.estimates.find((e) => e.id === id);
        if (!original) return "";

        const newId = uuidv4();
        const now = new Date().toISOString();
        const duplicate: Estimate = {
          ...JSON.parse(JSON.stringify(original)),
          id: newId,
          projectName: `${original.projectName} (コピー)`,
          createdAt: now,
          updatedAt: now,
        };

        set((state) => ({
          estimates: [...state.estimates, duplicate],
          currentEstimateId: newId,
        }));
        return newId;
      },

      setCurrentEstimate: (id) => {
        set({ currentEstimateId: id });
      },

      getCurrentEstimate: () => {
        const state = get();
        return state.estimates.find((e) => e.id === state.currentEstimateId);
      },

      addLineItem: (estimateId, categoryId) => {
        set((state) => ({
          estimates: state.estimates.map((e) => {
            if (e.id !== estimateId) return e;
            return {
              ...e,
              updatedAt: new Date().toISOString(),
              categories: e.categories.map((c) => {
                if (c.id !== categoryId) return c;
                const newItem: LineItem = {
                  id: uuidv4(),
                  name: "",
                  description: "",
                  calculationType: "unit_quantity",
                  unitPrice: 0,
                  quantity: 1,
                  unit: "式",
                  days: 1,
                  amount: 0,
                  sortOrder: c.lineItems.length,
                };
                return { ...c, lineItems: [...c.lineItems, newItem] };
              }),
            };
          }),
        }));
      },

      updateLineItem: (estimateId, categoryId, itemId, updates) => {
        set((state) => ({
          estimates: state.estimates.map((e) => {
            if (e.id !== estimateId) return e;
            return {
              ...e,
              updatedAt: new Date().toISOString(),
              categories: e.categories.map((c) => {
                if (c.id !== categoryId) return c;
                return {
                  ...c,
                  lineItems: c.lineItems.map((item) => {
                    if (item.id !== itemId) return item;
                    const updated = { ...item, ...updates };
                    updated.amount = calculateLineItemAmount(updated);
                    return updated;
                  }),
                };
              }),
            };
          }),
        }));
      },

      removeLineItem: (estimateId, categoryId, itemId) => {
        set((state) => ({
          estimates: state.estimates.map((e) => {
            if (e.id !== estimateId) return e;
            return {
              ...e,
              updatedAt: new Date().toISOString(),
              categories: e.categories.map((c) => {
                if (c.id !== categoryId) return c;
                return {
                  ...c,
                  lineItems: c.lineItems.filter((item) => item.id !== itemId),
                };
              }),
            };
          }),
        }));
      },

      toggleCategoryExpanded: (estimateId, categoryId) => {
        set((state) => ({
          estimates: state.estimates.map((e) => {
            if (e.id !== estimateId) return e;
            return {
              ...e,
              categories: e.categories.map((c) =>
                c.id === categoryId ? { ...c, isExpanded: !c.isExpanded } : c
              ),
            };
          }),
        }));
      },
    }),
    {
      name: "video-estimates",
      version: 1,
    }
  )
);
