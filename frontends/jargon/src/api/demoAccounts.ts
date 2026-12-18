import type { DemoAccount } from './types'

export const DEMO_ACCOUNTS: DemoAccount[] = [
  { email: 'admin@example.com', password: 'change-me', displayName: 'Admin Démo', role: 'ADMIN', note: 'recherches sans résultat' },
  { email: 'mod@example.com', password: 'mod12345', displayName: 'Mona Modératrice', role: 'USER', note: 'MODERATOR, deux contributions en attente' },
  { email: 'alice@example.com', password: 'alice123', displayName: 'Alice Martin', role: 'USER', note: 'contributrice' },
  { email: 'bob@example.com', password: 'bob12345', displayName: 'Bob Durand', role: 'USER', note: 'nouvel arrivant' },
]
