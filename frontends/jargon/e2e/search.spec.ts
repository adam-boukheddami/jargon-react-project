import { expect, test } from '@playwright/test'
import { demoPassword } from './backend'
import { goTo, loginAsDemo } from './helpers'

test.beforeEach(async ({ page }) => {
  await loginAsDemo(page, 'bob@example.com')
})

test('autocomplétion au clavier jusqu’à la fiche du terme', async ({ page }) => {
  const input = page.getByRole('combobox', { name: 'Rechercher un terme' })
  await input.fill('me')
  await expect(page.getByRole('option', { name: /MEP/ })).toBeVisible()
  await expect(input).toHaveAttribute('aria-expanded', 'true')

  await input.press('ArrowDown')
  await expect(page.getByRole('option', { name: /MEP/ })).toHaveAttribute('aria-selected', 'true')
  await input.press('Enter')

  await expect(page).toHaveURL(/\/terms\/[\w-]+$/)
  await expect(page.getByRole('heading', { name: /MEP/ })).toContainText('Mise en production')
})

test('Échap ferme la liste de suggestions', async ({ page }) => {
  const input = page.getByRole('combobox', { name: 'Rechercher un terme' })
  await input.fill('po')
  await expect(page.getByRole('listbox')).toBeVisible()
  await input.press('Escape')
  await expect(page.getByRole('listbox')).toBeHidden()
})

test('recherche sans résultat : proposition du terme', async ({ page }) => {
  await page.getByRole('combobox', { name: 'Rechercher un terme' }).fill('zzz')
  await expect(page.getByText('Aucun terme publié ne commence par « zzz »')).toBeVisible()
  await page.getByRole('button', { name: 'Proposer « zzz »' }).click()
  await expect(page).toHaveURL('/propose?term=zzz')
  await expect(page.getByLabel('Terme', { exact: true })).toHaveValue('zzz')
})

test('glossaire filtré par lettre', async ({ page }) => {
  await goTo(page, 'Glossaire A–Z')
  await page.getByRole('button', { name: 'R', exact: true }).click()
  await expect(page.getByRole('link', { name: 'RACI' })).toBeVisible()
  await expect(page.getByRole('link', { name: 'MEP' })).toHaveCount(0)
})
