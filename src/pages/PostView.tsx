import { useEffect, useState } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { getPost, deletePost } from '../services/api';
import type { Post } from '../types';
import PostEdit from '../components/PostEdit';
import './PostView.css';

/** Страница просмотра поста. */
const PostView = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [post, setPost] = useState<Post | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    if (!id) return;
    // По ТЗ: id в URL должен быть числом (проверка через regexp)
    if (!/^\d+$/.test(id)) {
      navigate('/');
      return;
    }
    loadPost(parseInt(id, 10));
  }, [id]);

  const loadPost = async (postId: number) => {
    setLoading(true);
    setError(null);
    try {
      const data = await getPost(postId);
      setPost(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Ошибка загрузки поста');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!post) return;

    try {
      await deletePost(post.id);
      navigate('/');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Ошибка при удалении поста');
    }
  };

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleEditCancel = () => {
    setIsEditing(false);
  };

  const handleEditSave = async () => {
    if (!post) return;

    try {
      const updated = await getPost(post.id);
      setPost(updated);
      setIsEditing(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Ошибка при обновлении поста');
    }
  };

  if (loading) {
    return <div className="post-view-loading">Загрузка...</div>;
  }

  if (error && !post) {
    return (
      <div className="post-view-error">
        <p>{error}</p>
        <button onClick={() => navigate('/')}>Вернуться к списку</button>
      </div>
    );
  }

  if (!post) {
    return <div className="post-view-error">Пост не найден</div>;
  }

  if (isEditing) {
    return (
      <div className="post-page">
        <div className="topbar">
          <Link className="link" to="/">
            ← Назад к списку
          </Link>
        </div>
        <PostEdit post={post} onSave={handleEditSave} onCancel={handleEditCancel} />
      </div>
    );
  }

  // Заглушки
  const authorName = 'Ilnaz Gilyazov';
  const authorRole = 'Основатель группы';

  const formatTime = (timestamp: number) => {
    const minutes = Math.floor((Date.now() - timestamp) / 60000);
    if (minutes < 1) return 'только что';
    if (minutes === 1) return '1 мин.';
    return `${minutes} мин.`;
  };

  return (
    <div className="post-page">
      <div className="topbar">
        <Link className="link" to="/">
          ← Назад к списку
        </Link>
      </div>
      <div className="post-view-card">
        <div className="post-view-meta">
          <div className="muted">
            {authorName} · {authorRole} · {formatTime(post.created)}
          </div>
        </div>
        <div className="post-view-content">{post.content}</div>
        {error && <div className="post-view-error-msg">{error}</div>}
        <div className="actions-row">
          <button className="btn" type="button" onClick={handleEdit}>
            Редактировать
          </button>
          <button className="btn danger" type="button" onClick={handleDelete}>
            Удалить
          </button>
        </div>
      </div>
    </div>
  );
};

export default PostView;
