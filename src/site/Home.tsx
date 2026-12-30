import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { blogPosts, blogPostPath } from '@/data/blogPosts';
import { LINKS, journey, projects } from '@/data/portfolio';
import { resetBlogDocumentMeta } from '@/lib/blogDocumentMeta';

const SECTION_BY_PATH: Record<string, string> = {
  '/internships': 'journey',
  '/projects': 'projects',
  '/blog': 'writing',
};

export default function Home() {
  const { pathname, key } = useLocation();

  useEffect(() => {
    resetBlogDocumentMeta(`${window.location.origin}${pathname}`);
  }, [pathname]);

  useEffect(() => {
    const section = document.getElementById(SECTION_BY_PATH[pathname] ?? '');
    if (section) section.scrollIntoView({ behavior: 'instant' });
    else window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname, key]);

  return (
    <main>
      <section>
        <p>
          I’m co-founder and CTO of <a href={LINKS.replicas}>Replicas</a>, where every coding agent
          gets its own computer in the cloud. I’m from Toronto and live in San Francisco.
        </p>
        <p>
          I merged 2,221 pull requests in 2026, with as many as 61 agents working for me at once.
          The one I wrote by hand{' '}
          <a href={`${LINKS.x}/status/2116708601712804084`}>scored 0 out of 5</a>.
        </p>
        <p className="links">
          <a href={LINKS.x}>X</a>
          <a href={LINKS.linkedin}>LinkedIn</a>
          <a href={LINKS.github}>GitHub</a>
        </p>
      </section>

      <section id="journey">
        <h2>Journey</h2>
        <ol className="rows">
          {journey.map((stop, i) => (
            <li key={stop.company}>
              <span className="year">{stop.year !== journey[i - 1]?.year && stop.year}</span>
              <div>
                <h3>{stop.href ? <a href={stop.href}>{stop.company}</a> : stop.company}</h3>
                <p>{stop.place ? `${stop.role}, ${stop.place}` : stop.role}</p>
                {stop.summary && <p>{stop.summary}</p>}
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section id="projects">
        <h2>Projects</h2>
        <ul className="list">
          {projects.map((project) => (
            <li key={project.name}>
              <h3>
                {project.href ? <a href={project.href}>{project.name}</a> : project.name}
              </h3>
              <p>{project.description}</p>
            </li>
          ))}
        </ul>
      </section>

      <section id="writing">
        <h2>Writing</h2>
        <ul className="list">
          {blogPosts.map((post) => (
            <li key={post.slug}>
              <h3>
                <Link to={blogPostPath(post.slug)}>{post.title}</Link>
              </h3>
              <p>
                <time dateTime={post.dateSort}>{post.date}</time>
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2>Away from the desk</h2>
        <p>
          Raptors games, a lot of movies, and the mini hoop at the office, where I’ve won four
          championships in a row. I miss wearing my Timbs.
        </p>
        <figure>
          <img
            src="/images/2026/lake.jpg"
            alt="A sunny deck over a lake with hills behind it"
            width={900}
            height={640}
            loading="lazy"
          />
          <img
            src="/images/2026/arena.jpg"
            alt="Chase Center lit violet during a basketball game, seen from the stands"
            width={900}
            height={640}
            loading="lazy"
          />
          <figcaption>“Perfect spot to spawn some cloud agents,” I posted, both times.</figcaption>
        </figure>
      </section>
    </main>
  );
}
