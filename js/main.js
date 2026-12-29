/* Monta a página a partir de js/data.js e desenha "a rede que conecta":
   os projetos ligados às tecnologias que usaram. Nada aqui é inventado:
   toda linha da rede sai do que está em data.js. */
(function () {
  "use strict";
  const D = PORTFOLIO;
  const $ = (id) => document.getElementById(id);
  const reduzido = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

  /* ---------- construtores de elemento (textContent, sem innerHTML) ---------- */
  function h(tag, attrs, ...filhos) {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (v === null || v === undefined || v === false) continue;
      if (k === "class") n.className = v;
      else if (k === "text") n.textContent = v;
      else n.setAttribute(k, v);
    }
    filhos.flat().forEach((f) => f && n.append(f));
    return n;
  }
  const NS = "http://www.w3.org/2000/svg";
  function s(tag, attrs, ...filhos) {
    const n = document.createElementNS(NS, tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (v === null || v === undefined || v === false) continue;
      if (k === "text") n.textContent = v;
      else n.setAttribute(k, v);
    }
    filhos.flat().forEach((f) => f && n.append(f));
    return n;
  }
  const externo = { target: "_blank", rel: "noopener noreferrer" };
  // ícones oficiais (Simple Icons, domínio público), pintados com a cor do texto; o de documento é traço simples
    const ICONES = {
    github: "M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12",
    linkedin: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z",
    whatsapp: "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z",
    gmail: "M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.91 1.528-1.145C21.69 2.28 24 3.434 24 5.457z"
  };

  const svgIcone = (nome) => {
    const base = { viewBox: "0 0 24 24", width: "18", height: "18", "aria-hidden": "true", focusable: "false" };
    if (nome === "doc") return s("svg", Object.assign({ fill: "none", stroke: "currentColor", "stroke-width": "2", "stroke-linecap": "round", "stroke-linejoin": "round" }, base),
      s("path", { d: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" }), s("path", { d: "M14 2v6h6M16 13H8M16 17H8M10 9H8" }));
    return s("svg", base, s("path", { d: ICONES[nome], fill: "currentColor" }));
  };

  const tags = (lista, cls) => h("ul", { class: cls || "tags" }, lista.map((t) => h("li", { text: t })));
  const iniciais = (t) => t.split(/\s+/).filter(Boolean).slice(0, 2).map((p) => p[0].toUpperCase()).join("");
  const botao = (href, texto, extra, ico) => href && h("a", Object.assign({ class: "btn" + (extra || ""), href }, externo), ico && svgIcone(ico), h("span", { text: texto }));

  /* ---------- o modelo da rede, lido de data.js ---------- */
  function modelo() {
    const norm = (t) => t.toLowerCase().replace(/\d+$/, "").replace(/\s+/g, "");
    const mapa = new Map();
    D.projetos.forEach((p, i) => p.tecnologias.forEach((t) => {
      const k = norm(t);
      if (!mapa.has(k)) mapa.set(k, { rotulo: t, proj: [] });
      mapa.get(k).proj.push(i);
    }));
    D.tecnologias.categorias.forEach((c) => c.itens.forEach((t) => {
      const k = norm(t);
      if (!mapa.has(k)) mapa.set(k, { rotulo: t, proj: [] });
    }));
    const techs = [...mapa.values()];
    return { ligadas: techs.filter((t) => t.proj.length), soltas: [] }; // o que ainda não tem projeto aparece só na lista completa, para os desenhos ficarem limpos
  }

  // Destaque da rede, usado no computador e no celular: com o item "a" escolhido, "x" faz parte das ligações dele?
  // Item: { proj } projeto, { tech } tecnologia, { solta } sem projeto, { ramo, proj, tech } linha entre os dois.
  function ligado(a, x) {
    const projs = a.proj !== undefined ? [a.proj] : a.tech ? a.tech.proj : [];
    return x.solta ? a.solta === x.solta
      : x.ramo ? projs.includes(x.proj) && (!a.tech || a.tech === x.tech)
      : x.tech ? (a.tech ? a.tech === x.tech : projs.some((i) => x.tech.proj.includes(i)))
      : projs.includes(x.proj);
  }

  /* ---------- Cena 1: abertura ---------- */
  function inicio() {
    const L = D.links;
    $("logo").textContent = D.nomeCurto;
    if (D.disponibilidade) $("disp-txt").textContent = D.disponibilidade; else $("disp").remove();
    $("nome").textContent = D.nomeCurto;
    $("papel").textContent = D.papel;
    const fortes = D.fraseDestaque || [];
    $("frase").append(...(fortes.length ? D.frase.split(new RegExp("(" + fortes.join("|") + ")")) : [D.frase]).map((t) => (fortes.includes(t) ? h("strong", { style: "--i:" + fortes.indexOf(t), text: t }) : t)));
    $("acoes").append(
      h("a", { class: "btn primario", href: "#projetos", text: "Ver projetos" }),
      botao(L.curriculo, "Currículo", "", "doc"),
      botao(L.github, "GitHub", "", "github"),
      botao(L.linkedin, "LinkedIn", "", "linkedin")
    );
    heroRede();
  }

  // Rede radial: você no centro, projetos em volta, tecnologias na borda.
  // Desenha-se inteira ao carregar e depois ganha vida com animações leves de CSS.
  function heroRede() {
    const { ligadas, soltas } = modelo();
    const P = D.projetos, n = P.length, C = 300, RP = n > 5 ? 85 : 108, RT = 218; // com 6 projetos, o anel de dentro encolhe para os nomes não baterem
    const rad = (g) => (g * Math.PI) / 180;
    const pAng = P.map((_, i) => -90 - (n % 2 ? 0 : 180 / n) + (i * 360) / n); // com número par, ficam nas diagonais: os nomes não batem nas tecnologias
    const pos = (g, r) => [C + r * Math.cos(rad(g)), C + r * Math.sin(rad(g))];
    const chave = (t) => {
      const sx = t.proj.reduce((a, i) => a + Math.cos(rad(pAng[i])), 0);
      const sy = t.proj.reduce((a, i) => a + Math.sin(rad(pAng[i])), 0);
      const g = Math.hypot(sx, sy) < 0.3 * t.proj.length ? pAng[t.proj[0]] + 25 : (Math.atan2(sy, sx) * 180) / Math.PI;
      return (((g + 90) % 360) + 360) % 360;
    };
    const ordem = [...ligadas].sort((a, b) => chave(a) - chave(b)).concat(soltas);
    const m = ordem.length;
    const tAng = new Map(ordem.map((t, i) => [t, -90 + 360 / (2 * m) + (i * 360) / m]));

    // a luz das linhas nasce no centro e some na borda
    const luz = s("radialGradient", { id: "hr-luz", gradientUnits: "userSpaceOnUse", cx: C, cy: C, r: RT });
    [[".35", "#e8b44a", ".6"], [".62", "#a98a55", ".42"], ["1", "#8a7f6d", ".2"]].forEach(([o, c, a]) => luz.append(s("stop", { offset: o, "stop-color": c, "stop-opacity": a })));
    const g = s("g", {}, s("defs", {}, luz));
    g.append(
      s("circle", { class: "hr-orbita", cx: C, cy: C, r: RT }),
      s("circle", { class: "hr-anel a", cx: C, cy: C, r: RP + 58 }),
      s("circle", { class: "hr-anel b", cx: C, cy: C, r: RT + 40 })
    );
    const todos = []; // elementos que apagam quando outro projeto está em foco
    const pulsos = [];
    let k = 0;
    const atraso = () => (0.1 + k++ * 0.05).toFixed(2) + "s";
    const dstr = (a, b) => "M" + a[0].toFixed(1) + " " + a[1].toFixed(1) + "L" + b[0].toFixed(1) + " " + b[1].toFixed(1);
    // sai reta do projeto e chega reta na tecnologia, com uma curva suave no meio
    const curva = (ga, gb) => "M" + [pos(ga, RP), pos(ga, RP + 62), pos(gb, RT - 84), pos(gb, RT)].map((p, i) => (i === 1 ? "C" : "") + p.map((v) => v.toFixed(1)).join(" ")).join(" ");
    const linha = (d, cls, ps, pulso) => {
      const el = s("path", { class: "hr-ln " + cls, d, pathLength: "1", style: "--d:" + atraso() });
      g.append(el); todos.push({ el, ps });
      if (pulso) pulsos.push(d);
      return el;
    };
    const eu = [C, C];
    P.forEach((_, i) => linha(dstr(eu, pos(pAng[i], RP)), "eu", [i], true));
    ligadas.forEach((t, ti) => t.proj.forEach((i, j) => linha(curva(pAng[i], tAng.get(t)), "tec", [i], j === 0 && ti % 2 === 0)));
    soltas.forEach((t) => linha(dstr(eu, pos(tAng.get(t), RT)), "solta", []));

    const no = (xy, ang, r, texto, cls, ps) => {
      const c = Math.cos(rad(ang));
      const anchor = Math.abs(c) < 0.15 ? "middle" : c > 0 ? "start" : "end";
      const dx = Math.abs(c) < 0.15 ? 0 : c > 0 ? 13 : -13;
      const dy = Math.abs(c) < 0.15 ? (Math.sin(rad(ang)) > 0 ? 26 : -15) : 6;
      const grupo = s("g", { class: "hr-g" },
        s("circle", { class: "hr-no " + cls, cx: xy[0].toFixed(1), cy: xy[1].toFixed(1), r, style: "--d:" + atraso() }),
        s("text", { class: "hr-txt " + cls, x: (xy[0] + dx).toFixed(1), y: (xy[1] + dy).toFixed(1), "text-anchor": anchor, style: "--d:" + atraso(), text: texto })
      );
      g.append(grupo); todos.push({ el: grupo, ps });
    };
    P.forEach((p, i) => no(pos(pAng[i], RP), pAng[i], 6.5, p.titulo, "proj", [i]));
    ordem.forEach((t) => no(pos(tAng.get(t), RT), tAng.get(t), 3 + Math.min(t.proj.length, 6) * 0.7, t.rotulo, "tec", t.proj) /* quanto mais projetos usam, maior o ponto */);

    pulsos.forEach((d, i) => g.append(s("path", { class: "hr-pulso", d, pathLength: "1", style: "--d:" + (2.6 + i * 0.85).toFixed(2) + "s" })));
    g.append(s("circle", { class: "hr-halo", cx: C, cy: C, r: 24 }), s("circle", { class: "hr-eu", cx: C, cy: C, r: 10 }));
    // áreas de toque dos projetos (invisíveis)
    P.forEach((_, i) => { const xy = pos(pAng[i], RP); g.append(s("circle", { class: "hr-hit", cx: xy[0].toFixed(1), cy: xy[1].toFixed(1), r: 34, "data-i": i })); });

    const svg = s("svg", { class: "hr-svg", viewBox: "-55 30 700 540", focusable: "false" }, g);
    $("hero-rede").append(svg);

    // projeto em foco: as ligações dele acendem, o resto esmaece
    const foco = (i) => {
      todos.forEach(({ el, ps }) => {
        const meu = i !== null && ps.includes(i);
        el.classList.toggle("apagar", i !== null && !meu);
        el.classList.toggle("acende", meu);
      });
    };
    // sozinha, a teia mostra um projeto por vez; o mouse assume quando chega
    let vez = -1, mouse = false;
    const passeio = () => {
      if (mouse || document.hidden || svg.classList.contains("pausa")) return;
      vez = (vez + 1) % (n + 1); // a última volta deixa a teia inteira acesa
      svg.classList.add("passeio");
      foco(vez === n ? null : vez);
    };
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) setTimeout(() => { passeio(); setInterval(passeio, 3200); }, 5200);
    svg.addEventListener("pointerover", (e) => { const h = e.target.closest && e.target.closest(".hr-hit"); if (h) { mouse = true; svg.classList.remove("passeio"); foco(+h.dataset.i); } });
    svg.addEventListener("pointerleave", () => { mouse = false; foco(null); });

    // desenha ao carregar; pausa as animações quando a rede sai da tela
    requestAnimationFrame(() => requestAnimationFrame(() => svg.classList.add("pronto")));
    new IntersectionObserver((it) => it.forEach((e) => svg.classList.toggle("pausa", !e.isIntersecting))).observe($("hero-rede"));
  }

  /* ---------- Cena 2: projeto em destaque ---------- */
  const principal = D.projetos.find((p) => p.destaque);
  const outros = D.projetos.filter((p) => p !== principal);

  function destaque() {
    const p = principal, sec = $("projetos");
    if (!p) { sec.remove(); $("outros").id = "projetos"; $("outros-t").textContent = "Projetos"; return; }
    const foto = (e, cls, w, a) => {
      const img = h("img", { src: e.imagem, alt: e.alt, loading: "lazy", decoding: "async", width: w, height: a });
      const fig = h("figure", { class: cls, "data-fx": "subir" }, h("picture", {}, e.imagemCelular && h("source", { media: "(max-width: 860px)", srcset: e.imagemCelular, width: "1120", height: "752" }), img));
      img.onerror = () => fig.remove();
      return fig;
    };
    const contexto = (itens, cls) => h("div", { class: cls }, itens.map((c) => h("p", {}, h("strong", { text: c.titulo + " " }), c.texto)));
    let filme = null;
    if (p.video) { // sem vídeo, ou se o arquivo não abrir, nada aparece
      const v = h("video", { src: p.video, poster: p.imagem, controls: "", playsinline: "", preload: "metadata", "aria-label": "Vídeo do " + p.titulo });
      filme = h("figure", { class: "janela vit-video" }, v);
      v.onerror = () => filme.remove();
    }
    $("destaque").append(h("article", { "aria-labelledby": "vit-t" },
      p.tipo && h("p", { class: "rot", text: p.tipo }),
      h("h3", { class: "vit-t", id: "vit-t", text: p.titulo }),
      h("p", { class: "vit-frase", text: p.frase }),
      p.diferente && h("p", { class: "vit-dif", text: p.diferente }),
      p.autoria && h("p", { class: "autoria" }, h("strong", { text: "Quem fez: " }), p.autoria),
      p.contexto && contexto(p.contexto.slice(0, 1), "vit-contexto"),
      foto(p, "vit-capa", "2168", "1120"),
      p.contexto && contexto(p.contexto.slice(1), "vit-contexto mais-contexto"),
      filme,
      h("h4", { class: "vit-sec", text: "Como funciona" }),
      p.passosIntro && h("p", { class: "vit-intro", text: p.passosIntro }),
      h("ol", { class: "vit-passos" }, p.passos.map((e, i) => {
        // um passo aberto por vez: a foto grande troca, em vez de ocupar a página
        const bt = h("button", { type: "button", "aria-expanded": String(i === 0) }, h("span", { class: "vit-n", "aria-hidden": "true", text: String(i + 1) }), e.titulo);
        bt.onclick = () => bt.closest("ol").querySelectorAll("button").forEach((b) => b.setAttribute("aria-expanded", String(b === bt)));
        const fig = foto(e, "vit-img", "1056", "941");
        fig.removeAttribute("data-fx");
        return h("li", {}, h("h5", {}, bt), h("p", { text: e.texto }), fig);
      })),
      h("h4", { class: "vit-sec", text: "Como foi feito" }),
      h("dl", { class: "vit-feito" }, p.feito.map((f) => h("div", {}, h("dt", { text: f.nome }), h("dd", { text: f.uso }))))));
  }

  /* ---------- Cena 2b: outros projetos (cena fixa) ---------- */
  function projetos() {
    const sec = document.querySelector(".pico");
    const n = outros.length;
    sec.setAttribute("data-fx-etapas", String(n));
    sec.setAttribute("data-fx-altura", String(n + 2));
    outros.forEach((p, i) => {
      $("ticks").append(h("li", { class: "tick", text: p.titulo }));

      const moldura = h("figure", { class: "janela" });
      const quadro = h("div", { class: "quadro" });
      if (p.imagem) {
        const img = h("img", { src: p.imagem, alt: (p.legenda || "Captura de tela") + " do projeto " + p.titulo, loading: i === 0 ? "eager" : "lazy", decoding: "async" });
        const leve = p.imagemCelular && h("source", { media: "(max-width: 860px)", srcset: p.imagemCelular });
        img.onerror = () => {
          if (leve && leve.isConnected) { leve.remove(); return; } // sem a versão leve, tenta a imagem normal
          img.replaceWith(h("div", { class: "iniciais", "aria-hidden": "true", text: iniciais(p.titulo) }));
        };
        quadro.append(leve ? h("picture", {}, leve, img) : img);
      } else {
        quadro.append(h("div", { class: "iniciais", "aria-hidden": "true", text: iniciais(p.titulo) }));
      }
      moldura.append(quadro);
      if (p.legenda) moldura.append(h("figcaption", { text: p.legenda }));
      const coluna = h("div", { class: "col-img" }, moldura,
        h("div", { class: "trilho-loc", "aria-hidden": "true" }, h("i", { class: "preenche" }), h("i", { class: "ponto" })));

      const botoes = h("div", { class: "botoes" },
        p.repositorio && h("a", Object.assign({ class: "btn", href: p.repositorio, text: "Ver código" }, externo)),
        p.demo && h("a", Object.assign({ class: "btn primario", href: p.demo, text: "Ver demonstração" }, externo))
      );

      $("etapas").append(
        h("article", { class: "fx-etapa", "aria-labelledby": "proj-" + i },
          coluna,
          h("div", { class: "proj-txt" },
            h("p", { class: "rot", text: p.status }),
            h("h3", { id: "proj-" + i, text: p.titulo }),
            p.subtitulo && h("p", { class: "sub", text: p.subtitulo }),
            h("p", { class: "desc", text: p.descricao }),
            p.autoria && h("p", { class: "autoria" }, h("strong", { text: "Quem fez: " }), p.autoria),
            p.diferente && h("p", { class: "prob" }, h("strong", { text: "O que ele tem de diferente: " }), p.diferente),
            p.problema && h("p", { class: "prob" }, h("strong", { text: "Problema: " }), p.problema),
            p.como && h("p", { class: "prob" }, h("strong", { text: "Como funciona: " }), p.como),
            p.funcionalidades.length ? h("ul", { class: "func" }, p.funcionalidades.map((f) => h("li", { text: f }))) : null,
            h("p", { class: "rot ramos-rot", text: "Tecnologias" }),
            tags(p.tecnologias, "ramos"),
            botoes.children.length ? botoes : null
          )
        )
      );
    });

    // progresso local de cada projeto (0 a 1) enquanto ele está em cena
    const etapas = [...$("etapas").children];
    let agendado = false;
    const local = () => {
      agendado = false;
      if (document.documentElement.classList.contains("linear")) return;
      const percurso = sec.offsetHeight - innerHeight;
      if (percurso <= 0) return;
      const prog = clamp(-sec.getBoundingClientRect().top / percurso, 0, 1);
      etapas.forEach((e, i) => e.style.setProperty("--loc", clamp(prog * n - i, 0, 1).toFixed(3)));
    };
    const pedir = () => { if (!agendado) { agendado = true; requestAnimationFrame(local); } };
    addEventListener("scroll", pedir, { passive: true });
    addEventListener("resize", pedir);
    local();
  }

  /* ---------- Cena 3: tecnologias ---------- */
  function tecnologias() {
    const T = D.tecnologias;
    T.categorias.forEach((c) => $("cats").append(h("div", { class: "cat", "data-fx": "subir" }, h("h3", { text: c.nome }), tags(c.itens))));
    redeTec();
  }

  // Rede em colunas: você, projetos, tecnologias. O que não tem projeto fica embaixo.
  function redeTec() {
    const { ligadas, soltas } = modelo();
    const P = D.projetos, n = P.length;
    const W = 900, H = soltas.length ? 560 : 430, eu = [56, 215], XP = 340, XT = 700;
    const py = P.map((_, i) => (n === 1 ? 215 : 80 + (i * 270) / (n - 1)));
    const media = (t) => t.proj.reduce((a, i) => a + py[i], 0) / t.proj.length;
    const lig = [...ligadas].sort((a, b) => media(a) - media(b));
    const ty = new Map(lig.map((t, i) => [t, lig.length === 1 ? 215 : 40 + (i * 350) / (lig.length - 1)]));
    const sx = (i) => (soltas.length === 1 ? 480 : 320 + (i * 480) / (soltas.length - 1));
    const SY = 500;

    const g = s("g");
    let k = 0;
    const d = () => ((k++ * 0.06) % 1.4).toFixed(2) + "s";
    const pecas = []; // linhas e nomes que acendem ou apagam
    const caminho = (dstr, cls, dados) => { const el = s("path", { class: "rt-ln " + cls, d: dstr, pathLength: "1", style: "--d:" + d() }); g.append(el); pecas.push(Object.assign({ el }, dados)); };
    const texto = (x, y, t, cls, anchor, pai) => (pai || g).append(s("text", { class: "rt-txt " + (cls || ""), x, y, "text-anchor": anchor || "start", style: "--d:" + d(), text: t }));

    P.forEach((_, i) => caminho("M" + eu[0] + " " + eu[1] + "C" + (eu[0] + 120) + " " + eu[1] + " " + (XP - 120) + " " + py[i] + " " + XP + " " + py[i], "eu", { proj: i }));
    ligadas.forEach((t) => t.proj.forEach((i) => caminho("M" + XP + " " + py[i] + "C" + (XP + 150) + " " + py[i] + " " + (XT - 150) + " " + ty.get(t) + " " + XT + " " + ty.get(t), "", { ramo: true, proj: i, tech: t })));
    soltas.forEach((t, i) => caminho("M" + eu[0] + " " + eu[1] + "C" + eu[0] + " " + SY + " " + (sx(i) - 160) + " " + SY + " " + sx(i) + " " + SY, "solta", { solta: t }));

    // cada nome é um botão: área de toque (x, y, largura, altura), ponto e texto
    const item = (x, y, r, cls, rotulo, area, dados, escrever) => {
      const el = s("g", { class: "rt-g", role: "button", tabindex: "0", "aria-pressed": "false", "aria-label": rotulo },
        s("rect", { class: "rt-area", x: area[0], y: area[1], width: area[2], height: area[3], rx: 6 }),
        s("circle", { class: "rt-marca", cx: x, cy: y, r: r + 6 }),
        s("circle", { class: "rt-no " + cls, cx: x, cy: y, r, style: "--d:" + d() }));
      escrever(el);
      g.append(el); pecas.push(Object.assign({ el, botao: true }, dados));
    };
    P.forEach((p, i) => { const l = p.titulo.length * 12.8 + 30; item(XP, py[i], 7, "proj", p.titulo + ": " + p.tecnologias.join(", "), [XP - l, py[i] - 24, l + 18, 48], { proj: i }, (el) => texto(XP - 18, py[i] + 6, p.titulo, "proj", "end", el)); });
    const passo = lig.length > 1 ? 350 / (lig.length - 1) : 40;
    lig.forEach((t) => { const y = ty.get(t), a = Math.min(passo, 44); item(XT, y, 5, "", t.rotulo + ": " + t.proj.map((i) => P[i].titulo).join(", "), [XT - 18, y - a / 2, t.rotulo.length * 10 + 48, a], { tech: t }, (el) => texto(XT + 18, y + 6, t.rotulo, "", "start", el)); });
    soltas.forEach((t, i) => item(sx(i), SY, 5, "", t.rotulo + ": ainda sem projeto no portfólio", [sx(i) - 80, SY - 20, 160, 66], { solta: t }, (el) => texto(sx(i), SY + 34, t.rotulo, "", "middle", el)));
    if (soltas.length) texto(320, SY - 34, "Ainda sem projeto no portfólio", "leg");
    g.append(s("circle", { class: "rt-eu", cx: eu[0], cy: eu[1], r: 11 }));
    texto(eu[0], eu[1] - 28, D.nomeCurto.split(" ")[0], "eu", "middle");

    const resumo = "Rede de tecnologias. " + D.nomeCurto + " liga-se a " + P.map((p) => p.titulo + " (" + p.tecnologias.join(", ") + ")").join("; ") +
      (soltas.length ? ". Sem projeto no portfólio ainda: " + soltas.map((t) => t.rotulo).join(", ") : "") + ".";
    const svg = s("svg", { class: "rede-tec", viewBox: "0 0 " + W + " " + H, role: "group", "aria-label": resumo, focusable: "false" }, g);
    $("rede-tec").append(h("p", { class: "rt-dica", text: "Passe o mouse para ver as ligações. Clique para fixar." }), svg);

    // mouse ou Tab mostram as ligações; clique ou Enter fixam; o mesmo item, fora ou Esc soltam
    let fixo = null, sob = null;
    const pintar = () => {
      const a = fixo || sob;
      pecas.forEach((x) => {
        const v = !!a && ligado(a, x);
        x.el.classList.toggle("acende", v);
        x.el.classList.toggle("apaga", !!a && !v);
        if (x.botao) x.el.setAttribute("aria-pressed", String(x === fixo));
      });
    };
    const soltar = () => { if (fixo || sob) { fixo = sob = null; pintar(); } };
    pecas.filter((x) => x.botao).forEach((x) => {
      const fixar = () => { fixo = fixo === x ? null : x; pintar(); };
      const sai = () => { if (sob === x) { sob = null; pintar(); } };
      x.el.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") { sob = x; pintar(); } });
      x.el.addEventListener("pointerleave", sai);
      x.el.addEventListener("focus", () => { if (x.el.matches(":focus-visible")) { sob = x; pintar(); } });
      x.el.addEventListener("blur", sai);
      x.el.addEventListener("click", fixar);
      x.el.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); if (!e.repeat) fixar(); } });
    });
    document.addEventListener("click", (e) => { if (fixo && !e.target.closest(".rt-g")) soltar(); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") soltar(); });
    new IntersectionObserver((it, ob) => it.forEach((e) => { if (e.isIntersecting) { svg.classList.add("in"); ob.disconnect(); } }), { threshold: 0.25 }).observe(svg);
  }

  /* ---------- Cena 4: sobre ---------- */
  function sobre() {
    D.sobre.forEach((t) => $("sobre-txt").append(h("p", { text: t })));
    D.fatos.forEach((f) => $("fatos").append(h("div", {}, h("dt", { text: f.rotulo }), h("dd", { text: f.valor }))));
  }

  /* ---------- Cena 5: jornada ---------- */
  function jornada() {
    const E = D.tecnologias.estudando;
    $("jornada-txt").textContent = D.jornadaTexto;
    $("estudo").append(h("h3", { text: E.titulo }), tags(E.itens), h("p", { text: E.nota }));
    D.jornada.forEach((j, i) => $("trilha").append(
      h("li", { class: "passo", "data-fx": "subir", "data-fx-atraso": String(i * 80) }, h("h3", { text: j.titulo }), h("p", { text: j.texto }))
    ));
  }

  /* ---------- Cena 6: fechamento ---------- */
  function contato() {
    const L = D.links;
    $("ct-txt").textContent = D.contato;
    // chamada principal: WhatsApp (se houver número); senão, e-mail
    const cta = $("mail");
    if (L.whatsapp) {
      cta.href = "https://wa.me/" + L.whatsapp + "?text=" + encodeURIComponent("Olá, Dimitri! Vi o seu portfólio e gostaria de conversar.");
      cta.target = "_blank"; cta.rel = "noopener noreferrer";
      cta.textContent = "";
      cta.append(svgIcone("whatsapp"), h("span", { text: "Chamar no WhatsApp" }));
      $("mail-txt").textContent = "Ou por e-mail: " + L.email;
    } else {
      cta.href = "mailto:" + L.email;
      $("mail-txt").textContent = L.email;
    }
    $("menu-cta").href = "mailto:" + L.email;
    $("menu-cta").textContent = "Falar comigo";
    $("menu-cta").removeAttribute("aria-current");
    const items = [
      L.github && h("li", {}, h("a", Object.assign({ href: L.github, text: "GitHub" }, externo))),
      L.linkedin && h("li", {}, h("a", Object.assign({ href: L.linkedin, text: "LinkedIn" }, externo))),
      L.curriculo && h("li", {}, h("a", Object.assign({ href: L.curriculo, text: "Currículo (PDF)" }, externo)))
    ];
    $("ct-links").append(...items.filter(Boolean));
    $("rodape").textContent = "© " + new Date().getFullYear() + " " + D.nome;
    const icone = (nome, href, rotulo, ext) => h("a", Object.assign({ class: "ico", href, "aria-label": rotulo, title: rotulo }, ext ? externo : {}), svgIcone(nome));
    $("rodape-links").append(
      L.github && icone("github", L.github, "GitHub", true),
      L.linkedin && icone("linkedin", L.linkedin, "LinkedIn", true),
      icone("gmail", "mailto:" + L.email, "Enviar e-mail", false)
    );

    $("copiar").addEventListener("click", async () => {
      let ok = false;
      try { await navigator.clipboard.writeText(L.email); ok = true; }
      catch (e) {
        const t = h("textarea", { "aria-hidden": "true" });
        t.value = L.email; t.style.cssText = "position:fixed;opacity:0";
        document.body.append(t); t.select();
        try { ok = document.execCommand("copy"); } catch (e2) { ok = false; }
        t.remove();
      }
      $("aviso").textContent = ok ? "E-mail copiado." : "Não foi possível copiar. Selecione o e-mail e copie manualmente.";
      setTimeout(() => { $("aviso").textContent = ""; }, 3000);
    });
    redeFecho();
  }

  // A rede se fecha em você: curvas vindas das laterais convergem no ponto, acima do título.
  // As curvas ficam rentes ao topo na altura do título (sem cruzar o texto) e só descem nas bordas.
  function redeFecho() {
    const cx = 500, cy = 78, g = s("g");
    const n = 6;
    let i = 0;
    [1, -1].forEach((lado) => {
      for (let k = 0; k < n; k++) {
        const ex = cx + lado * (600 + k * 14), ey = 150 + k * 52;          // ponto de entrada (fora da tela, na lateral)
        const c1 = [cx + lado * 230, cy], c2 = [cx + lado * 420, ey - 120 - k * 6]; // pontos de controle
        // curva do lado de fora até o ponto: M E C c2 c1 centro
        const d = "M" + ex + " " + ey + "C" + c2[0] + " " + c2[1] + " " + c1[0] + " " + c1[1] + " " + (cx + lado * 24) + " " + cy;
        g.append(s("path", { class: "fl-ln", pathLength: "1", style: "--d:" + (i * 0.07).toFixed(2) + "s", d }));
        // nó no caminho (ponto da curva em t = 0.55)
        const t = 0.42 + ((k * 3) % 6) * 0.045, u = 1 - t;
        const px = u * u * u * ex + 3 * u * u * t * c2[0] + 3 * u * t * t * c1[0] + t * t * t * (cx + lado * 24);
        const py = u * u * u * ey + 3 * u * u * t * c2[1] + 3 * u * t * t * c1[1] + t * t * t * cy;
        g.append(s("circle", { class: "fl-no", cx: px.toFixed(1), cy: py.toFixed(1), r: 3.5, style: "--d:" + (1 + i * 0.07).toFixed(2) + "s" }));
        i++;
      }
    });
    g.append(s("circle", { class: "fl-halo", cx, cy, r: 22 }), s("circle", { class: "fl-eu", cx, cy, r: 8 }));
    const caixa = $("fecho-rede");
    caixa.append(s("svg", { viewBox: "0 0 1000 560", preserveAspectRatio: "xMidYMin slice", focusable: "false" }, g));
    if (reduzido) { caixa.classList.add("in"); return; }
    new IntersectionObserver((it, ob) => it.forEach((e) => { if (e.isIntersecting) { caixa.classList.add("in"); ob.disconnect(); } }), { threshold: 0.2 }).observe(caixa);
  }

  /* ---------- interações gerais ---------- */
  function interacoes() {
    const topo = $("topo"), btn = $("mbtn");
    const fechar = () => { topo.classList.remove("aberto"); btn.setAttribute("aria-expanded", "false"); btn.setAttribute("aria-label", "Abrir menu"); };
    btn.addEventListener("click", () => {
      const aberto = topo.classList.toggle("aberto");
      btn.setAttribute("aria-expanded", String(aberto));
      btn.setAttribute("aria-label", aberto ? "Fechar menu" : "Abrir menu");
    });
    document.querySelectorAll(".menu a").forEach((a) => a.addEventListener("click", fechar));
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") fechar(); });

    let ticking = false;
    const barra = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      $("prog").style.transform = "scaleX(" + (max > 0 ? Math.min(scrollY / max, 1) : 0) + ")";
      ticking = false;
    };
    addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(barra); } }, { passive: true });
    barra();

    const links = [...document.querySelectorAll('.menu a[href^="#"]')];
    const alvo = new Map(links.map((a) => [a.getAttribute("href").slice(1), a]));
    const ativo = new IntersectionObserver((itens) => itens.forEach((i) => {
      if (!i.isIntersecting) return;
      links.forEach((a) => a.removeAttribute("aria-current"));
      const a = alvo.get(i.target.id);
      if (a) a.setAttribute("aria-current", "true");
    }), { rootMargin: "-45% 0px -50% 0px" });
    [...alvo.keys(), "inicio", "contato"].forEach((id) => $(id) && ativo.observe($(id)));
  }

  inicio(); destaque(); projetos(); tecnologias(); sobre(); jornada(); contato(); interacoes();
  window.REDE = { h, s, modelo, ligado, svgIcone, externo, outros }; // usado por js/celular.js
})();
