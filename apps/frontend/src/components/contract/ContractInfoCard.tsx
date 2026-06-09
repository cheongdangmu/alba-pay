import {
  Clock,
  Store,
  User,
  UserCog,
  Wallet,
  type LucideIcon,
} from 'lucide-react';
import type { Contract } from '@albapay/shared';
import { won } from '@/lib/format';

export function ContractInfoCard({ contract }: { contract: Contract }) {
  const rows: { icon: LucideIcon; label: string; value: string }[] = [
    { icon: Store, label: '사업장', value: contract.workplaceName },
    { icon: UserCog, label: '대표자', value: contract.employerName },
    { icon: User, label: '근로자', value: contract.workerName },
    { icon: Wallet, label: '시급', value: won(contract.hourlyWage) },
    { icon: Clock, label: '근무시간', value: contract.workHours },
  ];

  return (
    <div className="rounded-3xl bg-white p-5 shadow-sm">
      <div className="space-y-4 text-slate-900">
        {rows.map(({ icon: Icon, label, value }) => (
          <div key={label} className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-gray-500">
              <Icon className="h-4 w-4" />
              {label}
            </span>
            <span className="font-medium">{value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
