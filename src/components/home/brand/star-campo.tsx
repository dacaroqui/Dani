/**
 * Mapa ordenado que limpia el fondo de la estrella en el hero: módulos
 * geométricos planos de la paleta, en contacto, alineados como un plano
 * de criterio — no red de nodos, no Matrix, no círculos sueltos. El grano
 * lo aporta el contenedor. Dos líneas finas (verde, lavanda) marcan la
 * retícula. La plaza central de papel es el asiento de la estrella.
 */
export function StarCampo({ className }: { className?: string | undefined }) {
  return (
    <svg
      viewBox="0 0 180 180"
      className={className}
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="sc-lav" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#9D93E6" />
          <stop offset="1" stopColor="#6859AE" />
        </linearGradient>
        <linearGradient id="sc-mint" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#DCF7BE" />
          <stop offset="1" stopColor="#C2E89B" />
        </linearGradient>
        <linearGradient id="sc-green" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3B8060" />
          <stop offset="1" stopColor="#2C624A" />
        </linearGradient>
        <linearGradient id="sc-violet" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#6B62A0" />
          <stop offset="1" stopColor="#544A7B" />
        </linearGradient>
      </defs>

      {/* Fila superior: se tocan en el borde de 50. */}
      <rect x="0" y="0" width="55" height="50" fill="url(#sc-lav)" />
      <rect x="55" y="0" width="70" height="50" rx="16" fill="url(#sc-mint)" />
      <rect x="125" y="0" width="55" height="50" fill="url(#sc-green)" />

      {/* Columna izquierda, a la altura de la plaza. */}
      <rect x="0" y="50" width="55" height="70" fill="url(#sc-violet)" />

      {/* Plaza: el asiento de la estrella. */}
      <rect x="55" y="50" width="70" height="70" fill="#F2F2F2" />

      {/* Columna derecha, dos módulos apilados que cierran con la plaza. */}
      <rect x="125" y="50" width="55" height="35" fill="url(#sc-mint)" />
      <rect x="125" y="85" width="55" height="35" fill="url(#sc-lav)" />

      {/* Fila inferior. */}
      <rect x="0" y="120" width="55" height="60" rx="18" fill="url(#sc-green)" />
      <rect x="55" y="120" width="70" height="60" fill="url(#sc-violet)" />
      <rect x="125" y="120" width="55" height="60" fill="url(#sc-mint)" />

      {/* Meridianos del mapa: dos trazos, no una red. */}
      <line x1="8" y1="50" x2="172" y2="50" stroke="#9084DA" strokeWidth="1.25" opacity="0.45" />
      <line x1="125" y1="8" x2="125" y2="172" stroke="#347356" strokeWidth="1.25" opacity="0.4" />
    </svg>
  );
}
