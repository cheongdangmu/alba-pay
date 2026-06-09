import { Router } from 'express';
import type { ApiResponse, HomeDashboard } from '@albapay/shared';
import { homeDashboard } from '../lib/mock-data';

export const dashboardRouter = Router();

/**
 * @openapi
 * /api/dashboard:
 *   get:
 *     tags: [Dashboard]
 *     summary: 홈 대시보드 (프로필 + 오늘 근무 + 이번 달 요약 + 최근 급여)
 *     responses:
 *       200:
 *         description: 홈 대시보드 데이터
 */
dashboardRouter.get('/', (_req, res) => {
  const body: ApiResponse<HomeDashboard> = { success: true, data: homeDashboard() };
  res.json(body);
});
