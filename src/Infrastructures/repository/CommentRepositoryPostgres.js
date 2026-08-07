import InvariantError from '../../Commons/exceptions/InvariantError.js';
import NotFoundError from '../../Commons/exceptions/NotFoundError.js';
import CommentRepository from '../../Domains/comments/CommentRepository.js';
import AddedComment from '../../Domains/comments/entities/AddedComment.js';

class CommentRepositoryPostgres extends CommentRepository {
  constructor(pool, idGenerator) {
    super();
    this._pool = pool;
    this._idGenerator = idGenerator;
  }

  async addComment(userId, threadId, newComment) {
    const { content } = newComment;
    const id = `comment-${this._idGenerator()}`;

    const query = {
      text: `
        INSERT INTO comments (id, thread_id, owner, content) 
        VALUES ($1, $2, $3, $4) 
        RETURNING id, content, owner
      `,
      values: [id, threadId, userId, content],
    };

    try {
      const result = await this._pool.query(query);

      return new AddedComment({ ...result.rows[0] });
    } catch (error) {
      // 1. Tangani Foreign Key Constraint ke tabel users/owner
      if (error.message.includes('foreign_key_comments_owner')) {
        throw new NotFoundError('user tidak ditemukan');
      }

      // 2. Tangani Foreign Key Constraint ke tabel threads
      if (error.message.includes('foreign_key_comments_threads')) {
        throw new NotFoundError('thread tidak ditemukan');
      }

      // 3. Tangani NOT NULL constraint
      if (error.message.includes('violates not-null constraint')) {
        throw new InvariantError('content tidak boleh kosong');
      }

      // Jika error lainnya, lemparkan kembali error aslinya
      throw error;
    }
  }
}

export default CommentRepositoryPostgres;