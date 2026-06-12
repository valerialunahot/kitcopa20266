import { Reveal, AnchorCta } from './Ui'
import { TESTIMONIALS } from '../data/content'

function Bubble({ m, img }) {
  if (m.side === 'img') {
    return (
      <div className="b b-in b-img">
        <img src={img} loading="lazy" decoding="async" alt="Kit montado enviado pela cliente" />
        <time>{m.time}</time>
      </div>
    )
  }
  const cls = m.side === 'out' ? 'b b-out' : 'b b-in'
  return (
    <div className={cls}>
      {m.t}
      <time>
        {m.time} {m.side === 'out' && <b>✓✓</b>}
      </time>
    </div>
  )
}

function Card({ t }) {
  return (
    <div className="wa">
      <div className="wa-head">
        <div className="wa-av">{t.av}</div>
        <div>
          <div className="font-bold text-[14px] leading-none">{t.name}</div>
          <div className="text-[11px] text-white/70 mt-0.5">online</div>
        </div>
      </div>
      <div className="wa-body">
        {t.msgs.map((m, i) => (
          <Bubble key={i} m={m} img={t.img} />
        ))}
      </div>
    </div>
  )
}

export default function WhatsAppProof() {
  return (
    <section className="py-12 px-5 bg-creme">
      <Reveal className="max-w-2xl mx-auto text-center mb-7">
        <p className="text-verde font-extrabold tracking-wide text-[12.5px] mb-2">
          💬 MENSAGENS REAIS DE QUEM JÁ ESTÁ VENDENDO
        </p>
        <h2 className="font-display text-2xl sm:text-3xl uppercase text-verdeEsc leading-tight">
          O que mandam pra Julieta depois que imprimem e montam
        </h2>
      </Reveal>

      <Reveal
        className="flex gap-4 overflow-x-auto no-scrollbar pb-3 px-1 snap-x snap-mandatory"
        style={{ scrollPadding: '0 16px' }}
      >
        {TESTIMONIALS.map((t, i) => (
          <Card key={i} t={t} />
        ))}
      </Reveal>
      <p className="text-center text-verdeEsc/50 text-[12px] mt-1">← arraste para ver mais →</p>

      <Reveal className="text-center mt-7">
        <AnchorCta className="inline-block text-lg px-9 py-4 !bg-verde !text-white">
          quero vender assim também ⚽
        </AnchorCta>
      </Reveal>
    </section>
  )
}
