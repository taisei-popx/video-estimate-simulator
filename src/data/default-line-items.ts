import type { CategoryType, CalculationType } from "@/types/estimate";

interface DefaultLineItemDef {
  name: string;
  calculationType: CalculationType;
  unit: string;
}

export const defaultLineItemsByCategory: Record<CategoryType, DefaultLineItemDef[]> = {
  planning: [
    { name: "企画費", calculationType: "fixed", unit: "式" },
    { name: "ディレクション費", calculationType: "unit_quantity_days", unit: "人" },
    { name: "プロデュース費", calculationType: "unit_quantity_days", unit: "人" },
    { name: "構成費", calculationType: "fixed", unit: "式" },
    { name: "台本/シナリオ制作費", calculationType: "fixed", unit: "式" },
  ],
  shooting: [
    { name: "カメラマン", calculationType: "unit_quantity_days", unit: "人" },
    { name: "照明技師", calculationType: "unit_quantity_days", unit: "人" },
    { name: "音声技師", calculationType: "unit_quantity_days", unit: "人" },
    { name: "撮影アシスタント", calculationType: "unit_quantity_days", unit: "人" },
    { name: "カメラ機材費", calculationType: "unit_quantity_days", unit: "式" },
    { name: "照明機材費", calculationType: "unit_quantity_days", unit: "式" },
    { name: "音声機材費", calculationType: "unit_quantity_days", unit: "式" },
    { name: "スタジオ使用料", calculationType: "unit_quantity_days", unit: "日" },
    { name: "ロケ地使用料", calculationType: "unit_quantity_days", unit: "日" },
    { name: "美術費（セット・小道具）", calculationType: "fixed", unit: "式" },
    { name: "衣装費", calculationType: "fixed", unit: "式" },
    { name: "メイク費", calculationType: "unit_quantity_days", unit: "人" },
    { name: "出演者費（キャスト）", calculationType: "unit_quantity", unit: "人" },
    { name: "出演者費（エキストラ）", calculationType: "unit_quantity", unit: "人" },
    { name: "ナレーター費", calculationType: "unit_quantity", unit: "人" },
  ],
  post_production: [
    { name: "オフライン編集費", calculationType: "unit_quantity_days", unit: "人" },
    { name: "オンライン編集費", calculationType: "unit_quantity_days", unit: "人" },
    { name: "カラーグレーディング費", calculationType: "fixed", unit: "式" },
    { name: "CG制作費", calculationType: "fixed", unit: "式" },
    { name: "モーショングラフィックス費", calculationType: "fixed", unit: "式" },
    { name: "MA費（音楽・効果音）", calculationType: "fixed", unit: "式" },
    { name: "ナレーション収録費", calculationType: "fixed", unit: "式" },
    { name: "テロップ/字幕制作費", calculationType: "fixed", unit: "式" },
  ],
  misc: [
    { name: "交通費", calculationType: "fixed", unit: "式" },
    { name: "宿泊費", calculationType: "unit_quantity", unit: "泊" },
    { name: "食事・ケータリング費", calculationType: "unit_quantity_days", unit: "日" },
    { name: "保険料", calculationType: "fixed", unit: "式" },
    { name: "ストック素材購入費", calculationType: "fixed", unit: "式" },
    { name: "BGM/音楽素材購入費", calculationType: "fixed", unit: "式" },
    { name: "納品用メディア費", calculationType: "unit_quantity", unit: "枚" },
  ],
};
