import type { Express } from 'express';
import swaggerUi from 'swagger-ui-express';
import swaggerJsdoc from 'swagger-jsdoc';

const spec = swaggerJsdoc({
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'albapay API',
      version: '1.0.0',
      description: 'albapay 백엔드 REST API 문서',
    },
    servers: [{ url: 'http://localhost:4000' }],
  },
  // 라우트 파일의 @openapi JSDoc 주석을 스캔한다.
  apis: ['./src/routes/*.ts'],
});

export function setupSwagger(app: Express): void {
  app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(spec));
}
