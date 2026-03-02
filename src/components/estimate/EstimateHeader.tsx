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
    <Card className="mb-6">
      <CardContent className="pt-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* 案件情報 */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-muted-foreground">
              案件情報
            </h3>
            <div className="space-y-2">
              <div>
                <Label htmlFor="projectName" className="text-xs">
                  案件名
                </Label>
                <Input
                  id="projectName"
                  value={estimate.projectName}
                  onChange={(e) => onUpdate({ projectName: e.target.value })}
                  placeholder="例: 企業VP制作"
                  className="h-9"
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <Label htmlFor="issueDate" className="text-xs">
                    発行日
                  </Label>
                  <Input
                    id="issueDate"
                    type="date"
                    value={estimate.issueDate}
                    onChange={(e) => onUpdate({ issueDate: e.target.value })}
                    className="h-9"
                  />
                </div>
                <div>
                  <Label htmlFor="validUntil" className="text-xs">
                    有効期限
                  </Label>
                  <Input
                    id="validUntil"
                    type="date"
                    value={estimate.validUntil}
                    onChange={(e) => onUpdate({ validUntil: e.target.value })}
                    className="h-9"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* クライアント情報 */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-muted-foreground">
              クライアント情報
            </h3>
            <div className="space-y-2">
              <div>
                <Label htmlFor="clientName" className="text-xs">
                  クライアント名
                </Label>
                <Input
                  id="clientName"
                  value={estimate.clientName}
                  onChange={(e) => onUpdate({ clientName: e.target.value })}
                  placeholder="例: 株式会社サンプル"
                  className="h-9"
                />
              </div>
              <div>
                <Label htmlFor="clientAddress" className="text-xs">
                  住所
                </Label>
                <Input
                  id="clientAddress"
                  value={estimate.clientAddress}
                  onChange={(e) => onUpdate({ clientAddress: e.target.value })}
                  placeholder="例: 東京都渋谷区..."
                  className="h-9"
                />
              </div>
            </div>
          </div>
        </div>

        {/* 自社情報 */}
        <div className="mt-4 pt-4 border-t space-y-3">
          <h3 className="text-sm font-semibold text-muted-foreground">
            自社情報
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
            <div>
              <Label htmlFor="companyName" className="text-xs">
                会社名
              </Label>
              <Input
                id="companyName"
                value={estimate.companyName}
                onChange={(e) => onUpdate({ companyName: e.target.value })}
                placeholder="例: 株式会社〇〇プロダクション"
                className="h-9"
              />
            </div>
            <div>
              <Label htmlFor="companyAddress" className="text-xs">
                住所
              </Label>
              <Input
                id="companyAddress"
                value={estimate.companyAddress}
                onChange={(e) => onUpdate({ companyAddress: e.target.value })}
                placeholder="例: 東京都港区..."
                className="h-9"
              />
            </div>
            <div>
              <Label htmlFor="companyTel" className="text-xs">
                電話番号
              </Label>
              <Input
                id="companyTel"
                value={estimate.companyTel}
                onChange={(e) => onUpdate({ companyTel: e.target.value })}
                placeholder="例: 03-XXXX-XXXX"
                className="h-9"
              />
            </div>
          </div>
        </div>

        {/* 備考 */}
        <div className="mt-4 pt-4 border-t">
          <Label htmlFor="notes" className="text-xs">
            備考
          </Label>
          <textarea
            id="notes"
            value={estimate.notes}
            onChange={(e) => onUpdate({ notes: e.target.value })}
            placeholder="備考・特記事項を入力..."
            rows={3}
            className="mt-1 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          />
        </div>
      </CardContent>
    </Card>
  );
}
