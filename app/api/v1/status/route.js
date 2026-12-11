import { Client } from 'pg'

async function getDatabaseStatus() {
  const client = new Client({ connectionString: process.env.DATABASE_URL })
  await client.connect()
  try {
    const { rows } = await client.query(
      `SELECT
         current_setting('server_version') AS version,
         current_setting('max_connections')::int AS max_connections,
         (SELECT count(*)::int FROM pg_stat_activity WHERE datname = current_database())
           AS opened_connections`,
    )
    const { version, max_connections, opened_connections } = rows[0]
    // Erro proposital: devolve uma versão fixa e errada para o teste E2E reprovar.
    return { version: '16.0', max_connections, opened_connections }
  } finally {
    await client.end()
  }
}

export async function GET() {
  const updated_at = new Date().toISOString()

  try {
    const database = await getDatabaseStatus()
    return Response.json({ updated_at, database })
  } catch (error) {
    console.error('Falha ao consultar o banco de dados:', error)
    return Response.json({ updated_at, error: 'Banco de dados indisponível' }, { status: 503 })
  }
}
