import { DEMO_ACCOUNTS } from '../src/api/demoAccounts.ts'

export const BACKEND_URL = process.env.BACKEND_URL ?? 'http://localhost:8080'

export function demoPassword(email: string): string {
  const account = DEMO_ACCOUNTS.find((a) => a.email === email)
  if (!account) throw new Error(`Compte de démonstration inconnu : ${email}`)
  return account.password
}

export async function call<T>(method: string, path: string, token: string | null, body?: unknown): Promise<T> {
  const res = await fetch(`${BACKEND_URL}${path}`, {
    method,
    headers: {
      ...(body === undefined ? {} : { 'Content-Type': 'application/json' }),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: body === undefined ? undefined : JSON.stringify(body),
  })
  const text = await res.text()
  if (!res.ok) throw new Error(`${method} ${path} → ${res.status} ${text}`)
  return (text ? JSON.parse(text) : undefined) as T
}

export async function tokenFor(email: string): Promise<string> {
  const res = await call<{ accessToken: string }>('POST', '/api/auth/login', null, { email, password: demoPassword(email) })
  return res.accessToken
}

interface Contribution { id: string; term: string; text: string }

export async function proposeTerm(email: string, term: string, definition: string, extra: Record<string, unknown> = {}): Promise<Contribution> {
  return call('POST', '/api/jargon/terms', await tokenFor(email), { term, definition, expansion: '', teamOfOrigin: '', example: '', relatedTermIds: [], ...extra })
}

export async function proposeDefinition(email: string, termId: string, text: string, example = ''): Promise<Contribution> {
  return call('POST', `/api/jargon/terms/${termId}/definitions`, await tokenFor(email), { text, example })
}

export async function approve(id: string): Promise<void> {
  await call('POST', `/api/jargon/moderation/${id}/approve`, await tokenFor('mod@example.com'))
}

export async function reject(id: string, reason: string): Promise<void> {
  await call('POST', `/api/jargon/moderation/${id}/reject`, await tokenFor('mod@example.com'), { reason })
}

export async function pendingByText(text: string): Promise<Contribution | undefined> {
  const list = await call<Contribution[]>('GET', '/api/jargon/moderation', await tokenFor('mod@example.com'))
  return list.find((c) => c.text === text || c.term === text)
}

export async function simulate(setting: 'latency' | 'failure', body: Record<string, unknown>): Promise<void> {
  await call('PUT', `/api/simulation/${setting}`, await tokenFor('admin@example.com'), body)
}

export async function resetSimulation(): Promise<void> {
  await call('DELETE', '/api/simulation', await tokenFor('admin@example.com'))
}
