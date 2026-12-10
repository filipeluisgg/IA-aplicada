import { describe, expect, inject, test } from 'vitest'

const baseUrl = inject('baseUrl')

describe('site em produção', () => {
  test('a home retorna 200 e mostra "Em construção"', async () => {
    const res = await fetch(baseUrl)
    expect(res.status).toBe(200)
    expect(await res.text()).toContain('Em construção')
  })

  test('um endereço que não existe retorna 404', async () => {
    const res = await fetch(`${baseUrl}/endereco-que-nao-existe`)
    expect(res.status).toBe(404)
  })
})
