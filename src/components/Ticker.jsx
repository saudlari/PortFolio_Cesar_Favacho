const items = [
  '01 · Divulgação Científica',
  '02 · Vídeos & Storytelling',
  '03 · Fotografia Macro',
  '04 · Taxonomia de Mantodea',
  '05 · Imprensa & TV',
]

export function Ticker() {
  return (
    <div className="w-full bg-ink text-lime border-y-2 border-ink py-3 px-5 overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4 font-label text-label-sm uppercase">
        {items.map((item) => (
          <span key={item}>{item}</span>
        ))}
      </div>
    </div>
  )
}
