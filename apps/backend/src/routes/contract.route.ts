import { Router } from 'express';
import type { ApiResponse, Contract } from '@albapay/shared';
import { CONTRACT } from '../lib/mock-data';

export const contractRouter = Router();

/**
 * @openapi
 * /api/contract:
 *   get:
 *     tags: [Contract]
 *     summary: 근로 계약서 조회
 *     responses:
 *       200:
 *         description: 근로 계약서
 */
contractRouter.get('/', (_req, res) => {
  const body: ApiResponse<Contract> = { success: true, data: CONTRACT };
  res.json(body);
});
