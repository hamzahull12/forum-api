import autoBind from 'auto-bind';
import AddThreadUseCase from '../../../../Applications/use_case/threads/AddThreadUseCase.js';

class ThreadController {
  constructor(container) {
    this._container = container;

    autoBind(this);
  }

  async postThreadController(req, res, next) {
    try {
      const addThreadUseCase = this._container.getInstance(AddThreadUseCase.name);

      const addedThread = await addThreadUseCase.execute(req.user, req.body);

      res.status(201).json({
        status: 'success',
        data: {
          addedThread,
        },
      });
    } catch (error) {
      next(error);
    }
  }
}

export default ThreadController;