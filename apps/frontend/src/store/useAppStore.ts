import { create } from 'zustand';

interface AppState {
  /** API 베이스 경로 */
  apiBase: string;
  /** Zustand 데모용 카운터 */
  count: number;
  increment: () => void;
}

export const useAppStore = create<AppState>((set) => ({
  apiBase: process.env.NEXT_PUBLIC_API_BASE ?? '/api',
  count: 0,
  increment: () => set((s) => ({ count: s.count + 1 })),
}));
