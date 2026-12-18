import { expect, test } from '@playwright/test'
import { pendingByText, proposeTerm, reject } from './backend'
import { goTo, loginAsDemo } from './helpers'

const unique = (prefix: string) => `${prefix}${Date.now().toString(36).toUpperCase()}${test.info().workerIndex}`

test('voter puis retirer son vote sur une définition', async ({ page }) => {
  await loginAsDemo(page, 'bob@example.com')
  await goTo(page, 'Glossaire A–Z')
  await page.getByRole('link', { name: 'CI', exact: true }).click()

  const vote = page.getByRole('button', { name: /Utile/ })
  await expect(vote).toBeVisible()
  const before = Number((await vote.textContent())!.match(/\((\d+)\)/)![1])
  const pressed = (await vote.getAttribute('aria-pressed')) === 'true'
  const after = pressed ? before - 1 : before + 1

  await vote.click()
  await expect(vote).toHaveText(`👍 Utile (${after})`)
  await expect(vote).toHaveAttribute('aria-pressed', String(!pressed))
  await vote.click()
  await expect(vote).toHaveText(`👍 Utile (${before})`)
})

test('proposer un terme puis le retrouver dans ses contributions', async ({ page }) => {
  const term = unique('E2E')
  await loginAsDemo(page, 'alice@example.com')
  await goTo(page, 'Proposer un terme')
  await page.getByLabel('Terme', { exact: true }).fill(term)
  await page.getByLabel('Forme développée').fill('Terme de test')
  await page.getByLabel('Définition').fill(`Définition de ${term}`)
  await page.getByRole('button', { name: 'Proposer' }).click()

  await expect(page).toHaveURL('/mine')
  await expect(page.getByRole('article').filter({ hasText: term })).toContainText('En modération')

  const pending = await pendingByText(term)
  if (pending) await reject(pending.id, 'Nettoyage du test E2E')
})

test('modération : refus sans motif impossible, puis publication et refus', async ({ page }) => {
  const published = unique('PUB')
  const refused = unique('REF')
  await proposeTerm('bob@example.com', published, `Définition de ${published}`)
  await proposeTerm('bob@example.com', refused, `Définition de ${refused}`)

  await loginAsDemo(page, 'mod@example.com')
  await goTo(page, 'Modération')

  const first = page.getByRole('article').filter({ hasText: published })
  await first.getByRole('button', { name: 'Refuser' }).click()
  await expect(page.getByRole('alert')).toBeVisible()

  await first.getByRole('button', { name: 'Publier' }).click()
  await expect(page.getByRole('status')).toHaveText(`« ${published} » : publié.`)
  await expect(first).toHaveCount(0)

  const second = page.getByRole('article').filter({ hasText: refused })
  await second.getByLabel('Motif du refus').fill('Doublon')
  await second.getByRole('button', { name: 'Refuser' }).click()
  await expect(page.getByRole('status')).toHaveText(`« ${refused} » : refusé.`)
  await expect(second).toHaveCount(0)
})

test('un simple utilisateur ne peut pas modérer', async ({ page }) => {
  await loginAsDemo(page, 'alice@example.com')
  await goTo(page, 'Modération')
  await expect(page.getByText('Réservé aux modérateurs.')).toBeVisible()
})
