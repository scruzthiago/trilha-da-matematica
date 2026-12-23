import { TEOLOGIA_SISTEMATICA_CHAPTERS } from 'virtual:teologia-sistematica-chapters';

/**
 * Submatéria: Teologia Sistemática (baseada na obra de Wayne Grudem).
 * O texto integral de cada capítulo é carregado automaticamente de
 * Teologia_Sistematica_Wayne_Grudem_ia/livro_limpo.md via plugin Vite.
 */
export const teologiaSistematicaParte1 = {
  id: 'teo_sis_parte1',
  name: 'Teologia Sistemática • Parte 1',
  navTitle: 'Parte 1 — A Doutrina da Palavra de Deus',
  title: 'Introdução e Parte 1 — A Doutrina da Palavra de Deus',
  subtitle:
    'O que é Teologia Sistemática, quais são as formas da Palavra de Deus e como o Cânon das Escrituras foi formado e reconhecido.',
  rangeLabel: 'Parte 1 • Capítulos 1–3 (9 Q)',
  filterLabel: 'Teologia Sistemática • Parte 1 — Doutrina da Palavra de Deus (9)',
  color: 'amber',
  lessons: [
    // =========================================================================
    // CAPÍTULO 1 — INTRODUÇÃO À TEOLOGIA SISTEMÁTICA
    // =========================================================================
    {
      id: 'teo_sis_cap1',
      navLabel: 'Cap. 1 — Introdução à Teologia Sistemática',
      shortLabel: 'Cap. 1 — Introdução',
      kicker: 'Teologia Sistemática • Capítulo 1',
      kickerColor: 'amber',
      title: 'Capítulo 1 — Introdução à Teologia Sistemática',
      subtitle:
        'O que é teologia sistemática, por que todo cristão deve estudá-la e com que postura espiritual e intelectual devemos nos aproximar das Escrituras.',
      fullText: TEOLOGIA_SISTEMATICA_CHAPTERS.teo_sis_cap1,
      sections: [
        {
          type: 'storyHook',
          kicker: 'Visão Geral do Capítulo',
          title: 'Por que precisamos organizar o que a Bíblia ensina?',
          text:
            'Imagine que um amigo pergunte hoje: **"O que a Bíblia ensina sobre a oração, o pecado ou a volta de Cristo?"** Responder apenas *"leia de Gênesis a Apocalipse e descubra"* esbarra em dois limites reais: nosso **tempo** e nossa **memória**. A Teologia Sistemática não existe para "melhorar" a Bíblia, mas para **reunir todas as passagens relevantes sobre um tema** e sintetizá-las com fidelidade, clareza e aplicação prática para a vida cristã hoje.',
        },
        {
          type: 'card',
          title: '1. Definição Central, Doutrina e Pressupostos',
          titleColor: 'amber',
          badge: 'Conceito-Chave',
          text:
            'Wayne Grudem adota uma definição direta, bíblica e aplicável à vida cotidiana:',
          steps: [
            {
              text:
                '**Teologia Sistemática:** qualquer estudo que responde à pergunta *"O que toda a Bíblia nos ensina hoje?"* sobre um determinado assunto.',
              variant: 'amber',
            },
            {
              text:
                '**Doutrina:** é o resultado desse processo para um tema específico — isto é, *o que toda a Bíblia nos ensina hoje sobre aquele assunto*. Uma doutrina pode ser ampla (ex.: Doutrina de Deus) ou específica (ex.: eternidade de Deus).',
            },
            {
              text:
                '**Aplicação à vida:** na Bíblia nenhuma doutrina é teoria abstrata. Estudar teologia sistemática exige conectar o texto à vida diária — podendo até usar termos sintetizadores que não aparecem literalmente na Bíblia (como *Trindade*, *encarnação* ou *divindade de Cristo*), desde que resumam fielmente o ensino conjunto das Escrituras.',
            },
          ],
          note: [
            '**Os 2 pressupostos iniciais do livro:** (1) a Bíblia é verdadeira e é o nosso único padrão absoluto de verdade; (2) o Deus que a Bíblia revela existe e é exatamente quem ela afirma ser — o Criador dos céus e da terra.',
            '**Atenção crítica:** o aluno deve estar disposto a abandonar ideias erradas confrontadas pela Escritura, mas **jamais** aceitar uma doutrina só porque o livro ou o professor disse — somente a própria Bíblia tem autoridade final.',
          ],
        },
        {
          type: 'table',
          headers: ['Disciplina', 'Pergunta / Foco Principal', 'Relação com a Teologia Sistemática'],
          rows: [
            [
              '**Teologia Sistemática**',
              '*O que toda a Bíblia nos ensina hoje sobre o tema X?*',
              'Coleta, compara e sintetiza todas as passagens bíblicas por assunto, com precisão e aplicação atual.',
            ],
            [
              '**Teologia Bíblica** (AT / NT)',
              '*Como o ensino sobre X se desenvolve historicamente ao longo dos autores e épocas da Bíblia?*',
              'Fornece a base histórico-redentiva que a Sistemática utiliza antes de formular sua síntese final.',
            ],
            [
              '**Teologia Histórica**',
              '*Como os cristãos de diferentes séculos entenderam a doutrina X?*',
              'Ajuda a aproveitar acertos do passado e evitar heresias ou erros já cometidos na história da igreja.',
            ],
            [
              '**Teologia Filosófica**',
              '*O que pode ser raciocinado sobre Deus usando a filosofia e a observação do universo?*',
              'Ajuda a compreender ideias culturais e conceitos racionais, mas não possui a autoridade final das Escrituras.',
            ],
            [
              '**Apologética**',
              '*Como defender racionalmente a fé cristã diante das objeções dos incrédulos?*',
              'Mostra como a doutrina bíblica responde às críticas externas, complementando a exposição teológica.',
            ],
            [
              '**Ética Cristã**',
              '*O que Deus exige que façamos e que atitudes devemos ter hoje?*',
              'Enquanto a **Teologia** foca no que **crer e pensar**, a **Ética** foca em **como viver e agir** (com natural sobreposição).',
            ],
          ],
        },
        {
          type: 'card',
          title: '2. Teologia Sistemática vs. "Teologia Desorganizada"',
          titleColor: 'brand',
          text:
            'Todo cristão já faz teologia sistemática informal quando afirma *"a Bíblia diz que quem crê em Cristo será salvo"*. Um estudo formal se diferencia em **quatro pontos**:',
          lines: [
            '1. **Organização cuidadosa por temas:** evita omissões e permite conferir a coerência entre doutrinas complementares (ex.: soberania de Deus e responsabilidade humana; divindade e humanidade de Cristo).',
            '2. **Profundidade e detalhe:** aprofunda o que significa, por exemplo, "crer" e "ser salvo" em todas as suas dimensões bíblicas.',
            '3. **Precisão nas formulações:** formula enunciados claros para prevenir mal-entendidos e bloquear falsos ensinos.',
            '4. **Exegese equilibrada de todas as passagens relevantes:** não se apoia em um ou dois versículos isolados, mas no conjunto completo da revelação (*"todo o desígnio de Deus"*, At 20:27).',
          ],
        },
        {
          type: 'grid',
          cols: 2,
          cards: [
            {
              title: 'Por que estudar? (Razão Básica)',
              titleColor: 'emerald',
              borderColor: 'emerald',
              body:
                'A razão fundamental não é "corrigir" ou "melhorar" a Bíblia (o que negaria sua clareza e suficiência), mas **obedecer à Grande Comissão (Mt 28:19–20)**: ensinar os discípulos a guardar *tudo* o que Jesus ordenou — o que inclui Evangelhos, Atos, Epístolas e todo o Antigo Testamento endossado por Cristo.',
              note:
                'Como somos **finitos em tempo e memória**, precisamos coletar, resumir e compartilhar o ensino bíblico de forma ordenada.',
            },
            {
              title: 'Os 3 Grandes Benefícios Práticos',
              titleColor: 'brand',
              borderColor: 'brand',
              lines: [
                '• **1. Superar equívocos e resistências do pecado:** diante de dezenas de textos convergentes, nossa inclinação rebelde é confrontada pelo peso total da Escritura.',
                '• **2. Decidir bem em questões novas (Quebra-cabeça):** quanto mais peças corretas já encaixamos no mapa bíblico, mais fácil discernir controvérsias futuras e dilemas práticos.',
                '• **3. Crescer em maturidade cristã:** conhecer melhor a Deus gera confiança, louvor e obediência (1Tm 6:3; Tt 1:1).',
              ],
            },
          ],
        },
        {
          type: 'callout',
          variant: 'amber',
          kicker: 'Discernimento na Igreja',
          title: 'Doutrina Principal vs. Doutrina Secundária (Menor)',
          text:
            'Como saber em quais pontos devemos exigir acordo firme e em quais podemos conviver em amor com divergências?',
          grid: [
            '**Doutrina Principal:** tem **impacto significativo** sobre como entendemos outras doutrinas ou sobre como vivemos a vida cristã (ex.: autoridade da Bíblia, Trindade, divindade de Cristo, justificação pela fé).',
            '**Doutrina Secundária (Menor):** tem **pouco impacto** sobre outras doutrinas e sobre a vivência cristã prática (ex.: forma de governo da igreja, detalhes da Ceia ou do milênio). Crentes que diferem aqui podem manter comunhão genuína.',
          ],
          note:
            'Há ainda uma **faixa intermediária** (como batismo, milênio ou extensão da expiação), cuja relevância pode variar conforme o momento histórico e exige sabedoria madura.',
        },
        {
          type: 'card',
          title: '3. Respondendo às Duas Objeções Mais Comuns',
          titleColor: 'rose',
          steps: [
            {
              text:
                '**Objeção 1 — "Os resultados são organizados demais para serem verdade":** Primeiro, deve-se pedir provas exegéticas específicas (erros de maus intérpretes não invalidam a disciplina). Segundo, se Deus é o autor último das Escrituras e a realidade em sua mente é coerente (Sl 119:160), a **consistência interna** é um argumento *a favor*, não contra, uma boa síntese teológica.',
            },
            {
              text:
                '**Objeção 2 — "A seleção e ordem dos tópicos já determina as conclusões":** Limitar-se apenas aos tópicos explícitos de cada autor deixaria a igreja sem resposta organizada para perguntas legítimas de hoje, gerando uma *"teologia assistemática"* vulnerável a modismos culturais (Ef 4:14). Além disso, os capítulos podem ser lidos em qualquer ordem: se o argumento nasce da Bíblia, as provas permanecem as mesmas.',
            },
          ],
        },
        {
          type: 'card',
          title: '4. Como Estudar Teologia Sistemática (Os 6 Pilares)',
          titleColor: 'emerald',
          lines: [
            '1. **Com oração e vida obediente:** teologia é atividade espiritual; sem o Espírito Santo e sem comunhão pessoal com Deus, o texto é mal compreendido (Sl 119:18; 1Co 2:14).',
            '2. **Com humildade:** conhecimento que apenas infla o ego para vencer debates contradiz a sabedoria do alto, que é pacífica, mansa e cheia de misericórdia (1Pe 5:5; Tg 3:13–18; 1Co 8:1).',
            '3. **Com razão (sob o limite da Escritura):** Jesus e os apóstolos usam lógica sobre o texto bíblico. Porém, nossa razão não é infalível: podemos tirar deduções **desde que não contradigam o ensino claro de outra passagem bíblica**.',
            '4. **Com ajuda de outros:** Deus deu mestres à igreja (1Co 12:28); ler bons autores e dialogar com outros cristãos aprofunda enormemente o aprendizado.',
            '5. **Coletando e sintetizando todas as passagens relevantes:** usar concordância e visão panorâmica → estudar versículos no contexto → resumir e conferir com outras obras teológicas.',
            '6. **Com alegria e louvor:** estudar teologia não é dissecar um objeto frio, mas conhecer o Deus vivo — o estudo genuíno transborda em adoração (Sl 119:103; Rm 11:33–36).',
          ],
          calloutAmber:
            '**Paradoxo ≠ Contradição:** Um **paradoxo** é uma afirmação *aparentemente* contraditória que pode ser verdadeira (ex.: Deus é três Pessoas e há um só Deus — totalmente reconciliado na mente de Deus, Is 55:8–9). Uma **contradição** real (ex.: "Deus é três pessoas e Deus não é três pessoas") é incompatível com a verdade de Deus e não pode ser aceita.',
        },
        {
          type: 'intuitionCheck',
          kicker: 'Teste de Intuição — Antes das Perguntas Complexas',
          question:
            'Se alguém afirma "a Bíblia diz que o Pai é Deus, o Filho é Deus e o Espírito Santo é Deus, logo existem três deuses", onde exatamente falhou o uso da razão segundo Grudem?',
          nudge:
            'Pense no limite que Grudem estabelece para as deduções lógicas tiradas de versículos bíblicos.',
          answer:
            'A dedução ("logo há três deuses") parece lógica isoladamente, **mas contradiz o ensino explícito de outras passagens da Bíblia** (como Dt 6:4 e Tg 2:19: "Deus é um só"). Como só a Escritura é o padrão supremo de verdade — e não nossa capacidade de inferência —, descartamos a dedução errada e sustentamos o **paradoxo bíblico**: há três Pessoas distintas, cada uma plenamente Deus, e há um único Deus.',
        },
      ],
    },

    // =========================================================================
    // CAPÍTULO 2 — A PALAVRA DE DEUS
    // =========================================================================
    {
      id: 'teo_sis_cap2',
      navLabel: 'Cap. 2 — A Palavra de Deus',
      shortLabel: 'Cap. 2 — A Palavra de Deus',
      kicker: 'Teologia Sistemática • Parte 1 • Capítulo 2',
      kickerColor: 'amber',
      title: 'Capítulo 2 — A Palavra de Deus',
      subtitle:
        'As diferentes formas pelas quais a "Palavra de Deus" aparece nas Escrituras, por que a linguagem humana não diminui sua autoridade e por que a Bíblia escrita é o foco do nosso estudo.',
      fullText: TEOLOGIA_SISTEMATICA_CHAPTERS.teo_sis_cap2,
      sections: [
        {
          type: 'storyHook',
          kicker: 'Visão Geral do Capítulo',
          title: '"Palavra de Deus" significa sempre a Bíblia?',
          text:
            'No uso cotidiano, quase sempre igualamos "Palavra de Deus" ao livro que carregamos nas mãos. Na própria Bíblia, porém, essa expressão é mais rica: ora designa **uma Pessoa** (Jesus Cristo), ora designa **a fala poderosa ou comunicativa de Deus** em diferentes modalidades. Distinguir essas formas desde o início evita erros doutrinários e esclarece por que estudamos a Escritura escrita.',
        },
        {
          type: 'table',
          headers: ['Forma da Palavra de Deus', 'O que é', 'Exemplos Bíblicos', 'Característica-Chave'],
          rows: [
            [
              '**1. Como Pessoa (Jesus Cristo)**',
              'O próprio Filho eterno de Deus, chamado de *o Verbo* / *a Palavra de Deus*.',
              'Jo 1:1, 14; Ap 19:13 (e possivelmente 1Jo 1:1).',
              'Uso raro na Bíblia, mas revela que o Filho comunica de modo supremo o caráter e a vontade de Deus tanto em sua Pessoa quanto em suas palavras.',
            ],
            [
              '**2. Decretos de Deus**',
              'Palavras poderosas e criadoras que fazem algo vir à existência ou acontecer.',
              'Gn 1:3 ("Haja luz"); Gn 1:24; Sl 33:6; Hb 1:3 (sustentação contínua do universo).',
              'Abrangem não só a criação original, mas também a preservação contínua de todas as coisas.',
            ],
            [
              '**3. Comunicação Pessoal Direta**',
              'Deus falando diretamente a seres humanos na terra em linguagem compreensível.',
              'Gn 2:16–17 (a Adão); Gn 3:16–19; Êx 20:1–3 (Dez Mandamentos); Mt 3:17 (batismo de Jesus).',
              'Proferida em linguagem humana comum, mas retém **autoridade divina absoluta**: descrer ou desobedecer é pecado contra Deus.',
            ],
            [
              '**4. Discurso por Lábios Humanos**',
              'Deus colocando suas palavras na boca de profetas para falar ao povo em seu nome.',
              'Dt 18:18–20; Jr 1:7, 9; Ez 13:1–7.',
              'Ser falada por boca humana **não diminui** em nada sua autoridade ou veracidade; falsos profetas sofriam punição severa.',
            ],
            [
              '**5. Forma Escrita (A Bíblia)**',
              'Palavras de Deus registradas por escrito — inicialmente pelo "dedo de Deus" e depois por autores humanos guiados pelo Espírito.',
              'Êx 31:18; Dt 31:9–13, 24–26; Js 24:26; Is 30:8; Jr 30:2; Jo 14:26; 1Co 14:37; 2Tm 3:16.',
              'Mantém autoridade e veracidade absolutas, somando **preservação, inspeção repetida e ampla acessibilidade**.',
            ],
          ],
        },
        {
          type: 'callout',
          variant: 'amber',
          kicker: 'Ponto Teológico Crucial',
          title: 'A linguagem humana "enfraquece" a Palavra de Deus?',
          text:
            'Alguns teólogos modernos argumentam que, como a linguagem humana é finita e imperfeita, qualquer mensagem que Deus transmita nela teria autoridade ou veracidade limitadas. **A Bíblia demonstra exatamente o oposto:** seja quando Deus fala diretamente do céu (Êx 20; Mt 3:17), seja por boca de profetas (Dt 18:18–20), seja por textos escritos por apóstolos (1Co 14:37), o uso de linguagem humana comum **jamais reduz** o caráter divino, a confiabilidade ou a obrigação absoluta de fé e obediência.',
        },
        {
          type: 'grid',
          cols: 3,
          cards: [
            {
              title: '1. Preservação Fiel',
              titleColor: 'emerald',
              borderColor: 'emerald',
              body:
                'Registrar a Palavra por escrito protege o texto contra as falhas inevitáveis da memória e da repetição oral ao longo das gerações (Dt 31:12–13).',
            },
            {
              title: '2. Inspeção e Estudo',
              titleColor: 'brand',
              borderColor: 'brand',
              body:
                'O texto escrito pode ser lido, relido, examinado com calma e discutido em comunidade, gerando compreensão mais profunda e obediência mais fiel.',
            },
            {
              title: '3. Acessibilidade Ampla',
              titleColor: 'amber',
              borderColor: 'amber',
              body:
                'Fica disponível a muitíssimas pessoas em qualquer lugar e época, sem depender da presença física de quem memorizou uma tradição oral.',
            },
          ],
        },
        {
          type: 'card',
          title: 'Por que a Bíblia Escrita é o Foco Primário da Teologia Sistemática?',
          titleColor: 'brand',
          text:
            'Embora todas as cinco formas sejam verdadeiramente Palavra de Deus, Grudem explica por que apenas a **Palavra de Deus escrita (a Bíblia)** pode servir como base primária e pública para estudar teologia hoje:',
          steps: [
            {
              text:
                '**Jesus Cristo (a Palavra como Pessoa):** hoje não está fisicamente presente na terra para observarmos diretamente sua vida e ouvirmos audivelmente seu ensino — nós o conhecemos precisamente através das Escrituras.',
            },
            {
              text:
                '**Decretos de Deus:** não ouvimos diretamente os decretos criadores e sustentadores; apenas observamos seus efeitos no universo.',
            },
            {
              text:
                '**Comunicação pessoal direta:** é rara até mesmo na narrativa bíblica; além disso, experiências individuais não oferecem garantia pública de memória perfeita nem meio objetivo de comprovar a outros que veio de Deus.',
            },
            {
              text:
                '**Discurso profético com autoridade canônica:** cessou com a conclusão do cânon do Novo Testamento.',
            },
            {
              text:
                '**A Escritura (Palavra escrita):** é pública, permanente, verificável repetidamente e é exatamente o que Deus nos ordena meditar dia e noite (Sl 1:1–2; Js 1:8; 2Tm 3:16).',
              variant: 'amber',
            },
          ],
        },
        {
          type: 'intuitionCheck',
          kicker: 'Teste de Intuição — Reflexão Prática',
          question:
            'Se hoje você ouvisse uma voz audível vinda do céu dizendo uma ordem clara de Deus, ela teria mais autoridade moral sobre você do que um mandamento escrito na Bíblia?',
          nudge:
            'Compare a autoridade da comunicação pessoal direta (Êx 20) com a autoridade da Escritura (Dt 31; 1Co 14:37).',
          answer:
            '**Não!** Psicologicamente, é comum sentirmos que uma voz do céu seria mais impressionante, mas **teologicamente a autoridade é exatamente a mesma**: tanto a comunicação pessoal direta quanto a Palavra escrita são igualmente palavras do próprio Deus. Descrer ou desobedecer à Escritura é descrer ou desobedecer ao próprio Deus.',
        },
      ],
    },

    // =========================================================================
    // CAPÍTULO 3 — O CÂNON DAS ESCRITURAS
    // =========================================================================
    {
      id: 'teo_sis_cap3',
      navLabel: 'Cap. 3 — O Cânon das Escrituras',
      shortLabel: 'Cap. 3 — O Cânon',
      kicker: 'Teologia Sistemática • Parte 1 • Capítulo 3',
      kickerColor: 'amber',
      title: 'Capítulo 3 — O Cânon das Escrituras',
      subtitle:
        'O que pertence à Bíblia e o que não pertence: a formação do Antigo e do Novo Testamento, a questão dos apócrifos, o fechamento do cânon e a base da nossa confiança.',
      fullText: TEOLOGIA_SISTEMATICA_CHAPTERS.teo_sis_cap3,
      sections: [
        {
          type: 'storyHook',
          kicker: 'Visão Geral do Capítulo',
          title: 'Por que a fronteira exata da Bíblia é questão de vida espiritual?',
          text:
            'Se a Bíblia é o nosso alimento espiritual (Dt 32:47; Mt 4:4), precisamos saber com segurança **quais livros fazem parte dela e quais não fazem**. Retirar livros inspirados nos privaria de verdades e mandamentos de Deus; acrescentar escritos meramente humanos nos imporia cargas que Deus nunca ordenou (Dt 4:2). Essa lista de livros que pertencem à Bíblia chama-se **cânon**.',
        },
        {
          type: 'callout',
          variant: 'amber',
          kicker: 'O Critério Supremo da Canonicidade',
          title: 'A igreja CRIA o cânon ou apenas o RECONHECE?',
          text:
            'O critério supremo para um livro pertencer ao cânon é a **autoria divina** — não o voto ou carimbo de uma instituição humana. A igreja primitiva não concedeu autoridade divina a textos meramente humanos; ela **reconheceu** quais livros já traziam essa autoria divina.',
          note:
            '**Analogia da Casa da Moeda:** um perito policial consegue *reconhecer* se uma cédula é verdadeira ou falsa, mas nenhuma declaração policial transforma dinheiro falso em verdadeiro. Apenas o Tesouro Nacional produz moeda legítima; da mesma forma, **apenas Deus produz Escritura**.',
        },
        {
          type: 'card',
          title: '1. O Cânon do Antigo Testamento (do Sinai até ~435 a.C.)',
          titleColor: 'emerald',
          steps: [
            {
              text:
                '**O início no Sinai:** a primeira coleção escrita foram as duas tábuas dos Dez Mandamentos, *"escritas pelo dedo de Deus"* (Êx 31:18; 32:16) e depositadas na arca da aliança (Dt 10:5).',
            },
            {
              text:
                '**Crescimento autorizado por Deus:** Moisés acrescentou seus escritos ao lado da arca (Dt 31:24–26). Depois dele, Josué (Js 24:26), Samuel (1Sm 10:25) e os profetas subsequentes (Natã, Gade, Isaías, Jeremias — 1Cr 29:29; Jr 30:2–3) ampliaram o livro da aliança — algo que só ousariam fazer diante de Dt 4:2 por autorização expressa de Deus.',
            },
            {
              text:
                '**O encerramento (~435 a.C.):** os últimos profetas (Ageu, Zacarias, Malaquias) e livros históricos (Esdras, Neemias, Ester) situam-se no século V a.C. Depois de ~435 a.C., cessa a sucessão profética autoritativa — fato atestado por **1 Macabeus** (4:45–46; 9:27), **Flávio Josefo** (*Contra Ápion* 1.41), o **Talmude Babilônico** e **Qumran**.',
            },
            {
              text:
                '**O selo definitivo de Jesus e do NT:** nunca houve disputa entre Jesus e os líderes judeus sobre o alcance do cânon do AT. Jesus e os autores do NT citam o AT como autoridade divina **mais de 295 vezes**, e **nenhuma vez** citam os livros apócrifos como Escritura.',
              variant: 'amber',
            },
          ],
        },
        {
          type: 'card',
          title: '2. Por que os Protestantes Não Incluem os Apócrifos?',
          titleColor: 'rose',
          text:
            'Os **Apócrifos** (chamados de *deuterocanônicos* na tradição católica) foram escritos no período intertestamentário. Embora Jerônimo os tenha incluído na Vulgata Latina (404 d.C.), ele próprio os classificou como *"livros da igreja"*, não *"livros do cânon"*. Testemunhas cristãs antigas como **Melito de Sardes (~170 d.C.)**, **Orígenes** e **Atanásio (367 d.C.)** excluíram os apócrifos do cânon. Apenas em **1546 (Concílio de Trento)**, em resposta à Reforma Protestante, a Igreja Católica Romana os declarou oficialmente canônicos.',
          lines: [
            '1. **Não reivindicam** o mesmo tipo de autoridade divina que os escritos do AT.',
            '2. **Os judeus**, povo no qual se originaram, nunca os aceitaram como Palavra de Deus.',
            '3. **Nem Jesus nem os autores do NT** jamais os citaram como Escritura.',
            '4. **Contêm inconsistências históricas e doutrinárias** com o restante da Bíblia (ex.: criação a partir de matéria pré-existente em Sabedoria 11:17; esmola expiando pecados em Eclesiástico 3:30; orações pelos mortos/justificação por méritos).',
          ],
          note:
            'Conclusão equilibrada de Grudem: têm **valor histórico e linguístico** (registram coragem e história judaica do período), mas são palavras meramente humanas, **sem autoridade vinculante** para a fé e a prática cristãs.',
        },
        {
          type: 'card',
          title: '3. O Cânon do Novo Testamento e os 5 Livros Não-Apostólicos',
          titleColor: 'brand',
          text:
            'A escrita das Escrituras acompanha os grandes atos de Deus na **história da redenção**. Após o silêncio de 400 anos, o evento supremo — a vinda, morte e ressurreição do Messias — inaugura a produção do Novo Testamento pelos **apóstolos**, a quem Cristo prometeu o Espírito Santo para lembrar tudo o que ensinou e guiá-los a toda a verdade (Jo 14:26; 16:13–14).',
          steps: [
            {
              text:
                '**Autoridade apostólica equivalente aos profetas do AT:** Paulo declara que o que escreve *"é mandamento do Senhor"* (1Co 14:37) e fala em palavras ensinadas pelo Espírito (1Co 2:13).',
            },
            {
              text:
                '**Reconhecimento já dentro do próprio NT:** em **2 Pedro 3:15–16**, Pedro classifica todas as cartas de Paulo junto às *"outras Escrituras"* (*graphē*, termo técnico exclusivo para a Palavra escrita de Deus). Em **1 Timóteo 5:18**, Paulo introduz com *"a Escritura diz"* uma citação de Deuteronômio 25:4 **lado a lado com Lucas 10:7**.',
            },
            {
              text:
                '**Os 5 livros não escritos diretamente por apóstolos (Marcos, Lucas, Atos, Hebreus e Judas):** Marcos (ligado a Pedro), Lucas e Atos (ligados a Paulo) e Judas (irmão de Tiago e do Senhor) contaram com associação e respaldo apostólico. Já em **Hebreus** (cuja autoria humana levou Orígenes a dizer *"só Deus sabe"*), o fator decisivo foi o **caráter autoatestador**: a majestade de Cristo brilha de tal modo que as ovelhas reconhecem a voz do Pastor (Jo 10:27).',
            },
            {
              text:
                '**Listas finais dos 27 livros:** em **367 d.C.**, a 39ª Carta Pascal de **Atanásio** (Oriente) e, em **397 d.C.**, o **Concílio de Cartago** (Ocidente) confirmam exatamente os mesmos 27 livros que temos hoje.',
              variant: 'amber',
            },
          ],
        },
        {
          type: 'grid',
          cols: 2,
          cards: [
            {
              title: 'Por que o Cânon está Fechado?',
              titleColor: 'amber',
              borderColor: 'amber',
              lines: [
                '• **Hebreus 1:1–2:** Deus falou no passado pelos profetas, mas *"nestes últimos dias falou-nos pelo Filho"*. A revelação em Cristo é o clímax definitivo desta era redentora — concluído o registro apostólico, não se espera nova Escritura.',
                '• **Apocalipse 22:18–19:** a advertência contra acrescentar ou tirar palavras aplica-se **primariamente ao próprio livro do Apocalipse**, mas — por ser providencialmente o livro final da história redentora — funciona como **aplicação secundária** adequada para o encerramento de todo o cânon.',
              ],
            },
            {
              title: 'Como Sabemos que Temos os Livros Certos?',
              titleColor: 'emerald',
              borderColor: 'emerald',
              lines: [
                '• **Fundamento último — A fidelidade de Deus:** a preservação e reunião do cânon fazem parte da própria *história da redenção*. Deus, Pai soberano, não privaria sua igreja por ~2.000 anos daquilo que sustenta sua vida espiritual.',
                '• **Processo de convicção (2 fatores):** (1) o **Espírito Santo** nos convence ao lermos a Palavra viva e eficaz (Hb 4:12); (2) os **dados históricos** confirmam a escolha (não há candidato externo sério — textos como *Pastor de Hermas* ou *Evangelho de Tomé* trazem graves distorções doutrinárias — nem objeção sólida contra nenhum dos 66 livros).',
              ],
            },
          ],
        },
        {
          type: 'intuitionCheck',
          kicker: 'Teste de Intuição — Cenário Hipotético',
          question:
            'Se amanhã arqueólogos encontrassem uma carta genuína perdida do apóstolo Paulo, deveríamos adicioná-la à Bíblia?',
          nudge:
            'Pense nos dois lados que Grudem pondera: a autoridade apostólica vs. a preservação providencial do cânon.',
          answer:
            'Grudem mostra que a hipótese cria uma tensão entre a autoridade apostólica de Paulo e o fato de a carta não ter sido preservada pelos apóstolos para a igreja. Contudo, ele ressalta que o cenário é **puramente hipotético e altamente improvável**: seria praticamente impossível provar historicamente a autoria após mais de 1.900 anos e contradiria a fidelidade providencial de Deus deixar toda a igreja privada por quase dois milênios de algo que pretendesse incluir em sua revelação final em Cristo.',
        },
      ],
    },
  ],

  // ===========================================================================
  // 9 PERGUNTAS COMPLEXAS (3 POR CAPÍTULO)
  // ===========================================================================
  questions: [
    // ----------------------- CAPÍTULO 1 (3 QUESTÕES) -----------------------
    {
      id: 'teo_sis_c1_q1',
      topicId: 'teo_sis_cap1',
      topicName: 'Cap. 1 — Introdução à Teologia Sistemática',
      block: 'Teologia Sistemática • Parte 1',
      question:
        'Durante um grupo de estudos, um participante faz duas afirmações: (1) "Devemos abandonar a Teologia Sistemática e estudar apenas Teologia Bíblica, pois a Sistemática usa termos que nem existem na Bíblia, como Trindade e Encarnação"; e (2) "Se todos os temas se encaixam sem contradição, é sinal de que os teólogos forçaram o texto bíblico em um molde artificial". À luz do Capítulo 1 de Wayne Grudem, qual avaliação responde com maior precisão a essas duas críticas?',
      hint:
        'Lembre-se de qual é a relação de colaboração (e não rivalidade) entre Teologia Bíblica e Teologia Sistemática, por que termos não bíblicos podem ser legítimos e o que Grudem responde à objeção de que "os resultados são polidos demais".',
      options: [
        'As duas críticas têm razão parcial: a Sistemática deve evitar qualquer vocabulário ausente do texto bíblico e aceitar contradições reais entre autores bíblicos como prova de honestidade exegética.',
        'A Teologia Bíblica deve ser substituída pela Teologia Filosófica, pois apenas o raciocínio filosófico permite criar termos como Trindade e resolver contradições deixadas pelos autores humanos da Bíblia.',
        'A Teologia Sistemática se apoia nos resultados da Teologia Bíblica, pode usar termos sintetizadores (como Trindade) quando resumem fielmente múltiplas passagens, e a coerência interna — longe de indicar artifício — é esperada se Deus é o autor último da verdade (Sl 119:160).',
        'A única maneira de refutar essas críticas é provar que a ordem dos 57 capítulos da Sistemática segue exatamente a ordem cronológica em que os livros da Bíblia foram escritos.',
      ],
      correctIndex: 2,
      explanation:
        'Grudem mostra que a Teologia Sistemática **não compete** com a Teologia Bíblica, mas utiliza seus resultados históricos para responder *"o que toda a Bíblia nos ensina hoje?"*. Termos como *Trindade* e *encarnação* são sínteses legítimas quando resumem fielmente o ensino combinado de vários autores bíblicos. Quanto à acusação de ser "organizada demais", Grudem responde que devemos exigir críticas exegéticas específicas e lembrar que, na mente de Deus e na natureza da realidade, a verdade é internamente consistente (*"A soma da tua palavra é a verdade"*, Sl 119:160). A alternativa D erra porque Grudem afirma explicitamente que os capítulos podem ser lidos em qualquer ordem sem alterar as provas bíblicas.',
    },
    {
      id: 'teo_sis_c1_q2',
      topicId: 'teo_sis_cap1',
      topicName: 'Cap. 1 — Introdução à Teologia Sistemática',
      block: 'Teologia Sistemática • Parte 1',
      question:
        'Um estudante lê textos bíblicos que chamam o Pai de Deus (1Co 1:3), o Filho de Deus (Jo 20:28; Tt 2:13) e o Espírito Santo de Deus (At 5:3–4) e conclui por lógica estrita: "Portanto, existem três deuses". Ao ser confrontado com Deuteronômio 6:4 e Tiago 2:19 ("Deus é um só"), ele decide que a razão humana não serve para nada na teologia e passa a aceitar até contradições diretas como prova de fé. Segundo o princípio de Grudem sobre o uso da razão na teologia sistemática, onde estão os DOIS erros desse estudante?',
      hint:
        'Verifique como Grudem define (1) o limite exato para o uso de deduções lógicas a partir da Bíblia e (2) a diferença conceitual entre paradoxo e contradição.',
      options: [
        'Ele errou ao ler versículos do Novo Testamento antes do Antigo Testamento e ao tentar estudar teologia sem primeiro dominar a Teologia Histórica.',
        'Ele errou primeiro ao tratar sua dedução lógica como se tivesse a mesma autoridade da Escritura (mesmo contradizendo textos claros sobre a unidade de Deus), e depois errou ao confundir paradoxo com contradição, descartando o uso legítimo da razão sob a autoridade bíblica.',
        'Seu primeiro raciocínio estava correto pela lógica bíblica, mas ele errou ao consultar Tiago 2:19, pois a ética cristã não deve interferir em questões de teologia sistemática.',
        'Ele acertou ao abandonar a razão humana, pois 1 Coríntios 2:14 proíbe qualquer uso de inferência lógica na interpretação das Escrituras.',
      ],
      correctIndex: 1,
      explanation:
        'Grudem ensina que Jesus e os apóstolos usam a razão e fazem deduções a partir das Escrituras — portanto, abandonar a razão é um erro. Porém, nossa capacidade de inferência **não é infalível**: estamos livres para derivar conclusões lógicas *desde que não contradigam o ensino claro de outra passagem bíblica*. Assim, a dedução "três deuses" deve ser rejeitada diante de Dt 6:4 e Tg 2:19. Em vez de aceitar contradições reais (o que negaria a coerência de Deus), o cristão sustenta o **paradoxo** (*afirmação aparentemente contraditória que pode ser verdadeira e é plenamente reconciliada na mente de Deus*, Is 55:8–9): três Pessoas distintas, cada uma plenamente Deus, e um único Deus.',
    },
    {
      id: 'teo_sis_c1_q3',
      topicId: 'teo_sis_cap1',
      topicName: 'Cap. 1 — Introdução à Teologia Sistemática',
      block: 'Teologia Sistemática • Parte 1',
      question:
        'Considere duas afirmações feitas em uma igreja: (A) "Estudar Teologia Sistemática é desnecessário porque sugere que os teólogos organizam a verdade melhor do que a própria Bíblia"; (B) "Se estudarmos Sistemática, teremos de romper comunhão com qualquer cristão que discorde de nós sobre a forma de governo da igreja ou detalhes do milênio". Como o Capítulo 1 de Grudem avalia (A) e (B)?',
      hint:
        'Relacione (A) com a Grande Comissão (Mt 28:19–20) e nossa finitude de tempo/memória, e relacione (B) com o critério que separa doutrinas principais de doutrinas secundárias.',
      options: [
        'Ambas são falsas: (A) ignora que a Sistemática existe por causa da nossa finitude e para cumprir Mt 28:19–20 (sem negar a clareza ou suficiência da Bíblia), e (B) ignora a distinção entre doutrinas principais e secundárias — pontos como forma de governo eclesiástico têm baixo impacto sobre outras doutrinas e permitem comunhão genuína.',
        'Apenas (A) é falsa, pois (B) está correta: na teologia sistemática todas as doutrinas têm exatamente o mesmo peso e qualquer divergência impede a comunhão.',
        'Apenas (B) é falsa, pois (A) está correta: Grudem admite que a Bíblia não é suficientemente clara sozinha e precisa ser reorganizada por teólogos para ser compreendida.',
        'Ambas são verdadeiras, razão pela qual Grudem recomenda que a Teologia Sistemática seja estudada apenas em seminários e nunca por membros comuns da igreja.',
      ],
      correctIndex: 0,
      explanation:
        'Em relação a **(A)**, Grudem alerta explicitamente contra justificar a Teologia Sistemática como se ela "melhorasse" a Bíblia (o que negaria sua clareza e suficiência). A razão básica é obedecer à Grande Comissão (*ensinar tudo o que Jesus ordenou*, Mt 28:19–20), e sua necessidade prática decorre da nossa **finitude de tempo e memória**. Em relação a **(B)**, Grudem oferece um critério claro: **doutrinas principais** (como autoridade bíblica, Trindade, divindade de Cristo e justificação pela fé) impactam profundamente outras doutrinas e a vida cristã; já **doutrinas secundárias** (como governo da igreja ou detalhes da Ceia/milênio) têm impacto reduzido, permitindo comunhão genuína entre cristãos que divergem nesses pontos.',
    },

    // ----------------------- CAPÍTULO 2 (3 QUESTÕES) -----------------------
    {
      id: 'teo_sis_c2_q1',
      topicId: 'teo_sis_cap2',
      topicName: 'Cap. 2 — A Palavra de Deus',
      block: 'Teologia Sistemática • Parte 1',
      question:
        'Um teólogo argumenta: "Apenas Jesus Cristo (o Verbo encarnado) e a voz direta de Deus no Sinai possuem autoridade divina absoluta. Quando a mensagem de Deus passa por linguagem humana comum, lábios de profetas ou textos escritos por pessoas comuns, ela inevitavelmente se torna limitada em autoridade e veracidade". De acordo com o Capítulo 2 de Grudem, por que essa tese contradiz a própria evidência bíblica?',
      hint:
        'Observe o que Grudem demonstra sobre Êxodo 20, Mateus 3:17, Deuteronômio 18:18–20 e 1 Coríntios 14:37 quanto ao uso da linguagem humana e dos instrumentos humanos.',
      options: [
        'Porque na Bíblia apenas a comunicação escrita no Antigo Testamento usou linguagem humana, enquanto a comunicação pessoal direta de Deus no Sinai e no batismo de Jesus ocorreu em linguagem angelical.',
        'Porque somente os decretos criadores de Deus (Gn 1) e as tábuas escritas pelo dedo de Deus (Êx 31:18) possuem autoridade absoluta; os escritos apostólicos possuem autoridade derivada e menor.',
        'Porque o título "Palavra de Deus" aplicado a Jesus (Jo 1:1) é o uso mais frequente da expressão em toda a Bíblia, tornando irrelevantes as demais formas.',
        'Porque tanto na comunicação pessoal direta quanto na fala por profetas e na forma escrita (a Bíblia), Deus se expressou em linguagem humana comum sem qualquer perda de autoridade ou veracidade — descrer ou desobedecer a qualquer dessas formas equivale a descrer ou desobedecer ao próprio Deus.',
      ],
      correctIndex: 3,
      explanation:
        'Grudem refuta diretamente a ideia de que a linguagem humana "impede" ou "limita" a autoridade divina. Até mesmo a **comunicação pessoal direta** de Deus (como os Dez Mandamentos em Êx 20 ou a voz do Pai em Mt 3:17) foi proferida em **linguagem humana comum**, e ainda assim exigia fé e obediência absolutas. O mesmo se vê nas palavras por **lábios humanos** (Dt 18:18–20; Jr 1:9) e na **forma escrita** (Dt 31:24–26; 1Co 14:37 — *"o que eu vos escrevo é mandamento do Senhor"*). Em nenhum desses níveis ocorre diminuição da autoridade ou confiabilidade divina.',
    },
    {
      id: 'teo_sis_c2_q2',
      topicId: 'teo_sis_cap2',
      topicName: 'Cap. 2 — A Palavra de Deus',
      block: 'Teologia Sistemática • Parte 1',
      question:
        'Um grupo de estudo quer construir sua teologia sistemática tomando como base primária as impressões de comunicação pessoal direta que seus membros sentem receber hoje e a observação dos decretos de Deus na natureza, deixando a Bíblia em segundo plano. Segundo Grudem (Capítulo 2), por que essas outras formas — embora genuinamente sejam Palavra de Deus — são inadequadas como base primária da Teologia Sistemática?',
      hint:
        'Compare as cinco formas da Palavra de Deus listadas no capítulo e verifique o que falta às demais formas em comparação à Escritura escrita.',
      options: [
        'Porque os decretos de Deus cessaram após o sexto dia da criação e Deus nunca se comunicou pessoalmente com nenhum ser humano na história bíblica.',
        'Porque não ouvimos diretamente os decretos de Deus (só vemos seus efeitos), a comunicação pessoal direta é rara e carece de verificação pública confiável da memória e da origem divina, Cristo não está hoje em forma corpórea na terra e a fala profética canônica cessou — restando a Bíblia escrita como base pública, permanente e ordenadamente estudável.',
        'Porque os decretos de Deus e a comunicação pessoal direta não são verdadeiramente formas da Palavra de Deus, sendo apenas metáforas literárias criadas por teólogos posteriores.',
        'Porque a Bíblia proíbe observar a criação ou estudar a Pessoa de Cristo, restringindo a fé exclusivamente à memorização de textos legais do Antigo Testamento.',
      ],
      correctIndex: 1,
      explanation:
        'Grudem mostra com clareza por que a **Palavra de Deus escrita (a Bíblia)** é o foco primário da Teologia Sistemática: (1) Cristo, a Palavra como Pessoa, não está fisicamente na terra hoje para observação direta; (2) não ouvimos os decretos criadores/sustentadores (Hb 1:3), apenas vemos seus efeitos; (3) palavras de comunicação pessoal direta são raras e não permitem garantir a nós mesmos nem provar publicamente a outros precisão absoluta de memória e relato; (4) palavras canônicas por lábios humanos cessaram ao se completar o cânon do NT. Só a Escritura está disponível para **inspeção pública, exame repetido e debate mútuo** (Sl 1:1–2; Js 1:8; 2Tm 3:16).',
    },
    {
      id: 'teo_sis_c2_q3',
      topicId: 'teo_sis_cap2',
      topicName: 'Cap. 2 — A Palavra de Deus',
      block: 'Teologia Sistemática • Parte 1',
      question:
        'Ao analisar o momento em que Moisés coloca a lei por escrito e ordena sua guarda ao lado da arca e sua leitura pública periódica (Dt 31:9–13, 24–26), seguida por adições de Josué, Isaías e Jeremias, quais são os TRÊS benefícios estruturais que Grudem destaca na forma escrita da Palavra de Deus em comparação com depender apenas da tradição oral?',
      hint:
        'Pense no que acontece com o passar das gerações, com a profundidade do estudo e com o alcance das pessoas quando algo é colocado por escrito.',
      options: [
        'Substituir a ação do Espírito Santo, eliminar a necessidade de mestres na igreja e evitar que a mensagem precise ser traduzida para outras línguas.',
        'Aumentar gradualmente a autoridade divina das palavras (que era menor quando faladas oralmente), criar mistério reservado aos sacerdotes e impedir novas cópias.',
        'Preservação muito mais precisa através das gerações, possibilidade de inspeção repetida para estudo e debate cuidadosos, e acessibilidade muito mais ampla a qualquer pessoa em qualquer tempo.',
        'Restringir o conhecimento de Deus apenas ao povo de Israel, dispensar a memorização bíblica e transformar a fé em um sistema filosófico independente da história.',
      ],
      correctIndex: 2,
      explanation:
        'No Capítulo 2, Grudem elenca exatamente três ganhos práticos da forma escrita sem perda alguma de autoridade: **(1) Preservação mais precisa** para as gerações seguintes (superior à dependência de memória e repetição oral); **(2) Inspeção repetida**, possibilitando estudo cuidadoso, discussão e obediência mais completa; e **(3) Acessibilidade muito maior**, pois qualquer pessoa pode examinar o texto a qualquer momento, sem depender da presença física de quem o memorizou. Note também que a alternativa B erra ao dizer que a autoridade *aumentou* — a autoridade já era absoluta na forma falada e permaneceu absoluta na escrita.',
    },

    // ----------------------- CAPÍTULO 3 (3 QUESTÕES) -----------------------
    {
      id: 'teo_sis_c3_q1',
      topicId: 'teo_sis_cap3',
      topicName: 'Cap. 3 — O Cânon das Escrituras',
      block: 'Teologia Sistemática • Parte 1',
      question:
        'Em um debate sobre a autoridade da Bíblia, um interlocutor afirma: "Quem decidiu quais livros entraram na Bíblia foram concílios da igreja, como Cartago (397) e Trento (1546). Além disso, se a autoria apostólica fosse obrigatória, a Epístola aos Hebreus teria de ser excluída — logo, a autoridade do cânon depende em última instância da autoridade eclesiástica". Como Wayne Grudem (Capítulo 3) desmonta esse raciocínio?',
      hint:
        'Lembre-se da analogia da Casa da Moeda vs. investigador policial, da distinção entre o critério supremo da canonicidade e a autoria apostólica direta, e do porquê Hebreus foi reconhecido.',
      options: [
        'Mostrando que o critério supremo da canonicidade é a autoria divina (não a aprovação eclesiástica): a igreja apenas reconhece — como um perito reconhece moeda legítima — livros que já são Palavra de Deus; por isso Hebreus foi reconhecido por suas qualidades autoatestadoras de autoria divina mesmo sem consenso sobre seu autor humano, enquanto os apócrifos falham nos quatro critérios históricos e doutrinários.',
        'Argumentando que a igreja realmente criou a autoridade do Novo Testamento em 397 d.C., mas perdeu essa autoridade antes do Concílio de Trento em 1546.',
        'Afirmando que a Epístola aos Hebreus foi comprovadamente escrita pelo apóstolo Paulo segundo Orígenes, o que elimina qualquer necessidade de falar em caráter autoatestador.',
        'Defendendo que cada cristão individual hoje deve reabrir o cânon e decidir livremente quais livros entre os 66 e os apócrifos têm valor espiritual para sua vida.',
      ],
      correctIndex: 0,
      explanation:
        'O coração da doutrina do cânon em Grudem é que **somente Deus pode fazer Escritura** — a igreja não confere autoridade divina, apenas a **reconhece** (analogia do investigador que identifica dinheiro verdadeiro sem poder fabricá-lo). Quanto a **Hebreus**, embora Orígenes dissesse *"quem realmente escreveu a carta, só Deus sabe"*, o critério supremo é a **autoria divina**, não exclusivamente a assinatura direta de um apóstolo; o caráter **autoatestador** de Hebreus convenceu a igreja primitiva (Jo 10:27). Já os apócrifos, oficializados por Roma apenas em 1546 em resposta à Reforma, não reivindicam igual autoridade, nunca foram aceitos pelos judeus nem citados como Escritura por Jesus/NT e contêm contradições doutrinárias e históricas.',
    },
    {
      id: 'teo_sis_c3_q2',
      topicId: 'teo_sis_cap3',
      topicName: 'Cap. 3 — O Cânon das Escrituras',
      block: 'Teologia Sistemática • Parte 1',
      question:
        'Analise as seguintes evidências bíblicas discutidas por Grudem no Capítulo 3 sobre o reconhecimento e o fechamento do cânon do Novo Testamento:\nI. Em 2 Pedro 3:15–16, Pedro coloca todas as cartas de Paulo na categoria técnica de "Escrituras" (*graphē*), termo usado 51 vezes no NT para a Palavra escrita de Deus.\nII. Em 1 Timóteo 5:18, Paulo cita Deuteronômio 25:4 e Lucas 10:7 juntos sob a introdução "a Escritura diz".\nIII. Apocalipse 22:18–19 refere-se primariamente ao próprio livro do Apocalipse, mas — lido com Hebreus 1:1–2 na perspectiva da história da redenção — funciona como aplicação secundária adequada ao encerramento de todo o cânon.\nQuais afirmações refletem fielmente a exposição de Grudem?',
      hint:
        'Verifique com cuidado especialmente a afirmação III: Grudem diz que Apocalipse 22:18–19 se refere primariamente à Bíblia inteira ou primariamente ao próprio Apocalipse com aplicação secundária ao cânon?',
      options: [
        'Apenas I e II estão corretas, pois Grudem rejeita qualquer aplicação secundária de Apocalipse 22:18–19 ao cânon inteiro.',
        'Apenas II e III estão corretas, pois em 2 Pedro 3:16 Pedro distingue as cartas de Paulo das "Escrituras" do Antigo Testamento.',
        'Apenas I e III estão corretas, pois 1 Timóteo 5:18 cita apenas passagens encontradas no livro de Deuteronômio.',
        'I, II e III estão todas corretas e demonstram tanto o reconhecimento precoce de escritos do NT como Escritura quanto o fundamento bíblico do fechamento do cânon.',
      ],
      correctIndex: 3,
      explanation:
        'Todas as três afirmações reproduzem com precisão exegética o argumento de Grudem! **(I)** Em 2Pe 3:15–16, Pedro usa *graphē* ("as outras Escrituras") para englobar as cartas de Paulo ao lado do AT. **(II)** Em 1Tm 5:18, Paulo une Dt 25:4 e Lc 10:7 (*"O trabalhador é digno do seu salário"*, com as exatas palavras gregas) sob a fórmula *"a Escritura diz"*. **(III)** Grudem é cuidadosamente honesto com o contexto: a referência *primária* de Ap 22:18–19 é ao próprio livro do Apocalipse, mas — por estar providencialmente no encerramento histórico-redentivo do cânon e em harmonia com Hb 1:1–2 (revelação final no Filho nestes últimos dias) — oferece uma *aplicação secundária* legítima ao fechamento completo da Escritura.',
    },
    {
      id: 'teo_sis_c3_q3',
      topicId: 'teo_sis_cap3',
      topicName: 'Cap. 3 — O Cânon das Escrituras',
      block: 'Teologia Sistemática • Parte 1',
      question:
        'Um cristão pergunta: "Como posso ter certeza absoluta de que não ficou de fora nenhum livro inspirado (como o Evangelho de Tomé ou uma carta perdida de Paulo) nem entrou por engano algum livro humano nos 66 livros da nossa Bíblia?". De acordo com a conclusão do Capítulo 3 de Grudem, qual resposta articula corretamente o FUNDAMENTO ÚLTIMO e o PROCESSO DE CONFIRMAÇÃO dessa certeza?',
      hint:
        'Distinga "em que baseamos nossa confiança em última análise" dos dois fatores que atuam no processo pelo qual nos convencemos disso hoje.',
      options: [
        'O fundamento último é exclusivamente a reconstrução arqueológica dos manuscritos antigos; sem novas descobertas históricas, o cristão não pode ter confiança real no cânon.',
        'O fundamento último é o consenso unânime das tradições religiosas mundiais, pois textos como o Pastor de Hermas e o Evangelho de Tomé ensinam exatamente a mesma doutrina da Bíblia, tendo sido excluídos apenas por tamanho.',
        'O fundamento último é a fidelidade soberana de Deus — entendendo a preservação do cânon como parte integrante da história da redenção —, confirmada pelo processo em que o Espírito Santo nos convence ao lermos a Escritura (Hb 4:12) em harmonia com os dados históricos (que não revelam nenhum candidato externo forte nem objeção sólida contra os 66 livros).',
        'Não é possível ter certeza, pois se um dia encontrarem uma carta de Paulo ela deverá ser imediatamente anexada ao Novo Testamento, o que prova que o cânon continua aberto.',
      ],
      correctIndex: 2,
      explanation:
        'Grudem divide a resposta em dois planos complementares: **(1) Fundamento último:** nossa confiança repousa na **fidelidade de Deus, nosso Pai soberano**, pois a preservação e compilação do cânon fazem parte da própria história da redenção — Deus não deixaria sua igreja privada por quase 2.000 anos daquilo que sustenta sua vida espiritual (Dt 32:47; Mt 4:4). **(2) Processo de persuasão:** envolve o testemunho interno do **Espírito Santo** ao lermos as Escrituras (Hb 4:12) **e** o apoio dos **dados históricos** — nos quais nenhum escrito externo chega perto da Bíblia (obras como *Pastor de Hermas* e *Evangelho de Tomé* trazem graves distorções doutrinárias, e líderes como Inácio distinguiam claramente seus escritos dos apóstolos) e não há objeção sólida contra nenhum dos 66 livros.',
    },
  ],
};

export const teologiaSistematicaBlocks = [teologiaSistematicaParte1];
