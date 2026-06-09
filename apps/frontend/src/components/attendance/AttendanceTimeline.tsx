import { Coffee, LogIn, LogOut, Undo2, type LucideIcon } from 'lucide-react';
import type { TimelineEntry } from '@albapay/shared';

const timelineStyle: Record<TimelineEntry['type'], { icon: LucideIcon; color: string }> = {
  IN: { icon: LogIn, color: 'bg-blue-500' },
  BREAK: { icon: Coffee, color: 'bg-yellow-500' },
  RESUME: { icon: Undo2, color: 'bg-green-500' },
  OUT: { icon: LogOut, color: 'bg-slate-500' },
};

export function AttendanceTimeline({ timeline }: { timeline: TimelineEntry[] }) {
  if (timeline.length === 0) return null;

  return (
    <div className="mt-5 rounded-3xl bg-white p-5 shadow-sm">
      <h2 className="mb-4 font-semibold text-slate-900">근무 타임라인</h2>

      <ol className="space-y-4">
        {timeline.map((t, i) => {
          const { icon: Icon, color } = timelineStyle[t.type];
          return (
            <li key={`${t.time}-${t.type}`} className="flex items-center gap-3">
              <span className="flex flex-col items-center">
                <span
                  className={`flex h-8 w-8 items-center justify-center rounded-full text-white ${color}`}
                >
                  <Icon className="h-4 w-4" />
                </span>
                {i < timeline.length - 1 && (
                  <span className="mt-1 h-4 w-px bg-slate-200" />
                )}
              </span>
              <span className="font-semibold tabular-nums text-slate-900">{t.time}</span>
              <span className="text-gray-500">{t.event}</span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
