import 'module-alias/register';

import { createApp } from 'app';
import connectDB from 'config/database';
import env from 'config/env';

const initializeServer = async () => {
  const app = createApp();

  await connectDB();

  const { port } = env;
  app.listen(port, () => {
    console.log(`Listening on port ${port}`);
  });
};

initializeServer().catch(console.log);
