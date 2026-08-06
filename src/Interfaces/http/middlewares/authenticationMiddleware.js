import AuthenticationTokenManager from '../../../Applications/security/AuthenticationTokenManager.js';
import AuthenticationError from '../../../Commons/exceptions/AuthenticationError.js';

const authenticationMiddleware = (container) => {
  return async (req, res, next) => {
    try {
      const tokenManager = container.getInstance(
        AuthenticationTokenManager.name,
      );

      const authHeader = req.headers.authorization;

      if (!authHeader) {
        throw new AuthenticationError('Missing authentication');
      }

      const [bearer, token] = authHeader.split(' ');

      if (bearer !== 'Bearer' || !token) {
        throw new AuthenticationError('Invalid authentication format');
      }

      const payload = await tokenManager.decodePayload(token);

      req.user = payload.id || payload.userId;

      if (!req.user) {
        throw new AuthenticationError('Invalid token payload');
      }

      next();
    } catch (error) {
      next(error);
    }
  };
};

export default authenticationMiddleware;