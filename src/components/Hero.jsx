import { Icon } from './Icon.jsx'

const socials = [
  { name: 'Instagram', href: 'https://www.instagram.com/cesarfavacho/', count: '31,4 mil', label: 'seguidores' },
  { name: 'TikTok', href: 'https://www.tiktok.com/@cesarfavacho', count: '309,4 mil', label: 'seguidores' },
  { name: 'YouTube', href: 'https://www.youtube.com/cesarfavacho', count: '5,72 mil', label: 'inscritos' },
  { name: 'X (Twitter)', href: 'https://x.com/CesarFavacho', count: '87,9 mil', label: 'seguidores' },
]

export function Hero() {
  return (
    <section
      id="sobre"
      aria-labelledby="hero-statement"
      className="max-w-7xl mx-auto px-5 md:px-10 pt-10 pb-14 md:pt-16 md:pb-20 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center"
    >
      <div className="lg:col-span-7 flex flex-col gap-6">
        <div className="flex flex-wrap items-center gap-3">
          <span className="font-label text-label-sm uppercase bg-lime text-ink border-2 border-ink px-3.5 py-1 rounded-full shadow-collage">
            Divulgador Científico
          </span>
          <span className="font-label text-label-sm uppercase bg-paper-card text-ink border-2 border-ink px-3.5 py-1 rounded-full">
            Biólogo · Entomólogo
          </span>
        </div>

        <h1 id="hero-statement" className="font-display text-display-lg-mobile md:text-display-lg text-ink text-balance">
          Histórias para aproximar a biologia das pessoas.
        </h1>

        <p className="font-body text-body-lg text-ink-muted text-pretty max-w-prose">
          César Favacho é divulgador científico, biólogo e entomólogo. Une pesquisa, fotografia macro e storytelling em vídeos que aproximam a ciência da realidade das pessoas — transformando o universo dos insetos em histórias acessíveis nas redes e na imprensa.
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 pt-2">
          {socials.map((social) => (
            <a
              key={social.name}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-xl bg-paper-card border-2 border-ink p-3.5 flex flex-col gap-1 shadow-collage hover:bg-lime transition-colors"
            >
              <span className="font-label text-label-sm uppercase text-ink-muted group-hover:text-ink flex items-center justify-between gap-1">
                <span>{social.name}</span>
                <Icon name="arrow_outward" className="text-[14px]" />
              </span>
              <span className="font-headline text-headline-md text-ink tabular-nums">{social.count}</span>
              <span className="font-label text-label-sm text-ink-muted group-hover:text-ink">{social.label}</span>
            </a>
          ))}
        </div>
      </div>

      <div className="lg:col-span-5 relative py-4 px-2">
        <div className="relative rounded-2xl border-2 border-ink bg-paper-warm collage-grid-bg p-5 sm:p-7 shadow-collage-lg">
          <div className="inline-flex items-center gap-1.5 bg-terracotta text-paper border-2 border-ink px-3 py-1 rounded-full shadow-collage -rotate-2 mb-4">
            <Icon name="videocam" className="text-[14px]" />
            <span className="font-label text-label-sm uppercase">@cesarfavacho</span>
          </div>

          <figure className="relative bg-paper-card border-2 border-ink p-2.5 pb-4 rounded-xl shadow-collage-lg -rotate-2">
            <img
              src="/fotos/campo.webp"
              alt="Retrato de César Favacho em campo"
              className="w-full aspect-[4/3] object-cover object-center rounded-lg border border-ink"
            />
            <figcaption className="pt-3 px-1 flex items-center justify-between gap-2">
              <span className="font-label text-label-sm uppercase text-ink">FIG. 01 · EM CAMPO</span>
              <span className="font-label text-label-sm text-ink-muted">BELÉM / BR</span>
            </figcaption>
          </figure>

          <div className="hidden sm:block absolute bottom-16 -left-7 w-28 h-28 rounded-full overflow-hidden border-2 border-ink bg-paper-card shadow-collage rotate-3">
            <img src="/fotos/mantis-macro.webp" alt="Macro de louva-a-deus (Mantodea)" className="w-full h-full object-cover" />
          </div>

          <div className="hidden sm:block absolute top-12 -right-5 w-36 bg-paper-card border-2 border-ink p-1.5 rounded-lg shadow-collage rotate-3">
            <img
              src="/fotos/pacoca.webp"
              alt="Formigas em estudo macro"
              className="w-full h-20 object-cover rounded border border-ink"
            />
            <span className="block pt-1 font-label text-label-sm text-ink text-center">STORYTELLING</span>
          </div>
        </div>
      </div>
    </section>
  )
}
