import { Icon } from './Icon.jsx'

const photos = [
  {
    src: '/fotos/mantis-campo.webp',
    alt: 'Louva-a-deus (Mantodea) fotografado por César Favacho',
    caption: 'Mantodea · Campo',
    index: '01',
    rotate: '-rotate-1',
  },
  {
    src: '/fotos/aranha.webp',
    alt: 'Aranha em fundo claro (Araneae) por César Favacho',
    caption: 'Araneae · Macro',
    index: '02',
    rotate: 'rotate-1',
  },
  {
    src: '/fotos/besouro.webp',
    alt: 'Sequência de voo de besouro (Coleoptera) por César Favacho',
    caption: 'Coleoptera · Voo',
    index: '03',
    rotate: '-rotate-1',
  },
  {
    src: '/fotos/escamas.webp',
    alt: 'Detalhe macro de escamas de mariposa por César Favacho',
    caption: 'Lepidoptera · Escamas',
    index: '04',
    rotate: 'rotate-2',
  },
]

export function Gallery() {
  return (
    <section id="galeria" aria-labelledby="gallery-title" className="max-w-7xl mx-auto px-5 md:px-10 py-10 md:py-16 flex flex-col gap-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b-2 border-ink pb-5">
        <div className="flex flex-col gap-2">
          <span className="font-label text-label-sm uppercase text-terracotta">Fotografia Científica &amp; Macro</span>
          <h2 id="gallery-title" className="font-headline text-headline-lg-mobile md:text-headline-lg text-ink">
            Olhar de perto sobre a biodiversidade
          </h2>
        </div>

        <a
          href="https://www.flickr.com/photos/mantodea/page8/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 self-start md:self-auto px-5 py-2.5 rounded-full bg-paper-card text-ink border-2 border-ink shadow-collage hover:bg-lime transition-colors"
        >
          <span className="font-label text-label-sm uppercase">Acervo completo no Flickr</span>
          <Icon name="arrow_outward" className="text-[16px]" />
        </a>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">
        {photos.map((photo) => (
          <figure
            key={photo.index}
            className={`bg-paper-card border-2 border-ink p-3 rounded-xl shadow-collage ${photo.rotate} flex flex-col gap-3`}
          >
            <img src={photo.src} alt={photo.alt} className="w-full aspect-square object-cover rounded-lg border border-ink" />
            <figcaption className="flex items-center justify-between gap-2">
              <span className="font-label text-label-sm text-ink">{photo.caption}</span>
              <span className="font-label text-label-sm text-ink-muted">{photo.index}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}
