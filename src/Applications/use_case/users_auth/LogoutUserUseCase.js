import LogoutUser from '../../../Domains/users/entities/LogoutUser.js';

class LogoutUserUseCase {
  constructor({
    authenticationRepository
  }) {
    this._authenticationRepository = authenticationRepository;
  }

  async execute(useCasePayload) {
    const { refreshToken } = new LogoutUser(useCasePayload);

    await this._authenticationRepository.checkAvailabilityToken(refreshToken);
    await this._authenticationRepository.deleteToken(refreshToken);
  }
}

export default LogoutUserUseCase;