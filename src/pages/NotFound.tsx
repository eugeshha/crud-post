import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div className="post-page">
      <div style={{ background: '#fff', padding: 20, borderRadius: 10 }}>
        <h2 style={{ marginTop: 0 }}>Страница не найдена</h2>
        <Link to="/">На главную</Link>
      </div>
    </div>
  );
};

export default NotFound;
