import { notFound } from 'next/navigation';
import type { AttendanceDetail } from '@albapay/shared';
import { apiGet } from '@/lib/api';
import { GradientHeader } from '@/components/GradientHeader';
import { AttendanceSummary } from '@/components/attendance/AttendanceSummary';
import { AttendanceTimeline } from '@/components/attendance/AttendanceTimeline';

export default async function AttendanceDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  let detail: AttendanceDetail;
  try {
    detail = await apiGet<AttendanceDetail>(`/api/attendance/${id}`);
  } catch {
    notFound();
  }

  return (
    <>
      <GradientHeader title="출퇴근 상세" subtitle={detail.date} />
      <main className="p-4">
        <AttendanceSummary detail={detail} />
        <AttendanceTimeline timeline={detail.timeline} />
      </main>
    </>
  );
}
