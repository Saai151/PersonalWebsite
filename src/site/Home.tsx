import { useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { blogPosts, blogPostPath } from '@/data/blogPosts';
import { LINKS, YEAR, posts, projects, stops } from '@/data/portfolio';
import { resetBlogDocumentMeta } from '@/lib/blogDocumentMeta';
import { LIGHTS } from './lights';
import { useSite } from './Site';
import Skyline from './Skyline';

const SECTION_BY_PATH: Record<string, string> = {
  '/work': 'work',
  '/projects': 'projects',
  '/blog': 'writing',
};

const count = (n: number) => n.toLocaleString('en-US');

export default function Home() {
  const { pathname, key } = useLocation();
  const firstScroll = useRef(true);

  useEffect(() => {
    resetBlogDocumentMeta(`${window.location.origin}${pathname}`);
  }, [pathname]);

  useEffect(() => {
    const id = SECTION_BY_PATH[pathname];
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const behavior = firstScroll.current || still ? 'instant' : 'smooth';
    firstScroll.current = false;
    if (id) document.getElementById(id)?.scrollIntoView({ behavior });
    else window.scrollTo({ top: 0, behavior });
  }, [pathname, key]);

  return (
    <main>
      <Hero />
      <Now />
      <Work />
      <Projects />
      <Writing />
      <Timeline />
    </main>
  );
}

function Hero() {
  const { light, setLight } = useSite();
  const gapRef = useRef<HTMLSpanElement>(null);
  const introRef = useRef<HTMLParagraphElement>(null);

  return (
    <section className="hero">
      <Skyline
        light={light.color}
        litCount={YEAR.pullRequestsMerged}
        gapRef={gapRef}
        introRef={introRef}
      />
      <div className="hero-title">
        <h1 aria-label="Saai Arora">
          <span aria-hidden="true">Saai</span>
          <span className="hero-gap" ref={gapRef} aria-hidden="true" />
          <span aria-hidden="true">Arora</span>
        </h1>
        <p ref={introRef}>
          Co-founder and CTO of <a href={LINKS.replicas}>Replicas</a>. From Toronto, living in San
          Francisco.
        </p>
      </div>
      <div className="shore">
        <p>
          {count(YEAR.pullRequestsMerged)} lit windows, one for every pull request I merged in{' '}
          {YEAR.year}.
        </p>
        <div className="lights" role="group" aria-label="Change the CN Tower lights">
          <span>{light.label}</span>
          {LIGHTS.map((option) => (
            <button
              key={option.id}
              type="button"
              aria-label={option.label}
              aria-pressed={option.id === light.id}
              onClick={() => setLight(option)}
              style={{ color: option.color }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function Now() {
  return (
    <section className="band now">
      <div>
        <h2>Every coding agent gets its own computer</h2>
        <p>
          That’s <a href={LINKS.replicas}>Replicas</a>. You hand over a task from Slack, Linear or
          your phone, an agent does it in its own cloud machine, and a tested pull request comes
          back. My co-founder Connor and I went through Y Combinator with it in spring 2026.
        </p>
        <p>
          I’m also a heavy user. This year I started <strong>{count(YEAR.workspaces)}</strong>{' '}
          workspaces and had as many as <strong>{YEAR.agentsAtOnce}</strong> agents working at once.
        </p>
      </div>
      <img
        src="/images/2026/office.jpg"
        alt="The Replicas office: brick walls, timber ceiling and a few desks"
        width={1200}
        height={1600}
        loading="lazy"
      />
    </section>
  );
}

function Work() {
  return (
    <section className="band work" id="work">
      <h2>Work</h2>
      <ol className="line">
        {stops.map((stop) => (
          <li key={stop.company}>
            <div className="stop-when">
              <p>{stop.period}</p>
              {stop.place && <p>{stop.place}</p>}
            </div>
            <div className="stop-what">
              <h3>{stop.href ? <a href={stop.href}>{stop.company}</a> : stop.company}</h3>
              <p className="stop-role">{stop.role}</p>
            </div>
            <div className="stop-more">
              <p>{stop.summary}</p>
              {stop.details && (
                <details>
                  <summary>What I did at {stop.company}</summary>
                  <ul>
                    {stop.details.map((detail) => (
                      <li key={detail}>{detail}</li>
                    ))}
                  </ul>
                </details>
              )}
            </div>
          </li>
        ))}
        <li className="origin">
          <div className="stop-when">
            <p>Where the line starts</p>
          </div>
          <div className="stop-what">
            <h3>University of Waterloo</h3>
            <p className="stop-role">Computer science</p>
          </div>
        </li>
      </ol>
    </section>
  );
}

function Projects() {
  return (
    <section className="band projects" id="projects">
      <h2>Projects</h2>
      <a className="feature" href="https://devillion.replicas.dev">
        <img
          src="/images/2026/devillion.png"
          alt="Devillion’s title screen: a pixel-art rocket on a launch pad in front of mountains"
          width={1200}
          height={900}
          loading="lazy"
        />
        <div>
          <h3>Devillion</h3>
          <p>
            Krillion, but for devs on Twitter. Seven prompts a day, and the rarer your answer, the
            higher your rocket flies.
          </p>
          <span className="go">Play today’s round</span>
        </div>
      </a>
      <ul className="project-list">
        {projects.map((project) => (
          <li key={project.name}>
            <h3>{project.name}</h3>
            <p>{project.description}</p>
            {project.technologies && <p className="tech">{project.technologies.join(', ')}</p>}
            {project.links && (
              <p className="project-links">
                {project.links.map((link) => (
                  <a key={link.href} href={link.href}>
                    {link.label}
                  </a>
                ))}
              </p>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}

function Writing() {
  return (
    <section className="band writing" id="writing">
      <h2>Writing</h2>
      <ul>
        {blogPosts.map((post) => (
          <li key={post.slug}>
            <Link to={blogPostPath(post.slug)}>
              <h3>{post.title}</h3>
              <p>{post.excerpt}</p>
              <time dateTime={post.dateSort}>{post.date}</time>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Timeline() {
  return (
    <section className="band timeline">
      <div className="timeline-head">
        <img src="/images/2026/saai.jpg" alt="Saai speaking into a microphone" width={400} height={400} loading="lazy" />
        <div>
          <h2>Meanwhile, on X</h2>
          <a href={LINKS.x}>@SaaiArora</a>
        </div>
      </div>
      <ul className="posts">
        {posts.map((post) => (
          <li key={post.id}>
            <a href={`${LINKS.x}/status/${post.id}`}>
              <p>{post.text}</p>
              {post.image && <img {...post.image} loading="lazy" />}
              <time>{post.date}</time>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
