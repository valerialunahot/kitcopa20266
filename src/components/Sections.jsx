import { Reveal, AnchorCta } from './Ui'
import { FAQ } from '../data/content'

export function Guarantee() {
  return (
    <section className="py-12 px-5 bg-creme">
      <Reveal className="max-w-lg mx-auto bg-white rounded-2xl shadow-md p-7 text-center border-2 border-verde/20">
        <div className="text-5xl mb-3">🔒</div>
        <h2 className="font-display text-xl uppercase text-verdeEsc mb-2">7 dias de garantia</h2>
        <p className="text-slate-600 text-[14.5px]">
          Você tem 7 dias de garantia incondicional. Se por qualquer motivo não gostar dos moldes, devolvemos 100% do
          seu dinheiro, sem perguntas e sem burocracia. O risco é todo nosso.
        </p>
      </Reveal>
    </section>
  )
}

export function Faq() {
  return (
    <section className="py-12 px-5 bg-white">
      <Reveal className="max-w-xl mx-auto">
        <h2 className="font-display text-2xl uppercase text-verdeEsc text-center mb-7">Perguntas frequentes</h2>
        <div className="space-y-3">
          {FAQ.map(([q, a], i) => (
            <details key={i} className="group bg-creme rounded-xl px-5 py-4 border border-slate-200">
              <summary className="flex justify-between items-center gap-3 font-bold text-verdeEsc text-[15px] cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                {q}
                <span className="text-verde text-xl transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="text-slate-600 text-[14px] mt-3">{a}</p>
            </details>
          ))}
        </div>
      </Reveal>
    </section>
  )
}

export function FinalCta() {
  return (
    <section className="py-14 px-5 bg-verdeEsc text-white text-center">
      <Reveal className="max-w-xl mx-auto">
        <h2 className="font-display text-2xl sm:text-3xl uppercase leading-tight mb-3">
          A Copa só acontece de quatro em quatro anos. Sua primeira venda pode ser hoje.
        </h2>
        <p className="text-white/85 text-[15px] mb-7">
          Garanta os 12 moldes da Copa 2026 por R$14,90, imprima ainda hoje e comece a montar e vender enquanto o
          Mundial está no auge.
        </p>
        <AnchorCta className="inline-block text-xl px-10 py-4">🎉 quero meus moldes agora</AnchorCta>
        <p className="text-white/50 text-[12px] mt-8">© Kit Festa Copa 2026 • Produto digital • Todos os direitos reservados</p>
      </Reveal>
    </section>
  )
}
