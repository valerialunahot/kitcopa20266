import { Reveal } from './Ui'
import { Bunting } from './Ui'
import { GALLERY } from '../data/content'

export default function Gallery() {
  return (
    <>
      <Bunting />
      <section className="py-12 px-5 bg-white">
        <Reveal className="max-w-3xl mx-auto text-center mb-7">
          <h2 className="font-display text-2xl sm:text-3xl uppercase text-verdeEsc leading-tight">
            Veja o que você imprime e monta ainda hoje 🏆
          </h2>
          <p className="text-slate-600 text-[15px] mt-3 max-w-xl mx-auto">
            São 12 moldes coloridos, prontos pra você recortar, dobrar e montar. Sem desenhar nada, sem programa de design.
          </p>
        </Reveal>

        <Reveal className="max-w-4xl mx-auto grid grid-cols-2 sm:grid-cols-3 gap-3">
          {GALLERY.map((src, i) => (
            <div key={i} className="overflow-hidden rounded-xl shadow-sm bg-creme aspect-square">
              <img
                src={src}
                loading="lazy"
                decoding="async"
                alt="Molde do kit festa Copa 2026"
                className="w-full h-full object-cover hover:scale-105 transition duration-300"
              />
            </div>
          ))}
        </Reveal>
      </section>
      <Bunting />
    </>
  )
}
