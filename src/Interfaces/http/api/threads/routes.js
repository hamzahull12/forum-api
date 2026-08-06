import express from 'express';
import authenticationMiddleware from '../../middlewares/authenticationMiddleware.js';

const createThreadRouter = (threadController, container) => {
  const router = express.Router({ mergeParams: true });

  router.post(
    '/',
    authenticationMiddleware(container),
    threadController.postThreadController,
  );

  return router;
};

export default createThreadRouter;
