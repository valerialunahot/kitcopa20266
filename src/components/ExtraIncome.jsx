import { Reveal, AnchorCta } from './Ui'

export default function ExtraIncome() {
  return (
    <section className="py-14 px-5 bg-verdeEsc text-white">
      <Reveal className="max-w-xl mx-auto text-center">
        <h2 className="font-display text-2xl sm:text-3xl uppercase leading-tight mb-3">
          Você compra 1 vez e vende a Copa inteira 💰
        </h2>
        <p className="text-white/85 text-[15px] mb-7">
          A Copa vai até 19 de julho. Seis semanas de gente querendo festa temática, lembrancinha e decoração. Você
          imprime os moldes uma vez e vende quantos kits conseguir, com lucro em cima de cada um.
        </p>

        <div className="bg-white/10 border border-white/15 rounded-2xl p-5 text-left text-[14.5px] font-mono space-y-2.5">
          <div className="flex justify-between"><span className="text-white/70">Investimento nos moldes</span><b>R$ 14,90</b></div>
          <div className="flex justify-between"><span className="text-white/70">Venda por kit montado</span><b>R$ 40 a R$ 70</b></div>
          <div className="flex justify-between"><span className="text-white/70">Pra recuperar o valor</span><b>1 venda</b></div>
          <div className="border-t border-white/15 pt-2.5 flex justify-between text-amarelo"><span>10 vendas no mês</span><b>≈ R$ 500</b></div>
        </div>
        <p className="text-white/70 text-[13px] mt-3">Depois da primeira venda, todo o resto é lucro no seu bolso.</p>

        <AnchorCta className="inline-block mt-7 text-lg px-9 py-4">quero começar a vender na copa</AnchorCta>
      </Reveal>
    </section>
  )
}
