import { Clock, Coffee, LogIn, LogOut } from 'lucide-react';
import type { AttendanceDetail } from '@albapay/shared';

export function AttendanceSummary({ detail }: { detail: AttendanceDetail }) {
  return (
    <div className="rounded-3xl bg-white p-5 shadow-sm">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <p className="flex items-center gap-1.5 text-sm text-gray-500">
            <LogIn className="h-4 w-4" />
            출근시간
          </p>
          <p className="mt-1 text-2xl font-bold text-slate-900">{detail.checkIn}</p>
        </div>
        <div>
          <p className="flex items-center gap-1.5 text-sm text-gray-500">
            <LogOut className="h-4 w-4" />
            퇴근시간
          </p>
          <p className="mt-1 text-2xl font-bold text-slate-900">{detail.checkOut}</p>
        </div>
      </div>

      <hr className="my-5 border-slate-100" />

      <div className="flex justify-between text-slate-900">
        <span className="flex items-center gap-2 text-gray-500">
          <Clock className="h-4 w-4" />
          근무시간
        </span>
        <span className="font-medium">{detail.workTime}</span>
      </div>
      <div className="mt-3 flex justify-between text-slate-900">
        <span className="flex items-center gap-2 text-gray-500">
          <Coffee className="h-4 w-4" />
          휴게시간
        </span>
        <span className="font-medium">{detail.breakTime}</span>
      </div>
    </div>
  );
}
