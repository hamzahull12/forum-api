import express from 'express';
import authenticationMiddleware from '../../middlewares/authenticationMiddleware.js';

const createCommentRouter = (controller, container) => {
  const router = express.Router({ mergeParams: true });

  router.post(
    '/',
    authenticationMiddleware(container),
    controller.addCommentController,
  );

  return router;
};

export default createCommentRouter;