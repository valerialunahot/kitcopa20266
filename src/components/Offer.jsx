import { Reveal } from './Ui'
import { CHECKOUT_URL, PRICE, PRICE_OLD, PRICE_VALUE, OFFER_INCLUDES } from '../data/content'

export default function Offer({ timer }) {
  const handleCheckout = () => {
    try {
      window.fbq && window.fbq('track', 'InitiateCheckout', { value: PRICE_VALUE, currency: 'BRL' })
    } catch (e) {}
  }

  return (
    <section id="oferta" className="py-14 px-5 bg-gradient-to-b from-verde to-[#008a34]">
      <Reveal className="max-w-md mx-auto">
        <div className="text-center text-white mb-5">
          <p className="font-bold tracking-wide text-[13px] text-amarelo mb-1">⏰ CONDIÇÃO DE LANÇAMENTO ACABA EM</p>
          <div className="font-display text-4xl tabular-nums">{timer}</div>
        </div>

        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
          <div className="bg-amarelo text-verdeEsc text-center font-display uppercase text-sm py-2.5">
            ⚽ kit festa copa do mundo 2026
          </div>
          <div className="p-6 text-center">
            <span className="line-through text-slate-400 text-lg">{PRICE_OLD}</span>
            <div className="font-display text-6xl text-verde leading-none mt-1">{PRICE}</div>
            <p className="text-slate-500 text-[13px] mt-1 mb-4">à vista no Pix ou Cartão</p>
            <p className="bg-verde/10 text-verdeEsc text-[13px] font-bold rounded-lg py-2 px-3 mb-5">
              🖨️ Imprime e vende quantas vezes quiser, 1 compra e lucro ilimitado
            </p>

            <ul className="text-left space-y-2.5 text-[14px] mb-6">
              {OFFER_INCLUDES.map((t, i) => (
                <li key={i} className="flex gap-2">
                  <span className="text-verde font-bold">✓</span>
                  <span>{t}</span>
                </li>
              ))}
            </ul>

            <a
              href={CHECKOUT_URL}
              onClick={handleCheckout}
              className="cta-pulse block bg-amarelo text-verdeEsc font-display text-xl uppercase rounded-full py-4 shadow-xl active:scale-95 transition"
            >
              🎉 quero meus moldes por {PRICE}
            </a>
            <div className="flex items-center justify-center gap-2 flex-wrap mt-4 text-[11px] text-slate-500">
              <span>🔒 Compra protegida</span><span>•</span><span>Pix ou Cartão</span><span>•</span><span>Acesso imediato</span>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
