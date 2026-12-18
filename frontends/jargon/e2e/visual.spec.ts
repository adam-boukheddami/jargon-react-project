import { expect, test, type Page } from '@playwright/test'
import { goTo, loginAs, openUsers, publishTerms } from './helpers'

test.use({ locale: 'fr-FR', timezoneId: 'Europe/Paris' })

test.beforeEach(async ({ page }) => {
  await page.clock.setFixedTime(new Date('2026-12-01T10:00:00+01:00'))
})

async function snap(page: Page, name: string) {
  await page.mouse.move(0, 0)
  await expect(page).toHaveScreenshot(`${name}.png`, { fullPage: true })
}

test('connexion', async ({ page }) => {
  await page.goto('/login')
  await snap(page, 'login')
  await page.getByLabel('Email').fill('alice@example.com')
  await page.getByLabel('Mot de passe').fill('mauvais')
  await page.getByRole('button', { name: 'Se connecter' }).click()
  await expect(page.getByText('Email ou mot de passe incorrect')).toBeVisible()
  await snap(page, 'login-error')
})

test('recherche', async ({ page }) => {
  await loginAs(page, 'admin@example.com', 'admin123')
  await snap(page, 'search')
  const input = page.getByRole('combobox', { name: 'Rechercher un terme' })
  await input.fill('p')
  await expect(page.getByRole('option')).toHaveCount(2)
  await input.press('ArrowDown')
  await snap(page, 'search-suggestions')
  await input.fill('zzz')
  await expect(page.getByText('Aucun terme publié')).toBeVisible()
  await snap(page, 'search-empty')
})

test('glossaire', async ({ page }) => {
  await loginAs(page, 'admin@example.com', 'admin123')
  await goTo(page, 'Glossaire A–Z')
  await expect(page.getByRole('link', { name: 'MEP' })).toBeVisible()
  await snap(page, 'glossary')
  await page.getByRole('button', { name: 'Z', exact: true }).click()
  await expect(page.getByText('Aucun terme.')).toBeVisible()
  await snap(page, 'glossary-empty')
})

test('glossaire paginé', async ({ page }) => {
  test.setTimeout(90_000)
  await publishTerms(page, Array.from({ length: 12 }, (_, i) => `ZZ${String(i + 1).padStart(2, '0')}`))
  await goTo(page, 'Glossaire A–Z')
  await expect(page.getByText('Page 1 / 2')).toBeVisible()
  await snap(page, 'glossary-page-1')
  await page.getByRole('button', { name: 'Suivant' }).click()
  await expect(page.getByText('Page 2 / 2')).toBeVisible()
  await expect(page.getByRole('link', { name: 'ZZ12' })).toBeVisible()
  await snap(page, 'glossary-page-2')
})

test('fiche terme', async ({ page }) => {
  await loginAs(page, 'bob@example.com', 'bob123')
  await goTo(page, 'Glossaire A–Z')
  await page.getByRole('link', { name: 'MEP' }).click()
  await expect(page.getByRole('heading', { name: /MEP/ })).toBeVisible()
  await snap(page, 'term')
  await page.getByLabel('Définition').fill('Une autre définition')
  await page.getByRole('button', { name: 'Envoyer en modération' }).click()
  await expect(page.getByText('Définition envoyée en modération.')).toBeVisible()
  await snap(page, 'term-proposed')
})

test('proposer un terme', async ({ page }) => {
  await loginAs(page, 'alice@example.com', 'alice123')
  await goTo(page, 'Proposer un terme')
  await expect(page.getByRole('option', { name: 'MEP' })).toBeAttached()
  await snap(page, 'propose')
})

test('mes contributions', async ({ page }) => {
  await loginAs(page, 'bob@example.com', 'bob123')
  await goTo(page, 'Mes contributions')
  await expect(page.getByText('En modération').first()).toBeVisible()
  await snap(page, 'mine')
})

test('mes contributions vides', async ({ page }) => {
  await loginAs(page, 'admin@example.com', 'admin123')
  await goTo(page, 'Mes contributions')
  await expect(page.getByText('Aucune contribution.')).toBeVisible()
  await snap(page, 'mine-empty')
})

test('modération', async ({ page }) => {
  await loginAs(page, 'mod@example.com', 'mod123')
  await goTo(page, 'Modération')
  await expect(page.getByText('KPI')).toBeVisible()
  await snap(page, 'moderation')
  await page.getByRole('article').filter({ hasText: 'KPI' }).getByRole('button', { name: 'Refuser' }).click()
  await expect(page.getByText('ne doit pas être vide')).toBeVisible()
  await snap(page, 'moderation-error')
  await page.getByRole('article').filter({ hasText: 'KPI' }).getByRole('button', { name: 'Publier' }).click()
  await expect(page.getByText('« KPI » : publié.')).toBeVisible()
  await snap(page, 'moderation-success')
})

test('modération refusée', async ({ page }) => {
  await loginAs(page, 'alice@example.com', 'alice123')
  await goTo(page, 'Modération')
  await expect(page.getByText('Réservé aux modérateurs.')).toBeVisible()
  await snap(page, 'moderation-forbidden')
})

test('manques', async ({ page }) => {
  await loginAs(page, 'admin@example.com', 'admin123')
  await goTo(page, 'Manques')
  await expect(page.getByRole('cell', { name: 'OKR' })).toBeVisible()
  await snap(page, 'missing')
})

test('chargement', async ({ page }) => {
  await loginAs(page, 'admin@example.com', 'admin123')
  await page.clock.install({ time: new Date('2026-12-01T10:00:00+01:00') })
  await page.clock.pauseAt(new Date('2026-12-01T10:00:01+01:00'))
  await goTo(page, 'Glossaire A–Z')
  await expect(page.getByText('Chargement…')).toBeVisible()
  await snap(page, 'loading')
})

test('utilisateurs', async ({ page }) => {
  await loginAs(page, 'admin@example.com', 'admin123')
  await openUsers(page)
  await expect(page.getByRole('cell', { name: 'bob@example.com' })).toBeVisible()
  await snap(page, 'users')
  await page.getByRole('button', { name: 'Modifier Bob Durand' }).click()
  await expect(page.getByRole('dialog', { name: 'Modifier un utilisateur' })).toBeVisible()
  await snap(page, 'users-edit')
  await page.getByRole('button', { name: 'Annuler' }).click()
  await page.getByRole('button', { name: 'Supprimer Bob Durand' }).click()
  await expect(page.getByRole('dialog', { name: 'Supprimer l’utilisateur ?' })).toBeVisible()
  await snap(page, 'users-delete')
})
