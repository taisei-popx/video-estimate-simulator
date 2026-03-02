"use client";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import type { Estimate } from "@/types/estimate";

interface EstimateHeaderProps {
  estimate: Estimate;
  onUpdate: (updates: Partial<Estimate>) => void;
}

export function EstimateHeader({ estimate, onUpdate }: EstimateHeaderProps) {
  return (
    <Card className="mb-6 border-2 border-primary/15 precure-shadow rounded-2xl overflow-hidden">
      <CardContent className="pt-0 pb-6 px-0">
        {/* Top gradient bar */}
        <div className="h-1.5 gradient-precure mb-5" />

        <div className="px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Project info */}
            <div className="space-y-3">
              <h3 className="text-sm font-extrabold text-primary flex items-center gap-1.5">
                <span>&#9825;</span> 案件情報
              </h3>
              <div className="space-y-2">
                <div>
                  <Label htmlFor="projectName" className="text-xs font-bold text-muted-foreground">
                    案件名
                  </Label>
                  <Input
                    id="projectName"
                    value={estimate.projectName}
                    onChange={(e) => onUpdate({ projectName: e.target.value })}
                    placeholder="例: 企業VP制作"
                    className="h-9 rounded-xl border-primary/20 focus-visible:ring-primary/30 bg-white"
                  />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <Label htmlFor="issueDate" className="text-xs font-bold text-muted-foreground">
                      発行日
                    </Label>
                    <Input
                      id="issueDate"
                      type="date"
                      value={estimate.issueDate}
                      onChange={(e) => onUpdate({ issueDate: e.target.value })}
                      className="h-9 rounded-xl border-primary/20 focus-visible:ring-primary/30 bg-white"
                    />
                  </div>
                  <div>
                    <Label htmlFor="validUntil" className="text-xs font-bold text-muted-foreground">
                      有効期限
                    </Label>
                    <Input
                      id="validUntil"
                      type="date"
                      value={estimate.validUntil}
                      onChange={(e) => onUpdate({ validUntil: e.target.value })}
                      className="h-9 rounded-xl border-primary/20 focus-visible:ring-primary/30 bg-white"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Client info */}
            <div className="space-y-3">
              <h3 className="text-sm font-extrabold text-primary flex items-center gap-1.5">
                <span>&#10023;</span> クライアント情報
              </h3>
              <div className="space-y-2">
                <div>
                  <Label htmlFor="clientName" className="text-xs font-bold text-muted-foreground">
                    クライアント名
                  </Label>
                  <Input
                    id="clientName"
                    value={estimate.clientName}
                    onChange={(e) => onUpdate({ clientName: e.target.value })}
                    placeholder="例: 株式会社サンプル"
                    className="h-9 rounded-xl border-primary/20 focus-visible:ring-primary/30 bg-white"
                  />
                </div>
                <div>
                  <Label htmlFor="clientAddress" className="text-xs font-bold text-muted-foreground">
                    住所
                  </Label>
                  <Input
                    id="clientAddress"
                    value={estimate.clientAddress}
                    onChange={(e) => onUpdate({ clientAddress: e.target.value })}
                    placeholder="例: 東京都渋谷区..."
                    className="h-9 rounded-xl border-primary/20 focus-visible:ring-primary/30 bg-white"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Company info */}
          <div className="mt-5 pt-5 border-t-2 border-primary/10 space-y-3">
            <h3 className="text-sm font-extrabold text-primary flex items-center gap-1.5">
              <span>&#10022;</span> 自社情報
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
              <div>
                <Label htmlFor="companyName" className="text-xs font-bold text-muted-foreground">
                  会社名
                </Label>
                <Input
                  id="companyName"
                  value={estimate.companyName}
                  onChange={(e) => onUpdate({ companyName: e.target.value })}
                  placeholder="例: 株式会社〇〇プロダクション"
                  className="h-9 rounded-xl border-primary/20 focus-visible:ring-primary/30 bg-white"
                />
              </div>
              <div>
                <Label htmlFor="companyAddress" className="text-xs font-bold text-muted-foreground">
                  住所
                </Label>
                <Input
                  id="companyAddress"
                  value={estimate.companyAddress}
                  onChange={(e) => onUpdate({ companyAddress: e.target.value })}
                  placeholder="例: 東京都港区..."
                  className="h-9 rounded-xl border-primary/20 focus-visible:ring-primary/30 bg-white"
                />
              </div>
              <div>
                <Label htmlFor="companyTel" className="text-xs font-bold text-muted-foreground">
                  電話番号
                </Label>
                <Input
                  id="companyTel"
                  value={estimate.companyTel}
                  onChange={(e) => onUpdate({ companyTel: e.target.value })}
                  placeholder="例: 03-XXXX-XXXX"
                  className="h-9 rounded-xl border-primary/20 focus-visible:ring-primary/30 bg-white"
                />
              </div>
            </div>
          </div>

          {/* Notes */}
          <div className="mt-5 pt-5 border-t-2 border-primary/10">
            <Label htmlFor="notes" className="text-xs font-bold text-muted-foreground">
              備考
            </Label>
            <textarea
              id="notes"
              value={estimate.notes}
              onChange={(e) => onUpdate({ notes: e.target.value })}
              placeholder="備考・特記事項を入力..."
              rows={3}
              className="mt-1 w-full rounded-xl border-2 border-primary/15 bg-white px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30 focus-visible:ring-offset-2"
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
