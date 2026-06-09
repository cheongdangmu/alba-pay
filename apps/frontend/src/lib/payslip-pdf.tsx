import {
  Document,
  Font,
  Page,
  StyleSheet,
  Text,
  View,
  pdf,
} from '@react-pdf/renderer';
import type { Payslip } from '@albapay/shared';

// 한글 출력을 위한 TTF 폰트 등록 (public/fonts 에 위치)
Font.register({
  family: 'NanumGothic',
  fonts: [
    { src: '/fonts/NanumGothic-Regular.ttf' },
    { src: '/fonts/NanumGothic-Bold.ttf', fontWeight: 'bold' },
  ],
});

const won = (n: number) => `${n.toLocaleString('ko-KR')}원`;

const styles = StyleSheet.create({
  page: {
    fontFamily: 'NanumGothic',
    fontSize: 11,
    color: '#0f172a',
    paddingVertical: 48,
    paddingHorizontal: 40,
  },
  title: { fontSize: 20, fontWeight: 'bold' },
  period: { marginTop: 6, fontSize: 11, color: '#64748b' },
  netBox: {
    marginTop: 28,
    padding: 20,
    borderRadius: 12,
    backgroundColor: '#eff6ff',
  },
  netLabel: { fontSize: 11, color: '#64748b' },
  netValue: { marginTop: 6, fontSize: 26, fontWeight: 'bold', color: '#2563eb' },
  section: { marginTop: 28 },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 9,
  },
  label: { color: '#334155' },
  value: { fontWeight: 'bold' },
  negative: { color: '#ef4444' },
  divider: { marginVertical: 8, borderBottomWidth: 1, borderBottomColor: '#e2e8f0' },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 10,
  },
  totalLabel: { fontSize: 13, fontWeight: 'bold' },
  totalValue: { fontSize: 14, fontWeight: 'bold', color: '#2563eb' },
  footer: { marginTop: 40, fontSize: 9, color: '#94a3b8', textAlign: 'center' },
});

function PayslipDocument({ data }: { data: Payslip }) {
  return (
    <Document title={`급여명세서_${data.label}`}>
      <Page size="A4" style={styles.page}>
        <Text style={styles.title}>급여 명세서</Text>
        <Text style={styles.period}>{data.label}</Text>

        <View style={styles.netBox}>
          <Text style={styles.netLabel}>실지급액</Text>
          <Text style={styles.netValue}>{won(data.netPay)}</Text>
        </View>

        <View style={styles.section}>
          {data.items.map((item) => {
            const neg = item.amount < 0;
            return (
              <View key={item.label} style={styles.row}>
                <Text style={[styles.label, ...(neg ? [styles.negative] : [])]}>
                  {item.label}
                </Text>
                <Text style={[styles.value, ...(neg ? [styles.negative] : [])]}>
                  {won(item.amount)}
                </Text>
              </View>
            );
          })}

          <View style={styles.divider} />

          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>실지급액</Text>
            <Text style={styles.totalValue}>{won(data.netPay)}</Text>
          </View>
        </View>

        <Text style={styles.footer}>본 명세서는 albapay 에서 발급되었습니다.</Text>
      </Page>
    </Document>
  );
}

/** 명세서 PDF 를 생성해 브라우저 다운로드를 트리거한다. */
export async function downloadPayslipPdf(data: Payslip) {
  const blob = await pdf(<PayslipDocument data={data} />).toBlob();
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `급여명세서_${data.label}.pdf`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}
