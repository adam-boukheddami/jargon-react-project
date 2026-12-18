import { defineConfig, devices } from '@playwright/test'

const BACKEND_FRONT = 'http://localhost:5149'
const MOCK_FRONT = 'http://localhost:5199'

export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  reporter: 'list',
  snapshotPathTemplate: '{testDir}/{testFilePath}-snapshots/{arg}-chromium-{platform}{ext}',
  use: {
    trace: 'on-first-retry',
  },
  projects: [
    {
      name: 'seed',
      testMatch: /seed\.setup\.ts/,
    },
    {
      name: 'backend',
      testMatch: /(auth|search|contribution|session|users)\.spec\.ts/,
      dependencies: ['seed'],
      use: { ...devices['Desktop Chrome'], baseURL: BACKEND_FRONT },
    },
    {
      name: 'resilience',
      testMatch: /resilience\.spec\.ts/,
      dependencies: ['backend'],
      use: { ...devices['Desktop Chrome'], baseURL: BACKEND_FRONT },
    },
    {
      name: 'mock',
      testMatch: /visual\.spec\.ts/,
      use: { ...devices['Desktop Chrome'], baseURL: MOCK_FRONT },
    },
  ],
  webServer: [
    {
      command: 'npm run dev',
      url: BACKEND_FRONT,
      reuseExistingServer: !process.env.CI,
    },
    {
      command: 'npm run dev -- --port 5199 --strictPort',
      url: MOCK_FRONT,
      env: { VITE_API_MODE: 'mock' },
      reuseExistingServer: !process.env.CI,
    },
  ],
})
