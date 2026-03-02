"use client";

import { useEffect, useState } from "react";
import { useEstimateStore } from "@/store/useEstimateStore";
import { EstimateForm } from "@/components/estimate/EstimateForm";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { formatCurrency, formatDate } from "@/lib/format";
import { calculateEstimate } from "@/lib/calculation";

export default function HomePage() {
  const estimates = useEstimateStore((s) => s.estimates);
  const currentEstimateId = useEstimateStore((s) => s.currentEstimateId);
  const createEstimate = useEstimateStore((s) => s.createEstimate);
  const setCurrentEstimate = useEstimateStore((s) => s.setCurrentEstimate);
  const deleteEstimate = useEstimateStore((s) => s.deleteEstimate);
  const duplicateEstimate = useEstimateStore((s) => s.duplicateEstimate);

  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  if (!mounted) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-muted-foreground">読み込み中...</div>
      </div>
    );
  }

  // 見積もり編集中
  if (currentEstimateId) {
    const currentEstimate = estimates.find((e) => e.id === currentEstimateId);
    if (!currentEstimate) {
      setCurrentEstimate(null);
      return null;
    }

    return (
      <div className="min-h-screen bg-background">
        <header className="sticky top-0 z-20 bg-background border-b border-border">
          <div className="max-w-6xl mx-auto px-6 py-3 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setCurrentEstimate(null)}
                className="h-8"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-1">
                  <polyline points="15 18 9 12 15 6" />
                </svg>
                一覧へ
              </Button>
              <h1 className="text-sm font-semibold truncate max-w-md">
                {currentEstimate.projectName || "無題の見積もり"}
              </h1>
            </div>
            <div className="text-xs text-muted-foreground">自動保存済み</div>
          </div>
        </header>

        <main className="max-w-6xl mx-auto px-6 py-6">
          <EstimateForm estimateId={currentEstimateId} />
        </main>
      </div>
    );
  }

  // ダッシュボード
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border">
        <div className="max-w-4xl mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold">映像制作見積もりシミュレーター</h1>
              <p className="text-sm text-muted-foreground mt-1">
                見積もりをリアルタイムにシミュレーションし、PDFで出力
              </p>
            </div>
            <Button onClick={() => createEstimate("新規見積もり")} className="h-10">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-1">
                <line x1="12" y1="5" x2="12" y2="19" />
                <line x1="5" y1="12" x2="19" y2="12" />
              </svg>
              新規見積もり
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-6">
        {estimates.length === 0 ? (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-16">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-muted-foreground/50 mb-4">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
                <line x1="16" y1="13" x2="8" y2="13" />
                <line x1="16" y1="17" x2="8" y2="17" />
              </svg>
              <p className="text-muted-foreground mb-4">まだ見積もりがありません</p>
              <Button onClick={() => createEstimate("新規見積もり")}>
                最初の見積もりを作成
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-3">
            {estimates.map((estimate) => {
              const calc = calculateEstimate(estimate);
              return (
                <Card
                  key={estimate.id}
                  className="cursor-pointer hover:border-primary/50 transition-colors"
                  onClick={() => setCurrentEstimate(estimate.id)}
                >
                  <CardContent className="py-4">
                    <div className="flex items-center justify-between">
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold truncate">
                          {estimate.projectName || "無題の見積もり"}
                        </h3>
                        <div className="flex items-center gap-3 mt-1 text-sm text-muted-foreground">
                          {estimate.clientName && <span>{estimate.clientName}</span>}
                          <span>{formatDate(estimate.issueDate)}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="text-right">
                          <div className="text-lg font-bold tabular-nums">
                            {formatCurrency(calc.total)}
                          </div>
                          <div className="text-xs text-muted-foreground">税込</div>
                        </div>
                        <div className="flex gap-1">
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-8 w-8 p-0"
                            onClick={(e) => {
                              e.stopPropagation();
                              duplicateEstimate(estimate.id);
                            }}
                            title="複製"
                          >
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                              <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                              <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                            </svg>
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-8 w-8 p-0 text-destructive hover:text-destructive"
                            onClick={(e) => {
                              e.stopPropagation();
                              if (confirm("この見積もりを削除しますか？")) {
                                deleteEstimate(estimate.id);
                              }
                            }}
                            title="削除"
                          >
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                              <polyline points="3 6 5 6 21 6" />
                              <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                            </svg>
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}
