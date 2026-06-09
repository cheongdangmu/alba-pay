import type { Contract } from '@albapay/shared';
import { apiGet } from '@/lib/api';
import { ApiErrorState } from '@/components/ApiErrorState';
import { GradientHeader } from '@/components/GradientHeader';
import { ContractInfoCard } from '@/components/contract/ContractInfoCard';
import { SignatureBox } from '@/components/contract/SignatureBox';

export default async function ContractPage() {
  let contract: Contract;
  try {
    contract = await apiGet<Contract>('/api/contract');
  } catch {
    return <ApiErrorState message="계약서를 불러오지 못했습니다." />;
  }

  return (
    <>
      <GradientHeader title="근로 계약서" />
      <main className="p-4">
        <ContractInfoCard contract={contract} />
        <SignatureBox />
      </main>
    </>
  );
}
