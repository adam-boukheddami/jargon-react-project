import { expect, type Page } from '@playwright/test'

/**
 * Se connecte avec un compte de démonstration.
 * L'utilisateur est gardé en mémoire : après la connexion, naviguer avec les liens
 * de l'en-tête plutôt qu'avec page.goto (qui recharge l'application).
 */
export async function loginAs(page: Page, email: string, password: string) {
  await page.goto('/login')
  await page.getByLabel('Email').fill(email)
  await page.getByLabel('Mot de passe').fill(password)
  await page.getByRole('button', { name: 'Se connecter' }).click()
  await expect(page.getByRole('button', { name: 'Déconnexion' })).toBeVisible()
}

export async function goTo(page: Page, link: string) {
  await page.getByRole('navigation').getByRole('link', { name: link }).click()
}
