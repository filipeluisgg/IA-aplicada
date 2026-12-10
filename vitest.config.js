import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    environment: 'node',
    include: ['tests/**/*.test.js'],
    globalSetup: ['tests/global-setup.js'],
    // O build roda no globalSetup; o timeout dos testes só cobre as requisições.
    testTimeout: 15_000,
    hookTimeout: 180_000,
  },
})
