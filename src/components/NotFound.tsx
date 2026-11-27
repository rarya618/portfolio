import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import Nav from './Nav';
import { PROJECTS } from '../data';

const caseStudies = PROJECTS.filter(p => p.process);

export default function NotFound() {
  return (
    <main id="main" tabIndex={-1}>
      <Helmet>
        <title>404 · Russal Arya</title>
      </Helmet>
      <Nav />
      <section style={{ padding: '8vmin 8vw' }}>
        <h2 style={{ fontSize: 'var(--fs-meta)', opacity: 0.8, marginBottom: '2.5rem' }}><span aria-hidden="true">## </span>404</h2>
        <p style={{ fontSize: 'var(--fs-lead)', opacity: 0.9, marginBottom: '3rem' }}>
          nothing here. maybe one of these?
        </p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '3rem' }}>
          {caseStudies.map(project => (
            <p key={project.slug} style={{ fontSize: 'var(--fs-body)' }}>
              <Link to={`/project/${project.slug}`} className="prose-link">{project.name.toLowerCase()}</Link>
            </p>
          ))}
        </div>
        <p style={{ fontSize: 'var(--fs-meta)', opacity: 0.7 }}>
          <Link to="/" className="prose-link">← back to home</Link>
        </p>
      </section>
    </main>
  );
}
