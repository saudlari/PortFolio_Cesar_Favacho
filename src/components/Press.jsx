import { useMemo, useState } from 'react'
import { appearances } from '../data/appearances.js'
import { Icon } from './Icon.jsx'

const filters = [
  { id: 'destaques', label: 'Destaques' },
  { id: 'terra-da-gente', label: 'G1 Terra da Gente' },
  { id: 'tv-video', label: 'TV & Vídeo' },
  { id: 'imprensa', label: 'Imprensa Geral' },
  { id: 'todas', label: `Todas (${appearances.length})` },
]

const chipBase = 'inline-flex items-center gap-1.5 px-4 py-2 rounded-full border-2 border-ink transition-colors'
const chipOn = `${chipBase} bg-ink text-lime`
const chipOff = `${chipBase} bg-paper-card text-ink hover:bg-lime`

export function Press() {
  const [filter, setFilter] = useState('destaques')

  const items = useMemo(() => {
    if (filter === 'destaques') return appearances.filter((item) => item.featured)
    if (filter === 'todas') return appearances
    return appearances.filter((item) => item.category === filter)
  }, [filter])

  return (
    <section id="imprensa" aria-labelledby="press-title" className="max-w-7xl mx-auto px-5 md:px-10 pt-10 pb-20 flex flex-col gap-8">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b-2 border-ink pb-5">
        <div className="flex flex-col gap-2">
          <span className="font-label text-label-sm uppercase text-forest">Imprensa, TV &amp; Vídeos</span>
          <h2 id="press-title" className="font-headline text-headline-lg-mobile md:text-headline-lg text-ink">
            Participações e reportagens
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2.5" role="group" aria-label="Filtrar participações por categoria">
          {filters.map((option) => {
            const selected = filter === option.id
            return (
              <button
                key={option.id}
                type="button"
                aria-pressed={selected}
                className={selected ? chipOn : chipOff}
                onClick={() => setFilter(option.id)}
              >
                <span className="font-label text-label-sm uppercase">{option.label}</span>
              </button>
            )
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
        {items.map((item) => (
          <article
            key={item.url}
            className="rounded-xl bg-paper-card border-2 border-ink p-5 md:p-6 shadow-collage flex flex-col justify-between gap-4"
          >
            <div className="flex flex-col gap-3">
              {item.image ? (
                <div className="w-full h-48 rounded-lg overflow-hidden border-2 border-ink bg-paper-warm">
                  <img src={item.image} alt={item.imageAlt} className="w-full h-full object-cover object-center" />
                </div>
              ) : null}
              <span className="font-label text-label-sm uppercase text-terracotta tabular-nums">
                {item.date} · {item.source}
              </span>
              <h3 className="font-headline text-headline-md text-ink text-balance">{item.title}</h3>
              <p className="font-body text-body-md text-ink-muted text-pretty max-w-prose">{item.summary}</p>
            </div>
            <div className="pt-1">
              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-paper-warm text-ink border-2 border-ink hover:bg-lime transition-colors"
              >
                <span className="font-label text-label-sm uppercase">{item.actionLabel}</span>
                <Icon name="arrow_outward" className="text-[16px]" />
              </a>
            </div>
          </article>
        ))}
      </div>

      {filter === 'destaques' ? (
        <div className="flex justify-center pt-4">
          <button
            type="button"
            className="inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full bg-lime text-ink border-2 border-ink shadow-collage hover:bg-ink hover:text-lime transition-colors"
            onClick={() => setFilter('todas')}
          >
            <span className="font-label text-label-sm uppercase">Ver todas as {appearances.length} participações</span>
            <Icon name="expand_more" className="text-[18px]" />
          </button>
        </div>
      ) : null}
    </section>
  )
}
