import { expect, test, type Page } from '@playwright/test'
import { demoPassword } from './backend'
import { goTo, loginAsDemo, signIn } from './helpers'

const expired = (path: string) => ({
  status: 401,
  json: { timestamp: new Date().toISOString(), status: 401, code: 'UNAUTHORIZED', message: 'Jeton expiré', path },
})

async function expireAccessTokenOn(page: Page, path: string) {
  let refreshed = false
  await page.route((url) => url.pathname === path, (route) => (refreshed ? route.fallback() : route.fulfill(expired(path))))
  return () => {
    refreshed = true
  }
}

test('la session survit à un rechargement de la page', async ({ page }) => {
  await loginAsDemo(page, 'alice@example.com')
  await goTo(page, 'Glossaire A–Z')
  await page.reload()
  await expect(page).toHaveURL('/glossary')
  await expect(page.getByText('Alice Martin')).toBeVisible()
  await expect(page.getByRole('link', { name: 'MEP', exact: true })).toBeVisible()
})

test('jeton d’accès expiré : un seul rafraîchissement, puis la requête est rejouée', async ({ page }) => {
  await loginAsDemo(page, 'bob@example.com')
  const markRefreshed = await expireAccessTokenOn(page, '/api/jargon/terms')
  let refreshes = 0
  await page.route('**/api/auth/refresh', async (route) => {
    refreshes++
    const response = await route.fetch()
    markRefreshed()
    await route.fulfill({ response })
  })

  await goTo(page, 'Glossaire A–Z')
  await expect(page.getByRole('link', { name: 'MEP', exact: true })).toBeVisible()
  expect(refreshes).toBe(1)
})

test('rafraîchissement refusé : retour à la connexion, puis à la page demandée', async ({ page }) => {
  await loginAsDemo(page, 'alice@example.com')
  await page.route('**/api/auth/refresh', (route) => route.fulfill(expired('/api/auth/refresh')))
  await expireAccessTokenOn(page, '/api/jargon/me/contributions')

  await goTo(page, 'Mes contributions')
  await expect(page).toHaveURL('/login')
  await expect(page.getByRole('alert')).toHaveText('Votre session a expiré. Reconnectez-vous pour continuer.')

  await page.unrouteAll()
  await signIn(page, 'alice@example.com', demoPassword('alice@example.com'))
  await expect(page).toHaveURL('/mine')
  await expect(page.getByRole('alert')).toHaveCount(0)
})

test('une page protégée ouverte sans session y ramène après connexion', async ({ page }) => {
  await page.goto('/glossary?letter=M')
  await expect(page).toHaveURL('/login')
  await signIn(page, 'bob@example.com', demoPassword('bob@example.com'))
  await expect(page).toHaveURL('/glossary?letter=M')
})

test('la déconnexion oublie la session', async ({ page }) => {
  await loginAsDemo(page, 'bob@example.com')
  await page.getByRole('button', { name: 'Déconnexion' }).click()
  await page.goto('/mine')
  await expect(page).toHaveURL('/login')
  await expect(page.getByRole('alert')).toHaveCount(0)
})
