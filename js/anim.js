/* Animações do portfólio.
   [data-fx]        aparece suavemente ao entrar na tela (data-fx-atraso em ms)
   [data-fx-fixa]   seção alta; data-etapa (1..n) muda conforme a rolagem */
(function () {
  "use strict";
  const itens = document.querySelectorAll("[data-fx]");
  const reduzido = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduzido) document.documentElement.classList.add("fx-reduzido");

  if (reduzido || !("IntersectionObserver" in window)) {
    itens.forEach((el) => el.classList.add("fx-em-cena"));
  } else {
    const olho = new IntersectionObserver((lista) => lista.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.style.transitionDelay = (Number(e.target.dataset.fxAtraso) || 0) + "ms";
      e.target.classList.add("fx-em-cena");
      olho.unobserve(e.target);
    }), { threshold: 0.1 });
    itens.forEach((el) => olho.observe(el));
  }

  const cenas = document.querySelectorAll("[data-fx-fixa]");
  function atualizar() {
    cenas.forEach((sec) => {
      const n = Number(sec.dataset.fxEtapas) || 1;
      const percurso = sec.offsetHeight - innerHeight;
      const p = percurso > 0 ? Math.min(Math.max(-sec.getBoundingClientRect().top / percurso, 0), 1) : 0;
      sec.setAttribute("data-etapa", String(Math.min(n, Math.floor(p * n) + 1)));
    });
  }
  cenas.forEach((sec) => { sec.style.height = (Number(sec.dataset.fxAltura) || 3) * 100 + "vh"; });
  addEventListener("scroll", atualizar, { passive: true });
  addEventListener("resize", atualizar);
  atualizar();
})();
