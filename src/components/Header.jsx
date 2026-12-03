import { Icon } from './Icon.jsx'

const links = [
  { href: '#sobre', label: 'Sobre' },
  { href: '#publicacao', label: 'Publicação' },
  { href: '#galeria', label: 'Fotografia' },
  { href: '#imprensa', label: 'Na Mídia' },
]

export function Header() {
  return (
    <header className="w-full sticky top-0 z-30 bg-paper border-b-2 border-ink">
      <div className="max-w-7xl mx-auto px-5 md:px-10 py-3.5 flex items-center justify-between gap-4">
        <a href="#topo" className="inline-flex items-center shrink-0" aria-label="César Favacho — Início">
          <img src="/assinatura-preta.png" alt="Assinatura César Favacho" className="h-7 md:h-8 w-auto object-contain" />
        </a>

        <nav aria-label="Navegação principal" className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-label text-label-sm uppercase text-ink hover:text-forest transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href="#contato"
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-lime text-ink border-2 border-ink shadow-collage hover:bg-ink hover:text-lime transition-colors shrink-0"
        >
          <span className="font-label text-label-sm uppercase">Contato</span>
          <Icon name="arrow_downward" className="text-[16px]" />
        </a>
      </div>
    </header>
  )
}
