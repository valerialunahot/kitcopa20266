import { Reveal } from './Ui'
import { ITEMS } from '../data/content'

const EXTRAS = [
  ['📂', 'Arquivos em PDF, PNG e STUDIO'],
  ['📸', 'Fotos prontas para divulgação'],
  ['💡', 'Dicas de impressão'],
  ['🖨️', 'Imprime quantas vezes quiser'],
]

export default function WhatYouGet() {
  return (
    <section className="py-12 px-5 bg-creme">
      <Reveal className="max-w-2xl mx-auto">
        <h2 className="font-display text-2xl sm:text-3xl uppercase text-verdeEsc text-center leading-tight mb-7">
          Tudo que vem dentro do kit 🎁
        </h2>
        <div className="grid sm:grid-cols-2 gap-x-6 gap-y-3 mb-8">
          {ITEMS.map((t, i) => (
            <div key={i} className="flex items-start gap-2 text-[14.5px]">
              <span className="text-verde font-bold mt-0.5">✓</span>
              <span>{t}</span>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-2xl shadow-md p-5 border-2 border-amarelo/40">
          <p className="font-display text-lg uppercase text-verde mb-3 text-center">formatos e extras inclusos</p>
          <div className="grid grid-cols-2 gap-3 text-[14px]">
            {EXTRAS.map(([ic, t], i) => (
              <div key={i} className="flex items-center gap-2">
                <span>{ic}</span>
                <span>{t}</span>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  )
}
