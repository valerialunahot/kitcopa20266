export default function UrgencyBar({ timer }) {
  return (
    <div className="fixed top-0 inset-x-0 z-50 bg-verdeEsc text-amarelo text-center text-[12.5px] sm:text-sm font-bold py-2 px-3 leading-tight">
      ⚽ A COPA JÁ COMEÇOU • aproveite o Mundial pra imprimir e vender{' '}
      <span className="text-white tabular-nums">{timer}</span>
    </div>
  )
}
