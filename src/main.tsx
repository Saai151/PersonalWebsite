import React, { lazy, Suspense } from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter, Navigate, Route, Routes, useSearchParams } from 'react-router-dom'
import { blogPostPath, getPostBySlug } from './data/blogPosts'
import Home from './site/Home'
import Post from './site/Post'
import Site from './site/Site'
import './index.css'

const SpotifyPortfolio = lazy(() => import('./App'))

/** Old links looked like /?post=slug or /blog?post=slug. */
function HomeOrLegacyPost() {
  const [params] = useSearchParams()
  const slug = params.get('post')
  if (slug && getPostBySlug(slug)) return <Navigate to={blogPostPath(slug)} replace />
  return <Home />
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route element={<Site />}>
          {/* One element for every section, so moving between them only scrolls. */}
          <Route path="/:section?" element={<HomeOrLegacyPost />} />
          <Route path="/internships" element={<Navigate to="/work" replace />} />
          <Route path="/blog/:slug" element={<Post />} />
        </Route>
        <Route
          path="/spotify/*"
          element={
            <Suspense fallback={null}>
              <SpotifyPortfolio />
            </Suspense>
          }
        />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>,
)
