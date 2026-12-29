/* A abertura do Vitrine Studio, a mesma do programa: toca uma vez sobre a foto principal e revela a tela. */
(function () {
  "use strict";
  const capa = document.querySelector(".vit-capa");
  if (matchMedia("(max-width: 860px)").matches) return; // no celular, a foto aparece direto
  if (!capa || !("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const letras = [..."Vitrine Studio"].map((l, i) => `<span style="--i:${i}">${l === " " ? "&nbsp;" : l}</span>`).join("");
  const DESENHO = `<svg viewBox="0 0 256 256"><defs><clipPath id="ab-q"><rect x="8" y="8" width="240" height="240" rx="56"/></clipPath></defs>
    <rect class="ab-base" x="8" y="8" width="240" height="240" rx="56" fill="#3b49c4"/>
    <path class="ab-parede" fill="#fff" d="M60 108h136v82a14 14 0 0 1-14 14H74a14 14 0 0 1-14-14z"/>
    <path class="ab-porta" fill="#3b49c4" d="M106 204v-42a22 22 0 0 1 44 0v42z"/>
    <path class="ab-luz" fill="#ffd23f" d="M106 204v-42a22 22 0 0 1 44 0v42z"/>
    <path class="ab-toldo" fill="#ffd23f" d="M44 74a14 14 0 0 1 14-14h140a14 14 0 0 1 14 14v26a21 21 0 0 1-42 0a21 21 0 0 1-42 0a21 21 0 0 1-42 0a21 21 0 0 1-42 0z"/>
    <g clip-path="url(#ab-q)"><path class="ab-brilho" fill="#fff" d="M-60 0h46l-70 256h-46z"/></g></svg>
    <b>${letras}</b><i></i>`;
  let tela, fim;
  const cobrir = () => {
    if (tela) tela.remove();
    tela = document.createElement("div");
    tela.className = "ab";
    tela.setAttribute("aria-hidden", "true");
    tela.innerHTML = DESENHO;
    tela.onclick = revelar;
    capa.append(tela);
  };
  const revelar = () => { clearTimeout(fim); tela.classList.add("ab-saindo"); const t = tela; setTimeout(() => t.remove(), 600); };
  const tocar = () => { tela.classList.add("ab-tocando"); clearTimeout(fim); fim = setTimeout(revelar, 3300); };

  const outra = document.createElement("button");
  outra.type = "button";
  outra.className = "ab-outra";
  outra.textContent = "Ver a abertura de novo";
  outra.onclick = () => { cobrir(); tocar(); };
  capa.after(outra);

  cobrir();
  const olho = new IntersectionObserver((v) => {
    if (!v.some((e) => e.isIntersecting)) return;
    olho.disconnect();
    tocar();
  }, { threshold: .45 });
  olho.observe(capa);
})();
