// Données de démonstration, chargées en mémoire au démarrage de l'application.
import type { Role } from './api'

export interface MockUser {
  id: string
  email: string
  password: string
  displayName: string
  role: Role
  enabled: boolean
  note?: string
}

export const users: MockUser[] = [
  { id: 'u-admin', email: 'admin@example.com', password: 'admin123', displayName: 'Admin Démo', role: 'ADMIN', enabled: true, note: 'recherches sans résultat' },
  { id: 'u-mod', email: 'mod@example.com', password: 'mod123', displayName: 'Mona Modératrice', role: 'USER', enabled: true, note: 'MODERATOR, deux contributions en attente' },
  { id: 'u-alice', email: 'alice@example.com', password: 'alice123', displayName: 'Alice Martin', role: 'USER', enabled: true, note: 'contributrice' },
  { id: 'u-bob', email: 'bob@example.com', password: 'bob123', displayName: 'Bob Durand', role: 'USER', enabled: true, note: 'nouvel arrivant' },
]

// ---------- Traducteur de jargon ----------

export type ContributionStatus = 'PENDING' | 'PUBLISHED' | 'REJECTED'

export interface TermRecord { id: string; term: string; expansion: string | null; team: string | null; status: ContributionStatus; authorId: string; reason: string | null; relatedIds: string[]; createdAt: string }
export interface DefinitionRecord { id: string; termId: string; text: string; example: string | null; status: ContributionStatus; authorId: string; reason: string | null; createdAt: string }

/** Rôles propres à l'application (table jargon_roles côté API). */
export const appRoles: Record<string, string[]> = { 'u-mod': ['MODERATOR'] }

const at = (days: number) => new Date(Date.now() + days * 86_400_000).toISOString()

const t = (id: string, term: string, expansion: string | null, team: string | null, relatedIds: string[] = [], status: ContributionStatus = 'PUBLISHED', authorId = 'u-alice', days = -60): TermRecord =>
  ({ id, term, expansion, team, status, authorId, reason: null, relatedIds, createdAt: at(days) })
const d = (id: string, termId: string, text: string, example: string | null = null, authorId = 'u-alice', status: ContributionStatus = 'PUBLISHED', days = -60): DefinitionRecord =>
  ({ id, termId, text, example, status, authorId, reason: null, createdAt: at(days) })

export const terms: TermRecord[] = [
  t('t-mep', 'MEP', 'Mise en production', 'DevOps', ['t-ci']),
  t('t-ci', 'CI', 'Intégration continue', 'DevOps', ['t-mep']),
  t('t-poc', 'POC', 'Proof of concept', 'Architecture'),
  t('t-po', 'PO', 'Product Owner', 'Produit', ['t-us']),
  t('t-us', 'US', 'User story', 'Produit', ['t-po']),
  t('t-rex', 'REX', "Retour d'expérience", null),
  t('t-raci', 'RACI', 'Responsible, Accountable, Consulted, Informed', 'PMO'),
  t('t-sla', 'SLA', 'Service Level Agreement', 'Support'),
  t('t-reseau', 'Réseau', null, 'Infra'),
  t('t-kpi', 'KPI', 'Key Performance Indicator', 'Direction', [], 'PENDING', 'u-bob', -1),
]

export const definitions: DefinitionRecord[] = [
  d('d1', 't-mep', "Déploiement d'une nouvelle version sur l'environnement de production.", 'La MEP est prévue jeudi à 18 h.'),
  d('d2', 't-mep', 'Côté équipe mobile : publication sur les stores.', null, 'u-bob', 'PUBLISHED', -20),
  d('d3', 't-ci', 'Compilation et tests automatiques à chaque push.', null),
  d('d4', 't-poc', 'Prototype jetable pour valider une idée technique.', 'On fait un POC de deux jours avant de choisir.'),
  d('d5', 't-po', 'Personne qui priorise le backlog et porte la vision produit.'),
  d('d6', 't-us', 'Besoin exprimé du point de vue de l’utilisateur : « En tant que… je veux… afin de… ».'),
  d('d7', 't-rex', 'Bilan partagé après un projet ou un incident.'),
  d('d8', 't-raci', 'Matrice qui attribue les rôles sur chaque tâche.'),
  d('d9', 't-sla', 'Engagement de niveau de service (disponibilité, délai de réponse).'),
  d('d10', 't-reseau', 'Ensemble des équipements qui relient les machines du SI.'),
  d('d11', 't-kpi', 'Indicateur suivi en comité de direction.', null, 'u-bob', 'PENDING', -1),
  d('d12', 't-sla', 'Dans notre contrat : 99,9 % de disponibilité mensuelle.', null, 'u-bob', 'PENDING', -2),
]

/** Votes « utile » : `${definitionId}|${userId}`. */
export const votes = new Set<string>(['d1|u-bob', 'd1|u-mod', 'd2|u-alice', 'd4|u-bob'])

/** Recherches sans résultat (normalisées) → [requête, nombre]. */
export const missing: Record<string, [string, number, string]> = { okr: ['OKR', 7, at(-1)], tma: ['TMA', 4, at(-3)], rgpd: ['RGPD', 2, at(-5)] }
