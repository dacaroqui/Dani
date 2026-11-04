/**
 * Cómo trabajo: la frase manda, estática y sin banda divisoria arriba.
 */
export function ComoTrabajo() {
  return (
    <section
      id="como-trabajo"
      aria-label="Cómo trabajo"
      data-mesh-surface="field"
      data-mesh-dim="0.75"
      className="surface-green relative overflow-hidden text-brand-paper"
    >
      <div className="grain relative">
        <div className="relative z-[32] mx-auto max-w-[1400px] px-5 py-28 md:px-10 md:py-44">
          <p className="text-[13px] font-semibold tracking-[0.28em] text-brand-mint uppercase">
            Cómo trabajo
          </p>
          <h2 className="font-titulo mt-10 text-[clamp(2.3rem,10.5vw,4.7rem)] leading-[1.02]">
            <span data-frase="1" className="block">
              Aquí no se toma nota,
            </span>
            <span data-frase="2" className="block text-brand-mint md:pl-[10%]">
              se toma parte.
            </span>
          </h2>
          <p
            data-raiz
            className="mt-14 max-w-md text-lg font-medium text-brand-paper/85 md:text-xl"
          >
            Ninguna semilla da fruto si se salta la raíz.
          </p>
        </div>
      </div>
    </section>
  );
}
