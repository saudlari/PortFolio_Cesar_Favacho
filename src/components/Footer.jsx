import { useEffect } from 'react'
import { Icon } from './Icon.jsx'

export function Footer() {
  useEffect(() => {
    if (document.querySelector('script[data-carbon-badge]')) return
    const script = document.createElement('script')
    script.src = 'https://unpkg.com/website-carbon-badges@1.1.3/b.min.js'
    script.defer = true
    script.dataset.carbonBadge = 'true'
    document.body.appendChild(script)
  }, [])

  return (
    <footer id="contato" className="w-full bg-ink text-paper border-t-2 border-ink">
      <div className="max-w-7xl mx-auto px-5 md:px-10 py-14 grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
        <div className="md:col-span-5 flex flex-col gap-5 items-start">
          <img src="/assinatura-branca.png" alt="Assinatura César Favacho em branco" className="h-8 md:h-9 w-auto object-contain" />
          <p className="font-body text-body-md text-paper-warm max-w-sm">
            Divulgação científica, storytelling em vídeo, palestras e consultoria em entomologia para aproximar a ciência das pessoas.
          </p>
          <div className="flex flex-col gap-2.5 pt-1">
            <a href="mailto:cesarfavacho@gmail.com" className="inline-flex items-center gap-2 font-label text-label-lg text-paper hover:text-lime transition-colors">
              <Icon name="mail" className="text-[18px] text-lime" />
              <span>cesarfavacho@gmail.com</span>
            </a>
            <a href="tel:+5591983152683" className="inline-flex items-center gap-2 font-label text-label-lg text-paper hover:text-lime transition-colors tabular-nums">
              <Icon name="call" className="text-[18px] text-lime" />
              <span>(91) 98315-2683</span>
            </a>
            <span className="inline-flex items-center gap-2 font-label text-label-lg text-paper-warm">
              <Icon name="alternate_email" className="text-[18px] text-lime" />
              <span>@cesarfavacho em todas as redes</span>
            </span>
          </div>
          <p className="font-label text-label-sm text-paper-warm tabular-nums pt-2">Copyright © 2026 César Favacho</p>
        </div>

        <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
          <div className="flex flex-col gap-3">
            <span className="font-label text-label-sm text-lime uppercase">Redes (@cesarfavacho)</span>
            <a href="https://www.instagram.com/cesarfavacho/" target="_blank" rel="noopener noreferrer" className="font-label text-label-lg text-paper hover:text-lime transition-colors">Instagram</a>
            <a href="https://www.tiktok.com/@cesarfavacho" target="_blank" rel="noopener noreferrer" className="font-label text-label-lg text-paper hover:text-lime transition-colors">TikTok</a>
            <a href="https://x.com/CesarFavacho" target="_blank" rel="noopener noreferrer" className="font-label text-label-lg text-paper hover:text-lime transition-colors">X (Twitter)</a>
          </div>
          <div className="flex flex-col gap-3">
            <span className="font-label text-label-sm text-lime uppercase">Acervo &amp; Vídeo</span>
            <a href="https://www.youtube.com/cesarfavacho" target="_blank" rel="noopener noreferrer" className="font-label text-label-lg text-paper hover:text-lime transition-colors">YouTube</a>
            <a href="https://www.flickr.com/photos/mantodea/page8/" target="_blank" rel="noopener noreferrer" className="font-label text-label-lg text-paper hover:text-lime transition-colors">Flickr · Mantodea</a>
          </div>
          <div className="flex flex-col gap-3">
            <span className="font-label text-label-sm text-lime uppercase">Acadêmico</span>
            <a href="https://busca-cv-lattes.cnpq.br/curriculo/6056871547484131" target="_blank" rel="noopener noreferrer" className="font-label text-label-lg text-paper hover:text-lime transition-colors">Currículo Lattes</a>
            <span className="font-body text-body-md text-paper-warm">Insetos do Brasil: Diversidade e Taxonomia (Cap. 22 · Mantodea)</span>
            <a href="https://www.gov.br/inpa/pt-br/sites/incts/biodossel/publicacoes/insetos-do-brasil-diversidade-e-taxonomia" target="_blank" rel="noopener noreferrer" className="font-label text-label-lg text-paper hover:text-lime transition-colors">ResearchGate</a>
          </div>
        </div>
      </div>

      <div className="border-t border-paper-warm/20">
        <div className="max-w-7xl mx-auto px-5 md:px-10 py-5 flex flex-wrap items-center justify-between gap-4">
          <p className="inline-flex items-center gap-1.5 font-label text-label-sm text-paper-warm">
            <span>Feito com</span>
            <Icon name="favorite" className="text-[16px] text-lime" label="amor" />
            <span>à natureza por</span>
            <a href="https://iwalab.site" target="_blank" rel="noopener noreferrer" className="text-lime underline underline-offset-4 hover:text-paper transition-colors">
              iwalab.site
            </a>
          </p>
          <div id="wcb" className="carbonbadge wcb-d" />
        </div>
      </div>
    </footer>
  )
}
