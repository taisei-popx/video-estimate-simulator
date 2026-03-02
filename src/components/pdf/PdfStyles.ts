import { StyleSheet } from "@react-pdf/renderer";

export const styles = StyleSheet.create({
  page: {
    fontFamily: "NotoSansJP",
    fontSize: 9,
    paddingTop: 40,
    paddingBottom: 40,
    paddingHorizontal: 40,
    color: "#1a1a1a",
  },

  // ヘッダー（自社情報）
  header: {
    flexDirection: "row",
    justifyContent: "flex-end",
    marginBottom: 20,
  },
  companyInfo: {
    textAlign: "right",
    fontSize: 8,
    lineHeight: 1.6,
  },
  companyName: {
    fontSize: 11,
    fontWeight: "bold",
    marginBottom: 2,
  },

  // タイトル
  titleSection: {
    alignItems: "center",
    marginBottom: 20,
    paddingBottom: 8,
    borderBottom: "2px solid #1a1a1a",
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    letterSpacing: 8,
  },

  // 見積もり情報
  infoSection: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  clientInfo: {
    flex: 1,
  },
  clientName: {
    fontSize: 13,
    fontWeight: "bold",
    marginBottom: 4,
  },
  honorific: {
    fontSize: 11,
    marginLeft: 4,
  },
  metaInfo: {
    width: 180,
    fontSize: 8,
    lineHeight: 1.8,
  },

  // 合計金額ボックス
  totalBox: {
    backgroundColor: "#f5f5f5",
    padding: "10px 16px",
    marginBottom: 20,
    borderRadius: 4,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  totalLabel: {
    fontSize: 11,
    fontWeight: "bold",
  },
  totalAmount: {
    fontSize: 16,
    fontWeight: "bold",
  },

  // カテゴリテーブル
  categoryTitle: {
    fontSize: 10,
    fontWeight: "bold",
    backgroundColor: "#333",
    color: "#fff",
    padding: "5px 8px",
    marginTop: 12,
  },
  tableHeader: {
    flexDirection: "row",
    backgroundColor: "#f0f0f0",
    borderBottom: "1px solid #ccc",
    paddingVertical: 4,
    paddingHorizontal: 8,
    fontSize: 7,
    fontWeight: "bold",
  },
  tableRow: {
    flexDirection: "row",
    borderBottom: "0.5px solid #e0e0e0",
    paddingVertical: 4,
    paddingHorizontal: 8,
    fontSize: 8,
  },
  tableRowAlt: {
    flexDirection: "row",
    borderBottom: "0.5px solid #e0e0e0",
    paddingVertical: 4,
    paddingHorizontal: 8,
    fontSize: 8,
    backgroundColor: "#fafafa",
  },

  // テーブルカラム幅
  colName: { width: "35%", paddingRight: 4 },
  colType: { width: "12%", textAlign: "center" },
  colUnitPrice: { width: "13%", textAlign: "right", paddingRight: 4 },
  colQuantity: { width: "8%", textAlign: "right", paddingRight: 4 },
  colUnit: { width: "7%", textAlign: "center" },
  colDays: { width: "8%", textAlign: "right", paddingRight: 4 },
  colAmount: { width: "17%", textAlign: "right" },

  // カテゴリ小計
  categorySubtotal: {
    flexDirection: "row",
    justifyContent: "flex-end",
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderBottom: "1px solid #999",
    fontSize: 9,
    fontWeight: "bold",
  },

  // 合計セクション
  summarySection: {
    marginTop: 20,
    alignItems: "flex-end",
  },
  summaryRow: {
    flexDirection: "row",
    justifyContent: "flex-end",
    width: 250,
    paddingVertical: 3,
    fontSize: 9,
  },
  summaryLabel: {
    width: 120,
    textAlign: "right",
    paddingRight: 12,
  },
  summaryValue: {
    width: 130,
    textAlign: "right",
    fontWeight: "bold",
  },
  summaryTotalRow: {
    flexDirection: "row",
    justifyContent: "flex-end",
    width: 250,
    paddingVertical: 6,
    fontSize: 12,
    borderTop: "2px solid #1a1a1a",
    marginTop: 4,
  },

  // フッター
  footer: {
    marginTop: 24,
    padding: 12,
    backgroundColor: "#fafafa",
    borderRadius: 4,
    fontSize: 8,
    lineHeight: 1.6,
  },
  footerTitle: {
    fontSize: 9,
    fontWeight: "bold",
    marginBottom: 4,
  },
});
