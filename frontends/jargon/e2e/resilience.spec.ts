import { expect, test } from '@playwright/test'
import { resetSimulation, simulate } from './backend'
import { goTo, loginAsDemo } from './helpers'

test.describe.configure({ mode: 'serial' })

test.afterEach(async () => {
  await resetSimulation()
})

test('panne du serveur : message puis réessai', async ({ page }) => {
  await loginAsDemo(page, 'bob@example.com')
  await simulate('failure', { mode: 'FIXED', status: 503 })

  await goTo(page, 'Glossaire A–Z')
  const alert = page.getByRole('alert')
  await expect(alert).toBeVisible()
  await expect(page.getByText('Chargement…')).toHaveCount(0)

  await resetSimulation()
  await alert.getByRole('button', { name: 'Réessayer' }).click()
  await expect(page.getByRole('link', { name: 'MEP', exact: true })).toBeVisible()
  await expect(page.getByRole('alert')).toHaveCount(0)
})

test('401 persistant : erreur affichée sans boucle ni déconnexion', async ({ page }) => {
  await loginAsDemo(page, 'bob@example.com')
  await simulate('failure', { mode: 'FIXED', status: 401 })
  let refreshes = 0
  page.on('request', (r) => { if (r.url().endsWith('/api/auth/refresh')) refreshes++ })

  await goTo(page, 'Mes contributions')
  await expect(page.getByRole('alert')).toBeVisible()
  await expect(page).toHaveURL('/mine')
  await expect(page.getByRole('button', { name: 'Déconnexion' })).toBeVisible()
  expect(refreshes).toBe(1)
})

test('latence : chargement visible et vote désactivé pendant l’envoi', async ({ page }) => {
  await loginAsDemo(page, 'bob@example.com')
  await goTo(page, 'Glossaire A–Z')
  await page.getByRole('link', { name: 'POC', exact: true }).click()
  const vote = page.getByRole('button', { name: /Utile/ })
  await expect(vote).toBeEnabled()
  const before = await vote.textContent()

  await simulate('latency', { level: 'LOW' })
  await vote.click()
  await expect(vote).toBeDisabled()
  await expect(vote).toBeEnabled({ timeout: 10_000 })
  await expect(vote).not.toHaveText(before!)

  await vote.click()
  await expect(vote).toHaveText(before!, { timeout: 10_000 })

  await goTo(page, 'Mes contributions')
  await expect(page.getByText('Chargement…')).toBeVisible()
  await expect(page.getByRole('heading', { name: 'Mes contributions' })).toBeVisible({ timeout: 10_000 })
})

test('erreurs de validation affichées sous les champs concernés', async ({ page }) => {
  await loginAsDemo(page, 'alice@example.com')
  await page.route('**/api/jargon/terms', (route) =>
    route.request().method() === 'POST'
      ? route.fulfill({
          status: 400,
          json: { timestamp: '', status: 400, code: 'VALIDATION_ERROR', message: 'Données invalides', path: '/api/jargon/terms', fields: { term: 'caractères non autorisés' } },
        })
      : route.fallback(),
  )
  await goTo(page, 'Proposer un terme')
  await page.getByLabel('Terme', { exact: true }).fill('???')
  await page.getByLabel('Définition').fill('Test')
  await page.getByRole('button', { name: 'Proposer' }).click()

  const term = page.getByLabel('Terme', { exact: true })
  await expect(term).toHaveAttribute('aria-invalid', 'true')
  await expect(term).toHaveAccessibleDescription('caractères non autorisés')
  await expect(page.getByRole('alert')).toHaveCount(0)
  await expect(page.getByRole('button', { name: 'Proposer' })).toBeEnabled()
})
