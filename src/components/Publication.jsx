import { Icon } from './Icon.jsx'

export function Publication() {
  return (
    <section id="publicacao" aria-labelledby="chapter-title" className="max-w-7xl mx-auto px-5 md:px-10 py-14 md:py-20">
      <div className="rounded-2xl bg-forest text-paper border-2 border-ink shadow-collage-lg p-6 md:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        <div className="lg:col-span-5 relative">
          <div className="bg-paper-card p-2.5 rounded-xl border-2 border-ink shadow-collage-lime -rotate-2">
            <img
              src="/fotos/mantis-macro.webp"
              alt="Retrato macro de louva-a-deus (Mantodea) por César Favacho"
              className="w-full aspect-[4/5] object-cover rounded-lg border border-ink"
            />
          </div>
        </div>

        <div className="lg:col-span-7 flex flex-col gap-5">
          <div className="inline-flex">
            <span className="font-label text-label-sm uppercase bg-lime text-ink border-2 border-ink px-3.5 py-1 rounded-full">
              Publicação Acadêmica · Capítulo 22
            </span>
          </div>

          <h2 id="chapter-title" className="font-headline text-headline-lg-mobile md:text-headline-lg text-paper text-balance">
            Mantodea (louva-a-deus) — Insetos do Brasil: Diversidade e Taxonomia
            <a href="https://www.gov.br/inpa/pt-br/sites/incts/biodossel/publicacoes/insetos-do-brasil-diversidade-e-taxonomia" target="_blank" rel="noopener noreferrer"></a>
          </h2>

          <p className="font-body text-body-lg text-cream text-pretty max-w-prose">
            Além da produção audiovisual, César Favacho é coautor do capítulo dedicado à ordem Mantodea na obra de referência nacional sobre a diversidade, morfologia e taxonomia dos insetos do Brasil.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href="https://www.flickr.com/people/mantodea/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-lime text-ink border-2 border-ink shadow-collage hover:bg-paper transition-colors"
            >
              <span className="font-label text-label-sm uppercase">Galeria no Flickr</span>
              <Icon name="arrow_outward" className="text-[18px]" />
            </a>
            <a
              href="https://busca-cv-lattes.cnpq.br/curriculo/6056871547484131"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-paper text-ink border-2 border-ink shadow-collage hover:bg-terracotta hover:text-paper transition-colors"
            >
              <span className="font-label text-label-sm uppercase">Currículo Lattes</span>
              <Icon name="arrow_outward" className="text-[18px]" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
