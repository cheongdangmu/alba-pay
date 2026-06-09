import type { HomeDashboard } from '@albapay/shared';
import { apiGet } from '@/lib/api';
import { ApiErrorState } from '@/components/ApiErrorState';
import { HomeHeader } from '@/components/home/HomeHeader';
import { TodayCard } from '@/components/home/TodayCard';
import { MonthlySummary } from '@/components/home/MonthlySummary';
import { RecentPayCard } from '@/components/home/RecentPayCard';

export default async function HomePage() {
  let dash: HomeDashboard;
  try {
    dash = await apiGet<HomeDashboard>('/api/dashboard');
  } catch {
    return <ApiErrorState message="홈 데이터를 불러오지 못했습니다." />;
  }

  return (
    <>
      <HomeHeader userName={dash.userName} workplaceName={dash.workplaceName} />
      <div className="-mt-6 px-4">
        <TodayCard today={dash.today} />
        <MonthlySummary monthly={dash.monthly} />
        <RecentPayCard netPay={dash.recentNetPay} />
      </div>
    </>
  );
}
