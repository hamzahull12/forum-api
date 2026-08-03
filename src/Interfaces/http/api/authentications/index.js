import AuthenticationsController from './controller.js';
import createAuthenticationRouter from './routes.js';

export default (container) => {
  const authenticationsHandler = new AuthenticationsController(container);
  return createAuthenticationRouter(authenticationsHandler);
};