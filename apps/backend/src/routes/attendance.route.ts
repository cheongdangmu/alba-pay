import { Router } from 'express';
import type { ApiResponse, AttendanceDetail, AttendanceRecord } from '@albapay/shared';
import { attendanceDetail, attendanceList } from '../lib/mock-data';

export const attendanceRouter = Router();

/**
 * @openapi
 * /api/attendance:
 *   get:
 *     tags: [Attendance]
 *     summary: 출퇴근 기록 목록
 *     responses:
 *       200:
 *         description: 출퇴근 기록 배열
 */
attendanceRouter.get('/', (_req, res) => {
  const body: ApiResponse<AttendanceRecord[]> = {
    success: true,
    data: attendanceList(),
  };
  res.json(body);
});

/**
 * @openapi
 * /api/attendance/{id}:
 *   get:
 *     tags: [Attendance]
 *     summary: 출퇴근 상세
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string, example: '20260608' }
 *     responses:
 *       200:
 *         description: 출퇴근 상세
 *       404:
 *         description: 기록 없음
 */
attendanceRouter.get('/:id', (req, res) => {
  const detail = attendanceDetail(req.params.id);
  if (!detail) {
    const body: ApiResponse<never> = { success: false, error: '기록을 찾을 수 없습니다.' };
    return res.status(404).json(body);
  }
  const body: ApiResponse<AttendanceDetail> = { success: true, data: detail };
  res.json(body);
});
