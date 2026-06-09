import { LogIn, LogOut, QrCode } from 'lucide-react';
import type { TodayAttendance } from '@albapay/shared';

export function TodayCard({ today }: { today: TodayAttendance }) {
  return (
    <section className="rounded-[28px] bg-white p-5 shadow-sm">
      <h2 className="text-xl font-bold text-slate-900">오늘의 출퇴근 기록</h2>

      <div className="mt-6 text-center">
        <p className="text-sm text-gray-500">현재 출근 기록</p>
        <h1 className="mt-2 text-5xl font-bold tabular-nums text-slate-900">
          {today.checkInTime ?? '--:--:--'}
        </h1>

        {today.working && (
          <div className="mt-3 inline-flex items-center gap-2 font-medium text-green-600">
            <span className="h-2 w-2 rounded-full bg-green-500" />
            근무 중 ({today.workedLabel})
          </div>
        )}
      </div>

      <div className="mt-6 space-y-3">
        <button
          type="button"
          className="flex h-14 w-full items-center justify-center gap-2 rounded-2xl bg-[#22C55E] text-lg font-semibold text-white transition active:scale-[0.99]"
        >
          <LogIn className="h-5 w-5" />
          출근하기
        </button>
        <button
          type="button"
          className="flex h-14 w-full items-center justify-center gap-2 rounded-2xl bg-[#EF4444] text-lg font-semibold text-white transition active:scale-[0.99]"
        >
          <LogOut className="h-5 w-5" />
          퇴근하기
        </button>
        <button
          type="button"
          className="flex h-14 w-full items-center justify-center gap-2 rounded-2xl bg-gray-100 font-semibold text-gray-700 transition active:scale-[0.99]"
        >
          <QrCode className="h-5 w-5" />
          QR 코드 인증
        </button>
      </div>
    </section>
  );
}
