import { expect, test } from '@playwright/test'
import { demoPassword } from './backend'
import { goTo, loginAsDemo } from './helpers'

test('redirige vers la connexion sans être connecté', async ({ page }) => {
  await page.goto('/glossary')
  await expect(page).toHaveURL('/login')
})

test('refuse un mauvais mot de passe', async ({ page }) => {
  await page.goto('/login')
  await page.getByLabel('Email').fill('alice@example.com')
  await page.getByLabel('Mot de passe').fill('mauvais')
  await page.getByRole('button', { name: 'Se connecter' }).click()
  await expect(page.getByRole('alert')).toBeVisible()
  await expect(page).toHaveURL('/login')
})

test('pré-remplit le formulaire avec un compte de démonstration', async ({ page }) => {
  await page.goto('/login')
  await page.getByRole('row', { name: /bob@example.com/ }).getByRole('button', { name: 'Utiliser' }).click()
  await expect(page.getByLabel('Email')).toHaveValue('bob@example.com')
  await expect(page.getByLabel('Mot de passe')).toHaveValue(demoPassword('bob@example.com'))
})

test('connexion puis déconnexion', async ({ page }) => {
  await loginAsDemo(page, 'alice@example.com')
  await expect(page).toHaveURL('/')
  await expect(page.getByText('Alice Martin')).toBeVisible()
  await page.getByRole('button', { name: 'Déconnexion' }).click()
  await expect(page).toHaveURL('/login')
})

test('la page Manques est réservée aux administrateurs', async ({ page }) => {
  await loginAsDemo(page, 'alice@example.com')
  await expect(page.getByRole('link', { name: 'Manques' })).toHaveCount(0)
  await page.getByRole('button', { name: 'Déconnexion' }).click()

  await loginAsDemo(page, 'admin@example.com')
  await goTo(page, 'Manques')
  await expect(page.getByRole('heading', { name: 'Recherches sans résultat' })).toBeVisible()
  await expect(page.getByRole('cell', { name: 'OKR' })).toBeVisible()
})
