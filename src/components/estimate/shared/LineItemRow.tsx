"use client";

import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { CALCULATION_TYPE_LABELS } from "@/types/estimate";
import type { LineItem, CalculationType } from "@/types/estimate";
import { formatCurrency } from "@/lib/format";
import { UNIT_OPTIONS } from "@/lib/constants";
import { calculateLineItemAmount } from "@/lib/calculation";

interface LineItemRowProps {
  item: LineItem;
  onUpdate: (updates: Partial<LineItem>) => void;
  onRemove: () => void;
}

export function LineItemRow({ item, onUpdate, onRemove }: LineItemRowProps) {
  const amount = calculateLineItemAmount(item);
  const showQuantity = item.calculationType !== "fixed";
  const showDays = item.calculationType === "unit_quantity_days";

  return (
    <div className="grid grid-cols-[1fr_120px_100px_60px_60px_60px_110px_40px] gap-2 items-center py-2 px-3 border-b border-primary/8 hover:bg-primary/5 transition-colors">
      {/* Item name */}
      <Input
        value={item.name}
        onChange={(e) => onUpdate({ name: e.target.value })}
        placeholder="項目名"
        className="h-8 text-sm rounded-lg border-primary/15 focus-visible:ring-primary/25 bg-white"
      />

      {/* Calculation type */}
      <Select
        value={item.calculationType}
        onValueChange={(v) => onUpdate({ calculationType: v as CalculationType })}
      >
        <SelectTrigger className="h-8 text-xs rounded-lg border-primary/15 focus:ring-primary/25 bg-white">
          <SelectValue />
        </SelectTrigger>
        <SelectContent className="rounded-xl border-primary/15">
          {Object.entries(CALCULATION_TYPE_LABELS).map(([value, label]) => (
            <SelectItem key={value} value={value} className="text-xs rounded-lg">
              {label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      {/* Unit price */}
      <Input
        type="number"
        value={item.unitPrice || ""}
        onChange={(e) => onUpdate({ unitPrice: Number(e.target.value) || 0 })}
        placeholder="0"
        className="h-8 text-sm text-right rounded-lg border-primary/15 focus-visible:ring-primary/25 bg-white"
      />

      {/* Quantity */}
      {showQuantity ? (
        <Input
          type="number"
          value={item.quantity || ""}
          onChange={(e) => onUpdate({ quantity: Number(e.target.value) || 0 })}
          placeholder="1"
          className="h-8 text-sm text-right rounded-lg border-primary/15 focus-visible:ring-primary/25 bg-white"
          min={0}
        />
      ) : (
        <div className="h-8 flex items-center justify-center text-xs text-primary/40 font-bold">
          -
        </div>
      )}

      {/* Unit */}
      <Select
        value={item.unit}
        onValueChange={(v) => onUpdate({ unit: v })}
      >
        <SelectTrigger className="h-8 text-xs rounded-lg border-primary/15 focus:ring-primary/25 bg-white">
          <SelectValue />
        </SelectTrigger>
        <SelectContent className="rounded-xl border-primary/15">
          {UNIT_OPTIONS.map((u) => (
            <SelectItem key={u} value={u} className="text-xs rounded-lg">
              {u}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      {/* Days */}
      {showDays ? (
        <Input
          type="number"
          value={item.days || ""}
          onChange={(e) => onUpdate({ days: Number(e.target.value) || 0 })}
          placeholder="1"
          className="h-8 text-sm text-right rounded-lg border-primary/15 focus-visible:ring-primary/25 bg-white"
          min={0}
        />
      ) : (
        <div className="h-8 flex items-center justify-center text-xs text-primary/40 font-bold">
          -
        </div>
      )}

      {/* Amount */}
      <div className="h-8 flex items-center justify-end text-sm font-extrabold tabular-nums text-primary">
        {formatCurrency(amount)}
      </div>

      {/* Delete */}
      <Button
        variant="ghost"
        size="sm"
        onClick={onRemove}
        className="h-8 w-8 p-0 rounded-full text-primary/40 hover:text-destructive hover:bg-destructive/10"
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <line x1="18" y1="6" x2="6" y2="18" />
          <line x1="6" y1="6" x2="18" y2="18" />
        </svg>
      </Button>
    </div>
  );
}
