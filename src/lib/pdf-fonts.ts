import { Font } from "@react-pdf/renderer";

let registered = false;

export function registerPdfFonts() {
  if (registered) return;

  Font.register({
    family: "NotoSansJP",
    src: "/fonts/NotoSansJP-Regular.ttf",
  });

  // ハイフネーション無効化（日本語対応）
  Font.registerHyphenationCallback((word) => [word]);

  registered = true;
}
