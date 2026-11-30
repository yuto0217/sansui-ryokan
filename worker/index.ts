/**
 * Worker の入口。/api/* だけがここに来る（それ以外は静的なページ）
 */
import { handleAdmin } from './admin.ts'
import { createBooking, getAvailability } from './booking.ts'
import { getImage, getNews, getPlans } from './content.ts'
import { json } from './http.ts'
import { ensureSchema } from './schema.ts'

export default {
  async fetch(request, env) {
    const url = new URL(request.url)
    try {
      // 写真はデータベースを使わないので、先に返す
      if (url.pathname.startsWith('/api/images/') && request.method === 'GET') {
        return await getImage(url.pathname.slice('/api/images/'.length), env)
      }

      await ensureSchema(env.DB)

      if (url.pathname === '/api/availability' && request.method === 'GET') return await getAvailability(url, env)
      if (url.pathname === '/api/bookings' && request.method === 'POST') return await createBooking(request, env)
      if (url.pathname === '/api/plans' && request.method === 'GET') return await getPlans(env)
      if (url.pathname === '/api/news' && request.method === 'GET') return await getNews(url, env)
      if (url.pathname.startsWith('/api/admin/')) {
        return await handleAdmin(request, env, url.pathname.slice('/api/admin/'.length))
      }
      return json({ ok: false, error: 'not_found' }, 404)
    } catch (err) {
      console.error('api error:', err)
      return json({ ok: false, error: 'server_error' }, 500)
    }
  },
} satisfies ExportedHandler<Env>
