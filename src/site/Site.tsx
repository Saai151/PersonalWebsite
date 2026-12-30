import type { CSSProperties } from 'react';
import { Link, Outlet, useLocation, useOutletContext } from 'react-router-dom';
import { LINKS } from '@/data/portfolio';
import { useTowerLight, type Light } from './lights';
import './site.css';

interface SiteContext {
  light: Light;
  setLight: (light: Light) => void;
}

export const useSite = () => useOutletContext<SiteContext>();

export default function Site() {
  const [light, setLight] = useTowerLight();
  const { pathname } = useLocation();
  const onHero = !pathname.startsWith('/blog/');

  return (
    <div
      className="site"
      style={{ '--light': light.color, '--light-ink': light.ink } as CSSProperties}
    >
      <header className={onHero ? 'nav nav-over' : 'nav'}>
        <Link to="/" className="nav-home">
          Saai Arora
        </Link>
        <nav aria-label="Main">
          <Link to="/work">Work</Link>
          <Link to="/projects">Projects</Link>
          <Link to="/blog">Writing</Link>
        </nav>
      </header>
      <Outlet context={{ light, setLight } satisfies SiteContext} />
      <footer className="footer">
        <p>Come say hi.</p>
        <ul>
          <li><a href={LINKS.x}>X</a></li>
          <li><a href={LINKS.linkedin}>LinkedIn</a></li>
          <li><a href={LINKS.github}>GitHub</a></li>
          <li><a href={LINKS.replicas}>Replicas</a></li>
        </ul>
      </footer>
    </div>
  );
}
