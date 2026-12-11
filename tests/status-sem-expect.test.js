import { inject, test } from 'vitest'

const baseUrl = inject('baseUrl')

// Erro proposital: teste sem nenhum expect, para o ESLint (vitest/expect-expect) reprovar.
test('/api/v1/status responde', async () => {
  await fetch(`${baseUrl}/api/v1/status`)
})
