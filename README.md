# Portfólio · Dimitri Macedo

Portfólio estático em HTML, CSS e JavaScript puro. Não usa frameworks, build nem dependências: não há nada para instalar.

**Por que sem React/Vite?** O site é uma vitrine estática. Sem build, qualquer pessoa edita um arquivo e publica, e a Vercel serve a pasta como está.

## Estrutura

```
portfolio/
├── index.html              estrutura das seções
├── css/styles.css          visual (paleta e fontes no topo, em :root)
├── css/celular.css         versão de celular (só até 860px de largura)
├── css/anim.css            animações: entrada suave e cena de projetos fixa
├── js/data.js              TODO o conteúdo: textos, links, tecnologias, projetos, jornada
├── js/main.js              monta a página e desenha a rede de tecnologias
├── js/celular.js           celular: cartões de projeto, teia e barra de contato
├── js/anim.js              animações: detecta a rolagem e troca os projetos
├── manifest.webmanifest    nome e ícones para a tela inicial do celular
└── assets/                 imagens dos projetos, ícones (icone*) e currículo (Curriculo.pdf)
```

## Como editar

1. Abra `js/data.js`.
2. Troque tudo que está entre `[colchetes]` e os links `seu-usuario`.
3. Confira o nome em `nome` e `nomeCurto`. O aviso acima do nome sai de `disponibilidade` (vazio, some da página).
4. Projeto em destaque: o bloco com `destaque: true` (Vitrine Studio) abre a seção em tamanho grande, com `passos` e `feito`. Para mostrar o vídeo, salve o arquivo em `assets/` e preencha `video`; vazio, nada aparece.
   Novo projeto comum: copie um dos outros blocos dentro de `projetos` e ajuste. Cada projeto vira uma etapa da cena de projetos, e a rede de tecnologias liga o projeto às tecnologias listadas nele. A cena comporta até 6 projetos.
5. Imagens em `assets/` (captura de tela do projeto, qualquer proporção). Sem o arquivo, o card mostra as iniciais. `imagemCelular` é opcional: uma versão leve (WebP, cerca de 1000px de largura) usada só no celular. Ao trocar a imagem, troque as duas.
6. Link vazio (`""`) some da página. Para o botão de currículo, coloque o PDF em `assets/` e preencha `links.curriculo`.
7. Mantenha em “Atualmente estudando” e em “Jornada” só o que for verdade. Quando dominar algo, mova para uma categoria de `tecnologias.categorias`.

Cores: `--bg`, `--sf`, `--ink`, `--soft` e o único acento `--ac` em `css/styles.css`.

O título da aba, a descrição, o JSON-LD e o aviso `<noscript>` ficam no `index.html` (para buscadores e para quem desativa JavaScript). Se mudar nome ou e-mail em `data.js`, confira também esses pontos.

As animações são próprias e ficam em `css/anim.css` e `js/anim.js`. `data-fx` faz o elemento surgir ao entrar na tela (`data-fx-atraso` em ms), e `data-fx-fixa` prende a seção e troca `data-etapa` conforme a rolagem. Com “movimento reduzido” ativado no sistema, tudo aparece sem animação.

## Rodar localmente

- Mais simples: dê dois cliques em `index.html`.
- VS Code: extensão Live Server, botão direito em `index.html`, “Open with Live Server”.
- Terminal: `npx serve` (precisa do Node.js) ou `python -m http.server 8000`, e abra `http://localhost:8000`.

## Como rodar com Docker

Com o Docker Desktop aberto, na pasta do projeto:

```bash
docker build -t portfolio .
docker run --rm -d -p 8080:80 --name portfolio portfolio
```

Abra http://localhost:8080. Para parar: `docker stop portfolio`. Mudou algum arquivo do site? Pare e rode os dois comandos de novo.

## Publicar no GitHub

1. Instale o Git (https://git-scm.com) e crie conta em https://github.com.
2. Crie o repositório `portfolio` (Public), sem README nem .gitignore.
3. Na pasta do projeto:

```bash
git init
git add .
git commit -m "Primeira versão do portfólio"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/portfolio.git
git push -u origin main
```

4. Para atualizar: `git add .`, `git commit -m "O que mudou"`, `git push`.

Nunca coloque senhas, tokens ou chaves no repositório. Este projeto não precisa de nenhuma.

## Publicar na Vercel

1. Entre em https://vercel.com com **Continue with GitHub**.
2. **Add New → Project**, importe `portfolio`.
3. **Framework Preset: Other**, sem Build Command e sem Output Directory.
4. **Deploy**. Cada `git push` na `main` publica sozinho.

Alternativa: `npx vercel` dentro da pasta.

## Contato sem formulário

O site usa e-mail e links diretos, sem formulário que pareça enviar e não envie. Se quiser um formulário real depois, use um serviço como Formspree ou Web3Forms: você cria o formulário lá, recebe uma URL e aponta o `action` do `<form>` para ela. Não precisa de back-end próprio.

## Configurar GitHub e LinkedIn

- Em `js/data.js`, troque `links.github`, `links.linkedin` e `links.email`.
- No LinkedIn: coloque a URL da Vercel em **Informações de contato → Site** e em **Destaque**.
- No GitHub: coloque a URL no campo **Website** do perfil e fixe os repositórios `portfolio` e `smartstock`.

## Checklist antes de divulgar

- [ ] Nome, e-mail, GitHub e LinkedIn reais; nenhum `seu-usuario` ou `[colchete]` sobrando
- [ ] SmartStock com descrição, problema, tecnologias, captura de tela e repositório
- [ ] Nenhum card placeholder: os projetos têm imagem, descrição e tecnologias
- [ ] Só tecnologias que você realmente já usou em “Tecnologias”
- [ ] Instituição, previsão de conclusão e localização preenchidas
- [ ] Todos os links abrem o destino certo (clique em cada um)
- [ ] Botão “Copiar e-mail” funcionando na URL publicada
- [ ] Teste no celular e navegue só com o teclado (Tab e Enter)
- [ ] Compartilhe o link com um amigo e peça feedback
