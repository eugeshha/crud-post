import { useState } from 'react';
import { updatePost } from '../services/api';
import type { Post } from '../types';
import './PostEdit.css';

interface PostEditProps {
  post: Post;
  onSave: () => void;
  onCancel: () => void;
}

/** Компонент редактирования поста. */
const PostEdit = ({ post, onSave, onCancel }: PostEditProps) => {
  const [content, setContent] = useState(post.content);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSave = async () => {
    if (!content.trim()) {
      setError('Введите текст поста');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      await updatePost(post.id, content.trim());
      setLoading(false);
      onSave();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Ошибка при сохранении поста');
      setLoading(false);
    }
  };

  return (
    <div className="post-edit-card">
      <div className="topbar">
        <div className="muted">Редактирование</div>
        <button className="icon-btn" type="button" onClick={onCancel} aria-label="Закрыть">
          ×
        </button>
      </div>

      <textarea
        className="textarea"
        value={content}
        onChange={(e) => setContent(e.target.value)}
        disabled={loading}
      />

      {error && <div className="error">{error}</div>}

      <div className="actions-row">
        <button className="btn" type="button" onClick={handleSave} disabled={loading}>
          Сохранить
        </button>
        <button className="btn ghost" type="button" onClick={onCancel} disabled={loading}>
          Отмена
        </button>
      </div>
    </div>
  );
};

export default PostEdit;
