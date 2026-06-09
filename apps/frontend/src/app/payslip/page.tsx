import { PayslipView } from './PayslipView';

// '이번 달'을 요청 시점 기준으로 계산 (빌드 시점 고정 방지)
export const dynamic = 'force-dynamic';

function currentMonth(): string {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
}

export default function PayslipPage() {
  const month = currentMonth();
  return <PayslipView initialMonth={month} currentMonth={month} />;
}
