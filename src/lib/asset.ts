const PUBLISHED = "https://conscious-friction-lab.lovable.app";

/** Si el proxy local de Lovable no sirve el asset, cae a la URL publicada. */
export function onAssetError(el: HTMLImageElement, path: string) {
  if (el.src.startsWith(PUBLISHED)) return;
  el.src = `${PUBLISHED}${path}`;
}
