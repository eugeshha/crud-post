import { Link } from 'react-router-dom';
import type { Post } from '../types';
import './PostCard.css';

interface PostCardProps {
  post: Post;
}

/** Компонент карточки поста для списка. */
const PostCard = ({ post }: PostCardProps) => {
  // Заглушки для имени и фото
  const authorName = 'Ilnaz Gilyazov';
  const authorRole = 'Основатель группы';

  // Форматирование времени
  const formatTime = (timestamp: number) => {
    const minutes = Math.floor((Date.now() - timestamp) / 60000);
    if (minutes < 1) return 'только что';
    if (minutes === 1) return '1 мин.';
    return `${minutes} мин.`;
  };

  return (
    <Link to={`/posts/${post.id}`} className="post-card-link">
      <div className="post-card">
      <div className="post-card-header">
        <div className="post-card-user">
          <div className="post-card-avatar" aria-hidden="true">
            ?
          </div>
          <div className="post-card-user-info">
            <div className="post-card-name">{authorName}</div>
            <div className="post-card-role">{authorRole}</div>
            <div className="post-card-time">{formatTime(post.created)}</div>
          </div>
        </div>
        <div className="post-card-menu">▼</div>
      </div>
      <div className="post-card-content">{post.content}</div>
      <div className="post-card-actions">
        <button className="post-card-action-btn" type="button" onClick={(e) => e.preventDefault()}>
          👍 Нравится
        </button>
        <button className="post-card-action-btn" type="button" onClick={(e) => e.preventDefault()}>
          💬 Комментировать
        </button>
      </div>
      </div>
    </Link>
  );
};

export default PostCard;
