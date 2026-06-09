import Link from 'next/link';
import { ChevronRight, Clock, Timer } from 'lucide-react';
import type { AttendanceRecord, AttendanceStatus } from '@albapay/shared';

const statusStyle: Record<AttendanceStatus, { label: string; className: string }> = {
  DONE: { label: '출근완료', className: 'bg-green-100 text-green-600' },
  WORKING: { label: '근무중', className: 'bg-blue-100 text-blue-600' },
  ABSENT: { label: '결근', className: 'bg-red-100 text-red-500' },
};

export function AttendanceCard({ record }: { record: AttendanceRecord }) {
  const s = statusStyle[record.status];
  return (
    <Link
      href={`/attendance/${record.id}`}
      className="flex items-center justify-between rounded-2xl bg-white p-4 shadow-sm transition active:scale-[0.99]"
    >
      <div>
        <div className="flex items-center gap-2">
          <span className="font-bold text-slate-900">{record.date}</span>
          <span className={`rounded-full px-3 py-1 text-xs ${s.className}`}>
            {s.label}
          </span>
        </div>

        <div className="mt-2 flex items-center gap-1.5 text-sm text-gray-500">
          <Clock className="h-4 w-4" />
          {record.timeRange}
        </div>
        <div className="mt-2 flex items-center gap-1.5 font-semibold text-slate-900">
          <Timer className="h-4 w-4 text-gray-400" />
          {record.totalLabel}
        </div>
      </div>

      <ChevronRight className="h-5 w-5 shrink-0 text-gray-300" />
    </Link>
  );
}
