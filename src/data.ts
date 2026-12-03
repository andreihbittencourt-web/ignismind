export const UNIVERSIDADES = [
  'UERGS - Universidade Estadual do Rio Grande do Sul',
  'UNISUL - Universidade do Sul de Santa Catarina',
  'UFSC - Universidade Federal de Santa Catarina',
  'Estácio - Centro Universitário',
  'PUCRS - Pontifícia Universidade Católica do RS',
]

export type Formato = 'resumo' | 'audio' | 'mapa' | 'pratica' | 'original'

export const FORMATOS: { id: Formato; label: string; icon: string }[] = [
  { id: 'resumo', label: 'Resumo em Etapas', icon: '🧩' },
  { id: 'audio', label: 'Áudio Narrado', icon: '🎧' },
  { id: 'mapa', label: 'Mapa Visual', icon: '🗺️' },
  { id: 'pratica', label: 'Desafio Prático', icon: '🏫' },
  { id: 'original', label: 'Material Original', icon: '📄' },
]

export const ABSORCAO = [
  { id: 'resumo', label: 'Resumos objetivos e divididos em etapas curtas' },
  { id: 'video', label: 'Videoaulas curtas com pausas e capítulos' },
  { id: 'mapa', label: 'Mapas mentais e esquemas visuais' },
  { id: 'audio', label: 'Áudio / Podcast narrado' },
  { id: 'pratica', label: 'Desafios práticos e estudos de caso interativos' },
  { id: 'original', label: 'Leitura do material completo, no meu tempo' },
]

export const RITMOS = [
  { id: 'curto', label: 'Blocos curtos (15 a 20 min) com pausas frequentes', foco: '15–20 minutos' },
  { id: 'medio', label: 'Blocos médios (30 a 40 min)', foco: '30–40 minutos' },
  { id: 'livre', label: 'Ritmo livre sem temporizador', foco: 'ritmo livre' },
]

export const ROTINA = [
  'Manhã cedo, antes das principais demandas',
  'Intervalos ao longo do dia',
  'Noite, após os compromissos',
  'Fins de semana',
  'Varia de um dia para o outro',
]

export const TEMPO_FOCO = ['Até 10 minutos', '15–20 minutos', '30–40 minutos', 'Mais de 40 minutos', 'Varia de um dia para o outro']

export const TRAVAS = [
  'Textos muito longos',
  'Ruído e distrações',
  'Excesso de informação na tela',
  'Instruções pouco claras',
  'Cansaço ou ansiedade',
  'Falta de exemplos práticos',
  'Dificuldade para começar',
  'Poucas pausas',
]

export const CONDICOES = [
  'TDAH',
  'TEA (Autismo)',
  'Dislexia',
  'TOD',
  'Ansiedade',
  'Deficiência Visual / Baixa Visão',
  'Deficiência Auditiva / Surdez',
  'Nenhum / Prefiro não informar',
]

export type Disciplina = {
  slug: string
  nome: string
  professor: string
  modulo: string
  aula: string
  resumo: { titulo: string; texto: string }[]
  audio: string
  mapa: { titulo: string; texto: string }[]
  mapaConceitos: string[]
  caso: { contexto: string; opcoes: { texto: string; certa: boolean; feedback: string }[] }
  original: string
}

export const DISCIPLINAS: Disciplina[] = [
  {
    slug: 'psicologia',
    nome: 'Psicologia da Educação e Desenvolvimento',
    professor: 'Profª. Dra. Helena Bastos',
    modulo: 'Módulo 3 • Vygotsky e a Zona de Desenvolvimento Proximal',
    aula: 'Aula 7 — Mediação e aprendizagem',
    resumo: [
      { titulo: 'O que é a ZDP?', texto: 'É a distância entre o que o aluno já faz sozinho e o que consegue fazer com ajuda de alguém mais experiente.' },
      { titulo: 'O papel da mediação', texto: 'O professor não entrega respostas: ele cria pontes (andaimes) entre o saber atual e o novo.' },
      { titulo: 'Interação social', texto: 'Para Vygotsky, aprendemos primeiro com os outros e só depois internalizamos sozinhos.' },
      { titulo: 'Na sala de aula', texto: 'Atividades em duplas, perguntas guiadas e exemplos concretos ampliam a zona do que o aluno consegue alcançar.' },
    ],
    audio:
      'Aula de Psicologia da Educação: mediação e aprendizagem. Para Vygotsky, existe uma zona entre o que o aluno já faz sozinho e o que ele consegue fazer com ajuda. Essa é a Zona de Desenvolvimento Proximal. O papel de quem ensina não é entregar a resposta, e sim construir pontes, chamadas de andaimes, que levam o aluno do que ele já sabe ao que ainda vai aprender. Aprendemos primeiro na interação com os outros, e só depois internalizamos sozinhos. Na prática, perguntas guiadas, trabalho em duplas e exemplos concretos ampliam essa zona.',
    mapa: [
      { titulo: 'Nível real', texto: 'O que o aluno faz sozinho' },
      { titulo: 'Zona de Desenvolvimento Proximal', texto: 'O que faz com mediação' },
      { titulo: 'Nível potencial', texto: 'O que poderá fazer sozinho' },
    ],
    mapaConceitos: ['Mediação', 'Andaimes (scaffolding)', 'Interação social'],
    caso: {
      contexto: 'Lucas, 7 anos, trava ao ler a palavra "chuva". Ele já lê "chave" com segurança. Como você age como mediadora?',
      opcoes: [
        { texto: 'Dar a resposta correta para que ele não se frustre.', certa: false, feedback: 'Entregar a resposta resolve o momento, mas não amplia o que Lucas consegue fazer sozinho.' },
        { texto: 'Fazer perguntas que o levem a comparar a palavra com outra que ele já conhece.', certa: true, feedback: 'Isso é mediação: você parte do que ele já domina ("chave") e cria um andaime até o novo ("chuva").' },
        { texto: 'Pedir que ele espere a próxima aula para tentar de novo.', certa: false, feedback: 'Adiar sem apoio perde o momento em que ele está na zona de desenvolvimento proximal.' },
      ],
    },
    original:
      'Material de referência da disciplina (ilustrativo): capítulo sobre desenvolvimento cognitivo e aprendizagem mediada na perspectiva histórico-cultural de Vygotsky, com leitura integral recomendada de 25 páginas.',
  },
  {
    slug: 'didatica',
    nome: 'Didática e Práticas Pedagógicas',
    professor: 'Prof. Dr. Marcos Weber',
    modulo: 'Módulo 2 • Planejamento de aula',
    aula: 'Aula 4 — Sequências didáticas',
    resumo: [
      { titulo: 'O que é uma sequência didática?', texto: 'Um conjunto de atividades encadeadas, planejadas para ensinar um conteúdo por etapas.' },
      { titulo: 'Começo: diagnóstico', texto: 'Antes de ensinar, descubra o que a turma já sabe sobre o tema.' },
      { titulo: 'Meio: módulos', texto: 'Atividades curtas, cada uma com um objetivo claro e um pequeno produto.' },
      { titulo: 'Fim: produção final', texto: 'A turma aplica tudo em uma produção que mostra o que aprendeu.' },
    ],
    audio:
      'Aula de Didática: sequências didáticas. Uma sequência didática organiza o ensino em etapas encadeadas. Começa com um diagnóstico do que a turma já sabe, segue com módulos curtos, cada um com objetivo claro, e termina com uma produção final em que os alunos aplicam o que aprenderam. Planejar assim reduz a sobrecarga e dá previsibilidade, o que ajuda especialmente estudantes neurodivergentes.',
    mapa: [
      { titulo: 'Diagnóstico', texto: 'O que a turma já sabe' },
      { titulo: 'Módulos', texto: 'Etapas curtas com objetivo claro' },
      { titulo: 'Produção final', texto: 'Aplicação do que foi aprendido' },
    ],
    mapaConceitos: ['Planejamento', 'Previsibilidade', 'Avaliação formativa'],
    caso: {
      contexto: 'Sua turma do 3º ano vai estudar o gênero "receita". Qual é o melhor primeiro passo da sequência didática?',
      opcoes: [
        { texto: 'Pedir que escrevam uma receita para descobrir o que já sabem.', certa: true, feedback: 'Isso é a produção inicial: um diagnóstico que orienta os módulos seguintes.' },
        { texto: 'Explicar toda a teoria do gênero em uma aula longa.', certa: false, feedback: 'Uma aula longa e expositiva ignora o que a turma já sabe e aumenta a sobrecarga.' },
        { texto: 'Aplicar uma prova sobre receitas.', certa: false, feedback: 'A prova vem depois; primeiro é preciso diagnosticar e ensinar.' },
      ],
    },
    original: 'Material de referência da disciplina (ilustrativo): texto sobre sequências didáticas e planejamento por módulos, com leitura integral recomendada de 18 páginas.',
  },
  {
    slug: 'politicas',
    nome: 'Políticas Educacionais e Inclusão',
    professor: 'Profª. Ma. Juliana Prates',
    modulo: 'Módulo 1 • LDB e educação inclusiva',
    aula: 'Aula 3 — Lei Brasileira de Inclusão',
    resumo: [
      { titulo: 'O que é a LBI?', texto: 'A Lei 13.146/2015 garante direitos às pessoas com deficiência, incluindo a educação em todos os níveis.' },
      { titulo: 'Educação inclusiva', texto: 'A instituição deve oferecer um sistema educacional inclusivo, e não só aceitar a matrícula.' },
      { titulo: 'Barreiras', texto: 'A lei fala em barreiras atitudinais, comunicacionais e tecnológicas — não só físicas.' },
      { titulo: 'Na prática', texto: 'Materiais acessíveis, adaptações razoáveis e formação de professores são deveres da instituição.' },
    ],
    audio:
      'Aula de Políticas Educacionais: a Lei Brasileira de Inclusão. A Lei 13.146, de 2015, garante às pessoas com deficiência o direito à educação inclusiva em todos os níveis. Isso significa remover barreiras, não apenas as físicas, mas também as atitudinais, de comunicação e tecnológicas. Materiais acessíveis e adaptações razoáveis são deveres da instituição de ensino.',
    mapa: [
      { titulo: 'Direito', texto: 'Educação inclusiva em todos os níveis' },
      { titulo: 'Barreiras', texto: 'Atitudinais, comunicacionais, tecnológicas' },
      { titulo: 'Dever da instituição', texto: 'Acessibilidade e adaptações razoáveis' },
    ],
    mapaConceitos: ['LBI 13.146/2015', 'Acessibilidade', 'Adaptação razoável'],
    caso: {
      contexto: 'Uma aluna surda entra no curso EAD e as videoaulas não têm legenda nem Libras. O que diz a LBI?',
      opcoes: [
        { texto: 'Ela deve buscar um intérprete por conta própria.', certa: false, feedback: 'A lei coloca na instituição o dever de remover barreiras de comunicação.' },
        { texto: 'A instituição deve oferecer recursos de acessibilidade, como legendas e Libras.', certa: true, feedback: 'Exato: acessibilidade comunicacional é dever da instituição pela LBI.' },
        { texto: 'Nada, porque o curso é a distância.', certa: false, feedback: 'A LBI vale para todas as modalidades, inclusive EAD.' },
      ],
    },
    original: 'Material de referência da disciplina (ilustrativo): texto integral comentado da Lei Brasileira de Inclusão (Lei 13.146/2015), capítulo da educação.',
  },
  {
    slug: 'alfabetizacao',
    nome: 'Alfabetização e Letramento',
    professor: 'Profª. Dra. Clara Nunes',
    modulo: 'Módulo 2 • Psicogênese da língua escrita',
    aula: 'Aula 5 — Hipóteses de escrita',
    resumo: [
      { titulo: 'Psicogênese', texto: 'Emilia Ferreiro e Ana Teberosky mostraram que a criança cria hipóteses sobre como a escrita funciona.' },
      { titulo: 'Pré-silábica', texto: 'A criança ainda não relaciona a escrita aos sons da fala.' },
      { titulo: 'Silábica', texto: 'Cada sílaba falada é representada por uma letra.' },
      { titulo: 'Alfabética', texto: 'A criança compreende que cada som tem uma letra e escreve de forma mais completa.' },
    ],
    audio:
      'Aula de Alfabetização e Letramento: hipóteses de escrita. Emilia Ferreiro e Ana Teberosky mostraram que a criança não é uma folha em branco. Ela cria hipóteses sobre a escrita: primeiro pré-silábica, sem relação com os sons; depois silábica, com uma letra para cada sílaba; até chegar à hipótese alfabética. Conhecer essas fases ajuda a planejar intervenções certeiras.',
    mapa: [
      { titulo: 'Pré-silábica', texto: 'Sem relação com os sons' },
      { titulo: 'Silábica', texto: 'Uma letra por sílaba' },
      { titulo: 'Alfabética', texto: 'Relação som e letra' },
    ],
    mapaConceitos: ['Ferreiro & Teberosky', 'Hipóteses', 'Intervenção pedagógica'],
    caso: {
      contexto: 'Ana escreve "PTO" para "PATO" e "SAPATO" como "SPT". Em qual hipótese ela provavelmente está?',
      opcoes: [
        { texto: 'Pré-silábica.', certa: false, feedback: 'Ela já relaciona letras aos sons — isso não é pré-silábico.' },
        { texto: 'Silábica (com valor sonoro), em transição.', certa: true, feedback: 'Isso: ela usa uma letra por sílaba, com valor sonoro, e começa a avançar.' },
        { texto: 'Alfabética.', certa: false, feedback: 'Ainda faltam letras para cada som; ela não chegou à hipótese alfabética.' },
      ],
    },
    original: 'Material de referência da disciplina (ilustrativo): capítulo sobre a psicogênese da língua escrita, com leitura integral recomendada de 22 páginas.',
  },
]
