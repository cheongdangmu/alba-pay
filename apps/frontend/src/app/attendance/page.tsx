import type { AttendanceRecord } from '@albapay/shared';
import { apiGet } from '@/lib/api';
import { ApiErrorState } from '@/components/ApiErrorState';
import { GradientHeader } from '@/components/GradientHeader';
import { AttendanceCard } from '@/components/attendance/AttendanceCard';

export default async function AttendancePage() {
  let records: AttendanceRecord[];
  try {
    records = await apiGet<AttendanceRecord[]>('/api/attendance');
  } catch {
    return <ApiErrorState message="출퇴근 기록을 불러오지 못했습니다." />;
  }

  return (
    <>
      <GradientHeader title="출퇴근 기록" />
      <main className="space-y-3 p-4">
        {records.map((record) => (
          <AttendanceCard key={record.id} record={record} />
        ))}
      </main>
    </>
  );
}
