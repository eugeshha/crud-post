import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { createPost } from '../services/api';
import './PostNew.css';

/** Страница создания нового поста. */
const PostNew = () => {
  const navigate = useNavigate();
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Заглушки
  const authorName = 'Ilnaz Gilyazov';

  const handlePublish = async () => {
    if (!content.trim()) {
      setError('Введите текст поста');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      await createPost(content.trim());
      navigate('/');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Ошибка при создании поста');
      setLoading(false);
    }
  };

  const handleCancel = () => {
    // По ТЗ: крестик возвращает на главную без сохранения
    navigate('/');
  };

  return (
    <div className="post-page">
      <div className="post-new-card">
        <div className="topbar">
          <Link className="link" to="/">
            ← Назад к списку
          </Link>
          <button className="btn ghost" type="button" onClick={handleCancel} aria-label="Закрыть">
            ✕
          </button>
        </div>

        <div className="post-new-meta muted">{authorName}</div>

        <textarea
          className="textarea"
          placeholder="Введите текст поста..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
          disabled={loading}
        />

        {error && <div className="error">{error}</div>}

        <div className="actions-row">
          <button className="btn" type="button" onClick={handlePublish} disabled={loading}>
            Опубликовать
          </button>
          <button className="btn ghost" type="button" onClick={handleCancel} disabled={loading}>
            Отмена
          </button>
        </div>
      </div>
    </div>
  );
};

export default PostNew;
