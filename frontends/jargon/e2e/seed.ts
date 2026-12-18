import { DEMO_ACCOUNTS } from '../src/api/demoAccounts.ts'
import { approve, call, proposeDefinition, proposeTerm, tokenFor } from './backend.ts'

interface User { id: string; email: string }
interface Page<T> { content: T[]; totalElements: number }
interface Definition { id: string; text: string }
interface Term { id: string; term: string; definitions: Definition[] }

const TERMS = [
  { term: 'MEP', expansion: 'Mise en production', teamOfOrigin: 'DevOps', definition: "Déploiement d'une nouvelle version sur l'environnement de production.", example: 'La MEP est prévue jeudi à 18 h.' },
  { term: 'CI', expansion: 'Intégration continue', teamOfOrigin: 'DevOps', definition: 'Compilation et tests automatiques à chaque push.', related: ['MEP'] },
  { term: 'POC', expansion: 'Proof of concept', teamOfOrigin: 'Architecture', definition: 'Prototype jetable pour valider une idée technique.', example: 'On fait un POC de deux jours avant de choisir.' },
  { term: 'PO', expansion: 'Product Owner', teamOfOrigin: 'Produit', definition: 'Personne qui priorise le backlog et porte la vision produit.' },
  { term: 'US', expansion: 'User story', teamOfOrigin: 'Produit', definition: 'Besoin exprimé du point de vue de l’utilisateur : « En tant que… je veux… afin de… ».', related: ['PO'] },
  { term: 'REX', expansion: "Retour d'expérience", definition: 'Bilan partagé après un projet ou un incident.' },
  { term: 'RACI', expansion: 'Responsible, Accountable, Consulted, Informed', teamOfOrigin: 'PMO', definition: 'Matrice qui attribue les rôles sur chaque tâche.' },
  { term: 'SLA', expansion: 'Service Level Agreement', teamOfOrigin: 'Support', definition: 'Engagement de niveau de service (disponibilité, délai de réponse).' },
  { term: 'Réseau', teamOfOrigin: 'Infra', definition: 'Ensemble des équipements qui relient les machines du SI.' },
]

const MISSING: [string, number][] = [['OKR', 7], ['TMA', 4], ['RGPD', 2]]

async function ensureUsers(adminToken: string): Promise<Map<string, string>> {
  const page = await call<Page<User>>('GET', '/api/users?page=0&size=100', adminToken)
  const ids = new Map(page.content.map((u) => [u.email, u.id]))
  for (const account of DEMO_ACCOUNTS) {
    if (ids.has(account.email)) continue
    const created = await call<User>('POST', '/api/users', adminToken, { email: account.email, password: account.password, displayName: account.displayName, role: account.role })
    ids.set(created.email, created.id)
  }
  return ids
}

async function ensureGlossary(): Promise<void> {
  const alice = await tokenFor('alice@example.com')
  const existing = await call<Page<{ id: string; term: string }>>('GET', '/api/jargon/terms?size=100', alice)
  if (existing.totalElements > 0) return

  const ids = new Map<string, string>()
  for (const { related = [], ...t } of TERMS) {
    const c = await proposeTerm('alice@example.com', t.term, t.definition, { ...t, relatedTermIds: related.map((r) => ids.get(r)) })
    await approve(c.id)
    ids.set(t.term, c.id)
  }

  const mep = ids.get('MEP')!
  const mobile = await proposeDefinition('bob@example.com', mep, 'Côté équipe mobile : publication sur les stores.')
  await approve(mobile.id)

  const definitionOf = async (termId: string, text: string) => {
    const term = await call<Term>('GET', `/api/jargon/terms/${termId}`, alice)
    return term.definitions.find((d) => d.text === text)!.id
  }
  const d1 = await definitionOf(mep, TERMS[0].definition)
  const d4 = await definitionOf(ids.get('POC')!, TERMS[2].definition)
  await call('PUT', `/api/jargon/definitions/${d1}/vote`, await tokenFor('bob@example.com'))
  await call('PUT', `/api/jargon/definitions/${d1}/vote`, await tokenFor('mod@example.com'))
  await call('PUT', `/api/jargon/definitions/${mobile.id}/vote`, alice)
  await call('PUT', `/api/jargon/definitions/${d4}/vote`, await tokenFor('bob@example.com'))

  await proposeTerm('bob@example.com', 'KPI', 'Indicateur suivi en comité de direction.', { expansion: 'Key Performance Indicator', teamOfOrigin: 'Direction' })
  await proposeDefinition('bob@example.com', ids.get('SLA')!, 'Dans notre contrat : 99,9 % de disponibilité mensuelle.')

  const admin = await tokenFor('admin@example.com')
  for (const [query, hits] of MISSING) {
    for (let i = 0; i < hits; i++) await call('GET', `/api/jargon/suggest?q=${encodeURIComponent(query)}`, admin)
  }
}

export async function seed(): Promise<void> {
  const adminToken = await tokenFor('admin@example.com')
  const ids = await ensureUsers(adminToken)
  await call('PUT', `/api/jargon/admin/roles/${ids.get('mod@example.com')}`, adminToken, { role: 'MODERATOR' })
  await ensureGlossary()
}
