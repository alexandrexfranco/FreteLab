"use client";

import { useState } from "react";
import PrintReportTemplate from "../shared/PrintReportTemplate";

// Coeficientes oficiais da Tabela A (carga lotação, composição completa)
// Anexo II da Resolução ANTT nº 5.867/2020, reajustados pela
// Portaria SUROC nº 22/2026 (vigente desde 30/09/2026).
// CCD = R$/km (deslocamento) · CC = R$/viagem (carga e descarga)
// Piso mínimo = distância × CCD + CC
const COEFFICIENTS: Record<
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

export default function AnttCalculator() {
  const [cargoType, setCargoType] = useState<keyof typeof COEFFICIENTS>("general");
  const [axles, setAxles] = useState<number>(3);
  const [distance, setDistance] = useState<number>(450);

  const coef = COEFFICIENTS[cargoType].byAxles[axles];
  const loadingCost = coef.cc;
  const runningCost = distance * coef.ccd;
  const minFreight = loadingCost + runningCost;

  return (
    <>
      {/* On-Screen Interactive Calculator */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 no-print">
        <div className="space-y-6">
          <div>
            <label htmlFor="cargoType" className="block text-sm font-semibold text-slate-700 mb-2">
              Tipo de Carga
            </label>
            <select
              id="cargoType"
              value={cargoType}
              onChange={(e) => setCargoType(e.target.value as keyof typeof COEFFICIENTS)}
              className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-slate-800 bg-white"
            >
              {Object.entries(COEFFICIENTS).map(([key, val]) => (
                <option key={key} value={key}>
                  {val.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="axles" className="block text-sm font-semibold text-slate-700 mb-2">
              Configuração de Eixos (Categoria do Caminhão): {axles} eixos
            </label>
            <select
              id="axles"
              value={axles}
              onChange={(e) => setAxles(Number(e.target.value))}
              className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-slate-800 bg-white"
            >
              <option value={2}>2 Eixos (Caminhão ¾ / VUC)</option>
              <option value={3}>3 Eixos (Caminhão Truck)</option>
              <option value={4}>4 Eixos (Truck Articulado)</option>
              <option value={5}>5 Eixos (Carreta Simples)</option>
              <option value={6}>6 Eixos (Carreta LS)</option>
              <option value={7}>7 Eixos (Bitrem)</option>
              <option value={9}>9 Eixos (Rodotrem)</option>
            </select>
          </div>

          <div>
            <label htmlFor="distance" className="block text-sm font-semibold text-slate-700 mb-2">
              Distância da Rota: {distance} km
            </label>
            <input
              id="distance"
              type="range"
              min="10"
              max="3000"
              step="10"
              value={distance}
              onChange={(e) => setDistance(Number(e.target.value))}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-primary"
            />
            <div className="flex justify-between text-xs text-slate-400 mt-1">
              <span>10 km</span>
              <span>3.000 km</span>
            </div>
          </div>
        </div>

        <div className="bg-slate-900 text-white p-6 rounded-xl border border-slate-800 flex flex-col justify-between">
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <span className="text-slate-400 text-xs font-semibold uppercase tracking-wider block">
                  CC — Carga e Descarga
                </span>
                <span className="text-lg font-bold">
                  R$ {loadingCost.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </span>
              </div>
              <div className="border-l border-slate-800 pl-4">
                <span className="text-slate-400 text-xs font-semibold uppercase tracking-wider block">
                  CCD — Deslocamento
                </span>
                <span className="text-lg font-bold">
                  R$ {runningCost.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </span>
              </div>
            </div>

            <div>
              <span className="text-secondary text-xs font-semibold uppercase tracking-wider block mb-1">
                Piso Mínimo Obrigatório ANTT
              </span>
              <div className="text-4xl font-extrabold text-white">
                R$ {minFreight.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </div>
              <span className="text-[10px] text-slate-400 mt-2 block leading-normal">
                (Tabela A da ANTT, Portaria SUROC nº 22/2026, vigente desde 30/09/2026. Pedágio e retorno vazio não incluídos.)
              </span>
            </div>
          </div>

          <button
            onClick={() => {
              if (typeof window !== "undefined") {
                window.print();
              }
            }}
            className="mt-8 w-full bg-primary hover:bg-primary-hover text-white font-bold py-3 px-4 rounded-lg transition-colors flex items-center justify-center gap-2 cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary"
          >
            Imprimir Relatório
          </button>
        </div>
      </div>

      {/* Print-Only Template */}
      <PrintReportTemplate
        reportTitle="Cálculo de Referência de Piso Mínimo ANTT"
        parameters={[
          { label: "Categoria da Carga Comercial", value: COEFFICIENTS[cargoType].name },
          { label: "Configuração de Eixos", value: `${axles} Eixos` },
          { label: "Distância Total Percorrida", value: `${distance} km` },
        ]}
        results={[
          {
            label: "Coeficiente de Carga e Descarga (Custo Fixo)",
            value: `R$ ${loadingCost.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}`,
          },
          {
            label: "Coeficiente de Deslocamento (Custo Variável)",
            value: `R$ ${runningCost.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}`,
          },
          {
            label: "VALOR DO PISO MÍNIMO DO FRETE (ANTT)",
            value: `R$ ${minFreight.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}`,
            isHighlight: true,
          },
        ]}
      />
    </>
  );
}
