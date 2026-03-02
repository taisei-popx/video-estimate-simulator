import {
  Document,
  Page,
  View,
  Text,
} from "@react-pdf/renderer";
import type { Estimate, EstimateCalculation } from "@/types/estimate";
import { CALCULATION_TYPE_LABELS } from "@/types/estimate";
import { styles } from "./PdfStyles";
import { calculateLineItemAmount } from "@/lib/calculation";

function formatYen(amount: number): string {
  return `¥${amount.toLocaleString("ja-JP")}`;
}

function formatPdfDate(dateStr: string): string {
  const d = new Date(dateStr);
  return `${d.getFullYear()}年${d.getMonth() + 1}月${d.getDate()}日`;
}

interface Props {
  estimate: Estimate;
  calculation: EstimateCalculation;
}

export function EstimatePdfDocument({ estimate, calculation }: Props) {
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        {/* 自社情報（右上） */}
        <View style={styles.header}>
          <View style={styles.companyInfo}>
            <Text style={styles.companyName}>
              {estimate.companyName || "会社名未設定"}
            </Text>
            {estimate.companyAddress && (
              <Text>{estimate.companyAddress}</Text>
            )}
            {estimate.companyTel && <Text>TEL: {estimate.companyTel}</Text>}
          </View>
        </View>

        {/* タイトル */}
        <View style={styles.titleSection}>
          <Text style={styles.title}>御 見 積 書</Text>
        </View>

        {/* クライアント情報 + メタ情報 */}
        <View style={styles.infoSection}>
          <View style={styles.clientInfo}>
            <Text style={styles.clientName}>
              {estimate.clientName || "クライアント名未設定"}
              <Text style={styles.honorific}> 御中</Text>
            </Text>
            {estimate.clientAddress && (
              <Text style={{ fontSize: 8, marginTop: 2 }}>
                {estimate.clientAddress}
              </Text>
            )}
          </View>
          <View style={styles.metaInfo}>
            <Text>発行日: {formatPdfDate(estimate.issueDate)}</Text>
            <Text>有効期限: {formatPdfDate(estimate.validUntil)}</Text>
            <Text>見積番号: EST-{estimate.id.slice(0, 8).toUpperCase()}</Text>
          </View>
        </View>

        {/* 合計金額 */}
        <View style={styles.totalBox}>
          <Text style={styles.totalLabel}>お見積金額（税込）</Text>
          <Text style={styles.totalAmount}>
            {formatYen(calculation.total)}-
          </Text>
        </View>

        {/* カテゴリ別テーブル */}
        {estimate.categories.map((category, catIndex) => {
          const catSubtotal = calculation.categorySubtotals[category.id] || 0;
          if (category.lineItems.length === 0) return null;

          return (
            <View key={category.id} wrap={false}>
              {/* カテゴリ名 */}
              <View style={styles.categoryTitle}>
                <Text>
                  {catIndex + 1}. {category.label}
                </Text>
              </View>

              {/* テーブルヘッダー */}
              <View style={styles.tableHeader}>
                <Text style={styles.colName}>項目名</Text>
                <Text style={styles.colType}>計算方式</Text>
                <Text style={styles.colUnitPrice}>単価</Text>
                <Text style={styles.colQuantity}>数量</Text>
                <Text style={styles.colUnit}>単位</Text>
                <Text style={styles.colDays}>日数</Text>
                <Text style={styles.colAmount}>金額</Text>
              </View>

              {/* 明細行 */}
              {category.lineItems.map((item, rowIndex) => {
                const amount = calculateLineItemAmount(item);
                return (
                  <View
                    key={item.id}
                    style={
                      rowIndex % 2 === 0 ? styles.tableRow : styles.tableRowAlt
                    }
                  >
                    <Text style={styles.colName}>{item.name}</Text>
                    <Text style={styles.colType}>
                      {CALCULATION_TYPE_LABELS[item.calculationType]}
                    </Text>
                    <Text style={styles.colUnitPrice}>
                      {formatYen(item.unitPrice)}
                    </Text>
                    <Text style={styles.colQuantity}>
                      {item.calculationType !== "fixed"
                        ? item.quantity
                        : "-"}
                    </Text>
                    <Text style={styles.colUnit}>{item.unit}</Text>
                    <Text style={styles.colDays}>
                      {item.calculationType === "unit_quantity_days"
                        ? item.days
                        : "-"}
                    </Text>
                    <Text style={styles.colAmount}>{formatYen(amount)}</Text>
                  </View>
                );
              })}

              {/* カテゴリ小計 */}
              <View style={styles.categorySubtotal}>
                <Text>小計: {formatYen(catSubtotal)}</Text>
              </View>
            </View>
          );
        })}

        {/* 合計セクション */}
        <View style={styles.summarySection}>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>小計</Text>
            <Text style={styles.summaryValue}>
              {formatYen(calculation.subtotal)}
            </Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>
              消費税（{Math.round(estimate.taxRate * 100)}%）
            </Text>
            <Text style={styles.summaryValue}>
              {formatYen(calculation.taxAmount)}
            </Text>
          </View>
          <View style={styles.summaryTotalRow}>
            <Text style={styles.summaryLabel}>合計（税込）</Text>
            <Text style={styles.summaryValue}>
              {formatYen(calculation.total)}
            </Text>
          </View>
        </View>

        {/* 備考 */}
        {estimate.notes && (
          <View style={styles.footer}>
            <Text style={styles.footerTitle}>備考</Text>
            <Text>{estimate.notes}</Text>
          </View>
        )}
      </Page>
    </Document>
  );
}
