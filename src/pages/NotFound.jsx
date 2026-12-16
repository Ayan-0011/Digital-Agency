import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, House } from 'lucide-react';

export default function NotFound() {
  const navigate = useNavigate();

  useEffect(() => {
    const previousTitle = document.title;
    let robots = document.querySelector('meta[name="robots"]');
    const createdRobotsTag = !robots;

    if (!robots) {
      robots = document.createElement('meta');
      robots.name = 'robots';
      document.head.appendChild(robots);
    }

    const previousRobotsContent = robots.content;
    document.title = '404 — Page Not Found | Social365';
    robots.content = 'noindex, nofollow';

    return () => {
      document.title = previousTitle;
      if (createdRobotsTag) robots.remove();
      else robots.content = previousRobotsContent;
    };
  }, []);

  return (
    <section className="not-found" aria-labelledby="not-found-title">
      <div className="not-found-card">
        <div className="not-found-topline">
          <Link className="not-found-brand" to="/" aria-label="Social365 home">social<span>365</span></Link>
          <span className="not-found-status"><i /> Lost in transit</span>
        </div>

        <div className="not-found-content">
          <span className="not-found-code">404 <span>— PAGE NOT FOUND</span></span>
          <h1 id="not-found-title">Well, this is<br /><em>awkward.</em></h1>
          <p>The page you’re looking for has moved, disappeared, or never existed.</p>
          <div className="not-found-actions">
            <button type="button" className="not-found-back" onClick={() => navigate(-1)}>
              <ArrowLeft size={16} /> Go back
            </button>
            <Link className="not-found-home" to="/">
              <House size={16} /> Back to home <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>

        <div className="not-found-bottomline">
          <span>LET’S GET YOU BACK ON TRACK</span>
          <span>© SOCIAL365</span>
        </div>
        <div className="not-found-orbit" aria-hidden="true"><span>404</span></div>
      </div>
    </section>
  );
}
