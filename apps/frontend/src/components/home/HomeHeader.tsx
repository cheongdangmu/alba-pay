import { Bell, User } from 'lucide-react';

export function HomeHeader({
  userName,
  workplaceName,
}: {
  userName: string;
  workplaceName: string;
}) {
  return (
    <div className="rounded-b-[32px] bg-gradient-to-r from-blue-600 to-blue-500 px-5 pb-8 pt-14 text-white">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/20">
            <User className="h-6 w-6" />
          </div>
          <div>
            <p className="text-lg font-bold">{userName} 님</p>
            <p className="text-sm text-white/80">({workplaceName})</p>
          </div>
        </div>

        <button type="button" aria-label="알림" className="relative">
          <Bell className="h-6 w-6" />
          <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full border-2 border-blue-500 bg-red-500" />
        </button>
      </div>
    </div>
  );
}
