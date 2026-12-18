import { test as setup } from '@playwright/test'
import { seed } from './seed.ts'

setup('données de démonstration dans le backend', async () => {
  await seed()
})
