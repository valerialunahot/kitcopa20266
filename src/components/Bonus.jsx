import { Reveal } from './Ui'
import { BONUSES } from '../data/content'

export default function Bonus() {
  return (
    <section className="py-12 px-5 bg-azul text-white">
      <Reveal className="max-w-2xl mx-auto text-center mb-8">
        <h2 className="font-display text-2xl sm:text-3xl uppercase leading-tight">E ainda tem mais 🎁</h2>
        <p className="text-white/85 text-[15px] mt-2">Comprando hoje, você leva 3 bônus sem pagar nada a mais.</p>
      </Reveal>

      <div className="max-w-xl mx-auto space-y-4">
        {BONUSES.map((b, i) => (
          <Reveal key={i} className="bg-white/10 backdrop-blur border border-white/20 rounded-2xl p-5">
            <div className="flex items-center justify-between gap-3 mb-1.5">
              <span className="bg-amarelo text-verdeEsc text-[11px] font-extrabold rounded-full px-2.5 py-1">{b.tag}</span>
              <span className="text-[13px]">
                <span className="line-through text-white/50">{b.old}</span> <b className="text-amarelo">Grátis</b>
              </span>
            </div>
            <h3 className="font-bold text-[16px] mb-1">{b.title}</h3>
            <p className="text-white/80 text-[13.5px]">{b.desc}</p>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
