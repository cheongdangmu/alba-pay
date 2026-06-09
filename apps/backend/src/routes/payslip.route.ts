import { Router } from 'express';
import { z } from 'zod';
import type { ApiResponse, Payslip } from '@albapay/shared';
import { buildPayslip } from '../lib/mock-data';

export const payslipRouter = Router();

const querySchema = z.object({
  // 'YYYY-MM'
  month: z
    .string()
    .regex(/^\d{4}-\d{2}$/, "month 는 'YYYY-MM' 형식이어야 합니다.")
    .optional(),
});

function currentMonth(): string {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
}

/**
 * @openapi
 * /api/payslips:
 *   get:
 *     tags: [Payslip]
 *     summary: 월별 급여 명세서 조회
 *     parameters:
 *       - in: query
 *         name: month
 *         schema: { type: string, example: '2026-06' }
 *         description: 조회할 월 (YYYY-MM). 생략 시 이번 달
 *     responses:
 *       200:
 *         description: 급여 명세서
 *       400:
 *         description: 잘못된 month 형식
 */
payslipRouter.get('/', (req, res) => {
  const parsed = querySchema.safeParse(req.query);
  if (!parsed.success) {
    const body: ApiResponse<never> = { success: false, error: parsed.error.message };
    return res.status(400).json(body);
  }

  const month = parsed.data.month ?? currentMonth();
  const body: ApiResponse<Payslip> = { success: true, data: buildPayslip(month) };
  res.json(body);
});
