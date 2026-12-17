import { ErrorRequestHandler } from 'express';

import { HttpError } from 'utils/httpError';

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export const errorHandler: ErrorRequestHandler = (err, req, res, next) => {
  if (err instanceof HttpError) {
    return res.status(err.status).json({ message: err.message });
  }

  // Malformed JSON bodies
  if ((err as { type?: string }).type === 'entity.parse.failed') {
    return res.status(400).json({ message: 'Invalid request body' });
  }

  // Never leak internal details to the client
  console.log(err);
  return res.status(500).json({ message: 'Server error' });
};
