import { routes } from '@/routes'
import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router'
import './index.css'

const router = createBrowserRouter(routes)

const app = (
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
)

// Every published route ships prerendered HTML (scripts/prerender.mjs); hydrate it.
// `vite dev` serves an empty #root, so render from scratch there.
const container = document.getElementById('root')!
if (container.firstElementChild) hydrateRoot(container, app)
else createRoot(container).render(app)
