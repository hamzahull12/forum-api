import DomainErrorTranslator from '../../../Commons/exceptions/DomainErrorTranslator.js';
import NewThread from '../../../Domains/threads/entities/NewThread.js';

class AddThreadUseCase {
  constructor(threadRepository) {
    this._threadRepository = threadRepository;
  }

  async execute(userId, useCasePayload) {
    const newThread = new NewThread(useCasePayload);

    return await this._threadRepository.addThread(userId, useCasePayload);
  }
}

export default AddThreadUseCase;