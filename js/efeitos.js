/* Versão minimalista: primeiro o essencial; os detalhes ficam dentro de cada projeto, em "Ver detalhes". */
(function () {
  "use strict";
  const el = (tag, props, filhos) => {
    const n = Object.assign(document.createElement(tag), props);
    (filhos || []).forEach((f) => n.append(f));
    return n;
  };
  const um = (s, raiz) => (raiz || document).querySelector(s);
  const todos = (s, raiz) => [...(raiz || document).querySelectorAll(s)];
  const recolhe = (rotulo, pecas) => el("details", { className: "mais" }, [el("summary", { textContent: rotulo }), ...pecas]);
  const P = PORTFOLIO.projetos;

  // Um projeto por vez, escolhido por botão (no lugar da rolagem presa). Vitrine Studio abre primeiro.
  let mostrar = () => {};
  const vai = (i) => { mostrar(i); um("#projetos").scrollIntoView(); };

  // O desenho do topo é o original (main.js). Aqui só: tocar num projeto abre o projeto.
  const abre = (i) => (e) => { e.stopPropagation(); vai(i); };
  todos(".hr-hit").forEach((h, i) => h.addEventListener("click", abre(i)));
  todos(".hr-txt.proj").forEach((t, i) => {
    t.addEventListener("click", abre(i));
    if (matchMedia("(max-width: 860px)").matches) t.textContent = P[i].titulo.replace("Academia ", "");
  });

  // Só o título; os projetos vêm logo abaixo
  const titulo = um("#projetos-t");
  titulo.className = "meus-t"; // dourado parado, sem efeito
  titulo.replaceChildren(el("span", { className: "vulto", textContent: "Meus projetos" }));
  const rotulo = um("#destaque article > .rot");
  if (rotulo) rotulo.remove();

  // Vitrine Studio: a explicação longa e o "como foi feito" ficam recolhidos
  const art = um("#destaque article");
  if (art) {
    const dif = um(".vit-dif", art), feito = um(".vit-feito", art);
    const titulos = todos(".vit-sec", art);
    if (titulos[1]) titulos[1].remove();
    art.append(recolhe("Ver detalhes", [dif, feito].filter(Boolean)));
  }

  // Outros projetos: mesma ideia
  todos("#etapas .proj-txt").forEach((t) => {
    const extras = todos(":scope > .prob, :scope > .func", t);
    if (extras.length) t.insertBefore(recolhe("Ver detalhes", extras), um(":scope > .ramos-rot", t));
  });

  // Tecnologias: a lista completa já vem aberta; quem quiser, oculta
  const cats = um("#cats");
  if (cats) {
    const caixa = recolhe("Ocultar lista completa", []);
    caixa.open = true;
    caixa.addEventListener("toggle", () => { um("summary", caixa).textContent = caixa.open ? "Ocultar lista completa" : "Ver lista completa"; });
    cats.before(caixa);
    caixa.append(cats);
    todos(".cat", cats).forEach((c) => c.classList.add("fx-em-cena"));
  }
  const intro = um("#tecnologias .intro");
  if (intro) intro.textContent = "Estas são as tecnologias usadas nos meus projetos. O SmartStock eu fiz com o meu grupo da faculdade. Os outros eu fiz com ajuda de IA.";

  const principal = um("#destaque article"), outros = todos("#etapas > .fx-etapa");
  if (principal && outros.length) {
    const paineis = [principal, ...outros];
    outros.forEach((art) => {
      art.className = "painel-proj";
      todos(".detalhes", art).forEach((b) => b.remove()); // botão antigo do celular
      const status = um(".proj-txt > .rot:first-child", art), mais = um(".mais", art);
      if (status && mais) { status.className = "prob"; mais.append(status); }
      um("#destaque").append(art);
    });
    um("#outros").remove();
    const botoes = P.map((p, i) => {
      const bt = el("button", { type: "button" }, p.titulo.startsWith("Academia ")
        ? [el("span", { className: "so-pc", textContent: "Academia " }), p.titulo.slice(9)] : i === 0 ? ["Vitrine", el("span", { className: "so-pc", textContent: " Studio" })] : [p.titulo]);
      bt.addEventListener("click", () => {
        mostrar(i);
        const topo = um("#destaque .abas").nextElementSibling.getBoundingClientRect().top;
        if (topo < 0) um("#projetos").scrollIntoView(); // veio lá de baixo: volta ao começo
      });
      return bt;
    });
    principal.before(el("div", { className: "abas" }, botoes));
    mostrar = (i) => {
      paineis.forEach((p, j) => { p.hidden = j !== i; });
      botoes.forEach((bt, j) => bt.setAttribute("aria-pressed", String(j === i)));
    };
    mostrar(0);
  }

  // Os detalhes de todo projeto já vêm abertos; quem quiser, oculta
  todos("#destaque .mais").forEach((d) => {
    d.open = true;
    const nome = () => { um("summary", d).textContent = d.open ? "Ocultar detalhes" : "Ver detalhes"; };
    d.addEventListener("toggle", nome);
    nome();
  });
})();
