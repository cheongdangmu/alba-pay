import express, { type Express } from 'express';
import cors from 'cors';
import { setupSwagger } from './swagger';
import { healthRouter } from './routes/health.route';
import { workplaceRouter } from './routes/workplace.route';
import { payslipRouter } from './routes/payslip.route';
import { attendanceRouter } from './routes/attendance.route';
import { dashboardRouter } from './routes/dashboard.route';
import { contractRouter } from './routes/contract.route';

export function createApp(): Express {
  const app = express();

  app.use(cors());
  app.use(express.json());

  app.use('/api/health', healthRouter);
  app.use('/api/workplaces', workplaceRouter);
  app.use('/api/payslips', payslipRouter);
  app.use('/api/attendance', attendanceRouter);
  app.use('/api/dashboard', dashboardRouter);
  app.use('/api/contract', contractRouter);

  setupSwagger(app);

  return app;
}
