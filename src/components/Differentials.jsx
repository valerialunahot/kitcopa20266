import { Reveal } from './Ui'
import { DIFFERENTIALS } from '../data/content'

export default function Differentials() {
  return (
    <section className="py-12 px-5 bg-white">
      <Reveal className="max-w-2xl mx-auto grid grid-cols-2 gap-4">
        {DIFFERENTIALS.map((d, i) => (
          <div key={i} className={`bg-creme rounded-2xl p-5 border-b-4 ${d.border}`}>
            <div className="text-3xl mb-2">{d.icon}</div>
            <h3 className="font-display uppercase text-[15px] text-verdeEsc leading-tight mb-1">{d.title}</h3>
            <p className="text-[13px] text-slate-600">{d.desc}</p>
          </div>
        ))}
      </Reveal>
    </section>
  )
}
