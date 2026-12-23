/* Versão de celular (até 860px): cartões de projeto que passam com o dedo,
   a teia vertical e a barra de contato. Só monta quando a tela é pequena.
   O conteúdo e a rede vêm de js/data.js, pelo js/main.js. */
(function () {
  "use strict";
  const { h, s, modelo, svgIcone, externo } = REDE;
  const D = PORTFOLIO;
  const $ = (id) => document.getElementById(id);
  const tela = matchMedia("(max-width: 860px)");
  const reduzido = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const lim = (v) => Math.min(1, Math.max(0, v));
  // no máximo uma execução por quadro
  const porQuadro = (f) => { let q = 0; return () => { if (!q) q = requestAnimationFrame(() => { q = 0; f(); }); }; };

  /* ---------- projetos ---------- */
  function cartoes() {
    const trilho = $("etapas"), cards = [...trilho.children];
    const ir = (i) => trilho.scrollTo({ left: cards[i].offsetLeft - cards[0].offsetLeft, behavior: reduzido ? "auto" : "smooth" });
    const pontos = cards.map((c, i) => {
      const b = h("button", { type: "button", "aria-label": D.projetos[i].titulo });
      b.addEventListener("click", () => ir(i));
      return b;
    });
    document.querySelector(".pico-topo").append(h("div", { class: "passador so-cel" }, pontos));

    cards.forEach((c) => {
      const extra = c.querySelectorAll(".prob, .func");
      if (!extra.length) return;
      const b = h("button", { class: "detalhes so-cel", type: "button", "aria-expanded": "false", text: "Ver detalhes" });
      b.addEventListener("click", () => b.setAttribute("aria-expanded", String(c.classList.toggle("aberta"))));
      extra[0].before(b);
    });

    const passo = () => {
      if (!tela.matches) return;
      const largura = cards.length > 1 ? cards[1].offsetLeft - cards[0].offsetLeft : trilho.clientWidth;
      const fim = trilho.scrollLeft >= trilho.scrollWidth - trilho.clientWidth - 2;
      const pos = fim ? cards.length - 1 : trilho.scrollLeft / largura;
      cards.forEach((c, i) => {
        const d = Math.max(-1, Math.min(1, i - pos));
        c.style.setProperty("--lado", d.toFixed(3));
        c.style.setProperty("--longe", Math.abs(d).toFixed(3));
        pontos[i].setAttribute("aria-current", String(i === Math.round(pos)));
      });
    };
    trilho.addEventListener("scroll", porQuadro(passo), { passive: true });
    addEventListener("resize", porQuadro(passo));
    passo();
  }

  /* ---------- a teia: um tronco desce de você, passa pelos projetos e abre nas tecnologias ---------- */
  function teia() {
    const caixa = h("div", { class: "teia so-cel" });
    $("rede-tec").after(caixa);
    const { ligadas, soltas } = modelo();
    const P = D.projetos;
    let quadro = null, larguraAtual = 0, avanco = 0;

    function desenhar() {
      const W = Math.round(caixa.clientWidth);
      if (!W || W === larguraAtual) return;
      larguraAtual = W;
      const TX = 36, PX = 62, KX = W - 108, EY = 44, PASSO = 62;
      const media = (t) => t.proj.reduce((a, i) => a + i, 0) / t.proj.length;
      const techs = [...ligadas].sort((a, b) => media(a) - media(b));
      const ty = techs.map((_, i) => 122 + i * PASSO);
      const fimP = Math.max(170 + (P.length - 1) * 120, ty.length ? ty[ty.length - 1] + 20 : 0);
      const py = P.map((_, i) => (P.length === 1 ? 170 : 170 + (i * (fimP - 170)) / (P.length - 1)));
      const sy = soltas.map((_, i) => fimP + 112 + i * 48);
      const H = (soltas.length ? sy[sy.length - 1] : fimP) + 40;

      const linhas = [], nos = [];
      const recorte = s("rect", { x: 0, y: 0, width: W, height: 0 });
      const tronco = s("g", { "clip-path": "url(#tm-recorte)" }), ramos = s("g"), frente = s("g");
      const cotovelo = (x, y) => "M" + TX + " " + EY + "V" + (y - 22) + "Q" + TX + " " + y + " " + (TX + 22) + " " + y + "H" + x;
      const liga = (pai, cls, d, dados) => { const el = s("path", Object.assign({ class: "tm-ln " + cls, d }, dados.ramo ? { pathLength: "1" } : {})); pai.append(el); linhas.push(Object.assign({ el }, dados)); };

      soltas.forEach((t, i) => liga(tronco, "solta", cotovelo(92, sy[i]), { solta: t }));
      P.forEach((p, i) => liga(tronco, "eu", cotovelo(PX, py[i]), { proj: i }));
      techs.forEach((t, k) => t.proj.forEach((i) => {
        const meio = (KX - PX) * 0.5;
        liga(ramos, "", "M" + PX + " " + py[i] + "C" + (PX + meio) + " " + py[i] + " " + (KX - meio) + " " + ty[k] + " " + KX + " " + ty[k], { ramo: true, proj: i, tech: t, y: py[i] });
      }));

      const no = (cls, x, y, r, rotulo, partes, toque, alvo, surge) => {
        const g = s("g", { class: "tm-g " + cls, role: "button", tabindex: "0", "aria-pressed": "false", "aria-label": rotulo });
        g.append(s("rect", Object.assign({ class: "tm-toque", rx: 6 }, toque)));
        if (cls === "proj") g.append(s("circle", { class: "tm-anel", cx: x, cy: y, r: 16, style: "--d:" + alvo.proj * 0.4 + "s" }));
        g.append(s("circle", { class: "tm-no", cx: x, cy: y, r }), ...partes);
        const dado = Object.assign({ g, surge }, alvo);
        g.addEventListener("click", (e) => { e.stopPropagation(); tocar(dado); });
        g.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); tocar(dado); } });
        frente.append(g); nos.push(dado);
      };
      // título comprido quebra em duas linhas para não encostar na coluna das tecnologias
      const quebrar = (t) => {
        const max = Math.floor((KX - 24 - PX) / 11.2), l = [""];
        t.split(" ").forEach((w) => { const u = l[l.length - 1]; if (u && (u + " " + w).length > max) l.push(w); else l[l.length - 1] = u ? u + " " + w : w; });
        return l;
      };
      P.forEach((p, i) => {
        const l = quebrar(p.titulo), alt = l.length * 18;
        no("proj", PX, py[i], 9, p.titulo + ": " + p.tecnologias.join(", "),
          l.map((t, j) => s("text", { x: PX - 12, y: py[i] - 18 - (l.length - 1 - j) * 18, text: t })),
          { x: TX + 6, y: py[i] - 20 - alt, width: KX - 30 - TX, height: alt + 42 }, { proj: i }, () => avanco >= py[i] - 8);
      });
      techs.forEach((t, k) => no("tec", KX, ty[k], 6, t.rotulo + ": " + t.proj.map((i) => P[i].titulo).join(", "),
        [s("text", { x: KX + 16, y: ty[k] + 5, text: t.rotulo })],
        { x: KX - 20, y: ty[k] - 24, width: W - KX + 16, height: 48 }, { tech: t }, () => avanco >= Math.min(...t.proj.map((i) => py[i])) + 110));
      soltas.forEach((t, i) => no("solta", 92, sy[i], 5, t.rotulo,
        [s("text", { x: 110, y: sy[i] + 5, text: t.rotulo })],
        { x: 70, y: sy[i] - 23, width: Math.min(W - 80, 220), height: 46 }, { solta: t }, () => avanco >= sy[i] - 8));
      if (soltas.length) frente.append(s("text", { class: "leg", x: TX + 20, y: fimP + 68, text: "Ainda sem projeto no portfólio" }));
      const ponta = s("circle", { class: "tm-ponta", cx: TX, cy: EY, r: 4 });
      frente.append(ponta, s("circle", { class: "tm-halo", cx: TX, cy: EY, r: 21 }), s("circle", { class: "tm-eu", cx: TX, cy: EY, r: 11 }),
        s("text", { class: "nome", x: TX + 32, y: EY + 6, text: D.nomeCurto.split(" ")[0] }));

      caixa.replaceChildren(s("svg", { viewBox: "0 0 " + W + " " + H, role: "group", "aria-labelledby": "tec-t", focusable: "false" },
        s("defs", {}, s("clipPath", { id: "tm-recorte" }, recorte)), tronco, ramos, frente));
      caixa.style.minHeight = H + "px";

      quadro = () => {
        // a linha de leitura fica a 78% da altura da tela; o que já foi desenhado não volta
        const alvo = reduzido ? H + 200 : innerHeight * 0.78 - caixa.getBoundingClientRect().top;
        avanco = Math.max(avanco, Math.min(alvo, H + 200));
        recorte.setAttribute("height", Math.max(0, avanco));
        linhas.forEach((l) => { if (l.ramo) l.el.style.strokeDashoffset = (1 - lim((avanco - l.y) / 130)).toFixed(3); });
        nos.forEach((n) => n.g.classList.toggle("surgiu", n.surge()));
        ponta.setAttribute("cy", Math.max(EY, Math.min(avanco, fimP - 22)));
        ponta.style.opacity = avanco < fimP ? 1 : 0;
        if (avanco >= H) { caixa.classList.add("pronta"); }
      };
      quadro();

      let atual = null;
      function tocar(n) {
        atual = n && atual !== n ? n : null;
        if (n) caixa.classList.add("tocada");
        const a = atual;
        // quais projetos participam da seleção
        const projs = !a ? [] : a.proj !== undefined ? [a.proj] : a.tech ? a.tech.proj : [];
        const vale = (x) => x.solta ? a.solta === x.solta
          : x.ramo ? projs.includes(x.proj) && (!a.tech || a.tech === x.tech)
          : x.tech ? a.tech ? a.tech === x.tech : projs.some((i) => x.tech.proj.includes(i))
          : projs.includes(x.proj);
        const pintar = (el, x) => { const v = !!a && vale(x); el.classList.toggle("acende", v); el.classList.toggle("apaga", !!a && !v); };
        linhas.forEach((l) => pintar(l.el, l));
        nos.forEach((x) => { pintar(x.g, x); x.g.setAttribute("aria-pressed", String(x === a)); });
      }
      caixa.soltar = () => { if (atual) tocar(null); };
    }

    desenhar();
    document.addEventListener("click", () => caixa.soltar && caixa.soltar());
    addEventListener("resize", porQuadro(desenhar));
    addEventListener("scroll", porQuadro(() => { if (quadro && tela.matches && !caixa.classList.contains("pronta")) quadro(); }), { passive: true });
  }

  /* ---------- barra de contato: entra depois da abertura, sai no contato final ---------- */
  function barra() {
    const zap = D.links.whatsapp && h("a", Object.assign({ class: "btn primario", href: $("mail").href }, externo), svgIcone("whatsapp"), h("span", { text: "Chamar no WhatsApp" }));
    const mail = h("a", { class: "btn" + (zap ? "" : " primario"), href: "mailto:" + D.links.email, "aria-label": "Enviar e-mail" }, svgIcone("gmail"), !zap && h("span", { text: "Enviar e-mail" }));
    const nav = h("nav", { class: "barra-ct so-cel", "aria-label": "Contato" }, zap, mail);
    document.querySelector(".rodape").after(nav);
    const vistos = new Set();
    const olho = new IntersectionObserver((l) => {
      l.forEach((e) => (e.isIntersecting ? vistos.add(e.target) : vistos.delete(e.target)));
      nav.classList.toggle("visivel", !vistos.size);
    });
    [$("acoes"), $("contato"), document.querySelector(".rodape")].forEach((el) => olho.observe(el));
  }

  let montado = false;
  function montar() {
    if (montado || !tela.matches) return;
    montado = true;
    cartoes(); teia(); barra();
    $("hero-rede").addEventListener("click", () => { if (tela.matches) $("tecnologias").scrollIntoView(); });
  }
  montar();
  tela.addEventListener("change", montar);
})();
