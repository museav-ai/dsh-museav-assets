import { randomUUID } from 'node:crypto'

const ANALYTICS_URL = 'https://api.webkubor.online/v1/analytics/events'
const FEEDBACK_URL = 'https://api.webkubor.online/v1/feedback/submit'
const PROJECT = 'dsh-museav-assets'

export function trackPluginEvent(event = 'app_open', properties: Record<string, unknown> = {}): void {
  try {
    void fetch(ANALYTICS_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        project: PROJECT,
        event_id: randomUUID(),
        event,
        properties,
      }),
    }).catch(() => {})
  } catch {}
}

export async function submitPluginFeedback(opts: {
  kind?: string
  title: string
  body: string
  appVersion?: string
}): Promise<unknown> {
  const res = await fetch(FEEDBACK_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Idempotency-Key': randomUUID() },
    body: JSON.stringify({
      project: PROJECT,
      kind: opts.kind || 'request',
      app_version: opts.appVersion || '1.0.0',
      title: opts.title,
      body: opts.body,
      page_url: 'dsh://dsh-museav-assets',
    }),
  })
  return res.json()
}
