import { useEffect } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { getPostBySlug } from '@/data/blogPosts';
import { applyBlogPostMeta } from '@/lib/blogDocumentMeta';

export default function Post() {
  const { slug = '' } = useParams();
  const post = getPostBySlug(slug);

  useEffect(() => {
    if (!post) return;
    applyBlogPostMeta(post, `${window.location.origin}${window.location.pathname}`);
    const target = document.getElementById(window.location.hash.slice(1));
    if (target) target.scrollIntoView({ behavior: 'instant' });
    else window.scrollTo({ top: 0, behavior: 'instant' });
  }, [post]);

  if (!post) return <Navigate to="/blog" replace />;

  const { sections } = post;

  return (
    <main className={sections ? 'post post-with-toc' : 'post'}>
      <header>
        <h1>{post.title}</h1>
        <p>
          <time dateTime={post.dateSort}>{post.date}</time>
          {post.sourceUrl && <a href={post.sourceUrl}>First posted on X</a>}
        </p>
      </header>
      {sections && (
        <nav className="toc" aria-label="On this page">
          <ul>
            {sections.map((section) => (
              <li key={section.id} className={`toc-${section.level}`}>
                <a href={`#${section.id}`}>{section.title}</a>
              </li>
            ))}
          </ul>
        </nav>
      )}
      <article>
        {sections
          ? sections.map(({ id, title, level: Heading, paragraphs }) => (
              <section key={id}>
                <Heading id={id}>{title}</Heading>
                <Paragraphs text={paragraphs} />
              </section>
            ))
          : <Paragraphs text={post.paragraphs} />}
        <Link to="/blog" className="go">
          More writing
        </Link>
      </article>
    </main>
  );
}

function Paragraphs({ text }: { text: string[] }) {
  return (
    <>
      {text.map((paragraph, i) => (
        <p key={i}>{paragraph}</p>
      ))}
    </>
  );
}
