export enum PeriodoHistorico {
  VARGAS = "Período Vargas (1930-1945)",
  TERRITORIO_RIO_BRANCO = "Território Federal do Rio Branco (1943-1962)",
  TERRITORIO_RORAIMA = "Território Federal de Roraima (1962-1988)",
  DITADURA = "Ditadura Militar (Análise Crítica)"
}

export enum Categoria {
  PREDIO = "Prédio Público",
  ESCOLA = "Escola",
  RUA_AVENIDA = "Rua/Avenida",
  MONUMENTO = "Monumento",
  BAIRRO = "Bairro"
}

export interface ConteudoMemoriaItem {
  id: string;
  nome: string;
  categoria: Categoria;
  periodo: PeriodoHistorico;
  imagemUrl: string; // Placeholder
  versaoOficial: string;
  analiseCritica: string;
  atividadeReflexao: string;
  tags: string[];
}

export interface ConteudoMemoria {
  [key: string]: ConteudoMemoriaItem;
}