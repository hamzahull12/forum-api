import ThreadController from './controller.js';
import createThreadRouter from './routes.js';

export default (container) => {
  const threadController = new ThreadController(container);
  return createThreadRouter(threadController, container);
};
