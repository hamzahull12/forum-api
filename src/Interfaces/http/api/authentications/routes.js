import express from 'express';

const createAuthenticationRouter = (controller) => {
  const router = express.Router();

  router.post('/', controller.postAuthenticationController);

  return router;
};

export default createAuthenticationRouter;
