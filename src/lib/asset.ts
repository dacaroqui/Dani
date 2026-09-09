const PUBLISHED = "https://conscious-friction-lab.lovable.app";

export function assetUrl(path: string) {
  if (path.startsWith("http")) return path;
  return `${PUBLISHED}${path}`;
}

/** Si el src relativo 404 (SSR/local), cae a la URL publicada. */
export function onAssetError(el: HTMLImageElement, path: string) {
  const next = assetUrl(path);
  if (el.src === next) return;
  el.src = next;
}
