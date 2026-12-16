// Dados mensais de fretes agrícolas praticados — CONAB, Boletim Logístico.
// ATUALIZAÇÃO MENSAL: quando sair o boletim novo em
// https://www.gov.br/conab/pt-br/atuacao/logistica/boletim-logistico
// troque mesReferencia, boletim, fonteUrl e as rotas abaixo pelos valores
// do PDF oficial (tabelas "Preços de fretes praticados" por estado).
// Valores em R$/tonelada; variacaoAno/Mes em % conforme o boletim.

export interface RotaConab {
  origem: string;
  destino: string;
  km: number;
  valorTonelada: number;
  variacaoAno: number;
  variacaoMes: number;
}

export const CONAB_FRETES = {
  mesReferencia: "outubro de 2026",
  boletim: "Boletim Logístico — Novembro/2026",
  atualizadoEm: "dezembro de 2026",
  fonteNome: "CONAB — Companhia Nacional de Abastecimento",
  fonteUrl:
    "https://www.gov.br/conab/pt-br/atuacao/logistica/boletim-logistico",
  rotas: [
    { origem: "Sorriso (MT)", destino: "Santos (SP)", km: 1961, valorTonelada: 510, variacaoAno: 9, variacaoMes: 2 },
    { origem: "Sorriso (MT)", destino: "Paranaguá (PR)", km: 2128, valorTonelada: 500, variacaoAno: 11, variacaoMes: 2 },
    { origem: "Sorriso (MT)", destino: "Miritituba (PA)", km: 1076, valorTonelada: 290, variacaoAno: 7, variacaoMes: 4 },
    { origem: "Sorriso (MT)", destino: "Santarém (PA)", km: 1375, valorTonelada: 380, variacaoAno: 9, variacaoMes: 6 },
    { origem: "Primavera do Leste (MT)", destino: "Santos (SP)", km: 1605, valorTonelada: 420, variacaoAno: 14, variacaoMes: 2 },
    { origem: "Rondonópolis (MT)", destino: "Santos (SP)", km: 1429, valorTonelada: 390, variacaoAno: 8, variacaoMes: 0 },
    { origem: "Rondonópolis (MT)", destino: "Paranaguá (PR)", km: 1556, valorTonelada: 380, variacaoAno: 12, variacaoMes: -1 },
    { origem: "Campo Novo do Parecis (MT)", destino: "Santos (SP)", km: 2020, valorTonelada: 510, variacaoAno: 9, variacaoMes: 2 },
    { origem: "Querência (MT)", destino: "Barcarena (PA)", km: 1565, valorTonelada: 410, variacaoAno: 2, variacaoMes: -1 },
    { origem: "Rio Verde (GO)", destino: "Santos (SP)", km: 977, valorTonelada: 302.5, variacaoAno: 9, variacaoMes: 0 },
    { origem: "Rio Verde (GO)", destino: "Paranaguá (PR)", km: 1262, valorTonelada: 346.3, variacaoAno: 3, variacaoMes: 0 },
    { origem: "Catalão (GO)", destino: "Santos (SP)", km: 771, valorTonelada: 274, variacaoAno: 29, variacaoMes: -3 },
    { origem: "Cristalina (GO)", destino: "Santos (SP)", km: 954, valorTonelada: 304, variacaoAno: 12, variacaoMes: -1 },
    { origem: "Cascavel (PR)", destino: "Paranaguá (PR)", km: 602, valorTonelada: 195, variacaoAno: 11, variacaoMes: 5 },
    { origem: "Campo Mourão (PR)", destino: "Paranaguá (PR)", km: 554, valorTonelada: 225, variacaoAno: 39, variacaoMes: -22 },
    { origem: "Toledo (PR)", destino: "Paranaguá (PR)", km: 640, valorTonelada: 207, variacaoAno: 18, variacaoMes: 0 },
    { origem: "Ponta Grossa (PR)", destino: "Paranaguá (PR)", km: 214, valorTonelada: 90, variacaoAno: 13, variacaoMes: -6 },
    { origem: "Uberlândia (MG)", destino: "Santos (SP)", km: 685, valorTonelada: 242.5, variacaoAno: -19, variacaoMes: 0 },
    { origem: "Três Corações (MG)", destino: "Santos (SP)", km: 373, valorTonelada: 173.3, variacaoAno: 33, variacaoMes: 2 },
    { origem: "Paripiranga (BA)", destino: "Vitória (ES)", km: 1366, valorTonelada: 240, variacaoAno: 9, variacaoMes: 9 },
    { origem: "Luís Eduardo Magalhães (BA)", destino: "Ilhéus (BA)", km: 1100, valorTonelada: 275, variacaoAno: -6, variacaoMes: -5 },
    { origem: "Araçatuba (SP)", destino: "Santos (SP)", km: 604, valorTonelada: 202.5, variacaoAno: 1, variacaoMes: 1 },
    { origem: "Ribeirão Preto (SP)", destino: "Santos (SP)", km: 410, valorTonelada: 180, variacaoAno: 3, variacaoMes: -1 },
  ] as RotaConab[],
};
