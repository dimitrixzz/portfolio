/* ============================================================
   CONTEÚDO DO PORTFÓLIO
   Edite apenas este arquivo para atualizar textos, links e projetos.
   Tudo que estiver entre [colchetes] é um espaço reservado.
   Links vazios ("") não aparecem na página.
   ============================================================ */
const PORTFOLIO = {
  nome: "Dimitri de Macedo Seifert da Silva",
  nomeCurto: "Dimitri Macedo",
  papel: "Estudante de Ciência da Computação",
  disponibilidade: "Disponível para estágio", // aviso acima do nome (vazio oculta)
  frase:
    "Crio projetos web, parte deles com ajuda de IA. Hoje estudo Java e Spring Boot para criar sistemas mais completos, e Linux e cibersegurança para aprender a proteger o que construo.",
  fraseDestaque: ["Java", "Spring Boot", "Linux"], // palavras da frase que aparecem mais fortes

  links: {
    github: "https://github.com/dimitrixzz",
    linkedin: "https://www.linkedin.com/in/dimitri-macedo-058358386/",
    email: "dimimacedo12@gmail.com",
    whatsapp: "5591982845271", // DDI + DDD + número, só dígitos (vazio oculta o botão e volta para o e-mail)
    curriculo: "assets/Curriculo.pdf" // vazio oculta o botão
  },

  sobre: [
    "Sou estudante de Ciência da Computação e estou construindo minha trajetória como desenvolvedor. Aprendo fazendo: escolho um problema, construo uma solução e depois volto para melhorar o que ficou confuso.",
    "Uso IA, principalmente o Claude, para programar, e prefiro deixar isso claro. O SmartStock foi feito por mim e pelo meu grupo da faculdade. Nos outros projetos, e neste portfólio, eu trouxe a ideia, pedi cada parte, testei e decidi o que ficava. O código foi escrito com ajuda de IA.",
    "Este portfólio mostra onde estou hoje e vai crescer junto comigo."
  ],
  fatos: [
    { rotulo: "Nome", valor: "Dimitri de Macedo Seifert da Silva" },
    { rotulo: "Formação", valor: "Ciência da Computação (cursando)" },
    { rotulo: "Instituição", valor: "Universidade da Amazônia (UNAMA)" },
    { rotulo: "Previsão de conclusão", valor: "2029" },
    { rotulo: "Localização", valor: "Belém, Pará" }
  ],

  tecnologias: {
    categorias: [
      { nome: "Front-end", itens: ["HTML5", "CSS3", "JavaScript"] },
      { nome: "Back-end", itens: ["Node.js", "TypeScript", "PHP"] },
      { nome: "Bancos de dados", itens: ["MySQL", "MariaDB", "Bancos relacionais"] },
      { nome: "APIs e integração", itens: ["APIs REST", "Operações CRUD"] },
      { nome: "Inteligência artificial", itens: ["Claude"] }
    ],
    estudando: {
      titulo: "Atualmente estudando",
      itens: ["Java", "Spring Boot", "Arquitetura de aplicações", "Linux", "Cibersegurança"],
      nota: "Em aprendizado. Ainda não são tecnologias que domino."
    }
  },

  projetos: [
    {
      // destaque: true abre a seção de projetos em tamanho grande (use em um projeto só)
      destaque: true,
      titulo: "Vitrine Studio",
      tipo: "Ferramenta que faz sites",
      diferente: "Não é um site: é o programa que monta sites.",
      autoria: "A ideia, os pedidos e os testes foram meus. O código foi escrito com ajuda de IA.", // quem fez o quê: aparece em todo projeto
      frase: "Um programa que idealizei para achar pequenos negócios, chamar no WhatsApp e montar o site deles em poucos minutos.",
      contexto: [ // o que a foto sozinha não conta
        { titulo: "O problema:", texto: "Muito comércio pequeno não tem site, e fazer um do zero para cada cliente toma tempo. Eu queria achar, conversar e entregar sem trocar de programa." },
        { titulo: "O que ele resolve:", texto: "O programa acha o negócio, guarda em que pé está cada conversa e monta o site já com o botão do WhatsApp." },
        { titulo: "Um site diferente para cada um:", texto: "Ele pode trocar cores, letras e a ordem das partes, para dois clientes não receberem sites iguais. Atende seis tipos de negócio, de barbearia a dentista." },
        { titulo: "Onde roda:", texto: "No meu computador. O cliente recebe só o link do site pronto." }
      ],
      imagem: "assets/vitrine-capa.webp",
      imagemCelular: "assets/vitrine-capa-cel.webp",
      alt: "Tela do Vitrine Studio com os modelos de site e a prévia no celular",
      video: "", // opcional: "assets/vitrine-os.mp4" (vazio não mostra nada)
      passosIntro: "O caminho inteiro de um cliente, do primeiro contato ao site no ar. Toque em cada passo para ver como é.",
      passos: [
        { titulo: "Achar o negócio", texto: "Escolho o tipo, como barbearia ou pet shop, e o programa sugere cinco nomes da cidade. Eu confiro quem ainda não tem site.", imagem: "assets/vitrine-encontrar.webp", alt: "Busca de negócios por tipo e bairro" },
        { titulo: "Chamar no WhatsApp", texto: "A mensagem já vem pronta, com o nome do negócio. O programa abre a conversa e eu só aperto enviar.", imagem: "assets/vitrine-whatsapp.webp", alt: "Mensagem pronta para uma barbearia inventada, com o botão Abrir WhatsApp" },
        { titulo: "Acompanhar a resposta", texto: "A lista separa quem falta abordar, quem já recebeu mensagem e quem já cobrei. Depois de dois dias, avisa que é hora de cobrar.", imagem: "assets/vitrine-lista.webp", alt: "Lista de clientes inventados, separada em Hora de cobrar e Já cobrei" },
        { titulo: "Escolher o modelo", texto: "Quando o cliente se interessa, escolho um dos 12 modelos. Há dois para cada tipo de negócio: um curto e um completo.", imagem: "assets/vitrine-modelo.webp", alt: "Modelos de site para barbearia e pet shop" },
        { titulo: "Montar o site", texto: "Preencho nome, contato, textos, cores e fotos. O site muda na hora, ao lado, do jeito que o cliente vai ver no celular.", imagem: "assets/vitrine-montar.webp", alt: "Formulário com os dados do negócio e o site pronto ao lado, num celular" },
        { titulo: "Publicar o site", texto: "Um botão coloca o site na internet e gera o link. Depois é só mandar para o cliente pelo WhatsApp.", imagem: "assets/vitrine-publicar.webp", alt: "Tela com o botão Publicar e gerar link" }
      ],
      feito: [
        { nome: "HTML e CSS", uso: "O visual do programa e dos sites." },
        { nome: "JavaScript", uso: "Faz o site mudar enquanto eu preencho." },
        { nome: "Node.js", uso: "Roda o programa no meu computador e publica o site." },
        { nome: "Claude", uso: "A IA que escreveu o código a partir dos meus pedidos." }
      ],
      tecnologias: ["HTML", "CSS", "JavaScript", "Node.js", "Claude"] // usado na rede de tecnologias
    },
    {
      titulo: "Barbearia",
      subtitulo: "Sistema de agendamento online",
      autoria: "A ideia, os pedidos e os testes foram meus. O código foi escrito com ajuda de IA.",
      status: "Sistema de demonstração · no ar, com banco de dados",
      descricao: "O cliente escolhe o serviço, o dia e um horário livre. O barbeiro acompanha a agenda, os ganhos e os clientes que já estão na hora de voltar.",
      diferente: "Dá para testar os dois lados: marque um horário como cliente e depois toque em “Ver como barbeiro”, que abre a área dele só para olhar.",
      problema: "Marcar horário por mensagem toma tempo e pode colocar dois clientes na mesma hora.",
      como: "O site fica na Vercel e o banco MariaDB, na nuvem. A barbearia e os clientes são inventados: use nome e número fictícios no teste.",
      funcionalidades: [
        "Não deixa duas pessoas marcarem o mesmo horário, mesmo ao mesmo tempo",
        "Fila de espera quando o dia está cheio",
        "Link para o próprio cliente cancelar",
        "Área do barbeiro com login, agenda, serviços, horários e ganhos do mês"
      ],
      tecnologias: ["TypeScript", "Node.js", "MariaDB", "HTML", "CSS", "Claude"],
      imagem: "assets/barbearia.webp",
      imagemCelular: "assets/barbearia-cel.webp",
      legenda: "Telas do sistema, com dados inventados",
      repositorio: "https://github.com/dimitrixzz/agendamento-barbearia",
      demo: "https://agendamento-barbearia-theta.vercel.app"
    },
    {
      titulo: "Administra Fácil",
      subtitulo: "Sistema de gestão para pequenos comércios",
      autoria: "A ideia, os pedidos e os testes foram meus. O código foi escrito com ajuda de IA.",
      status: "Sistema de demonstração · no ar, sem cadastro",
      descricao: "Caixa, estoque, financeiro e relatórios de uma loja no mesmo lugar.",
      diferente: "Faça uma venda no caixa: o estoque baixa, o financeiro recebe e os relatórios são recalculados na hora.",
      problema: "Quem anota tudo no caderno vende o dia inteiro e, no fim do mês, não sabe se teve lucro.",
      como: "Roda todo no navegador, sem servidor: o que você digitar fica só no seu aparelho. A loja, as vendas e a chave Pix são inventadas.",
      funcionalidades: [
        "Caixa com Pix, cartão e dinheiro, troco e recibo",
        "Código Pix copia e cola montado no padrão do Banco Central",
        "Alerta de produto acabando",
        "Modo claro e modo escuro",
        "Relatório com receita, custo, despesas e lucro estimado, por período"
      ],
      tecnologias: ["React", "TypeScript", "Tailwind CSS", "Claude"],
      imagem: "assets/administra-facil.webp",
      imagemCelular: "assets/administra-facil-cel.webp",
      legenda: "Tela de relatórios, com dados inventados",
      repositorio: "",
      demo: "https://administra-facil-gamma.vercel.app"
    },
    {
      titulo: "SmartStock",
      subtitulo: "Sistema de gerenciamento de estoque",
      autoria: "Feito por mim e pelo meu grupo da faculdade.",
      status: "Sistema com banco de dados · projeto acadêmico",
      descricao: "Um sistema para controlar o estoque de um pequeno mercado, com login e cadastro de produtos.",
      diferente: "É um sistema interno, com login e banco de dados. Serve para quem trabalha na loja, não para o público.",
      problema: "Em pequenos mercados, é fácil perder a organização dos produtos.",
      como: "Roda no próprio computador de quem usa, com o XAMPP (servidor e banco MySQL na máquina). Não fica na internet: é para uso interno e privado, como o estoque de um pequeno mercado. Por isso não tem demonstração online.",
      funcionalidades: ["Autenticação de usuários", "Cadastro de produtos", "Integração com banco de dados"],
      tecnologias: ["HTML", "CSS", "PHP", "MySQL", "XAMPP"],
      imagem: "assets/smartstock.png", // sem o arquivo, o card mostra as iniciais
      imagemCelular: "assets/smartstock-cel.webp", // opcional: versão leve, usada só no celular
      legenda: "Protótipo de interface", // opcional: aparece sob a imagem
      repositorio: "https://github.com/dimitrixzz/smart",
      demo: ""
    },
    {
      titulo: "Latemia",
      subtitulo: "Site para pet shop de banho e tosa",
      autoria: "A ideia, os pedidos e os testes foram meus. O código foi escrito com ajuda de IA.",
      status: "Site de demonstração · foco em animação",
      descricao: "Site de uma página para o pet shop Late Mia, em Belém.",
      diferente: "Conta a história do banho enquanto a pessoa rola a página. O destaque é o movimento, feito com JavaScript.",
      problema: "Quem chega pelo Instagram ou pelo WhatsApp quer confiar o pet a alguém e agendar rápido. O site apresenta o pet shop, os serviços e o horário, e leva o visitante ao agendamento pelo WhatsApp.",
      funcionalidades: [
        "Animação do banho que acompanha a rolagem da página",
        "Passo a passo de agendamento animado, em 3 etapas",
        "Botões de WhatsApp com mensagem pronta e barra fixa no celular",
        "Respeita a preferência por movimento reduzido"
      ],
      tecnologias: ["HTML", "CSS", "JavaScript"],
      imagem: "assets/latemia.png", // sem o arquivo, o card mostra as iniciais
      imagemCelular: "assets/latemia-cel.webp", // opcional: versão leve, usada só no celular
      repositorio: "https://github.com/dimitrixzz/latemiapetshop",
      demo: "https://latemiademo.vercel.app"
    },
    {
      titulo: "Academia N1 Fitness",
      subtitulo: "Site da academia no Jurunas, Belém",
      autoria: "A ideia, os pedidos e os testes foram meus. O código foi escrito com ajuda de IA.",
      status: "Site de demonstração · foco em informação",
      descricao: "Site de uma página para a Academia N1 Fitness, no Jurunas, em Belém.",
      diferente: "É o mais direto: modalidades, horários, mapa e WhatsApp, só com HTML e CSS.",
      problema: "",
      funcionalidades: [
        "Apresentação das modalidades: musculação, running e fitdance",
        "Endereço com link para o mapa e horários de funcionamento",
        "Botões de WhatsApp e link para o Instagram da academia",
        "Layout responsivo, pensado para celular"
      ],
      tecnologias: ["HTML", "CSS"],
      imagem: "assets/n1-fitness.png", // sem o arquivo, o card mostra as iniciais
      imagemCelular: "assets/n1-fitness-cel.webp", // opcional: versão leve, usada só no celular
      repositorio: "https://github.com/dimitrixzz/n1-fitness",
      demo: "https://n1demo.vercel.app"
    }
  ],

  jornadaTexto: "Estou construindo a base aos poucos. Estes são os assuntos que estou estudando agora, sem prazos definidos.",
  jornada: [
    { titulo: "Java", texto: "Aprofundando a linguagem e a orientação a objetos." },
    { titulo: "Spring Boot", texto: "Aprendendo a construir aplicações e APIs com o framework." },
    { titulo: "APIs e arquitetura", texto: "Organizando melhor as aplicações, a partir do que já fiz com Node.js e APIs REST." },
    { titulo: "Linux e cibersegurança", texto: "Começando pelo terminal do Linux e pelos fundamentos de segurança de redes." }
  ],

  contato: "Recrutador ou desenvolvedor? Conheça meus projetos e fale comigo. Terei prazer em responder."
};
