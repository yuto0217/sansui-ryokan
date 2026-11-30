import { lazy, StrictMode, Suspense } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter } from 'react-router'
import { RouterProvider } from 'react-router/dom'
import { InnPage } from './InnPage'
import { NewsPage } from './NewsPage'
import { ReservePage } from './ReservePage'
import { languages, pagePath } from './i18n'
import './index.css'

// 管理画面はお客様には不要なので、開いたときだけ読み込む
const AdminPage = lazy(() => import('./AdminPage').then((m) => ({ default: m.AdminPage })))

/**
 * ページの一覧
 *   /・/en・/zh・/ko                     … 宿のトップページ
 *   /reserve・/en/reserve など           … 予約ページ
 *   /news・/en/news など                 … お知らせの一覧
 *   /admin                               … 宿の方の管理画面（予約・お知らせ・プランと料金）
 * それ以外の URL は日本語のトップページ
 */
const router = createBrowserRouter([
  ...languages.flatMap((lang) => [
    { path: pagePath(lang.code), element: <InnPage lang={lang.code} /> },
    { path: pagePath(lang.code, 'reserve'), element: <ReservePage lang={lang.code} /> },
    { path: pagePath(lang.code, 'news'), element: <NewsPage lang={lang.code} /> },
  ]),
  {
    path: '/admin',
    element: (
      <Suspense fallback={null}>
        <AdminPage />
      </Suspense>
    ),
  },
  { path: '*', element: <InnPage lang="ja" /> },
])

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
