import RefreshTokenUser from '../../../Domains/users/entities/RefreshTokenUser.js';

class RefreshTokenUseCase {
  constructor({
    authenticationRepository,
    authenticationTokenManager,
  }) {
    this._authenticationRepository = authenticationRepository;
    this._authenticationTokenManager = authenticationTokenManager;
  }

  async execute(useCasePayload) {
    const { refreshToken } = new RefreshTokenUser(useCasePayload);

    // cek keaslian RefreshToken dan credentialnya
    await this._authenticationTokenManager.verifyRefreshToken(refreshToken);

    //cek keberadaan RefreshToken
    await this._authenticationRepository.checkAvailabilityToken(refreshToken);

    // decode refreshtoken
    const { username, id } = await this._authenticationTokenManager.decodePayload(refreshToken);

    // create new access token
    return this._authenticationTokenManager.createAccessToken({ username, id });
  }
}

export default RefreshTokenUseCase;