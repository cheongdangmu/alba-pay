import Link from 'next/link';
import {
  Banknote,
  CalendarDays,
  ChevronRight,
  Gift,
  Moon,
  type LucideIcon,
} from 'lucide-react';
import type { MonthlySummary as MonthlySummaryData } from '@albapay/shared';
import { won } from '@/lib/format';
import { cn } from '@/lib/utils';

export function MonthlySummary({ monthly }: { monthly: MonthlySummaryData }) {
  return (
    <section className="mt-5">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-lg font-bold text-slate-900">이번 달 근무 요약</h2>
        <Link
          href="/attendance"
          className="flex items-center gap-0.5 text-sm text-blue-600"
        >
          더보기
          <ChevronRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <SummaryCard
          icon={CalendarDays}
          iconBg="bg-blue-50"
          iconColor="text-blue-600"
          label="총 근무"
          value={`${monthly.totalHours}시간`}
          valueClassName="text-xl"
        />
        <SummaryCard
          icon={Banknote}
          iconBg="bg-green-50"
          iconColor="text-green-600"
          label="예상 급여"
          value={won(monthly.expectedPay)}
          valueClassName="text-xl"
        />
        <SummaryCard
          icon={Moon}
          iconBg="bg-yellow-50"
          iconColor="text-yellow-600"
          label="야간 근무"
          value={`${monthly.nightHours}시간`}
          valueClassName="text-xl"
        />
        <SummaryCard
          icon={Gift}
          iconBg="bg-purple-50"
          iconColor="text-purple-600"
          label="주휴 예상"
          value={`${monthly.weeklyHolidayCount}회`}
          valueClassName="text-xl"
        />
      </div>
    </section>
  );
}

function SummaryCard({
  icon: Icon,
  iconBg,
  iconColor,
  label,
  value,
  valueClassName = 'text-3xl',
}: {
  icon: LucideIcon;
  iconBg: string;
  iconColor: string;
  label: string;
  value: string;
  valueClassName?: string;
}) {
  return (
    <div className="rounded-3xl bg-white p-4 shadow-sm">
      <div
        className={cn('flex h-10 w-10 items-center justify-center rounded-full', iconBg)}
      >
        <Icon className={cn('h-5 w-5', iconColor)} />
      </div>
      <p className="mt-3 text-sm text-gray-500">{label}</p>
      <p className={cn('mt-1 font-bold text-slate-900', valueClassName)}>{value}</p>
    </div>
  );
}
