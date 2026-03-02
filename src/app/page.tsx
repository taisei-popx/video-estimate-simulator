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
      <div className="flex items-center justify-center min-h-screen pattern-stars">
        <div className="flex flex-col items-center gap-4">
          <div className="relative">
            <div className="w-16 h-16 rounded-full gradient-precure animate-pulse precure-shadow-glow" />
            <span className="absolute -top-1 -right-1 text-lg animate-sparkle">&#10022;</span>
            <span className="absolute -bottom-1 -left-1 text-sm animate-sparkle" style={{ animationDelay: "0.5s" }}>&#10022;</span>
          </div>
          <div className="text-primary font-bold text-lg animate-pulse">
            Loading...
          </div>
        </div>
      </div>
    );
  }

  // Estimate editor view
  if (currentEstimateId) {
    const currentEstimate = estimates.find((e) => e.id === currentEstimateId);
    if (!currentEstimate) {
      setCurrentEstimate(null);
      return null;
    }

    return (
      <div className="min-h-screen bg-background pattern-dots">
        <header className="sticky top-0 z-20 bg-white/85 backdrop-blur-lg border-b-2 border-primary/20">
          <div className="max-w-6xl mx-auto px-6 py-3 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setCurrentEstimate(null)}
                className="h-8 rounded-full hover:bg-primary/10 hover:text-primary font-bold"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="mr-1">
                  <polyline points="15 18 9 12 15 6" />
                </svg>
                &#9825; 一覧へ戻る
              </Button>
              <div className="h-5 w-px bg-primary/30" />
              <h1 className="text-sm font-extrabold truncate max-w-md text-foreground">
                &#10023; {currentEstimate.projectName || "無題の見積もり"}
              </h1>
            </div>
            <div className="flex items-center gap-2 bg-gradient-to-r from-pink-50 to-purple-50 rounded-full px-3 py-1">
              <div className="h-2 w-2 rounded-full bg-green-400 animate-pulse" />
              <span className="text-xs text-primary font-bold">&#10022; 自動保存済み</span>
            </div>
          </div>
        </header>

        <main className="max-w-6xl mx-auto px-6 py-6">
          <EstimateForm estimateId={currentEstimateId} />
        </main>
      </div>
    );
  }

  // Dashboard
  return (
    <div className="min-h-screen bg-background">
      <header className="gradient-header text-white relative overflow-hidden">
        {/* Decorative sparkles */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <span className="absolute top-4 left-[10%] text-white/30 text-2xl animate-sparkle">&#10022;</span>
          <span className="absolute top-8 left-[30%] text-white/20 text-lg animate-sparkle" style={{ animationDelay: "0.7s" }}>&#10023;</span>
          <span className="absolute bottom-6 left-[20%] text-white/25 text-xl animate-sparkle" style={{ animationDelay: "1.2s" }}>&#10022;</span>
          <span className="absolute top-6 right-[15%] text-white/30 text-2xl animate-sparkle" style={{ animationDelay: "0.3s" }}>&#10023;</span>
          <span className="absolute bottom-4 right-[25%] text-white/20 text-lg animate-sparkle" style={{ animationDelay: "0.9s" }}>&#10022;</span>
          <span className="absolute top-12 right-[40%] text-white/15 text-sm animate-sparkle" style={{ animationDelay: "1.5s" }}>&#10023;</span>
        </div>

        <div className="max-w-4xl mx-auto px-6 py-10 relative z-10">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-extrabold tracking-tight flex items-center gap-2">
                <span className="text-3xl animate-float">&#10023;</span>
                Video Estimate Simulator
                <span className="text-3xl animate-float" style={{ animationDelay: "1.5s" }}>&#10023;</span>
              </h1>
              <p className="text-white/80 text-sm mt-2 font-bold">
                &#9825; 映像制作の見積もりをリアルタイムにシミュレーション &#9825;
              </p>
            </div>
            <Button
              onClick={() => createEstimate("新規見積もり")}
              className="h-12 rounded-full bg-white text-primary hover:bg-white/90 font-extrabold px-7 precure-shadow-glow transition-all hover:scale-105 text-base"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="mr-1.5">
                <line x1="12" y1="5" x2="12" y2="19" />
                <line x1="5" y1="12" x2="19" y2="12" />
              </svg>
              &#10023; 新規見積もり
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-8">
        {estimates.length === 0 ? (
          <Card className="precure-shadow-lg border-2 border-primary/10 overflow-hidden rounded-3xl">
            <CardContent className="flex flex-col items-center justify-center py-20 pattern-stars">
              <div className="relative mb-6">
                <div className="w-24 h-24 rounded-full gradient-precure flex items-center justify-center precure-shadow-glow animate-float">
                  <span className="text-4xl">&#9825;</span>
                </div>
                <span className="absolute -top-2 -right-2 text-2xl text-primary animate-sparkle">&#10022;</span>
                <span className="absolute -bottom-1 -left-2 text-xl text-primary animate-sparkle" style={{ animationDelay: "0.7s" }}>&#10023;</span>
                <span className="absolute top-0 left-[-16px] text-lg text-primary/60 animate-sparkle" style={{ animationDelay: "1.2s" }}>&#10022;</span>
              </div>
              <p className="text-xl font-extrabold text-primary mb-2">
                まだ見積もりがありません
              </p>
              <p className="text-sm text-muted-foreground mb-8 font-medium">
                &#10023; 最初の見積もりを作成してみましょう &#10023;
              </p>
              <Button
                onClick={() => createEstimate("新規見積もり")}
                className="h-12 rounded-full px-10 font-extrabold gradient-header text-white precure-shadow-glow hover:opacity-90 transition-all hover:scale-105 text-base"
              >
                &#10023; 最初の見積もりを作成 &#10023;
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            {estimates.map((estimate, index) => {
              const calc = calculateEstimate(estimate);
              const barGradients = ["gradient-bar-pink", "gradient-bar-purple", "gradient-bar-peach", "gradient-bar-mint"];
              const cardGradients = ["gradient-card-pink", "gradient-card-lavender", "gradient-card-peach", "gradient-card-mint"];
              const barClass = barGradients[index % barGradients.length];
              const cardClass = cardGradients[index % cardGradients.length];
              const icons = ["\u2661", "\u2726", "\u2605", "\u2727"];
              const icon = icons[index % icons.length];

              return (
                <Card
                  key={estimate.id}
                  className={`cursor-pointer border-2 border-primary/10 precure-shadow hover:precure-shadow-lg transition-all hover:scale-[1.02] overflow-hidden rounded-2xl ${cardClass}`}
                  onClick={() => setCurrentEstimate(estimate.id)}
                >
                  <CardContent className="py-0 px-0">
                    <div className="flex items-center">
                      {/* Color accent bar */}
                      <div className={`w-2.5 self-stretch ${barClass} rounded-l-sm`} />

                      <div className="flex items-center justify-between flex-1 py-5 px-5">
                        <div className="flex-1 min-w-0">
                          <h3 className="font-extrabold text-base truncate flex items-center gap-1.5">
                            <span className="text-primary">{icon}</span>
                            {estimate.projectName || "無題の見積もり"}
                          </h3>
                          <div className="flex items-center gap-2 mt-2">
                            {estimate.clientName && (
                              <span className="text-xs font-bold bg-primary/15 text-primary rounded-full px-3 py-0.5">
                                {estimate.clientName}
                              </span>
                            )}
                            <span className="text-xs text-muted-foreground font-medium">
                              {formatDate(estimate.issueDate)}
                            </span>
                          </div>
                        </div>
                        <div className="flex items-center gap-4">
                          <div className="text-right">
                            <div className="text-xl font-extrabold tabular-nums text-primary">
                              {formatCurrency(calc.total)}
                            </div>
                            <div className="text-[10px] text-primary/60 font-bold uppercase tracking-wider">
                              Tax incl.
                            </div>
                          </div>
                          <div className="flex gap-1">
                            <Button
                              variant="ghost"
                              size="sm"
                              className="h-8 w-8 p-0 rounded-full hover:bg-primary/15 hover:text-primary"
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
                              className="h-8 w-8 p-0 rounded-full hover:bg-destructive/15 hover:text-destructive"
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
