import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

let ready = false;

/** Registro perezoso: ScrollTrigger toca window, así que solo se arma en cliente. */
export function gsapClient() {
  if (!ready) {
    gsap.registerPlugin(ScrollTrigger);
    // La barra de URL del móvil cambia innerHeight al hacer scroll; sin esto
    // los triggers recalculan y la coreografía salta.
    ScrollTrigger.config({ ignoreMobileResize: true });
    ready = true;
  }
  return { gsap, ScrollTrigger };
}
