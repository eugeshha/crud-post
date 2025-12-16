import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getPosts } from '../services/api';
import type { Post } from '../types';
import PostCard from '../components/PostCard';
import './PostList.css';

/** Страница списка постов. */
const PostList = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadPosts();
  }, []);

  const loadPosts = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getPosts();
      setPosts(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Ошибка загрузки постов');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="post-list-loading">Загрузка...</div>;
  }

  if (error) {
    return (
      <div className="post-list-error">
        <p>{error}</p>
        <button onClick={loadPosts}>Повторить</button>
      </div>
    );
  }

  return (
    <div className="post-list">
      <div className="post-list-header">
        <h1 className="post-list-title">Посты</h1>
        <Link to="/posts/new" className="post-list-create-btn">
          Создать пост
        </Link>
      </div>
      <div className="post-list-content">
        {posts.length === 0 ? (
          <div className="post-list-empty">Нет постов</div>
        ) : (
          posts.map((post) => <PostCard key={post.id} post={post} />)
        )}
      </div>
    </div>
  );
};

export default PostList;
