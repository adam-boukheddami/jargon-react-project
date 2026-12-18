import { request } from './http'
import type { ContributionDto, MissingDto, Page, Suggestion, TermDto, TermRequest, TermSummary } from './types'

function myRoles(): Promise<string[]> {
  return request('GET', '/api/jargon/me/roles')
}

function suggest(q: string, limit = 10): Promise<Suggestion[]> {
  return request('GET', '/api/jargon/suggest', { query: { q, limit } })
}

function listTerms(search = '', letter = '', page = 0, size = 20): Promise<Page<TermSummary>> {
  return request('GET', '/api/jargon/terms', { query: { search, letter, page, size } })
}

function getTerm(id: string): Promise<TermDto> {
  return request('GET', `/api/jargon/terms/${id}`)
}

function proposeTerm(req: TermRequest): Promise<ContributionDto> {
  return request('POST', '/api/jargon/terms', { body: req })
}

function proposeDefinition(termId: string, text: string, example: string): Promise<ContributionDto> {
  return request('POST', `/api/jargon/terms/${termId}/definitions`, { body: { text, example } })
}

function vote(id: string): Promise<number> {
  return request('PUT', `/api/jargon/definitions/${id}/vote`)
}

function unvote(id: string): Promise<number> {
  return request('DELETE', `/api/jargon/definitions/${id}/vote`)
}

function moderation(): Promise<ContributionDto[]> {
  return request('GET', '/api/jargon/moderation')
}

function approve(id: string): Promise<ContributionDto> {
  return request('POST', `/api/jargon/moderation/${id}/approve`)
}

function reject(id: string, reason: string): Promise<ContributionDto> {
  return request('POST', `/api/jargon/moderation/${id}/reject`, { body: { reason } })
}

function myContributions(): Promise<ContributionDto[]> {
  return request('GET', '/api/jargon/me/contributions')
}

function missingSearches(): Promise<MissingDto[]> {
  return request('GET', '/api/jargon/admin/missing')
}

export const jargonApi = { myRoles, suggest, listTerms, getTerm, proposeTerm, proposeDefinition, vote, unvote, moderation, approve, reject, myContributions, missingSearches }
