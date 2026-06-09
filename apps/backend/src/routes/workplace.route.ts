import { Router } from 'express';
import { z } from 'zod';
import type { ApiResponse, Workplace } from '@albapay/shared';
import { prisma } from '../lib/prisma';

export const workplaceRouter = Router();

const createWorkplaceSchema = z.object({
  name: z.string().min(1),
  hourlyWage: z.number().int().positive(),
  ownerId: z.string().uuid(),
});

/**
 * @openapi
 * /api/workplaces:
 *   get:
 *     tags: [Workplace]
 *     summary: 근무지 목록 조회
 *     responses:
 *       200:
 *         description: 근무지 배열
 */
workplaceRouter.get('/', async (_req, res) => {
  const workplaces = await prisma.workplace.findMany({
    orderBy: { createdAt: 'desc' },
  });
  const body: ApiResponse<Workplace[]> = {
    success: true,
    data: workplaces.map((w) => ({
      id: w.id,
      name: w.name,
      hourlyWage: w.hourlyWage,
      ownerId: w.ownerId,
      createdAt: w.createdAt.toISOString(),
    })),
  };
  res.json(body);
});

/**
 * @openapi
 * /api/workplaces:
 *   post:
 *     tags: [Workplace]
 *     summary: 근무지 등록
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [name, hourlyWage, ownerId]
 *             properties:
 *               name: { type: string }
 *               hourlyWage: { type: integer }
 *               ownerId: { type: string, format: uuid }
 *     responses:
 *       201:
 *         description: 생성된 근무지
 *       400:
 *         description: 잘못된 요청
 */
workplaceRouter.post('/', async (req, res) => {
  const parsed = createWorkplaceSchema.safeParse(req.body);
  if (!parsed.success) {
    const body: ApiResponse<never> = { success: false, error: parsed.error.message };
    return res.status(400).json(body);
  }

  const created = await prisma.workplace.create({ data: parsed.data });
  const body: ApiResponse<Workplace> = {
    success: true,
    data: {
      id: created.id,
      name: created.name,
      hourlyWage: created.hourlyWage,
      ownerId: created.ownerId,
      createdAt: created.createdAt.toISOString(),
    },
  };
  res.status(201).json(body);
});
