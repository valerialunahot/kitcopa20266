import { useMemo } from 'react'
import { Bunting, AnchorCta } from './Ui'
import { KIT_IMG, PRICE, PRICE_OLD, HERO_BENEFITS } from '../data/content'

const COLORS = ['#FEDF00', '#ffffff', '#1B249B', '#052E1A']

function Confetti() {
  const bits = useMemo(
    () =>
      Array.from({ length: 22 }).map((_, i) => ({
        left: Math.random() * 100,
        bg: COLORS[i % COLORS.length],
        dur: 4 + Math.random() * 4,
        delay: -Math.random() * 6,
        round: i % 3 === 0,
      })),
    []
  )
  return (
    <div className="confetti" aria-hidden="true">
      {bits.map((b, i) => (
        <i
          key={i}
          style={{
            left: `${b.left}%`,
            background: b.bg,
            animationDuration: `${b.dur}s`,
            animationDelay: `${b.delay}s`,
            borderRadius: b.round ? '50%' : '2px',
          }}
        />
      ))}
    </div>
  )
}

export default function Hero() {
  return (
    <header className="relative overflow-hidden bg-gradient-to-b from-verde to-[#008a34] text-white">
      <Confetti />
      <div className="relative z-10 max-w-2xl mx-auto px-5 pt-8 pb-10 text-center">
        <span className="inline-flex items-center gap-2 bg-white/15 backdrop-blur rounded-full px-3.5 py-1.5 text-[12px] font-bold mb-4 border border-white/25">
          🟢 +1.000 pessoas já baixaram este kit
        </span>

        <p className="text-amarelo font-extrabold tracking-widest text-[12px] mb-3">⚽ EDIÇÃO COPA DO MUNDO 2026</p>

        <h1 className="font-display text-3xl sm:text-5xl leading-[1.04] uppercase mb-5">
          12 moldes de festa da Copa 2026 prontos para{' '}
          <span className="text-amarelo">imprimir, montar e vender</span>
        </h1>

        <div className="my-5">
          <img
            src={KIT_IMG}
            alt="Kit Festa Copa do Mundo 2026 completo, com os 12 moldes"
            fetchpriority="high"
            width="640"
            height="640"
            className="w-full rounded-2xl shadow-2xl ring-4 ring-white/30"
          />
        </div>

        <p className="text-white/95 text-[15.5px] leading-relaxed mb-6 max-w-xl mx-auto">
          Você baixa os arquivos hoje, imprime, recorta com tesoura e estilete e monta kits de festa lindos pra vender
          enquanto o Mundial acontece. Tudo pronto, sem perder tempo criando arte do zero.
        </p>

        <ul className="text-left max-w-md mx-auto space-y-2.5 mb-7 text-[14.5px]">
          {HERO_BENEFITS.map((b, i) => (
            <li key={i} className="flex gap-2.5">
              <span className="text-amarelo font-bold">✓</span>
              <span>{b}</span>
            </li>
          ))}
        </ul>

        <div className="mb-5">
          <span className="line-through text-white/60 text-lg">{PRICE_OLD}</span>
          <div className="font-display text-5xl text-amarelo leading-none mt-1">{PRICE}</div>
          <p className="text-white/80 text-[13px] mt-1">à vista no Pix ou Cartão</p>
        </div>

        <AnchorCta pulse className="w-full max-w-md mx-auto text-xl py-4">
          🎉 quero os moldes por {PRICE}
        </AnchorCta>
        <p className="text-white/85 text-[12.5px] mt-3">🔒 Acesso imediato aos arquivos, direto no seu e-mail</p>
      </div>
      <Bunting />
    </header>
  )
}
