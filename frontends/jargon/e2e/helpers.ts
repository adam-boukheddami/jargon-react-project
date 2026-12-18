import { expect, type Page } from '@playwright/test'
import { demoPassword } from './backend'

export async function signIn(page: Page, email: string, password: string) {
  await page.getByLabel('Email').fill(email)
  await page.getByLabel('Mot de passe').fill(password)
  await page.getByRole('button', { name: 'Se connecter' }).click()
  await expect(page.getByRole('button', { name: 'Déconnexion' })).toBeVisible()
}

export async function loginAs(page: Page, email: string, password: string) {
  await page.goto('/login')
  await signIn(page, email, password)
}

export async function logout(page: Page) {
  await page.getByRole('button', { name: 'Déconnexion' }).click()
  await expect(page).toHaveURL('/login')
}

export async function goTo(page: Page, link: string) {
  await page.getByRole('navigation').getByRole('link', { name: link }).click()
}

export async function publishTerms(page: Page, names: string[]) {
  await loginAs(page, 'alice@example.com', 'alice123')
  for (const name of names) {
    await goTo(page, 'Proposer un terme')
    await page.getByLabel('Terme', { exact: true }).fill(name)
    await page.getByLabel('Définition').fill(`Définition de ${name}`)
    await page.getByRole('button', { name: 'Proposer' }).click()
    await expect(page).toHaveURL('/mine')
  }
  await logout(page)
  await signIn(page, 'mod@example.com', 'mod123')
  await goTo(page, 'Modération')
  for (const name of names) {
    const card = page.getByRole('article').filter({ hasText: `Définition de ${name}` })
    await card.getByRole('button', { name: 'Publier' }).click()
    await expect(card).toHaveCount(0)
  }
}

export async function loginAsDemo(page: Page, email: string) {
  await loginAs(page, email, demoPassword(email))
}

export async function openUsers(page: Page) {
  await page.getByRole('link', { name: 'Gérer les utilisateurs' }).click()
}
