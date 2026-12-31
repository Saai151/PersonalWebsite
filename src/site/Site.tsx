import { Link, Outlet } from 'react-router-dom';
import { useTheme } from './theme';
import './site.css';

export default function Site() {
  const { theme, toggle } = useTheme();
  const label = theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode';

  return (
    <div className="site">
      <header className="top">
        <Link to="/">
          <img src="/images/2026/saai.jpg" alt="" width={400} height={400} />
          Saai Arora
        </Link>
        <button type="button" onClick={toggle} aria-label={label} title={label}>
          <Tower />
        </button>
      </header>
      <Outlet />
    </div>
  );
}

/** The CN Tower. site.css turns its lights on in dark mode. */
function Tower() {
  return (
    <svg viewBox="0 0 16 48" width="16" height="48" aria-hidden="true">
      <path className="tower-lit" d="M7.6 1h.8l.5 13H7.1z" />
      <path className="tower-lit" d="M6.9 21h2.2l1.9 26H5z" />
      <path d="M5.2 13.4h5.6l1.4 2.2H3.8z" />
      <path className="tower-lit" d="M2.6 16.3h10.8v1.6H2.6z" />
      <path d="M3 18.6h10l-2.2 2.2H5.2z" />
    </svg>
  );
}
