import compression from 'compression';
import cors from 'cors';
import express from 'express';
import helmet from 'helmet';
import passport from 'passport';

import env from 'config/env';
import { jwtStrategy } from 'lib/passport';
import { errorHandler } from 'middleware/errorHandler';
import { verifyToken } from 'middleware/verifyToken';
import attachmentRoutes from 'routes/attachments';
import commentRoutes from 'routes/comments';
import issueRoutes from 'routes/issues';
import notificationRoutes from 'routes/notifications';
import organizationRoutes from 'routes/organizations';
import projectRoutes from 'routes/projects';
import userRoutes from 'routes/users';

/** Builds the Express application (used by the server and by tests). */
export const createApp = () => {
  passport.use(jwtStrategy);

  const app = express();

  app.use(express.json({ limit: '1mb' }));
  app.use(
    cors({
      origin: env.cors.origin,
      optionsSuccessStatus: 200,
      // Lets the client read the file name of exported issues
      exposedHeaders: ['Content-Disposition'],
    })
  );
  app.use(helmet());
  app.use(compression());

  app.use('/api/users', userRoutes);
  app.use(
    '/api/org/:orgId/projects',
    verifyToken(),
    (req, res, next) => {
      req.orgId = req.params.orgId;
      next();
    },
    projectRoutes
  );
  app.use('/api/projects', verifyToken(), projectRoutes);
  app.use('/api/issues', verifyToken(), commentRoutes);
  app.use('/api/issues', verifyToken(), attachmentRoutes);
  app.use('/api/issues', verifyToken(), issueRoutes);
  app.use('/api/organizations', verifyToken(), organizationRoutes);
  app.use('/api/notifications', verifyToken(), notificationRoutes);

  app.use(errorHandler);

  return app;
};
