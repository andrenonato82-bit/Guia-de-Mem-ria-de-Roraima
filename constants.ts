import { ConteudoMemoria, PeriodoHistorico, Categoria } from './types';

// Separation of Content from Logic as requested
export const CONTEUDO_MEMORIA: ConteudoMemoria = {
  // --- Período Vargas ---
  "hosp-coronel-mota": {
    id: "hosp-coronel-mota",
    nome: "Hospital Coronel Mota",
    categoria: Categoria.PREDIO,
    periodo: PeriodoHistorico.VARGAS,
    imagemUrl: "https://picsum.photos/400/300?grayscale",
    versaoOficial: "Inaugurado como uma estrutura essencial de saúde pública durante a expansão do Estado Novo, homenageia um militar que serviu à região.",
    analiseCritica: "Representa a chegada do Estado brasileiro à fronteira norte sob uma ótica militarizada. A saúde pública servia também como ferramenta de controle populacional e 'civilização' dos povos locais.",
    atividadeReflexao: "Como a arquitetura deste prédio reflete a visão de 'ordem' do período Vargas?",
    tags: ["Saúde", "Militarismo", "Vargas"]
  },
  "av-capitao-ene-garcez": {
    id: "av-capitao-ene-garcez",
    nome: "Avenida Capitão Ene Garcez",
    categoria: Categoria.RUA_AVENIDA,
    periodo: PeriodoHistorico.VARGAS,
    imagemUrl: "https://picsum.photos/400/300?blur=2",
    versaoOficial: "Importante via arterial de Boa Vista, homenageia Ene Garcez, primeiro governador do Território Federal do Rio Branco.",
    analiseCritica: "A nomeação reforça a narrativa dos 'pioneiros' vindos do sul/sudeste para 'desbravar' a região, ignorando as lideranças locais e indígenas pré-existentes.",
    atividadeReflexao: "Pesquise: Quem vivia nesta região antes da abertura desta avenida?",
    tags: ["Urbanismo", "Pioneiros"]
  },

  // --- Território Rio Branco ---
  "escola-newton-tavares": {
    id: "escola-newton-tavares",
    nome: "Escola Newton Tavares",
    categoria: Categoria.ESCOLA,
    periodo: PeriodoHistorico.TERRITORIO_RIO_BRANCO,
    imagemUrl: "https://picsum.photos/400/300?sepia",
    versaoOficial: "Instituição de ensino criada para atender à crescente população do Território, focada na alfabetização e formação técnica.",
    analiseCritica: "O currículo escolar da época priorizava a integração nacional e o apagamento das línguas e culturas indígenas, promovendo uma homogeneização cultural.",
    atividadeReflexao: "Como o ensino da história de Roraima mudou desta época para hoje?",
    tags: ["Educação", "Integração"]
  },

  // --- Território Roraima ---
  "monumento-garimpeiro": {
    id: "monumento-garimpeiro",
    nome: "Monumento ao Garimpeiro",
    categoria: Categoria.MONUMENTO,
    periodo: PeriodoHistorico.TERRITORIO_RORAIMA,
    imagemUrl: "https://picsum.photos/400/300",
    versaoOficial: "Homenagem ao trabalhador braçal que impulsionou a economia do estado através da extração mineral na década de 80.",
    analiseCritica: "Glorifica uma atividade que causou (e causa) devastação ambiental massiva e genocídio do povo Yanomami. O monumento silencia a violência da invasão garimpeira incentivada pelo governo.",
    atividadeReflexao: "É possível manter o monumento mas ressignificar seu sentido? Como?",
    tags: ["Mineração", "Indígena", "Conflito"]
  },
  "ponte-macuxi": {
    id: "ponte-macuxi",
    nome: "Ponte dos Macuxi",
    categoria: Categoria.MONUMENTO,
    periodo: PeriodoHistorico.TERRITORIO_RORAIMA,
    imagemUrl: "https://picsum.photos/400/300",
    versaoOficial: "Obra de engenharia que integrou Roraima ao restante do país por via terrestre, superando o isolamento do Rio Branco.",
    analiseCritica: "Embora essencial logisticamente, a ponte facilitou a migração desordenada e a pressão sobre terras indígenas. O nome 'Macuxi' é uma apropriação cultural em contraste com a marginalização deste mesmo povo na cidade.",
    atividadeReflexao: "O nome da ponte condiz com a forma como os Macuxi foram tratados durante sua construção?",
    tags: ["Infraestrutura", "Integração"]
  },

  // --- Ditadura Militar (Foco Crítico) ---
  "palacio-helio-campos": {
    id: "palacio-helio-campos",
    nome: "Palácio Senador Hélio Campos (Antigo Palácio 31 de Março)",
    categoria: Categoria.PREDIO,
    periodo: PeriodoHistorico.DITADURA,
    imagemUrl: "https://picsum.photos/400/300",
    versaoOficial: "Sede do governo estadual, nomeado em homenagem ao político que lutou pela transformação do território em estado.",
    analiseCritica: "Originalmente 'Palácio 31 de Março' (data do golpe militar). Hélio Campos foi nomeado pela ditadura. A mudança de nome não apaga a origem autoritária do poder que ali residia. Representa a elite política alinhada ao regime.",
    atividadeReflexao: "Por que a data '31 de Março' foi usada originalmente? O que ela significava para o regime?",
    tags: ["Poder", "Golpe", "Elite"]
  },
  "escola-mario-andreazza": {
    id: "escola-mario-andreazza",
    nome: "Escola Mario David Andreazza",
    categoria: Categoria.ESCOLA,
    periodo: PeriodoHistorico.DITADURA,
    imagemUrl: "https://picsum.photos/400/300",
    versaoOficial: "Homenagem a Mario Andreazza, Ministro dos Transportes, responsável por grandes obras viárias na Amazônia.",
    analiseCritica: "Andreazza foi um dos pilares da Ditadura. Sua política de 'integrar para não entregar' resultou na abertura de estradas que cortaram terras indígenas sem consentimento, trazendo doenças e morte. Homenageá-lo em uma escola normaliza esse passado.",
    atividadeReflexao: "Você estudaria em uma escola com o nome de alguém responsável por violações de direitos humanos? Debata.",
    tags: ["Militar", "Violações", "Educação"]
  },
  "vila-olimpica-roberto-marinho": {
    id: "vila-olimpica-roberto-marinho",
    nome: "Vila Olímpica Roberto Marinho",
    categoria: Categoria.PREDIO,
    periodo: PeriodoHistorico.DITADURA,
    imagemUrl: "https://picsum.photos/400/300",
    versaoOficial: "Complexo esportivo destinado ao lazer e saúde da população, homenageando o empresário de comunicações.",
    analiseCritica: "Roberto Marinho e a Rede Globo apoiaram o regime militar. A nomeação reflete a aliança entre o poder midiático e o autoritarismo estatal da época, moldando a opinião pública a favor do 'Brasil Grande'.",
    atividadeReflexao: "Qual o papel da mídia durante a Ditadura Militar?",
    tags: ["Mídia", "Esporte", "Propaganda"]
  },
  "bairro-31-marco": {
    id: "bairro-31-marco",
    nome: "Bairro 31 de Março",
    categoria: Categoria.BAIRRO,
    periodo: PeriodoHistorico.DITADURA,
    imagemUrl: "https://picsum.photos/400/300",
    versaoOficial: "Bairro residencial planejado durante a expansão urbana de Boa Vista.",
    analiseCritica: "O nome é uma celebração direta da data do Golpe Militar de 1964. Manter esse nome é perpetuar a memória do regime como algo positivo, ignorando a censura, tortura e falta de democracia do período.",
    atividadeReflexao: "Se você morasse neste bairro, faria um abaixo-assinado para mudar o nome? Qual nome sugeriria?",
    tags: ["Golpe", "Urbanismo", "Memória"]
  },
  "av-castelo-branco": {
    id: "av-castelo-branco",
    nome: "Avenida Presidente Castelo Branco",
    categoria: Categoria.RUA_AVENIDA,
    periodo: PeriodoHistorico.DITADURA,
    imagemUrl: "https://picsum.photos/400/300",
    versaoOficial: "Via importante nomeada em honra ao primeiro presidente do regime militar instaurado em 1964.",
    analiseCritica: "Castelo Branco instituiu o AI-2 e preparou o terreno para o endurecimento do regime. A homenagem em via pública naturaliza a figura de um ditador não eleito pelo povo.",
    atividadeReflexao: "Pesquise se existe alguma lei em discussão no Brasil para proibir nomes de ditadores em ruas.",
    tags: ["Ditador", "Rua"]
  }
};