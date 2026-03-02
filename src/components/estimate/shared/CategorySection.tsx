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

  return (
    <Card className="mb-4">
      <Collapsible open={category.isExpanded} onOpenChange={onToggleExpanded}>
        <CardHeader className="py-3 px-4">
          <CollapsibleTrigger asChild>
            <button className="flex items-center justify-between w-full text-left">
              <CardTitle className="text-base font-semibold flex items-center gap-2">
                <span className="text-muted-foreground text-sm">
                  {categoryIndex + 1}.
                </span>
                {category.label}
                <span className="text-xs text-muted-foreground font-normal">
                  ({category.lineItems.length}項目)
                </span>
              </CardTitle>
              <div className="flex items-center gap-3">
                <span className="text-sm font-semibold tabular-nums">
                  {formatCurrency(subtotal)}
                </span>
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className={`transition-transform ${
                    category.isExpanded ? "rotate-180" : ""
                  }`}
                >
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </div>
            </button>
          </CollapsibleTrigger>
        </CardHeader>

        <CollapsibleContent>
          <CardContent className="pt-0 px-0 pb-3">
            {/* ヘッダー行 */}
            <div className="grid grid-cols-[1fr_120px_100px_60px_60px_60px_110px_40px] gap-2 items-center py-1.5 px-3 border-b border-border bg-muted/50 text-xs text-muted-foreground font-medium">
              <span>項目名</span>
              <span>計算方式</span>
              <span className="text-right">単価</span>
              <span className="text-right">数量</span>
              <span>単位</span>
              <span className="text-right">日数</span>
              <span className="text-right">金額</span>
              <span></span>
            </div>

            {/* 明細行 */}
            {category.lineItems.map((item) => (
              <LineItemRow
                key={item.id}
                item={item}
                onUpdate={(updates) => onUpdateLineItem(item.id, updates)}
                onRemove={() => onRemoveLineItem(item.id)}
              />
            ))}

            {/* 追加ボタン + 小計 */}
            <div className="flex items-center justify-between px-3 pt-2">
              <Button
                variant="outline"
                size="sm"
                onClick={onAddLineItem}
                className="text-xs h-7"
              >
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="mr-1"
                >
                  <line x1="12" y1="5" x2="12" y2="19" />
                  <line x1="5" y1="12" x2="19" y2="12" />
                </svg>
                項目を追加
              </Button>
              <div className="text-sm font-semibold tabular-nums">
                小計: {formatCurrency(subtotal)}
              </div>
            </div>
          </CardContent>
        </CollapsibleContent>
      </Collapsible>
    </Card>
  );
}
