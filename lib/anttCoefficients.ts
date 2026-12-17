// Coeficientes oficiais dos pisos mínimos da ANTT — Tabelas A, B, C e D
// Anexo II da Resolução ANTT nº 5.867/2020, reajustados pela
// Portaria SUROC nº 22/2026 (vigente desde 30/09/2026, diesel de referência
// R$ 7,33/L). Fonte: texto oficial no ANTTlegis.
// CCD = R$/km (deslocamento) · CC = R$/viagem (carga e descarga)
// Piso mínimo = distância × CCD + CC
// Retorno vazio obrigatório = 0,92 × distância de retorno × CCD
// (Resolução nº 5.867/2020, art. 3º §4º e art. 5º §6º).
// Células ausentes = combinação de eixos sem coeficiente oficial para o
// tipo de carga/tabela (nota do anexo da Portaria).
//
// NÃO existe tipo de carga oficial "carga especial" (indivisível/excedente)
// nas tabelas da ANTT: são 12 tipos oficiais. Ferramentas que oferecem
// "carga especial" devem declarar que é estimativa sobre um tipo oficial.

export type AnttTableId = "A" | "B" | "C" | "D";

export interface AnttCoefficient {
  ccd: number;
  cc: number;
}

export const ANTT_TABLE_INFO: Record<
  AnttTableId,
  { name: string; short: string; description: string }
> = {
  A: {
    name: "Tabela A — Lotação, composição completa",
    short: "composição completa ou caminhão simples",
    description:
      "Carga lotação (caminhão fechado para um contratante) contratando a composição veicular inteira (cavalo + carreta) ou o caminhão simples. É o caso mais comum do frete avulso.",
  },
  B: {
    name: "Tabela B — Lotação, só a unidade de tração",
    short: "apenas o cavalo mecânico",
    description:
      "Carga lotação contratando apenas a unidade de tração (cavalo mecânico); o implemento (carreta) é do contratante. Por isso o piso é menor que o da Tabela A e só há coeficientes de 4 eixos em diante.",
  },
  C: {
    name: "Tabela C — Alto desempenho, composição completa",
    short: "alto desempenho, composição completa",
    description:
      "Operação de alto desempenho com composição completa ou caminhão simples: frota dedicada ou fidelizada, em contrato, trabalhando em 2 ou 3 turnos, com carga e descarga em até 3 horas por conta do contratante (Resolução nº 5.867/2020, art. 2º, XVI). Piso menor porque o caminhão roda mais e espera menos — não vale para viagem avulsa comum.",
  },
  D: {
    name: "Tabela D — Alto desempenho, só a unidade de tração",
    short: "alto desempenho, apenas o cavalo mecânico",
    description:
      "Operação de alto desempenho (frota dedicada/fidelizada em contrato, 2 ou 3 turnos, carga e descarga em até 3 horas pelo contratante) contratando apenas a unidade de tração. É o menor piso das quatro tabelas.",
  },
};

export interface AnttCargoInfo {
  name: string;
  tables: Record<AnttTableId, Partial<Record<number, AnttCoefficient>>>;
}

export const ANTT_CARGO_TYPES = {
  general: {
    name: "Carga Geral",
    tables: {
      A: { 2: { ccd: 4.0738, cc: 451.84 }, 3: { ccd: 5.2177, cc: 541.86 }, 4: { ccd: 5.918, cc: 588.86 }, 5: { ccd: 6.8284, cc: 657.56 }, 6: { ccd: 7.5347, cc: 671.93 }, 7: { ccd: 8.2727, cc: 831.66 }, 9: { ccd: 9.4114, cc: 903.32 } },
      B: { 4: { ccd: 5.3538, cc: 533.4 }, 5: { ccd: 6.09, cc: 594.62 }, 6: { ccd: 6.7863, cc: 608.99 }, 7: { ccd: 7.2181, cc: 720.31 }, 9: { ccd: 8.0379, cc: 773.22 } },
      C: { 2: { ccd: 3.4762, cc: 172.5 }, 3: { ccd: 4.4341, cc: 195.81 }, 4: { ccd: 5.0693, cc: 213.27 }, 5: { ccd: 5.8195, cc: 228.08 }, 6: { ccd: 6.4924, cc: 231.17 }, 7: { ccd: 6.9018, cc: 272.8 }, 9: { ccd: 7.8926, cc: 291.39 } },
      D: { 4: { ccd: 4.6343, cc: 201.32 }, 5: { ccd: 5.2278, cc: 214.52 }, 6: { ccd: 5.8907, cc: 217.61 }, 7: { ccd: 6.1067, cc: 248.8 }, 9: { ccd: 6.8223, cc: 263.35 } },
    },
  },
  solid_bulk: {
    name: "Granel Sólido",
    tables: {
      A: { 2: { ccd: 4.1056, cc: 460.59 }, 3: { ccd: 5.2555, cc: 552.24 }, 4: { ccd: 5.9476, cc: 597 }, 5: { ccd: 6.8548, cc: 664.83 }, 6: { ccd: 7.5641, cc: 680.01 }, 7: { ccd: 8.2316, cc: 820.34 }, 9: { ccd: 9.4318, cc: 908.91 } },
      B: { 4: { ccd: 5.3538, cc: 533.4 }, 5: { ccd: 6.09, cc: 594.62 }, 6: { ccd: 6.7863, cc: 608.99 }, 7: { ccd: 7.2181, cc: 720.31 }, 9: { ccd: 8.0379, cc: 773.22 } },
      C: { 2: { ccd: 3.4876, cc: 174.38 }, 3: { ccd: 4.4476, cc: 198.05 }, 4: { ccd: 5.0799, cc: 215.03 }, 5: { ccd: 5.829, cc: 229.64 }, 6: { ccd: 6.5029, cc: 232.91 }, 7: { ccd: 6.8871, cc: 270.36 }, 9: { ccd: 7.8999, cc: 292.59 } },
      D: { 4: { ccd: 4.6343, cc: 201.32 }, 5: { ccd: 5.2278, cc: 214.52 }, 6: { ccd: 5.8907, cc: 217.61 }, 7: { ccd: 6.1067, cc: 248.8 }, 9: { ccd: 6.8223, cc: 263.35 } },
    },
  },
  liquid_bulk: {
    name: "Granel Líquido",
    tables: {
      A: { 2: { ccd: 4.1796, cc: 471.98 }, 3: { ccd: 5.3511, cc: 569.57 }, 4: { ccd: 6.1019, cc: 621.52 }, 5: { ccd: 7.0226, cc: 693.08 }, 6: { ccd: 7.7372, cc: 709.72 }, 7: { ccd: 8.37, cc: 840.5 }, 9: { ccd: 9.5909, cc: 934.76 } },
      B: { 4: { ccd: 5.4189, cc: 533.4 }, 5: { ccd: 6.1551, cc: 594.62 }, 6: { ccd: 6.8514, cc: 608.99 }, 7: { ccd: 7.2832, cc: 720.31 }, 9: { ccd: 8.103, cc: 773.22 } },
      C: { 2: { ccd: 3.535, cc: 176.84 }, 3: { ccd: 4.5028, cc: 201.78 }, 4: { ccd: 5.1771, cc: 220.31 }, 5: { ccd: 5.931, cc: 235.73 }, 6: { ccd: 6.6068, cc: 239.32 }, 7: { ccd: 6.9785, cc: 274.7 }, 9: { ccd: 7.9988, cc: 298.16 } },
      D: { 4: { ccd: 4.6994, cc: 201.32 }, 5: { ccd: 5.2929, cc: 214.52 }, 6: { ccd: 5.9558, cc: 217.61 }, 7: { ccd: 6.1718, cc: 248.8 }, 9: { ccd: 6.8874, cc: 263.35 } },
    },
  },
  refrigerated: {
    name: "Frigorificada ou Aquecida",
    tables: {
      A: { 2: { ccd: 4.8234, cc: 520.07 }, 3: { ccd: 6.1659, cc: 623.27 }, 4: { ccd: 7.0345, cc: 686.63 }, 5: { ccd: 8.0623, cc: 757.98 }, 6: { ccd: 8.8911, cc: 772.35 }, 7: { ccd: 9.8134, cc: 982.76 }, 9: { ccd: 11.1479, cc: 1067.06 } },
      B: { 4: { ccd: 6.2988, cc: 584.04 }, 5: { ccd: 7.1428, cc: 645.26 }, 6: { ccd: 7.9617, cc: 659.62 }, 7: { ccd: 8.4117, cc: 775.96 }, 9: { ccd: 9.3892, cc: 831.06 } },
      C: { 2: { ccd: 4.1786, cc: 205.65 }, 3: { ccd: 5.3115, cc: 232.97 }, 4: { ccd: 6.0901, cc: 256.16 }, 5: { ccd: 6.9516, cc: 271.54 }, 6: { ccd: 7.747, cc: 274.63 }, 7: { ccd: 8.2358, cc: 329.34 }, 9: { ccd: 9.3985, cc: 351.6 } },
      D: { 4: { ccd: 5.5936, cc: 234.06 }, 5: { ccd: 6.2949, cc: 247.25 }, 6: { ccd: 7.0803, cc: 250.34 }, 7: { ccd: 7.316, cc: 284.78 }, 9: { ccd: 8.1899, cc: 300.75 } },
    },
  },
  containerized: {
    name: "Conteinerizada",
    tables: {
      A: { 3: { ccd: 5.2282, cc: 544.75 }, 4: { ccd: 5.8755, cc: 577.15 }, 5: { ccd: 6.791, cc: 647.29 }, 6: { ccd: 7.4986, cc: 662.01 }, 7: { ccd: 8.2292, cc: 819.69 }, 9: { ccd: 9.3486, cc: 886.05 } },
      B: { 4: { ccd: 5.3538, cc: 533.4 }, 5: { ccd: 6.09, cc: 594.62 }, 6: { ccd: 6.7863, cc: 608.99 }, 7: { ccd: 7.2181, cc: 720.31 }, 9: { ccd: 8.0379, cc: 773.22 } },
      C: { 3: { ccd: 4.4378, cc: 196.43 }, 4: { ccd: 5.054, cc: 210.75 }, 5: { ccd: 5.8061, cc: 225.87 }, 6: { ccd: 6.4794, cc: 229.04 }, 7: { ccd: 6.8862, cc: 270.22 }, 9: { ccd: 7.8701, cc: 287.67 } },
      D: { 4: { ccd: 4.6343, cc: 201.32 }, 5: { ccd: 5.2278, cc: 214.52 }, 6: { ccd: 5.8907, cc: 217.61 }, 7: { ccd: 6.1067, cc: 248.8 }, 9: { ccd: 6.8223, cc: 263.35 } },
    },
  },
  neobulk: {
    name: "Neogranel",
    tables: {
      A: { 2: { ccd: 3.6743, cc: 451.84 }, 3: { ccd: 5.2162, cc: 541.44 }, 4: { ccd: 5.9453, cc: 596.35 }, 5: { ccd: 6.8284, cc: 657.56 }, 6: { ccd: 7.5347, cc: 671.93 }, 7: { ccd: 8.2727, cc: 831.66 }, 9: { ccd: 9.4114, cc: 903.32 } },
      B: { 4: { ccd: 5.3538, cc: 533.4 }, 5: { ccd: 6.09, cc: 594.62 }, 6: { ccd: 6.7863, cc: 608.99 }, 7: { ccd: 7.2181, cc: 720.31 }, 9: { ccd: 8.0379, cc: 773.22 } },
      C: { 2: { ccd: 3.0767, cc: 172.5 }, 3: { ccd: 4.4335, cc: 195.72 }, 4: { ccd: 5.0791, cc: 214.89 }, 5: { ccd: 5.8195, cc: 228.08 }, 6: { ccd: 6.4924, cc: 231.17 }, 7: { ccd: 6.9018, cc: 272.8 }, 9: { ccd: 7.8926, cc: 291.39 } },
      D: { 4: { ccd: 4.6343, cc: 201.32 }, 5: { ccd: 5.2278, cc: 214.52 }, 6: { ccd: 5.8907, cc: 217.61 }, 7: { ccd: 6.1067, cc: 248.8 }, 9: { ccd: 6.8223, cc: 263.35 } },
    },
  },
  hazardous_solid_bulk: {
    name: "Perigosa (granel sólido)",
    tables: {
      A: { 2: { ccd: 4.8756, cc: 608.79 }, 3: { ccd: 6.0354, cc: 703.16 }, 4: { ccd: 6.7644, cc: 753.03 }, 5: { ccd: 7.6715, cc: 820.86 }, 6: { ccd: 8.3808, cc: 836.04 }, 7: { ccd: 9.0666, cc: 981.39 }, 9: { ccd: 10.2747, cc: 1072.15 } },
      B: { 4: { ccd: 6.1705, cc: 689.44 }, 5: { ccd: 6.9067, cc: 750.65 }, 6: { ccd: 7.603, cc: 765.02 }, 7: { ccd: 8.053, cc: 881.36 }, 9: { ccd: 8.8808, cc: 936.46 } },
      C: { 2: { ccd: 4.0241, cc: 224.77 }, 3: { ccd: 4.9948, cc: 250.19 }, 4: { ccd: 5.6653, cc: 270.47 }, 5: { ccd: 6.4144, cc: 285.09 }, 6: { ccd: 7.0883, cc: 288.36 }, 7: { ccd: 7.4921, cc: 329.05 }, 9: { ccd: 8.5135, cc: 352.7 } },
      D: { 4: { ccd: 5.2197, cc: 256.77 }, 5: { ccd: 5.8131, cc: 269.96 }, 6: { ccd: 6.476, cc: 273.05 }, 7: { ccd: 6.7117, cc: 307.49 }, 9: { ccd: 7.4359, cc: 323.46 } },
    },
  },
  hazardous_liquid_bulk: {
    name: "Perigosa (granel líquido)",
    tables: {
      A: { 2: { ccd: 4.9621, cc: 632.58 }, 3: { ccd: 6.1436, cc: 732.9 }, 4: { ccd: 6.8986, cc: 789.96 }, 5: { ccd: 7.8193, cc: 861.51 }, 6: { ccd: 8.5339, cc: 878.16 }, 7: { ccd: 9.1849, cc: 1013.95 }, 9: { ccd: 10.4138, cc: 1110.41 } },
      B: { 4: { ccd: 6.2156, cc: 701.84 }, 5: { ccd: 6.9518, cc: 763.06 }, 6: { ccd: 7.6481, cc: 777.43 }, 7: { ccd: 8.0981, cc: 893.76 }, 9: { ccd: 8.9259, cc: 948.87 } },
      C: { 2: { ccd: 4.0551, cc: 229.89 }, 3: { ccd: 5.0336, cc: 256.6 }, 4: { ccd: 5.7135, cc: 278.43 }, 5: { ccd: 6.4674, cc: 293.85 }, 6: { ccd: 7.1433, cc: 297.43 }, 7: { ccd: 7.5346, cc: 336.06 }, 9: { ccd: 8.5635, cc: 360.94 } },
      D: { 4: { ccd: 5.2359, cc: 259.44 }, 5: { ccd: 5.8293, cc: 272.63 }, 6: { ccd: 6.4922, cc: 275.73 }, 7: { ccd: 6.7279, cc: 310.16 }, 9: { ccd: 7.4521, cc: 326.13 } },
    },
  },
  hazardous_refrigerated: {
    name: "Perigosa (frigorificada ou aquecida)",
    tables: {
      A: { 2: { ccd: 5.4315, cc: 630.88 }, 3: { ccd: 6.7869, cc: 737.63 }, 4: { ccd: 7.6718, cc: 807.63 }, 5: { ccd: 8.6996, cc: 878.98 }, 6: { ccd: 9.5284, cc: 893.35 }, 7: { ccd: 10.4745, cc: 1110.28 }, 9: { ccd: 11.8192, cc: 1197.43 } },
      B: { 4: { ccd: 6.9361, cc: 705.04 }, 5: { ccd: 7.7801, cc: 766.25 }, 6: { ccd: 8.599, cc: 780.62 }, 7: { ccd: 9.0727, cc: 903.48 }, 9: { ccd: 10.0606, cc: 961.43 } },
      C: { 2: { ccd: 4.6738, cc: 253.51 }, 3: { ccd: 5.8205, cc: 283.12 }, 4: { ccd: 6.6174, cc: 310.6 }, 5: { ccd: 7.4789, cc: 325.98 }, 6: { ccd: 8.2743, cc: 329.07 }, 7: { ccd: 8.7886, cc: 388 }, 9: { ccd: 9.9625, cc: 412.1 } },
      D: { 4: { ccd: 6.1208, cc: 288.5 }, 5: { ccd: 6.8222, cc: 301.69 }, 6: { ccd: 7.6076, cc: 304.78 }, 7: { ccd: 7.8688, cc: 343.44 }, 9: { ccd: 8.7539, cc: 361.25 } },
    },
  },
  hazardous_containerized: {
    name: "Perigosa (conteinerizada)",
    tables: {
      A: { 3: { ccd: 5.6126, cc: 645.45 }, 4: { ccd: 6.2966, cc: 682.95 }, 5: { ccd: 7.2121, cc: 753.1 }, 6: { ccd: 7.9198, cc: 767.81 }, 7: { ccd: 8.6686, cc: 930.51 }, 9: { ccd: 9.796, cc: 999.06 } },
      B: { 4: { ccd: 5.7749, cc: 639.21 }, 5: { ccd: 6.5111, cc: 700.42 }, 6: { ccd: 7.2074, cc: 714.79 }, 7: { ccd: 7.6574, cc: 831.13 }, 9: { ccd: 8.4853, cc: 886.23 } },
      C: { 3: { ccd: 4.7065, cc: 237.75 }, 4: { ccd: 5.3608, cc: 255.37 }, 5: { ccd: 6.1129, cc: 270.49 }, 6: { ccd: 6.7862, cc: 273.66 }, 7: { ccd: 7.2127, cc: 318.08 }, 9: { ccd: 8.2051, cc: 336.95 } },
      D: { 4: { ccd: 4.9411, cc: 245.95 }, 5: { ccd: 5.5346, cc: 259.14 }, 6: { ccd: 6.1975, cc: 262.23 }, 7: { ccd: 6.4332, cc: 296.67 }, 9: { ccd: 7.1574, cc: 312.64 } },
    },
  },
  hazardous: {
    name: "Perigosa (carga geral)",
    tables: {
      A: { 2: { ccd: 4.4482, cc: 549.81 }, 3: { ccd: 5.6021, cc: 642.55 }, 4: { ccd: 6.3392, cc: 694.66 }, 5: { ccd: 7.2495, cc: 763.36 }, 6: { ccd: 7.9558, cc: 777.73 }, 7: { ccd: 8.7121, cc: 942.48 }, 9: { ccd: 9.8588, cc: 1016.33 } },
      B: { 4: { ccd: 5.7749, cc: 639.21 }, 5: { ccd: 6.5111, cc: 700.42 }, 6: { ccd: 7.2074, cc: 714.79 }, 7: { ccd: 7.6574, cc: 831.13 }, 9: { ccd: 8.4853, cc: 886.23 } },
      C: { 2: { ccd: 3.7341, cc: 212.06 }, 3: { ccd: 4.7027, cc: 237.13 }, 4: { ccd: 5.3761, cc: 257.89 }, 5: { ccd: 6.1263, cc: 272.7 }, 6: { ccd: 6.7992, cc: 275.79 }, 7: { ccd: 7.2283, cc: 320.66 }, 9: { ccd: 8.2277, cc: 340.67 } },
      D: { 4: { ccd: 4.9411, cc: 245.95 }, 5: { ccd: 5.5346, cc: 259.14 }, 6: { ccd: 6.1975, cc: 262.23 }, 7: { ccd: 6.4332, cc: 296.67 }, 9: { ccd: 7.1574, cc: 312.64 } },
    },
  },
  pressurized: {
    name: "Granel Pressurizada",
    tables: {
      A: { 5: { ccd: 7.1929, cc: 757.81 }, 6: { ccd: 7.9452, cc: 784.82 }, 9: { ccd: 9.9531, cc: 1052.26 } },
      B: { 5: { ccd: 6.09, cc: 594.62 }, 6: { ccd: 6.7863, cc: 608.99 }, 9: { ccd: 8.0379, cc: 773.22 } },
      C: { 5: { ccd: 5.9504, cc: 249.68 }, 6: { ccd: 6.6398, cc: 255.5 }, 9: { ccd: 8.0871, cc: 323.48 } },
      D: { 5: { ccd: 5.2278, cc: 214.52 }, 6: { ccd: 5.8907, cc: 217.61 }, 9: { ccd: 6.8223, cc: 263.35 } },
    },
  },
} as const satisfies Record<string, AnttCargoInfo>;

export type AnttOfficialCargoType = keyof typeof ANTT_CARGO_TYPES;

/** Coeficiente oficial ou undefined quando a combinação não existe na tabela. */
export function getAnttCoefficient(
  cargo: AnttOfficialCargoType,
  table: AnttTableId,
  axles: number
): AnttCoefficient | undefined {
  const byAxles = ANTT_CARGO_TYPES[cargo].tables[table] as Partial<
    Record<number, AnttCoefficient>
  >;
  return byAxles[axles];
}

/** Eixos com coeficiente oficial para o tipo de carga na tabela. */
export function availableAxles(
  cargo: AnttOfficialCargoType,
  table: AnttTableId
): number[] {
  return Object.keys(ANTT_CARGO_TYPES[cargo].tables[table])
    .map(Number)
    .sort((a, b) => a - b);
}

// ---------------------------------------------------------------------------
// Compatibilidade: subconjunto da Tabela A usado pela calculadora ANTT.
// ---------------------------------------------------------------------------
export const ANTT_COEFFICIENTS: Record<
  string,
  { name: string; byAxles: Record<number, AnttCoefficient> }
> = {
  general: { name: "Carga Geral", byAxles: ANTT_CARGO_TYPES.general.tables.A as Record<number, AnttCoefficient> },
  solid_bulk: { name: "Granel Sólido", byAxles: ANTT_CARGO_TYPES.solid_bulk.tables.A as Record<number, AnttCoefficient> },
  liquid_bulk: { name: "Granel Líquido", byAxles: ANTT_CARGO_TYPES.liquid_bulk.tables.A as Record<number, AnttCoefficient> },
  refrigerated: { name: "Frigorificada ou Aquecida", byAxles: ANTT_CARGO_TYPES.refrigerated.tables.A as Record<number, AnttCoefficient> },
  hazardous: { name: "Perigosa (Carga Geral)", byAxles: ANTT_CARGO_TYPES.hazardous.tables.A as Record<number, AnttCoefficient> },
};

export type AnttCargoType = keyof typeof ANTT_COEFFICIENTS;

