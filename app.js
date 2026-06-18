// Voz das RAs - App Logic & Charts

// 1. Data Definitions
const RAsData = {
    "sol-nascente": {
        title: "Sol Nascente / Pôr do Sol",
        category: "INFRAESTRUTURA & SANEAMENTO",
        history: "Surgiu nos anos 90 como chácaras de agricultura e passou por uma expansão urbana explosiva e desregulada. Em 2022, tornou-se oficialmente a maior favela/comunidade urbana do Brasil em número de domicílios, superando a Rocinha (RJ). O crescimento desenfreado gerou um vácuo imenso de serviços públicos básicos.",
        stats: [
            { label: "População Estimada", val: "~95.000 moradores" },
            { label: "Renda Per Capita", val: "R$ 845,62 / mês" },
            { label: "Rede de Água", val: "95% cobertura formal" },
            { label: "Esgoto Formal", val: "65% cobertura" }
        ],
        problems: [
            { name: "Saneamento Básico (Esgoto/Água)", val: 5.0, class: "rose" },
            { name: "Pavimentação & Drenagem", val: 4.8, class: "amber" },
            { name: "Saúde Pública", val: 3.5, class: "violet" },
            { name: "Transporte Coletivo", val: 3.8, class: "cyan" },
            { name: "Segurança Pública", val: 3.5, class: "emerald" },
            { name: "Educação & Vagas Creches", val: 4.2, class: "pink" },
            { name: "Lazer, Esporte & Cultura", val: 4.5, class: "blue" },
            { name: "Regularização Fundiária", val: 4.5, class: "yellow" }
        ],
        charName: "Seu Raimundo (Pedreiro)",
        quote: '"Todo dia de chuva é a mesma humilhação de colocar sacola no pé para não sujar o sapato de trabalho no barro. A gente quer só trabalhar limpo."',
        storyDesc: "Raimundo caminha diariamente sob lama ou poeira até a parada de ônibus para ir trabalhar no Lago Sul. O barro do Sol Nascente testa a dignidade de quem construiu a cidade com as próprias mãos mas é esquecido à margem dela.",
        actionText: "Aceleração emergencial das obras de pavimentação e esgotamento nos setores de expansão recente (Trecho 3 e Fazendinha), além de melhoria de drenagem pluvial nas encostas."
    },
    "vicente-pires": {
        title: "Vicente Pires",
        category: "DRENAGEM & URBANIZAÇÃO",
        history: "Antiga colônia agrícola instituída na década de 70, Vicente Pires passou por parcelamento irregular massivo nos anos 90. Condomínios de classe média surgiram sem infraestrutura de captação de água pluvial. Por estar geograficamente situada abaixo de Taguatinga e Águas Claras, a cidade sofre com o volume de água pluvial adjacente.",
        stats: [
            { label: "População Estimada", val: "~75.000 moradores" },
            { label: "Renda Per Capita", val: "R$ 3.800,00 (Média-Alta)" },
            { label: "Rede de Água", val: "98% cobertura formal" },
            { label: "Déficit Drenagem", val: "Crítico em enxurradas" }
        ],
        problems: [
            { name: "Saneamento Básico (Esgoto/Água)", val: 2.5, class: "rose" },
            { name: "Pavimentação & Drenagem", val: 5.0, class: "amber" },
            { name: "Saúde Pública", val: 3.0, class: "violet" },
            { name: "Transporte Coletivo", val: 3.2, class: "cyan" },
            { name: "Segurança Pública", val: 2.8, class: "emerald" },
            { name: "Educação & Vagas Creches", val: 3.0, class: "pink" },
            { name: "Lazer, Esporte & Cultura", val: 3.5, class: "blue" },
            { name: "Regularização Fundiária", val: 4.2, class: "yellow" }
        ],
        charName: "Mariana (Comerciante)",
        quote: '"Quando o céu escurece de tarde, o coração gela. Sei que tenho cinco minutos para trancar a loja e colocar as barreiras na porta, senão a lama destrói tudo."',
        storyDesc: "Mariana é dona de uma pequena confeitaria na famosa Rua 3. Já perdeu estoques e eletrodomésticos quatro vezes devido a enxurradas violentas que arrastam carros e abrem crateras gigantescas na sua calçada.",
        actionText: "Conclusão e auditoria dos lotes de obras das galerias pluviais secundárias e bacias de retenção, além de indenização e incentivos para reestruturação dos comerciantes afetados."
    },
    "estrutural": {
        title: "Estrutural (Santa Luzia)",
        category: "VULNERABILIDADE SOCIAL & AMBIENTAL",
        history: "Surgiu na esteira da criação do Lixão da Estrutural, que por 60 anos recebeu todo o resíduo do DF. Após o fechamento do lixão em 2018, a comunidade tentou transicionar economicamente, mas a extrema vulnerabilidade social e os passivos de poluição permanecem críticos, especialmente na ocupação Santa Luzia.",
        stats: [
            { label: "População Estimada", val: "~40.000 moradores" },
            { label: "Renda Per Capita", val: "R$ 815,85 (Média-Baixa)" },
            { label: "Santa Luzia Esgoto", val: "0% cobertura formal" },
            { label: "Santa Luzia Água", val: "0% cobertura formal" }
        ],
        problems: [
            { name: "Saneamento Básico (Esgoto/Água)", val: 5.0, class: "rose" },
            { name: "Pavimentação & Drenagem", val: 3.5, class: "amber" },
            { name: "Saúde Pública", val: 4.0, class: "violet" },
            { name: "Transporte Coletivo", val: 3.5, class: "cyan" },
            { name: "Segurança Pública", val: 4.5, class: "emerald" },
            { name: "Educação & Vagas Creches", val: 4.5, class: "pink" },
            { name: "Lazer, Esporte & Cultura", val: 4.2, class: "blue" },
            { name: "Regularização Fundiária", val: 4.8, class: "yellow" }
        ],
        charName: "Dona Antônia (Recicladora)",
        quote: '"Fecharam o lixão e disseram que a cidade ia melhorar. Mas a gente continua sem um pingo de água limpa na torneira. O lixo sumiu, nós não."',
        storyDesc: "Dona Antônia vive na ocupação de Santa Luzia, sem rede de água encanada ou esgoto. Ela caminha sob o sol carregando baldes pesados e luta contra as sequelas da poluição do solo deixada por décadas de descaso ambiental.",
        actionText: "Regularização humanitária e instalação imediata do projeto Água Legal na comunidade de Santa Luzia, com inclusão socioeconômica assistida de ex-catadores."
    },
    "ceilandia": {
        title: "Ceilândia",
        category: "SERVIÇOS PÚBLICOS & SAÚDE",
        history: "Criada em 1971 pela Campanha de Erradicação de Invasões (CEI) para retirar famílias de baixa renda do Plano Piloto. Desenvolveu-se como a RA mais populosa do DF, com forte identidade de migração nordestina e cultura urbana rica. Sofre com a disparidade na distribuição de serviços de urgência do estado.",
        stats: [
            { label: "População Estimada", val: "~292.000 (Maior do DF)" },
            { label: "Renda Per Capita", val: "R$ 1.350,00 (Média-Baixa)" },
            { label: "Rede de Água", val: "99% cobertura" },
            { label: "Esgoto Formal", val: "96% cobertura" }
        ],
        problems: [
            { name: "Saneamento Básico (Esgoto/Água)", val: 2.0, class: "rose" },
            { name: "Pavimentação & Drenagem", val: 2.5, class: "amber" },
            { name: "Saúde Pública", val: 5.0, class: "violet" },
            { name: "Transporte Coletivo", val: 4.0, class: "cyan" },
            { name: "Segurança Pública", val: 4.2, class: "emerald" },
            { name: "Educação & Vagas Creches", val: 3.8, class: "pink" },
            { name: "Lazer, Esporte & Cultura", val: 3.0, class: "blue" },
            { name: "Regularização Fundiária", val: 2.5, class: "yellow" }
        ],
        charName: "Seu Francisco (Aposentado)",
        quote: '"Para conseguir passar no cardiologista eu tenho que chegar na calçada do hospital às três da manhã. No frio, deitado no papelão. Isso não é saúde."',
        storyDesc: "Francisco tem 66 anos e sofre de hipertensão crônica. Suas madrugadas são marcadas pelo frio e pela humilhação das filas na calçada do Hospital Regional de Ceilândia na esperança de conseguir atendimento.",
        actionText: "Ampliação emergencial da escala de médicos plantonistas nas UPAs da Expansão do Setor O e Ceilândia Centro, além de mutirão de consultas especializadas no HRC."
    },
    "planaltina": {
        title: "Planaltina / Arapoanga",
        category: "MOBILIDADE & DISTÂNCIA",
        history: "A região administrativa mais antiga do DF (1859), preserva história colonial mas cresceu com enormes carências em suas expansões periféricas, como no Arapoanga (RA própria desde 2022). A distância física de 40km do Plano Piloto atua como uma barreira socioeconômica invisível.",
        stats: [
            { label: "População Estimada", val: "~200.000 moradores" },
            { label: "Renda Per Capita", val: "R$ 1.150,00 (Média-Baixa)" },
            { label: "Rede de Água", val: "94% cobertura" },
            { label: "Esgoto Formal", val: "78% cobertura" }
        ],
        problems: [
            { name: "Saneamento Básico (Esgoto/Água)", val: 3.2, class: "rose" },
            { name: "Pavimentação & Drenagem", val: 3.5, class: "amber" },
            { name: "Saúde Pública", val: 4.0, class: "violet" },
            { name: "Transporte Coletivo", val: 4.8, class: "cyan" },
            { name: "Segurança Pública", val: 3.8, class: "emerald" },
            { name: "Educação & Vagas Creches", val: 4.0, class: "pink" },
            { name: "Lazer, Esporte & Cultura", val: 3.8, class: "blue" },
            { name: "Regularização Fundiária", val: 3.5, class: "yellow" }
        ],
        charName: "Joana (Estudante da UnB)",
        quote: '"Eu gasto quatro horas do meu dia dentro de ônibus lotados. Quando chego na universidade, já estou exausta. A distância rouba meus estudos e meu sono."',
        storyDesc: "Joana estuda enfermagem e reside no Arapoanga. Acorda antes do nascer do sol e enfrenta ônibus lotados e vias escuras na volta à noite, mostrando como o transporte precário restringe oportunidades para a juventude.",
        actionText: "Aceleração das obras do terminal rodoviário do Arapoanga, criação de linhas semiexpressas diretas via BR-020 e melhoria da iluminação nos pontos de parada."
    },
    "aguas-claras": {
        title: "Águas Claras",
        category: "ADENSAMENTO & MOBILIDADE",
        history: "Projetada no início dos anos 90, Águas Claras tornou-se a maior concentração de torres residenciais da América Latina. O adensamento urbano acelerado superou a capacidade de escoamento viário e de implantação de equipamentos públicos essenciais locais.",
        stats: [
            { label: "População Estimada", val: "~120.000 moradores" },
            { label: "Renda Per Capita", val: "R$ 4.800,00 (Média-Alta)" },
            { label: "Escolas Públicas", val: "0 dentro do bairro" },
            { label: "Equipamentos Saúde", val: "0 postos de saúde / UPAs" }
        ],
        problems: [
            { name: "Saneamento Básico (Esgoto/Água)", val: 0.5, class: "rose" },
            { name: "Pavimentação & Drenagem", val: 3.0, class: "amber" },
            { name: "Saúde Pública", val: 4.0, class: "violet" },
            { name: "Transporte Coletivo", val: 4.5, class: "cyan" },
            { name: "Segurança Pública", val: 2.2, class: "emerald" },
            { name: "Educação & Vagas Creches", val: 4.5, class: "pink" },
            { name: "Lazer, Esporte & Cultura", val: 2.0, class: "blue" },
            { name: "Regularização Fundiária", val: 1.0, class: "yellow" }
        ],
        charName: "Carlos (Gerente de Marketing)",
        quote: '"A gente mora no 20º andar de um prédio super moderno, mas fica parado 1 hora na saída da garagem por causa do trânsito na EPTG. E quando chove forte, rezo para a garagem não alagar."',
        storyDesc: "Carlos vive com sua família em uma das principais avenidas. Ele planeja sua rotina minuciosamente em função dos congestionamentos extremos que paralisam a cidade vertical devido às poucas rotas de saída.",
        actionText: "Construção de novas vias marginais de escoamento conectando ao metrô, criação de ciclovias integradoras e implantação imediata de uma UBS regional."
    },
    "sudoeste": {
        title: "Sudoeste / Octogonal",
        category: "MOBILIDADE & SATURAÇÃO URBANA",
        history: "Planejado como bairro nobre horizontal de média densidade, o Sudoeste destaca-se pela alta qualidade de vida. No entanto, o elevado índice de veículos particulares por domicílio gerou conflitos de estacionamento e gargalos nas vias de acesso externas.",
        stats: [
            { label: "População Estimada", val: "~55.000 moradores" },
            { label: "Renda Per Capita", val: "R$ 9.800,00 (Altíssima)" },
            { label: "Veículos / Domicílio", val: "Média superior a 2.1" },
            { label: "Rede de Água/Esgoto", val: "100% universalizada" }
        ],
        problems: [
            { name: "Saneamento Básico (Esgoto/Água)", val: 0.1, class: "rose" },
            { name: "Pavimentação & Drenagem", val: 1.8, class: "amber" },
            { name: "Saúde Pública", val: 1.5, class: "violet" },
            { name: "Transporte Coletivo", val: 3.2, class: "cyan" },
            { name: "Segurança Pública", val: 1.8, class: "emerald" },
            { name: "Educação & Vagas Creches", val: 1.0, class: "pink" },
            { name: "Lazer, Esporte & Cultura", val: 1.5, class: "blue" },
            { name: "Regularização Fundiária", val: 3.0, class: "yellow" }
        ],
        charName: "Beatriz (Servidora Pública)",
        quote: '"Para sair do Sudoeste de manhã é um gargalo imenso na EPIA. E de noite, é uma novela achar vaga para visitas perto do bloco. Falta espaço para tanta gente."',
        storyDesc: "Beatriz trabalha no centro de Brasília. Apesar de morar perto de tudo, ela convive com calçadas e gramados invadidos por veículos devido à saturação de espaço urbano para carros particulares.",
        actionText: "Melhoria na sincronização dos semáforos de saída, fiscalização de estacionamento abusivo e incentivo a modais ativos compartilhados."
    },
    "itapoan": {
        title: "Itapoã",
        category: "CONSOLIDAÇÃO URBANA & LAZER",
        history: "Surgiu como ocupação informal nos anos 2000 e foi oficializado em 2005. O crescimento explosivo de moradias populares gerou demandas urgentes de pavimentação secundária, regularização jurídica de interesse social (ARIS) e infraestrutura esportiva/cultural.",
        stats: [
            { label: "População Estimada", val: "~65.000 moradores" },
            { label: "Renda Per Capita", val: "R$ 1.100,00 (Média-Baixa)" },
            { label: "Rede Coletora Esgoto", val: "82% de cobertura" },
            { label: "Equipamentos Lazer", val: "Crítico / Muito escasso" }
        ],
        problems: [
            { name: "Saneamento Básico (Esgoto/Água)", val: 3.8, class: "rose" },
            { name: "Pavimentação & Drenagem", val: 4.0, class: "amber" },
            { name: "Saúde Pública", val: 3.5, class: "violet" },
            { name: "Transporte Coletivo", val: 3.8, class: "cyan" },
            { name: "Segurança Pública", val: 3.2, class: "emerald" },
            { name: "Educação & Vagas Creches", val: 4.2, class: "pink" },
            { name: "Lazer, Esporte & Cultura", val: 4.5, class: "blue" },
            { name: "Regularização Fundiária", val: 4.0, class: "yellow" }
        ],
        charName: "Thiago (Barbeiro Empreendedor)",
        quote: '"No Itapoã, talento e vontade de crescer não faltam. O que falta é uma praça, uma quadra ou um espaço de cultura para afastar os meninos da rua."',
        storyDesc: "Thiago abriu sua barbearia de garagem no Del Lago. Ele atende os jovens locais e sonha em criar oficinas de leitura, mas esbarra nas constantes quedas de energia e na ausência completa de espaços de lazer públicos.",
        actionText: "Construção de praças integradas de esportes (PEC), conclusão da pavimentação asfáltica e implantação de um centro de juventude local."
    },
    "arniqueira": {
        title: "Arniqueira",
        category: "INFRAESTRUTURA & MEIO AMBIENTE",
        history: "Antiga colônia agrícola parcelada de forma irregular para chácaras de classe média e condomínios horizontais. Tornou-se RA em 2019. Classificada como ARINE (Interesse Específico), enfrenta o desafio de implantar a rede coletora de esgoto e gerir a pressão ambiental nos mananciais.",
        stats: [
            { label: "População Estimada", val: "~45.000 moradores" },
            { label: "Renda Per Capita", val: "R$ 3.200,00 (Média-Alta)" },
            { label: "Déficit Esgoto Formal", val: "~40% dependente de fossas" },
            { label: "Regularização Terracap", val: "Onerosa por morador" }
        ],
        problems: [
            { name: "Saneamento Básico (Esgoto/Água)", val: 4.5, class: "rose" },
            { name: "Pavimentação & Drenagem", val: 3.8, class: "amber" },
            { name: "Saúde Pública", val: 2.8, class: "violet" },
            { name: "Transporte Coletivo", val: 3.0, class: "cyan" },
            { name: "Segurança Pública", val: 2.5, class: "emerald" },
            { name: "Educação & Vagas Creches", val: 3.2, class: "pink" },
            { name: "Lazer, Esporte & Cultura", val: 3.0, class: "blue" },
            { name: "Regularização Fundiária", val: 4.0, class: "yellow" }
        ],
        charName: "Roberto (Mestre de Obras)",
        quote: '"A gente constrói mansões de milhões em Arniqueira, mas ainda tem que chamar caminhão limpa-fossa todo mês. É o atraso no saneamento."',
        storyDesc: "Roberto mora há anos na região. Ele convive com as constantes despesas de fossas sépticas e as preocupações com o pagamento da taxa de compra do lote histórico para a Terracap.",
        actionText: "Implantação emergencial da rede coletora de esgoto da Caesb ligada à estação de tratamento principal, e flexibilização das taxas urbanísticas de compra direta."
    },
    "santa-maria": {
        title: "Santa Maria (Porto Rico)",
        category: "EXCLUSÃO SANITÁRIA & CRECHES",
        history: "O Setor Porto Rico surgiu na periferia de Santa Maria nos anos 2000 como ocupação popular de moradia. Superou as ameaças iniciais de despejo, mas caminha a passos lentos nas intervenções urbanísticas de REURB-S. A carência de esgoto e creches públicas pune severamente as mães trabalhadoras locais.",
        stats: [
            { label: "População Estimada", val: "~15.000 moradores (Porto Rico)" },
            { label: "Renda Per Capita", val: "R$ 900,00 (Baixa Renda)" },
            { label: "Esgoto Porto Rico", val: "< 25% com esgoto formal" },
            { label: "Déficit Creches", val: "Fila Crítica / Muito Alta" }
        ],
        problems: [
            { name: "Saneamento Básico (Esgoto/Água)", val: 4.8, class: "rose" },
            { name: "Pavimentação & Drenagem", val: 4.5, class: "amber" },
            { name: "Saúde Pública", val: 3.8, class: "violet" },
            { name: "Transporte Coletivo", val: 3.5, class: "cyan" },
            { name: "Segurança Pública", val: 3.5, class: "emerald" },
            { name: "Educação & Vagas Creches", val: 4.6, class: "pink" },
            { name: "Lazer, Esporte & Cultura", val: 4.5, class: "blue" },
            { name: "Regularização Fundiária", val: 4.2, class: "yellow" }
        ],
        charName: "Dona Francisca (Diarista)",
        quote: '"Para trabalhar fora e sustentar meus filhos, preciso pagar metade da diária para uma vizinha cuidar do meu menor por falta de vaga em creche pública. É muito difícil."',
        storyDesc: "Francisca vive com os filhos na Porto Rico. Diarista no Plano Piloto, ela luta diariamente contra a lama da rua e a escassez absoluta de creches públicas para manter sua renda familiar mínima.",
        actionText: "Conclusão das redes de água e esgoto do Setor Porto Rico pela Caesb e implantação imediata de um Centro de Educação da Primeira Infância (CEPI)."
    },
    "recanto-emas": {
        title: "Recanto das Emas",
        category: "VULNERABILIDADE SOCIAL & LAZER",
        history: "Fundado na década de 90 como polo de assentamento popular do GDF. Enquanto a área principal se consolidou, o Setor de Chácaras e expansões periféricas cresceram sob um vácuo de infraestrutura física e urbana, gerando ociosidade juvenil e problemas de iluminação.",
        stats: [
            { label: "População Estimada", val: "~150.000 moradores (Total RA)" },
            { label: "Renda Per Capita", val: "R$ 1.100,00 (Baixa Renda)" },
            { label: "Esgoto nas Chácaras", val: "~45% cobertura de rede" },
            { label: "Equipamentos Lazer", val: "Quase inexistente" }
        ],
        problems: [
            { name: "Saneamento Básico (Esgoto/Água)", val: 3.5, class: "rose" },
            { name: "Pavimentação & Drenagem", val: 3.5, class: "amber" },
            { name: "Saúde Pública", val: 4.0, class: "violet" },
            { name: "Transporte Coletivo", val: 3.8, class: "cyan" },
            { name: "Segurança Pública", val: 4.2, class: "emerald" },
            { name: "Educação & Vagas Creches", val: 4.4, class: "pink" },
            { name: "Lazer, Esporte & Cultura", val: 4.2, class: "blue" },
            { name: "Regularização Fundiária", val: 3.5, class: "yellow" }
        ],
        charName: "Marcos (Eletricista Autônomo)",
        quote: '"A gente vive no breu aqui no Setor de Chácaras. Parada de ônibus escura de madrugada é prato cheio para assalto. E as crianças não têm sequer uma praça para brincar."',
        storyDesc: "Marcos e a esposa sobrevivem de bicos elétricos e costuras. Eles lidam diariamente com a falta de policiamento em vias sem lâmpadas e o vácuo de lazer para as crianças da comunidade.",
        actionText: "Instalação de iluminação pública eficiente de LED nas vias do Setor de Chácaras, policiamento preventivo e construção de praças poliesportivas."
    },
    "paranoa": {
        title: "Paranoá (Paranoá Parque)",
        category: "ADENSAMENTO & INFRAESTRUTURA SOCIAL",
        history: "Megaprojeto de moradias verticais inaugurado a partir de 2014 para abrigar famílias de baixa renda. A entrega rápida de mais de 6.000 apartamentos gerou uma densidade de 25 mil moradores sem que a rede de saneamento, escolas públicas e UPAs do Paranoá fossem ampliadas.",
        stats: [
            { label: "População Estimada", val: "~85.000 moradores (Total RA)" },
            { label: "Renda Per Capita", val: "R$ 1.250,00 (Baixa Renda)" },
            { label: "Pressão de Água", val: "Problema grave em andares" },
            { label: "Fila de Creches", val: "> 400 crianças aguardando" }
        ],
        problems: [
            { name: "Saneamento Básico (Esgoto/Água)", val: 3.5, class: "rose" },
            { name: "Pavimentação & Drenagem", val: 3.0, class: "amber" },
            { name: "Saúde Pública", val: 3.8, class: "violet" },
            { name: "Transporte Coletivo", val: 4.2, class: "cyan" },
            { name: "Segurança Pública", val: 3.5, class: "emerald" },
            { name: "Educação & Vagas Creches", val: 4.5, class: "pink" },
            { name: "Lazer, Esporte & Cultura", val: 4.0, class: "blue" },
            { name: "Regularização Fundiária", val: 3.2, class: "yellow" }
        ],
        charName: "Camila (Atendente Telemarketing)",
        quote: '"Morar no 4º andar significa ficar sem água na torneira de tarde porque a pressão não sobe. E para trabalhar, preciso andar 2 km para deixar meu filho com a avó porque a fila da creche é eterna."',
        storyDesc: "Camila é mãe solo e lida com o isolamento urbano do condomínio planejado sem equipamentos públicos básicos de base. Sua rotina envolve pressões viárias e escassez sanitária constante.",
        actionText: "Ajuste na pressurização da rede da Caesb para os blocos verticais do Paranoá Parque e ampliação emergencial de creches públicas conveniadas."
    },
    "sobradinho": {
        title: "Sobradinho / Sobradinho II",
        category: "EIXO NORTE & MOBILIDADE",
        history: "Criada em 1960 para reassentar famílias dos acampamentos da Vila Amauri e do Bananal, Sobradinho (RA V) consolidou-se como polo residencial do extremo norte do DF. Sobradinho II, desmembrada em 1990, absorveu expansão popular sem planejamento integrado. O eixo norte — Sobradinho, Planaltina, Fercal e São Sebastião — depende da BR-020 e da EPIA, saturadas e sem corredor BRT pleno.",
        stats: [
            { label: "População (Sobradinho)", val: "70.608 hab. (PDAD 2024)" },
            { label: "Ruas que alagam na chuva", val: "23,8% dos domicílios" },
            { label: "Entulho irregular", val: "27,2% nas proximidades" },
            { label: "Trabalho: usa automóvel", val: "58,7% dos ocupados" }
        ],
        problems: [
            { name: "Saneamento Básico (Esgoto/Água)", val: 2.8, class: "rose" },
            { name: "Pavimentação & Drenagem", val: 3.8, class: "amber" },
            { name: "Saúde Pública", val: 3.2, class: "violet" },
            { name: "Transporte Coletivo", val: 4.5, class: "cyan" },
            { name: "Segurança Pública", val: 3.0, class: "emerald" },
            { name: "Educação & Vagas Creches", val: 3.0, class: "pink" },
            { name: "Lazer, Esporte & Cultura", val: 2.5, class: "blue" },
            { name: "Regularização Fundiária", val: 2.8, class: "yellow" }
        ],
        charName: "Edson (Motorista de aplicativo)",
        quote: '"Moro em Sobradinho e trabalho no Plano Piloto. Todo dia é BR-020 lotada ou EPIA parada. Quem não tem carro depende de ônibus que demora demais."',
        storyDesc: "Edson acorda às 5h para cruzar o eixo norte até o centro. A PDAD 2024 mostra que quase 6 em cada 10 trabalhadores de Sobradinho usam automóvel — sinal de transporte coletivo insuficiente. Na chuva, quase 1 em 4 domicílios relata ruas alagadas.",
        actionText: "Linhas semiexpressas Sobradinho–Plano Piloto via BR-020, conclusão da pavimentação da DF-440 em Sobradinho II e mutirão de drenagem pluvial nos setores com 23,8% de alagamento."
    },
    "fercal": {
        title: "Fercal",
        category: "ISOLAMENTO & VULNERABILIDADE",
        history: "RA no extremo norte do DF, limítrofe a Sobradinho II. Formada por chácaras e assentamentos rurais, concentra uma das menores rendas per capita do Distrito Federal e figura entre as piores em mobilidade no IBEU-DF. A distância de ~40 km do Plano Piloto transforma serviços básicos em jornada extenuante.",
        stats: [
            { label: "Renda Per Capita", val: "R$ 959,90 / mês" },
            { label: "Posição no DF", val: "3ª menor renda per capita" },
            { label: "Mobilidade (IBEU)", val: "Entre as piores RAs" },
            { label: "IVS-DF", val: "Vulnerabilidade social elevada" }
        ],
        problems: [
            { name: "Saneamento Básico (Esgoto/Água)", val: 4.0, class: "rose" },
            { name: "Pavimentação & Drenagem", val: 4.5, class: "amber" },
            { name: "Saúde Pública", val: 4.2, class: "violet" },
            { name: "Transporte Coletivo", val: 5.0, class: "cyan" },
            { name: "Segurança Pública", val: 3.5, class: "emerald" },
            { name: "Educação & Vagas Creches", val: 4.0, class: "pink" },
            { name: "Lazer, Esporte & Cultura", val: 4.5, class: "blue" },
            { name: "Regularização Fundiária", val: 4.2, class: "yellow" }
        ],
        charName: "Dona Maria (Aposentada)",
        quote: '"Aqui no Fercal o ônibus passa raro. Para ir ao médico de verdade, é pegar estrada de terra e depois mais duas conduções."',
        storyDesc: "Dona Maria vive no topo do mapa do DF, vizinha a Sobradinho II. Com renda per capita de R$ 959,90, ela representa a RA esquecida: entulho irregular, transporte precário e distância que impede emprego e saúde de qualidade.",
        actionText: "Regularização fundiária humanitária, linhas de ônibus regulares Fercal–Sobradinho–Plano Piloto e UBS com horário ampliado no extremo norte."
    },
    "sao-sebastiao": {
        title: "São Sebastião",
        category: "EXPANSÃO URBANA & VIAS",
        history: "RA do eixo norte-leste que cresceu rápido como destino de moradia popular acessível. Integra o Bloco 3 de prioridade do PDOT (expansão urbana). A DF-473 concentra o gargalo viário diário — crescimento habitacional sem drenagem e transporte proporcional.",
        stats: [
            { label: "Prioridade PDOT", val: "Bloco 3 — Expansão Urbana" },
            { label: "Gargalo principal", val: "DF-473 (congestionamento diário)" },
            { label: "Ruas alagadas (DF)", val: "31,6% dos domicílios" },
            { label: "Eixo viário", val: "Norte/Leste — BR-020 adjacente" }
        ],
        problems: [
            { name: "Saneamento Básico (Esgoto/Água)", val: 3.5, class: "rose" },
            { name: "Pavimentação & Drenagem", val: 4.2, class: "amber" },
            { name: "Saúde Pública", val: 3.5, class: "violet" },
            { name: "Transporte Coletivo", val: 4.6, class: "cyan" },
            { name: "Segurança Pública", val: 3.8, class: "emerald" },
            { name: "Educação & Vagas Creches", val: 3.8, class: "pink" },
            { name: "Lazer, Esporte & Cultura", val: 3.5, class: "blue" },
            { name: "Regularização Fundiária", val: 3.5, class: "yellow" }
        ],
        charName: "Anderson (Técnico de informática)",
        quote: '"São Sebastião cresceu, mas a DF-473 não aguenta. Todo dia é fila. Quando chove, some calçada e sobra lama."',
        storyDesc: "Anderson perde horas no trânsito da DF-473 para chegar ao emprego. A expansão urbana do eixo norte-leste — junto a Sobradinho e Planaltina — prova que moradia barata sem infraestrutura custa tempo, saúde e oportunidade.",
        actionText: "Duplicação e drenagem da DF-473, reforço de linhas de ônibus inter-RA e obras de contenção pluvial nos setores com alagamento recorrente."
    }
};

const ScriptsData = {
    "sol-nascente": {
        title: "Sol Nascente: O Preço da Invisibilidade",
        meta: {
            style: "Instagram Reels (9:16)",
            duration: "~ 60s",
            music: "Melancólica de piano que cresce com batidas fortes no final",
            trigger: "Empatia e dignidade"
        },
        narrationOnly: "Você usaria sacolas plásticas nos pés para poder ir trabalhar? Este é o Seu Raimundo. Há mais de 20 anos ele mora no Sol Nascente, no Distrito Federal. Apenas a alguns quilômetros do centro do poder do país, a realidade dele é lutar contra o barro para não perder o ônibus das 5 da manhã. Segundo o Censo 2022 do IBGE, o Sol Nascente reúne 70 mil moradores — a segunda maior favela e comunidade urbana do Brasil em população. Mas esse número não traz orgulho, traz urgência. Com renda per capita de R$ 845,62, entre as menores do DF, a falta de saneamento e asfalto definitivo não é apenas um problema de engenharia... é uma barreira de dignidade. Todo dia de chuva é a mesma batalha invisível para manter a própria dignidade limpa. O Sol Nascente não quer mais ser apenas um número nas estatísticas. Quer o básico para viver. Compartilhe essa história para que ela deixe de ser invisível.",
        timeline: [
            { time: "00:00 - 00:07", video: "Close-up em sacola plástica sendo amarrada sobre sapato social. Pé pisa na lama vermelha.", audio: "Você usaria sacolas plásticas nos pés para poder ir trabalhar?", sfx: "Passos pesados afundando no barro úmido e som de chuva leve." },
            { time: "00:07 - 00:20", video: "Plano médio de Seu Raimundo caminhando na lama sob garoa fina. Casas sem reboco ao fundo.", audio: "Este é o Seu Raimundo. Há mais de 20 anos ele mora no Sol Nascente. A poucos quilômetros do poder do país, a realidade dele é lutar contra o barro para não perder o ônibus das 5.", sfx: "Vento do Cerrado e barulho de ônibus antigo passando." },
            { time: "00:20 - 00:35", video: "Infográfico: '70.908 moradores — 2ª FCU mais populosa do Brasil (IBGE 2022)'. Renda: R$ 845,62 per capita.", audio: "O IBGE confirma: 70 mil moradores, a segunda maior comunidade urbana do país. Com uma das menores rendas per capita do DF. Mas o título não traz orgulho. A falta de saneamento é barreira de dignidade.", sfx: "Trilha sonora melancólica entra de fundo." },
            { time: "00:35 - 00:48", video: "Seu Raimundo chega no asfalto, tira as sacolas plásticas, revela sapato limpo e entra no ônibus.", audio: "Todo dia de chuva é a mesma batalha invisível para manter a dignidade limpa. O asfalto chega para alguns, mas as expansões continuam esquecidas.", sfx: "Som de porta de ônibus fechando e motor arrancando." },
            { time: "00:48 - 01:00", video: "Tela preta com texto: 'Até quando a dignidade vai depender de uma sacola?'.", audio: "O Sol Nascente não quer ser apenas um número. Quer o básico para viver. Compartilhe esse vídeo para que essa luta deixe de ser invisível.", sfx: "A música cresce e encerra com nota de piano forte." }
        ]
    },
    "vicente-pires": {
        title: "Vicente Pires: A Correnteza que Arrasta Sonhos",
        meta: {
            style: "Instagram Reels (9:16)",
            duration: "~ 75s",
            music: "Tensa, percussiva, simulando batimentos cardíacos rápidos",
            trigger: "Urgência e indignação"
        },
        narrationOnly: "Não é um rio selvagem. É a rua comercial de uma das maiores regiões do Distrito Federal. Para a Mariana e centenas de lojistas em Vicente Pires, o céu escuro não traz alívio para o calor do Cerrado. Traz pânico. Cada nuvem carregada é o início de uma corrida contra o tempo. Vicente Pires cresceu rápido, mas sem drenagem. Situada abaixo de Taguatinga, a cidade recebe toda a água da chuva que desce como uma avalanche. O apelido Buraco Pires foi ganho a duras penas, com asfalto arrancado e crateras históricas. Embora milhões tenham sido investidos em galerias pluviais, as obras arrastam-se por anos. E enquanto a infraestrutura definitiva não fica pronta, comerciantes pagam a conta com prejuízos psicológicos e financeiros constantes. Vicente Pires é forte, mas cansa de ver seus sonhos levados pela enxurrada. A drenagem pluvial não pode esperar mais um inverno. Compartilhe para apoiar os comerciantes locais.",
        timeline: [
            { time: "00:00 - 00:08", video: "Vídeo amador de enxurrada violenta cobrindo pneus de carros e arrancando pedaços de asfalto.", audio: "Não é um rio selvagem. É a rua comercial de uma das maiores regiões do Distrito Federal.", sfx: "Ruído ensurdecedor de enxurrada de água e trovão." },
            { time: "00:08 - 00:22", video: "Mariana na porta de sua loja de doces, olhando o céu escurecer. Ela começa a parafusar placa de metal na porta.", audio: "Para a Mariana e lojistas de Vicente Pires, o céu escuro traz pânico. Cada nuvem carregada é o início de uma corrida contra o tempo.", sfx: "Som de parafusadeira e vento forte batendo." },
            { time: "00:22 - 00:38", video: "Câmera na mão mostrando a água subindo rápido na calçada. Mariana salvando eletrodomésticos.", audio: "Vicente Pires cresceu rápido, mas sem drenagem. Situada abaixo de Taguatinga, recebe enxurradas como avalanches. O apelido de 'Buraco Pires' veio da lama e das crateras.", sfx: "Batida eletrônica tensa e rápida de fundo." },
            { time: "00:38 - 00:52", video: "Fotos de tratores em obras inacabadas. Close na lama grossa deixada após a água baixar na calçada.", audio: "Embora milhões tenham sido anunciados em obras, o processo é lento. Enquanto a drenagem definitiva não chega, o comércio local conta os prejuízos.", sfx: "Ruído de máquina escavadeira e água escorrendo fina." },
            { time: "00:52 - 01:15", video: "Mariana com uma enxada limpando a lama da entrada da loja. Texto: 'Drenagem pluvial não pode esperar'.", audio: "Vicente Pires é forte, mas cansa de ver sonhos levados pela enxurrada. A infraestrutura básica tem que ser prioridade. Compartilhe para apoiar.", sfx: "Trilha encerra com tom de apelo social." }
        ]
    },
    "estrutural": {
        title: "Estrutural: Na Sombra da Montanha de Lixo",
        meta: {
            style: "YouTube / Documental",
            duration: "~ 70s",
            music: "Violão dedilhado acústico lento e melancólico",
            trigger: "Justiça social e empatia"
        },
        narrationOnly: "O maior lixão da América Latina fechou in 2018. Mas as pessoas que viviam dele não desapareceram. Dona Antônia passou 30 anos no topo da montanha de resíduos da Estrutural. Com as mãos calejadas, ela deu estudo aos filhos. Hoje, ela trabalha na cooperativa, mas a batalha dela mudou de endereço. Na ocupação Santa Luzia, encostada na Estrutural, o saneamento básico parece um sonho de outro século. Não há água encanada nas torneiras de milhares de famílias. A água para cozinhar e beber vem de caminhões-pipa ou de longas caminhadas. O antigo lixão deixou uma herança invisível: o solo e a água subterrânea estão severamente contaminados por chorume. Usar a água da terra aqui é um risco à saúde de qualquer criança. O lixo de Brasília foi escondido sob a terra, mas os catadores e suas famílias continuam buscando dignidade nas torneiras de Santa Luzia. Acesso à água limpa é um direito humano, não um privilégio.",
        timeline: [
            { time: "00:00 - 00:08", video: "Fotos de arquivo em PB do antigo lixão da Estrutural com urubus. Transição lenta para cores na cooperativa.", audio: "O maior lixão da América Latina fechou em 2018. Mas as pessoas que viviam dele não desapareceram.", sfx: "Sons distantes de urubus e caminhão de lixo descarregando." },
            { time: "00:08 - 00:25", video: "Dona Antônia separando plásticos na cooperativa. Close-up em suas mãos calejadas de trabalho.", audio: "Dona Antônia trabalhou 30 anos no lixão da Estrutural. Com esse suor, criou os filhos. A batalha dela continua, só mudou de lugar.", sfx: "Violão acústico entra dedilhando melancólico." },
            { time: "00:25 - 00:40", video: "Vielas de terra batida na ocupação Santa Luzia. Antônia carregando balde de água azul na cabeça.", audio: "Na ocupação Santa Luzia, ao lado da Estrutural, não há água nas torneiras. A água de beber vem de baldes e caminhões-pipa.", sfx: "Som ambiente de terra seca e baldes batendo." },
            { time: "00:40 - 00:55", video: "Foco no solo com poças de água e textura de terra poluída. Infográfico mostrando contaminação por chorume.", audio: "Décadas de descarte de resíduos deixaram uma herança invisível: a água do subsolo daqui está contaminada. Um risco grave de saúde.", sfx: "Gotejar de líquido denso." },
            { time: "00:55 - 01:10", video: "Dona Antônia despeja água do balde num filtro de barro clássico em sua casa simples. Texto: 'Santa Luzia pede água'.", audio: "O lixo foi escondido sob a terra, mas as pessoas continuam aqui buscando dignidade nas torneiras. Água limpa é direito, não privilégio.", sfx: "Som de água caindo no filtro e música finalizando de forma emocionante." }
        ]
    },
    "ceilandia": {
        title: "Ceilândia: A Madrugada da Gigante",
        meta: {
            style: "Instagram Reels · Dinâmico (9:16)",
            duration: "~ 60s",
            music: "Sons urbanos industriais que abrem espaço para cordas orquestrais",
            trigger: "Consciência social e indignação"
        },
        narrationOnly: "Às três e meia da manhã, quando a maior parte do DF dorme, a jornada de Seu Francisco começa. Ele não está viajando. Está na calçada do Hospital Regional de Ceilândia. Seu Francisco precisa de uma consulta cardíaca de retorno, e o único jeito de tentar ser atendido é encarando a humilhação das filas na madrugada. Ceilândia é a RA mais populosa do DF: 287 mil habitantes, segundo a PDAD 2024. Uma potência cultural e econômica. Mas sua estrutura de saúde parou no tempo. O hospital e as UPAs vivem superlotados. Em 2025, Ceilândia também concentrou 29 vítimas de homicídio — o maior número entre as regiões administrativas. A triagem de risco é necessária, mas a falta de médicos transforma a espera em tortura para quem trabalhou a vida toda. Encarar o frio na fila da saúde pública não deveria ser a rotina de nenhum idoso. Ceilândia exige respeito. Compartilhe se você concorda.",
        timeline: [
            { time: "00:00 - 00:07", video: "Relógio digital no escuro marcando 03h30. Seu Francisco vestindo casaco de lã e saindo de casa.", audio: "Às três e meia da manhã, quando a maior parte do DF dorme, a jornada de Seu Francisco começa.", sfx: "Despertador tocando curto, chave no portão e cachorros latindo ao longe." },
            { time: "00:07 - 00:22", video: "Seu Francisco sentado na calçada fria em frente ao HRC. Várias pessoas sentadas sobre papelão ao redor.", audio: "Ele está na calçada do Hospital Regional de Ceilândia. Seu Francisco precisa de consulta cardíaca e encara a fila da madrugada.", sfx: "Vento frio soprando no microfone, tosse distante de pacientes." },
            { time: "00:22 - 00:38", video: "Imagens rápidas da recepção do hospital superlotada. Texto: '287.113 habitantes — maior RA do DF (PDAD 2024)'.", audio: "Ceilândia tem 287 mil habitantes. É a RA mais populosa do DF. Mas a saúde parou no tempo. O HRC e UPAs vivem sobrecarregados.", sfx: "Sons de burburinho de hospital e bipe de senhas." },
            { time: "00:38 - 00:50", video: "Portão do hospital se abrindo às 06h com os primeiros raios de sol. Rosto cansado de Seu Francisco.", audio: "A falta de médicos e a triagem lenta transformam a espera em tortura para quem só quer o direito de se tratar e viver com saúde.", sfx: "Música de cordas dramática cresce." },
            { time: "00:50 - 01:00", video: "Seu Francisco entra no hospital. Texto: 'A saúde de Ceilândia exige respeito. Compartilhe'.", audio: "Encarar a calçada fria por saúde não deveria ser rotina de ninguém. Ceilândia exige respeito. Compartilhe se concorda.", sfx: "Trilha encerra impactante." }
        ]
    },
    "planaltina": {
        title: "Planaltina: O Tempo Roubado",
        meta: {
            style: "Instagram Reels · Cinematográfico (9:16)",
            duration: "~ 80s",
            music: "Som ambiente cinzento, depois cordas emotivas (violoncelo) lentas",
            trigger: "Empatia com a juventude trabalhadora"
        },
        narrationOnly: "Para muitos jovens do DF, o dia começa antes mesmo do nascer do sol. Esta é a Joana. Ela mora no Arapoanga, em Planaltina, e estuda Enfermagem na Universidade de Brasília, no Plano Piloto. Todo dia, ela viaja cerca de 40 quilômetros para poder estudar. São quatro horas diárias jogadas no trânsito. Quatro horas dentro de ônibus lotados, sacudindo em vias sem asfalto e rodovias congestionadas. O tempo que deveria ser de estudo ou de sono é roubado pela distância e pela falta de ônibus rápidos. Planaltina é a cidade mais antiga do DF. Mas para os jovens da periferia, a distância física se transformou em barreira social. A falta de linhas diretas e de um transporte digno dificulta a permanência desses estudantes na universidade. Joana não quer desistir. Mas o transporte público de Planaltina precisa parar de roubar o tempo e o futuro dos nossos estudantes. Compartilhe para que essa voz chegue mais longe.",
        timeline: [
            { time: "00:00 - 00:08", video: "Joana abrindo os olhos no escuro. Celular marca 04h40 da manhã com o alarme piscando.", audio: "Para muitos jovens do DF, o dia começa antes mesmo do nascer do sol.", sfx: "Alarme de celular padrão irritante e respiração cansada." },
            { time: "00:08 - 00:22", video: "Joana caminhando na rua de terra escura. Ela entra em um ônibus lotado e se apoia onde dá sob luz fria.", audio: "Esta é a Joana. Ela mora no Arapoanga, em Planaltina, e estuda na UnB no Plano Piloto. São 40 quilômetros todo dia.", sfx: "Passos rápidos em cascalho seco, motor diesel barulhento do ônibus." },
            { time: "00:22 - 00:38", video: "Time-lapse do ônibus cheio subindo a BR-020 congestionada. Joana tenta ler no celular espremida.", audio: "São 4 horas diárias no trânsito. Quatro horas em ônibus lotados e engarrafamentos. O tempo de estudo é roubado pela distância.", sfx: "Barulho constante de pneus na rodovia e freadas bruscas." },
            { time: "00:38 - 00:55", video: "Corte rápido entre Joana atenta assistindo aula prática de enfermagem, e Joana voltando no ônibus escuro de noite.", audio: "Planaltina é a cidade mais antiga do DF. Mas a distância física virou barreira social. O transporte precário afasta o futuro.", sfx: "Trilha sonora emotiva de violoncelo cresce de fundo." },
            { time: "00:55 - 01:20", video: "Joana estuda na mesa da cozinha à meia-noite. Ela boceja, mas continua escrevendo. Texto: 'O transporte não pode roubar o futuro'.", audio: "Joana não desiste. Mas o transporte público de Planaltina precisa parar de roubar o futuro dos estudantes. Compartilhe.", sfx: "Música encerra suave com tom de inspiração." }
        ]
    },
    "aguas-claras": {
        title: "Águas Claras: O Labirinto Vertical",
        meta: {
            style: "Instagram Reels (9:16)",
            duration: "~ 70s",
            music: "Agitada, claustrofóbica, sintetizadores urbanos modernos",
            trigger: "Indignação viária e humor irônico"
        },
        narrationOnly: "Bem-vindo à maior concentração de prédios residenciais da América Latina. Bem-vindo ao labirinto de Águas Claras. Este é o Carlos. Ele comprou um apartamento aqui buscando a praticidade da cidade vertical. Mas o que ele encontrou foi uma rotina ditada pelos engarrafamentos de saída de Águas Claras. Uma cidade planejada de classe média-alta que cresceu rápido demais. São 120 mil habitantes, mas nenhuma escola pública construída e nenhuma UPA no quadrilátero residencial. O morador paga impostos altos, mas depende de outras cidades para o básico. E quando vem a chuva, o relevo em forma de vale da cidade cobra o preço. As garagens subterrâneas viram áreas de risco enquanto bueiros saturados transbordam água pluvial pelas avenidas. Morar em cima não pode significar ficar preso embaixo. Águas Claras precisa de saídas eficientes e serviços públicos locais. Compartilhe se você também vive esse trânsito.",
        timeline: [
            { time: "00:00 - 00:08", video: "Plano aéreo de torres residenciais altas de Águas Claras. Corte para trânsito engarrafado interno.", audio: "Bem-vindo à maior concentração de prédios residenciais da América Latina. Bem-vindo ao labirinto de Águas Claras.", sfx: "Ecos de buzinas metálicas de trânsito denso." },
            { time: "00:08 - 00:22", video: "Carlos impaciente no volante olhando relógio no painel (07h45). Carros parados em via de saída.", audio: "Este é o Carlos. Ele buscou a praticidade da cidade vertical, mas encontrou uma vida presa em engarrafamentos de saída.", sfx: "Som de motor do carro vibrando lento." },
            { time: "00:22 - 00:38", video: "Time-lapse do trânsito na Av. Castanheiras. Legenda em tela: '120k habitantes. 0 hospitais. 0 escolas públicas'.", audio: "Mais de 120 mil moradores, mas zero escolas públicas e nenhuma UPA local. O imposto é alto, mas a dependência de fora é total.", sfx: "Música com batidas rápidas e sintetizador." },
            { time: "00:38 - 00:52", video: "Imagens de alagamento rápido na Av. Boulevard, água subindo sobre bueiros entupidos perto de garagens.", audio: "E na chuva, o relevo de vale cobra o preço. As garagens correm o risco de inundar e as avenidas viram rios.", sfx: "Trovão alto e ruído de enxurrada urbana." },
            { time: "00:52 - 01:10", video: "Carlos estaciona na beira da via em Taguatinga, exausto. Texto: 'Morar em cima não pode ser ficar preso embaixo'.", audio: "Ficar no alto não deveria significar estar preso na base. Águas Claras quer saídas viárias e serviços locais. Compartilhe.", sfx: "Música de suspense urbano finaliza com apelo dinâmico." }
        ]
    },
    "sudoeste": {
        title: "Sudoeste: A Saturação da Excelência",
        meta: {
            style: "Instagram Reels · Sóbrio (9:16)",
            duration: "~ 65s",
            music: "Orquestral de violinos lenta e reflexiva",
            trigger: "Espaço urbano e sustentabilidade"
        },
        narrationOnly: "Você pagaria milhões por um imóvel e ainda assim teria que disputar uma vaga na calçada toda noite? Esta é a Beatriz. Ela mora em uma das regiões de maior renda per capita do país: o Sudoeste. Mas a segurança e a arborização do bairro disputam espaço com um colapso invisível: a falta de lugar para os carros. Com mais de dois carros por domicílio, as quadras entraram em saturação de vagas. E a liberação de novos setores residenciais de alto padrão, como a polêmica Quadra 500, acende o alerta sobre os limites ambientais e estruturais do bairro. Os acessos da cidade viraram funis. O que era para ser uma área verde e de tráfego calmo, hoje sofre para escoar o tráfego em direção à Esplanada e ao centro de Brasília. O Sudoeste é um exemplo de infraestrutura, mas o planejamento não pode sucumbir ao excesso. É preciso planejar para as pessoas, não apenas para os carros. O que você acha? Deixe seu comentário.",
        timeline: [
            { time: "00:00 - 00:08", video: "Beatriz dirigindo à noite pelas entrelinhas de prédios de pilotis. Vários carros estacionados sobre o meio-fio.", audio: "Você pagaria milhões por um imóvel e ainda assim teria que disputar uma vaga na calçada toda noite?", sfx: "Som suave de motor elétrico e pisca-alerta do carro." },
            { time: "00:08 - 00:22", video: "Beatriz desce do carro frustrada ao ver um SUV estacionado sobre a grama pública del bloco residencial.", audio: "Esta é a Beatriz, moradora do Sudoeste. Aqui, a alta qualidade de vida esbarra em um problema físico: o excesso de carros.", sfx: "Trilha orquestral dramática e sutil." },
            { time: "00:22 - 00:38", video: "Imagens das obras na nova Quadra 500. Faixas de debates ecológicos e de impacto no trânsito local.", audio: "Com dois carros por apartamento, as vagas saturaram. A polêmica Quadra 500 alerta sobre a expansão sem freio ambiental.", sfx: "Som de bate-estaca de obra distante." },
            { time: "00:38 - 00:50", video: "Congestionamento no acesso do Sudoeste para a EPIA. Carros avançando lentamente.", audio: "As saídas viraram funis apertados de escoamento. O trânsito de manhã para chegar à Esplanada vira teste de paciência.", sfx: "Ruído de buzina curta." },
            { time: "00:50 - 01:05", video: "Beatriz caminhando sob os pilotis. Close no gramado verde ao fundo com prédios elegantes. Texto: 'Planeje para pessoas, não para carros'.", audio: "O Sudoeste é referência de infraestrutura, mas o planejamento urbano tem limites. Cidades são feitas de pessoas. Comente.", sfx: "Música encerra com nota suave de violino." }
        ]
    },
    "itapoan": {
        title: "Itapoã: A Cidade Sem Praça",
        meta: {
            style: "Instagram Reels · Dinâmico (9:16)",
            duration: "~ 65s",
            music: "Batida animada de rap instrumental de fundo",
            trigger: "Resiliência juvenil e cultura local"
        },
        narrationOnly: "No Itapoã, talento e vontade de crescer não faltam. O que falta é espaço público para apoiar a nossa juventude. Este é o Thiago. Ele abriu a própria barbearia na garagem de casa. Ele vê a rua cheia de crianças jogando bola na poeira porque no bairro não existem praças, bibliotecas ou quadras de esporte suficientes. O Itapoã nasceu como ocupação e virou cidade. Mas o crescimento rápido deixou para trás a estrutura básica de convivência. Classificada como área de interesse social, a região ainda luta para pavimentar ruas e formalizar serviços. Sem a regularização concluída, moradores dependem de conexões instáveis, e os apagões constantes prejudicam quem, como o Thiago, tenta empreender no bairro. Regularizar e urbanizar o Itapoã é investir no futuro e nos sonhos da nossa juventude. Eles querem o básico. Deixe seu apoio nos comentários.",
        timeline: [
            { time: "00:00 - 00:08", video: "Mãos de Thiago manuseando máquina de corte de cabelo. Zumbido mecânico nítido.", audio: "No Itapoã, talento e vontade de crescer não faltam. O que falta é espaço público para apoiar a nossa juventude.", sfx: "Zumbido de máquina elétrica e batida de rap lenta." },
            { time: "00:08 - 00:22", video: "Thiago na porta de sua garagem Del Lago vendo crianças chutando bola na poeira da rua de terra.", audio: "Este é o Thiago, barbeiro. Ele vê a garotada na terra porque não existem praças, bibliotecas ou quadras de esporte no bairro.", sfx: "Sons de riso de crianças e bola batendo no muro." },
            { time: "00:22 - 00:38", video: "Imagens rápidas de ruas sem asfalto e postes. Texto: 'Itapoã: R$ 1.100 per capita. Área ARIS'.", audio: "O Itapoã cresceu rápido e virou RA em 2005. Como área de interesse social, a cidade ainda luta para pavimentar ruas secundárias.", sfx: "Música de rap ganha mais corpo." },
            { time: "00:38 - 00:50", video: "Luz oscilando na barbearia de Thiago enquanto ele limpa o espelho. Rosto resignado.", audio: "Sem a regularização completa, redes precárias geram apagões que prejudicam pequenos comércios como a barbearia do Thiago.", sfx: "Bipe de aparelho desligando." },
            { time: "00:50 - 01:05", video: "Pôr do sol no Itapoã. Crianças correndo alegres. Texto: 'Mais esporte e cultura no Itapoã. Compartilhe'.", audio: "Investir na urbanização é proteger a juventude que quer apenas crescer. O Itapoã pede esporte e cultura. Comente.", sfx: "Música encerra com tom motivacional firme." }
        ]
    },
    "arniqueira": {
        title: "Arniqueira: A Mansão Sem Esgoto",
        meta: {
            style: "Instagram Reels · Investigativo (9:16)",
            duration: "~ 70s",
            music: "Tensa, misteriosa, com violino sob compasso ritmado",
            trigger: "Alerta ambiental e contradições urbanas"
        },
        narrationOnly: "Você pagaria milhões por um imóvel e ainda assim teria que disputar uma fossa no quintal? Este é o Roberto. Ele é construtor e mora em Arniqueira. A cidade virou a 33ª RA do DF, repleta de casas de luxo, mas cresceu com uma lacuna crítica: a falta de rede de esgoto da Caesb. Por ser Área de Interesse Específico, os moradores pagam taxas extras para a regularização. Mas enquanto as obras de saneamento geral não cobrem toda a área, milhares de fossas químicas ameaçam as nascentes locais e poluem o solo do Cerrado. A regularização onerosa pressiona os antigos moradores rurais, que sofrem com o risco de gentrificação e a especulação imobiliária acelerada no entorno de Águas Claras. Regularização de verdade exige infraestrutura completa e preservação do Cerrado. Arniqueira precisa de esgoto formal. Divulgue essa causa.",
        timeline: [
            { time: "00:00 - 00:08", video: "Muro de mansão de luxo com portão eletrônico grande. Caminhão limpa-fossa acoplando mangueira na entrada.", audio: "Você moraria em uma mansão avaliada em milhões de reais que ainda depende de uma fossa no quintal?", sfx: "Ruído de bomba de vácuo de sucção de caminhão." },
            { time: "00:08 - 00:22", video: "Roberto no portão com os operários do caminhão limpa-fossa. Expressão de custo recorrente.", audio: "Este é o Roberto, mestre de obras. Ele mora na RA Arniqueira, cheia de casas de luxo, mas que ainda não tem esgoto da Caesb.", sfx: "Trilha sonora misteriosa entra fina." },
            { time: "00:22 - 00:38", video: "Gráfico ilustrativo de infiltração de efluentes no solo em direção ao Córrego Arniqueiras. Texto: '40% sem esgoto formal'.", audio: "Como área de interesse específico, os moradores pagam pela legalização. Mas a falta de esgoto agride as nascentes e o meio ambiente local.", sfx: "Som de gotas d'água ecoando rápido." },
            { time: "00:38 - 00:50", video: "Roberto olhando para boleto de regularização fundiária da Terracap, pensativo.", audio: "Os custos pesam nos moradores tradicionais, gerando gentrificação diante da pressão imobiliária vizinha a Águas Claras.", sfx: "Papel sendo manuseado e música subindo de tom." },
            { time: "00:50 - 01:10", video: "Caminhão de limpeza saindo da via estreita de condomínio. Texto: 'Saneamento é proteger o Cerrado. Arniqueira pede rede de esgoto'.", audio: "Regularizar de fato exige infraestrutura e cuidado ambiental. Arniqueira precisa de esgoto formal da Caesb. Divulgue.", sfx: "Trilha encerra com nota orquestral grave de alerta." }
        ]
    },
    "santa-maria": {
        title: "Santa Maria: A Sacrificada Luta de Fátima",
        meta: {
            style: "Instagram Reels (9:16)",
            duration: "~ 70s",
            music: "Piano lento com notas de violino emotivas no desfecho",
            trigger: "Luta social e dignidade materna"
        },
        narrationOnly: "Quanto da sua diária você gastaria para poder trabalhar em paz? Esta é a Dona Francisca, diarista. Sem vagas na creche pública para o filho de 3 anos, ela paga quase metade da diária de trabalho para uma vizinha cuidar do menino. No Setor Porto Rico, em Santa Maria, o esgoto formal atinge menos de 25% das casas. Na chuva, as fossas transbordam nas ruas sem asfalto. Na seca, a poeira sufoca a respiração das crianças. Trabalhar fora para sustentar a casa exige vencer um lodaçal físico e social todos os dias. A falta de saneamento básico e creches pune diretamente as mães da periferia. Dona Francisca quer apenas trabalhar sabendo que seu filho está seguro e que a rua de sua casa não é um foco de doenças. Compartilhe por dignidade em Santa Maria.",
        timeline: [
            { time: "00:00 - 00:08", video: "Operação com chinelo simples pisando em lama vermelha misturada com efluentes domésticos de fossa estourada.", audio: "Quanto da sua diária você gastaria para poder trabalhar em paz?", sfx: "Som de lama sendo pisada e registro de esgoto ralo." },
            { time: "00:08 - 00:22", video: "Dona Francisca caminhando pela rua de terra da Porto Rico, entregando o filho pequeno a uma vizinha na porta de casa.", audio: "Esta é a Dona Francisca, diarista. Sem vagas na creche pública para o filho de 3 anos, ela paga quase metade da diária de trabalho para uma vizinha cuidar do menino.", sfx: "Som de choro de criança baixo e portão de ferro batendo." },
            { time: "00:22 - 00:38", video: "Infográfico em tela showing fossa rudimentar e lama. Texto: 'Porto Rico: 75% sem esgoto. Vácuo de creches'.", audio: "No Setor Porto Rico, o esgoto formal atinge menos de 25% das casas. Na chuva, as fossas transbordam. Na seca, a poeira sufoca a respiração das crianças.", sfx: "Vento forte de seca." },
            { time: "00:38 - 00:50", video: "Dona Francisca limpa os pés com pano na calçada e entra no ônibus. Ela olha pela janela com olhar pensativo.", audio: "Trabalhar fora exige vencer um lodaçal físico e social todos os dias. A falta de saneamento e creches pune diretamente as mães.", sfx: "Som de motor diesel acelerando." },
            { time: "00:50 - 01:10", video: "Ônibus partindo na rodovia em direção ao Plano Piloto. Texto: 'Saneamento e creches são direitos de toda mãe'.", audio: "Dona Francisca quer trabalhar sabendo que o filho está seguro e que a rua não é foco de doenças. Compartilhe por dignidade em Santa Maria.", sfx: "Música encerra suave com tom orquestral tocante." }
        ]
    },
    "recanto-emas": {
        title: "Recanto das Emas: Silêncio nas Vielas Escuras",
        meta: {
            style: "Instagram Reels · Tenso (9:16)",
            duration: "~ 65s",
            music: "Suspense com batida de percussão abafada que cresce",
            trigger: "Segurança e vácuo institucional"
        },
        narrationOnly: "Você teria coragem de caminhar na escuridão total para voltar para casa todas as noites? Este é o Marcos. Ele vive no Setor de Chácaras do Recanto das Emas. Trabalhador autônomo, ele convive com o medo constante de assaltos nas paradas de ônibus sem iluminação. Sem vagas nas creches locais, a esposa de Marcos precisa cuidar dos filhos pequenos, sendo forçada a recusar trabalhos de costura. O bairro não tem creches, não tem praças, não tem lazer para as crianças. O isolamento urbano cobra o preço na segurança e no sustento familiar. A escuridão esconde a falta de investimentos em lazer, creches e policiamento básico. O Recanto das Emas não quer viver no escuro. Exigimos iluminação, creches e espaços de lazer para nossos filhos. Deixe seu comentário de apoio.",
        timeline: [
            { time: "00:00 - 00:07", video: "Câmera trêmula estilo POV caminhando por uma rua de terra escura. Luz fraca de celular ilumina o chão.", audio: "Você teria coragem de caminhar na escuridão total para voltar para casa todas as noites?", sfx: "Passos rápidos em cascalho e zumbido de vento." },
            { time: "00:07 - 00:22", video: "Marcos caminha de cabeça baixa com ansiedade. Ele chega em sua casa simples e abraça a esposa e filhos.", audio: "Este é o Marcos. Ele vive no Setor de Chácaras do Recanto das Emas. Trabalhador autônomo, ele convive com o medo constante de assaltos nas paradas de ônibus sem iluminação.", sfx: "Som de passos apressados e porta trancando." },
            { time: "00:22 - 00:38", video: "Crianças brincando na terra escura ao entardecer. Close na esposa de Marcos com máquina de costura vazia.", audio: "Sem vagas nas creches locais, a esposa de Marcos precisa cuidar dos filhos, recusando trabalhos de costura. O bairro não tem creches nem lazer.", sfx: "Música de percussão aumenta de volume." },
            { time: "00:38 - 00:50", video: "Marcos olhando preocupado pela janela para a rua deserta e escura. A luz do poste oscila na comunidade.", audio: "O isolamento urbano cobra o preço na segurança e no sustento. A escuridão esconde a falta de investimentos em lazer e creches.", sfx: "Luz piscando com estalo elétrico." },
            { time: "00:50 - 01:05", video: "Comunidade sob a noite do Cerrado. Texto: 'Recanto quer luz e creches para as crianças'.", audio: "O Recanto das Emas não quer viver no escuro. Exigimos iluminação, creches e espaços de lazer. Comente seu apoio.", sfx: "Música encerra com batida forte e marcante." }
        ]
    },
    "paranoa": {
        title: "Paranoá: O Abismo do Paranoá Parque",
        meta: {
            style: "Instagram Reels · Investigativo (9:16)",
            duration: "~ 75s",
            music: "Melodia acústica tensa que encerra em tom de denúncia",
            trigger: "Urbanização inacabada e saneamento"
        },
        narrationOnly: "Mais de 20 mil pessoas vivem aqui. Mas nos andares altos, a água na torneira virou luxo. Esta é a Camila. Moradora do Paranoá Parque. Sem vagas nas creches locais, ela precisa caminhar 2 km para deixar o filho com a mãe idosa antes de ir trabalhar no Plano Piloto. O megaprojeto habitacional entregou os prédios, mas esqueceu a estrutura social. Não há creches suficientes e faltam praças ou quadras de esporte para tirar os jovens da poeira entre as quadras. Além das torneiras secas no 4º andar e da falta de creches, Camila enfrenta quase duas horas de trânsito em ônibus lotados para ir e voltar do trabalho todos os dias. A habitação popular precisa vir acompanhada de dignidade e infraestrutura. Camila e milhares de famílias do Paranoá Parque exigem água regular e creches públicas. Compartilhe.",
        timeline: [
            { time: "00:00 - 00:08", video: "Vista dos blocos verticais do Paranoá Parque. Corte para registro sendo girado sem sair água da torneira.", audio: "Mais de 20 mil pessoas vivem aqui. Mas nos andares altos, a água na torneira virou luxo.", sfx: "Registro de metal girando a seco e ecoando." },
            { time: "00:08 - 00:22", video: "Camila descendo lances de escada com o bebê. Ela caminha no escuro pelo pátio às 05h20 da manhã.", audio: "Esta é a Camila, moradora do Paranoá Parque. Sem vagas nas creches locais, ela precisa caminhar 2 km para deixar o filho com a mãe idosa.", sfx: "Passos rápidos descendo degraus e choro de bebê." },
            { time: "00:22 - 00:38", video: "Crianças jogando bola em terra batida e poeira. Texto: 'Paranoá Parque: déficit de creches e lazer'.", audio: "O megaprojeto habitacional entregou os prédios, mas esqueceu a estrutura social. Não há creches nem praças de lazer para os jovens.", sfx: "Trilha acústica dedilhada entra rápida." },
            { time: "00:38 - 00:52", video: "Camila em pé no corredor de ônibus lotado, parado em engarrafamento severo na rodovia DF-005.", audio: "Além das torneiras secas no 4º andar e da falta de creches, Camila enfrenta duas horas de trânsito em ônibus lotados para trabalhar.", sfx: "Barulho de motor de ônibus e buzinas." },
            { time: "00:52 - 01:15", video: "Camila lavando mamadeiras usando água de balde no chão de noite. Texto: 'Teto sem estrutura não basta. Queremos água e creches!'.", audio: "A habitação popular precisa vir acompanhada de dignidade e infraestrutura. Camila e as famílias exigem água e creches. Compartilhe.", sfx: "Música encerra com acorde de violão dramático." }
        ]
    },
    "sobradinho": {
        title: "Sobradinho: O Eixo Norte no Engarrafamento",
        meta: {
            style: "Instagram Reels (9:16)",
            duration: "~ 70s",
            music: "Batida urbana com violão do sertão — identidade nordestina do eixo norte",
            trigger: "Mobilidade pendular e drenagem precária"
        },
        narrationOnly: "Setenta mil pessoas moram em Sobradinho. Mas quando o assunto é ir trabalhar no Plano Piloto, a cidade vira fila. Este é o Edson. Motorista de aplicativo, ele mora no extremo norte do DF e cruza todo dia a BR-020 ou a EPIA — rodovias saturadas do eixo norte. A PDAD 2024 mostra: 58,7% dos trabalhadores de Sobradinho usam automóvel para ir ao emprego. Isso não é luxo. É falta de transporte coletivo digno. Sobradinho tem hospital regional, seis UBSs e 93,9% de vias asfaltadas — mas 23,8% dos moradores ainda veem a rua alagar na chuva, 27,2% convivem com entulho irregular e 10,1% reportam esgoto a céu aberto. Vizinhos como Fercal, Planaltina e São Sebastião vivem a mesma lógica: moradia no norte, emprego no centro, tempo perdido no caminho. Sobradinho não pede privilégio. Pede ônibus expresso, drenagem e urbanização de Sobradinho II. Compartilhe.",
        timeline: [
            { time: "00:00 - 00:08", video: "Placa 'Sobradinho' na BR-020 com fila de carros parados. Texto: '70.608 hab. · PDAD 2024'.", audio: "Setenta mil pessoas moram em Sobradinho. Mas quando o assunto é ir trabalhar no Plano Piloto, a cidade vira fila.", sfx: "Buzinas e motor diesel." },
            { time: "00:08 - 00:22", video: "Edson no volante, olhando Waze com atraso. Relógio marca 06h40.", audio: "Este é o Edson. Motorista de aplicativo, ele cruza todo dia a BR-020 ou a EPIA — rodovias saturadas do eixo norte.", sfx: "Notificação de corrida no celular." },
            { time: "00:22 - 00:38", video: "Infográfico: '58,7% usam carro para trabalhar · 23,8% ruas alagam · 27,2% entulho'.", audio: "Quase 6 em cada 10 trabalhadores usam carro — sinal de transporte insuficiente. Quase 1 em 4 vê a rua alagar. Mais de 1 em 4 convive com entulho.", sfx: "Trilha percussiva cresce." },
            { time: "00:38 - 00:52", video: "Mapa animado: Sobradinho, Fercal, Planaltina, São Sebastião conectados à BR-020.", audio: "Fercal, Planaltina e São Sebastião vivem a mesma lógica: moradia no norte, emprego no centro, tempo perdido no caminho.", sfx: "Violão sertanejo de fundo." },
            { time: "00:52 - 01:10", video: "Rua alagada em Sobradinho após chuva. Texto: 'Eixo norte merece transporte e drenação'.", audio: "Sobradinho não pede privilégio. Pede ônibus expresso, drenagem e urbanização. Compartilhe.", sfx: "Música encerra com tom de cobrança cívica." }
        ]
    },
    "fercal": {
        title: "Fercal: A RA Invisível no Mapa",
        meta: {
            style: "Instagram Reels · Documental curto (9:16)",
            duration: "~ 70s",
            music: "Violão seco do Cerrado, melancólico e espaçado",
            trigger: "Isolamento territorial e esquecimento institucional"
        },
        narrationOnly: "Você sabia que existe uma região administrativa do DF onde a renda per capita é de R$ 959,90 por mês? Esta é a Dona Maria. Ela mora no Fercal, no extremo norte da capital. Longe do Plano Piloto, longe das linhas de ônibus expressos, longe dos postos de saúde que resolvem de verdade. O Fercal aparece entre as RAs de maior vulnerabilidade social nas séries do IVS-DF e figura entre as piores em mobilidade no IBEU. São 40 quilômetros que se transformam em barreira invisível para quem precisa de emprego, escola ou hospital. Quatro em cada dez domicílios do DF convivem com entulho irregular nas proximidades — e no Fercal, o isolamento agrava cada problema. A capital do Brasil não pode ter cidadãos a dois pesos e duas medidas. Fercal pede asfalto, transporte e presença do Estado. Compartilhe.",
        timeline: [
            { time: "00:00 - 00:08", video: "Plano aéreo de estrada de terra longa cortando o Cerrado. Texto: 'Fercal — R$ 959,90 per capita (PDAD 2024)'.", audio: "Você sabia que existe uma RA do DF onde a renda per capita é de R$ 959,90 por mês?", sfx: "Vento seco do Cerrado e grilos." },
            { time: "00:08 - 00:22", video: "Dona Maria esperando ônibus raro em parada sem cobertura. Relógio marca 06h15.", audio: "Esta é a Dona Maria. Ela mora no Fercal, no extremo norte. Longe do Plano Piloto, longe dos serviços que resolvem de verdade.", sfx: "Motor de ônibus distante." },
            { time: "00:22 - 00:38", video: "Mapa animado: Fercal isolada no topo do DF. Legenda: 'IVS elevado · Mobilidade crítica (IBEU 2021)'.", audio: "O Fercal está entre as RAs de maior vulnerabilidade social e entre as piores em mobilidade. A distância vira barreira para emprego, escola e saúde.", sfx: "Trilha de violão entra suave." },
            { time: "00:38 - 00:52", video: "Entulho acumulado perto de chácaras. Dona Maria carregando compras a pé na estrada.", audio: "Quatro em cada dez domicílios do DF convivem com entulho irregular. No Fercal, o isolamento agrava cada problema.", sfx: "Passos em cascalho." },
            { time: "00:52 - 01:10", video: "Pôr do sol sobre o Cerrado. Texto: 'Fercal pede transporte, asfalto e presença do Estado'.", audio: "A capital do Brasil não pode ter cidadãos a dois pesos e duas medidas. Fercal pede presença do Estado. Compartilhe.", sfx: "Música encerra com tom de esperança contida." }
        ]
    },
    "samambaia": {
        title: "Samambaia: A Segunda Gigante",
        meta: {
            style: "Instagram Reels · Dinâmico (9:16)",
            duration: "~ 65s",
            music: "Batida urbana com cordas emotivas",
            trigger: "Escala populacional e pressão sobre serviços"
        },
        narrationOnly: "Depois de Ceilândia, a segunda RA mais populosa do Distrito Federal é Samambaia: 224 mil moradores, segundo a PDAD 2024. Este é o Cláudio. Ele nasceu aqui, criou os filhos aqui e hoje divide a rotina entre duas batalhas: o trânsito diário para Taguatinga ou o Plano Piloto e a fila interminável por vaga em creche pública. Samambaia cresceu como cidade-dormitório da expansão do DF. Mas cresceu mais rápido do que os equipamentos públicos acompanharam. Mais de um terço dos trabalhadores do DF ainda se desloca para o Plano Piloto — e 43,6% usam carro para ir ao emprego. Cláudio não quer luxo. Quer creche perto, ônibus digno e manutenção urbana que acompanhe 224 mil vidas. Samambaia é gigante nos números. Precisa ser gigante também no cuidado. Compartilhe.",
        timeline: [
            { time: "00:00 - 00:08", video: "Infográfico: 'Samambaia — 224.129 hab. · 2ª RA do DF'. Imagens de conjuntos habitacionais.", audio: "Depois de Ceilândia, a segunda RA mais populosa do DF é Samambaia: 224 mil moradores.", sfx: "Batida urbana leve." },
            { time: "00:08 - 00:22", video: "Cláudio no terminal lotado de Samambaia, olhando o relógio. Criança pequena agarrada à perna dele.", audio: "Este é o Cláudio. Ele divide a rotina entre o trânsito para o emprego e a fila por vaga em creche pública.", sfx: "Anúncio de ônibus e multidão." },
            { time: "00:22 - 00:38", video: "Time-lapse do engarrafamento na saída de Samambaia. Texto: '34,4% trabalham no Plano Piloto · 43,6% usam carro'.", audio: "Samambaia cresceu como cidade-dormitório. Mas os equipamentos públicos não acompanharam. Mais de um terço do DF ainda trabalha no Plano Piloto.", sfx: "Buzinas e motores." },
            { time: "00:38 - 00:52", video: "Cláudio entregando filho a vizinha antes de embarcar no ônibus. Expressão de cansaço e culpa.", audio: "Cláudio não quer luxo. Quer creche perto, ônibus digno e manutenção que acompanhe 224 mil vidas.", sfx: "Porta de ônibus fechando." },
            { time: "00:52 - 01:05", video: "Vista aérea de Samambaia ao entardecer. Texto: 'Gigante nos números. Gigante no cuidado?'.", audio: "Samambaia é gigante nos números. Precisa ser gigante também no cuidado. Compartilhe.", sfx: "Trilha encerra inspiradora." }
        ]
    },
    "gama": {
        title: "Gama: A Linha de Frente da RIDE",
        meta: {
            style: "Instagram Reels · Documental (9:16)",
            duration: "~ 75s",
            music: "Ambiente hospitalar tenso com piano grave",
            trigger: "Pressão do entorno metropolitano sobre o SUS-DF"
        },
        narrationOnly: "Você sabia que hospitais do Gama, Santa Maria e Ceilândia atendem entre 25% e 30% de pacientes que não moram no Distrito Federal? Esta é a Enfermeira Paula. Ela trabalha na UPA do Gama e vê todos os dias a fila crescer com moradores do entorno de Goiás e Minas que não têm rede de saúde estruturada. O Gama fica na linha de frente da Região Integrada de Desenvolvimento do Distrito Federal — a RIDE. Mais de um milhão de pessoas no entorno dependem do SUS do DF, mas as verbas do Ministério da Saúde consideram apenas quem mora aqui. O resultado? UPAs superlotadas, filas longas e profissionais exaustos. O Gama não é só uma RA periférica. É um posto avançado de solidariedade regional sem recursos proporcionais. Compartilhe para que essa pressão deixe de ser invisível.",
        timeline: [
            { time: "00:00 - 00:08", video: "Mapa: Gama no sul do DF com setas do entorno GO/MG apontando para a RA.", audio: "Você sabia que hospitais do Gama, Santa Maria e Ceilândia atendem até 30% de quem não mora no DF?", sfx: "Bipe de monitor cardíaco." },
            { time: "00:08 - 00:22", video: "Enfermeira Paula na recepção lotada da UPA. Pacientes sentados no chão e corredores cheios.", audio: "Esta é a Enfermeira Paula. Ela vê todos os dias a fila crescer com moradores do entorno que não têm rede de saúde.", sfx: "Burburinho de hospital." },
            { time: "00:22 - 00:38", video: "Infográfico: 'RIDE — 1,2 mi no entorno · Verbas SUS por população residente'.", audio: "Mais de um milhão de pessoas no entorno dependem do SUS do DF. Mas as verbas consideram só quem mora aqui.", sfx: "Piano grave entra." },
            { time: "00:38 - 00:55", video: "Paula atendendo criança com febre enquanto fila avança lentamente. Relógio marca horas de espera.", audio: "O resultado? UPAs superlotadas, filas longas e profissionais exaustos. O Gama é posto avançado de solidariedade sem recursos proporcionais.", sfx: "Estetoscópio e respiração ofegante." },
            { time: "00:55 - 01:15", video: "Fachada da UPA ao amanhecer. Texto: 'Saúde do DF não pode carregar sozinha a RIDE'.", audio: "O Gama não é só periferia. É linha de frente regional. Compartilhe para que essa pressão deixe de ser invisível.", sfx: "Música encerra com tom de denúncia." }
        ]
    },
    "sao-sebastiao": {
        title: "São Sebastião: Preso na DF-473",
        meta: {
            style: "Instagram Reels (9:16)",
            duration: "~ 65s",
            music: "Trânsito urbano tenso com percussão crescente",
            trigger: "Expansão urbana sem infraestrutura viária"
        },
        narrationOnly: "Quantas horas da sua vida você já perdeu no trânsito? Este é o Anderson. Morador de São Sebastião, ele enfrenta todos os dias o gargalo da DF-473 — uma das principais artérias de expansão do DF. São Sebastião cresceu rápido nas últimas décadas, absorvendo famílias que buscavam moradia mais acessível. Mas a infraestrutura viária e os equipamentos públicos não acompanharam o ritmo. A RA integra o Bloco 3 de prioridade do PDOT: eixo de expansão urbana com demanda urgente por transporte, drenagem e serviços. Três em cada dez domicílios do DF relatam ruas que alagam na chuva. Em São Sebastião, o engarrafamento diário é a prova de que crescer sem planejar custa caro. Anderson não pede rodovia. Pede ônibus, calçada e drenagem para a cidade que já existe. Compartilhe.",
        timeline: [
            { time: "00:00 - 00:08", video: "Engarrafamento total na DF-473. Relógio no painel marca atraso.", audio: "Quantas horas da sua vida você já perdeu no trânsito?", sfx: "Buzinas e motores parados." },
            { time: "00:08 - 00:22", video: "Anderson no volante, olhando o trânsito parado. Ele mora em São Sebastião.", audio: "Este é o Anderson. Morador de São Sebastião, ele enfrenta todos os dias o gargalo da DF-473.", sfx: "Motor ligado parado." },
            { time: "00:22 - 00:38", video: "Imagens de obras paradas e ruas alagadas após chuva. Texto: 'Bloco 3 — Expansão Urbana (PDOT)'.", audio: "São Sebastião cresceu rápido, mas infraestrutura e equipamentos não acompanharam. A RA integra o eixo de expansão prioritária do PDOT.", sfx: "Chuva batendo no para-brisa." },
            { time: "00:38 - 00:50", video: "Infográfico: '31,6% dos domicílios do DF relatam ruas alagadas'.", audio: "Três em cada dez domicílios do DF relatam ruas que alagam. Em São Sebastião, o trânsico diário prova que crescer sem planejar custa caro.", sfx: "Percussão aumenta." },
            { time: "00:50 - 01:05", video: "Anderson finalmente avançando na via. Texto: 'Cidade que já existe merece infraestrutura'.", audio: "Anderson não pede rodovia. Pede ônibus, calçada e drenagem. Compartilhe.", sfx: "Trilha encerra com batida firme." }
        ]
    },
    "brazlandia": {
        title: "Brazlândia: O Extremo Oeste Esquecido",
        meta: {
            style: "Instagram Reels · Cinematográfico (9:16)",
            duration: "~ 75s",
            music: "Melodia de violoncelo solitária sobre paisagem do Cerrado",
            trigger: "Distância extrema e mobilidade precária"
        },
        narrationOnly: "No extremo oeste do Distrito Federal, Brazlândia aparece entre as piores regiões em mobilidade no IBEU-DF — índice zero na dimensão de deslocamento. Esta é a Luciana. Professora da rede pública, ela acorda às 4 da manhã para cruzar o DF e chegar a tempo na escola onde leciona. Brazlândia nasceu como polo agrícola e cresceu com chácaras e expansão popular. Hoje, são dezenas de quilômetros entre a comunidade e os postos de trabalho formais. O Plano Piloto concentra 34,4% dos empregos dos moradores do DF. Para quem mora em Brazlândia, essa centralização não é estatística — é a rotina de acordar no escuro e voltar quando a cidade já dormiu. O déficit habitacional do DF supera 100 mil pessoas, mas moradia distante dos empregos multiplica o custo de viver. Brazlândia precisa de linhas de transporte, equipamentos locais e dignidade no mapa. Compartilhe.",
        timeline: [
            { time: "00:00 - 00:08", video: "Relógio 04h00. Luciana acende a luz do quarto no escuro.", audio: "No extremo oeste do DF, Brazlândia aparece entre as piores regiões em mobilidade.", sfx: "Despertador e silêncio do Cerrado." },
            { time: "00:08 - 00:22", video: "Luciana embarcando em ônibus quase vazio na madrugada. Estrada longa à frente.", audio: "Esta é a Luciana, professora. Ela acorda às 4 da manhã para cruzar o DF e chegar a tempo na escola.", sfx: "Motor diesel e estrada." },
            { time: "00:22 - 00:38", video: "Mapa: Brazlândia no extremo oeste. Legenda: 'IBEU Mobilidade — pior índice (0,00)'.", audio: "Brazlândia tem o pior índice de mobilidade entre as RAs. O Plano Piloto concentra 34,4% dos empregos do DF.", sfx: "Violoncelo entra." },
            { time: "00:38 - 00:55", video: "Luciana dando aula. Corte para ela voltando de ônibus à noite, exausta.", audio: "Para quem mora aqui, a centralização não é estatística — é acordar no escuro e voltar quando a cidade dorme.", sfx: "Sons de sala de aula e depois ônibus noturno." },
            { time: "00:55 - 01:15", video: "Entardecer sobre chácaras de Brazlândia. Texto: 'Moradia longe do emprego multiplica o custo de viver'.", audio: "Brazlândia precisa de transporte, equipamentos e dignidade no mapa. Compartilhe.", sfx: "Música encerra emotiva." }
        ]
    },
    "desigualdade-df": {
        title: "DF: Dezenove Vezes a Mesma Cidade",
        meta: {
            style: "Instagram Reels · Infográfico animado (9:16)",
            duration: "~ 60s",
            music: "Contraste dramático — piano minimalista e batida grave",
            trigger: "Indignação diante da desigualdade territorial"
        },
        narrationOnly: "O Distrito Federal tem a renda per capita média de R$ 3.168,94. Mas essa média esconde duas cidades completamente diferentes. No Lago Sul, a renda per capita chega a R$ 15.780,19. No SCIA, onde fica a Estrutural, é de R$ 815,85. São quase dezenove vezes de diferença — dado oficial da PDAD Ampliada 2024 do IPEDF. Enquanto isso, 39,3% dos domicílios do DF convivem com entulho irregular nas proximidades e 10,9% com esgoto a céu aberto. A desigualdade no DF não é abstrata. Está na esquina, no barro, na fila do hospital e no tempo perdido no ônibus. Política pública territorial não é favor — é justiça. Compartilhe se você acredita que o DF precisa olhar para cada RA com dados, não com médias.",
        timeline: [
            { time: "00:00 - 00:08", video: "Split screen: mansão no Lago Sul vs. ocupação no SCIA. Texto: 'Mesma capital. Realidades opostas.'", audio: "O DF tem renda per capita média de R$ 3.168. Mas essa média esconde duas cidades completamente diferentes.", sfx: "Piano minimalista." },
            { time: "00:08 - 00:22", video: "Gráfico animado: barra Lago Sul R$ 15.780 vs SCIA R$ 815,85. Multiplicador '19×' aparece.", audio: "No Lago Sul, R$ 15.780 per capita. No SCIA, R$ 815,85. Quase dezenove vezes de diferença — PDAD 2024.", sfx: "Batida grave sincronizada com gráfico." },
            { time: "00:22 - 00:38", video: "Infográficos: 39,3% entulho · 31,6% alagamentos · 10,9% esgoto a céu aberto.", audio: "Quatro em cada dez domicílios convivem com entulho irregular. Um em dez, com esgoto a céu aberto.", sfx: "Som ambiente urbano degradado." },
            { time: "00:38 - 00:50", video: "Montagem rápida: fila de hospital, ônibus lotado, lama na periferia.", audio: "A desigualdade não é abstrata. Está na fila, no barro e no tempo perdido no ônibus.", sfx: "Trilha cresce." },
            { time: "00:50 - 01:00", video: "Tela preta: 'Política territorial = justiça'. Logo Voz das RAs.", audio: "Política pública territorial não é favor — é justiça. Compartilhe.", sfx: "Nota final de piano." }
        ]
    },
    "saude-centralizada": {
        title: "Saúde: Por Que Tudo Para no Plano Piloto?",
        meta: {
            style: "Instagram Reels · Informativo (9:16)",
            duration: "~ 60s",
            music: "Ambiente clínico com cordas suaves",
            trigger: "Consciência sobre centralização do SUS-DF"
        },
        narrationOnly: "Metade dos moradores do Distrito Federal usou algum serviço de saúde nos últimos 12 meses. Isso mesmo: 55%, segundo a PDAD 2024. Mas quando a população precisa de atendimento, quase 28% de todos os casos acabam concentrados no Plano Piloto. Ceilândia, Samambaia, Planaltina, Sol Nascente — cidades gigantes — disputam filas, UPAs lotadas e transporte longo para uma consulta básica. O DF conta com 181 UBSs que realizaram mais de 2,1 milhões de atendimentos só no primeiro semestre de 2025. A rede existe. O problema é onde ela não chega com a mesma força. Descentralizar saúde no DF não é reformular o mapa — é encurtar a fila de quem mora longe do centro do poder. Compartilhe.",
        timeline: [
            { time: "00:00 - 00:07", video: "Multidão na recepção de hospital. Texto: '55% usaram saúde nos últimos 12 meses'.", audio: "Metade dos moradores do DF usou serviço de saúde nos últimos 12 meses. São 55%.", sfx: "Bipe de senha e burburinho." },
            { time: "00:07 - 00:20", video: "Mapa do DF com setas convergindo para o Plano Piloto. '27,8% dos atendimentos'.", audio: "Mas quase 28% de todos os atendimentos acabam concentrados no Plano Piloto.", sfx: "Som de deslocamento rápido." },
            { time: "00:20 - 00:35", video: "Imagens de UPAs em Ceilândia, Samambaia e Planaltina superlotadas.", audio: "Ceilândia, Samambaia, Planaltina — cidades gigantes disputam filas e transporte longo para consulta básica.", sfx: "Cordas suaves tensas." },
            { time: "00:35 - 00:48", video: "Infográfico: '181 UBSs · 2,1 mi atendimentos (1º sem. 2025)'.", audio: "O DF tem 181 UBSs e milhões de atendimentos. A rede existe. O problema é onde ela não chega com a mesma força.", sfx: "Tom informativo limpo." },
            { time: "00:48 - 01:00", video: "Idosa sendo atendida em UBS periférica. Texto: 'Descentralizar = encurtar filas'.", audio: "Descentralizar saúde no DF é encurtar a fila de quem mora longe do centro. Compartilhe.", sfx: "Música encerra esperançosa." }
        ]
    },
    "feminicidios-df": {
        title: "DF: Vinte e Oito Vidas — Feminicídio em 2025",
        meta: {
            style: "Instagram Reels · Denúncia social (9:16)",
            duration: "~ 70s",
            music: "Silêncio tenso com violino solitário",
            trigger: "Indignação e mobilização contra violência de gênero"
        },
        narrationOnly: "Em 2025, o Distrito Federal registrou 28 feminicídios — um aumento de 27% em relação ao ano anterior, quando foram 22 casos. Dados oficiais do 2º Anuário de Segurança Pública da SSP-DF. Planaltina concentrou três vítimas. Núcleo Bandeirante, Itapoã, Estrutural, Sol Nascente, Taguatinga, Samambaia e outras RAs registraram duas mortes cada. 71% dos casos se concentraram em apenas nove regiões — prova de que a violência contra a mulher no DF tem endereço e exige resposta territorial. Enquanto seis RAs não registraram homicídios em 2025, nenhuma região está livre da emergência do feminicídio. Denuncie. Ligue 190 ou 197. A transparência dos dados existe para que a política pública não olhe para outro lado. Compartilhe por cada vida.",
        timeline: [
            { time: "00:00 - 00:08", video: "Tela preta com número '28' aparecendo lentamente. Texto: 'Feminicídios no DF — 2025'.", audio: "Em 2025, o Distrito Federal registrou 28 feminicídios.", sfx: "Silêncio tenso." },
            { time: "00:08 - 00:22", video: "Gráfico: 22 → 28 (+27%). Fonte: SSP-DF 2º Anuário.", audio: "Um aumento de 27% em relação ao ano anterior, quando foram 22 casos. Dados oficiais da SSP-DF.", sfx: "Violino solitário entra." },
            { time: "00:22 - 00:38", video: "Mapa do DF com destaque em Planaltina (3), Núcleo Bandeirante (2), Itapoã (2).", audio: "Planaltina concentrou três vítimas. Núcleo Bandeirante, Itapoã, Estrutural e outras RAs, duas cada.", sfx: "Batida cardíaca abafada." },
            { time: "00:38 - 00:52", video: "Mulheres em manifestação silenciosa. Cartazes com nomes.", audio: "71% dos casos se concentraram em nove regiões. A violência contra a mulher tem endereço e exige resposta territorial.", sfx: "Coro feminino distante." },
            { time: "00:52 - 01:10", video: "Tela com telefones 190 e 197. Texto: 'Denuncie. Dados existem para que o Estado aja.'", audio: "Denuncie. Ligue 190 ou 197. Compartilhe por cada vida.", sfx: "Violino encerra com nota longa." }
        ]
    },
    "habitacao-df": {
        title: "DF: Cem Mil Pessoas Sem Moradia Digna",
        meta: {
            style: "Instagram Reels · Documental (9:16)",
            duration: "~ 65s",
            music: "Melodia acústica que cresce em tom de esperança",
            trigger: "Direito à moradia integrada ao transporte e emprego"
        },
        narrationOnly: "O déficit habitacional do Distrito Federal supera 100 mil pessoas — dado citado pela Seduh e pelo IPEDF na revisão do PDOT. Esta é a Kelly. Ela mora em Santa Maria e gasta quatro horas por dia no transporte para trabalhar como diarista no Plano Piloto. A moradia popular foi empurrada para as bordas do mapa: Brazlândia, Itapoã, Samambaia, Santa Maria, Sol Nascente. Lugares onde a casa é mais barata, mas a vida fica mais cara. Porque morar longe do emprego significa pagar o ônibus, perder tempo, deixar os filhos sem creche e abrir mão de oportunidades. O PDOT prevê novas áreas habitacionais nessas mesmas RAs — mas projeto no papel não abraça família na fila. Habitação no DF precisa vir com transporte, creche e equipamento público. Senão, o déficit muda de endereço, mas não desaparece. Compartilhe.",
        timeline: [
            { time: "00:00 - 00:08", video: "Infográfico: '+100 mil pessoas — déficit habitacional DF (Seduh/PDOT)'.", audio: "O déficit habitacional do DF supera 100 mil pessoas.", sfx: "Violão dedilhado." },
            { time: "00:08 - 00:22", video: "Kelly embarcando cedo no ônibus de Santa Maria. Bolsa de diarista no colo.", audio: "Esta é a Kelly. Ela mora em Santa Maria e gasta quatro horas por dia no transporte para trabalhar no Plano Piloto.", sfx: "Motor de ônibus." },
            { time: "00:22 - 00:38", video: "Mapa com RAs periféricas destacadas: Brazlândia, Itapoã, Samambaia, Santa Maria, Sol Nascente.", audio: "A moradia popular foi empurrada para as bordas do mapa. Lugares onde a casa é mais barata, mas a vida fica mais cara.", sfx: "Trilha cresce." },
            { time: "00:38 - 00:50", video: "Kelly entregando filho à vizinha. Texto: '34,4% trabalham no Plano Piloto'.", audio: "Morar longe do emprego significa pagar o ônibus, perder tempo e abrir mão de oportunidades.", sfx: "Choro baixo de criança." },
            { time: "00:50 - 01:05", video: "Renderização de conjunto habitacional do PDOT. Texto: 'Moradia + transporte + creche = dignidade'.", audio: "Habitação no DF precisa vir com transporte, creche e equipamento público. Compartilhe.", sfx: "Música encerra inspiradora." }
        ]
    },
    "campanha-uber-pontos-df": {
        title: "Pontos de Uber no DF: Conversa com Quem Vive a Rua",
        meta: {
            style: "Instagram Reels · Entrevista no carro (9:16)",
            duration: "~ 90s (corte 60s para feed)",
            music: "Batida urbana leve com tensão na partida",
            trigger: "Identificação de motoristas e passageiros de app"
        },
        narrationOnly: "Brasília não foi planejada para embarque de aplicativo. Mas hoje, motoristas de Uber, 99 e InDriver cruzam o DF o dia inteiro — e a cidade ainda não criou pontos de parada. A Lei distrital 5.691, de 2016, proíbe captar passageiro em locais de grande fluxo, perto de shoppings, repartições e edifícios comerciais. Na prática, o app marca um endereço. A via não deixa parar. Multa por parada em local proibido: R$ 195,23 e cinco pontos na CNH, segundo o Código de Trânsito Brasileiro. Este é o Carlos, motorista há quatro anos. Ele mostra no mapa: verde onde encosta, vermelho onde já levou autuação. Na W3, no Conjunto Nacional, na saída de hospital — o passageiro corre, o carro fica na faixa, a fila atrás buzina. Não é birra de motorista. É cidade que usa app sem infraestrutura. O DF precisa de pontos oficiais de embarque — como a Praça Pick-up do Aeroporto — espalhados pelos eixos onde a vida acontece. Compartilhe se você já viveu isso. Fontes: Lei DF 5.691/2016; Metrópoles; dflegis.df.gov.br.",
        timeline: [
            { time: "00:00 - 00:10", video: "Tela do app marcando pin na W3. Corte para placa de proibido parar.", audio: "Brasília não foi planejada para embarque de aplicativo. Motoristas cruzam o DF — e a cidade não criou pontos de parada.", sfx: "Buzina distante e notificação do app." },
            { time: "00:10 - 00:25", video: "Carlos ao volante aponta mapa com pins verde, amarelo e vermelho.", audio: "A Lei 5.691 de 2016 proíbe captar passageiro em locais de grande fluxo. Na prática, o app marca um endereço. A via não deixa parar.", sfx: "Motor ligado, trânsito urbano." },
            { time: "00:25 - 00:40", video: "Infográfico: 'Multa R$ 195,23 + 5 pontos — parada proibida (CTB)'. Passageiro correndo até o carro.", audio: "Multa por parada irregular: R$ 195,23 e cinco pontos na CNH. O passageiro corre. O carro fica na faixa.", sfx: "Passos apressados no asfalto." },
            { time: "00:40 - 00:55", video: "Comparativo: fila organizada no Aeroporto vs. caos na via pública.", audio: "Não é birra de motorista. É cidade que usa app sem infraestrutura. Precisamos de pontos oficiais — como no Aeroporto — nos eixos onde a vida acontece.", sfx: "Trilha cresce." },
            { time: "00:55 - 01:30", video: "Carlos: 'Aqui eu paro no acostamento. Se a polícia passar, multa.' Texto: #PontosDeUberDF", audio: "Compartilhe se você já viveu isso. Pontos de Uber no DF — pauta de mobilidade que não pode esperar.", sfx: "Música encerra com batida firme." }
        ]
    },
    "campanha-uber-pontos-espera-df": {
        title: "Pontos de Espera de Uber no DF — Estilo Aeroporto",
        meta: {
            style: "Instagram Reels · Comparativo + proposta (9:16)",
            duration: "~ 75s",
            music: "Trilha aspiracional com contraste caos vs. organização",
            trigger: "Indignação + solução concreta que todo morador entende"
        },
        narrationOnly: "No Aeroporto de Brasília, chamar Uber funciona. Tem a Praça Pick-up: placa, faixa, lugar de espera e fila organizada. Passageiro espera no ponto. Motorista sabe onde encostar. Ninguém corre na faixa. Ninguém leva multa por parar. Agora saia do aeroporto e vá para a W3, o Conjunto Nacional, a saída de hospital ou a UBS do seu bairro. O app marca um endereço. A via não deixa parar. A Lei distrital 5.691 de 2016 proíbe captar passageiro em locais de grande fluxo — mas a cidade nunca criou alternativa oficial. A proposta é simples: pontos de espera de Uber e apps espalhados pelo DF, no estilo aeroporto. Área demarcada, placa, abrigo, iluminação e vaga para encostar sem improviso. W3 Norte e Sul, eixos comerciais, terminais, shoppings, portas de UBS — onde a vida já acontece. Multa por parada irregular continua sendo R$ 195,23 e cinco pontos na CNH. O problema não é o motorista nem o passageiro. É Brasília usar aplicativo sem infraestrutura. Queremos pontos de espera no DF como no aeroporto — em todo o Distrito Federal. Compartilhe se concorda. Marque onde deveria ter o primeiro. Fontes: Lei DF 5.691/2016; Aeroporto de Brasília — Praça Pick-up; CTB.",
        timeline: [
            { time: "00:00 - 00:10", video: "Praça Pick-up do Aeroporto: placas, fila, passageiro esperando, motorista encostando com calma.", audio: "No Aeroporto de Brasília, chamar Uber funciona. Tem a Praça Pick-up: placa, faixa e lugar de espera.", sfx: "Anúncio de aeroporto abafado, trilha organizada." },
            { time: "00:10 - 00:25", video: "Corte seco: caos na W3 — carro na faixa, passageiro correndo, buzina.", audio: "Saia do aeroporto e vá para a W3 ou a saída de hospital. O app marca um endereço. A via não deixa parar.", sfx: "Buzina, trânsito caótico." },
            { time: "00:25 - 00:40", video: "Mockup ou desenho: 'Ponto de Espera Uber — estilo aeroporto' com placa, banca e vaga demarcada.", audio: "A proposta: pontos de espera de Uber espalhados pelo DF, no estilo aeroporto. Área demarcada, placa, abrigo e vaga sem improviso.", sfx: "Trilha sobe com esperança." },
            { time: "00:40 - 00:55", video: "Mapa do DF com pins: W3, Conjunto Nacional, UBS, Taguatinga, Ceilândia, Asa Sul.", audio: "W3, shoppings, hospitais, UBSs — onde a vida acontece. Lei 5.691 proíbe parada irregular. Falta o ponto oficial.", sfx: "Notificação do app." },
            { time: "00:55 - 01:15", video: "Texto na tela: 'Pontos de espera no DF — estilo aeroporto'. #PontosDeUberDF", audio: "Queremos pontos de espera como no aeroporto — em todo o DF. Marque onde deveria ter o primeiro.", sfx: "Música encerra firme." }
        ]
    },
    "campanha-parque-iluminacao": {
        title: "Parque da Cidade: Treino Noturno no Escuro",
        meta: {
            style: "Instagram Reels · Documental noturno (9:16)",
            duration: "~ 75s",
            music: "Silêncio tenso com batida de passos",
            trigger: "Corredores e ciclistas que treinam à noite"
        },
        narrationOnly: "O Parque da Cidade Dona Sarah Kubitschek é um dos lugares mais usados para corrida e ciclismo noturno no Distrito Federal. Mas frequentadores relatam medo e insegurança por causa da iluminação precária. Reportagens do Metrópoles documentaram estacionamentos completamente apagados — o estacionamento 3 e o 6, segundo usuários, ficaram totalmente às escuras. Em agosto, um apagão deixou o parque inteiro no escuro numa terça-feira à noite. A CEB IPes respondeu que realiza mutirão de manutenção: cerca de 60 chamados, troca de quadros de comando e recomposição de fiação. Moradores de todo o DF usam este parque — e merecem luz estável, não só quando vira manchete. Iluminação nos parques é segurança pública. É política para quem corre depois das 19h. Compartilhe se você treina aqui. Fontes: Metrópoles (fev./ago. 2025); Jornal de Brasília; CEB IPes.",
        timeline: [
            { time: "00:00 - 00:10", video: "Grupo de corrida às 20h com lanterna de celular. Parque lotado de corredores.", audio: "O Parque da Cidade é referência de treino noturno no DF. Mas a iluminação não acompanha quem corre depois das 19h.", sfx: "Passos e respiração no escuro." },
            { time: "00:10 - 00:25", video: "Estacionamento 3 e 6 às escuras. Postes apagados. Depoimento de corredor.", audio: "Reportagens documentaram estacionamentos completamente apagados. Usuários relatam medo e insegurança.", sfx: "Vento noturno." },
            { time: "00:25 - 00:40", video: "Flashback: imagem de apagão total (ago. 2025). Tela escura.", audio: "Em agosto, um apagão deixou o parque inteiro no escuro numa noite de terça-feira.", sfx: "Silêncio tenso." },
            { time: "00:40 - 00:55", video: "Infográfico: 'CEB IPes — mutirão, ~60 chamados, troca de quadros'. Equipe em poste.", audio: "A CEB IPes promete mutirão: 60 chamados, troca de quadros e fiação. Mas quem treina hoje precisa de luz agora.", sfx: "Trilha melancólica entra." },
            { time: "00:55 - 01:15", video: "Split: parque de dia (cartão-postal) vs. noite (escuro). Texto: #IluminaçãoNosParques", audio: "Iluminação nos parques é segurança pública. Compartilhe se você treina aqui.", sfx: "Nota final inspiradora." }
        ]
    },
    "campanha-banheiros-parques": {
        title: "Banheiros nos Parques: Reforma de R$ 1,2 Mi e a Manutenção que Falta",
        meta: {
            style: "Instagram Reels · Reportagem (9:16)",
            duration: "~ 70s",
            music: "Tom informativo com leve urgência",
            trigger: "Famílias e atletas que usam parques urbanos"
        },
        narrationOnly: "Família no parque. Criança precisa ir ao banheiro. E agora? No Parque da Cidade, frequentadores já reclamaram de sanitários fechados com cadeado enquanto obras duravam meses. O GDF investiu R$ 1,2 milhão reformando 55 banheiros em 16 estações — louças, hidráulica, elétrica e acessibilidade. Os banheiros originais datam de 1969. A reforma foi concluída e reaberta em 2024. Mas manutenção diária e iluminação interna seguem como cobrança da comunidade. Banheiro público no parque não é detalhe — é condição para família ficar, idoso treinar e criança brincar. A região dos parques do DF precisa de reforma e de zeladoria permanente. Compartilhe qual parque ainda falha. Fontes: Correio Braziliense (nov. 2023); Dicas da Capital / SEL-DF (2024).",
        timeline: [
            { time: "00:00 - 00:10", video: "Família no gramado. Criança puxando a mãe. Placa 'banheiro' ao fundo.", audio: "Família no parque. Criança precisa ir ao banheiro. E agora?", sfx: "Ambiente de parque, crianças." },
            { time: "00:10 - 00:25", video: "Banheiro com cadeado (arquivo). Mãe: 'Tive que usar o PcD porque o feminino estava fechado.'", audio: "Frequentadores já reclamaram de sanitários trancados enquanto obras duravam meses.", sfx: "Tom de denúncia leve." },
            { time: "00:25 - 00:40", video: "Infográfico: 'R$ 1,2 mi · 55 banheiros · 16 estações · reforma 2024'. Antes/depois.", audio: "O GDF investiu R$ 1,2 milhão reformando 55 banheiros. Estruturas de 1969 finalmente renovadas.", sfx: "Trilha informativa." },
            { time: "00:40 - 00:55", video: "Banheiro reformado vs. fila longa no fim de semana. Falta de papel/sabonete.", audio: "Reforma concluída — mas manutenção diária e iluminação interna seguem como cobrança da comunidade.", sfx: "Multidão de parque." },
            { time: "00:55 - 01:10", video: "Texto: 'Reforma + zeladoria = parque para todos'. #BanheiroNoParque", audio: "Banheiro no parque não é detalhe — é condição para família ficar. Compartilhe qual parque ainda falha.", sfx: "Música encerra positiva." }
        ]
    },
    "campanha-calcadas-lago-norte": {
        title: "Lago Norte: Asfalto Novo, Calçada Antiga",
        meta: {
            style: "Instagram Reels · Caminhada com câmera (9:16)",
            duration: "~ 70s",
            music: "Passos na calçada irregular",
            trigger: "Moradores do Lago Norte e mobilidade a pé"
        },
        narrationOnly: "O Lago Norte tem cerca de 70 mil moradores. Em 2025, o GDF e a Novacap investiram milhões no recapeamento — a DF-009 sozinha soma mais de R$ 12 milhões, atendendo 30 mil motoristas por dia. O administrador Marcelo Ferreira disse à imprensa que a região não recebia obras desse porte há 40 anos. Mas morador que vai a pé quer saber: e a calçada? Plano prevê recuperação gradual de cerca de 30 ruas. Enquanto isso, bloco solto, raiz levantando o piso e desnível na chuva continuam na rotina de idosos, pais com carrinho e cadeirantes. Reforma de calçadas no Lago Norte não compete com asfalto — caminha junto. Acessibilidade é direito urbano. Compartilhe a calçada do seu quarteirão. Fontes: Agita Brasília; Segov/DF; Atividade News; Novacap (2025).",
        timeline: [
            { time: "00:00 - 00:10", video: "Via recém-recapeada vs. calçada quebrada ao lado. Contraste visual.", audio: "O Lago Norte recebeu milhões em recapeamento. Mas morador que vai a pé pergunta: e a calçada?", sfx: "Passos em piso irregular." },
            { time: "00:10 - 00:25", video: "Infográfico: '70 mil moradores · DF-009 R$ 12 mi+ · 30 mil veículos/dia'.", audio: "A DF-009 soma mais de R$ 12 milhões. A região não recebia obras assim há 40 anos.", sfx: "Trânsito leve." },
            { time: "00:25 - 00:40", video: "Idoso desviando de bloco solto. Carrinho de bebê em desnível.", audio: "Plano prevê cerca de 30 ruas. Mas bloco solto e raiz levantando o piso continuam na rotina de quem caminha.", sfx: "Bengala no chão." },
            { time: "00:40 - 00:55", video: "Calçada alagada na chuva. Morador pulando poça com sacola.", audio: "Reforma de calçadas não compete com asfalto — caminha junto. Acessibilidade é direito urbano.", sfx: "Chuva leve." },
            { time: "00:55 - 01:10", video: "Texto: #ReformaCalçadaLN · Envie foto do seu quarteirão", audio: "Compartilhe a calçada do seu quarteirão no Lago Norte.", sfx: "Música encerra." }
        ]
    },
    "campanha-postinho-df": {
        title: "Postinho do Bairro: Pouca Equipe, Fila Grande",
        meta: {
            style: "Instagram Reels · Documental (9:16)",
            duration: "~ 80s",
            music: "Ambiente hospitalar tenso, piano discreto",
            trigger: "Indignação com filas no SUS"
        },
        narrationOnly: "O Distrito Federal tem 181 Unidades Básicas de Saúde — porta de entrada do SUS. Segundo a PDAD Ampliada 2024, 55% dos moradores usaram serviço de saúde nos últimos 12 meses. Mesmo assim, postinhos seguem lotados: pouca gente no balcão, senha que não anda, agenda de especialista que fecha em minutos. A UBS 2 Cruzeiro foi uma das primeiras a testar agendamento pelo app Meu SUS Digital — mas a demanda espontânea, quem chega de manhã na fila, continua sendo a regra. Esta é a Dona Helena, 68 anos. Ela chegou às seis da manhã. Atendimento começou depois das oito. Não é falta de vontade dos profissionais — é escala que não acompanha 287 mil pessoas só em Ceilândia, 224 mil em Samambaia, bairros inteiros no Cruzeiro. Saúde de verdade exige equipe, não só aplicativo. Compartilhe a realidade do seu postinho. Fontes: SES-DF / Jornal de Brasília; Metrópoles; PDAD-A 2024.",
        timeline: [
            { time: "00:00 - 00:10", video: "Recepção lotada de UBS. Senha no painel: 47, atendendo 12.", audio: "O DF tem 181 UBSs. Mesmo assim, postinhos seguem lotados — pouca equipe, fila grande.", sfx: "Bipe de senha, burburinho." },
            { time: "00:10 - 00:25", video: "Infográfico: '55% usaram saúde em 12 meses (PDAD 2024)'.", audio: "55% dos moradores usaram saúde nos últimos 12 meses. A demanda é real — e cresce.", sfx: "Tom informativo." },
            { time: "00:25 - 00:40", video: "Tela do app Meu SUS vs. fila física na porta. UBS 2 Cruzeiro.", audio: "A UBS Cruzeiro testou agendamento por app. Mas quem chega de manhã na fila continua sendo a regra.", sfx: "Notificação de app." },
            { time: "00:40 - 00:55", video: "Dona Helena com senha na mão, relógio marca 6h. Espera sentada.", audio: "Dona Helena chegou às seis. Atendimento depois das oito. Não é falta de vontade — é escala que não acompanha.", sfx: "Relógio ticando." },
            { time: "00:55 - 01:20", video: "Profissional (anonimizado) no corredor cheio. Texto: #PostinhoDF", audio: "Saúde de verdade exige equipe, não só aplicativo. Compartilhe a realidade do seu postinho.", sfx: "Música encerra com tom de cobrança." }
        ]
    },
    "campanha-monitoramento-ln": {
        title: "Lago Norte: Câmeras, Rondas e a Comunidade que Vigia",
        meta: {
            style: "Instagram Reels · Reportagem (9:16)",
            duration: "~ 75s",
            music: "Noturno tenso com batida discreta",
            trigger: "Segurança residencial e prevenção"
        },
        narrationOnly: "Moradores do Lago Norte pedem monitoramento de verdade: câmeras funcionando e rondas visíveis. O Programa de Videomonitoramento Urbano do DF já conta com 1.191 câmeras instaladas. Entre 2023 e 2024, a SSP-DF levou 195 novos equipamentos para Lago Norte, Lago Sul, Varjão e Jardim Botânico. A 9ª Delegacia de Polícia Civil foi reinaugurada no Lago Norte com investimento de R$ 4,5 milhões — atendimento 24 horas. E a Polícia Militar age com moradores pelo projeto Rede de Vizinhos Protegidos — foi assim que uma dupla suspeita de furto foi presa na QI 2 em março de 2025. Tecnologia ajuda. Delegacia ajuda. Mas câmera quebrada no poste e rua sem viatura à noite não acalmam ninguém. Monitoramento é câmera integrada mais ronda mais luz. Compartilhe o que falta na sua quadra. Fontes: GPS Brasília / SSP-DF; Jornal de Brasília; Metrópoles.",
        timeline: [
            { time: "00:00 - 00:10", video: "Câmera em poste — lente quebrada ou virada. Placa de monitoramento.", audio: "Moradores do Lago Norte pedem monitoramento de verdade: câmera funcionando e ronda visível.", sfx: "Noite urbana." },
            { time: "00:10 - 00:25", video: "Infográfico: '1.191 câmeras no DF · +195 em LN/LS/Varjão (2023-24)'.", audio: "O DF tem 1.191 câmeras no videomonitoramento. Lago Norte recebeu dezenas de equipamentos novos.", sfx: "Trilha tecnológica leve." },
            { time: "00:25 - 00:40", video: "Fachada da 9ª DP reformada. Placa 24 horas.", audio: "A 9ª Delegacia foi reinaugurada com R$ 4,5 milhões — atendimento 24 horas.", sfx: "Ambiente institucional." },
            { time: "00:40 - 00:55", video: "Notícia: Rede de Vizinhos + PMDF prende dupla na QI 2. Moradores alertam.", audio: "A Rede de Vizinhos Protegidos já ajudou a prender suspeitos. Comunidade e polícia juntas.", sfx: "Rádio policial abafado." },
            { time: "00:55 - 01:15", video: "Rua escura sem viatura. Texto: 'Câmera + ronda + luz'. #LagoNorte", audio: "Mas câmera quebrada e rua sem viatura à noite não acalmam. Compartilhe o que falta na sua quadra.", sfx: "Música encerra." }
        ]
    },
    "campanha-acao-social-rua": {
        title: "Situação de Rua no DF: Mobilização que Não Pode Parar",
        meta: {
            style: "Instagram Reels · Documental ético (9:16)",
            duration: "~ 90s",
            music: "Melodia humanizada, tom de esperança e cobrança",
            trigger: "Empatia e mobilização cidadã"
        },
        narrationOnly: "Enquanto a fila do abrigo não anda, coletivos saem para fazer o que falta. O 2º Censo PopRua contabilizou 3.521 pessoas em situação de rua no Distrito Federal. O Plano Piloto concentra o maior número — a Sedes-DF reconhece isso publicamente. Desde maio de 2024, o GDF oficializou o Plano de Ação para a População em Situação de Rua, com operações semanais envolvendo oito secretarias. Em julho de 2025, inaugurou o Hotel Social no SAAN: 200 vagas por noite, das 19h às 8h, com banho, refeições e espaço para pets. Já foram mais de 3 mil acolhimentos. Ação Contra o Frio na Asa Sul registrou 6,6 mil atendimentos só em 2025. Mas 3.521 pessoas no censo e 200 vagas no hotel mostram a distância que falta. Mobilização social complementa — não substitui — política pública permanente. Marque o coletivo da sua região. Fontes: Correio Braziliense; G1; Agência Brasília; Jornal de Brasília (2024-2025).",
        timeline: [
            { time: "00:00 - 00:10", video: "Voluntários montando marmitas (rostos consentidos ou borrados).", audio: "Enquanto a fila do abrigo não anda, coletivos saem para fazer o que falta.", sfx: "Ambiente de cozinha comunitária." },
            { time: "00:10 - 00:25", video: "Infográfico: '3.521 pessoas — 2º Censo PopRua'. Mapa com Plano Piloto destacado.", audio: "O Censo PopRua contabilizou 3.521 pessoas em situação de rua no DF. O Plano Piloto concentra o maior número.", sfx: "Piano discreto." },
            { time: "00:25 - 00:40", video: "Hotel Social SAAN — fachada. Texto: '200 vagas/noite · desde jul/2025'.", audio: "O Hotel Social oferece 200 vagas por noite — banho, comida e abrigo para pets. Mais de 3 mil acolhimentos.", sfx: "Trilha esperançosa." },
            { time: "00:40 - 00:55", video: "Operação do Plano de Ação — equipes em campo. Ação Contra o Frio.", audio: "Plano de Ação desde maio de 2024. Ação Contra o Frio: 6,6 mil atendimentos só este ano.", sfx: "Ambiente urbano noturno." },
            { time: "00:55 - 01:30", video: "Contraste: eixo monumental vs. acolhimento na rua. #AçãoSocialDF", audio: "3.521 no censo, 200 vagas no hotel — a distância que falta. Mobilização social complementa política pública. Marque seu coletivo.", sfx: "Música encerra emotiva." }
        ]
    }
};

// Instagram Reels — guia e presets (plataforma principal de publicação)
const InstagramGuide = {
    platform: "Instagram Reels",
    aspectRatio: "9:16 (vertical)",
    resolution: "1080×1920 px",
    durationIdeal: "30–90 segundos (até 3 min permitido)",
    hookRule: "Gancho nos primeiros 3 segundos — texto grande na tela + frase de impacto",
    subtitles: "Legendas obrigatórias (80% assistem sem som). Fonte grande, contraste alto, zona central segura",
    safeZone: "Evite texto importante nos 250px superiores (UI do Instagram) e 340px inferiores (legenda/botões)",
    cover: "Escolha frame com rosto ou dado numérico forte para a capa do Reels",
    audio: "Priorize voz original + legendas; ou áudio trending do Instagram (aba Áudio)",
    posting: "Publique entre 18h–21h (dias úteis) ou 10h–12h (fim de semana) para DF",
    baseHashtags: ["#Brasília", "#DistritoFederal", "#DF", "#ReelsBR", "#BrasiliaDF", "#PoliticaLocal"]
};

const InstagramPresets = {
    "campanha-uber-pontos-espera-df": {
        coverText: "Uber no DF precisa de ponto de espera.",
        caption: "No Aeroporto de Brasília funciona: Praça Pick-up, placa, fila, lugar de espera.\n\nNa W3, no hospital, na UBS? Caos. App marca um endereço — a via não deixa parar.\n\nA proposta: pontos de espera de Uber espalhados pelo DF, estilo aeroporto. Demarcados, iluminados, com vaga para encostar.\n\nOnde deveria ter o primeiro no seu bairro? Marca nos comentários 👇",
        hashtags: ["#PontosDeUberDF", "#UberDF", "#MobilidadeDF", "#Brasilia", "#PontoDeEspera", "#TransporteDF"]
    },
    "campanha-uber-pontos-df": {
        coverText: "O app marca. A via não deixa parar.",
        caption: "Você chama Uber no DF — o app marca um ponto, mas será que ali dá para parar?\n\nA Lei distrital 5.691/2016 proíbe captar passageiro em locais de grande fluxo. Multa por parada irregular: R$ 195,23 + 5 pontos na CNH.\n\nBrasília usa aplicativo o dia inteiro, mas não criou pontos oficiais de embarque como o Aeroporto já tem.\n\nJá viveu isso? Conta nos comentários 👇",
        hashtags: ["#PontosDeUberDF", "#UberDF", "#MobilidadeDF", "#TransporteDF", "#Brasilia", "#99App", "#InDriver"]
    },
    "campanha-parque-iluminacao": {
        coverText: "Parque lotado. Luz apagada.",
        caption: "O Parque da Cidade é referência de treino noturno no DF — mas a iluminação não acompanha quem corre depois das 19h.\n\nReportagens documentaram estacionamentos 3 e 6 apagados e um apagão total em agosto/2025. A CEB IPes prometeu mutirão com ~60 chamados.\n\nIluminação nos parques é segurança pública.\n\nQual trecho mais escuro você conhece? Marque nos comentários 👇",
        hashtags: ["#IluminaçãoNosParques", "#ParqueDaCidade", "#TreinoNoturnoDF", "#SegurancaDF", "#Brasilia", "#CorridaDF"]
    },
    "campanha-banheiros-parques": {
        coverText: "Parque cheio. Banheiro fechado.",
        caption: "Família no parque. Criança precisa ir ao banheiro. E agora?\n\nO GDF investiu R$ 1,2 milhão reformando 55 banheiros em 16 estações (2024). Mas frequentadores ainda cobram manutenção diária e abertura constante.\n\nBanheiro público no parque não é detalhe — é condição para família ficar.\n\nQual parque do DF ainda falha? Comenta 👇",
        hashtags: ["#BanheiroNoParque", "#ParqueDaCidade", "#InfraestruturaDF", "#Brasilia", "#DF", "#ParquesDF"]
    },
    "campanha-calcadas-lago-norte": {
        coverText: "Asfalto novo. Calçada velha.",
        caption: "O Lago Norte recebeu milhões em recapeamento — a DF-009 soma mais de R$ 12 milhões. Mas quem vai a pé pergunta: e a calçada?\n\n~70 mil moradores. Bloco solto, raiz levantando o piso, idoso desviando na chuva.\n\nReforma de calçada não compete com asfalto — caminha junto.\n\nEnvie foto da calçada do seu quarteirão nos comentários 👇",
        hashtags: ["#ReformaCalçadaLN", "#LagoNorte", "#AcessibilidadeDF", "#CalçadaDF", "#Brasilia", "#UrbanismoDF"]
    },
    "campanha-postinho-df": {
        coverText: "Fila grande. Equipe pequena.",
        caption: "O DF tem 181 UBSs — porta de entrada do SUS. Mesmo assim, postinhos seguem lotados.\n\n55% dos moradores usaram saúde nos últimos 12 meses (PDAD 2024). A UBS Cruzeiro testa agendamento por app, mas quem chega de manhã na fila continua sendo a regra.\n\nSaúde de verdade exige equipe, não só aplicativo.\n\nComo está o postinho do SEU bairro? 👇",
        hashtags: ["#PostinhoDF", "#SUS", "#SaudeDF", "#UBS", "#Brasilia", "#SaudePublica", "#FilaDoPostinho"]
    },
    "campanha-monitoramento-ln": {
        coverText: "Câmera no poste. Lente quebrada.",
        caption: "Moradores do Lago Norte pedem monitoramento de verdade: câmera funcionando + ronda visível.\n\nO DF tem 1.191 câmeras no videomonitoramento. Lago Norte recebeu dezenas de equipamentos novos. A 9ª DP foi reinaugurada com atendimento 24h.\n\nMas câmera quebrada e rua sem viatura à noite não acalmam ninguém.\n\nO que falta na sua quadra? 👇",
        hashtags: ["#LagoNorte", "#SegurancaDF", "#MonitoramentoDF", "#PMDF", "#Brasilia", "#VizinhancaUnida"]
    },
    "campanha-acao-social-rua": {
        coverText: "3.521 pessoas. 200 vagas.",
        caption: "Enquanto a fila do abrigo não anda, coletivos saem para fazer o que falta.\n\n2º Censo PopRua: 3.521 pessoas em situação de rua no DF. Hotel Social SAAN: 200 vagas por noite.\n\nMobilização social complementa — não substitui — política pública permanente.\n\nMarque o coletivo que atua na sua região 👇",
        hashtags: ["#AçãoSocialDF", "#SituaçãoDeRua", "#Brasilia", "#DF", "#Acolhimento", "#PoliticaPublica", "#DireitosHumanos"]
    }
};

function getInstagramPack(scriptKey, data) {
    const preset = InstagramPresets[scriptKey] || {};
    const firstAudio = data.timeline?.[0]?.audio || "";
    const hookLine = firstAudio.split(".")[0] + (firstAudio.includes(".") ? "." : "");
    const caption = preset.caption || `${hookLine}\n\n${data.meta.trigger}\n\nAssista até o fim e compartilhe com quem mora no DF 👇`;
    const hashtags = [...InstagramGuide.baseHashtags, ...(preset.hashtags || ["#StorytellingDF", "#CampanhaDF"])];
    const uniqueTags = [...new Set(hashtags)].slice(0, 25);
    return {
        platform: InstagramGuide.platform,
        aspectRatio: InstagramGuide.aspectRatio,
        resolution: InstagramGuide.resolution,
        duration: data.meta.duration,
        coverText: preset.coverText || data.title.split(":")[0].trim(),
        caption,
        hashtags: uniqueTags,
        captionFull: caption + "\n\n" + uniqueTags.join(" "),
        hookOnScreen: preset.coverText || hookLine.substring(0, 60),
        tips: [
            InstagramGuide.hookRule,
            InstagramGuide.subtitles,
            InstagramGuide.safeZone
        ]
    };
}

function getInstagramForIdea(idea) {
    const themeTags = {
        uber: ["#PontosDeUberDF", "#UberDF", "#MobilidadeDF"],
        "iluminacao-parques": ["#IluminaçãoNosParques", "#ParqueDaCidade", "#TreinoNoturnoDF"],
        "banheiros-parques": ["#BanheiroNoParque", "#ParquesDF"],
        "calcadas-lago-norte": ["#ReformaCalçadaLN", "#LagoNorte"],
        postinho: ["#PostinhoDF", "#SUS", "#SaudeDF"],
        "monitoramento-lago-norte": ["#LagoNorte", "#SegurancaDF"],
        "acao-social": ["#AçãoSocialDF", "#SituaçãoDeRua"]
    };
    const tags = [...InstagramGuide.baseHashtags, ...(themeTags[idea.communityTheme] || ["#CampanhaDF"])];
    const caption = `${idea.hook}\n\n${idea.concept.split(".")[0]}.\n\n${idea.cta}`;
    return {
        format: "Instagram Reels · 9:16",
        duration: idea.duration.replace(/–/g, "-"),
        coverText: idea.hook.substring(0, 55) + (idea.hook.length > 55 ? "…" : ""),
        caption,
        captionFull: caption + "\n\n" + [...new Set(tags)].slice(0, 20).join(" "),
        hashtags: tags
    };
}

// 2. Global State & DOM Selections
let barChart = null;
let radarChart = null;
let currentSynthUtterance = null;
let isPlayingTts = false;

document.addEventListener("DOMContentLoaded", () => {
    // Initialize Lucide Icons
    lucide.createIcons();
    
    // Set Current Date
    document.getElementById("current-date").textContent = new Date().toLocaleDateString('pt-BR');
    
    // Tab Navigation setup
    setupTabs();
    setupMobileNav();
    
    // Setup Selectors listeners
    setupSelectors();
    
    // Load Charts
    initCharts();
    
    // Load default values for tabs
    updateDiagnosticoTab("sol-nascente");
    updateScriptTab("sol-nascente");
    
    // Copy Buttons setup
    setupCopyButtons();
    
    // TTS Setup
    setupTTS();

    // Technical Filter Setup
    setupSemFiltroFilter();
    setupPainelTecnicoSubtabs();
    setupSlideDeck();
    initCuradoriasPanel();
    initCampanhaIdeiasPanel();
    initInstagramAlcancePanel();
    initTechPortalPanel();
});

// 3. Tab Navigation Logic
function setupMobileNav() {
    const sidebar = document.getElementById("sidebar");
    const overlay = document.getElementById("sidebar-overlay");
    const menuToggle = document.getElementById("menu-toggle");
    const sidebarClose = document.getElementById("sidebar-close");
    const navButtons = document.querySelectorAll(".nav-btn");

    if (!sidebar || !overlay || !menuToggle) return;

    const MOBILE_BREAKPOINT = 1024;

    function isMobileView() {
        return window.innerWidth <= MOBILE_BREAKPOINT;
    }

    function resizeCharts() {
        if (typeof barChart !== "undefined" && barChart) barChart.resize();
        if (typeof radarChart !== "undefined" && radarChart) radarChart.resize();
    }

    function setMenuOpen(open) {
        sidebar.classList.toggle("open", open);
        overlay.classList.toggle("visible", open);
        document.body.classList.toggle("menu-open", open);
        menuToggle.setAttribute("aria-expanded", open ? "true" : "false");
        overlay.setAttribute("aria-hidden", open ? "false" : "true");

        if (open) {
            lucide.createIcons();
        } else if (isMobileView()) {
            setTimeout(resizeCharts, 320);
        }
    }

    function openMenu() {
        if (isMobileView()) setMenuOpen(true);
    }

    function closeMenu() {
        setMenuOpen(false);
    }

    menuToggle.addEventListener("click", () => {
        setMenuOpen(!sidebar.classList.contains("open"));
    });

    if (sidebarClose) {
        sidebarClose.addEventListener("click", closeMenu);
    }

    overlay.addEventListener("click", closeMenu);

    navButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            if (isMobileView()) closeMenu();
        });
    });

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && sidebar.classList.contains("open")) {
            closeMenu();
        }
    });

    window.addEventListener("resize", () => {
        if (!isMobileView()) {
            closeMenu();
        }
        resizeCharts();
    });
}

function setupTabs() {
    const navButtons = document.querySelectorAll(".nav-btn");
    const tabContents = document.querySelectorAll(".tab-content");
    const pageTitle = document.getElementById("page-title");
    
    navButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            // Remove active class from all buttons and tabs
            navButtons.forEach(b => b.classList.remove("active"));
            tabContents.forEach(t => t.classList.remove("active"));
            
            // Set current active
            btn.classList.add("active");
            const tabId = btn.getAttribute("data-tab");
            document.getElementById(`tab-${tabId}`).classList.add("active");
            
            // Stop TTS if switching tab
            stopTTS();
            
            // Update Header Title depending on Tab
            switch(tabId) {
                case "visao-geral":
                    pageTitle.textContent = "Painel de Impacto Social";
                    break;
                case "diagnostico":
                    pageTitle.textContent = "Diagnóstico das Regiões Administrativas";
                    break;
                case "roteiros":
                    pageTitle.textContent = "Roteiros para Storytelling & Vídeos";
                    break;
                case "sem-filtro":
                    pageTitle.textContent = "Diagnósticos Técnicos (Sem Filtro)";
                    break;
                case "painel-tecnico":
                    pageTitle.textContent = "Painel Técnico — Apresentação Institucional";
                    break;
                case "curadorias":
                    pageTitle.textContent = "Painel Curadorias — Dados Verificados";
                    break;
                case "campanha":
                    pageTitle.textContent = "Ideias de Vídeos para Campanha";
                    break;
                case "instagram":
                    pageTitle.textContent = "Alcance no Instagram — Ações & Macetes";
                    break;
                case "tech-df":
                    pageTitle.textContent = "Fala que eu te ajudo";
                    break;
            }
        });
    });
}

// 3.1. Sem-Filtro Filter Logic
function setupSemFiltroFilter() {
    const searchInput = document.getElementById("sem-filtro-search");
    const filterPills = document.querySelectorAll("#tab-sem-filtro .filter-pill");
    
    if (!searchInput || filterPills.length === 0) return;
    
    // Filter by category pill
    filterPills.forEach(pill => {
        pill.addEventListener("click", () => {
            filterPills.forEach(p => p.classList.remove("active"));
            pill.classList.add("active");
            
            const filterValue = pill.getAttribute("data-filter");
            applySemFiltroFilters(filterValue, searchInput.value.toLowerCase());
        });
    });
    
    // Filter by search bar text
    searchInput.addEventListener("input", (e) => {
        const activePill = document.querySelector("#tab-sem-filtro .filter-pill.active");
        const filterValue = activePill ? activePill.getAttribute("data-filter") : "todos";
        applySemFiltroFilters(filterValue, e.target.value.toLowerCase());
    });
}

function applySemFiltroFilters(category, query) {
    const macroGrid = document.querySelector(".macro-diagnosticos-grid");
    const eixosSection = document.querySelector(".eixos-tematicos-section");
    const blocksSection = document.querySelector(".blocks-section");
    const adicionaisSection = document.querySelector(".regioes-adicionais-section");
    const noResults = document.getElementById("sem-filtro-no-results");
    
    const macroCards = document.querySelectorAll(".macro-diagnosticos-grid .technical-card");
    const themeCards = document.querySelectorAll(".themes-grid .technical-card");
    const blockCards = document.querySelectorAll(".blocks-section .technical-card");
    const addCards = document.querySelectorAll(".additional-ras-grid .technical-card");
    
    // Helper function to match text query against custom data attribute or text content
    const matchesQuery = (card, queryText) => {
        if (!queryText) return true;
        const searchText = card.getAttribute("data-search") || card.textContent.toLowerCase();
        return searchText.toLowerCase().includes(queryText);
    };
    
    // Check which category filters are active
    let showMacro = (category === "todos" || category === "macroscopico");
    let showThemes = (category === "todos" || category === "temas");
    let showBlocks = (category === "todos" || category === "blocos");
    let showAdd = (category === "todos" || category === "adicionais");
    
    let macroMatchedCount = 0;
    macroCards.forEach(card => {
        const matches = matchesQuery(card, query);
        card.style.display = matches ? "flex" : "none";
        if (matches) macroMatchedCount++;
    });
    
    let themeMatchedCount = 0;
    themeCards.forEach(card => {
        const matches = matchesQuery(card, query);
        card.style.display = matches ? "flex" : "none";
        if (matches) themeMatchedCount++;
    });
    
    let blockMatchedCount = 0;
    blockCards.forEach(card => {
        const matches = matchesQuery(card, query);
        card.style.display = matches ? "flex" : "none";
        if (matches) blockMatchedCount++;
    });
    
    let addMatchedCount = 0;
    addCards.forEach(card => {
        const matches = matchesQuery(card, query);
        card.style.display = matches ? "flex" : "none";
        if (matches) addMatchedCount++;
    });
    
    // Update container visibilities
    const hasMacroVisible = showMacro && macroMatchedCount > 0;
    const hasThemesVisible = showThemes && themeMatchedCount > 0;
    const hasBlocksVisible = showBlocks && blockMatchedCount > 0;
    const hasAddVisible = showAdd && addMatchedCount > 0;
    
    if (macroGrid) macroGrid.style.display = hasMacroVisible ? "grid" : "none";
    if (eixosSection) eixosSection.style.display = hasThemesVisible ? "flex" : "none";
    if (blocksSection) blocksSection.style.display = hasBlocksVisible ? "flex" : "none";
    if (adicionaisSection) adicionaisSection.style.display = hasAddVisible ? "grid" : "none";
    
    const totalVisible = (hasMacroVisible ? macroMatchedCount : 0) + 
                         (hasThemesVisible ? themeMatchedCount : 0) + 
                         (hasBlocksVisible ? blockMatchedCount : 0) +
                         (hasAddVisible ? addMatchedCount : 0);
                         
    if (noResults) {
        noResults.style.display = totalVisible === 0 ? "flex" : "none";
    }
}

// 4. Selectors Change Logic
function setupSelectors() {
    const raSelector = document.getElementById("ra-selector");
    const scriptSelector = document.getElementById("script-selector");
    
    raSelector.addEventListener("change", (e) => {
        updateDiagnosticoTab(e.target.value);
    });
    
    scriptSelector.addEventListener("change", (e) => {
        updateScriptTab(e.target.value);
        stopTTS();
    });
}

// 5. Update UI tabs
function updateDiagnosticoTab(raKey) {
    const data = RAsData[raKey];
    if (!data) return;
    
    document.getElementById("diag-ra-title").textContent = data.title;
    document.getElementById("diag-ra-category").textContent = data.category;
    document.getElementById("diag-ra-history").textContent = data.history;
    
    // Build stats grid
    const statsContainer = document.getElementById("diag-ra-stats-grid");
    statsContainer.innerHTML = "";
    if (data.stats) {
        data.stats.forEach(stat => {
            const statItem = document.createElement("div");
            statItem.className = "ra-stat-badge-item animate-fade-in";
            statItem.innerHTML = `
                <span class="stat-label">${stat.label}</span>
                <span class="stat-val">${stat.val}</span>
            `;
            statsContainer.appendChild(statItem);
        });
    }

    // Build problem bars
    const container = document.getElementById("diag-ra-problems-bars");
    container.innerHTML = "";
    
    data.problems.forEach(prob => {
        const item = document.createElement("div");
        item.className = "problem-bar-item animate-fade-in";
        item.innerHTML = `
            <div class="bar-label-group">
                <span class="prob-name">${prob.name}</span>
                <span class="prob-val">${prob.val.toFixed(1)} / 5.0</span>
            </div>
            <div class="bar-outer">
                <div class="bar-inner ${prob.class}" style="width: 0%"></div>
            </div>
        `;
        container.appendChild(item);
        
        // Trigger width animation with a small timeout
        setTimeout(() => {
            const inner = item.querySelector(".bar-inner");
            if (inner) inner.style.width = `${(prob.val / 5.0) * 100}%`;
        }, 50);
    });
    
    // Story details
    document.getElementById("diag-story-char-name").textContent = data.charName;
    document.getElementById("diag-story-quote").textContent = data.quote;
    document.getElementById("diag-story-desc").textContent = data.storyDesc;
    document.getElementById("diag-action-text").textContent = data.actionText;
}

function updateScriptTab(raKey) {
    const data = ScriptsData[raKey];
    if (!data) return;
    
    document.getElementById("script-title").textContent = data.title;
    const igStyle = data.meta.style.includes("Instagram") ? data.meta.style : data.meta.style.replace(/^Reels\s*\/?\s*/, "Instagram Reels · ").replace(/TikTok\s*\/?\s*/g, "").replace(/Shorts\s*\/?\s*/g, "") + " · 9:16";
    document.getElementById("script-meta-style").textContent = igStyle.includes("9:16") ? igStyle : igStyle + " · 9:16";
    document.getElementById("script-meta-duration").textContent = data.meta.duration;
    document.getElementById("script-meta-music").textContent = data.meta.music;
    document.getElementById("script-meta-trigger").textContent = data.meta.trigger;

    const ig = getInstagramPack(raKey, data);
    document.getElementById("script-meta-platform").textContent = `${ig.platform} · ${ig.aspectRatio}`;
    document.getElementById("ig-cover-text").textContent = ig.coverText;
    document.getElementById("ig-caption-preview").textContent = ig.caption;
    document.getElementById("ig-hashtags").textContent = ig.hashtags.join(" ");
    const tipsEl = document.getElementById("ig-tips");
    if (tipsEl) {
        tipsEl.innerHTML = ig.tips.map(t => `<li>${t}</li>`).join("");
    }
    
    // Update Teleprompter preview text
    document.getElementById("teleprompter-text").textContent = data.narrationOnly;
    
    // Build Timeline
    const timelineContainer = document.getElementById("script-timeline-content");
    timelineContainer.innerHTML = "";
    
    data.timeline.forEach((item, idx) => {
        const tlItem = document.createElement("div");
        tlItem.className = "timeline-item animate-fade-in";
        tlItem.innerHTML = `
            <div class="timeline-dot">
                <i data-lucide="play" style="width: 10px; height: 10px; fill: currentColor; margin-left: 1px;"></i>
            </div>
            <span class="timeline-time">${item.time}</span>
            <div class="timeline-content">
                <div class="timeline-block">
                    <span class="timeline-block-title video-icon">
                        <i data-lucide="video"></i> Vídeo / Câmera
                    </span>
                    <p>${item.video}</p>
                </div>
                <div class="timeline-block">
                    <span class="timeline-block-title audio-icon">
                        <i data-lucide="mic"></i> Locução (Voz)
                    </span>
                    <p class="script-narration-para">"${item.audio}"</p>
                </div>
                <div class="timeline-block">
                    <span class="timeline-block-title" style="color: var(--text-muted)">
                        <i data-lucide="volume-2"></i> Efeitos Sonoros / Trilha
                    </span>
                    <p style="font-style: italic; color: var(--text-muted); font-size: 0.85rem;">${item.sfx}</p>
                </div>
            </div>
        `;
        timelineContainer.appendChild(tlItem);
    });
    
    // Refresh icons
    lucide.createIcons();
}

// 6. Clipboard copy actions
function setupCopyButtons() {
    const btnCopyScript = document.getElementById("btn-copy-script");
    const btnCopyAudio = document.getElementById("btn-copy-audio");
    const scriptSelector = document.getElementById("script-selector");
    
    btnCopyScript.addEventListener("click", () => {
        const raKey = scriptSelector.value;
        const data = ScriptsData[raKey];
        if (!data) return;

        const ig = getInstagramPack(raKey, data);
        const igStyle = data.meta.style.includes("Instagram") ? data.meta.style : data.meta.style.replace(/^Reels\s*\/?\s*/, "Instagram Reels · ").replace(/TikTok\s*\/?\s*/g, "").replace(/Shorts\s*\/?\s*/g, "") + " · 9:16";
        
        let formattedText = `ROTEIRO: ${data.title}\n\n`;
        formattedText += `Especificações:\n`;
        formattedText += `- Formato: ${igStyle}\n`;
        formattedText += `- Plataforma: Instagram Reels (9:16)\n`;
        formattedText += `- Duração: ${data.meta.duration}\n`;
        formattedText += `- Trilha: ${data.meta.music}\n`;
        formattedText += `- Gatilho: ${data.meta.trigger}\n\n`;
        formattedText += `INSTAGRAM:\n`;
        formattedText += `- Texto na capa (3s): ${ig.coverText}\n`;
        formattedText += `- Legenda:\n${ig.caption}\n`;
        formattedText += `- Hashtags: ${ig.hashtags.join(" ")}\n\n`;
        formattedText += `CENAS DO VÍDEO:\n`;
        
        data.timeline.forEach(item => {
            formattedText += `[${item.time}]\n`;
            formattedText += `VÍDEO: ${item.video}\n`;
            formattedText += `ÁUDIO: "${item.audio}"\n`;
            formattedText += `SFX: ${item.sfx}\n`;
            formattedText += `------------------------------------\n`;
        });
        
        navigator.clipboard.writeText(formattedText).then(() => {
            showToast("Roteiro completo copiado para o clipboard!");
        });
    });
    
    btnCopyAudio.addEventListener("click", () => {
        const raKey = scriptSelector.value;
        const data = ScriptsData[raKey];
        if (!data) return;
        
        navigator.clipboard.writeText(data.narrationOnly).then(() => {
            showToast("Apenas narração copiada para o clipboard!");
        });
    });

    const btnCopyInstagram = document.getElementById("btn-copy-instagram");
    btnCopyInstagram?.addEventListener("click", () => {
        const raKey = scriptSelector.value;
        const data = ScriptsData[raKey];
        if (!data) return;

        const ig = getInstagramPack(raKey, data);
        let text = `LEGENDA INSTAGRAM — ${data.title}\n\n`;
        text += `Texto na capa (primeiros 3s):\n${ig.coverText}\n\n`;
        text += `--- LEGENDA ---\n${ig.captionFull}\n\n`;
        text += `Dicas:\n`;
        ig.tips.forEach(t => { text += `• ${t}\n`; });
        text += `\n${InstagramGuide.posting}`;

        navigator.clipboard.writeText(text).then(() => {
            showToast("Legenda Instagram copiada!");
        });
    });
}

function showToast(message) {
    // Remove existing toast if any
    const existing = document.querySelector(".toast");
    if (existing) existing.remove();
    
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.innerHTML = `<i data-lucide="check-circle" style="width: 16px; height: 16px;"></i> <span>${message}</span>`;
    document.body.appendChild(toast);
    lucide.createIcons();
    
    setTimeout(() => {
        toast.remove();
    }, 3000);
}

// 7. Interactive Charts (Chart.js)
function initCharts() {
    const ctxBar = document.getElementById('barChart').getContext('2d');
    const ctxRadar = document.getElementById('radarChart').getContext('2d');
    
    // Bar Chart Data: comparing specific challenges per RA
    barChart = new Chart(ctxBar, {
        type: 'bar',
        data: {
            labels: ['Sol Nascente', 'Vicente Pires', 'Estrutural', 'Ceilândia', 'Planaltina', 'Águas Claras', 'Sudoeste', 'Itapoã', 'Arniqueira', 'Santa Maria', 'Recanto das Emas', 'Paranoá'],
            datasets: [
                {
                    label: 'Saneamento Básico',
                    data: [5.0, 2.5, 5.0, 2.0, 3.2, 0.5, 0.1, 3.8, 4.5, 4.8, 3.5, 3.5],
                    backgroundColor: 'rgba(244, 63, 94, 0.7)',
                    borderColor: 'hsl(340, 85%, 55%)',
                    borderWidth: 1
                },
                {
                    label: 'Drenagem & Asfalto',
                    data: [4.8, 5.0, 3.5, 2.5, 3.5, 3.0, 1.8, 4.0, 3.8, 4.5, 3.5, 3.0],
                    backgroundColor: 'rgba(245, 158, 11, 0.7)',
                    borderColor: 'hsl(35, 90%, 55%)',
                    borderWidth: 1
                },
                {
                    label: 'Saúde Pública',
                    data: [3.5, 3.0, 4.0, 5.0, 4.0, 4.0, 1.5, 3.5, 2.8, 3.8, 4.0, 3.8],
                    backgroundColor: 'rgba(139, 92, 246, 0.7)',
                    borderColor: 'hsl(265, 85%, 60%)',
                    borderWidth: 1
                },
                {
                    label: 'Transporte Coletivo',
                    data: [3.8, 3.2, 3.5, 4.0, 4.8, 4.5, 3.2, 3.8, 3.0, 3.5, 3.8, 4.2],
                    backgroundColor: 'rgba(6, 182, 212, 0.7)',
                    borderColor: 'hsl(190, 90%, 50%)',
                    borderWidth: 1
                },
                {
                    label: 'Segurança Pública',
                    data: [3.5, 2.8, 4.5, 4.2, 3.8, 2.2, 1.8, 3.2, 2.5, 3.5, 4.2, 3.5],
                    backgroundColor: 'rgba(16, 185, 129, 0.7)',
                    borderColor: 'hsl(150, 80%, 45%)',
                    borderWidth: 1
                },
                {
                    label: 'Educação & Creches',
                    data: [4.2, 3.0, 4.5, 3.8, 4.0, 4.5, 1.0, 4.2, 3.2, 4.6, 4.4, 4.5],
                    backgroundColor: 'rgba(236, 72, 153, 0.7)',
                    borderColor: 'hsl(330, 80%, 60%)',
                    borderWidth: 1
                },
                {
                    label: 'Lazer & Cultura',
                    data: [4.5, 3.5, 4.2, 3.0, 3.8, 2.0, 1.5, 4.5, 3.0, 4.5, 4.2, 4.0],
                    backgroundColor: 'rgba(59, 130, 246, 0.7)',
                    borderColor: 'hsl(215, 90%, 60%)',
                    borderWidth: 1
                },
                {
                    label: 'Regularização',
                    data: [4.5, 4.2, 4.8, 2.5, 3.5, 1.0, 3.0, 4.0, 4.0, 4.2, 3.5, 3.2],
                    backgroundColor: 'rgba(234, 179, 8, 0.7)',
                    borderColor: 'hsl(45, 90%, 55%)',
                    borderWidth: 1
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                x: {
                    grid: { color: 'rgba(255, 255, 255, 0.05)' },
                    ticks: { color: 'hsl(215, 20%, 65%)' }
                },
                y: {
                    grid: { color: 'rgba(255, 255, 255, 0.05)' },
                    ticks: { color: 'hsl(215, 20%, 65%)' },
                    min: 0,
                    max: 5
                }
            },
            plugins: {
                legend: {
                    labels: { color: 'hsl(210, 40%, 96%)', font: { family: 'Inter', size: 11 } }
                }
            }
        }
    });
    
    // Radar Chart: Global Average Weighting of thematic issues
    radarChart = new Chart(ctxRadar, {
        type: 'radar',
        data: {
            labels: ['Saneamento', 'Drenagem/Asfalto', 'Saúde Pública', 'Transporte Coletivo', 'Segurança Pública', 'Educação/Creches', 'Lazer/Cultura', 'Regularização'],
            datasets: [{
                label: 'Criticidade Média Geral',
                data: [3.20, 3.58, 3.58, 3.78, 3.31, 3.83, 3.56, 3.53],
                backgroundColor: 'rgba(6, 182, 212, 0.2)',
                borderColor: 'hsl(190, 90%, 50%)',
                pointBackgroundColor: 'hsl(190, 90%, 50%)',
                pointBorderColor: '#fff',
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                r: {
                    angleLines: { color: 'rgba(255, 255, 255, 0.05)' },
                    grid: { color: 'rgba(255, 255, 255, 0.05)' },
                    pointLabels: { color: 'hsl(215, 20%, 65%)', font: { size: 10 } },
                    ticks: { display: false },
                    min: 0,
                    max: 5
                }
            },
            plugins: {
                legend: {
                    display: false
                }
            }
        }
    });
}

// 8. Text-To-Speech (TTS) Simulation Logic
function setupTTS() {
    const btnPlayTts = document.getElementById("btn-play-tts");
    
    btnPlayTts.addEventListener("click", () => {
        if (isPlayingTts) {
            stopTTS();
        } else {
            startTTS();
        }
    });
    
    // Handle speech ending naturally
    window.speechSynthesis.onvoiceschanged = () => {
        // Just preloading voices if needed
    };
}

function startTTS() {
    const scriptSelector = document.getElementById("script-selector");
    const data = ScriptsData[scriptSelector.value];
    if (!data) return;
    
    // Stop any running speech
    window.speechSynthesis.cancel();
    
    isPlayingTts = true;
    const playBtn = document.getElementById("btn-play-tts");
    const icon = document.getElementById("tts-icon");
    icon.setAttribute("data-lucide", "square");
    lucide.createIcons();
    playBtn.style.backgroundColor = "var(--accent-rose)";
    
    const bodyText = document.getElementById("teleprompter-text");
    bodyText.classList.add("active");
    
    // Web Speech API
    currentSynthUtterance = new SpeechSynthesisUtterance(data.narrationOnly);
    currentSynthUtterance.lang = 'pt-BR';
    
    // Try to find a nice Portuguese voice (like Google voice or native)
    const voices = window.speechSynthesis.getVoices();
    const ptVoice = voices.find(voice => voice.lang.includes('pt-BR') || voice.lang.includes('pt_BR'));
    if (ptVoice) {
        currentSynthUtterance.voice = ptVoice;
    }
    
    currentSynthUtterance.rate = 1.05; // Slightly faster for clean modern voice
    
    currentSynthUtterance.onend = () => {
        stopTTS();
    };
    
    currentSynthUtterance.onerror = () => {
        stopTTS();
    };
    
    window.speechSynthesis.speak(currentSynthUtterance);
}

function stopTTS() {
    window.speechSynthesis.cancel();
    isPlayingTts = false;
    
    const playBtn = document.getElementById("btn-play-tts");
    if (playBtn) {
        playBtn.style.backgroundColor = "var(--accent-cyan)";
    }
    
    const icon = document.getElementById("tts-icon");
    if (icon) {
        icon.setAttribute("data-lucide", "play");
        lucide.createIcons();
    }
    
    const bodyText = document.getElementById("teleprompter-text");
    if (bodyText) {
        bodyText.classList.remove("active");
    }
}

// 9. Technical Presentation Slides Data
const SlidesData = [
    {
        id: 1,
        number: "Slide 1",
        title: "Problemas Prioritários das Regiões Administrativas do Distrito Federal",
        bullets: [
            "Esta apresentação mostra que o DF não pode ser analisado como uma cidade única.",
            "Cada Região Administrativa tem uma realidade própria.",
            "Os dados mostram desigualdade forte entre renda, infraestrutura, mobilidade, saúde, segurança e habitação."
        ],
        speech: "Esta apresentação mostra que o DF não pode ser analisado como uma cidade única. Cada Região Administrativa tem uma realidade própria. Os dados mostram desigualdade forte entre renda, infraestrutura, mobilidade, saúde, segurança e habitação."
    },
    {
        id: 2,
        number: "Slide 2",
        title: "O DF é desigual por território",
        bullets: [
            "<strong>Mensagem principal:</strong> O DF tem ilhas de alta renda e regiões com vulnerabilidade social elevada.",
            "As menores rendas per capita estão no SCIA/Estrutural (R$ 815,85), Sol Nascente/Pôr do Sol (R$ 845,62), Fercal (R$ 959,90) e Paranoá (R$ 1.059,70).",
            "Ao mesmo tempo, Lago Sul, Lago Norte e Plano Piloto concentram as maiores rendas."
        ],
        speech: "As menores rendas per capita estão no SCIA/Estrutural, Sol Nascente/Pôr do Sol, Fercal e Paranoá. Ao mesmo tempo, Lago Sul, Lago Norte e Plano Piloto concentram as maiores rendas."
    },
    {
        id: 3,
        number: "Slide 3",
        title: "As RAs mais vulneráveis",
        bullets: [
            "<strong>SCIA/Estrutural:</strong> Maior vulnerabilidade social, baixa renda e infraestrutura urbana frágil.",
            "<strong>Sol Nascente/Pôr do Sol:</strong> Baixa renda, pressão habitacional severa e demanda de serviços públicos.",
            "<strong>Fercal:</strong> Vulnerabilidade social elevada, renda baixa e isolamento territorial relativo.",
            "<strong>Itapoã:</strong> Vulnerabilidade social, crescimento urbano explosivo e falta de áreas verdes.",
            "<strong>Paranoá:</strong> Baixa renda, sobrecarga na saúde e necessidade de integração de transporte."
        ],
        speech: "Essas regiões devem ser prioridade porque concentram baixa renda, vulnerabilidade social, infraestrutura mais frágil e maior dependência de políticas públicas."
    },
    {
        id: 4,
        number: "Slide 4",
        title: "Infraestrutura urbana",
        bullets: [
            "<strong>39,3%</strong> dos domicílios relataram descarte inadequado de entulho nas proximidades.",
            "<strong>31,6%</strong> dos moradores informaram que as ruas de acesso alagam em ocasiões de chuva.",
            "<strong>10,9%</strong> relataram esgoto a céu aberto correndo nas proximidades.",
            "Diferença territorial: 91,5% das ruas principais têm asfalto e 91,1% iluminação, mas apenas 75,3% têm drenagem e 75,9% têm calçada."
        ],
        speech: "Os problemas urbanos mais percebidos pela população são entulho, alagamentos e esgoto a céu aberto. Isso afeta saúde, segurança, mobilidade e qualidade de vida."
    },
    {
        id: 5,
        number: "Slide 5",
        title: "Habitação",
        bullets: [
            "<strong>Mensagem principal:</strong> O déficit habitacional é superior a 100 mil pessoas no DF.",
            "Previsão de novas áreas populares do PDOT: Brazlândia, Itapoã, Samambaia, Santa Maria e Sol Nascente/Pôr do Sol.",
            "Zoneamento inclusivo proposto: Ceilândia, Taguatinga, EPIA, Pistão Sul, W3 Norte/Sul, SIG e Samambaia.",
            "<strong>Gargalo crônico:</strong> Moradias populares construídas muito distantes dos locais de emprego e dos eixos de transporte."
        ],
        speech: "O problema habitacional precisa ser tratado junto com transporte, emprego e equipamentos públicos. Moradia popular longe dos empregos aumenta o custo de vida e o tempo de deslocamento."
    },
    {
        id: 6,
        number: "Slide 6",
        title: "Saúde: Atendimento concentrado",
        bullets: [
            "<strong>55%</strong> dos moradores do DF utilizaram algum serviço de saúde nos últimos 12 meses.",
            "Entre os que buscaram atendimento, 95% fizeram consulta/prevenção e 53,4% usaram atendimento de emergência.",
            "A localidade predominante de atendimento foi o Plano Piloto com <strong>27,8%</strong>, mostrando forte centralização.",
            "As 181 UBSs realizaram 2,1 milhões de atendimentos no primeiro semestre de 2025, sofrendo alta pressão nas periferias."
        ],
        speech: "A saúde no DF ainda sofre com centralização. A população das regiões periféricas precisa de atendimento mais próximo, principalmente atenção básica e especialidades."
    },
    {
        id: 7,
        number: "Slide 7",
        title: "Transporte e mobilidade",
        bullets: [
            "O Plano Piloto concentra <strong>34,4%</strong> dos postos de trabalho dos ocupados do DF.",
            "O automóvel individual é o principal meio de transporte casa-trabalho, com <strong>43,6%</strong> de preferência.",
            "Sistema público: 5 bacias de ônibus, 33 terminais rodoviários, 11 estações de BRT e 42 km de metrô.",
            "<strong>Destaque crítico:</strong> Trabalhadores de Ceilândia, Samambaia, Recanto das Emas, Santa Maria e Planaltina perdem até 4 horas diárias no trânsito."
        ],
        speech: "O centro do emprego continua concentrado no Plano Piloto. Isso gera pressão sobre ônibus, metrô, vias de ligação e tempo de deslocamento."
    },
    {
        id: 8,
        number: "Slide 8",
        title: "Segurança pública",
        bullets: [
            "Homicídios 2025: <strong>208 ocorrências</strong> (estável ante 2024) e <strong>221 vítimas</strong> (+4,7%). Ceilândia concentrou 29 vítimas — maior número entre as RAs.",
            "Feminicídios subiram <strong>27%</strong> (22 → 28 casos). Núcleo Bandeirante registrou 2 vítimas; Planaltina, 3.",
            "Seis RAs sem ocorrência de homicídio em 2025: Jardim Botânico, Riacho Fundo, Candangolândia, Lago Sul, Park Way e Sudoeste/Octogonal.",
            "Queda de <strong>9,1%</strong> em roubos a pedestres no 1º semestre de 2025 (5.518 casos), com recuos em Taguatinga, Samambaia e Ceilândia."
        ],
        speech: "Os números mostram estabilidade nos homicídios, mas aumento de vítimas e de feminicídios. A segurança precisa ser territorializada: iluminação, transporte, presença policial e urbanização reduzem risco onde a vulnerabilidade é maior."
    },
    {
        id: 9,
        number: "Slide 9",
        title: "Mapa de prioridades",
        bullets: [
            "<strong>Prioridade social máxima (vulnerabilidade):</strong> SCIA/Estrutural, Sol Nascente/Pôr do Sol, Fercal, Itapoã e Paranoá.",
            "<strong>Prioridade populacional (escala e impacto):</strong> Ceilândia, Samambaia, Planaltina, Taguatinga e Gama.",
            "<strong>Prioridade de expansão urbana:</strong> São Sebastião, Santa Maria, Recanto das Emas, Arapoanga e Brazlândia.",
            "<strong>Prioridade por adensamento viário:</strong> Águas Claras, Plano Piloto, Sudoeste/Octogonal, Lago Norte e Taguatinga."
        ],
        speech: "Esta matriz de prioridades agrupa as RAs de acordo com o tipo de intervenção necessária: de infraestrutura básica a adensamento de mobilidade."
    },
    {
        id: 10,
        number: "Slide 10",
        title: "Propostas objetivas",
        bullets: [
            "Criar painel por RA integrando dados de saúde, segurança, infraestrutura, renda e transporte.",
            "Priorizar drenagem, calçadas, iluminação e limpeza urbana (coleta de entulho) nas RAs do Bloco 1.",
            "Ampliar UBSs e descentralizar consultas especializadas e exames para diminuir pressão no Plano Piloto.",
            "Descentralizar empregos e frentes de serviços do funcionalismo e comércio nas RAs periféricas.",
            "Implantar política permanente de escuta comunitária ativa por RA para adequação de demandas em tempo real."
        ],
        speech: "As propostas são práticas e integradas, focadas em descentralização de serviços e investimento qualificado nos territórios mais sensíveis."
    },
    {
        id: 11,
        number: "Slide 11",
        title: "Conclusão & Fechamento",
        bullets: [
            "<strong>Olhar territorializado:</strong> Resolver os problemas do DF exige tratar cada RA como um território singular.",
            "O DF não tem um único problema: tem problemas diferentes em territórios diferentes.",
            "A política pública precisa ser descentralizada, baseada em dados reais e focada nas regiões de maior vulnerabilidade."
        ],
        speech: "Resolver os problemas do DF exige olhar para cada Região Administrativa como um território próprio. O DF não tem um único problema: tem problemas diferentes em territórios diferentes. A política pública precisa ser territorial, baseada em dados e focada nas regiões onde a vulnerabilidade é maior."
    }
];

// 10. Painel Técnico Subtabs controller
function setupPainelTecnicoSubtabs() {
    const subtabBtns = document.querySelectorAll(".subtab-btn");
    const subtabContents = document.querySelectorAll(".subtab-content");
    
    subtabBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            subtabBtns.forEach(b => b.classList.remove("active"));
            subtabContents.forEach(c => c.classList.remove("active"));
            
            btn.classList.add("active");
            const targetSubtab = btn.getAttribute("data-subtab");
            const targetContent = document.getElementById(`subtab-${targetSubtab}`);
            if (targetContent) {
                targetContent.classList.add("active");
            }
            lucide.createIcons();
        });
    });
}

function setupSlideDeck() {
    const slideBtns = document.querySelectorAll(".slide-item-btn");
    
    slideBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            slideBtns.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            
            const slideNum = parseInt(btn.getAttribute("data-slide"));
            updateSlidePreview(slideNum);
        });
    });
    
    // Load first slide by default
    updateSlidePreview(1);
    
    // Copy single slide content
    const btnCopySlides = document.querySelectorAll("#btn-copy-slide");
    btnCopySlides.forEach(btn => {
        btn.addEventListener("click", () => {
            const activeBtn = document.querySelector(".slide-item-btn.active");
            if (!activeBtn) return;
            const slideNum = parseInt(activeBtn.getAttribute("data-slide"));
            const slide = SlidesData.find(s => s.id === slideNum);
            if (!slide) return;
            
            let text = `SLIDE: ${slide.number} - ${slide.title}\n\n`;
            text += `CONTEÚDO:\n`;
            slide.bullets.forEach(b => {
                // Strip tags like <strong>
                const cleanB = b.replace(/<\/?[^>]+(>|$)/g, "");
                text += `- ${cleanB}\n`;
            });
            text += `\nFALA SUGERIDA (SPEECH):\n"${slide.speech}"`;
            
            navigator.clipboard.writeText(text).then(() => {
                showToast(`Slide ${slideNum} copiado para a área de transferência!`);
            });
        });
    });
    
    // Copy entire slide deck
    const btnCopyDeck = document.getElementById("btn-copy-deck");
    if (btnCopyDeck) {
        btnCopyDeck.addEventListener("click", () => {
            let text = `APRESENTAÇÃO COMPLETA: PROBLEMAS PRIORITÁRIOS DAS RAs DO DF\n`;
            text += `================================================================\n\n`;
            
            SlidesData.forEach(slide => {
                text += `[${slide.number} - ${slide.title}]\n`;
                text += `----------------------------------------------------------------\n`;
                slide.bullets.forEach(b => {
                    const cleanB = b.replace(/<\/?[^>]+(>|$)/g, "");
                    text += `- ${cleanB}\n`;
                });
                text += `\nFALA: "${slide.speech}"\n`;
                text += `================================================================\n\n`;
            });
            
            navigator.clipboard.writeText(text).then(() => {
                showToast("Apresentação técnica completa copiada!");
            });
        });
    }
}

function updateSlidePreview(slideId) {
    const slide = SlidesData.find(s => s.id === slideId);
    if (!slide) return;
    
    const titleElem = document.getElementById("slide-preview-title");
    const bulletsElem = document.getElementById("slide-preview-bullets");
    const speechElem = document.getElementById("slide-preview-speech");
    
    if (titleElem) titleElem.textContent = slide.title;
    
    if (bulletsElem) {
        bulletsElem.innerHTML = "";
        slide.bullets.forEach(bullet => {
            const li = document.createElement("li");
            li.innerHTML = bullet; // Allow strong tags
            bulletsElem.appendChild(li);
        });
    }
    
    if (speechElem) speechElem.textContent = slide.speech;
}

// 11. Painel Curadorias — Dados verificados e síntese editorial
const CuradoriasData = {
    sources: [
        "IPEDF — PDAD Ampliada 2024 (Informe Distrital de Rendimentos e relatórios por RA)",
        "IBGE — Censo 2022 (Favelas e Comunidades Urbanas, dados definitivos)",
        "SSP-DF — 2º Anuário de Segurança Pública do Distrito Federal (referente a 2025)",
        "Codeplan/IPEDF — IVS-DF e IBEU-DF (séries 2018–2021, indicadores territoriais)",
        "GDF/Seduh — déficit habitacional e PDOT (projeções oficiais citadas na PDAD)"
    ],
    macro: [
        {
            id: "pop-df",
            category: "macro",
            icon: "users",
            accent: "cyan",
            title: "População & Território",
            search: "população df ceilândia samambaia plano piloto pdad 2024",
            facts: [
                { label: "População urbana do DF", value: "2.861.133 hab.", source: "PDAD-A 2024 / IPEDF", status: "confirmed" },
                { label: "RA mais populosa", value: "Ceilândia — 287.113 hab.", source: "PDAD-A 2024 / IPEDF", status: "confirmed" },
                { label: "2ª e 3ª RAs", value: "Samambaia (224.129) e Plano Piloto (211.668)", source: "PDAD-A 2024", status: "confirmed" },
                { label: "Amostra da pesquisa", value: "18.130 domicílios no DF (35 RAs)", source: "PDAD-A 2024", status: "confirmed" }
            ]
        },
        {
            id: "renda",
            category: "macro",
            icon: "scale",
            accent: "rose",
            title: "Desigualdade de Renda",
            search: "renda per capita lago sul scia estrutural sol nascente fercal paranoá",
            facts: [
                { label: "Média per capita DF", value: "R$ 3.168,94", source: "PDAD-A 2024 / IPEDF", status: "confirmed" },
                { label: "Maior renda per capita", value: "Lago Sul — R$ 15.780,19", source: "PDAD-A 2024", status: "confirmed" },
                { label: "Menores rendas", value: "SCIA R$ 815,85 · Sol Nascente R$ 845,62 · Fercal R$ 959,90 · Paranoá R$ 1.059,70", source: "PDAD-A 2024", status: "confirmed" },
                { label: "Disparidade máxima", value: "Lago Sul ≈ 19× a renda do SCIA", source: "Cálculo sobre PDAD-A 2024", status: "confirmed" }
            ]
        },
        {
            id: "infra",
            category: "macro",
            icon: "construction",
            accent: "amber",
            title: "Infraestrutura Urbana (percepção domiciliar)",
            search: "entulho alagamento esgoto asfalto drenagem calçada pdad",
            facts: [
                { label: "Entulho irregular", value: "39,3% dos domicílios", source: "PDAD-A 2024", status: "confirmed" },
                { label: "Ruas alagadas na chuva", value: "31,6%", source: "PDAD-A 2024", status: "confirmed" },
                { label: "Esgoto a céu aberto", value: "10,9%", source: "PDAD-A 2024", status: "confirmed" },
                { label: "Asfalto / drenagem / calçada", value: "91,5% · 75,3% · 75,9%", source: "PDAD-A 2024", status: "confirmed" }
            ]
        },
        {
            id: "saude-mob",
            category: "macro",
            icon: "activity",
            accent: "violet",
            title: "Saúde & Mobilidade",
            search: "saúde plano piloto transporte automóvel emprego ubs",
            facts: [
                { label: "Usaram serviço de saúde (12 meses)", value: "55% dos moradores", source: "PDAD-A 2024", status: "confirmed" },
                { label: "Atendimentos no Plano Piloto", value: "27,8% do total do DF", source: "PDAD-A 2024", status: "confirmed" },
                { label: "Trabalham no Plano Piloto", value: "34,4% dos ocupados", source: "PDAD-A 2024", status: "confirmed" },
                { label: "Modal casa-trabalho: automóvel", value: "43,6%", source: "PDAD-A 2024", status: "confirmed" },
                { label: "UBSs — 1º sem. 2025", value: "181 unidades · 2,1 mi atendimentos", source: "PDAD-A / SES-DF", status: "confirmed" }
            ]
        },
        {
            id: "seguranca",
            category: "macro",
            icon: "shield",
            accent: "emerald",
            title: "Segurança Pública (2025)",
            search: "homicídio feminicídio ceilândia roubo pedestres ssp",
            facts: [
                { label: "Ocorrências de homicídio", value: "208 (estável ante 2024)", source: "SSP-DF / 2º Anuário", status: "confirmed" },
                { label: "Vítimas de homicídio", value: "221 (+4,7%: 211 → 221)", source: "SSP-DF / 2º Anuário", status: "confirmed" },
                { label: "Feminicídios", value: "28 casos (+27%)", source: "SSP-DF / 2º Anuário", status: "confirmed" },
                { label: "RA com mais vítimas", value: "Ceilândia — 29", source: "SSP-DF / 2º Anuário", status: "confirmed" },
                { label: "RAs sem ocorrência de homicídio", value: "6 RAs (JB, Riacho Fundo, Candangolândia, Lago Sul, Park Way, Sudoeste)", source: "SSP-DF (ajustado)", status: "corrected" }
            ]
        },
        {
            id: "habitacao",
            category: "macro",
            icon: "home",
            accent: "yellow",
            title: "Habitação",
            search: "déficit habitacional pdot moradia popular",
            facts: [
                { label: "Déficit habitacional", value: "Superior a 100 mil pessoas", source: "Seduh / IPEDF (PDOT)", status: "confirmed" },
                { label: "Mensagem-chave validada", value: "Moradia popular longe dos empregos aumenta custo de vida e tempo de deslocamento", source: "PDAD + PDOT", status: "confirmed" }
            ]
        }
    ],
    corrections: [
        {
            category: "correcoes",
            search: "sol nascente rocinha maior favela",
            topic: "Sol Nascente — ranking nacional",
            wrong: "“Maior favela/comunidade urbana do Brasil em domicílios” (dito nos roteiros e diagnósticos).",
            right: "Censo 2022 definitivo (IBGE): Rocinha é 1ª em domicílios (30.371); Sol Nascente é 3ª (21.889) e 2ª em população (70.908 hab.).",
            source: "IBGE — Agência de Notícias, nov/2024"
        },
        {
            category: "correcoes",
            search: "ceilândia população 292 350",
            topic: "População de Ceilândia",
            wrong: "“~292.000” ou “~350 mil” usados em roteiros antigos.",
            right: "287.113 habitantes na PDAD-A 2024 (RA mais populosa do DF).",
            source: "IPEDF — relatório RA Ceilândia"
        },
        {
            category: "correcoes",
            search: "núcleo bandeirante homicídio zero",
            topic: "RAs sem homicídio em 2025",
            wrong: "Lista de 7 RAs incluía Núcleo Bandeirante.",
            right: "Anuário SSP-DF registra 2 feminicídios em Núcleo Bandeirante em 2025. Lista corrigida para 6 RAs.",
            source: "SSP-DF — 2º Anuário 2025 / G1"
        },
        {
            category: "correcoes",
            search: "criticidade escala 5.0",
            topic: "Escalas de criticidade 1–5",
            wrong: "Gráficos e badges tratam scores como dado estatístico.",
            right: "São estimativas editoriais para priorização narrativa. Não constam em PDAD, IBGE ou SSP.",
            source: "Metodologia desta plataforma"
        },
        {
            category: "correcoes",
            search: "ivs 0.07 0.75",
            topic: "IVS-DF (0,07 a 0,75)",
            wrong: "Apresentado sem data de referência em alguns blocos.",
            right: "Faixa citada refere-se à série IVS-DF 2018–2021 (Codeplan/IPEDF). SCIA/Estrutural, Sol Nascente e Fercal permanecem entre as mais vulneráveis.",
            source: "Codeplan / IPEDF — IVS-DF"
        }
    ],
    ras: [
        {
            id: "sol-nascente",
            name: "Sol Nascente / Pôr do Sol",
            theme: "Saneamento & pavimentação",
            editorial: "Gargalo narrativo: barro, esgoto e drenagem na periferia oeste.",
            search: "sol nascente renda esgoto ibge favela",
            verified: [
                { text: "Renda per capita: R$ 845,62 (4ª menor do DF).", source: "PDAD-A 2024" },
                { text: "2ª FCU mais populosa do Brasil (70.908 hab.); 3ª em domicílios (21.889).", source: "IBGE Censo 2022" },
                { text: "RA desmembrada de Ceilândia; oficializada em 2019.", source: "GDF / IBGE" }
            ]
        },
        {
            id: "vicente-pires",
            name: "Vicente Pires",
            theme: "Drenagem pluvial",
            editorial: "Enchentes recorrentes na Rua 3 e comércio local.",
            search: "vicente pires drenagem enxurrada taguatinga",
            verified: [
                { text: "Localizada abaixo de Taguatinga e Águas Claras — recebe volume pluvial adjacente.", source: "Diagnóstico urbano GDF" },
                { text: "Tema validado por histórico de obras de galerias pluviais e prejuízos a comerciantes.", source: "Reportagens locais / GDF" }
            ]
        },
        {
            id: "estrutural",
            name: "Estrutural / SCIA (Santa Luzia)",
            theme: "Vulnerabilidade social & legado ambiental",
            editorial: "Água encanada ausente em ocupações como Santa Luzia.",
            search: "estrutural scia renda lixão santa luzia",
            verified: [
                { text: "SCIA: menor renda per capita do DF — R$ 815,85.", source: "PDAD-A 2024" },
                { text: "Lixão da Estrutural operou ~60 anos; fechado em 2018.", source: "GDF / MMA" },
                { text: "Entre as RAs de maior IVS-DF nas séries 2018–2021.", source: "Codeplan / IPEDF" }
            ]
        },
        {
            id: "ceilandia",
            name: "Ceilândia",
            theme: "Saúde pública em escala",
            editorial: "Filas no HRC e pressão sobre UPAs.",
            search: "ceilândia população saúde homicídio hospital",
            verified: [
                { text: "287.113 habitantes — RA mais populosa do DF (PDAD-A 2024).", source: "IPEDF" },
                { text: "29 vítimas de homicídio em 2025 — maior incidência entre RAs.", source: "SSP-DF 2º Anuário" },
                { text: "Criada em 1971 (CEI); forte identidade migratória nordestina.", source: "Histórico GDF" }
            ]
        },
        {
            id: "planaltina",
            name: "Planaltina / Arapoanga",
            theme: "Mobilidade & distância",
            editorial: "Estudantes perdem horas no deslocamento à UnB.",
            search: "planaltina arapoanga transporte br-020",
            verified: [
                { text: "RA histórica mais antiga do DF (1859).", source: "GDF" },
                { text: "Arapoanga tornou-se RA própria em 2022.", source: "GDF" },
                { text: "3 feminicídios em 2025 — maior número entre RAs no Anuário SSP.", source: "SSP-DF 2º Anuário" },
                { text: "IBEU-DF 2021: Planaltina entre piores índices de mobilidade.", source: "IPEDF / PDAD 2021" }
            ]
        },
        {
            id: "aguas-claras",
            name: "Águas Claras",
            theme: "Adensamento vertical",
            editorial: "Torres sem escola pública ou UPA no quadrilátero.",
            search: "águas claras prédios trânsito eptg",
            verified: [
                { text: "141.872 habitantes (PDAD-A 2024).", source: "IPEDF" },
                { text: "Maior concentração de edificações residenciais verticais da América Latina — dado recorrente em estudos urbanos do DF.", source: "Literatura urbanística / GDF" },
                { text: "IBEU-DF 2021: infraestrutura urbana entre as melhores (1,00).", source: "IPEDF" }
            ]
        },
        {
            id: "sudoeste",
            name: "Sudoeste / Octogonal",
            theme: "Saturação viária",
            editorial: "Disputa por vagas e gargalos na EPIA.",
            search: "sudoeste octogonal trânsito estacionamento",
            verified: [
                { text: "Entre as RAs com melhor IBEU-DF 2021 (0,96).", source: "IPEDF" },
                { text: "Sem ocorrência de homicídio em 2025 (monitoramento SSP).", source: "SSP-DF" },
                { text: "Mobilidade entre as melhores do DF no IBEU 2021.", source: "IPEDF" }
            ]
        },
        {
            id: "itapoan",
            name: "Itapoã",
            theme: "Consolidação urbana & lazer",
            editorial: "Falta de praças, quadras e cultura para juventude.",
            search: "itapoã aris regularização lazer",
            verified: [
                { text: "Renda per capita abaixo da média do DF; RA de interesse social (ARIS).", source: "PDAD / GDF" },
                { text: "Oficializada como RA em 2005; crescimento acelerado pós-ocupação.", source: "GDF" },
                { text: "Entre RAs com IVS elevado na série 2018–2021.", source: "Codeplan" }
            ]
        },
        {
            id: "arniqueira",
            name: "Arniqueira",
            theme: "Saneamento & meio ambiente",
            editorial: "Mansões com fossas e pressão sobre nascentes.",
            search: "arniqueira esgoto terracap cerrado",
            verified: [
                { text: "Tornou-se RA em 2019 (33ª do DF).", source: "GDF" },
                { text: "Classificada como ARINE — regularização onerosa via Terracap.", source: "Terracap / GDF" },
                { text: "Déficit de rede coletora de esgoto documentado em estudos Caesb.", source: "Caesb / GDF" }
            ]
        },
        {
            id: "santa-maria",
            name: "Santa Maria (Porto Rico)",
            theme: "Exclusão sanitária & creches",
            editorial: "Mães diaristas pagam cuidado informal por falta de CEPI.",
            search: "santa maria porto rico esgoto creche",
            verified: [
                { text: "Setor Porto Rico: ocupação popular consolidada desde anos 2000.", source: "GDF / REURB" },
                { text: "Bloco 3 de prioridade — expansão urbana (PDOT).", source: "Seduh / PDOT" },
                { text: "Tema creche + saneamento alinhado ao déficit habitacional >100 mil.", source: "Seduh / IPEDF" }
            ]
        },
        {
            id: "recanto-emas",
            name: "Recanto das Emas",
            theme: "Segurança & lazer periférico",
            editorial: "Setor de Chácaras com iluminação precária.",
            search: "recanto das emas chácaras iluminação creche",
            verified: [
                { text: "150.000+ moradores na RA (estimativa GDF em diagnósticos).", source: "GDF", status: "editorial" },
                { text: "2 feminicídios registrados em 2025.", source: "SSP-DF 2º Anuário" },
                { text: "Bloco 3 — eixo de expansão urbana.", source: "PDOT / painel técnico" }
            ]
        },
        {
            id: "paranoa",
            name: "Paranoá (Paranoá Parque)",
            theme: "Adensamento & infraestrutura social",
            editorial: "Prédios entregues sem creches e pressão hídrica.",
            search: "paranoá parque creche água vertical",
            verified: [
                { text: "Renda per capita: R$ 1.059,70 (entre as menores).", source: "PDAD-A 2024" },
                { text: "Paranoá Parque: megaprojeto habitacional vertical a partir de 2014.", source: "GDF / Caesb" },
                { text: "Bloco 1 — alta vulnerabilidade social.", source: "IVS-DF / PDOT" }
            ]
        },
        {
            id: "sobradinho",
            name: "Sobradinho / Sobradinho II",
            theme: "Eixo norte & mobilidade",
            editorial: "BR-020 saturada, carro como única saída e alagamentos locais.",
            search: "sobradinho br-020 transporte entulho alagamento pdad",
            verified: [
                { text: "70.608 habitantes (PDAD-A 2024).", source: "IPEDF" },
                { text: "58,7% dos ocupados usam automóvel para ir ao trabalho.", source: "PDAD-A 2024 / RA Sobradinho" },
                { text: "23,8% relatam ruas alagadas; 27,2% entulho irregular; 10,1% esgoto a céu aberto.", source: "PDAD-A 2024 / RA Sobradinho" },
                { text: "Bacia de Transporte 1 (Viação Piracicabana); terminais Sobradinho Centro e Mini Terminal.", source: "SEMOB / PDAD" }
            ]
        },
        {
            id: "fercal",
            name: "Fercal",
            theme: "Isolamento & baixa renda",
            editorial: "Vizinha a Sobradinho II; renda e mobilidade entre as piores do DF.",
            search: "fercal renda isolamento ivs ibeu norte",
            verified: [
                { text: "Renda per capita: R$ 959,90 (3ª menor do DF).", source: "PDAD-A 2024" },
                { text: "Entre RAs de maior IVS-DF (série 2018–2021).", source: "Codeplan / IPEDF" },
                { text: "Mobilidade crítica no IBEU-DF 2021.", source: "IPEDF" }
            ]
        },
        {
            id: "sao-sebastiao",
            name: "São Sebastião",
            theme: "Expansão urbana & DF-473",
            editorial: "Gargalo viário diário no eixo norte-leste, adjacente ao corredor Sobradinho–Planaltina.",
            search: "são sebastião df-473 pdot bloco 3 trânsito",
            verified: [
                { text: "Bloco 3 — Expansão Urbana (PDOT).", source: "Seduh / PDOT" },
                { text: "31,6% dos domicílios do DF relatam ruas que alagam (referência territorial).", source: "PDAD-A 2024" },
                { text: "Eixo Norte/Leste citado no painel técnico junto a Planaltina e Sobradinho (BR-020).", source: "Painel Voz das RAs" }
            ]
        },
        {
            id: "planaltina-vizinha",
            name: "Planaltina / Arapoanga (vizinha)",
            theme: "Distância & BR-020",
            editorial: "40 km do Plano Piloto; jornadas de 3–4 h em ônibus lotados.",
            search: "planaltina arapoanga br-020 distância transporte",
            verified: [
                { text: "RA histórica mais antiga do DF (1859).", source: "GDF" },
                { text: "Arapoanga tornou-se RA própria em 2022.", source: "GDF" },
                { text: "Entre piores índices de mobilidade no IBEU-DF 2021.", source: "IPEDF" }
            ]
        }
    ],
    videoFacts: [
        {
            category: "video",
            search: "desigualdade renda lago sul scia",
            text: "No DF, a renda per capita do Lago Sul (R$ 15.780) pode ser quase 19 vezes a do SCIA (R$ 815,85).",
            source: "PDAD-A 2024 / IPEDF"
        },
        {
            category: "video",
            search: "sol nascente ibge população",
            text: "Sol Nascente é a segunda favela/comunidade urbana mais populosa do Brasil, com 70.908 moradores — não a primeira em domicílios.",
            source: "IBGE Censo 2022"
        },
        {
            category: "video",
            search: "plano piloto emprego centralização",
            text: "Mais de um terço dos trabalhadores do DF trabalha no Plano Piloto, enquanto 43,6% usam carro para ir ao emprego.",
            source: "PDAD-A 2024"
        },
        {
            category: "video",
            search: "saúde plano piloto centralização",
            text: "Quase 28% de todos os atendimentos de saúde do DF acontecem no Plano Piloto.",
            source: "PDAD-A 2024"
        },
        {
            category: "video",
            search: "entulho esgoto chuva infraestrutura",
            text: "Quatro em cada dez domicílios do DF convivem com entulho irregular nas proximidades; três em dez relatam ruas que alagam.",
            source: "PDAD-A 2024"
        },
        {
            category: "video",
            search: "estrutural lixão 2018",
            text: "O lixão da Estrutural, maior da América Latina, fechou em 2018 — mas ocupações como Santa Luzia ainda carecem de água encanada.",
            source: "GDF / MMA"
        },
        {
            category: "video",
            search: "homicídio ceilândia 2025",
            text: "Em 2025, Ceilândia registrou 29 vítimas de homicídio — a RA com maior número no DF.",
            source: "SSP-DF 2º Anuário"
        },
        {
            category: "video",
            search: "feminicídio df 2025",
            text: "O DF registrou 28 feminicídios em 2025 — aumento de 27% em relação a 2024.",
            source: "SSP-DF 2º Anuário"
        },
        {
            category: "video",
            search: "planaltina distância unb",
            text: "Planaltina é a região administrativa mais antiga do DF (1859) e figura entre as piores em mobilidade no IBEU-DF.",
            source: "GDF / IPEDF 2021"
        },
        {
            category: "video",
            search: "sobradinho br-020 transporte pdad",
            text: "Em Sobradinho, 58,7% dos trabalhadores usam automóvel para ir ao emprego — e 23,8% dos moradores veem a rua alagar na chuva (PDAD-A 2024).",
            source: "PDAD-A 2024 / RA Sobradinho"
        },
        {
            category: "video",
            search: "déficit habitacional 100 mil",
            text: "O déficit habitacional do DF supera 100 mil pessoas — moradia distante dos empregos é parte estrutural do problema.",
            source: "Seduh / PDOT"
        }
    ]
};

function initCuradoriasPanel() {
    renderCuradoriasPanel();
    setupCuradoriasFilters();
    setupCuradoriasCopy();
}

function renderCuradoriasPanel() {
    renderCurMacro();
    renderCurCorrections();
    renderCurRAs();
    renderCurVideoFacts();
    renderCurSources();
    lucide.createIcons();
}

function renderCurMacro() {
    const grid = document.getElementById("cur-macro-grid");
    if (!grid) return;
    grid.innerHTML = CuradoriasData.macro.map(block => `
        <div class="cur-macro-card glass cur-item" data-cur-category="macro" data-search="${block.search}">
            <div class="cur-macro-head">
                <div class="cur-icon ${block.accent}"><i data-lucide="${block.icon}"></i></div>
                <h4>${block.title}</h4>
            </div>
            <ul class="cur-fact-list">
                ${block.facts.map(f => `
                    <li>
                        <span class="cur-fact-label">${f.label}</span>
                        <span class="cur-fact-value">${f.value}</span>
                        <span class="cur-fact-source cur-badge ${f.status || 'confirmed'}">${f.source}</span>
                    </li>
                `).join("")}
            </ul>
        </div>
    `).join("");
}

function renderCurCorrections() {
    const list = document.getElementById("cur-corrections-list");
    if (!list) return;
    list.innerHTML = CuradoriasData.corrections.map(c => `
        <div class="cur-correction-card glass cur-item" data-cur-category="correcoes" data-search="${c.search} ${c.topic}">
            <span class="cur-badge corrected">${c.topic}</span>
            <div class="cur-correction-body">
                <p><strong>Antes:</strong> ${c.wrong}</p>
                <p><strong>Agora:</strong> ${c.right}</p>
                <span class="cur-fact-source">${c.source}</span>
            </div>
        </div>
    `).join("");
}

function renderCurRAs() {
    const grid = document.getElementById("cur-ra-grid");
    if (!grid) return;
    grid.innerHTML = CuradoriasData.ras.map(ra => `
        <div class="cur-ra-card glass cur-item" data-cur-category="ras" data-search="${ra.search} ${ra.name} ${ra.theme}">
            <div class="cur-ra-head">
                <h4>${ra.name}</h4>
                <span class="cur-theme-tag">${ra.theme}</span>
            </div>
            <ul class="cur-fact-list compact">
                ${ra.verified.map(v => `
                    <li>
                        <i data-lucide="check" class="cur-check"></i>
                        <span>${v.text}</span>
                        <span class="cur-fact-source">${v.source}</span>
                    </li>
                `).join("")}
            </ul>
            <p class="cur-editorial-note"><i data-lucide="pen-line"></i> ${ra.editorial}</p>
        </div>
    `).join("");
}

function renderCurVideoFacts() {
    const list = document.getElementById("cur-video-list");
    if (!list) return;
    list.innerHTML = CuradoriasData.videoFacts.map(v => `
        <div class="cur-video-item glass cur-item" data-cur-category="video" data-search="${v.search}">
            <p class="cur-video-quote">"${v.text}"</p>
            <span class="cur-fact-source cur-badge confirmed">${v.source}</span>
        </div>
    `).join("");
}

function renderCurSources() {
    const list = document.getElementById("cur-sources-list");
    if (!list) return;
    list.innerHTML = CuradoriasData.sources.map(s => `<li>${s}</li>`).join("");
}

function setupCuradoriasFilters() {
    const searchInput = document.getElementById("curadoria-search");
    const pills = document.querySelectorAll("#tab-curadorias .filter-pill");
    if (!searchInput) return;

    const apply = () => {
        const activePill = document.querySelector("#tab-curadorias .filter-pill.active");
        const category = activePill ? activePill.getAttribute("data-cur-filter") : "todos";
        applyCuradoriasFilters(category, searchInput.value.toLowerCase());
    };

    pills.forEach(pill => {
        pill.addEventListener("click", () => {
            pills.forEach(p => p.classList.remove("active"));
            pill.classList.add("active");
            apply();
        });
    });
    searchInput.addEventListener("input", apply);
}

function applyCuradoriasFilters(category, query) {
    const items = document.querySelectorAll("#tab-curadorias .cur-item");
    const sections = {
        macro: document.getElementById("cur-macro-section"),
        correcoes: document.getElementById("cur-corrections-section"),
        ras: document.getElementById("cur-ras-section"),
        video: document.getElementById("cur-video-section")
    };
    const noResults = document.getElementById("cur-no-results");

    let visibleCount = 0;
    const sectionCounts = { macro: 0, correcoes: 0, ras: 0, video: 0 };

    items.forEach(item => {
        const itemCat = item.getAttribute("data-cur-category");
        const searchText = (item.getAttribute("data-search") || "") + " " + item.textContent.toLowerCase();
        const matchesQuery = !query || searchText.toLowerCase().includes(query);
        const matchesCat = category === "todos" || category === itemCat;
        const show = matchesQuery && matchesCat;
        item.style.display = show ? "" : "none";
        if (show) {
            visibleCount++;
            if (sectionCounts[itemCat] !== undefined) sectionCounts[itemCat]++;
        }
    });

    Object.keys(sections).forEach(key => {
        const sec = sections[key];
        if (!sec) return;
        const showSection = category === "todos" ? sectionCounts[key] > 0 : category === key && sectionCounts[key] > 0;
        sec.style.display = showSection ? "" : "none";
    });

    if (noResults) noResults.style.display = visibleCount === 0 ? "flex" : "none";
}

function setupCuradoriasCopy() {
    const btn = document.getElementById("btn-copy-curadoria");
    if (!btn) return;
    btn.addEventListener("click", () => {
        let text = "PAINEL CURADORIAS — DADOS VERIFICADOS (Voz das RAs / DF)\n";
        text += "============================================================\n\n";

        text += "INDICADORES MACRO\n";
        CuradoriasData.macro.forEach(block => {
            text += `\n[${block.title}]\n`;
            block.facts.forEach(f => { text += `• ${f.label}: ${f.value} (${f.source})\n`; });
        });

        text += "\n\nCORREÇÕES APLICADAS\n";
        CuradoriasData.corrections.forEach(c => {
            text += `\n• ${c.topic}\n  Antes: ${c.wrong}\n  Agora: ${c.right}\n  Fonte: ${c.source}\n`;
        });

        text += "\n\nFRASES SEGURAS PARA ROTEIROS\n";
        CuradoriasData.videoFacts.forEach(v => {
            text += `\n"${v.text}"\n  — ${v.source}\n`;
        });

        text += "\n\nFONTES: " + CuradoriasData.sources.join(" | ");

        navigator.clipboard.writeText(text).then(() => {
            showToast("Resumo curado copiado para a área de transferência!");
        });
    });
}

// 12. Ideias de Vídeos para Campanha
const CampanhaIdeiasData = {
    categories: {
        mobilidade: { label: "Mobilidade", icon: "car", accent: "cyan" },
        seguranca: { label: "Segurança & Iluminação", icon: "shield", accent: "emerald" },
        infraestrutura: { label: "Infraestrutura", icon: "construction", accent: "amber" },
        saude: { label: "Saúde", icon: "heart-pulse", accent: "rose" },
        "acao-social": { label: "Ação Social", icon: "heart-handshake", accent: "violet" },
        periferia: { label: "Periferia & Dados", icon: "map-pin", accent: "yellow" }
    },
    communityThemes: {
        uber: "Pontos de Uber / Espera estilo aeroporto",
        "iluminacao-parques": "Iluminação nos parques",
        "banheiros-parques": "Banheiros nos parques",
        "calcadas-lago-norte": "Calçadas — Lago Norte",
        postinho: "Atendimento no postinho",
        "monitoramento-lago-norte": "Monitoramento — Lago Norte",
        "acao-social": "Ação social / situação de rua"
    },
    fontesVerificadas: [
        { tema: "Uber / Pontos DF", fonte: "Lei DF 5.691/2016 (STIP — proibição de captação em locais de grande fluxo)", url: "https://dflegis.df.gov.br/ato.php?p=lei-5691-de-02-de-agosto-de-2016" },
        { tema: "Uber / Multas", fonte: "CTB — parada em local proibido: R$ 195,23 + 5 pontos", url: "https://www.metropoles.com/distrito-federal" },
        { tema: "Parque da Cidade — iluminação", fonte: "Metrópoles — iluminação precária e apagão (fev./ago. 2025)", url: "https://www.metropoles.com/distrito-federal/iluminacao-precaria-no-parque-cidade-causa-medo-e-inseguranca" },
        { tema: "Parque da Cidade — iluminação", fonte: "Jornal de Brasília / CEB IPes — mutirão ~60 chamados", url: "https://jornaldebrasilia.com.br/brasilia/iluminacao-do-parque-da-cidade-passa-por-manutencao/" },
        { tema: "Banheiros nos parques", fonte: "Correio Braziliense — reclamações e reforma R$ 1,2 mi (2023-24)", url: "https://www.correiobraziliense.com.br/cidades-df/2023/11/5139323-frequentadores-do-parque-da-cidade-reclamam-de-banheiros-fechados.html" },
        { tema: "Banheiros nos parques", fonte: "SEL-DF — 55 banheiros reformados em 16 estações", url: "https://dicasdacapital.com.br/banheiros-do-parque-da-cidade-sao-reformados-com-investimento-de-r-12-milhao/" },
        { tema: "Lago Norte — obras", fonte: "Agita Brasília / Novacap — recapeamento ~30 ruas, 40 anos sem obras", url: "https://agitabrasilia.com/lago-norte-recebe-nova-etapa-de-recapeamento-asfaltico/" },
        { tema: "Lago Norte — DF-009", fonte: "Segov-DF — R$ 12 mi+ na DF-009, 30 mil veículos/dia", url: "https://segov.df.gov.br/w/com-investimento-de-r-22-milhoes-gdf-inicia-nova-etapa-de-recuperacao-do-asfalto-no-lago-norte" },
        { tema: "Postinhos / UBS", fonte: "Jornal de Brasília — 181 UBSs no DF", url: "https://jornaldebrasilia.com.br/brasilia/ubs-de-referencia-e-a-principal-porta-de-entrada-do-sus-no-df/" },
        { tema: "Postinhos / App", fonte: "Metrópoles — agendamento Meu SUS Digital (UBS Cruzeiro entre pilotos)", url: "https://www.metropoles.com/distrito-federal/brasilienses-agora-podem-agendar-por-app-consultas-em-ubss-veja-como" },
        { tema: "Monitoramento LN", fonte: "GPS Brasília / SSP-DF — PVU: 1.191 câmeras; +195 em LN/LS (2023-24)", url: "https://gpsbrasilia.com.br/area-central-de-brasilia-recebe-mais-18-cameras-de-monitoramento/" },
        { tema: "Monitoramento LN", fonte: "Jornal de Brasília — Rede de Vizinhos + prisão QI 2 (mar/2025)", url: "https://jornaldebrasilia.com.br/brasilia/pmdf-prende-dupla-suspeita-de-furto-no-lago-norte/" },
        { tema: "Situação de rua", fonte: "Correio Braziliense — 2º Censo PopRua: 3.521 pessoas", url: "https://www.correiobraziliense.com.br/cidades-df/2025/09/7257726-primeiro-hotel-social-permanente-do-df-completa-dois-meses-de-funcionamento.html" },
        { tema: "Situação de rua", fonte: "Agência Brasília / G1 — Hotel Social SAAN, 200 vagas/noite (jul/2025)", url: "https://www.agenciabrasilia.df.gov.br/w/hotel-social-acolhe-mais-de-31-mil-pessoas-em-situacao-de-rua-desde-a-inauguracao" },
        { tema: "Saúde macro", fonte: "PDAD Ampliada 2024 / IPEDF — 55% usaram saúde; 27,8% atendimentos no Plano Piloto", url: "https://info.saude.df.gov.br/busca-saude-ubs/" }
    ],
    ideas: [
        {
            id: "uber-pontos-espera-aeroporto",
            category: "mobilidade",
            origin: "community",
            communityTheme: "uber",
            ra: "Transversal (DF)",
            location: "Aeroporto de Brasília (referência) vs. W3, hospitais, UBSs, shoppings e eixos comerciais",
            format: "Instagram Reels · Proposta visual",
            duration: "60–90s",
            title: "Pontos de Espera de Uber no DF — Estilo Aeroporto",
            hook: "No aeroporto tem Praça Pick-up. Na W3 do seu bairro, não tem nada.",
            concept: "Reclamação central da campanha: o DF precisa de pontos de espera de Uber/99/InDriver espalhados pela cidade, no modelo da Praça Pick-up do Aeroporto — área demarcada, placa, abrigo, iluminação e vaga legal para encostar. Passageiro espera no ponto; motorista sabe onde buscar. Sem correr na faixa, sem multa.",
            scenes: [
                "Abertura: Aeroporto — passageiro espera sentado, placa 'Pick-up', motorista encosta na vaga.",
                "Corte: mesma lógica deveria existir na W3, Conjunto Nacional ou saída de UBS — caos na via.",
                "Mockup ou fita demarcando: 'Ponto de Espera Uber — proposta'.",
                "Mapa com 5–7 locais prioritários no DF (W3, Asa Sul comercial, Taguatinga, Ceilândia).",
                "Depoimento: 'No aeroporto funciona. Por que não no meu bairro?'"
            ],
            dataAnchor: "Aeroporto de Brasília: Praça Pick-up organizada. Lei DF 5.691/2016 proíbe captação em locais de grande fluxo — falta ponto oficial alternativo. Multa CTB: R$ 195,23 + 5 pontos.",
            fontes: ["Lei 5.691/2016", "Aeroporto BSB", "CTB"],
            relatedScript: "campanha-uber-pontos-espera-df",
            cta: "Marque nos comentários: onde deveria ter o 1º ponto de espera estilo aeroporto? #PontosDeUberDF",
            priority: "alta",
            search: "pontos espera uber aeroporto praça pick-up df w3 proposta"
        },
        {
            id: "uber-conversa-motorista",
            category: "mobilidade",
            origin: "community",
            communityTheme: "uber",
            ra: "Transversal (DF)",
            location: "Banco do banco do motorista — rodando pelo DF",
            format: "Reels / Conversa no carro",
            duration: "90–120s",
            title: "Conversa com Motorista de Uber: Onde Dá para Parar?",
            hook: "Você chama o Uber. O app marca o ponto. Mas será que ali tem lugar de verdade para parar?",
            concept: "Entrevista íntima com motorista de app durante a corrida. Ele aponta no mapa os locais onde para, onde leva multa e onde o passageiro precisa caminhar até o carro. Formato central da pauta de mobilidade por aplicativo.",
            scenes: [
                "Motorista: 'Aqui na W3 eu paro no acostamento — se a polícia passar, já levou multa três vezes.'",
                "Tela do app vs. realidade da via filmada pelo para-brisa.",
                "Passageiro explica que desceu duas quadras antes porque 'não tinha onde encostar'."
            ],
            dataAnchor: "Lei DF 5.691/2016 proíbe captação em locais de grande fluxo. Multa CTB por parada proibida: R$ 195,23 + 5 pontos. Apps não indicam onde parar é legal.",
            fontes: ["Lei 5.691/2016", "Metrópoles", "CTB"],
            relatedScript: "campanha-uber-pontos-df",
            cta: "Grave essa conversa com um motorista real. Marque #PontosDeUberDF",
            priority: "alta",
            search: "conversa motorista uber parada embarque df"
        },
        {
            id: "uber-pontos-df-mapa",
            category: "mobilidade",
            origin: "community",
            communityTheme: "uber",
            ra: "Transversal (DF)",
            location: "Mapa da capital — pontos críticos de embarque",
            format: "Reels / Mapa animado + depoimentos",
            duration: "60–75s",
            title: "Mapa dos Pontos de Uber no DF: Onde Funciona e Onde Não",
            hook: "Se existisse um mapa honesto dos pontos de Uber no DF, como seria?",
            concept: "Vídeo estilo 'mapa da cidade' marcando verde (parada fácil), amarelo (improviso) e vermelho (proibido/multa). Motoristas e passageiros validam cada ponto.",
            scenes: [
                "Pin vermelho: Conjunto Nacional — 'passageiro desce na faixa'.",
                "Pin amarelo: Asa Norte comercial — 'só de madrugada dá'.",
                "Pin verde: estacionamento de shopping — 'único lugar seguro'."
            ],
            dataAnchor: "Lei DF 5.691/2016 proíbe captação em locais de grande fluxo. Multa CTB por parada proibida: R$ 195,23 + 5 pontos. 34,4% dos trabalhadores deslocam-se ao Plano Piloto (PDAD-A).",
            fontes: ["Lei 5.691/2016", "PDAD-A 2024"],
            relatedScript: "campanha-uber-pontos-df",
            cta: "Comente: qual ponto de Uber no DF é o pior da sua região?",
            priority: "alta",
            search: "pontos uber df mapa embarque capital aplicativo"
        },
        {
            id: "uber-asa-norte-w3",
            category: "mobilidade",
            origin: "community",
            communityTheme: "uber",
            ra: "Plano Piloto / Asa Norte",
            location: "W3 Norte, entradas de galerias e blocos comerciais",
            format: "Reels / Rua",
            duration: "45–60s",
            title: "Asa Norte: O Passageiro Corre, o Uber Buzina",
            hook: "O app marcou a porta do prédio. A via não deixa parar.",
            concept: "Cena cotidiana: motorista buzinando, hazard ligado, fila atrás. Passageiro correndo com mala. Foco em ponto urbano específico do DF.",
            scenes: [
                "Placa de proibido parar e parar ao lado mesmo assim.",
                "Motorista: 'Tenho 2 minutos ou tomo multa.'",
                "Fila de outros apps esperando a mesma vaga."
            ],
            dataAnchor: "Lei 5.691/2016 proíbe parada em locais de grande fluxo. Brasília foi planejada para fluxo rápido — acostamento não prevê volume de apps.",
            fontes: ["Lei 5.691/2016", "CTB"],
            relatedScript: "campanha-uber-pontos-df",
            cta: "Sua pauta: Pontos de Uber no DF. Grave na W3 ou no seu eixo.",
            priority: "alta",
            search: "uber asa norte w3 parada proibido embarque"
        },
        {
            id: "uber-shopping-terminal",
            category: "mobilidade",
            origin: "community",
            communityTheme: "uber",
            ra: "Águas Claras / Taguatinga / Plano Piloto",
            location: "Shoppings, Conjunto Nacional, Aeroporto",
            format: "Reels / Comparativo",
            duration: "60s",
            title: "Por Que Só no Shopping o Uber Para em Paz?",
            hook: "No shopping tem ponto. Na rua do trabalhador, não.",
            concept: "Comparar pontos organizados (aeroporto, shopping) com caos na via pública. Pedido: replicar Praça Pick-up do Aeroporto em pontos de espera pelo DF.",
            scenes: [
                "Fila organizada na Praça Pick-up do Aeroporto — referência da proposta.",
                "Corte para via pública: carro no meio da faixa.",
                "Passageiro idoso: 'No aeroporto espero sentado. Aqui corro com medo de multa.'"
            ],
            dataAnchor: "Aeroporto BSB: Praça Pick-up organizada. Vias públicas do DF: zero pontos de espera oficiais. Lei 5.691/2016 + multa R$ 195,23 (CTB).",
            fontes: ["Lei 5.691/2016", "Aeroporto BSB", "PDAD-A 2024"],
            relatedScript: "campanha-uber-pontos-espera-df",
            cta: "Onde no DF falta um ponto de embarde oficial de app?",
            priority: "media",
            search: "uber shopping terminal embarque organizado df"
        },
        {
            id: "uber-passageiro-perspectiva",
            category: "mobilidade",
            origin: "community",
            communityTheme: "uber",
            ra: "Transversal (DF)",
            location: "Residencial, hospital, terminal de ônibus",
            format: "TikTok / POV passageiro",
            duration: "30–45s",
            title: "POV: Você Pediu Uber e o Motorista Mandou 'Desce Lá na Frente'",
            hook: "'Estou com chuva, com criança, e o ponto é três quadras longe.'",
            concept: "Perspectiva do passageiro — especialmente mulheres à noite, idosos e pais com criança — sobre pontos distantes ou inseguros.",
            scenes: [
                "POV caminhando na chuva até o carro.",
                "Print do chat: 'Não consigo parar aí, desce no mercado'.",
                "Noite: rua escura entre o pin e o carro real."
            ],
            dataAnchor: "31,6% dos domicílios relatam problemas de iluminação (PDAD-A 2024). Caminhar até o pin do app à noite agrava risco — especialmente para mulheres.",
            fontes: ["PDAD-A 2024", "Lei 5.691/2016"],
            relatedScript: "campanha-uber-pontos-df",
            cta: "Mulheres e moradores noturnos: essa é a pauta de vocês. Grave e marque.",
            priority: "alta",
            search: "passageiro uber ponto longe noite inseguro df"
        },
        {
            id: "uber-99-indriver",
            category: "mobilidade",
            origin: "community",
            communityTheme: "uber",
            ra: "Transversal (DF)",
            location: "Ceilândia, Samambaia, Taguatinga — periferia",
            format: "Reels / Entrevista",
            duration: "60s",
            title: "99, InDriver, Uber: Mesmo Problema de Parada",
            hook: "Não é só um app. É a cidade que não tem onde encostar.",
            concept: "Ampliar a pauta para todos os motoristas de app na periferia, onde parada improvisada é ainda mais perigosa (via rápida, ausência de acostamento).",
            scenes: [
                "Motorista de 99 em Ceilândia: 'Paro dentro da vila, senão não tem como.'",
                "Via DF sem acostamento — carro metade na terra.",
                "Passageira: 'Peço pra esperar na esquina iluminada.'"
            ],
            dataAnchor: "Ceilândia: 287.113 hab. — mesma carência de infraestrutura de embarque. Lei 5.691/2016 vale para todos os apps.",
            fontes: ["IBGE/PDAD", "Lei 5.691/2016"],
            relatedScript: "campanha-uber-pontos-df",
            cta: "Inclua motoristas de todos os apps. #PontosDeUberDF",
            priority: "media",
            search: "99 indriver uber periferia parada ceilândia"
        },
        {
            id: "parque-cidade-treino-noturno",
            category: "seguranca",
            origin: "community",
            communityTheme: "iluminacao-parques",
            ra: "Brasília / Sudoeste",
            location: "Parque da Cidade Dona Sarah Kubitschek — circuito de corrida e ciclovia",
            format: "Reels / Treino noturno",
            duration: "60–90s",
            title: "Parque da Cidade: Muito Treino Noturno, Pouca Luz",
            hook: "O parque é lotado de corredores depois das 19h — e vários trechos ficam no escuro.",
            concept: "Exatamente a pauta levantada: o Parque da Cidade é referência de treino noturno no DF, mas a iluminação não acompanha o uso real. Corredores e ciclistas filmam os trechos apagados.",
            scenes: [
                "Grupo de corrida às 20h — só luz de celular.",
                "Ciclista passando em trecho sem poste funcionando.",
                "Depoimento: 'Treino aqui todo dia, mas esse caminho eu evito.'"
            ],
            dataAnchor: "Metrópoles (2025): estacionamentos 3 e 6 apagados; apagão total em 20/08. CEB IPes: mutirão com ~60 chamados e troca de quadros de comando.",
            fontes: ["Metrópoles", "Jornal de Brasília", "CEB IPes"],
            relatedScript: "campanha-parque-iluminacao",
            cta: "Corredores do DF: marquem o trecho mais escuro do Parque da Cidade.",
            priority: "alta",
            search: "parque da cidade iluminação treino noturno escuro corrida"
        },
        {
            id: "parque-cidade-antes-depois",
            category: "seguranca",
            origin: "community",
            communityTheme: "iluminacao-parques",
            ra: "Brasília / Sudoeste",
            location: "Parque da Cidade — entrada principal e anel interno",
            format: "Reels / Antes e depois",
            duration: "45s",
            title: "Parque da Cidade de Dia vs. de Noite",
            hook: "De dia é cartão-postal. De noite, outra história.",
            concept: "Split screen ou corte seco: mesmo ângulo às 15h (iluminado, famílias) e às 21h (escuro, corredores com lanterna). Visual forte para campanha.",
            scenes: [
                "Mesma árvore, mesmo banco — luz do sol vs. escuridão.",
                "Poste apagado em close.",
                "Texto final: 'Iluminação nos parques é segurança pública.'"
            ],
            dataAnchor: "Metrópoles (2025): estacionamentos 3 e 6 apagados; apagão total em 20/08. Parque concentra treino noturno de todo o DF.",
            fontes: ["Metrópoles", "CEB IPes"],
            relatedScript: "campanha-parque-iluminacao",
            cta: "Compartilhe se você treina aqui à noite. #IluminaçãoNosParques",
            priority: "alta",
            search: "parque da cidade noite dia iluminação comparativo"
        },
        {
            id: "parques-df-iluminacao",
            category: "seguranca",
            origin: "community",
            communityTheme: "iluminacao-parques",
            ra: "Brasília / várias RAs",
            location: "Parque Olhos d'Água, Parque da Cidade, Bosque do Sudoeste, Parque de Águas Claras",
            format: "Reels / Série",
            duration: "60s",
            title: "Iluminação nos Parques do DF: Qual o Mais Escuro?",
            hook: "Se o Parque da Cidade é assim, como estão os outros?",
            concept: "Expandir a pauta de iluminação para a região dos parques urbanos do DF — série de vídeos curtos, um parque por episódio.",
            scenes: [
                "Ep. 1 — Parque da Cidade (treino noturno).",
                "Ep. 2 — Olhos d'Água (famílias ao entardecer).",
                "Ep. 3 — Votação nos comentários: qual parque precisa de luz?"
            ],
            dataAnchor: "91,1% dos domicílios têm iluminação na rua (PDAD-A 2024) — parques são equipamentos distintos. CEB IPes: mutirão ~60 chamados no Parque da Cidade.",
            fontes: ["PDAD-A 2024", "Metrópoles", "CEB IPes"],
            relatedScript: "campanha-parque-iluminacao",
            cta: "Série de campanha: um parque por vídeo. #IluminaçãoNosParques",
            priority: "alta",
            search: "iluminação parques df olhos dágua sudoeste escuro"
        },
        {
            id: "parque-corrida-lanterna",
            category: "seguranca",
            origin: "community",
            communityTheme: "iluminacao-parques",
            ra: "Brasília",
            location: "Parque da Cidade — grupos de corrida",
            format: "Reels / Comunidade esportiva",
            duration: "45s",
            title: "Grupo de Corrida que Leva Lanterna para Treinar",
            hook: "Eles não deveriam precisar de equipamento extra para usar parque público.",
            concept: "Grupo de corrida mostra rotina: lanterna de cabeça, Whatsapp avisando 'trecho escuro'. Cobrança por iluminação pública básica.",
            scenes: [
                "Corredores colocando lanterna antes de entrar no parque.",
                "Print do grupo: 'Hoje evitem o anel sul'.",
                "Trecho iluminado vs. trecho apagado na mesma volta."
            ],
            dataAnchor: "Apagão em 20/08/2025 deixou Parque da Cidade inteiro no escuro. Corredores precisam de lanterna para usar equipamento público.",
            fontes: ["Metrópoles", "Jornal de Brasília"],
            relatedScript: "campanha-parque-iluminacao",
            cta: "Marque seu grupo de corrida ou bike. #TreinoNoturnoDF",
            priority: "media",
            search: "corrida noturna lanterna parque grupo esporte"
        },
        {
            id: "banheiros-parques-reforma",
            category: "infraestrutura",
            origin: "community",
            communityTheme: "banheiros-parques",
            ra: "Brasília / Lago Sul / Sudoeste",
            location: "Região dos parques — Parque da Cidade, Olhos d'Água, parques linear",
            format: "Reels / Denúncia leve",
            duration: "60–75s",
            title: "Banheiros Públicos na Região dos Parques: Reforma Urgente",
            hook: "Família no parque. Criança precisa ir ao banheiro. O mais perto está fechado ou interditado.",
            concept: "Pauta direta: banheiros públicos nas regiões dos parques precisam de reforma, abertura e manutenção. Mostrar portas trancadas, falta de papel, fila e distância.",
            scenes: [
                "Placa 'banheiro' com cadeado ou fita zebrada.",
                "Mãe apontando: 'O único aberto fica a 800 metros'.",
                "Antes/depois de banheiro reformado (referência ou mock)."
            ],
            dataAnchor: "Correio Braziliense (2023): banheiros trancados durante obras. SEL-DF: R$ 1,2 mi, 55 unidades em 16 estações, reforma concluída em 2024. Estruturas originais de 1969.",
            fontes: ["Correio Braziliense", "SEL-DF", "Dicas da Capital"],
            relatedScript: "campanha-banheiros-parques",
            cta: "Qual parque do DF tem o pior banheiro? Comente com o nome.",
            priority: "alta",
            search: "banheiro público parque reforma região parques df"
        },
        {
            id: "banheiro-parque-cidade-fechado",
            category: "infraestrutura",
            origin: "community",
            communityTheme: "banheiros-parques",
            ra: "Brasília / Sudoeste",
            location: "Parque da Cidade Dona Sarah Kubitschek",
            format: "Reels / Família",
            duration: "45s",
            title: "Parque da Cidade Lotado, Banheiro Fechado",
            hook: "Domingo de sol. Parque cheio. Banheiro interditado.",
            concept: "Foco no Parque da Cidade — mesmo parque da pauta de iluminação — agora com infraestrutura sanitária. Conectar duas demandas do mesmo território.",
            scenes: [
                "Multidão no gramado vs. banheiro com placa 'interditado'.",
                "Pai com criança perguntando a guarda onde ir.",
                "Fila no único banheiro aberto do parque."
            ],
            dataAnchor: "SEL-DF: R$ 1,2 mi, 55 banheiros em 16 estações (2024). Correio Braziliense (2023): portas trancadas durante obras no Parque da Cidade.",
            fontes: ["Correio Braziliense", "SEL-DF"],
            relatedScript: "campanha-banheiros-parques",
            cta: "Grave no Parque da Cidade e marque #BanheiroNoParque",
            priority: "alta",
            search: "parque da cidade banheiro fechado interditado família"
        },
        {
            id: "banheiro-olhos-dagua",
            category: "infraestrutura",
            origin: "community",
            communityTheme: "banheiros-parques",
            ra: "Lago Norte / Brasília",
            location: "Parque Olhos d'Água e entorno",
            format: "Reels / Tarde no parque",
            duration: "60s",
            title: "Olhos d'Água: Reforma Prometida, Banheiro Abandonado",
            hook: "Reforma anunciada. Banheiro continua do mesmo jeito.",
            concept: "Parque na região norte — próximo à pauta Lago Norte — com foco em reforma de banheiros e manutenção.",
            scenes: [
                "Porta emperrada, pia quebrada, falta de sabonete.",
                "Idoso evitando usar o banheiro.",
                "Moradora: 'Trago meu filho, mas evito ficar muito tempo.'"
            ],
            dataAnchor: "Reforma de 55 banheiros (R$ 1,2 mi) inclui Parque da Cidade e região. Manutenção diária segue como cobrança da comunidade.",
            fontes: ["SEL-DF", "Correio Braziliense"],
            relatedScript: "campanha-banheiros-parques",
            cta: "Sua pauta: banheiros públicos na região dos parques. Grave e compartilhe.",
            priority: "media",
            search: "olhos dágua banheiro parque reforma lago norte"
        },
        {
            id: "banheiro-acessivel-parque",
            category: "infraestrutura",
            origin: "community",
            communityTheme: "banheiros-parques",
            ra: "Transversal",
            location: "Parques urbanos do DF",
            format: "Reels / Acessibilidade",
            duration: "60s",
            title: "Banheiro do Parque Acessível? Nem Sempre.",
            hook: "Pessoa com deficiência ou idoso chega ao banheiro — e não entra.",
            concept: "Ampliar pauta de banheiros com foco em acessibilidade: rampa, barras, porta larga. Reforma completa, não só tinta.",
            scenes: [
                "Cadeirante tentando acessar banheiro sem rampa.",
                "Porta estreita, degrau na entrada.",
                "Pedido: reforma universal nos parques mais usados."
            ],
            dataAnchor: "Reforma 2024 incluiu acessibilidade (rampas, barras). 75,9% dos domicílios têm calçada (PDAD-A) — parques precisam do mesmo padrão.",
            fontes: ["SEL-DF", "PDAD-A 2024"],
            relatedScript: "campanha-banheiros-parques",
            cta: "Acessibilidade no parque é direito. #BanheiroNoParque",
            priority: "media",
            search: "banheiro acessível parque pcd reforma rampa"
        },
        {
            id: "calcadas-lago-norte-reforma",
            category: "infraestrutura",
            origin: "community",
            communityTheme: "calcadas-lago-norte",
            ra: "Lago Norte",
            location: "Ruas e calçadas residenciais do Lago Norte",
            format: "Reels / Caminhada com câmera",
            duration: "60–75s",
            title: "Reforma de Calçadas no Lago Norte: Morador Pede Conta",
            hook: "Bloco solto, raiz levantando o piso, idoso desviando — no Lago Norte isso também acontece.",
            concept: "Pauta exata levantada: reformas de calçadas no Lago Norte. Caminhada filmando trechos degradados e pedido concreto de manutenção e padrão universal.",
            scenes: [
                "Close em calçada quebrada e desnível perigoso.",
                "Morador: 'Pago IPTU caro e calço no barro quando chove.'",
                "Carrinho de bebê tombando no desnível."
            ],
            dataAnchor: "Novacap/Segov (2025): ~70 mil moradores; DF-009 com R$ 12 mi+; região sem obras desse porte há 40 anos (admin. Marcelo Ferreira). Plano: ~30 ruas.",
            fontes: ["Agita Brasília", "Segov-DF", "Novacap"],
            relatedScript: "campanha-calcadas-lago-norte",
            cta: "Envie foto da calçada do Lago Norte. #ReformaCalçadaLN",
            priority: "alta",
            search: "reforma calçadas lago norte pavimento acessibilidade"
        },
        {
            id: "calcada-lago-norte-idoso",
            category: "infraestrutura",
            origin: "community",
            communityTheme: "calcadas-lago-norte",
            ra: "Lago Norte",
            location: "Calçadas em frente a comércio e residências",
            format: "Reels / Depoimento",
            duration: "45–60s",
            title: "Lago Norte: Idoso que Deixou de Caminhar pela Calçada",
            hook: "'Antes dava volta no quarteirão. Hoje só saio de carro.'",
            concept: "Humanizar a pauta de calçadas com depoimento de idoso ou cuidador que deixou de usar a via pedestre por medo de queda.",
            scenes: [
                "Idoso mostra calçada irregular da porta de casa.",
                "Bengala quase tropeçando em bloco solto.",
                "Família pedindo reforma na Administração Regional."
            ],
            dataAnchor: "Segov/Novacap (2025): ~70 mil moradores; recapeamento ~30 ruas. Calçada segura é saúde preventiva para população envelhecendo.",
            fontes: ["Segov-DF", "Novacap"],
            relatedScript: "campanha-calcadas-lago-norte",
            cta: "Reforma de calçadas no Lago Norte — pauta de campanha. Compartilhe.",
            priority: "alta",
            search: "lago norte idoso calçada queda reforma"
        },
        {
            id: "calcada-lago-norte-chuva",
            category: "infraestrutura",
            origin: "community",
            communityTheme: "calcadas-lago-norte",
            ra: "Lago Norte",
            location: "Calçadas com drenagem deficiente",
            format: "Reels / Chuva",
            duration: "45s",
            title: "Calçada do Lago Norte Virou Rio na Chuva",
            hook: "Reforma não é luxo — é não tomar banho de lama indo ao mercado.",
            concept: "Ligar calçada a drenagem: alagamento em passeio, morador pulando poça. 31,6% dos domicílios do DF relatam ruas alagadas — inclui calçadas mal feitas.",
            scenes: [
                "Chuva: calçada alagada, impossível passar.",
                "Morador pulando poça com sacola de mercado.",
                "Pedido: reforma com caimento e drenagem."
            ],
            dataAnchor: "31,6% dos domicílios relatam ruas que alagam (PDAD-A 2024). DF-009: R$ 12 mi+ — calçada com drenagem deve caminhar junto.",
            fontes: ["PDAD-A 2024", "Segov-DF"],
            relatedScript: "campanha-calcadas-lago-norte",
            cta: "Grave na chuva (com cuidado). #CalçadaLagoNorte",
            priority: "media",
            search: "lago norte calçada chuva alagamento reforma"
        },
        {
            id: "postinho-poucas-pessoas",
            category: "saude",
            origin: "community",
            communityTheme: "postinho",
            ra: "Transversal (DF)",
            location: "UBS e postos de saúde — qualquer RA",
            format: "Reels / Documental",
            duration: "75–90s",
            title: "Postinho do Bairro: Pouca Gente para Muita Fila",
            hook: "A fila cresce. A equipe é a mesma. O atendimento não dá conta.",
            concept: "Pauta central levantada: melhor atendimento no postinho — poucas pessoas para volume de demanda. Generalizar além de um bairro, com depoimentos de diferentes UBSs.",
            scenes: [
                "Recepção lotada — uma ou duas pessoas no balcão.",
                "Senha no painel: número 47, atendendo o 12.",
                "Morador: 'Desisti e fui na particular — não tinha como esperar.'"
            ],
            dataAnchor: "181 UBSs no DF (SES-DF). PDAD 2024: 55% usaram saúde em 12 meses. UBS 2 Cruzeiro entre pilotos do app Meu SUS Digital (Metrópoles).",
            fontes: ["Jornal de Brasília", "Metrópoles", "PDAD-A 2024"],
            relatedScript: "campanha-postinho-df",
            cta: "Filme o postinho do SEU bairro (sem expor pacientes). #PostinhoDF",
            priority: "alta",
            search: "postinho poucas pessoas atendimento fila ubs saúde"
        },
        {
            id: "postinho-cruzeiro",
            category: "saude",
            origin: "community",
            communityTheme: "postinho",
            ra: "Plano Piloto (Cruzeiro)",
            location: "UBS / posto de saúde do Cruzeiro",
            format: "Reels / Documental curto",
            duration: "75–90s",
            title: "Postinho do Cruzeiro: Exemplo da Falta de Equipe",
            hook: "No Cruzeiro, a fila começa cedo e a equipe não cresce.",
            concept: "Caso concreto dentro da pauta geral de postinhos — Cruzeiro como exemplo emblemático de subdimensionamento.",
            scenes: [
                "Recepção do Cruzeiro em horário de pico.",
                "Idoso: 'Cheguei às 6h para cardiologista.'",
                "Profissional (voz off ou anonimizado): 'A demanda triplicou, a equipe não.'"
            ],
            dataAnchor: "UBS 2 Cruzeiro entre pilotos do app Meu SUS Digital (Metrópoles). 27,8% dos atendimentos concentram-se no Plano Piloto (PDAD-A).",
            fontes: ["Metrópoles", "PDAD-A 2024", "Jornal de Brasília"],
            relatedScript: "campanha-postinho-df",
            cta: "Moradores do Cruzeiro: validem essa pauta com vídeo.",
            priority: "alta",
            search: "cruzeiro postinho saúde fila ubs atendimento equipe"
        },
        {
            id: "postinho-agenda-travada",
            category: "saude",
            origin: "community",
            communityTheme: "postinho",
            ra: "Transversal (DF)",
            location: "UBS — agendamento por telefone ou app",
            format: "Reels / Tela + depoimento",
            duration: "45–60s",
            title: "Postinho: 200 Ligações para Uma Consulta",
            hook: "Você liga às 7h. A agenda já fechou às 7h01.",
            concept: "Mostrar dificuldade de agendar especialista ou exame com equipe reduzida. Fila digital como extensão da fila física.",
            scenes: [
                "Tela do telefone: 'ocupado' repetidas vezes.",
                "Print: 'sem vagas para os próximos 90 dias'.",
                "Morador idoso sem familiar para ajudar a agendar."
            ],
            dataAnchor: "181 UBSs no DF. Meu SUS Digital em pilotos — mas agenda de especialista esgota em minutos. 55% usaram saúde em 12 meses (PDAD-A).",
            fontes: ["Metrópoles", "PDAD-A 2024", "SES-DF"],
            relatedScript: "campanha-postinho-df",
            cta: "Sua experiência no postinho conta. Grave e marque.",
            priority: "alta",
            search: "postinho agenda consulta telefone fila especialista"
        },
        {
            id: "postinho-profissional-sobrecarregado",
            category: "saude",
            origin: "community",
            communityTheme: "postinho",
            ra: "Transversal (DF)",
            location: "Consultório de UBS",
            format: "Reels / Entrevista (anonimizada)",
            duration: "60s",
            title: "Quem Cuida de Quem Cuida? A Sobrecarga no Postinho",
            hook: "Enfermeira, técnico, ACS — mesma equipe enxuta todo dia.",
            concept: "Entrevista ética (sem identificar) com profissional sobre turnos, falta de reforço e impacto no morador. Humaniza pedido de 'mais gente no postinho'.",
            scenes: [
                "Corredor cheio visto de dentro do consultório.",
                "Profissional na hora do intervalo — cansaço visível.",
                "Texto: 'Mais equipe = menos fila = mais saúde.'"
            ],
            dataAnchor: "55% usaram saúde nos 12 meses (PDAD-A 2024). 181 UBSs — equipe enxuta não acompanha demanda pós-pandemia.",
            fontes: ["PDAD-A 2024", "Jornal de Brasília"],
            relatedScript: "campanha-postinho-df",
            cta: "Peça depoimento anônimo a um profissional de saúde. #PostinhoDF",
            priority: "media",
            search: "postinho enfermeira sobrecarga equipe saúde df"
        },
        {
            id: "monitoramento-lago-norte-cameras-rondas",
            category: "seguranca",
            origin: "community",
            communityTheme: "monitoramento-lago-norte",
            ra: "Lago Norte",
            location: "Vias residenciais, entradas de condomínio, parques do entorno",
            format: "Reels / Reportagem",
            duration: "60–90s",
            title: "Lago Norte: Monitoramento com Câmeras e Rondas",
            hook: "Morador quer ver câmera funcionando e viatura passando — não só promessa de segurança.",
            concept: "Pauta exata: monitoramento no Lago Norte por câmeras e rondas. Mostrar pontos sem câmera, câmera quebrada, ausência de ronda noturna e pedido integrado (tecnologia + presença).",
            scenes: [
                "Poste com câmera apagada ou virada para o muro.",
                "Morador: 'Placa de monitoramento, mas nunca vi gravação servir pra nada.'",
                "Noite: rua vazia, sem viatura — corte para pedido de ronda fixa."
            ],
            dataAnchor: "SSP-DF PVU: 1.191 câmeras no DF; +195 equipamentos em LN/LS/Varjão (2023-24). 9ª DP reinaugurada — R$ 4,5 mi, 24h. Rede de Vizinhos Protegidos (PMDF, mar/2025).",
            fontes: ["GPS Brasília", "SSP-DF", "Jornal de Brasília"],
            relatedScript: "campanha-monitoramento-ln",
            cta: "Lago Norte: o que falta — câmera, ronda ou integração? Comente.",
            priority: "alta",
            search: "lago norte monitoramento câmera ronda segurança"
        },
        {
            id: "lago-norte-camera-quebrada",
            category: "seguranca",
            origin: "community",
            communityTheme: "monitoramento-lago-norte",
            ra: "Lago Norte",
            location: "Postes com equipamento de videomonitoramento",
            format: "Reels / Close objetivo",
            duration: "30–45s",
            title: "Câmera no Poste, Lente Quebrada",
            hook: "Equipamento instalado. Manutenção zero.",
            concept: "Vídeo curto e viral: close em câmeras vandalizadas, cobertas ou desligadas no Lago Norte. Pedido de manutenção e integração com rondas.",
            scenes: [
                "Panorâmica de 3 postes — 2 com câmera inoperante.",
                "Morador aponta: 'Essas aqui não funcionam há meses.'",
                "Texto: 'Monitoramento de verdade precisa de manutenção.'"
            ],
            dataAnchor: "PVU: 1.191 câmeras no DF; +195 em LN/LS/Varjão. Câmera vandalizada gera falsa sensação de segurança.",
            fontes: ["GPS Brasília", "SSP-DF"],
            relatedScript: "campanha-monitoramento-ln",
            cta: "Filme câmeras quebradas no seu bairro (Lago Norte e outros).",
            priority: "alta",
            search: "câmera quebrada poste lago norte monitoramento"
        },
        {
            id: "lago-norte-ronda-noturna",
            category: "seguranca",
            origin: "community",
            communityTheme: "monitoramento-lago-norte",
            ra: "Lago Norte",
            location: "Ruas residenciais à noite",
            format: "Reels / Noturno",
            duration: "60s",
            title: "Lago Norte à Noite: Onde Está a Ronda?",
            hook: "Rua escura. Nenhuma viatura. Morador acelera o passo.",
            concept: "Complemento da pauta de câmeras: rondas visíveis à noite. Morador filmando trecho sem passagem de viatura em horário de pico de insegurança.",
            scenes: [
                "Relógio 22h — rua vazia e escura.",
                "Morador caminhando com celular na mão.",
                "Pedido: ronda fixa + iluminação + câmeras integradas."
            ],
            dataAnchor: "9ª DP reinaugurada (R$ 4,5 mi, 24h). 31,6% dos domicílios relatam problemas de iluminação (PDAD-A) — ronda + luz + câmera.",
            fontes: ["Jornal de Brasília", "PDAD-A 2024", "SSP-DF"],
            relatedScript: "campanha-monitoramento-ln",
            cta: "Monitoramento = câmera + ronda + luz. #LagoNorte",
            priority: "alta",
            search: "lago norte ronda noturna viatura segurança"
        },
        {
            id: "lago-norte-vizinhanca-unida",
            category: "seguranca",
            origin: "community",
            communityTheme: "monitoramento-lago-norte",
            ra: "Lago Norte",
            location: "Grupo de WhatsApp / associação de moradores",
            format: "Reels / Comunidade",
            duration: "60s",
            title: "Grupo do Bairro Faz a Ronda que Falta?",
            hook: "Enquanto a ronda oficial não vem, vizinhos se organizam.",
            concept: "Mostrar mobilização comunitária por segurança — grupo de WhatsApp, ronda privada, pedido por apoio público (câmeras e rondas oficiais).",
            scenes: [
                "Print (borrado) de grupo alertando movimentação suspeita.",
                "Morador: 'A gente se vira, mas pagamos imposto pra isso também.'",
                "Pedido final: integrar comunidade + Estado."
            ],
            dataAnchor: "Rede de Vizinhos Protegidos (PMDF, mar/2025) prendeu dupla na QI 2. Comunidade organizada pede integração com Estado.",
            fontes: ["Jornal de Brasília", "SSP-DF"],
            relatedScript: "campanha-monitoramento-ln",
            cta: "Associações de moradores: contem como se organizam. #LagoNorte",
            priority: "media",
            search: "lago norte vizinhança ronda whatsapp associação"
        },
        {
            id: "acao-social-mobilizacao-rua",
            category: "acao-social",
            origin: "community",
            communityTheme: "acao-social",
            ra: "Plano Piloto / Eixos centrais",
            location: "Rodoviária, Feira dos Goianos, eixos comerciais",
            format: "Reels / Cobertura de ação",
            duration: "90–120s",
            title: "Mobilização de Ações Sociais: Quem Acolhe Quem Está na Rua?",
            hook: "Enquanto a fila do abrigo não anda, coletivos saem para fazer o que falta.",
            concept: "Pauta exata: mobilização de ações sociais para movimentação de pessoas em situação de rua. Acompanhar ONG, igreja, coletivo — marmita, kit higiene, encaminhamento — sem explorar imagem.",
            scenes: [
                "Voluntários montando marmitas e kits (rostos consentidos ou borrados).",
                "Líder do coletivo: 'A gente complementa, não substitui o Estado.'",
                "Contraste: fila do abrigo vs. ação de rua no mesmo dia."
            ],
            dataAnchor: "2º Censo PopRua: 3.521 pessoas no DF. Hotel Social SAAN: 200 vagas/noite (desde jul/2025), +3 mil acolhimentos. Plano de Ação oficializado em 27/05/2024.",
            fontes: ["Correio Braziliense", "Agência Brasília", "G1"],
            relatedScript: "campanha-acao-social-rua",
            cta: "Marque o coletivo que mobiliza na sua região. #AçãoSocialDF",
            priority: "alta",
            search: "mobilização ação social situação de rua acolhimento df"
        },
        {
            id: "acao-social-marmita-coletivo",
            category: "acao-social",
            origin: "community",
            communityTheme: "acao-social",
            ra: "Transversal (DF)",
            location: "Sede de coletivo / ponto de distribuição",
            format: "Reels / Making of",
            duration: "60s",
            title: "Domingo de Marmita: Por Trás da Mobilização Social",
            hook: "200 marmitas prontas. 50 voluntários. Zero recurso público.",
            concept: "Mostrar bastidores de mobilização — compra, cozinha, distribuição — para valorizar quem faz ação social recorrente.",
            scenes: [
                "Cozinha comunitária lotada de voluntários.",
                "Caixas de doação: arroz, feijão, sabonete.",
                "Rota de entrega no centro da cidade."
            ],
            dataAnchor: "Ação Contra o Frio (Asa Sul): 6,6 mil atendimentos em 2025. Coletivos complementam — Hotel Social: 200 vagas/noite vs. 3.521 no Censo PopRua.",
            fontes: ["Correio Braziliense", "Agência Brasília"],
            relatedScript: "campanha-acao-social-rua",
            cta: "Grave o coletivo da sua região (com autorização). #MobilizaçãoSocial",
            priority: "alta",
            search: "marmita voluntário coletivo doação situação rua"
        },
        {
            id: "acao-social-abrigo-fila",
            category: "acao-social",
            origin: "community",
            communityTheme: "acao-social",
            ra: "Plano Piloto",
            location: "Abrigo / CREAS / fila de acolhimento",
            format: "Reels / Documental (ético)",
            duration: "75s",
            title: "Fila do Abrigo: Mobilização Social Mostra o Tamanho do Problema",
            hook: "Tem abrigo. Tem fila. Tem gente que não entra.",
            concept: "Contrapor fila lenta de acolhimento institucional com ações sociais de rua. Tom de denúncia com empatia — pedir política pública estruturada.",
            scenes: [
                "Fila externa (sem expor rostos identificáveis).",
                "Assistente social explica critérios e vagas.",
                "Voluntário: 'A gente encontra quem desistiu da fila.'"
            ],
            dataAnchor: "Hotel Social SAAN: 200 vagas/noite (jul/2025). 2º Censo PopRua: 3.521 pessoas — fila do abrigo mostra a distância.",
            fontes: ["G1", "Correio Braziliense", "Agência Brasília"],
            relatedScript: "campanha-acao-social-rua",
            cta: "Defensores de direitos humanos: ajudem a gravar com ética. #SituaçãoDeRua",
            priority: "alta",
            search: "abrigo fila acolhimento situação rua df"
        },
        {
            id: "acao-social-invisivel-centro",
            category: "acao-social",
            origin: "community",
            communityTheme: "acao-social",
            ra: "Plano Piloto",
            location: "Eixo Monumental, Rodoviária, underpasses",
            format: "Reels / Contraste",
            duration: "60s",
            title: "A Metade Invisível do Centro de Brasília",
            hook: "Turista vê a catedral. Não vê quem dorme a duas quadras.",
            concept: "Contraste entre imagem postcard do Plano Piloto e realidade de pessoas em situação de rua. Mobilização social como ponte — pedir política pública visível.",
            scenes: [
                "Turista selfie no Eixo → corte para underpass.",
                "Voluntário entregando coberta.",
                "Texto: 'Brasília também é isso — e precisa de resposta.'"
            ],
            dataAnchor: "Plano Piloto concentra maior número no Censo PopRua (Sedes-DF). Lago Sul R$ 15.780 vs. SCIA R$ 815,85 per capita (PDAD-A).",
            fontes: ["PDAD-A 2024", "Correio Braziliense"],
            relatedScript: "campanha-acao-social-rua",
            cta: "Campanha de contraste — grave com respeito e consentimento. #AçãoSocialDF",
            priority: "media",
            search: "situação rua plano piloto centro invisível acolhimento"
        },
        {
            id: "ceilandia-fila-hospital",
            category: "saude",
            origin: "panel",
            ra: "Ceilândia",
            location: "Hospital Regional de Ceilândia (HRC)",
            format: "Reels / Madrugada documental",
            duration: "75s",
            title: "Ceilândia: A Fila que Começa às 3 da Manhá",
            hook: "287 mil moradores. 29 vítimas de homicídio em 2025. E a fila do cardiologista continua na calçada.",
            concept: "Retomar narrativa do Seu Francisco — aposentado na fila de especialista. Humanizar a RA mais populosa do DF.",
            scenes: [
                "Frio da madrugada, papelão na calçada do hospital.",
                "Infográfico: 287.113 hab. (PDAD 2024).",
                "Depoimento: 'Não é saúde — é sobrevivência.'"
            ],
            dataAnchor: "Ceilândia: 287.113 habitantes (PDAD-A 2024) e 29 vítimas de homicídio (SSP-DF 2025).",
            cta: "Roteiro completo disponível em 'Ceilândia: A Madrugada da Gigante'.",
            priority: "alta",
            relatedScript: "ceilandia",
            search: "ceilândia hospital fila saúde madrugada hrc"
        },
        {
            id: "sol-nascente-barro",
            category: "periferia",
            origin: "panel",
            ra: "Sol Nascente / Pôr do Sol",
            location: "Vias sem pavimentação — Trecho 3, Fazendinha",
            format: "TikTok / Reels vertical",
            duration: "60s",
            title: "Sol Nascente: Sacola no Pé para Ir Trabalhar",
            hook: "A 20 km do Planalto, 70 mil pessoas lutam contra o barro para não perder o ônibus das 5h.",
            concept: "Seu Raimundo caminha na lama — dignidade vs. esquecimento estatal. Um dos roteiros mais fortes da plataforma.",
            scenes: [
                "Close sacola plástica no sapato social.",
                "Infográfico IBGE: 2ª FCU em população (70.908 hab.).",
                "Renda R$ 845,62 per capita."
            ],
            dataAnchor: "Renda per capita R$ 845,62 (PDAD-A 2024). 2ª maior FCU do Brasil em população (IBGE 2022).",
            cta: "Roteiro pronto: 'Sol Nascente: O Preço da Invisibilidade'.",
            priority: "alta",
            relatedScript: "sol-nascente",
            search: "sol nascente barro saneamento esgoto pavimentação"
        },
        {
            id: "vicente-pires-enxurrada",
            category: "infraestrutura",
            origin: "panel",
            ra: "Vicente Pires",
            location: "Rua 3 e comércio local",
            format: "Reels / Antes-depois chuva",
            duration: "60s",
            title: "Vicente Pires: 5 Minutos Entre o Céu Escuro e a Loja Alagada",
            hook: "Mariana tranca a confeitaria correndo — a enxurrada não avisa.",
            concept: "Comerciante local mostra prejuízo recorrente. Drenagem como tema de classe média esquecida.",
            scenes: [
                "Céu fechando + corre corre para colocar barreira na porta.",
                "Lama invadindo salão comercial.",
                "Cratera na calçada após temporal."
            ],
            dataAnchor: "Vicente Pires recebe volume pluvial de Taguatinga e Águas Claras — drenagem crítica no diagnóstico urbano.",
            cta: "Roteiro: 'Vicente Pires: A Correnteza que Arrasta Sonhos'.",
            priority: "media",
            relatedScript: "vicente-pires",
            search: "vicente pires enxurrada drenagem chuva comércio"
        },
        {
            id: "planaltina-onibus",
            category: "mobilidade",
            origin: "panel",
            ra: "Planaltina / Arapoanga",
            location: "Terminal Arapoanga — linhas para Plano Piloto / UnB",
            format: "Reels / Dia na vida",
            duration: "75s",
            title: "Planaltina: 4 Horas de Ônibus para Chegar na Aula",
            hook: "Joana acorda antes do sol para estudar enfermagem. A distância rouba sono e futuro.",
            concept: "Estudante mostra rotina real de deslocamento. Mobilidade como barreira de oportunidade.",
            scenes: [
                "Relógio 4h30 — luz acesa no Arapoanga.",
                "Ônibus lotado, janela escura na volta.",
                "IBEU: Planaltina entre piores em mobilidade."
            ],
            dataAnchor: "3 feminicídios em Planaltina em 2025 (SSP-DF). IBEU-DF 2021: mobilidade crítica. 34,4% do DF trabalha no Plano Piloto.",
            cta: "Roteiro: 'Planaltina: O Tempo Roubado'.",
            priority: "alta",
            relatedScript: "planaltina",
            search: "planaltina arapoanga ônibus transporte unb distância"
        },
        {
            id: "recanto-emas-luz",
            category: "seguranca",
            origin: "panel",
            ra: "Recanto das Emas",
            location: "Setor de Chácaras — paradas e vielas",
            format: "Reels / Noturno",
            duration: "60s",
            title: "Recanto das Emas: Parada de Ônibus no Breu",
            hook: "Marcos volta do trabalho à noite. A parada não tem luz. A criança não tem praça.",
            concept: "Cruzar iluminação precária + falta de lazer juvenil. Periferia sul com dupla vulnerabilidade.",
            scenes: [
                "Parada sem LED — só farol de carro.",
                "Pais comentam medo de assalto na saída do turno.",
                "Terreno baldio onde deveria haver quadra."
            ],
            dataAnchor: "31,6% dos domicílios relatam problemas de iluminação (PDAD-A 2024). Recanto das Emas: ~45% esgoto nas chácaras no diagnóstico da plataforma.",
            cta: "Roteiro: 'Recanto das Emas: Silêncio nas Vielas Escuras'.",
            priority: "alta",
            relatedScript: "recanto-emas",
            search: "recanto das emas iluminação parada ônibus escuro"
        },
        {
            id: "saude-plano-piloto",
            category: "saude",
            origin: "panel",
            ra: "Ceilândia / Samambaia / Taguatinga",
            location: "Deslocamento até UBS ou hospital no Plano Piloto",
            format: "Reels / Infográfico + depoimento",
            duration: "60s",
            title: "Por Que Toda Consulta Vira Viagem ao Plano Piloto?",
            hook: "Quase 28% dos atendimentos de saúde do DF acontecem numa única RA.",
            concept: "Morador da periferia mostra tempo e custo de buscar atendimento centralizado. Pedido: descentralizar.",
            scenes: [
                "Mapa animado: setas convergindo ao Plano Piloto.",
                "Cartão de transporte + senha de hospital.",
                "UPA lotada na periferia vs. deslocamento longo."
            ],
            dataAnchor: "27,8% dos atendimentos de saúde no Plano Piloto (PDAD-A 2024). 181 UBSs · 2,1 mi atendimentos no 1º sem. 2025.",
            cta: "Roteiro temático: 'Saúde: Por Que Tudo Para no Plano Piloto?'",
            priority: "alta",
            relatedScript: "saude-centralizada",
            search: "saúde plano piloto centralização ubs periferia"
        },
        {
            id: "gama-ride",
            category: "saude",
            origin: "panel",
            ra: "Gama",
            location: "UPA do Gama",
            format: "Reels / Documental",
            duration: "75s",
            title: "Gama: UPA que Atende Goiás e Minas Também",
            hook: "Até 30% dos pacientes não moram no DF — e o SUS distrital carrega sozinho.",
            concept: "Enfermeira na recepção lotada. RIDE como pressão invisível sobre periferia sul.",
            scenes: [
                "Mapa RIDE: setas do entorno para Gama.",
                "Fila com placas de carro de GO/ MG no estacionamento.",
                "Profissional exausto no fim do plantão."
            ],
            dataAnchor: "Hospitais do Gama, Santa Maria e Ceilândia atendem 25–30% de pacientes de fora do DF (diagnóstico técnico / RIDE).",
            cta: "Roteiro: 'Gama: A Linha de Frente da RIDE'.",
            priority: "media",
            relatedScript: "gama",
            search: "gama upa ride saúde entorno goiás"
        },
        {
            id: "df473-transito",
            category: "mobilidade",
            origin: "panel",
            ra: "São Sebastião",
            location: "DF-473 — gargalo diário",
            format: "Reels / Time-lapse",
            duration: "60s",
            title: "São Sebastião Preso na DF-473",
            hook: "A cidade cresceu. A via não acompanhou.",
            concept: "Anderson no engarrafamento daily. Expansão urbana Bloco 3 PDOT sem infraestrutura.",
            scenes: [
                "Relógio no painel — atraso crescente.",
                "Obras paradas na margem da via.",
                "Rua alagada após chuva ao lado do congestionamento."
            ],
            dataAnchor: "31,6% dos domicílios relatam ruas que alagam (PDAD-A 2024). São Sebastião integra Bloco 3 — Expansão Urbana (PDOT).",
            cta: "Roteiro: 'São Sebastião: Preso na DF-473'.",
            priority: "media",
            relatedScript: "sao-sebastiao",
            search: "são sebastião df-473 trânsito engarrafamento"
        },
        {
            id: "sobradinho-br020",
            category: "mobilidade",
            origin: "panel",
            ra: "Sobradinho / Sobradinho II",
            location: "BR-020, EPIA, Terminal Sobradinho Centro",
            format: "Reels / POV motorista",
            duration: "70s",
            title: "Sobradinho: 70 Mil Moradores, Uma BR-020 Saturada",
            hook: "58,7% vão trabalhar de carro — porque ônibus não dá conta.",
            concept: "Edson cruza o eixo norte todo dia. Contraste: hospital regional existe, mas o tempo de deslocamento rouba a vida.",
            scenes: [
                "Fila na BR-020 ao amanhecer.",
                "Infográfico PDAD: 23,8% alagamento · 27,2% entulho.",
                "Mapa: Sobradinho, Fercal, Planaltina, São Sebastião no mesmo eixo."
            ],
            dataAnchor: "Sobradinho: 70.608 hab., 58,7% automóvel casa-trabalho, 23,8% ruas alagadas (PDAD-A 2024 / RA Sobradinho).",
            cta: "Roteiro: 'Sobradinho: O Eixo Norte no Engarrafamento'.",
            priority: "alta",
            relatedScript: "sobradinho",
            search: "sobradinho br-020 transporte eixo norte engarrafamento"
        },
        {
            id: "santa-maria-creche",
            category: "acao-social",
            origin: "panel",
            ra: "Santa Maria (Porto Rico)",
            location: "Conjunto Porto Rico",
            format: "Reels / Depoimento materno",
            duration: "75s",
            title: "Santa Maria: Metade da Diária Vira Babá Particular",
            hook: "Sem creche pública, Francisca paga a vizinha para poder trabalhar.",
            concept: "Diarista no Plano Piloto vs. fila zero de CEPI. Habitação sem equipamento = pobreza que se reproduz.",
            scenes: [
                "Mãe entrega filho à vizinha antes do ônibus.",
                "Lama na rua do Porto Rico.",
                "Lista de espera de creche (número simbólico)."
            ],
            dataAnchor: "Déficit habitacional >100 mil (Seduh). Santa Maria integra eixo de moradia popular empurrada para bordas do mapa.",
            cta: "Roteiro: 'Santa Maria: A Sacrificada Luta de Fátima'.",
            priority: "alta",
            relatedScript: "santa-maria",
            search: "santa maria porto rico creche diarista mãe"
        },
        {
            id: "estrutural-agua",
            category: "periferia",
            origin: "panel",
            ra: "Estrutural / SCIA (Santa Luzia)",
            location: "Ocupação Santa Luzia",
            format: "Reels / Documental",
            duration: "90s",
            title: "Estrutural: O Lixão Fechou, a Água Não Chegou",
            hook: "Dona Antônia carrega balde onde o lixo operou por 60 anos.",
            concept: "Legado ambiental + exclusão sanitária extrema. SCIA: menor renda do DF.",
            scenes: [
                "Balde pesado sob sol — sem torneira.",
                "Montanha de lixo remediada ao fundo.",
                "Infográfico: R$ 815,85 per capita SCIA."
            ],
            dataAnchor: "SCIA: R$ 815,85 per capita — menor do DF (PDAD-A 2024). Lixão fechado em 2018 após ~60 anos.",
            cta: "Roteiro: 'Estrutural: Na Sombra da Montanha de Lixo'.",
            priority: "alta",
            relatedScript: "estrutural",
            search: "estrutural scia santa luzia água lixão saneamento"
        },
        {
            id: "feminicidio-planaltina",
            category: "seguranca",
            origin: "panel",
            ra: "Planaltina",
            location: "Transversal — dados SSP-DF",
            format: "Reels / Denúncia social",
            duration: "60s",
            title: "Planaltina: 3 Feminicídios em Um Ano — Violência Tem Endereço",
            hook: "28 feminicídios no DF em 2025. Planaltina lidera a lista de RAs.",
            concept: "Tom de indignação com dados oficiais. Cartazes silenciosos, telefones 190/197.",
            scenes: [
                "Número '3' sobre mapa de Planaltina.",
                "Mulheres em caminhada de memória.",
                "Tela final: 190 · 197 · Ligue."
            ],
            dataAnchor: "28 feminicídios no DF em 2025 (+27%). Planaltina: 3 vítimas. 71% dos casos em 9 RAs (SSP-DF 2º Anuário).",
            cta: "Roteiro: 'DF: Vinte e Oito Vidas — Feminicídio em 2025'.",
            priority: "alta",
            relatedScript: "feminicidios-df",
            search: "feminicídio planaltina violência mulher segurança"
        },
        {
            id: "entulho-vizinho",
            category: "infraestrutura",
            origin: "panel",
            ra: "Transversal",
            location: "Terrenos baldios e áreas de expansão",
            format: "Reels / Vizinhança",
            duration: "45s",
            title: "4 em Cada 10 Lares Convivem com Entulho na Esquina",
            hook: "Não é 'lá longe'. É na quadra ao lado.",
            concept: "Morador filma entulho irregular, mosquito, criança brincando perto. Dado PDAD como gancho jornalístico.",
            scenes: [
                "Monte de entulho com placa de condomínio ao fundo.",
                "Infográfico: 39,3% dos domicílios.",
                "Vizinho: 'Reclamei três vezes.'"
            ],
            dataAnchor: "39,3% dos domicílios do DF convivem com entulho irregular nas proximidades (PDAD-A 2024).",
            cta: "Use o dado na locução — fonte oficial IPEDF.",
            priority: "media",
            search: "entulho irregular lixo terreno baldio pdad"
        },
        {
            id: "fercal-isolamento",
            category: "mobilidade",
            origin: "panel",
            ra: "Fercal",
            location: "Extremo norte — paradas e estradas de terra",
            format: "Reels / Documental",
            duration: "70s",
            title: "Fercal: 40 km de Distância, Zero Presença do Estado",
            hook: "Renda de R$ 959 e ônibus que quase não passa.",
            concept: "Dona Maria esperando transporte no Cerrado. Isolamento como forma de exclusão.",
            scenes: [
                "Estrada de terra infinita.",
                "Relógio marcando horas de espera.",
                "Mapa: Fercal no topo, empregos no centro."
            ],
            dataAnchor: "Fercal: R$ 959,90 per capita (PDAD-A 2024). Entre RAs de maior IVS-DF e pior mobilidade (IBEU).",
            cta: "Roteiro: 'Fercal: A RA Invisível no Mapa'.",
            priority: "media",
            relatedScript: "fercal",
            search: "fercal transporte isolamento extremo norte"
        },
        {
            id: "itapoa-praca",
            category: "infraestrutura",
            origin: "panel",
            ra: "Itapoã",
            location: "Del Lago e expansões",
            format: "Reels / Juventude",
            duration: "60s",
            title: "Itapoã: Cidade Sem Praça, Menino Sem Lugar",
            hook: "Thiago corta cabelo na garagem porque não há praça para os meninos ficarem.",
            concept: "Empreendedor local vs. ausência total de equipamento de lazer público.",
            scenes: [
                "Barbearia de garagem cheia de clientes jovens.",
                "Terreno vazio onde 'iam fazer praça'.",
                "Queda de energia durante corte."
            ],
            dataAnchor: "Itapoã: RA ARIS, IVS elevado (2018–2021). Consolidação urbana sem cultura e esporte.",
            cta: "Roteiro: 'Itapoã: A Cidade Sem Praça'.",
            priority: "media",
            relatedScript: "itapoan",
            search: "itapoã praça lazer juventude quadra cultura"
        },
        {
            id: "desigualdade-19x",
            category: "periferia",
            origin: "panel",
            ra: "Lago Sul × SCIA",
            location: "Comparativo territorial",
            format: "Reels / Split screen",
            duration: "60s",
            title: "19 Vezes a Mesma Capital",
            hook: "R$ 15.780 vs. R$ 815 — mesma cidade, realidades opostas.",
            concept: "Vídeo de impacto com gráfico animado e cenas contrastantes. Ideal para campanha macro.",
            scenes: [
                "Split: mansão Lago Sul vs. ocupação SCIA.",
                "Multiplicador 19× em animação.",
                "Locução: 'Política territorial não é favor — é justiça.'"
            ],
            dataAnchor: "Lago Sul R$ 15.780,19 · SCIA R$ 815,85 · Média DF R$ 3.168,94 (PDAD-A 2024).",
            cta: "Roteiro: 'DF: Dezenove Vezes a Mesma Cidade'.",
            priority: "alta",
            relatedScript: "desigualdade-df",
            search: "desigualdade renda lago sul scia estrutural pdad"
        },
        {
            id: "brazlandia-madrugada",
            category: "mobilidade",
            origin: "panel",
            ra: "Brazlândia",
            location: "Extremo oeste — linhas de ônibus",
            format: "Reels / 4h da manhã",
            duration: "75s",
            title: "Brazlândia: Acordar às 4h para Dar Aula no Outro Lado do DF",
            hook: "Professora Luciana cruza a capital antes do sol nascer.",
            concept: "Mobilidade zero no IBEU. Moradia barata, vida cara em tempo perdido.",
            scenes: [
                "Despertador 4h00.",
                "Ônibus quase vazio na BR.",
                "Sala de aula vs. exaustão no retorno."
            ],
            dataAnchor: "Brazlândia: pior índice de mobilidade entre RAs (IBEU 0,00). 34,4% trabalham no Plano Piloto.",
            cta: "Roteiro: 'Brazlândia: O Extremo Oeste Esquecido'.",
            priority: "media",
            relatedScript: "brazlandia",
            search: "brazlandia ônibus professora mobilidade madrugada"
        },
        {
            id: "samambaia-gigante",
            category: "periferia",
            origin: "panel",
            ra: "Samambaia",
            location: "Conjuntos e terminal",
            format: "Reels / Rotina",
            duration: "65s",
            title: "Samambaia: 224 Mil Moradores, Fila de Creche Infinita",
            hook: "A segunda RA mais populosa — e os equipamentos não acompanharam.",
            concept: "Cláudio entre trânsito e fila de creche. Escala populacional como argumento político.",
            scenes: [
                "Infográfico: 224.129 hab.",
                "Terminal lotado 6h.",
                "Criança na fila simbólica de CEPI."
            ],
            dataAnchor: "Samambaia: 224.129 habitantes — 2ª RA do DF (PDAD-A 2024).",
            cta: "Roteiro: 'Samambaia: A Segunda Gigante'.",
            priority: "media",
            relatedScript: "samambaia",
            search: "samambaia população creche terminal segunda maior"
        }
    ]
};

function initCampanhaIdeiasPanel() {
    renderCampanhaIdeias();
    renderCampSources();
    setupCampanhaFilters();
    setupCampanhaCopy();
    updateCampanhaStats();
}

function renderCampSources() {
    const list = document.getElementById("camp-sources-list");
    if (!list || !CampanhaIdeiasData.fontesVerificadas) return;
    list.innerHTML = CampanhaIdeiasData.fontesVerificadas.map(f => `
        <li><strong>${f.tema}:</strong> <a href="${f.url}" target="_blank" rel="noopener noreferrer">${f.fonte}</a></li>
    `).join("");
}

function renderCampanhaIdeias() {
    const grid = document.getElementById("camp-grid");
    if (!grid) return;

    const themeOrder = Object.keys(CampanhaIdeiasData.communityThemes);
    const sortedIdeas = [...CampanhaIdeiasData.ideas].sort((a, b) => {
        if (a.origin === "community" && b.origin !== "community") return -1;
        if (a.origin !== "community" && b.origin === "community") return 1;
        if (a.communityTheme && b.communityTheme) {
            return themeOrder.indexOf(a.communityTheme) - themeOrder.indexOf(b.communityTheme);
        }
        return 0;
    });

    grid.innerHTML = sortedIdeas.map(idea => {
        const cat = CampanhaIdeiasData.categories[idea.category] || { label: idea.category, icon: "film", accent: "cyan" };
        const originBadge = idea.origin === "community"
            ? `<span class="camp-badge community"><i data-lucide="heart"></i> Sua pauta</span>`
            : `<span class="camp-badge data"><i data-lucide="bar-chart-3"></i> Painel</span>`;
        const themeBadge = idea.communityTheme && CampanhaIdeiasData.communityThemes[idea.communityTheme]
            ? `<span class="camp-theme-tag">${CampanhaIdeiasData.communityThemes[idea.communityTheme]}</span>`
            : "";
        const priorityClass = idea.priority === "alta" ? "high" : "medium";
        const ig = getInstagramForIdea(idea);
        const scriptLink = idea.relatedScript
            ? `<button class="camp-script-link" data-script="${idea.relatedScript}" type="button"><i data-lucide="clapperboard"></i> Ver roteiro pronto</button>`
            : "";

        return `
            <article class="camp-card glass camp-item" data-camp-category="${idea.category}" data-camp-origin="${idea.origin || "panel"}" data-camp-theme="${idea.communityTheme || ""}" data-search="${idea.search} ${idea.title} ${idea.ra} ${idea.location}">
                <div class="camp-card-head">
                    <div class="camp-icon ${cat.accent}"><i data-lucide="${cat.icon}"></i></div>
                    <div class="camp-card-titles">
                        <span class="camp-cat-tag">${cat.label}</span>
                        <h3>${idea.title}</h3>
                        ${themeBadge}
                    </div>
                    <span class="camp-priority ${priorityClass}">${idea.priority === "alta" ? "Prioridade alta" : "Prioridade média"}</span>
                </div>
                <div class="camp-card-meta">
                    ${originBadge}
                    <span class="camp-meta-item"><i data-lucide="map-pin"></i> ${idea.ra}</span>
                    <span class="camp-meta-item"><i data-lucide="instagram"></i> ${ig.format}</span>
                    <span class="camp-meta-item"><i data-lucide="clock"></i> ${ig.duration}</span>
                </div>
                <div class="camp-ig-preview">
                    <span class="camp-ig-label">Texto na tela (3s)</span>
                    <p class="camp-ig-cover">"${ig.coverText}"</p>
                </div>
                <p class="camp-location"><i data-lucide="navigation"></i> ${idea.location}</p>
                <div class="camp-hook">"${idea.hook}"</div>
                <p class="camp-concept">${idea.concept}</p>
                <div class="camp-scenes">
                    <h4><i data-lucide="video"></i> Cenas sugeridas</h4>
                    <ul>${idea.scenes.map(s => `<li>${s}</li>`).join("")}</ul>
                </div>
                <div class="camp-data-box">
                    <h4><i data-lucide="database"></i> Âncora em dados (verificados)</h4>
                    <p>${idea.dataAnchor}</p>
                    ${idea.fontes ? `<p class="camp-fontes-tags">${idea.fontes.map(f => `<span class="camp-fonte-tag">${f}</span>`).join("")}</p>` : ""}
                </div>
                ${idea.relatedScript ? `<p class="camp-roteiro-link"><i data-lucide="clapperboard"></i> Roteiro completo pronto na aba Roteiros</p>` : ""}
                <p class="camp-cta"><i data-lucide="megaphone"></i> ${idea.cta}</p>
                <div class="camp-card-actions">
                    ${scriptLink}
                    <button class="btn btn-instagram btn-sm camp-copy-ig" type="button" data-idea-id="${idea.id}">
                        <i data-lucide="instagram"></i> Legenda IG
                    </button>
                    <button class="btn btn-secondary btn-sm camp-copy-one" type="button" data-idea-id="${idea.id}">
                        <i data-lucide="copy"></i> Copiar ideia
                    </button>
                </div>
            </article>
        `;
    }).join("");

    grid.querySelectorAll(".camp-copy-one").forEach(btn => {
        btn.addEventListener("click", () => {
            const id = btn.getAttribute("data-idea-id");
            const idea = CampanhaIdeiasData.ideas.find(i => i.id === id);
            if (idea) copyCampanhaIdea(idea);
        });
    });

    grid.querySelectorAll(".camp-copy-ig").forEach(btn => {
        btn.addEventListener("click", () => {
            const id = btn.getAttribute("data-idea-id");
            const idea = CampanhaIdeiasData.ideas.find(i => i.id === id);
            if (idea) copyCampanhaInstagram(idea);
        });
    });

    grid.querySelectorAll(".camp-script-link").forEach(btn => {
        btn.addEventListener("click", () => {
            const scriptKey = btn.getAttribute("data-script");
            navigateToScript(scriptKey);
        });
    });

    lucide.createIcons();
}

function navigateToScript(scriptKey) {
    const navButtons = document.querySelectorAll(".nav-btn");
    const tabContents = document.querySelectorAll(".tab-content");
    navButtons.forEach(b => b.classList.remove("active"));
    tabContents.forEach(t => t.classList.remove("active"));

    const roteirosBtn = document.querySelector('.nav-btn[data-tab="roteiros"]');
    if (roteirosBtn) roteirosBtn.classList.add("active");
    document.getElementById("tab-roteiros")?.classList.add("active");
    document.getElementById("page-title").textContent = "Roteiros para Storytelling & Vídeos";

    const selector = document.getElementById("script-selector");
    if (selector && ScriptsData[scriptKey]) {
        selector.value = scriptKey;
        updateScriptTab(scriptKey);
    }

    if (window.innerWidth <= 1024) {
        document.getElementById("sidebar")?.classList.remove("open");
        document.getElementById("sidebar-overlay")?.classList.remove("visible");
        document.body.classList.remove("menu-open");
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
    showToast("Roteiro vinculado aberto na aba Roteiros.");
}

function copyCampanhaIdea(idea) {
    let text = `IDEIA DE VÍDEO — ${idea.title}\n`;
    text += `${"=".repeat(50)}\n\n`;
    if (idea.communityTheme && CampanhaIdeiasData.communityThemes[idea.communityTheme]) {
        text += `Tema da pauta: ${CampanhaIdeiasData.communityThemes[idea.communityTheme]}\n`;
    }
    text += `Categoria: ${CampanhaIdeiasData.categories[idea.category]?.label || idea.category}\n`;
    text += `RA / Território: ${idea.ra}\n`;
    text += `Local: ${idea.location}\n`;
    text += `Formato: Instagram Reels · 9:16 · ${idea.duration}\n\n`;
    text += `TEXTO NA TELA (3s):\n"${getInstagramForIdea(idea).coverText}"\n\n`;
    text += `GANCHO:\n"${idea.hook}"\n\n`;
    text += `CONCEITO:\n${idea.concept}\n\n`;
    text += `CENAS SUGERIDAS:\n`;
    idea.scenes.forEach((s, i) => { text += `${i + 1}. ${s}\n`; });
    text += `\nÂNCORA EM DADOS:\n${idea.dataAnchor}\n\n`;
    text += `CTA: ${idea.cta}\n`;
    if (idea.relatedScript) text += `\nRoteiro pronto na plataforma: ${idea.relatedScript}\n`;

    navigator.clipboard.writeText(text).then(() => {
        showToast("Ideia copiada para a área de transferência!");
    });
}

function copyCampanhaInstagram(idea) {
    const ig = getInstagramForIdea(idea);
    let text = `LEGENDA INSTAGRAM — ${idea.title}\n\n`;
    text += `Texto na capa (3s):\n${ig.coverText}\n\n`;
    text += `--- LEGENDA ---\n${ig.captionFull}\n\n`;
    text += `Dicas Reels:\n`;
    text += `• ${InstagramGuide.hookRule}\n`;
    text += `• ${InstagramGuide.subtitles}\n`;
    text += `• ${InstagramGuide.safeZone}\n`;
    if (idea.relatedScript) text += `\nRoteiro completo: aba Roteiros → ${idea.relatedScript}\n`;

    navigator.clipboard.writeText(text).then(() => {
        showToast("Legenda Instagram copiada!");
    });
}

function updateCampanhaStats() {
    const ideas = CampanhaIdeiasData.ideas;
    const uniqueRAs = new Set(ideas.map(i => i.ra)).size;
    const community = ideas.filter(i => i.origin === "community").length;

    const elTotal = document.getElementById("camp-stat-total");
    const elCommunity = document.getElementById("camp-stat-community");
    const elRas = document.getElementById("camp-stat-ras");
    if (elTotal) elTotal.textContent = ideas.length;
    if (elCommunity) elCommunity.textContent = community;
    if (elRas) elRas.textContent = uniqueRAs;
}

function setupCampanhaFilters() {
    const searchInput = document.getElementById("campanha-search");
    const pills = document.querySelectorAll("#tab-campanha .filter-pill");
    if (!searchInput) return;

    const apply = () => {
        const activePill = document.querySelector("#tab-campanha .filter-pill.active");
        const category = activePill ? activePill.getAttribute("data-camp-filter") : "todos";
        applyCampanhaFilters(category, searchInput.value.toLowerCase());
    };

    pills.forEach(pill => {
        pill.addEventListener("click", () => {
            pills.forEach(p => p.classList.remove("active"));
            pill.classList.add("active");
            apply();
        });
    });
    searchInput.addEventListener("input", apply);
}

function applyCampanhaFilters(category, query) {
    const items = document.querySelectorAll("#tab-campanha .camp-item");
    const noResults = document.getElementById("camp-no-results");
    let visibleCount = 0;

    items.forEach(item => {
        const itemCat = item.getAttribute("data-camp-category");
        const itemOrigin = item.getAttribute("data-camp-origin");
        const itemTheme = item.getAttribute("data-camp-theme");
        const searchText = (item.getAttribute("data-search") || "") + " " + item.textContent.toLowerCase();
        const matchesQuery = !query || searchText.includes(query);

        let matchesCat = true;
        if (category === "comunidade") {
            matchesCat = itemOrigin === "community";
        } else if (category.startsWith("tema-")) {
            const themeKey = category.replace("tema-", "");
            matchesCat = itemTheme === themeKey;
        } else if (category !== "todos") {
            matchesCat = category === itemCat;
        }

        const show = matchesQuery && matchesCat;
        item.style.display = show ? "" : "none";
        if (show) visibleCount++;
    });

    if (noResults) noResults.style.display = visibleCount === 0 ? "flex" : "none";
}

function setupCampanhaCopy() {
    const btn = document.getElementById("btn-copy-campanha");
    if (!btn) return;
    btn.addEventListener("click", () => {
        let text = "IDEIAS DE VÍDEOS PARA CAMPANHA — Voz das RAs / DF\n";
        text += "====================================================\n\n";

        CampanhaIdeiasData.ideas.forEach(idea => {
            text += `\n--- ${idea.title} ---\n`;
            text += `[${CampanhaIdeiasData.categories[idea.category]?.label}] ${idea.ra} · ${idea.format}\n`;
            text += `Gancho: "${idea.hook}"\n`;
            text += `Conceito: ${idea.concept}\n`;
            text += `Dados: ${idea.dataAnchor}\n`;
            text += `CTA: ${idea.cta}\n`;
        });

        navigator.clipboard.writeText(text).then(() => {
            showToast("Todas as ideias de campanha copiadas!");
        });
    });
}

// 13. Alcance no Instagram — ações, macetes e prevenção de restrições
const InstagramAlcanceData = {
    categories: {
        pre: { label: "Antes de postar", icon: "clipboard-check", accent: "cyan" },
        durante: { label: "Na publicação", icon: "upload", accent: "emerald" },
        pos: { label: "Depois de postar", icon: "message-circle", accent: "violet" },
        restricao: { label: "Evitar restrição", icon: "shield-alert", accent: "rose" },
        macete: { label: "Macete de alcance", icon: "zap", accent: "amber" },
        campanha: { label: "Ação da campanha", icon: "megaphone", accent: "yellow" },
        burlar: { label: "Zona burlar", icon: "eye-off", accent: "rose" }
    },
    burlarDisclaimer: "Táticas agressivas ou em zona cinza. Podem funcionar no curto prazo, mas o Instagram evolui detecção constantemente. Risco real de shadowban, remoção ou banimento. Use por sua conta e risco — preferimos as estratégias legítimas acima.",
    timeline: [
        { time: "D-1", title: "Revisar roteiro", desc: "Gancho nos 3s, legendas embutidas, dados com fonte, rostos borrados se necessário." },
        { time: "D-0 · 30min", title: "Editar nativo 9:16", desc: "Exportar sem marca d'água de TikTok/CapCut visível. Texto grande na abertura." },
        { time: "D-0 · horário", title: "Publicar Reels", desc: "Ter–Qui 18h–21h ou Sáb–Dom 10h–12h. Legenda + hashtags + capa forte." },
        { time: "+15 min", title: "Story + enquete", desc: "Compartilhe nos Stories com sticker de enquete ou caixa de pergunta." },
        { time: "+60 min", title: "Primeira hora sagrada", desc: "Responda todo comentário. Fixe pergunta no topo. Compartilhe no WhatsApp (grupos de bairro)." },
        { time: "+24 h", title: "Reaproveitar", desc: "Corte trecho de 15s para Story. Salve nos Destaques por tema (#UberDF, #Parque etc.)." },
        { time: "+7 dias", title: "Série Ep. 2", desc: "Referencie o vídeo anterior. Consistência 3–5 Reels/semana supera post único viral." }
    ],
    strategies: [
        {
            id: "ig-pre-gancho",
            category: "pre",
            priority: "alta",
            title: "Gancho nos 3 Primeiros Segundos",
            summary: "O Instagram mede retenção imediata. Se o viewer sai nos 3s, o alcance cai.",
            steps: [
                "Abra com texto na tela (pergunta ou dado chocante) ANTES da fala começar.",
                "Evite logo, vinheta ou 'oi gente' — vá direto ao problema.",
                "Use o campo 'Texto na capa' dos roteiros desta plataforma."
            ],
            macetes: ["Teste duas capas: dado numérico vs. pergunta emocional.", "Primeiro frame = thumbnail do Reels na grid do perfil."],
            evitar: ["Abrir com tela preta ou ajuste de câmera.", "Música alta antes de contextualizar."],
            search: "gancho retenção 3 segundos hook reels"
        },
        {
            id: "ig-pre-legenda",
            category: "pre",
            priority: "alta",
            title: "Legendas Embutidas no Vídeo",
            summary: "Cerca de 80% assistem Reels sem som. Sem legenda, perde-se retenção e alcance.",
            steps: [
                "Queime legendas no vídeo (CapCut, InShot, Edits) — não dependa só da legenda automática do IG.",
                "Fonte grande, contraste alto, fundo semi-transparente.",
                "Mantenha texto na zona central (evite topo e base — UI do app)."
            ],
            macetes: ["Destaque números e nomes de bairro em cor diferente.", "Legendas curtas: máx. 2 linhas por bloco."],
            evitar: ["Legenda pequena ilegível no celular.", "Texto colado na borda inferior (fica atrás dos botões)."],
            search: "legenda acessibilidade sem som subtitles"
        },
        {
            id: "ig-pre-nativo",
            category: "pre",
            priority: "alta",
            title: "Edite e Exporte para 9:16 Nativo",
            summary: "Reels com letterbox preto, marca d'água de outra rede ou baixa resolução perdem distribuição.",
            steps: [
                "Resolução 1080×1920 px, 30 fps mínimo.",
                "Remova watermark do TikTok ou templates que exibem logo de app concorrente.",
                "Prefira editar no CapCut/Edits e publicar direto — ou export limpo e suba pelo app."
            ],
            macetes: ["Grave vertical desde o início — recortar horizontal perde qualidade.", "Use câmera traseira para cenas de rua (melhor nitidez)."],
            evitar: ["Repostar vídeo baixado de outra rede com UI visível.", "Formato quadrado cortado com barras pretas."],
            search: "9:16 vertical nativo watermark tiktok"
        },
        {
            id: "ig-durante-legenda-post",
            category: "durante",
            priority: "alta",
            title: "Legenda do Post: Estrutura que Retém",
            summary: "A legenda completa ajuda quem lê, reforça CTA e sinaliza tema ao algoritmo.",
            steps: [
                "Linha 1: gancho (aparece antes do 'mais' — precisa prender).",
                "Corpo: 3–5 linhas com contexto + dado verificado.",
                "Fechamento: pergunta aberta + CTA ('Comenta o bairro', 'Marca quem mora no LN').",
                "Use o botão 'Copiar Legenda Instagram' nos roteiros desta plataforma."
            ],
            macetes: ["Quebre linhas — bloco de texto denso ninguém lê.", "Emojis com moderação (1–3) para marcar seções."],
            evitar: ["Só hashtags sem texto.", "Link na primeira linha (pode reduzir clique no 'mais')."],
            search: "legenda post caption estrutura cta"
        },
        {
            id: "ig-durante-hashtags",
            category: "durante",
            priority: "alta",
            title: "Hashtags em Camadas (Mix Estratégico)",
            summary: "Hashtags ajudam categorizar — spam de tags genéricas pode hurt.",
            steps: [
                "3 tags amplas: #Brasília #DistritoFederal #ReelsBR",
                "5 tags de nicho: tema do vídeo (#PontosDeUberDF, #ParqueDaCidade...)",
                "5–7 tags locais/médias: #LagoNorte #Ceilândia #SUS #MobilidadeDF",
                "Total: 15–20 hashtags (não 30 genéricas repetidas)."
            ],
            macetes: ["Salve sets de hashtags no bloco de notas por tema da campanha.", "Troque 30% das tags a cada post (evita padrão robótico)."],
            evitar: ["#like4like #follow4follow #instagood sozinho.", "Hashtags banidas ou com conteúdo adulto/spam."],
            search: "hashtags camadas nicho brasilia shadowban"
        },
        {
            id: "ig-durante-capa",
            category: "durante",
            priority: "media",
            title: "Capa do Reels e Texto Alternativo",
            summary: "A capa aparece no grid do perfil. Texto alt melhora acessibilidade e indexação interna.",
            steps: [
                "Escolha frame com rosto, dado numérico ou contraste forte.",
                "Adicione título curto na capa (3–5 palavras).",
                "Preencha 'Texto alternativo' nas configurações de acessibilidade descrevendo a cena."
            ],
            macetes: ["Capas consistentes por série (Ep. 1 Uber, Ep. 2 Parque...) criam identidade.", "Rosto humano na capa aumenta clique no perfil."],
            evitar: ["Capa genérica sem contexto.", "Ignorar texto alternativo — perde acessibilidade."],
            search: "capa reels thumbnail alt text grid perfil"
        },
        {
            id: "ig-pos-primeira-hora",
            category: "pos",
            priority: "alta",
            title: "A Primeira Hora Sagrada",
            summary: "Engajamento inicial sinaliza qualidade ao algoritmo. Primeiros 60 min definem muito do alcance.",
            steps: [
                "Fique online 30–60 min após publicar.",
                "Responda TODO comentário com pergunta de volta (gera thread).",
                "Fixe o comentário mais provocativo ou com CTA no topo.",
                "Compartilhe nos Stories com link sticker 'Ver Reels'."
            ],
            macetes: ["Avise 2–3 pessoas reais para comentar nos primeiros 10 min (engajamento genuíno de rede próxima).", "Resposta em áudio nos comentários chama atenção."],
            evitar: ["Publicar e sumir por horas.", "Deletar comentários críticos — responda com dados."],
            search: "primeira hora engajamento comentários fixar"
        },
        {
            id: "ig-pos-stories",
            category: "pos",
            priority: "alta",
            title: "Stories nos 15 Minutos Seguintes",
            summary: "Stories empurram seguidores para o Reels e somam sinais de interesse.",
            steps: [
                "Compartilhe o Reels nos Stories imediatamente.",
                "Adicione enquete: 'Isso acontece no seu bairro? Sim / Não'",
                "Ou caixa de perguntas: 'Qual o pior ponto de Uber do DF?'",
                "Reposte nos Stories se bater meta (ex.: 1.000 views) com 'obrigado, continuem compartilhando'."
            ],
            macetes: ["Enquete gera resposta com 1 toque — algoritmo conta interação.", "Use sticker de localização (bairro/RA) quando filmar on-site."],
            evitar: ["Só repost seco sem contexto.", "10 Stories seguidos spamando o mesmo link."],
            search: "stories enquete compartilhar reels alcance"
        },
        {
            id: "ig-pos-whatsapp",
            category: "pos",
            priority: "alta",
            title: "Distribuição no WhatsApp (Tráfego Qualificado)",
            summary: "Grupos de bairro, associações e coletivos geram views reais com alta retenção.",
            steps: [
                "Envie para grupos de moradores COM contexto (não só link).",
                "Peça: 'Assiste até o fim e comenta de qual RA você é'.",
                "Coletivos de corrida, UBS, segurança comunitária — público afim do tema."
            ],
            macetes: ["Horário: 19h–21h quando grupos estão ativos.", "Mensagem pessoal para líderes comunitários pedindo share."],
            evitar: ["Spam em grupos sem relação com o tema.", "Encaminhar em massa para desconhecidos."],
            search: "whatsapp grupos bairro compartilhar video"
        },
        {
            id: "ig-pos-serie",
            category: "pos",
            priority: "media",
            title: "Série Numerada e Destaques",
            summary: "Consistência supera viral isolado. Série cria hábito e retorno ao perfil.",
            steps: [
                "Organize 7 temas da campanha como Ep. 1 a 7.",
                "No final de cada Reels: 'Amanhã: banheiros nos parques — segue para não perder'.",
                "Salve cada Reels nos Destaques do perfil por tema.",
                "Meta: 3–5 Reels por semana no mesmo horário."
            ],
            macetes: ["Título 'Ep. 3/7' na capa cria curiosidade de completar.", "Quem assiste série completa vira seguidor engajado."],
            evitar: ["Mudar de tema radicalmente sem conexão.", "Semanas sem postar (algoritmo esfria distribuição)."],
            search: "série episódios destaques consistência reels"
        },
        {
            id: "ig-restricao-shadowban",
            category: "restricao",
            priority: "alta",
            title: "O Que Causa Queda de Alcance (Shadowban)",
            summary: "Não existe botão 'shadowban' — é penalização por violação de diretrizes ou sinais de spam.",
            steps: [
                "Evite postar e apagar repetidamente o mesmo conteúdo.",
                "Não use apps de automação (auto-like, auto-follow, bots).",
                "Não compre seguidores ou comentários.",
                "Verifique restrições em Configurações → Conta → Status da conta."
            ],
            macetes: ["Queda súbita? Revise últimos 3 posts por música copyright ou denúncia.", "Pause 48h e volte com conteúdo 100% original se suspeitar de penalidade."],
            evitar: ["Tentar 'enganar' moderação com caracteres especiais em palavras proibidas.", "Criar contas duplicadas para repostar o mesmo vídeo."],
            search: "shadowban restrição alcance penalidade instagram"
        },
        {
            id: "ig-restricao-musica",
            category: "restricao",
            priority: "alta",
            title: "Música e Copyright",
            summary: "Áudio sem licença pode silenciar o vídeo, limitar alcance ou derrubar o post.",
            steps: [
                "Prefira biblioteca de áudio do Instagram (aba Áudio ao editar).",
                "Voz original + ambiente = sempre seguro para conteúdo jornalístico.",
                "Se usar trending, verifique se não está 'limitado' em alguns países."
            ],
            macetes: ["Áudios trending locais (#Brasília, política) podem amplificar — teste nos Stories antes.", "Volume da música abaixo da voz (-12dB)."],
            evitar: ["Música comercial de topo colocada manualmente no editor externo.", "Trechos longos de TV/rádio com copyright."],
            search: "música copyright audio trending licença"
        },
        {
            id: "ig-restricao-etica",
            category: "restricao",
            priority: "alta",
            title: "Conteúdo Sensível da Campanha (Ética + Moderação)",
            summary: "Vídeos de saúde, situação de rua e segurança exigem cuidado para não serem limitados.",
            steps: [
                "Situação de rua: borre rostos ou peça consentimento. Evite exploração da imagem.",
                "UBS/postinho: não filme pacientes identificáveis.",
                "Segurança: sem gore, armas em destaque ou incitação.",
                "Critique políticas e serviços — evite ataques pessoais a individuos (viola diretrizes)."
            ],
            macetes: ["Tom de denúncia com DADO verificado = conteúdo jornalístico forte e defensável.", "Use 'moradores relatam' em vez de acusação sem fonte."],
            evitar: ["Mostrar crianças em situação de vulnerabilidade identificáveis.", "Conteúdo sensacionalista só para chocar."],
            search: "ética situação rua moderação conteúdo sensível"
        },
        {
            id: "ig-restricao-spam",
            category: "restricao",
            priority: "media",
            title: "Sinais de Spam que o Algoritmo Detecta",
            summary: "Padrões repetitivos parecem comportamento de bot — mesmo quando feito manualmente.",
            steps: [
                "Não comente a mesma frase em dezenas de perfis por dia.",
                "Varie hashtags entre posts (não copie/cole idêntico 30 vezes).",
                "Evite seguir/deixar de seguir em massa.",
                "Não envie DM em massa com link do Reels."
            ],
            macetes: ["Automação 'semi-manual' (colar 50 comentários) é detectável.", "Qualidade > quantidade de interações."],
            evitar: ["Pods de engajamento falso (grupos 'curte meu post').", "Comprar pacotes de 10k views."],
            search: "spam comentários automação detectável"
        },
        {
            id: "ig-macete-loop",
            category: "macete",
            priority: "alta",
            title: "Vídeo em Loop (Rewatch)",
            summary: "Reassistir conta como sinal positivo. Final que conecta ao início multiplica views.",
            steps: [
                "Último frame conecta visualmente ao primeiro (mesmo local, mesma pergunta).",
                "Frase final: 'Assiste de novo — você viu o detalhe no segundo 12?'",
                "Corte seco sem tela preta no final."
            ],
            macetes: ["Loops funcionam bem em vídeos de 15–30s com um único dado.", "Before/after no mesmo ângulo prende rewatch."],
            evitar: ["CTA longo de 10s no final (viewer sai).", "Fade to black que quebra o loop."],
            search: "loop rewatch repetir vídeo retenção"
        },
        {
            id: "ig-macete-salvar",
            category: "macete",
            priority: "alta",
            title: "Conteúdo 'Salvável' (Saves)",
            summary: "Salvar é um dos sinais mais fortes de valor para o algoritmo.",
            steps: [
                "Inclua dado verificável na tela (número, lei, endereço).",
                "Frase: 'Salva para mandar no grupo do bairro'.",
                "Listas: '3 pontos de Uber proibidos na W3' — formato utilitário."
            ],
            macetes: ["Infográfico simples no meio do Reels = alto save.", "Mapas e listas de bairro geram compartilhamento."],
            evitar: ["Só opinião sem dado — gera like, não save.", "Pedir save a cada 5 segundos (irritante)."],
            search: "salvar save compartilhar valor algoritmo"
        },
        {
            id: "ig-macete-audio-trend",
            category: "macete",
            priority: "media",
            title: "Áudio Trending Adaptado ao Tema",
            summary: "Áudios em alta entram no pool de descoberta da aba Reels.",
            steps: [
                "Antes de gravar, navegue Reels do nicho #Brasília e veja áudios repetidos.",
                "Adapte: use trending instrumental + sua voz por cima.",
                "Publique nos primeiros 3–5 dias do áudio em alta (antes de saturar)."
            ],
            macetes: ["Trending com tom sério para denúncia; trending animado para mobilidade/Uber.", "Salve áudios em 'Favoritos' ao encontrar."],
            evitar: ["Forçar meme engraçado em tema de saúde/postinho (tom inadequado).", "Áudio saturado com milhões de posts genéricos."],
            search: "audio trending reels descoberta viral"
        },
        {
            id: "ig-macete-collab",
            category: "macete",
            priority: "media",
            title: "Collab com Páginas Locais",
            summary: "Coautoria divide audiência e legitima o conteúdo.",
            steps: [
                "Convide: associação de moradores, grupo de corrida, coletivo social, motorista de app.",
                "Use 'Collab' ao publicar — aparece nos dois perfis.",
                "Ideal para Lago Norte (associação), Parque (grupo corrida), postinho ( conselho saúde)."
            ],
            macetes: ["Micro-influencer local (2k–20k) > celebridade distante para engajamento DF.", "Collab grava engajamento de ambas as bases."],
            evitar: ["Collab com perfil inativo ou comprado.", "Collab sem alinhamento de valores (parece oportunismo)."],
            search: "collab coautoria parceria página local"
        },
        {
            id: "ig-macete-horario",
            category: "macete",
            priority: "media",
            title: "Horários de Ouro para o DF",
            summary: "Publicar quando o público local está online multiplica a primeira hora.",
            steps: [
                "Ter–Qui: 18h–21h (pós-trabalho, commute, scroll noturno).",
                "Sáb–Dom: 10h–12h (lazer, parque, família).",
                "Evite 3h–6h da manhã (bot ou público mínimo).",
                "Use Insights → Público para refinar com SEUS seguidores."
            ],
            macetes: ["Teste 2 horários por 2 semanas e compare alcance na aba Profissional.", "Stories às 8h + Reels às 19h = combo de aquecimento."],
            evitar: ["Postar aleatoriamente cada dia.", "Ignorar Insights se tiver conta profissional."],
            search: "horário publicar brasília insights melhor hora"
        },
        {
            id: "ig-camp-uber",
            category: "campanha",
            priority: "alta",
            title: "Após Publicar: Uber / Pontos no DF",
            summary: "Ações específicas para amplificar o tema mobilidade.",
            steps: [
                "Enquete nos Stories: 'Seu bairro precisa de ponto de espera estilo aeroporto? Sim/Não'",
                "Fixar comentário: 'Onde deveria ter o 1º Ponto de Espera Uber no DF?'",
                "Repostar sugestões de bairro nos Stories (W3, UBS, hospital, shopping).",
                "Ep. 2: mapa com pins dos comentários + comparativo Aeroporto vs. via pública."
            ],
            macetes: ["Vídeo split Aeroporto/rua performa muito — visual claro da proposta.", "Tague mobilidade urbana e associações de moradores dos eixos citados."],
            evitar: ["Expor placa de motorista ou passageiro.", "Incitar desrespeito à fiscalização."],
            search: "uber pontos df campanha mobilidade"
        },
        {
            id: "ig-camp-parque",
            category: "campanha",
            priority: "alta",
            title: "Após Publicar: Iluminação nos Parques",
            summary: "Ações para mobilizar corredores e moradores do entorno.",
            steps: [
                "Marque grupos de corrida/ciclismo do DF pedindo repost.",
                "Enquete: \"Qual parque mais escuro? Parque da Cidade / Olhos d'Água / Outro\"",
                "Peça vídeos de trechos escuros com #IluminaçãoNosParques (UGC).",
                "Compile melhores clips em Reels colaborativo semana seguinte."
            ],
            macetes: ["Conteúdo noturno real performa — leve lanterna para contraste visual.", "Tague CEB IPes e administração regional (cobrança pública)."],
            evitar: ["Filmagem arriscada em área sem segurança.", "Assustar espectador só por jump scare."],
            search: "parque iluminação corrida noturna campanha"
        },
        {
            id: "ig-camp-postinho",
            category: "campanha",
            priority: "alta",
            title: "Após Publicar: Postinho / UBS",
            summary: "Saúde gera alto engajamento emocional — canalize com ética.",
            steps: [
                "Pergunta fixada: 'Qual UBS do seu bairro? Conta a experiência.'",
                "Peça relatos ANÔNIMOS — não exponha funcionários.",
                "Compartilhe em grupos de bairro sem identificar pacientes.",
                "Ep. seguinte: comparativo de soluções (app Meu SUS vs. fila)."
            ],
            macetes: ["Dado PDAD (55% usaram saúde) na legenda aumenta credibilidade.", "Tom: cobrança de gestão, não de profissional da linha de frente."],
            evitar: ["Film inside UBS sem autorização.", "Mostrar senha, prontuário ou rosto de paciente."],
            search: "postinho ubs saúde fila campanha"
        },
        {
            id: "ig-camp-social",
            category: "campanha",
            priority: "alta",
            title: "Após Publicar: Ação Social / Situação de Rua",
            summary: "Tema sensível — alcance com responsabilidade.",
            steps: [
                "Destaque coletivos reais: marque ONGs e peça collab.",
                "CTA: 'Salva e compartilha com quem organiza ação no bairro'.",
                "Link na bio para doação/voluntariado (atualize linktree antes de postar).",
                "Responda com empatia — comentários hostis derrubam retenção."
            ],
            macetes: ["Dado Censo PopRua (3.521) na tela = conteúdo defensável e compartilhável.", "Hotel Social 200 vagas: contraste gera debate saudável."],
            evitar: ["Poverty porn — imagem exploratória.", "Questionar dignidade de pessoas em situação de rua."],
            search: "ação social situação rua acolhimento campanha"
        },
        {
            id: "ig-burlar-hashtag-comentario",
            category: "burlar",
            priority: "alta",
            riskLevel: "cinza",
            riskLabel: "Risco baixo–médio",
            title: "Hashtags Só no Primeiro Comentário",
            summary: "Muitos creators separam legenda (texto humano) das hashtags (1º comentário) para parecer menos 'robótico' e testar se o alcance muda.",
            steps: [
                "Publique o Reels com legenda limpa — só gancho, contexto e CTA.",
                "Em até 30 segundos, comente você mesmo o bloco de 15–20 hashtags.",
                "Fixe esse comentário ou outro com pergunta (não o de hashtags).",
                "Opcional: apague e reescreva hashtags se errar (evite editar 5+ vezes)."
            ],
            macetes: ["Legenda curta = mais gente lê antes do 'mais'.", "Hashtags locais (#LagoNorte, #Ceilândia) no comentário funcionam igual."],
            evitar: ["30 hashtags genéricas #like4like no comentário.", "Copiar o mesmo bloco idêntico em 50 posts seguidos."],
            search: "burlar hashtags primeiro comentário legenda alcance"
        },
        {
            id: "ig-burlar-conta-teste",
            category: "burlar",
            priority: "alta",
            riskLevel: "cinza",
            riskLabel: "Risco baixo",
            title: "Conta Satélite para Testar Gancho",
            summary: "Postar versão de teste em conta secundária antes da principal — A/B de abertura sem queimar a conta principal.",
            steps: [
                "Crie conta secundária no mesmo nicho (ex.: 'DF Mobilidade Test').",
                "Poste 2–3 variações do mesmo tema com ganchos diferentes.",
                "Compare retenção em Insights: qual teve mais alcance nos primeiros 100 views.",
                "Publique a versão vencedora na conta principal com edição polida."
            ],
            macetes: ["Teste só o primeiro 5–10s — não precisa gravar roteiro inteiro 3 vezes.", "Conta satélite também aquece se você interagir nela como usuário normal."],
            evitar: ["10 contas no mesmo celular postando o mesmo vídeo (detecção de rede).", "Comprar seguidores na conta teste — contamina padrão."],
            search: "burlar conta teste satélite ab hook ab teste"
        },
        {
            id: "ig-burlar-reciclagem",
            category: "burlar",
            priority: "alta",
            riskLevel: "cinza",
            riskLabel: "Risco médio",
            title: "Reciclar Reels Antigo (30+ Dias)",
            summary: "O algoritmo penaliza duplicata idêntica. Recorte, reordene ou mude ganho e o Instagram trata como conteúdo novo.",
            steps: [
                "Espere mínimo 21–30 dias desde a publicação original.",
                "Mude os primeiros 3 segundos (novo texto na tela ou nova pergunta).",
                "Troque trilha, ordem de 1–2 cenas ou faça corte 5% diferente (zoom/crop).",
                "Legenda e hashtags novas — nunca copie/cole idêntico."
            ],
            macetes: ["Ep. 'Atualização': 'Faz 1 mês que postei sobre X — e nada mudou'.", "Quem não viu na 1ª vez vê na 2ª; quem viu reconhece continuidade."],
            evitar: ["Repostar no dia seguinte o mesmo arquivo byte-a-byte.", "Apagar original e repostar no mesmo dia (perde prova social e parece spam)."],
            search: "burlar reciclar repostar duplicata reels antigo"
        },
        {
            id: "ig-burlar-close-friends",
            category: "burlar",
            priority: "media",
            riskLevel: "cinza",
            riskLabel: "Risco baixo",
            title: "Aquecimento com Close Friends",
            summary: "Antes do Reels público, teste reação em Stories só para Melhores Amigos — ajusta tom sem exposição total.",
            steps: [
                "24h antes: Story em Close Friends com trecho de 10s do vídeo.",
                "Pergunte: 'Isso prende ou tá fraco?'",
                "Ajuste gancho com feedback real.",
                "No dia D: Reels público + Story normal compartilhando."
            ],
            macetes: ["Close Friends de 20–50 pessoas engajadas > 500 seguidores fantasmas.", "Grava tela das reações para melhorar próximo roteiro."],
            evitar: ["Usar Close Friends para spam diário — as pessoas silenciam."],
            search: "burlar close friends aquecimento story teste"
        },
        {
            id: "ig-burlar-grupo-whatsapp",
            category: "burlar",
            priority: "alta",
            riskLevel: "alto",
            riskLabel: "Risco alto",
            title: "Grupo de Impulso (Engajamento Coordenado)",
            summary: "Grupo de 15–40 pessoas reais avisadas para comentar/compartilhar nos primeiros minutos. Funciona — mas padrão repetitivo pode ser flagado.",
            steps: [
                "Monte grupo 'Equipe Campanha DF' no WhatsApp com voluntários reais.",
                "Regra: cada um comenta algo DIFERENTE (não 'top' ou '👏' genérico).",
                "Peça comentário com experiência pessoal: 'Aconteceu comigo na W3...'",
                "Limite: 1 pedido de impulso por post, não 5 posts por dia no grupo."
            ],
            macetes: ["Comentário longo e específico pesa mais que emoji.", "Rotacionar quem comenta primeiro — não sempre as mesmas 5 pessoas."],
            evitar: ["Grupos de 'mutual engagement' com estranhos (pod falso).", "Script idêntico copy-paste em 20 comentários — detecção óbvia."],
            search: "burlar grupo impulso whatsapp engajamento coordenado pod"
        },
        {
            id: "ig-burlar-legenda-isca",
            category: "burlar",
            priority: "media",
            riskLevel: "cinza",
            riskLabel: "Risco baixo",
            title: "Legenda Isca + Detalhe no Comentário Fixado",
            summary: "Legenda ultra-curta gera cliques em 'ver comentários'. Comentário fixado com dado completo aumenta tempo na publicação.",
            steps: [
                "Legenda: 1–2 linhas provocativas. Ex.: '181 UBSs no DF. A do Cruzeiro virou case.'",
                "Comentário fixado: desenvolvimento + dado PDAD + pergunta.",
                "Responda threads embaixo do fixado para empilhar comentários.",
                "Story: 'Li os comentários — a história da Dona Helena tá fixada'."
            ],
            macetes: ["Funciona bem em postinho, Uber e situação de rua — tem história por trás.", "Quem lê comentários sinaliza interesse profundo ao algoritmo."],
            evitar: ["Clickbait mentiroso na legenda — gera denúncia e queda de retenção."],
            search: "burlar legenda isca comentário fixado engagement bait"
        },
        {
            id: "ig-burlar-horario-contra",
            category: "burlar",
            priority: "media",
            riskLevel: "cinza",
            riskLabel: "Risco zero",
            title: "Horário Contraintuitivo (Menos Competição)",
            summary: "Postar fora do pico 19h–21h compete com menos conteúdo — janela para dominar nicho local.",
            steps: [
                "Teste Ter–Qui às 6h–7h (antes do commute) ou 14h–16h (almoço).",
                "Compare alcance não-seguidores em Profissional → Conteúdo.",
                "Se seu público é servidor público/mães, 12h–13h pode superar 20h.",
                "Mantenha 2 semanas no mesmo horário antes de concluir."
            ],
            macetes: ["DF: posts às 6h pegam quem scrolla no busão.", "Fim de semana 7h–8h pega corredor do parque (tema iluminação!)."],
            evitar: ["Madrugada 2h–4h só para 'hackear' — público mínimo, sinal fraco."],
            search: "burlar horário competição alcance madrugada almoço"
        },
        {
            id: "ig-burlar-carrossel-ponte",
            category: "burlar",
            priority: "media",
            riskLevel: "cinza",
            riskLabel: "Risco baixo",
            title: "Carrossel-Ponte para o Reels",
            summary: "Publicar carrossel estático no feed no mesmo dia do Reels — dobra superfície de descoberta no perfil.",
            steps: [
                "Extraia 3–5 frames fortes do Reels (dado, rosto, mapa).",
                "Carrossel no feed: 'Desliza → depois assiste o vídeo completo no Reels'.",
                "Último slide: print da capa do Reels + seta.",
                "Stories ligando carrossel e Reels no mesmo dia."
            ],
            macetes: ["Quem salva carrossel often vai ao Reels.", "Carrossel rankeia no Explore de imagem — público diferente."],
            evitar: ["Carrossel sem relação com Reels — confunde algoritmo de nicho."],
            search: "burlar carrossel ponte reels feed duplo"
        },
        {
            id: "ig-burlar-keywords-alt",
            category: "burlar",
            priority: "media",
            riskLevel: "cinza",
            riskLabel: "Risco baixo",
            title: "Keywords no Texto Alternativo (Alt Text)",
            summary: "Campo de acessibilidade indexado internamente — descreva cena + bairro + tema sem keyword stuffing.",
            steps: [
                "Ao publicar: Avançado → Texto alternativo.",
                "Descreva: 'Morador filma calçada quebrada no Lago Norte, bloco solto, idoso desviando'.",
                "Inclua RA, tema e ação naturalmente — não lista de 50 palavras.",
                "Diferente a cada post."
            ],
            macetes: ["Ajuda acessibilidade E categorização.", "Combine com legenda geolocalizada (sticker LN no Story)."],
            evitar: ["Bloco de 200 keywords repetidas — spam de acessibilidade."],
            search: "burlar alt text keywords acessibilidade indexação"
        },
        {
            id: "ig-burlar-nao-fazer",
            category: "burlar",
            priority: "alta",
            riskLevel: "extremo",
            riskLabel: "Banimento",
            title: "O Que Parece Burlar — Mas Derruba a Conta",
            summary: "Táticas que circulam em grupos 'black hat'. O Instagram detecta e penaliza com shadowban ou ban permanente.",
            steps: [
                "NÃO compre seguidores, views ou comentários — padrão óbvio em 48h.",
                "NÃO use apps de auto-like, auto-follow, auto-DM — violação direta dos Termos.",
                "NÃO crie 5+ contas para comentar no mesmo post — grafo de contas linkadas.",
                "NÃO use caracteres especiais para esconder palavras ofensivas ou evadir moderação.",
                "NÃO reposte TikTok com watermark — supressão automática de alcance."
            ],
            macetes: ["Se parece bom demais por R$ 29,90 — é armadilha.", "Status da conta (Configurações) mostra restrições ativas."],
            evitar: ["Qualquer painel que pede senha do Instagram.", "Pods com 500 estranhos trocando 'curtidas mútuas'."],
            search: "burlar bots comprar seguidores ban shadowban extremo"
        }
    ]
};

function initInstagramAlcancePanel() {
    renderInstagramAlcance();
    renderInstagramBurlarZone();
    renderInstagramTimeline();
    setupInstagramAlcanceFilters();
    setupInstagramAlcanceCopy();
    updateInstagramAlcanceStats();
}

function renderInstagramStrategyCard(s) {
    const cat = InstagramAlcanceData.categories[s.category] || { label: s.category, icon: "info", accent: "cyan" };
    const priorityClass = s.priority === "alta" ? "high" : "medium";
    const isBurlar = s.category === "burlar";
    const riskBadge = isBurlar && s.riskLabel
        ? `<span class="ig-alc-risk ${s.riskLevel || "cinza"}">${s.riskLabel}</span>`
        : `<span class="ig-alc-priority ${priorityClass}">${s.priority === "alta" ? "Essencial" : "Recomendado"}</span>`;

    return `
        <article class="ig-alc-card glass ${isBurlar ? "burlar" : ""}" data-ig-category="${s.category}" data-search="${s.search} ${s.title} ${s.summary} ${s.riskLabel || ""}">
            <div class="ig-alc-card-head">
                <div class="ig-alc-icon ${cat.accent}"><i data-lucide="${cat.icon}"></i></div>
                <div>
                    <span class="ig-alc-cat">${cat.label}</span>
                    <h3>${s.title}</h3>
                </div>
                ${riskBadge}
            </div>
            <p class="ig-alc-summary">${s.summary}</p>
            <div class="ig-alc-block">
                <h4><i data-lucide="list-checks"></i> Passo a passo</h4>
                <ul>${s.steps.map(st => `<li>${st}</li>`).join("")}</ul>
            </div>
            <div class="ig-alc-block macete">
                <h4><i data-lucide="zap"></i> Macetes</h4>
                <ul>${s.macetes.map(m => `<li>${m}</li>`).join("")}</ul>
            </div>
            <div class="ig-alc-block evitar">
                <h4><i data-lucide="ban"></i> Evitar</h4>
                <ul>${s.evitar.map(e => `<li>${e}</li>`).join("")}</ul>
            </div>
            <button class="btn btn-secondary btn-sm ig-alc-copy-one" type="button" data-ig-id="${s.id}">
                <i data-lucide="copy"></i> Copiar estratégia
            </button>
        </article>
    `;
}

function bindInstagramCopyButtons(container) {
    container.querySelectorAll(".ig-alc-copy-one").forEach(btn => {
        btn.addEventListener("click", () => {
            const id = btn.getAttribute("data-ig-id");
            const s = InstagramAlcanceData.strategies.find(x => x.id === id);
            if (s) copyInstagramStrategy(s);
        });
    });
}

function renderInstagramAlcance() {
    const grid = document.getElementById("ig-alc-grid");
    if (!grid) return;

    const strategies = InstagramAlcanceData.strategies.filter(s => s.category !== "burlar");
    grid.innerHTML = strategies.map(renderInstagramStrategyCard).join("");
    bindInstagramCopyButtons(grid);
    lucide.createIcons();
}

function renderInstagramBurlarZone() {
    const zone = document.getElementById("ig-alc-burlar-zone");
    const grid = document.getElementById("ig-alc-burlar-grid");
    const disclaimer = document.getElementById("ig-alc-burlar-disclaimer");
    if (!zone || !grid) return;

    if (disclaimer) disclaimer.textContent = InstagramAlcanceData.burlarDisclaimer;

    const burlar = InstagramAlcanceData.strategies.filter(s => s.category === "burlar");
    grid.innerHTML = burlar.map(renderInstagramStrategyCard).join("");
    bindInstagramCopyButtons(grid);
    lucide.createIcons();
}

function renderInstagramTimeline() {
    const el = document.getElementById("ig-alc-timeline");
    if (!el) return;
    el.innerHTML = InstagramAlcanceData.timeline.map((step, i) => `
        <div class="ig-alc-step">
            <div class="ig-alc-step-marker">${i + 1}</div>
            <div class="ig-alc-step-body">
                <span class="ig-alc-step-time">${step.time}</span>
                <strong>${step.title}</strong>
                <p>${step.desc}</p>
            </div>
        </div>
    `).join("");
}

function setupInstagramAlcanceFilters() {
    const searchInput = document.getElementById("ig-alc-search");
    const pills = document.querySelectorAll("[data-ig-filter]");

    pills.forEach(pill => {
        pill.addEventListener("click", () => {
            pills.forEach(p => p.classList.remove("active"));
            pill.classList.add("active");
            applyInstagramAlcanceFilters(pill.getAttribute("data-ig-filter"), searchInput?.value.toLowerCase() || "");
        });
    });

    searchInput?.addEventListener("input", (e) => {
        const active = document.querySelector("[data-ig-filter].active");
        applyInstagramAlcanceFilters(active?.getAttribute("data-ig-filter") || "todos", e.target.value.toLowerCase());
    });
}

function applyInstagramAlcanceFilters(category, query) {
    const mainGrid = document.getElementById("ig-alc-grid");
    const burlarZone = document.getElementById("ig-alc-burlar-zone");
    const mainItems = mainGrid?.querySelectorAll(".ig-alc-card") || [];
    const burlarItems = document.querySelectorAll("#ig-alc-burlar-grid .ig-alc-card");
    const noResults = document.getElementById("ig-alc-no-results");
    let visible = 0;

    const showBurlarOnly = category === "burlar";
    const showMain = !showBurlarOnly;

    if (mainGrid) mainGrid.style.display = showMain ? "" : "none";
    if (burlarZone) {
        burlarZone.style.display = (showBurlarOnly || category === "todos") ? "" : "none";
        if (showBurlarOnly) burlarZone.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    mainItems.forEach(item => {
        const itemCat = item.getAttribute("data-ig-category");
        const searchText = item.getAttribute("data-search") || "";
        const matchesQuery = !query || searchText.toLowerCase().includes(query);
        const matchesCat = category === "todos" || category === itemCat;
        const show = showMain && matchesQuery && matchesCat;
        item.style.display = show ? "" : "none";
        if (show) visible++;
    });

    burlarItems.forEach(item => {
        const searchText = item.getAttribute("data-search") || "";
        const matchesQuery = !query || searchText.toLowerCase().includes(query);
        const show = (showBurlarOnly || category === "todos") && matchesQuery;
        item.style.display = show ? "" : "none";
        if (show && (showBurlarOnly || category === "todos")) visible++;
    });

    if (noResults) noResults.style.display = visible === 0 ? "flex" : "none";
}

function copyInstagramStrategy(s) {
    const cat = InstagramAlcanceData.categories[s.category]?.label || s.category;
    let text = `${s.title.toUpperCase()}\n${"=".repeat(40)}\n`;
    text += `Categoria: ${cat}\n`;
    if (s.riskLabel) text += `Risco: ${s.riskLabel}\n`;
    text += `\n${s.summary}\n\n`;
    text += `PASSO A PASSO:\n`;
    s.steps.forEach((st, i) => { text += `${i + 1}. ${st}\n`; });
    text += `\nMACETES:\n`;
    s.macetes.forEach(m => { text += `• ${m}\n`; });
    text += `\nEVITAR:\n`;
    s.evitar.forEach(e => { text += `✗ ${e}\n`; });

    navigator.clipboard.writeText(text).then(() => {
        showToast("Estratégia copiada!");
    });
}

function setupInstagramAlcanceCopy() {
    const btn = document.getElementById("btn-copy-ig-checklist");
    if (!btn) return;

    btn.addEventListener("click", () => {
        let text = "CHECKLIST ALCANCE INSTAGRAM — Campanha Voz das RAs / DF\n";
        text += "============================================================\n\n";
        text += "⚠ Use estratégias legítimas. Evite bots, compra de engajamento e spam.\n\n";

        text += "LINHA DO TEMPO:\n";
        InstagramAlcanceData.timeline.forEach(step => {
            text += `[${step.time}] ${step.title}: ${step.desc}\n`;
        });

        text += "\n\nESTRATÉGIAS ESSENCIAIS:\n";
        InstagramAlcanceData.strategies
            .filter(s => s.priority === "alta" && s.category !== "burlar")
            .forEach(s => {
                text += `\n--- ${s.title} ---\n`;
                s.steps.forEach((st, i) => { text += `  ${i + 1}. ${st}\n`; });
            });

        text += "\n\nZONA BURLAR (POR SUA CONTA E RISCO):\n";
        InstagramAlcanceData.strategies
            .filter(s => s.category === "burlar" && s.riskLevel !== "extremo")
            .forEach(s => {
                text += `\n--- ${s.title} [${s.riskLabel}] ---\n`;
                s.steps.forEach((st, i) => { text += `  ${i + 1}. ${st}\n`; });
            });

        navigator.clipboard.writeText(text).then(() => {
            showToast("Checklist completo copiado!");
        });
    });
}

function updateInstagramAlcanceStats() {
    const el = document.getElementById("ig-alc-stat-total");
    const elBurlar = document.getElementById("ig-alc-stat-burlar");
    if (el) el.textContent = InstagramAlcanceData.strategies.length;
    if (elBurlar) elBurlar.textContent = InstagramAlcanceData.strategies.filter(s => s.category === "burlar").length;
}

// 14. Fala que eu te ajudo — Portal de dúvidas e procedimentos do DF (baixa renda e vulnerabilidade)
const TechPortalData = {
    tagline: "Fala que eu te ajudo — tudo sobre o DF em linguagem simples.",
    categories: {
        saude: { label: "Saúde", icon: "heart-pulse", accent: "rose" },
        renda: { label: "Renda & benefícios", icon: "wallet", accent: "emerald" },
        moradia: { label: "Moradia", icon: "home", accent: "amber" },
        documentos: { label: "Documentos", icon: "id-card", accent: "cyan" },
        direitos: { label: "Direitos & denúncia", icon: "scale", accent: "violet" },
        trabalho: { label: "Trabalho", icon: "briefcase", accent: "yellow" },
        emergencia: { label: "Emergência", icon: "phone-call", accent: "rose" }
    },
    quickLinks: [
        { label: "Ligar 156 (GDF)", desc: "Informações e serviços do Governo do DF", tel: "156", icon: "phone" },
        { label: "SAMU 192", desc: "Emergência médica", tel: "192", icon: "ambulance" },
        { label: "Polícia 190", desc: "Emergência policial", tel: "190", icon: "shield" },
        { label: "CVV 188", desc: "Apoio emocional — 24h, grátis", tel: "188", icon: "heart" },
        { label: "Buscar UBS", desc: "Posto de saúde mais perto", url: "https://info.saude.df.gov.br/busca-saude-ubs/", icon: "map-pin" },
        { label: "Defensoria Pública", desc: "Advogado grátis se você não pode pagar", url: "https://www.defensoria.df.gov.br/", icon: "scale" }
    ],
    sources: [
        { name: "Busca Saúde — SES-DF", url: "https://info.saude.df.gov.br/busca-saude-ubs/" },
        { name: "Meu SUS Digital", url: "https://meususdigital.saude.gov.br/" },
        { name: "CadÚnico — Gov.br", url: "https://www.gov.br/pt-br/servicos/inscrever-se-no-cadastro-unico-para-programas-sociais-do-governo-federal" },
        { name: "Defensoria Pública do DF", url: "https://www.defensoria.df.gov.br/" },
        { name: "Central 156 — GDF", url: "https://www.df.gov.br/category/156/" },
        { name: "Agência Brasília — Hotel Social", url: "https://www.agenciabrasilia.df.gov.br/" }
    ],
    procedures: [
        {
            id: "tech-ubs-postinho",
            category: "saude",
            title: "Como usar o postinho (UBS) do seu bairro",
            summary: "Todo morador tem direito ao SUS. A UBS é a porta de entrada — consulta, vacina, encaminhamento.",
            steps: [
                "Descubra sua UBS de referência: acesse Busca Saúde (link abaixo) ou ligue 156.",
                "Leve: RG ou CPF, comprovante de residência e Cartão SUS (se tiver).",
                "Chegue cedo se for sem agendamento — senha por ordem de chegada.",
                "Peça na recepção: consulta, renovação de receita, vacina ou encaminhamento.",
                "App Meu SUS Digital: algumas UBSs (ex.: Cruzeiro) permitem agendar consulta pelo celular."
            ],
            documents: ["RG ou CPF", "Comprovante de endereço", "Cartão SUS (se já tiver)"],
            where: "181 UBSs no DF · Busca Saúde: info.saude.df.gov.br/busca-saude-ubs/",
            tip: "55% dos moradores usaram saúde nos últimos 12 meses (PDAD 2024) — é seu direito, não favor.",
            search: "postinho ubs saúde sus consulta agendamento df"
        },
        {
            id: "tech-cartao-sus",
            category: "saude",
            title: "Como tirar ou atualizar o Cartão SUS",
            summary: "Cartão SUS é gratuito. Na UBS eles cadastram ou atualizam na hora.",
            steps: [
                "Vá à UBS mais próxima com documento com foto e CPF.",
                "Na recepção, peça: 'Quero cadastrar no SUS' ou 'Atualizar meu cadastro'.",
                "Informe endereço, telefone e nome da mãe (dados básicos).",
                "Receba o número do Cartão SUS — pode ser só o número, sem cartão físico.",
                "Guarde o número no celular. Meu SUS Digital usa o mesmo cadastro."
            ],
            documents: ["RG ou certidão", "CPF", "Comprovante de residência (se tiver)"],
            where: "Qualquer UBS do DF · App Meu SUS Digital",
            tip: "Sem comprovante de endereço? CRAS do bairro pode ajudar com declaração.",
            search: "cartão sus cadastro sus df gratuito"
        },
        {
            id: "tech-cadunico",
            category: "renda",
            title: "CadÚnico: como se inscrever ou atualizar",
            summary: "Cadastro Único abre porta para Bolsa Família, BPC, Tarifa Social de energia e outros programas.",
            steps: [
                "Vá ao CRAS (Centro de Referência de Assistência Social) da sua RA.",
                "Leve RG, CPF de todos da família, comprovante de residência e comprovante de renda (se tiver).",
                "Peça agendamento ou atendimento para inscrição/atualização no CadÚnico.",
                "Responda todas as perguntas com honestidade — dados errados podem bloquear benefício.",
                "Atualize a cada 2 anos ou quando mudar renda, endereço ou composição da família."
            ],
            documents: ["RG e CPF de todos", "Comprovante de residência", "Comprovante de renda ou declaração"],
            where: "CRAS da sua Administração Regional · Ligue 156 para endereço do CRAS",
            tip: "CadÚnico desatualizado = benefício bloqueado. Atualize sempre que mudar de casa ou emprego.",
            search: "cadastro único cadunico cras bolsa família inscrição df"
        },
        {
            id: "tech-bolsa-familia",
            category: "renda",
            title: "Bolsa Família: quem tem direito e como pedir",
            summary: "Programa federal de transferência de renda para famílias pobres e em extrema pobreza.",
            steps: [
                "Estar inscrito e com CadÚnico atualizado no CRAS.",
                "Renda per capita dentro dos limites do programa (consulte CRAS ou gov.br).",
                "Manter criança na escola e cartão de vacina em dia (se aplicável).",
                "Após cadastro, benefício cai em conta Caixa ou app Caixa Tem.",
                "Dúvidas ou bloqueio: volte ao CRAS ou ligue 121 (Caixa)."
            ],
            documents: ["CadÚnico ativo", "Conta Caixa ou Caixa Tem"],
            where: "CRAS do bairro · Caixa Econômica · gov.br/bolsa-familia",
            tip: "SCIA e regiões periféricas concentram extrema pobreza — se você está passando necessidade, vá ao CRAS.",
            search: "bolsa família cadunico caixa tem renda df"
        },
        {
            id: "tech-bpc-idoso",
            category: "renda",
            title: "BPC: benefício para idoso 65+ ou pessoa com deficiência",
            summary: "Um salário mínimo por mês para quem não tem como se sustentar. Não precisa ter contribuído ao INSS.",
            steps: [
                "Inscrição via CadÚnico no CRAS + solicitação do BPC no INSS (app Meu INSS ou agência).",
                "Idoso: 65 anos ou mais, renda familiar baixa.",
                "Pessoa com deficiência: laudo médico comprova impedimento de longo prazo.",
                "INSS analisa — pode demorar. CRAS orienta documentação.",
                "Aprovado: recebe na conta bancária todo mês."
            ],
            documents: ["RG, CPF, CadÚnico", "Comprovantes de renda da família", "Laudo médico (PcD)"],
            where: "CRAS + INSS (Meu INSS app) · Defensoria ajuda se negado",
            tip: "Defensoria Pública do DF é gratuita se precisar recorrer de negativa.",
            search: "bpc loas idoso deficiência inss cras df"
        },
        {
            id: "tech-situacao-rua",
            category: "moradia",
            title: "Situação de rua: abrigo, Hotel Social e acolhimento",
            summary: "O DF tem acolhimento noturno, Hotel Social e equipes de rua. Você tem direito a dignidade.",
            steps: [
                "Hotel Social SAAN: 200 vagas/noite (19h–8h), banho, refeições, aceita pets. Fila presencial.",
                "Ligue 156 ou procure equipe do Plano de Ação para População em Situação de Rua.",
                "Ação Contra o Frio (Asa Sul): atendimentos sazonais — informação via 156.",
                "Documentos não são obrigatórios para acolhimento emergencial.",
                "Coletivos e ONGs complementam — CRAS indica rede local."
            ],
            documents: ["Nenhum obrigatório para emergência", "RG ajuda em encaminhamentos"],
            where: "Hotel Social SAAN · 156 · CRAS · CREAS",
            tip: "Censo PopRua 2024: 3.521 pessoas no DF — serviço existe, mas fila é real. Vá cedo.",
            search: "situação de rua abrigo hotel social acolhimento df"
        },
        {
            id: "tech-moradia-deficit",
            category: "moradia",
            title: "Programas de moradia e fila habitacional",
            summary: "Déficit habitacional no DF passa de 100 mil pessoas. Há programas, mas exigem cadastro e paciência.",
            steps: [
                "CadÚnico atualizado no CRAS é base para quase todo programa habitacional.",
                "Informe-se sobre programas ativos: Seduh/GDF, Caixa, Minha Casa Minha Vida — 156 orienta.",
                "Documentos de renda e composição familiar são essenciais.",
                "Desconfie de quem cobra para 'colocar na fila' — cadastro oficial é gratuito.",
                "Defensoria e MPDFT ajudam em casos de despejo irregular."
            ],
            documents: ["CadÚnico", "RG, CPF", "Comprovante de renda", "Comprovante de residência"],
            where: "CRAS · Seduh-DF · Caixa · Defensoria Pública",
            tip: "Moradia digna é direito. Não aceite aluguel sem contrato ou condições abusivas.",
            search: "moradia fila habitacional seduh minha casa minha vida df"
        },
        {
            id: "tech-rg-cpf",
            category: "documentos",
            title: "RG e CPF: como tirar ou regularizar",
            summary: "Sem documento, você fica invisível para saúde, emprego e benefícios.",
            steps: [
                "CPF: pode tirar online em gov.br ou nas agências dos Correios e Caixa.",
                "RG (1ª via): postos de identificação do GDF ou Polícia Civil — consulte 156.",
                "2ª via de RG: geralmente na SSP-DF ou posto de identificação.",
                "Leve certidão de nascimento ou casamento (se tiver).",
                "CRAS pode ajudar quem não tem nenhum documento (busca ativa)."
            ],
            documents: ["Certidão de nascimento", "Comprovante de residência", "Foto recente (alguns postos)"],
            where: "Postos de identificação GDF · Correios (CPF) · CRAS (orientação)",
            tip: "Peça ajuda no CRAS se for analfabeto ou não souber preencher formulário — é direito.",
            search: "rg cpf documento identidade primeira via df grátis"
        },
        {
            id: "tech-defensoria",
            category: "direitos",
            title: "Defensoria Pública: advogado de graça",
            summary: "Se você não pode pagar advogado, a Defensoria do DF atende de graça.",
            steps: [
                "Acesse defensoria.df.gov.br ou vá a uma unidade da Defensoria.",
                "Leve RG, CPF, comprovante de renda (ou declaração de pobreza).",
                "Atende: despejo, pensão, benefícios negados, trabalho sem carteira, violência doméstica.",
                "Agende pelo site ou telefone da unidade mais próxima.",
                "Atendimento é gratuito — nunca pague 'despachante' da Defensoria."
            ],
            documents: ["RG, CPF", "Comprovante de renda ou declaração", "Documentos do caso (contrato, carta, etc.)"],
            where: "defensoria.df.gov.br · Unidades no Plano Piloto e RAs",
            tip: "Violência doméstica: ligue 180 (Central da Mulher) — 24h, gratuito.",
            search: "defensoria pública advogado grátis pobre df direitos"
        },
        {
            id: "tech-procon-156",
            category: "direitos",
            title: "Reclamação: Procon, ouvidoria e 156",
            summary: "Serviço ruim, cobrança indevida ou descaso do poder público — você pode reclamar.",
            steps: [
                "156 (GDF): ligação gratuita para reclamar de serviço público do DF.",
                "Procon-DF: reclamação contra empresa, banco, loja, plano de saúde.",
                "Ouvidoria da Secretaria responsável (Saúde, Educação, etc.).",
                "Anote protocolo da reclamação — guarde número.",
                "Defensoria ajuda se ninguém resolver e você for de baixa renda."
            ],
            documents: ["RG", "Comprovantes (conta, receita, prints, fotos)"],
            where: "156 · Procon DF · Ouvidorias do GDF",
            tip: "Foto + data + endereço valem ouro em reclamação de buraco, poste apagado ou UBS lotada.",
            search: "reclamação procon 156 ouvidoria df serviço público"
        },
        {
            id: "tech-trabalho-sine",
            category: "trabalho",
            title: "Como procurar emprego e registrar carteira",
            summary: "SINE, SENAC, SENAI e apps oficiais ajudam quem busca primeiro emprego ou recolocação.",
            steps: [
                "Cadastro no SINE (Sistema Nacional de Emprego) — postos ou gov.br/trabalho.",
                "Carteira de trabalho digital: app Carteira de Trabalho Digital (grátis).",
                "Cursos gratuitos: SENAC, SENAI, Programa Novo Cap (GDF) — pergunte no 156.",
                "Desconfie de emprego que pede dinheiro adiantado — golpe comum.",
                "Trabalho informal? Você ainda tem direitos — Defensoria orienta."
            ],
            documents: ["RG, CPF", "Carteira de trabalho (digital serve)", "Comprovante de escolaridade (se tiver)"],
            where: "SINE · SENAC/SENAI · 156 para programas GDF",
            tip: "CadÚnico + Bolsa Família não impede buscar emprego — informe mudança de renda ao CRAS.",
            search: "emprego sine carteira trabalho curso grátis df"
        },
        {
            id: "tech-celular-internet",
            category: "trabalho",
            title: "Celular e internet baratos (ou de graça)",
            summary: "Programas sociais e operadoras têm planos populares. CadÚnico pode ajudar.",
            steps: [
                "CadÚnico ativo: pergunte no CRAS sobre tarifa social e programas digitais.",
                "Wi-Fi grátis: bibliotecas públicas, alguns CRAS e espaços comunitários.",
                "Meu SUS Digital, Gov.br e Caixa Tem funcionam no celular — economize deslocamento.",
                "Operadoras têm planos 'pré popular' — compare antes de assinar.",
                "Telecentros e bibliotecas do GDF: computador e internet para uso gratuito."
            ],
            documents: ["CadÚnico (para tarifa social)", "CPF"],
            where: "CRAS · Bibliotecas públicas DF · 156",
            tip: "App do governo no celular = menos fila física. Peça ajuda a alguém de confiança para instalar.",
            search: "internet grátis celular tarifa social cadunico df"
        },
        {
            id: "tech-violencia-mulher",
            category: "emergencia",
            title: "Violência contra mulher: o que fazer agora",
            summary: "Violência não é culpa sua. Existe ajuda 24 horas, gratuita e sigilosa.",
            steps: [
                "Ligue 180 (Central da Mulher) — orientação, denúncia e encaminhamento.",
                "Emergência: 190 (Polícia) ou 192 (SAMU).",
                "Delegacia Especial de Atendimento à Mulher (DEAM) — atendimento presencial.",
                "Medida protetiva: Defensoria ou DEAM — afasta agressor.",
                "Abrigo para mulheres em risco — 180 informa vagas."
            ],
            documents: ["RG (se tiver)", "Qualquer prova (foto, mensagem, testemunha)"],
            where: "180 · 190 · DEAM · Defensoria Pública",
            tip: "Não precisa de BO para pedir medida protetiva. Seu medo é válido.",
            search: "violência mulher 180 deam medida protetiva df"
        },
        {
            id: "tech-emergencias-numeros",
            category: "emergencia",
            title: "Números de emergência — guarde no celular",
            summary: "Em perigo, ligue. Todos são gratuitos de qualquer telefone.",
            steps: [
                "190 — Polícia Militar (crime, violência, flagrante).",
                "192 — SAMU (emergência médica, acidente, mal súbito).",
                "193 — Bombeiros (incêndio, resgate, afogamento).",
                "156 — GDF (informação, reclamação, serviços públicos DF).",
                "188 — CVV (ideação suicida, crise emocional — 24h).",
                "180 — Violência contra a mulher.",
                "121 — Caixa (Bolsa Família e benefícios)."
            ],
            documents: [],
            where: "Qualquer celular, fixo ou orelhão — ligação gratuita",
            tip: "Salve os números nos contatos. Ensine crianças a ligar 190 e 192.",
            search: "emergência 190 192 193 156 188 telefone df"
        },
        {
            id: "tech-administracao-regional",
            category: "direitos",
            title: "Administração Regional (RA): o que é e para que serve",
            summary: "Cada bairro pertence a uma RA. Lá você resolve zeladoria, iluminação, buraco na rua.",
            steps: [
                "Descubra sua RA: pesquise 'Administração Regional + nome do bairro' ou ligue 156.",
                "Vá à sede da AR ou ouvidoria com foto do problema (buraco, luz apagada, lixo).",
                "Peça protocolo por escrito ou número de chamado.",
                "Iluminação, calçada, poda de árvore: demanda comum nas ARs.",
                "Não resolveu? Ouvidoria do GDF e 156 para escalar."
            ],
            documents: ["Foto do problema", "Endereço exato", "RG (se pedirem)"],
            where: "Sede da Administração Regional do seu bairro · 156",
            tip: "Campanha Voz das RAs existe para cobrar exatamente isso — use sua voz.",
            search: "administração regional ra bairro zeladoria buraco iluminação df"
        },
        {
            id: "tech-transporte-eixo-norte",
            category: "trabalho",
            title: "Eixo Norte (Sobradinho, Planaltina, Fercal): como ir ao trabalho ou escola",
            summary: "Moradores do norte do DF dependem de BR-020, EPIA e ônibus da Bacia 1. Saiba rotas, terminais e direitos.",
            steps: [
                "Terminais em Sobradinho: Sobradinho Centro e Mini Terminal (Viação Piracicabana — Bacia 1).",
                "Consulte linhas no app DF no Ponto ou ligue 156 para horários atualizados.",
                "Plano Piloto: prepare-se para viagens longas — muitas linhas passam pela BR-020/EPIA.",
                "Sem carro? Chegue cedo ao terminal — lotação é comum no pico.",
                "Problema de transporte recorrente: registre na Administração Regional e na Ouvidoria da SEMOB (156)."
            ],
            documents: ["Cartão do transporte (se tiver)", "Endereço de origem e destino"],
            where: "Terminais Sobradinho · Planaltina · São Sebastião · SEMOB · 156",
            tip: "58,7% dos trabalhadores de Sobradinho usam carro — se você depende de ônibus, não está sozinho na dificuldade.",
            search: "sobradinho planaltina fercal transporte ônibus br-020 trabalho escola eixo norte"
        },
        {
            id: "tech-duvida-geral",
            category: "direitos",
            title: "Não sabe por onde começar? Comece aqui.",
            summary: "Se está perdido, sem documento, sem renda ou sem casa — o CRAS é o primeiro abraço do Estado.",
            steps: [
                "Ligue 156 e diga: 'Preciso de orientação social no bairro X'.",
                "Vá ao CRAS mais próximo — leve o que tiver de documento.",
                "Explique sua situação sem vergonha: moradia, comida, saúde, violência.",
                "Peça encaminhamento: CadÚnico, UBS, Defensoria, abrigo.",
                "Volte sempre que a situação mudar — atualização é direito."
            ],
            documents: ["Leve o que tiver — CRAS atende mesmo incompleto"],
            where: "CRAS da RA · 156 · Defensoria",
            tip: "Fala que eu te ajudo — este portal existe para você não caminhar sozinho no DF.",
            search: "ajuda orientação cras 156 por onde começar vulnerabilidade"
        }
    ]
};

function initTechPortalPanel() {
    renderTechQuickLinks();
    renderTechProcedures();
    renderTechSources();
    setupTechFilters();
    setupTechCopyAll();
    updateTechStats();
}

function renderTechQuickLinks() {
    const grid = document.getElementById("tech-quick-grid");
    if (!grid) return;
    grid.innerHTML = TechPortalData.quickLinks.map(link => {
        const href = link.tel ? `tel:${link.tel}` : link.url;
        const target = link.url ? ' target="_blank" rel="noopener noreferrer"' : "";
        return `
            <a class="tech-quick-card" href="${href}"${target}>
                <i data-lucide="${link.icon}"></i>
                <strong>${link.label}</strong>
                <span>${link.desc}</span>
            </a>
        `;
    }).join("");
    lucide.createIcons();
}

function renderTechProcedures() {
    const grid = document.getElementById("tech-grid");
    if (!grid) return;

    grid.innerHTML = TechPortalData.procedures.map(p => {
        const cat = TechPortalData.categories[p.category] || { label: p.category, icon: "info", accent: "cyan" };
        return `
            <article class="tech-card glass" data-tech-category="${p.category}" data-search="${p.search} ${p.title} ${p.summary}">
                <div class="tech-card-head">
                    <div class="tech-icon ${cat.accent}"><i data-lucide="${cat.icon}"></i></div>
                    <div>
                        <span class="tech-cat">${cat.label}</span>
                        <h3>${p.title}</h3>
                    </div>
                </div>
                <p class="tech-summary">${p.summary}</p>
                <div class="tech-block">
                    <h4><i data-lucide="list-ordered"></i> Passo a passo</h4>
                    <ol>${p.steps.map(s => `<li>${s}</li>`).join("")}</ol>
                </div>
                ${p.documents.length ? `
                <div class="tech-block docs">
                    <h4><i data-lucide="file-text"></i> O que levar</h4>
                    <ul>${p.documents.map(d => `<li>${d}</li>`).join("")}</ul>
                </div>` : ""}
                <div class="tech-where">
                    <i data-lucide="map-pin"></i> <strong>Onde:</strong> ${p.where}
                </div>
                <p class="tech-tip"><i data-lucide="lightbulb"></i> ${p.tip}</p>
                <button class="btn btn-secondary btn-sm tech-copy-one" type="button" data-tech-id="${p.id}">
                    <i data-lucide="copy"></i> Copiar procedimento
                </button>
            </article>
        `;
    }).join("");

    grid.querySelectorAll(".tech-copy-one").forEach(btn => {
        btn.addEventListener("click", () => {
            const id = btn.getAttribute("data-tech-id");
            const p = TechPortalData.procedures.find(x => x.id === id);
            if (p) copyTechProcedure(p);
        });
    });

    lucide.createIcons();
}

function renderTechSources() {
    const list = document.getElementById("tech-sources-list");
    if (!list) return;
    list.innerHTML = TechPortalData.sources.map(s =>
        `<li><a href="${s.url}" target="_blank" rel="noopener noreferrer">${s.name}</a></li>`
    ).join("");
}

function setupTechFilters() {
    const searchInput = document.getElementById("tech-search");
    const pills = document.querySelectorAll("[data-tech-filter]");

    pills.forEach(pill => {
        pill.addEventListener("click", () => {
            pills.forEach(p => p.classList.remove("active"));
            pill.classList.add("active");
            applyTechFilters(pill.getAttribute("data-tech-filter"), searchInput?.value.toLowerCase() || "");
        });
    });

    searchInput?.addEventListener("input", (e) => {
        const active = document.querySelector("[data-tech-filter].active");
        applyTechFilters(active?.getAttribute("data-tech-filter") || "todos", e.target.value.toLowerCase());
    });
}

function applyTechFilters(category, query) {
    const items = document.querySelectorAll(".tech-card");
    const noResults = document.getElementById("tech-no-results");
    let visible = 0;

    items.forEach(item => {
        const itemCat = item.getAttribute("data-tech-category");
        const searchText = item.getAttribute("data-search") || "";
        const matchesQuery = !query || searchText.toLowerCase().includes(query);
        const matchesCat = category === "todos" || category === itemCat;
        const show = matchesQuery && matchesCat;
        item.style.display = show ? "" : "none";
        if (show) visible++;
    });

    if (noResults) noResults.style.display = visible === 0 ? "flex" : "none";
}

function copyTechProcedure(p) {
    const cat = TechPortalData.categories[p.category]?.label || p.category;
    let text = `FALA QUE EU TE AJUDO\n${p.title.toUpperCase()}\n${"=".repeat(40)}\n\n`;
    text += `${p.summary}\n\n`;
    text += `PASSO A PASSO:\n`;
    p.steps.forEach((s, i) => { text += `${i + 1}. ${s}\n`; });
    if (p.documents.length) {
        text += `\nO QUE LEVAR:\n`;
        p.documents.forEach(d => { text += `• ${d}\n`; });
    }
    text += `\nONDE: ${p.where}\n\n`;
    text += `DICA: ${p.tip}\n`;

    navigator.clipboard.writeText(text).then(() => {
        showToast("Procedimento copiado — compartilhe com quem precisa!");
    });
}

function setupTechCopyAll() {
    const btn = document.getElementById("btn-tech-copy-all");
    if (!btn) return;

    btn.addEventListener("click", () => {
        let text = "FALA QUE EU TE AJUDO\n";
        text += "Portal de dúvidas e procedimentos do Distrito Federal\n";
        text += "Para pessoas de baixa renda e vulnerabilidade\n";
        text += "=".repeat(50) + "\n\n";

        text += "EMERGÊNCIA RÁPIDA:\n";
        TechPortalData.quickLinks.forEach(l => {
            text += `• ${l.label}: ${l.tel || l.url} — ${l.desc}\n`;
        });

        text += "\n\nPROCEDIMENTOS:\n";
        TechPortalData.procedures.forEach(p => {
            text += `\n--- ${p.title} ---\n`;
            p.steps.forEach((s, i) => { text += `  ${i + 1}. ${s}\n`; });
        });

        navigator.clipboard.writeText(text).then(() => {
            showToast("Guia completo copiado!");
        });
    });
}

function updateTechStats() {
    const el = document.getElementById("tech-stat-total");
    if (el) el.textContent = TechPortalData.procedures.length;
}
