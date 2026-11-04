/**
 * Sin pelos en la lengua: la frase como protagonista, estática y sin
 * banda divisoria arriba (pedido de Dani: menos espacio entre secciones).
 */
export function SinPelos() {
  return (
    <section
      aria-label="Sin pelos en la lengua"
      data-mesh-surface="field"
      data-mesh-dim="0.75"
      className="surface-violet relative overflow-hidden text-brand-paper"
    >
      <div className="grain relative">
        <div className="relative z-20 mx-auto max-w-[1400px] px-5 py-28 md:px-10 md:py-44">
          <p className="text-[13px] font-semibold tracking-[0.28em] text-brand-mint uppercase">
            Sin pelos en la lengua
          </p>

          <h2 className="font-titulo mt-10 text-[clamp(2.2rem,9.5vw,5rem)] leading-[1.02]">
            <span data-linea="1" className="block">
              Haces la reunión,
            </span>
            <span data-linea="2" className="block md:pl-[14%]">
              das el feedback,
            </span>
            <span data-linea="3" className="block">
              presentas en inglés... y algo no pasa.
            </span>
          </h2>

          <p
            data-remate
            className="font-titulo mt-16 max-w-[18ch] text-[clamp(1.8rem,7.5vw,3.25rem)] leading-[1.05] md:mt-24"
          >
            No es falta de ganas. <span className="text-brand-mint">Es cómo interactúas.</span>
          </p>
        </div>
      </div>
    </section>
  );
}
