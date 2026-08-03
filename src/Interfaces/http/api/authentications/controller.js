import autoBind from 'auto-bind';
import LoginUserUseCase from '../../../../Applications/use_case/users_auth/LoginUserUseCase.js';

class AuthenticationsController {
  constructor(container) {
    this._container = container;

    autoBind(this);
  }

  async postAuthenticationController(req, res, next) {
    try {
      const loginUserUseCase = this._container.getInstance(
        LoginUserUseCase.name,
      );

      const { accessToken, refreshToken } = await loginUserUseCase.execute(req.body);


      res.status(201).json({
        status: 'success',
        data: {
          accessToken,
          refreshToken,
        },
      });
    } catch (error) {
      next(error);
    }
  }
}

export default AuthenticationsController;