import autoBind from 'auto-bind';
import LoginUserUseCase from '../../../../Applications/use_case/users_auth/LoginUserUseCase.js';
import RefreshTokenUseCase from '../../../../Applications/use_case/users_auth/RefreshTokenUseCase.js';
import LogoutUserUseCase from '../../../../Applications/use_case/users_auth/LogoutUserUseCase.js';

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

  async putAuthenticationController(req, res, next) {
    try {
      const refreshTokenUseCase = this._container.getInstance(RefreshTokenUseCase.name);

      const accessToken = await refreshTokenUseCase.execute(req.body);

      res.status(201).json({
        status: 'success',
        data: {
          accessToken,
        },
      });
    } catch (error) {
      next(error);
    }
  }

  async deleteAuthenticationController(req, res, next) {
    try {
      const logoutUserUseCase = this._container.getInstance(LogoutUserUseCase.name);

      await logoutUserUseCase.execute(req.body);

      res.status(200).json({
        status: 'success',
      });
    } catch (error) {
      next(error);
    }
  }
}

export default AuthenticationsController;