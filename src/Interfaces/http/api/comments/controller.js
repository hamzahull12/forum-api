import autoBind from 'auto-bind';
import AddCommentUseCase from '../../../../Applications/use_case/comments/AddCommentUseCase.js';

class CommentController {
  constructor(container) {
    this._container = container;

    autoBind(this);
  }

  async addCommentController(req, res, next) {
    try {
      const userId = req.user;
      const threadId = req.params.threadId;


      const addCommentUseCase = this._container.getInstance(
        AddCommentUseCase.name,
      );

      const addedComment = await addCommentUseCase.execute(
        userId,
        threadId,
        req.body,
      );

      res.status(201).json({
        status: 'success',
        data: {
          addedComment,
        }
      });
    } catch (error) {
      return next(error);
    }
  }
}

export default CommentController;