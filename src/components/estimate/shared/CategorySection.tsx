"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import type { EstimateCategory, LineItem } from "@/types/estimate";
import { LineItemRow } from "./LineItemRow";
import { formatCurrency } from "@/lib/format";
import { calculateCategorySubtotal } from "@/lib/calculation";

const CATEGORY_STYLES: Record<string, { headerClass: string; icon: string; accentColor: string }> = {
  planning: { headerClass: "category-header-planning", icon: "\u2661", accentColor: "text-pink-500" },
  shooting: { headerClass: "category-header-shooting", icon: "\u2726", accentColor: "text-purple-500" },
  post_production: { headerClass: "category-header-post", icon: "\u2605", accentColor: "text-cyan-500" },
  misc: { headerClass: "category-header-misc", icon: "\u2727", accentColor: "text-amber-500" },
};

interface CategorySectionProps {
  category: EstimateCategory;
  categoryIndex: number;
  onToggleExpanded: () => void;
  onUpdateLineItem: (itemId: string, updates: Partial<LineItem>) => void;
  onRemoveLineItem: (itemId: string) => void;
  onAddLineItem: () => void;
}

export function CategorySection({
  category,
  categoryIndex,
  onToggleExpanded,
  onUpdateLineItem,
  onRemoveLineItem,
  onAddLineItem,
}: CategorySectionProps) {
  const subtotal = calculateCategorySubtotal(category);
  const style = CATEGORY_STYLES[category.type] || CATEGORY_STYLES.misc;

  return (
    <Card className="mb-4 border-2 border-primary/10 precure-shadow rounded-2xl overflow-hidden">
      <Collapsible open={category.isExpanded} onOpenChange={onToggleExpanded}>
        <CardHeader className="py-0 px-0">
          <CollapsibleTrigger asChild>
            <button className="flex items-center justify-between w-full text-left">
              {/* Colored category header */}
              <div className={`w-full flex items-center justify-between px-4 py-3 ${style.headerClass} text-white`}>
                <CardTitle className="text-sm font-extrabold flex items-center gap-2 text-white">
                  <span className="text-lg">{style.icon}</span>
                  <span className="opacity-70 text-xs">
                    {categoryIndex + 1}.
                  </span>
                  {category.label}
                  <span className="text-xs font-bold opacity-70 bg-white/20 rounded-full px-2 py-0.5">
                    {category.lineItems.length}項目
                  </span>
                </CardTitle>
                <div className="flex items-center gap-3">
                  <span className="text-sm font-extrabold tabular-nums">
                    {formatCurrency(subtotal)}
                  </span>
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className={`transition-transform ${
                      category.isExpanded ? "rotate-180" : ""
                    }`}
                  >
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </div>
              </div>
            </button>
          </CollapsibleTrigger>
        </CardHeader>

        <CollapsibleContent>
          <CardContent className="pt-0 px-0 pb-3">
            {/* Table header */}
            <div className="grid grid-cols-[1fr_120px_100px_60px_60px_60px_110px_40px] gap-2 items-center py-2 px-3 border-b-2 border-primary/10 bg-gradient-to-r from-primary/5 to-transparent text-xs text-primary font-extrabold">
              <span>&#10023; 項目名</span>
              <span>計算方式</span>
              <span className="text-right">単価</span>
              <span className="text-right">数量</span>
              <span>単位</span>
              <span className="text-right">日数</span>
              <span className="text-right">金額</span>
              <span></span>
            </div>

            {/* Line items */}
            {category.lineItems.map((item) => (
              <LineItemRow
                key={item.id}
                item={item}
                onUpdate={(updates) => onUpdateLineItem(item.id, updates)}
                onRemove={() => onRemoveLineItem(item.id)}
              />
            ))}

            {/* Add button + subtotal */}
            <div className="flex items-center justify-between px-3 pt-3">
              <Button
                variant="outline"
                size="sm"
                onClick={onAddLineItem}
                className="text-xs h-8 rounded-full border-2 border-primary/20 text-primary font-bold hover:bg-primary/10 hover:text-primary hover:border-primary/30 px-4"
              >
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="mr-1"
                >
                  <line x1="12" y1="5" x2="12" y2="19" />
                  <line x1="5" y1="12" x2="19" y2="12" />
                </svg>
                &#9825; 項目を追加
              </Button>
              <div className="text-sm font-extrabold tabular-nums flex items-center gap-1.5">
                <span className={style.accentColor}>{style.icon}</span>
                <span className="text-muted-foreground">小計:</span>
                <span className="text-primary">{formatCurrency(subtotal)}</span>
              </div>
            </div>
          </CardContent>
        </CollapsibleContent>
      </Collapsible>
    </Card>
  );
}
