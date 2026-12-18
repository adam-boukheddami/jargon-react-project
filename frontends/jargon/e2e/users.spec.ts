import { expect, test } from '@playwright/test'
import { loginAsDemo, openUsers, signIn } from './helpers'

const unique = () => `${Date.now().toString(36)}${test.info().workerIndex}`

test('créer, modifier, désactiver puis supprimer un utilisateur', async ({ page }) => {
  const id = unique()
  const email = `e2e-${id}@example.com`
  await loginAsDemo(page, 'admin@example.com')
  await openUsers(page)

  await page.getByRole('button', { name: 'Nouvel utilisateur' }).click()
  const form = page.getByRole('dialog', { name: 'Nouvel utilisateur' })
  await form.getByLabel('Nom affiché').fill(`Test ${id}`)
  await form.getByLabel('Email').fill(email)
  await form.getByLabel('Mot de passe initial').fill('motdepasse123')
  await form.getByRole('button', { name: 'Créer' }).click()
  await expect(form).toBeHidden()
  await expect(page.getByRole('status')).toHaveText(`Test ${id} a été créé.`)

  await page.getByLabel('Rechercher un utilisateur').fill(email)
  const row = page.getByRole('row', { name: new RegExp(email) })
  await expect(row).toContainText('utilisateur')
  await expect(row).toContainText('actif')

  await row.getByRole('button', { name: /^Modifier/ }).click()
  const edit = page.getByRole('dialog', { name: 'Modifier un utilisateur' })
  await edit.getByLabel('Nom affiché').fill(`Renommé ${id}`)
  await edit.getByRole('checkbox', { name: 'Compte actif' }).uncheck()
  await edit.getByRole('button', { name: 'Enregistrer' }).click()
  await expect(edit).toBeHidden()
  await expect(row).toContainText(`Renommé ${id}`)
  await expect(row).toContainText('désactivé')

  await row.getByRole('button', { name: /^Supprimer/ }).click()
  const confirm = page.getByRole('dialog', { name: 'Supprimer l’utilisateur ?' })
  await expect(confirm).toContainText(email)
  await confirm.getByRole('button', { name: 'Annuler' }).click()
  await expect(confirm).toBeHidden()
  await expect(row).toBeVisible()

  await row.getByRole('button', { name: /^Supprimer/ }).click()
  await confirm.getByRole('button', { name: 'Supprimer' }).click()
  await expect(confirm).toBeHidden()
  await expect(page.getByRole('status')).toHaveText(`Renommé ${id} a été supprimé.`)
  await expect(page.getByText('Aucun utilisateur ne correspond à cette recherche.')).toBeVisible()
})

test('un compte désactivé ne peut plus se connecter', async ({ page }) => {
  const id = unique()
  const email = `off-${id}@example.com`
  await loginAsDemo(page, 'admin@example.com')
  await openUsers(page)
  await page.getByRole('button', { name: 'Nouvel utilisateur' }).click()
  const form = page.getByRole('dialog', { name: 'Nouvel utilisateur' })
  await form.getByLabel('Nom affiché').fill(`Off ${id}`)
  await form.getByLabel('Email').fill(email)
  await form.getByLabel('Mot de passe initial').fill('motdepasse123')
  await form.getByRole('button', { name: 'Créer' }).click()
  await expect(form).toBeHidden()

  await page.getByLabel('Rechercher un utilisateur').fill(email)
  const row = page.getByRole('row', { name: new RegExp(email) })
  await row.getByRole('button', { name: /^Modifier/ }).click()
  await page.getByRole('checkbox', { name: 'Compte actif' }).uncheck()
  await page.getByRole('button', { name: 'Enregistrer' }).click()
  await expect(row).toContainText('désactivé')
  await page.getByRole('button', { name: 'Déconnexion' }).click()

  await page.getByLabel('Email').fill(email)
  await page.getByLabel('Mot de passe').fill('motdepasse123')
  await page.getByRole('button', { name: 'Se connecter' }).click()
  await expect(page.getByRole('alert')).toBeVisible()
  await expect(page).toHaveURL('/login')

  await signIn(page, 'admin@example.com', 'change-me')
  await openUsers(page)
  await page.getByLabel('Rechercher un utilisateur').fill(email)
  await row.getByRole('button', { name: /^Supprimer/ }).click()
  await page.getByRole('dialog').getByRole('button', { name: 'Supprimer' }).click()
  await expect(row).toHaveCount(0)
})

test('email déjà utilisé : erreur dans le formulaire', async ({ page }) => {
  await loginAsDemo(page, 'admin@example.com')
  await openUsers(page)
  await page.getByRole('button', { name: 'Nouvel utilisateur' }).click()
  const form = page.getByRole('dialog', { name: 'Nouvel utilisateur' })
  await form.getByLabel('Nom affiché').fill('Doublon')
  await form.getByLabel('Email').fill('alice@example.com')
  await form.getByLabel('Mot de passe initial').fill('motdepasse123')
  await form.getByRole('button', { name: 'Créer' }).click()
  await expect(form.getByRole('alert')).toHaveText('Cet email est déjà utilisé')
  await page.keyboard.press('Escape')
  await expect(form).toBeHidden()
})

test('dernier administrateur : la suppression refusée est expliquée', async ({ page }) => {
  await loginAsDemo(page, 'admin@example.com')
  await page.route('**/api/users/*', (route) =>
    route.request().method() === 'DELETE'
      ? route.fulfill({
          status: 409,
          json: { timestamp: '', status: 409, code: 'LAST_ADMIN_REQUIRED', message: "L'application doit conserver au moins un administrateur actif", path: '/api/users' },
        })
      : route.fallback(),
  )
  await openUsers(page)
  await page.getByLabel('Rechercher un utilisateur').fill('bob@example.com')
  await page.getByRole('button', { name: 'Supprimer Bob Durand' }).click()
  const confirm = page.getByRole('dialog', { name: 'Supprimer l’utilisateur ?' })
  await confirm.getByRole('button', { name: 'Supprimer' }).click()
  await expect(confirm.getByRole('alert')).toHaveText("L'application doit conserver au moins un administrateur actif")
  await expect(confirm.getByRole('button', { name: 'Supprimer' })).toBeEnabled()
})

test('son propre compte ne peut être ni supprimé ni rétrogradé', async ({ page }) => {
  await loginAsDemo(page, 'admin@example.com')
  await openUsers(page)
  await page.getByLabel('Rechercher un utilisateur').fill('admin@example.com')
  await expect(page.getByRole('button', { name: /^Supprimer Admin/ })).toBeDisabled()
  await page.getByRole('button', { name: /^Modifier Admin/ }).click()
  await expect(page.getByLabel('Rôle')).toBeDisabled()
  await expect(page.getByRole('checkbox', { name: 'Compte actif' })).toBeDisabled()
})

test('la gestion des utilisateurs est réservée aux administrateurs', async ({ page }) => {
  await loginAsDemo(page, 'alice@example.com')
  await expect(page.getByRole('link', { name: /gérer les utilisateurs/ })).toHaveCount(0)
  await page.goto('/users')
  await expect(page).toHaveURL('/')
})
