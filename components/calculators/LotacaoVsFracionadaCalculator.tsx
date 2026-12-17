"use client";

import { useState, useMemo } from "react";
import PrintReportTemplate from "../shared/PrintReportTemplate";

interface VehicleOption {
  id: string;
  name: string;
  category: string;
  maxWeightKg: number;
  maxVolumeM3: number;
  maxPallets: number;
  baseKmRate: number;
  axles: number;
}

const VEHICLES: VehicleOption[] = [
  {
    id: "fiorino_van",
    name: "Fiorino / Van Utilitária",
    category: "Leve Urbano",
    maxWeightKg: 1000,
    maxVolumeM3: 6,
    maxPallets: 2,
    baseKmRate: 2.2,
    axles: 2,
  },
  {
    id: "vuc_34",
    name: "VUC / Caminhão 3/4",
    category: "Médio Urbano/Regional",
    maxWeightKg: 3500,
    maxVolumeM3: 18,
    maxPallets: 6,
    baseKmRate: 3.4,
    axles: 2,
  },
  {
    id: "toco",
    name: "Caminhão Toco (Semipesado)",
    category: "Intermunicipal",
    maxWeightKg: 6000,
    maxVolumeM3: 32,
    maxPallets: 10,
    baseKmRate: 4.2,
    axles: 2,
  },
  {
    id: "truck",
    name: "Caminhão Truck (Pesado)",
    category: "Interestadual",
    maxWeightKg: 14000,
    maxVolumeM3: 48,
    maxPallets: 14,
    baseKmRate: 5.6,
    axles: 3,
  },
  {
    id: "carreta",
    name: "Carreta Baú 28/30 Paletes",
    category: "Lotação Pesada",
    maxWeightKg: 26000,
    maxVolumeM3: 95,
    maxPallets: 28,
    baseKmRate: 7.8,
    axles: 6,
  },
];

export default function LotacaoVsFracionadaCalculator() {
  // Parâmetros da Carga do Embarcador
  const [distanceKm, setDistanceKm] = useState<number>(650);
  const [cargoWeightKg, setCargoWeightKg] = useState<number>(3200);
  const [cargoVolumeM3, setCargoVolumeM3] = useState<number>(12);
  const [palletCount, setPalletCount] = useState<number>(5);
  const [invoiceValue, setInvoiceValue] = useState<number>(45000); // R$ valor da nota fiscal
  const [manualVehicleId, setManualVehicleId] = useState<string>("auto");

  // Tarifas de Mercado Fracionado (LTL)
  const [ltlRatePerKg, setLtlRatePerKg] = useState<number>(0.85); // R$/kg base para a distância
  const [ltlDispatchFee, setLtlDispatchFee] = useState<number>(65); // Taxa de despacho/coleta fixa
  const [ltlGrisAdValoremPercent, setLtlGrisAdValoremPercent] = useState<number>(0.65); // GRIS + Ad-Valorem %

  const calculations = useMemo(() => {
    // 1. CUBAGEM E PESO TRIBUTÁVEL FRACIONADO (LTL)
    // Padrão rodoviário: 300 kg por m³
    const cubedWeightLtl = cargoVolumeM3 * 300;
    const taxableWeightLtl = Math.max(cargoWeightKg, cubedWeightLtl);
    const isCubedAppliedLtl = cubedWeightLtl > cargoWeightKg;

    // Componentes de custo do Fracionado (LTL)
    const ltlWeightFreight = taxableWeightLtl * ltlRatePerKg;
    const ltlInsuranceAndGris = (invoiceValue * ltlGrisAdValoremPercent) / 100;
    const ltlTollEstimate = (distanceKm / 100) * 12.5; // pedágio rateado e embutido na tarifa fracionada (sem vale-pedágio obrigatório com vários embarcadores)
    const totalLtlCost = ltlWeightFreight + ltlDispatchFee + ltlInsuranceAndGris + ltlTollEstimate;
    const ltlUnitCostPerKg = totalLtlCost / Math.max(1, cargoWeightKg);
    const ltlDeliveryDaysEstimate = `${Math.round(distanceKm / 160) + 2} a ${Math.round(distanceKm / 160) + 4} dias úteis`;

    // 2. SELEÇÃO DO VEÍCULO DEDICADO IDEAL (FTL)
    let selectedVehicle: VehicleOption;
    if (manualVehicleId !== "auto") {
      selectedVehicle = VEHICLES.find((v) => v.id === manualVehicleId) || VEHICLES[1];
    } else {
      // Seleção automática pelo veículo mais econômico que comporte o peso, volume e paletes
      const suitable = VEHICLES.filter(
        (v) =>
          v.maxWeightKg >= cargoWeightKg &&
          v.maxVolumeM3 >= cargoVolumeM3 &&
          v.maxPallets >= palletCount
      );
      selectedVehicle = suitable.length > 0 ? suitable[0] : VEHICLES[VEHICLES.length - 1];
    }

    // Ocupação percentual do veículo dedicado
    const weightOccupancy = (cargoWeightKg / selectedVehicle.maxWeightKg) * 100;
    const volumeOccupancy = (cargoVolumeM3 / selectedVehicle.maxVolumeM3) * 100;
    const palletOccupancy = (palletCount / selectedVehicle.maxPallets) * 100;
    const limitingOccupancyFactor = Math.max(weightOccupancy, volumeOccupancy, palletOccupancy);

    // Componentes de custo da Carga Lotação (FTL)
    const ftlRunningCost = distanceKm * selectedVehicle.baseKmRate;
    // Na lotação, o pedágio NÃO integra o frete: é vale-pedágio antecipado pelo
    // contratante, separado do frete (Lei nº 10.209/2001). Ele entra no desembolso
    // total do contratante como linha separada, para a comparação ser justa com o
    // fracionado (onde o pedágio vai rateado dentro da tarifa).
    const ftlTollCost = (distanceKm / 100) * (selectedVehicle.axles * 12);
    const ftlInsuranceDirect = (invoiceValue * 0.0025); // apólice RCTR-C dedicada averbada direta
    const ftlFreightCost = ftlRunningCost + ftlInsuranceDirect; // frete sem pedágio
    const totalFtlCost = ftlFreightCost + ftlTollCost; // desembolso total: frete + vale-pedágio separado
    const ftlUnitCostPerKg = totalFtlCost / Math.max(1, cargoWeightKg);
    const ftlDeliveryDaysEstimate = `${Math.max(1, Math.round(distanceKm / 550))} a ${Math.max(1, Math.round(distanceKm / 450))} dia(s) útil`;

    // 3. ANÁLISE COMPARATIVA E PONTO DE EQUILÍBRIO (BREAK-EVEN)
    const costDifference = Math.abs(totalLtlCost - totalFtlCost);
    const percentDifference = (costDifference / Math.max(totalLtlCost, totalFtlCost)) * 100;
    const isFtlCheaper = totalFtlCost < totalLtlCost;

    // Ponto aproximado de equilíbrio de peso onde o FTL empata com o LTL para a mesma cubagem
    const breakEvenWeightKg = Math.round(totalFtlCost / Math.max(0.1, ltlRatePerKg * 1.15));

    // Veredito Técnico
    let recommendationTitle = "";
    let recommendationDescription = "";

    if (isFtlCheaper) {
      recommendationTitle = "🚀 Fechar Veículo Dedicado (Lotação / FTL)";
      recommendationDescription = `Sua carga já atingiu escala suficiente para compensar o frete exclusivo! Contratar o veículo dedicado (${selectedVehicle.name}) é R$ ${costDifference.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} mais barato (${percentDifference.toFixed(1)}% de economia), entrega em ${ftlDeliveryDaysEstimate} (sem paradas em centros de distribuição) e com risco praticamente zero de avarias.`;
    } else if (percentDifference < 18) {
      recommendationTitle = "⚖ Empate Técnico: Dedicado Oferece Mais Valor";
      recommendationDescription = `A diferença financeira é de apenas R$ ${costDifference.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} a mais para o veículo exclusivo (${selectedVehicle.name}). Como o frete dedicado reduz o prazo de ${ltlDeliveryDaysEstimate} para apenas ${ftlDeliveryDaysEstimate} e não sofre múltiplos transbordos, a segurança e a agilidade compensam amplamente esse pequeno acréscimo.`;
    } else {
      recommendationTitle = "📦 Despachar como Fracionado (LTL)";
      recommendationDescription = `Para o volume atual (${cargoWeightKg.toLocaleString("pt-BR")} kg e ${cargoVolumeM3} m³), o frete fracionado é mais vantajoso, economizando R$ ${costDifference.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}. Você só pagará pelo espaço efetivamente utilizado no caminhão compartilhado.`;
    }

    return {
      taxableWeightLtl,
      isCubedAppliedLtl,
      ltlTollEstimate,
      ftlFreightCost,
      ftlTollCost,
      totalLtlCost,
      ltlUnitCostPerKg,
      ltlDeliveryDaysEstimate,
      selectedVehicle,
      limitingOccupancyFactor,
      totalFtlCost,
      ftlUnitCostPerKg,
      ftlDeliveryDaysEstimate,
      costDifference,
      percentDifference,
      isFtlCheaper,
      breakEvenWeightKg,
      recommendationTitle,
      recommendationDescription,
    };
  }, [
    distanceKm,
    cargoWeightKg,
    cargoVolumeM3,
    palletCount,
    invoiceValue,
    manualVehicleId,
    ltlRatePerKg,
    ltlDispatchFee,
    ltlGrisAdValoremPercent,
  ]);

  return (
    <>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 no-print">
        {/* COLUNA ESQUERDA: PARÂMETROS E FORMULÁRIO (5 COLUNAS) */}
        <div className="lg:col-span-5 space-y-6">
          {/* Card 1: Perfil da Carga do Embarcador */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm space-y-4">
            <div className="flex items-center gap-2 text-slate-900 font-bold text-sm">
              <span className="w-2.5 h-2.5 bg-secondary rounded-full"></span>
              Dados da Carga e Rota
            </div>

            <div>
              <label htmlFor="distanceKm" className="block text-xs font-semibold text-slate-700 mb-1">
                Distância da Viagem: {distanceKm} km
              </label>
              <input
                id="distanceKm"
                type="range"
                min="50"
                max="3000"
                step="25"
                value={distanceKm}
                onChange={(e) => setDistanceKm(Number(e.target.value))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-secondary"
              />
              <div className="flex justify-between text-[11px] text-slate-400 mt-1">
                <span>50 km</span>
                <span>3.000 km</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="cargoWeight" className="block text-xs font-semibold text-slate-700 mb-1">
                  Peso Total da Carga (kg)
                </label>
                <input
                  id="cargoWeight"
                  type="number"
                  step="50"
                  min="50"
                  max="30000"
                  value={cargoWeightKg}
                  onChange={(e) => setCargoWeightKg(Math.max(1, Number(e.target.value)))}
                  className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary/20 focus:border-secondary text-slate-800 bg-white"
                />
              </div>

              <div>
                <label htmlFor="cargoVolume" className="block text-xs font-semibold text-slate-700 mb-1">
                  Volume Total (m³)
                </label>
                <input
                  id="cargoVolume"
                  type="number"
                  step="0.5"
                  min="0.2"
                  max="100"
                  value={cargoVolumeM3}
                  onChange={(e) => setCargoVolumeM3(Math.max(0.1, Number(e.target.value)))}
                  className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary/20 focus:border-secondary text-slate-800 bg-white"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="palletCount" className="block text-xs font-semibold text-slate-700 mb-1">
                  Qtd de Paletes (PBR)
                </label>
                <input
                  id="palletCount"
                  type="number"
                  min="0"
                  max="32"
                  value={palletCount}
                  onChange={(e) => setPalletCount(Math.max(0, Number(e.target.value)))}
                  className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg text-slate-800"
                />
              </div>

              <div>
                <label htmlFor="invoiceValue" className="block text-xs font-semibold text-slate-700 mb-1">
                  Valor da NF (R$)
                </label>
                <input
                  id="invoiceValue"
                  type="number"
                  step="500"
                  min="100"
                  value={invoiceValue}
                  onChange={(e) => setInvoiceValue(Math.max(0, Number(e.target.value)))}
                  className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg text-slate-800"
                />
              </div>
            </div>
          </div>

          {/* Card 2: Seleção de Veículo Dedicado e Parâmetros LTL */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm space-y-4">
            <span className="text-slate-900 font-bold text-sm flex items-center gap-2">
              <span className="w-2.5 h-2.5 bg-blue-600 rounded-full"></span>
              Tipo de Veículo Dedicado
            </span>

            <div>
              <label htmlFor="vehicleSelect" className="block text-xs font-semibold text-slate-700 mb-1">
                Veículo Dedicado (FTL) a Comparar
              </label>
              <select
                id="vehicleSelect"
                value={manualVehicleId}
                onChange={(e) => setManualVehicleId(e.target.value)}
                className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 text-slate-800 bg-slate-50/50 font-medium"
              >
                <option value="auto">⚡ Automático: Veículo Mais Adequado à Carga</option>
                {VEHICLES.map((v) => (
                  <option key={v.id} value={v.id}>
                    {v.name} (Até {v.maxWeightKg.toLocaleString()} kg | {v.maxVolumeM3} m³ | {v.maxPallets} paletes)
                  </option>
                ))}
              </select>
            </div>

            <div className="pt-2 border-t border-slate-100">
              <span className="text-[11px] font-semibold text-slate-600 block mb-2">
                Ajuste Tarifário Fracionado (LTL):
              </span>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="ltlRate" className="block text-[10px] text-slate-500 mb-0.5">
                    Tarifa Base por kg (R$/kg)
                  </label>
                  <input
                    id="ltlRate"
                    type="number"
                    step="0.05"
                    min="0.2"
                    value={ltlRatePerKg}
                    onChange={(e) => setLtlRatePerKg(Math.max(0.1, Number(e.target.value)))}
                    className="w-full px-2.5 py-1.5 text-xs border border-slate-200 rounded-lg text-slate-800"
                  />
                </div>
                <div>
                  <label htmlFor="ltlGris" className="block text-[10px] text-slate-500 mb-0.5">
                    GRIS + Ad-Valorem (%)
                  </label>
                  <input
                    id="ltlGris"
                    type="number"
                    step="0.05"
                    min="0.1"
                    value={ltlGrisAdValoremPercent}
                    onChange={(e) => setLtlGrisAdValoremPercent(Math.max(0, Number(e.target.value)))}
                    className="w-full px-2.5 py-1.5 text-xs border border-slate-200 rounded-lg text-slate-800"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* COLUNA DIREITA: RESULTADOS, COMPARATIVO LADO A LADO E VEREDITO (7 COLUNAS) */}
        <div className="lg:col-span-7 space-y-6">
          {/* Card 1: VEREDITO ESTRATÉGICO FRETE LAB */}
          <div
            className={`p-6 rounded-2xl border shadow-md transition-all ${
              calculations.isFtlCheaper
                ? "bg-slate-900 border-emerald-500/40 text-white"
                : "bg-slate-900 border-blue-500/40 text-white"
            }`}
          >
            <div className="flex items-center justify-between gap-3 mb-2">
              <span className="text-secondary text-xs uppercase font-extrabold tracking-wider">
                Veredito Logístico FreteLab
              </span>
              <span
                className={`text-xs font-black px-2.5 py-0.5 rounded-full ${
                  calculations.isFtlCheaper
                    ? "bg-emerald-500 text-slate-950"
                    : "bg-blue-500 text-white"
                }`}
              >
                {calculations.isFtlCheaper ? "Lotação Recomendada" : "Fracionado Recomendado"}
              </span>
            </div>

            <h3 className="text-xl font-black mb-3 text-white">{calculations.recommendationTitle}</h3>
            <p className="text-xs leading-relaxed text-slate-300">{calculations.recommendationDescription}</p>

            <div className="mt-5 pt-4 border-t border-slate-800 grid grid-cols-2 sm:grid-cols-3 gap-3 text-center">
              <div className="bg-slate-800/70 p-2.5 rounded-xl border border-slate-700/60">
                <span className="text-[10px] text-slate-400 block">Diferença de Valor</span>
                <span className="text-lg font-black text-white">
                  R$ {calculations.costDifference.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </span>
                <span className="text-[10px] text-slate-400 block">({calculations.percentDifference.toFixed(1)}%)</span>
              </div>
              <div className="bg-slate-800/70 p-2.5 rounded-xl border border-slate-700/60">
                <span className="text-[10px] text-slate-400 block">Ocupação do Veículo</span>
                <span className="text-lg font-black text-amber-300">
                  {calculations.limitingOccupancyFactor.toFixed(0)}%
                </span>
                <span className="text-[10px] text-slate-400 block">{calculations.selectedVehicle.name.split(" ")[0]}</span>
              </div>
              <div className="bg-slate-800/70 p-2.5 rounded-xl border border-slate-700/60 col-span-2 sm:col-span-1">
                <span className="text-[10px] text-slate-400 block">Ponto de Empate Estimado</span>
                <span className="text-lg font-black text-cyan-300">
                  ~{calculations.breakEvenWeightKg.toLocaleString()} kg
                </span>
                <span className="text-[10px] text-slate-400 block">na mesma rota</span>
              </div>
            </div>
          </div>

          {/* Card 2: COMPARATIVO DIRETO LTL VS FTL */}
          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden">
            <div className="p-4 bg-slate-900 text-white flex items-center justify-between">
              <div>
                <h4 className="font-extrabold text-sm tracking-tight text-white flex items-center gap-2">
                  <span>📊</span> Matriz Comparativa: Fracionado vs Lotação
                </h4>
                <p className="text-xs text-slate-400">Valores consolidados para {distanceKm} km</p>
              </div>
              <button
                type="button"
                onClick={() => window.print()}
                className="px-3 py-1.5 bg-secondary hover:bg-secondary-hover text-white text-xs font-bold rounded-lg transition-all shadow-sm cursor-pointer"
              >
                🖨 Imprimir Estudo
              </button>
            </div>

            <div className="p-5 space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Fracionado (LTL) */}
                <div
                  className={`border rounded-xl p-4 space-y-3 ${
                    !calculations.isFtlCheaper
                      ? "border-blue-400 bg-blue-50/20 shadow-sm"
                      : "border-slate-200 bg-slate-50/50"
                  }`}
                >
                  <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                    <span className="text-xs font-bold text-slate-900">📦 Carga Fracionada (LTL)</span>
                    <span className="text-[10px] px-2 py-0.5 rounded bg-blue-100 text-blue-800 font-semibold">
                      Compartilhado
                    </span>
                  </div>

                  <div className="space-y-2 text-xs text-slate-600">
                    <div className="flex justify-between">
                      <span>Custo Total Estimado:</span>
                      <span className="font-extrabold text-base text-slate-900">
                        R$ {calculations.totalLtlCost.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>Pedágio rateado (embutido):</span>
                      <span className="font-semibold text-slate-800">
                        R$ {calculations.ltlTollEstimate.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>Custo Unitário por kg:</span>
                      <span className="font-semibold text-slate-800">
                        R$ {calculations.ltlUnitCostPerKg.toFixed(2)}/kg
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>Prazo de Entrega:</span>
                      <span className="font-semibold text-slate-700">
                        {calculations.ltlDeliveryDaysEstimate}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>Transbordos (Cross-docking):</span>
                      <span className="text-amber-700 font-medium">2 a 4 transferências</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Risco de Avarias/Extravio:</span>
                      <span className="text-amber-700 font-medium">Médio/Alto</span>
                    </div>
                  </div>
                </div>

                {/* Lotação (FTL) */}
                <div
                  className={`border rounded-xl p-4 space-y-3 ${
                    calculations.isFtlCheaper
                      ? "border-emerald-500 bg-emerald-50/20 shadow-sm"
                      : "border-slate-200 bg-slate-50/50"
                  }`}
                >
                  <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                    <span className="text-xs font-bold text-slate-900">🚚 Carga Lotação (FTL)</span>
                    <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 font-semibold">
                      Exclusivo ({calculations.selectedVehicle.name.split(" ")[0]})
                    </span>
                  </div>

                  <div className="space-y-2 text-xs text-slate-600">
                    <div className="flex justify-between">
                      <span>Custo Total Estimado:</span>
                      <span className="font-extrabold text-base text-slate-900">
                        R$ {calculations.totalFtlCost.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>Frete (sem pedágio):</span>
                      <span className="font-semibold text-slate-800">
                        R$ {calculations.ftlFreightCost.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>+ Vale-pedágio (separado):</span>
                      <span className="font-semibold text-slate-800">
                        R$ {calculations.ftlTollCost.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>Custo Unitário por kg:</span>
                      <span className="font-semibold text-slate-800">
                        R$ {calculations.ftlUnitCostPerKg.toFixed(2)}/kg
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>Prazo de Entrega:</span>
                      <span className="font-semibold text-emerald-700">
                        {calculations.ftlDeliveryDaysEstimate} (Direto)
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>Transbordos:</span>
                      <span className="text-emerald-700 font-semibold">Zero (Carga lacrada)</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Risco de Avarias:</span>
                      <span className="text-emerald-700 font-semibold">Mínimo</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Dica Estratégica do FreteLab */}
              <div className="p-3 bg-blue-50/60 border border-blue-100 rounded-xl text-xs text-blue-900 leading-relaxed">
                🧾 <strong>Pedágio nos dois modelos:</strong> na fracionada, com vários embarcadores, não há vale-pedágio obrigatório — o pedágio vai rateado dentro da tarifa. Na lotação, o pedágio não integra o frete: o contratante antecipa o vale-pedágio separado (Lei nº 10.209/2001). Por isso o card da lotação mostra frete e vale-pedágio em linhas separadas, somados só no desembolso total.
                <br />
                💡 <strong>Dica de Expedição:</strong> Sempre que sua carga atingir mais de <strong>60% a 70%</strong> da capacidade de um veículo dedicado, migrar para a carga fechada quase sempre elimina gargalos logísticos, melhora o nível de serviço ao cliente (SLA) e evita perdas por avarias no transporte fracionado.
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Relatório Técnico de Impressão */}
      <PrintReportTemplate
        reportTitle="Estudo Comparativo: Carga Lotação (FTL) vs Carga Fracionada (LTL)"
        parameters={[
          { label: "Distância Total", value: `${distanceKm} km` },
          { label: "Peso Físico", value: `${cargoWeightKg.toLocaleString()} kg` },
          { label: "Volume Total", value: `${cargoVolumeM3} m³` },
          { label: "Paletes PBR", value: `${palletCount} unidades` },
          { label: "Valor Declarado na NF", value: `R$ ${invoiceValue.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}` },
          { label: "Veículo Dedicado Avaliado", value: calculations.selectedVehicle.name },
          { label: "Ocupação do Veículo", value: `${calculations.limitingOccupancyFactor.toFixed(1)}%` },
        ]}
        results={[
          { label: "Custo Carga Fracionada (LTL)", value: `R$ ${calculations.totalLtlCost.toFixed(2)} (Prazo: ${calculations.ltlDeliveryDaysEstimate})` },
          { label: "Carga Lotação (FTL): frete + vale-pedágio separado", value: `Frete R$ ${calculations.ftlFreightCost.toFixed(2)} + vale-pedágio R$ ${calculations.ftlTollCost.toFixed(2)} = R$ ${calculations.totalFtlCost.toFixed(2)} (Prazo: ${calculations.ftlDeliveryDaysEstimate})`, isHighlight: true },
          { label: "Diferença Financeira", value: `R$ ${calculations.costDifference.toFixed(2)} (${calculations.percentDifference.toFixed(1)}%)` },
          { label: "Ponto de Empate Estimado", value: `~${calculations.breakEvenWeightKg.toLocaleString()} kg`, isBold: true },
          { label: "Recomendação Estratégica", value: calculations.recommendationTitle },
        ]}
        notes="Estudo de viabilidade gerado pelo simulador oficial do FreteLab (fretelab.com.br). Valores referenciais com base nas tarifas médias vigentes do transporte rodoviário de cargas no Brasil."
      />
    </>
  );
}
