// Coeficientes oficiais da Tabela A (carga lotação, composição completa)
// Anexo II da Resolução ANTT nº 5.867/2020, reajustados pela
// Portaria SUROC nº 22/2026 (vigente desde 30/09/2026).
// CCD = R$/km (deslocamento) · CC = R$/viagem (carga e descarga)
// Piso mínimo = distância × CCD + CC
export const ANTT_COEFFICIENTS: Record<
  string,
  { name: string; byAxles: Record<number, { ccd: number; cc: number }> }
> = {
  general: {
    name: "Carga Geral",
    byAxles: {
      2: { ccd: 4.0738, cc: 451.84 }, 3: { ccd: 5.2177, cc: 541.86 },
      4: { ccd: 5.918, cc: 588.86 }, 5: { ccd: 6.8284, cc: 657.56 },
      6: { ccd: 7.5347, cc: 671.93 }, 7: { ccd: 8.2727, cc: 831.66 },
      9: { ccd: 9.4114, cc: 903.32 },
    },
  },
  solid_bulk: {
    name: "Granel Sólido",
    byAxles: {
      2: { ccd: 4.1056, cc: 460.59 }, 3: { ccd: 5.2555, cc: 552.24 },
      4: { ccd: 5.9476, cc: 597.0 }, 5: { ccd: 6.8548, cc: 664.83 },
      6: { ccd: 7.5641, cc: 680.01 }, 7: { ccd: 8.2316, cc: 820.34 },
      9: { ccd: 9.4318, cc: 908.91 },
    },
  },
  liquid_bulk: {
    name: "Granel Líquido",
    byAxles: {
      2: { ccd: 4.1796, cc: 471.98 }, 3: { ccd: 5.3511, cc: 569.57 },
      4: { ccd: 6.1019, cc: 621.52 }, 5: { ccd: 7.0226, cc: 693.08 },
      6: { ccd: 7.7372, cc: 709.72 }, 7: { ccd: 8.37, cc: 840.5 },
      9: { ccd: 9.5909, cc: 934.76 },
    },
  },
  refrigerated: {
    name: "Frigorificada ou Aquecida",
    byAxles: {
      2: { ccd: 4.8234, cc: 520.07 }, 3: { ccd: 6.1659, cc: 623.27 },
      4: { ccd: 7.0345, cc: 686.63 }, 5: { ccd: 8.0623, cc: 757.98 },
      6: { ccd: 8.8911, cc: 772.35 }, 7: { ccd: 9.8134, cc: 982.76 },
      9: { ccd: 11.1479, cc: 1067.06 },
    },
  },
  hazardous: {
    name: "Perigosa (Carga Geral)",
    byAxles: {
      2: { ccd: 4.4482, cc: 549.81 }, 3: { ccd: 5.6021, cc: 642.55 },
      4: { ccd: 6.3392, cc: 694.66 }, 5: { ccd: 7.2495, cc: 763.36 },
      6: { ccd: 7.9558, cc: 777.73 }, 7: { ccd: 8.7121, cc: 942.48 },
      9: { ccd: 9.8588, cc: 1016.33 },
    },
  },
};

export type AnttCargoType = keyof typeof ANTT_COEFFICIENTS;
