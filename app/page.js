import Confetti from './confetti'

const TABNEWS_URL = 'https://www.tabnews.com.br'

async function getTotalConteudos() {
  try {
    const res = await fetch(`${TABNEWS_URL}/api/v1/contents?strategy=new&per_page=1`, {
      next: { revalidate: 300 },
      signal: AbortSignal.timeout(3000),
    })
    if (!res.ok) return null
    const total = Number(res.headers.get('x-pagination-total-rows'))
    return Number.isFinite(total) ? total : null
  } catch {
    return null
  }
}

export default async function Page() {
  const total = await getTotalConteudos()

  return (
    <main
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '1.5rem',
        padding: '2rem',
        textAlign: 'center',
        fontFamily: 'system-ui, sans-serif',
      }}
    >
      <Confetti />
      <p>Em construção</p>
      <h1 style={{ maxWidth: '40ch', fontSize: '1.75rem', lineHeight: 1.3 }}>
        Nesse exato momento, estou construindo um lugar na internet, onde quem trabalha com
        tecnologia possa consumir conteúdos com valor concreto.
      </h1>
      <p>
        {total === null
          ? 'Não foi possível carregar o total de conteúdos do TabNews agora.'
          : `Conteúdos publicados no TabNews: ${total.toLocaleString('pt-BR')}`}
      </p>
      <a href={TABNEWS_URL} target="_blank" rel="noopener noreferrer">
        Visitar o TabNews
      </a>
    </main>
  )
}
