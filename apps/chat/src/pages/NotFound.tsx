import { Link } from 'react-router-dom'
import { Container } from '@/components/common'

export function NotFound() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <Container size="small">
        <div className="text-center">
          <h1 className="mb-4 font-heading text-6xl font-bold text-foreground">
            404
          </h1>
          <h2 className="mb-4 font-heading text-2xl font-bold text-foreground">
            Pagina niet gevonden
          </h2>
          <p className="mb-8 text-foreground-secondary">
            De pagina die je zoekt bestaat niet of is verplaatst.
          </p>
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-full bg-primary px-6 py-3 font-medium text-primary-foreground transition-colors hover:bg-[#0a3d6b]"
          >
            Terug naar home
          </Link>
        </div>
      </Container>
    </div>
  )
}
