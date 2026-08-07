import CommentController from './controller.js';
import createCommentRouter from './routes.js';

export default (container) => {
  const commentController = new CommentController(container);
  return createCommentRouter(commentController, container);
};
