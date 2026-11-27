import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import Nav from './Nav';

export default function NotFound() {
  return (
    <main id="main" tabIndex={-1}>
      <Helmet>
        <title>404 — Russal Arya</title>
      </Helmet>
      <Nav />
      <section style={{ padding: '8vmin 8vw' }}>
        <p style={{ fontSize: 'var(--fs-meta)', opacity: 0.8, marginBottom: '2.5rem' }}>## 404</p>
        <p style={{ fontSize: 'var(--fs-lead)', opacity: 0.9, marginBottom: '1.5rem' }}>
          nothing here.
        </p>
        <p style={{ fontSize: 'var(--fs-meta)', opacity: 0.7 }}>
          <Link to="/" className="prose-link">← back to home</Link>
        </p>
      </section>
    </main>
  );
}
