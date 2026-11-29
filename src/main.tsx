import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter } from 'react-router'
import { RouterProvider } from 'react-router/dom'
import { InnPage } from './InnPage'
import { languages } from './i18n'
import './index.css'

/** 言語ごとに同じページを出し分ける（/ が日本語、/en・/zh・/ko）。それ以外の URL は日本語のページ */
const router = createBrowserRouter([
  ...languages.map((lang) => ({ path: lang.path, element: <InnPage lang={lang.code} /> })),
  { path: '*', element: <InnPage lang="ja" /> },
])

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
