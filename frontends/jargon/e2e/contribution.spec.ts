import { expect, test } from '@playwright/test'
import { goTo, loginAs } from './helpers'

test('voter puis retirer son vote sur une définition', async ({ page }) => {
  await loginAs(page, 'bob@example.com', 'bob123')
  await goTo(page, 'Glossaire A–Z')
  await page.getByRole('link', { name: 'CI', exact: true }).click()

  const vote = page.getByRole('button', { name: /Utile/ })
  await expect(vote).toHaveText('👍 Utile (0)')
  await vote.click()
  await expect(vote).toHaveText('👍 Utile (1)')
  await expect(vote).toHaveAttribute('aria-pressed', 'true')
  await vote.click()
  await expect(vote).toHaveText('👍 Utile (0)')
})

test('proposer un terme puis le retrouver dans ses contributions', async ({ page }) => {
  await loginAs(page, 'alice@example.com', 'alice123')
  await goTo(page, 'Proposer un terme')
  await page.getByLabel('Terme', { exact: true }).fill('OKR')
  await page.getByLabel('Forme développée').fill('Objectives and Key Results')
  await page.getByLabel('Définition').fill('Méthode de fixation d’objectifs.')
  await page.getByRole('button', { name: 'Proposer' }).click()

  await expect(page).toHaveURL('/mine')
  await expect(page.getByRole('article').filter({ hasText: 'OKR' })).toContainText('En modération')
})

test('modération : refus sans motif impossible, puis publication', async ({ page }) => {
  await loginAs(page, 'mod@example.com', 'mod123')
  await goTo(page, 'Modération')

  const kpi = page.getByRole('article').filter({ hasText: 'KPI' })
  await kpi.getByRole('button', { name: 'Refuser' }).click()
  await expect(page.getByRole('alert')).toBeVisible()

  await kpi.getByRole('button', { name: 'Publier' }).click()
  await expect(page.getByRole('status')).toHaveText('« KPI » : publié.')
  await expect(page.getByRole('article').filter({ hasText: 'KPI' })).toHaveCount(0)

  const sla = page.getByRole('article').filter({ hasText: 'SLA' })
  await sla.getByLabel('Motif du refus').fill('Doublon')
  await sla.getByRole('button', { name: 'Refuser' }).click()
  await expect(page.getByRole('status')).toHaveText('« SLA » : refusé.')
  await expect(page.getByText('Rien à modérer.')).toBeVisible()
})

test('un simple utilisateur ne peut pas modérer', async ({ page }) => {
  await loginAs(page, 'alice@example.com', 'alice123')
  await goTo(page, 'Modération')
  await expect(page.getByText('Réservé aux modérateurs.')).toBeVisible()
})
