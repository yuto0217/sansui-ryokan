import { lazy, StrictMode, Suspense, type ReactElement } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter } from 'react-router'
import { RouterProvider } from 'react-router/dom'
import { languages, pagePath, type LangCode, type PageKind } from './i18n'
import { AccessPage, GuidePageView, PlansPage, SightseeingPage } from './pages/GuidePages'
import { HomePage } from './pages/HomePage'
import { NewsPage } from './pages/NewsPage'
import { AboutPage, CuisinePage, FacilitiesPage, OnsenPage, RoomsPage } from './pages/StayPages'
import { ReservePage } from './ReservePage'
import './index.css'

// 管理画面はお客様には不要なので、開いたときだけ読み込む
const AdminPage = lazy(() => import('./AdminPage').then((m) => ({ default: m.AdminPage })))

/** ページの種類 → 画面。URL は pagePath()（日本語は /rooms、英語は /en/rooms など） */
const pages: Record<PageKind, (props: { lang: LangCode }) => ReactElement> = {
  home: HomePage,
  about: AboutPage,
  rooms: RoomsPage,
  onsen: OnsenPage,
  cuisine: CuisinePage,
  facilities: FacilitiesPage,
  plans: PlansPage,
  access: AccessPage,
  sightseeing: SightseeingPage,
  guide: GuidePageView,
  news: NewsPage,
  reserve: ReservePage,
}

/**
 * すべての言語 × すべてのページ。それ以外の URL は日本語のトップページ。
 * /admin は宿の方の管理画面（予約・お知らせ・プランと料金）
 */
const router = createBrowserRouter([
  ...languages.flatMap((lang) =>
    (Object.keys(pages) as PageKind[]).map((page) => {
      const Page = pages[page]
      return { path: pagePath(lang.code, page), element: <Page lang={lang.code} /> }
    }),
  ),
  {
    path: '/admin',
    element: (
      <Suspense fallback={null}>
        <AdminPage />
      </Suspense>
    ),
  },
  { path: '*', element: <HomePage lang="ja" /> },
])

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
