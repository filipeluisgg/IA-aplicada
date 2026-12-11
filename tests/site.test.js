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

  test('/api/v1/status retorna a data/hora atual e os dados do banco', async () => {
    const before = Date.now()
    const res = await fetch(`${baseUrl}/api/v1/status`)
    const body = await res.json()
    const after = Date.now()

    expect(res.status).toBe(200)
    expect(res.headers.get('content-type')).toContain('application/json')

    const { updated_at: updatedAt, database } = body
    expect(new Date(updatedAt).toISOString()).toBe(updatedAt)
    expect(new Date(updatedAt).getTime()).toBeGreaterThanOrEqual(before - 1000)
    expect(new Date(updatedAt).getTime()).toBeLessThanOrEqual(after + 1000)

    expect(database.version).toMatch(/^19\./)
    expect(database.max_connections).toBeGreaterThan(0)
    expect(database.opened_connections).toBeGreaterThanOrEqual(1)
    expect(database.opened_connections).toBeLessThanOrEqual(database.max_connections)
  })
})
