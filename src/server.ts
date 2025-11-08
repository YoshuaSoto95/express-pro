import { createApp } from './app';
import { env } from './libs/env';
import { logger } from './libs/logger';

const app = createApp();
app.listen(env.PORT, () => {
  logger.info(`API running on http://localhost:${env.PORT}/api/health`);
});
