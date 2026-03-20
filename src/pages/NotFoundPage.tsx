import { Link } from 'react-router-dom';

function NotFoundPage() {
  return (
    <section className="centered-state">
      <div>
        <h1>404</h1>
        <p className="muted">That page does not exist.</p>
        <Link className="primary-btn" to="/home">
          Go back home
        </Link>
      </div>
    </section>
  );
}

export default NotFoundPage;
