// Appels bouchonnés : chaque fonction reproduit un endpoint du backend (même route, mêmes DTO,
// mêmes règles métier, même format d'erreur). Aucun appel réseau : tout est en mémoire.
import { users, type MockUser } from './data'

// ---------- types communs ----------

export type Role = 'ADMIN' | 'USER'

export interface UserDto {
  id: string
  email: string
  displayName: string
  role: Role
  enabled: boolean
}

export interface UserSummary {
  id: string
  displayName: string
}

export interface TokenResponse {
  accessToken: string
  refreshToken: string
  expiresIn: number
  user: UserDto
}

/** Format d'erreur unique de l'API (§4.5). */
export interface ApiError {
  timestamp: string
  status: number
  code: string
  message: string
  path: string
  fields?: Record<string, string>
}

export interface Page<T> {
  content: T[]
  page: number
  size: number
  totalElements: number
  totalPages: number
}

export interface DemoAccount {
  email: string
  password: string
  displayName: string
  role: Role
  note?: string
}

// ---------- outillage du bouchon ----------

class Failure {
  constructor(
    readonly status: number,
    readonly code: string,
    readonly message: string,
    readonly fields?: Record<string, string>,
  ) {}
}

function fail(status: number, code: string, message: string, fields?: Record<string, string>): never {
  throw new Failure(status, code, message, fields)
}

const notFound = (what: string): never => fail(404, 'NOT_FOUND', `${what} introuvable`)
const forbidden = (message: string): never => fail(403, 'FORBIDDEN', message)
const conflict = (code: string, message: string): never => fail(409, code, message)
const invalid = (field: string, message: string): never =>
  fail(400, 'VALIDATION_ERROR', 'Données invalides', { [field]: message })

/** Délai simulé (200 à 500 ms), copie profonde du résultat, conversion des erreurs au format de l'API. */
async function call<T>(path: string, fn: () => T): Promise<T> {
  await new Promise((resolve) => setTimeout(resolve, 200 + Math.floor(Math.random() * 300)))
  try {
    const result = fn()
    return result === undefined ? result : (JSON.parse(JSON.stringify(result)) as T)
  } catch (e) {
    if (e instanceof Failure) {
      const error: ApiError = {
        timestamp: new Date().toISOString(),
        status: e.status,
        code: e.code,
        message: e.message,
        path,
        ...(e.fields ? { fields: e.fields } : {}),
      }
      throw error
    }
    throw e
  }
}

function uuid(): string {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) return crypto.randomUUID()
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0
    return (c === 'x' ? r : (r & 0x3) | 0x8).toString(16)
  })
}

function paginate<T>(all: T[], page = 0, size = 20): Page<T> {
  const safeSize = Math.max(1, Math.min(size, 100))
  const safePage = Math.max(0, page)
  return {
    content: all.slice(safePage * safeSize, safePage * safeSize + safeSize),
    page: safePage,
    size: safeSize,
    totalElements: all.length,
    totalPages: Math.ceil(all.length / safeSize),
  }
}

const nowIso = () => new Date().toISOString()
const todayIso = () => toIsoDate(new Date())

function toIsoDate(d: Date): string {
  const pad = (n: number) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
}

function addDays(isoDate: string, days: number): string {
  const d = new Date(`${isoDate}T12:00:00`)
  d.setDate(d.getDate() + days)
  return toIsoDate(d)
}

// ---------- session et utilisateurs ----------

let session: MockUser | null = null

function currentUser(): MockUser {
  if (!session) fail(401, 'UNAUTHORIZED', 'Authentification requise')
  return session as MockUser
}

function requireAdmin(): MockUser {
  const me = currentUser()
  if (me.role !== 'ADMIN') forbidden('Action réservée aux administrateurs')
  return me
}

const isAdmin = (u: MockUser) => u.role === 'ADMIN'

function nameOf(id: string): string {
  return users.find((u) => u.id === id)?.displayName ?? 'Utilisateur supprimé'
}

function summary(id: string): UserSummary {
  return { id, displayName: nameOf(id) }
}

function toUserDto(u: MockUser): UserDto {
  return { id: u.id, email: u.email, displayName: u.displayName, role: u.role, enabled: u.enabled }
}

/** POST /api/auth/login */
function login(email: string, password: string): Promise<TokenResponse> {
  return call('/api/auth/login', () => {
    const user = users.find((u) => u.email === email.trim().toLowerCase() && u.password === password)
    if (!user) fail(401, 'BAD_CREDENTIALS', 'Email ou mot de passe incorrect')
    const u = user as MockUser
    if (!u.enabled) fail(403, 'ACCOUNT_DISABLED', 'Ce compte est désactivé')
    session = u
    return { accessToken: `mock-access-${u.id}`, refreshToken: `mock-refresh-${u.id}`, expiresIn: 900, user: toUserDto(u) }
  })
}

/** GET /api/auth/me */
function me(): Promise<UserDto> {
  return call('/api/auth/me', () => toUserDto(currentUser()))
}

function logout(): void {
  session = null
}

/** Uniquement pour la page Connexion : rappel des identifiants de démonstration. */
function demoAccounts(): DemoAccount[] {
  return users
    .filter((u) => u.enabled)
    .map((u) => ({ email: u.email, password: u.password, displayName: u.displayName, role: u.role, note: u.note }))
}

const authApi = { login, me, logout, demoAccounts }

// Les déclarations ci-dessous peuvent ne pas toutes servir dans chaque application.
void notFound; void forbidden; void conflict; void invalid; void paginate; void nowIso; void todayIso
void addDays; void requireAdmin; void isAdmin; void nameOf; void summary; void uuid

// ======================================================================
// API de l'application
// ======================================================================
import { appRoles, definitions, missing, terms, votes, type ContributionStatus, type DefinitionRecord, type TermRecord } from './data'

export type { ContributionStatus } from './data'

export interface Suggestion { id: string; term: string; expansion: string | null }
export interface TermSummary { id: string; term: string; expansion: string | null; teamOfOrigin: string | null; definitions: number }
export interface DefinitionDto { id: string; text: string; example: string | null; authorName: string; helpful: number; votedByMe: boolean; mine: boolean }
export interface TermDto { id: string; term: string; expansion: string | null; teamOfOrigin: string | null; definitions: DefinitionDto[]; related: Suggestion[] }
export interface TermRequest { term: string; expansion: string; teamOfOrigin: string; definition: string; example: string; relatedTermIds: string[] }
export interface ContributionDto { id: string; kind: 'TERM' | 'DEFINITION'; termId: string; term: string; expansion: string | null; text: string; example: string | null; authorName: string; status: ContributionStatus; reason: string | null; createdAt: string }
export interface MissingDto { query: string; hits: number; lastAt: string }

const MAX_SUGGESTIONS = 10

// ---------- règles (identiques à JargonService) ----------

/** Minuscules, sans accents : « Réseau » et « reseau » sont le même terme. */
export const normalize = (s: string) => s.trim().normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/\s+/g, ' ')

const isModerator = () => isAdmin(currentUser()) || (appRoles[currentUser().id] ?? []).includes('MODERATOR')
const requireModerator = () => { if (!isModerator()) forbidden('Réservé aux modérateurs (MODERATOR)') }
const published = (termId: string) => definitions.filter((d) => d.termId === termId && d.status === 'PUBLISHED')
const publishedTerm = (id: string) => terms.find((t) => t.id === id && t.status === 'PUBLISHED') ?? notFound('Terme')
const findTerm = (id: string) => terms.find((t) => t.id === id) ?? notFound('Terme')
const initial = (t: TermRecord) => [...definitions].filter((d) => d.termId === t.id).sort((a, b) => a.createdAt.localeCompare(b.createdAt))[0]
const helpful = (id: string) => [...votes].filter((v) => v.startsWith(`${id}|`)).length
const suggestion = (t: TermRecord): Suggestion => ({ id: t.id, term: t.term, expansion: t.expansion })
const blank = (s: string) => (s.trim() ? s.trim() : null)

const termContribution = (t: TermRecord, d: DefinitionRecord): ContributionDto => ({ id: t.id, kind: 'TERM', termId: t.id, term: t.term, expansion: t.expansion, text: d.text, example: d.example, authorName: nameOf(t.authorId), status: t.status, reason: t.reason, createdAt: t.createdAt })
const definitionContribution = (t: TermRecord, d: DefinitionRecord): ContributionDto => ({ id: d.id, kind: 'DEFINITION', termId: t.id, term: t.term, expansion: t.expansion, text: d.text, example: d.example, authorName: nameOf(d.authorId), status: d.status, reason: d.reason, createdAt: d.createdAt })

function pendingCheck(status: ContributionStatus, authorId: string) {
  if (status !== 'PENDING') conflict('INVALID_STATUS_TRANSITION', `Contribution déjà ${status}`)
  if (authorId === currentUser().id) conflict('SELF_MODERATION', 'Vous ne pouvez pas modérer votre propre contribution')
}

function decide(id: string, status: ContributionStatus, reason: string | null): ContributionDto {
  requireModerator()
  const t = terms.find((x) => x.id === id)
  if (t) {
    const d = initial(t)
    pendingCheck(t.status, t.authorId)
    Object.assign(t, { status, reason })
    Object.assign(d, { status, reason })
    return termContribution(t, d)
  }
  const d = definitions.find((x) => x.id === id) ?? notFound('Contribution')
  const term = findTerm(d.termId)
  if (term.status !== 'PUBLISHED') conflict('INVALID_STATUS_TRANSITION', "Modérez d'abord le terme")
  pendingCheck(d.status, d.authorId)
  Object.assign(d, { status, reason })
  return definitionContribution(term, d)
}

// ---------- endpoints ----------

/** GET /api/jargon/me/roles */
function myRoles(): Promise<string[]> {
  return call('/api/jargon/me/roles', () => (isModerator() ? ['MODERATOR'] : []))
}

/** GET /api/jargon/suggest?q=&limit=10 — sans résultat : comptée */
function suggest(q: string, limit = MAX_SUGGESTIONS): Promise<Suggestion[]> {
  return call('/api/jargon/suggest', () => {
    if (!q.trim()) invalid('q', 'au moins 1 caractère')
    const prefix = normalize(q)
    const list = terms.filter((t) => t.status === 'PUBLISHED' && normalize(t.term).startsWith(prefix))
      .sort((a, b) => normalize(a.term).localeCompare(normalize(b.term))).slice(0, Math.min(Math.max(1, limit), MAX_SUGGESTIONS)).map(suggestion)
    if (!list.length) {
      const [, hits] = missing[prefix] ?? [q.trim(), 0]
      missing[prefix] = [missing[prefix]?.[0] ?? q.trim(), hits + 1, nowIso()]
    }
    return list
  })
}

/** GET /api/jargon/terms?search=&letter=&team= */
function listTerms(search = '', letter = '', page = 0, size = 20): Promise<Page<TermSummary>> {
  return call('/api/jargon/terms', () => {
    const s = normalize(search)
    const l = normalize(letter).slice(0, 1)
    const all = terms.filter((t) => t.status === 'PUBLISHED')
      .filter((t) => !s || normalize(t.term).includes(s) || (t.expansion !== null && normalize(t.expansion).includes(s)))
      .filter((t) => !l || normalize(t.term).startsWith(l))
      .sort((a, b) => normalize(a.term).localeCompare(normalize(b.term)))
      .map((t) => ({ id: t.id, term: t.term, expansion: t.expansion, teamOfOrigin: t.team, definitions: published(t.id).length }))
    return paginate(all, page, size)
  })
}

/** GET /api/jargon/terms/{id} */
function getTerm(id: string): Promise<TermDto> {
  return call(`/api/jargon/terms/${id}`, () => {
    const me = currentUser()
    const t = publishedTerm(id)
    const defs = published(id).map((d) => ({ id: d.id, text: d.text, example: d.example, authorName: nameOf(d.authorId), helpful: helpful(d.id), votedByMe: votes.has(`${d.id}|${me.id}`), mine: d.authorId === me.id }))
      .sort((a, b) => b.helpful - a.helpful)
    const related = terms.filter((r) => t.relatedIds.includes(r.id) && r.status === 'PUBLISHED').sort((a, b) => normalize(a.term).localeCompare(normalize(b.term))).map(suggestion)
    return { id: t.id, term: t.term, expansion: t.expansion, teamOfOrigin: t.team, definitions: defs, related }
  })
}

/** POST /api/jargon/terms */
function proposeTerm(req: TermRequest): Promise<ContributionDto> {
  return call('/api/jargon/terms', () => {
    const fields: Record<string, string> = {}
    if (!req.term.trim()) fields.term = 'ne doit pas être vide'
    else if (req.term.trim().length > 60) fields.term = '60 caractères maximum'
    if (!req.definition.trim()) fields.definition = 'ne doit pas être vide'
    if (Object.keys(fields).length) fail(400, 'VALIDATION_ERROR', 'Données invalides', fields)
    const n = normalize(req.term)
    if (terms.some((t) => t.status !== 'REJECTED' && normalize(t.term) === n)) conflict('TERM_EXISTS', 'Ce terme existe déjà ou est en cours de modération')
    req.relatedTermIds.forEach((r) => !terms.some((t) => t.id === r && t.status === 'PUBLISHED') && invalid('relatedTermIds', 'terme lié introuvable ou non publié'))
    const me = currentUser()
    const t: TermRecord = { id: uuid(), term: req.term.trim(), expansion: blank(req.expansion), team: blank(req.teamOfOrigin), status: 'PENDING', authorId: me.id, reason: null, relatedIds: [...new Set(req.relatedTermIds)], createdAt: nowIso() }
    const d: DefinitionRecord = { id: uuid(), termId: t.id, text: req.definition.trim(), example: blank(req.example), status: 'PENDING', authorId: me.id, reason: null, createdAt: nowIso() }
    terms.push(t)
    definitions.push(d)
    return termContribution(t, d)
  })
}

/** POST /api/jargon/terms/{id}/definitions */
function proposeDefinition(termId: string, text: string, example: string): Promise<ContributionDto> {
  return call(`/api/jargon/terms/${termId}/definitions`, () => {
    const t = publishedTerm(termId)
    if (!text.trim()) invalid('text', 'ne doit pas être vide')
    const d: DefinitionRecord = { id: uuid(), termId, text: text.trim(), example: blank(example), status: 'PENDING', authorId: currentUser().id, reason: null, createdAt: nowIso() }
    definitions.push(d)
    return definitionContribution(t, d)
  })
}

/** PUT /api/jargon/definitions/{id}/vote */
function vote(id: string): Promise<number> {
  return call(`/api/jargon/definitions/${id}/vote`, () => {
    const d = definitions.find((x) => x.id === id && x.status === 'PUBLISHED') ?? notFound('Définition')
    if (d.authorId === currentUser().id) conflict('OWN_DEFINITION', 'Vous ne pouvez pas voter pour votre propre définition')
    votes.add(`${id}|${currentUser().id}`)
    return helpful(id)
  })
}

/** DELETE /api/jargon/definitions/{id}/vote */
function unvote(id: string): Promise<number> {
  return call(`/api/jargon/definitions/${id}/vote`, () => {
    if (!definitions.some((x) => x.id === id && x.status === 'PUBLISHED')) notFound('Définition')
    votes.delete(`${id}|${currentUser().id}`)
    return helpful(id)
  })
}

/** GET /api/jargon/moderation — MODERATOR */
function moderation(): Promise<ContributionDto[]> {
  return call('/api/jargon/moderation', () => {
    requireModerator()
    const a = terms.filter((t) => t.status === 'PENDING').map((t) => termContribution(t, initial(t)))
    const b = definitions.filter((d) => d.status === 'PENDING' && findTerm(d.termId).status === 'PUBLISHED').map((d) => definitionContribution(findTerm(d.termId), d))
    return [...a, ...b].sort((x, y) => x.createdAt.localeCompare(y.createdAt))
  })
}

/** POST /api/jargon/moderation/{id}/approve */
function approve(id: string): Promise<ContributionDto> {
  return call(`/api/jargon/moderation/${id}/approve`, () => decide(id, 'PUBLISHED', null))
}

/** POST /api/jargon/moderation/{id}/reject */
function reject(id: string, reason: string): Promise<ContributionDto> {
  return call(`/api/jargon/moderation/${id}/reject`, () => {
    if (!reason.trim()) invalid('reason', 'ne doit pas être vide')
    return decide(id, 'REJECTED', reason.trim())
  })
}

/** GET /api/jargon/me/contributions */
function myContributions(): Promise<ContributionDto[]> {
  return call('/api/jargon/me/contributions', () => {
    const me = currentUser()
    const mine = terms.filter((t) => t.authorId === me.id)
    const initialIds = new Set(mine.map((t) => initial(t).id))
    return [...mine.map((t) => termContribution(t, initial(t))), ...definitions.filter((d) => d.authorId === me.id && !initialIds.has(d.id)).map((d) => definitionContribution(findTerm(d.termId), d))]
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
  })
}

/** GET /api/jargon/admin/missing — ADMIN */
function missingSearches(): Promise<MissingDto[]> {
  return call('/api/jargon/admin/missing', () => {
    requireAdmin()
    return Object.values(missing).map(([query, hits, lastAt]) => ({ query, hits, lastAt })).sort((a, b) => b.hits - a.hits || b.lastAt.localeCompare(a.lastAt)).slice(0, 50)
  })
}

export const mockApi = { ...authApi, myRoles, suggest, listTerms, getTerm, proposeTerm, proposeDefinition, vote, unvote, moderation, approve, reject, myContributions, missingSearches }
