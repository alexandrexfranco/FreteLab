"use client";

import { useState, useMemo } from "react";
import PrintReportTemplate from "../shared/PrintReportTemplate";

interface RoutePreset {
  id: string;
  name: string;
  origin: string;
  destination: string;
  distanceKm: number;
  flightHours: string;
  roadDays: number;
  airDaysMin: number;
  airDaysMax: number;
}

const PRESET_ROUTES: RoutePreset[] = [
  {
    id: "sp-mao",
    name: "São Paulo (GRU/VCP) ✈ Manaus (MAO)",
    origin: "São Paulo - SP (Sudeste)",
    destination: "Manaus - AM (Norte)",
    distanceKm: 2680,
    flightHours: "3h 50m",
    roadDays: 14,
    airDaysMin: 1,
    airDaysMax: 3,
  },
  {
    id: "sp-ssa",
    name: "São Paulo (GRU/CGH) ✈ Salvador (SSA)",
    origin: "São Paulo - SP (Sudeste)",
    destination: "Salvador - BA (Nordeste)",
    distanceKm: 1450,
    flightHours: "2h 15m",
    roadDays: 6,
    airDaysMin: 1,
    airDaysMax: 2,
  },
  {
    id: "sp-rec",
    name: "São Paulo (GRU/VCP) ✈ Recife (REC)",
    origin: "São Paulo - SP (Sudeste)",
    destination: "Recife - PE (Nordeste)",
    distanceKm: 2130,
    flightHours: "3h 05m",
    roadDays: 7,
    airDaysMin: 1,
    airDaysMax: 2,
  },
  {
    id: "sp-for",
    name: "São Paulo (GRU/VCP) ✈ Fortaleza (FOR)",
    origin: "São Paulo - SP (Sudeste)",
    destination: "Fortaleza - CE (Nordeste)",
    distanceKm: 2360,
    flightHours: "3h 20m",
    roadDays: 8,
    airDaysMin: 1,
    airDaysMax: 2,
  },
  {
    id: "sp-poa",
    name: "São Paulo (CGH/GRU) ✈ Porto Alegre (POA)",
    origin: "São Paulo - SP (Sudeste)",
    destination: "Porto Alegre - RS (Sul)",
    distanceKm: 850,
    flightHours: "1h 35m",
    roadDays: 4,
    airDaysMin: 1,
    airDaysMax: 2,
  },
  {
    id: "sp-bsb",
    name: "São Paulo (CGH/GRU) ✈ Brasília (BSB)",
    origin: "São Paulo - SP (Sudeste)",
    destination: "Brasília - DF (Centro-Oeste)",
    distanceKm: 870,
    flightHours: "1h 30m",
    roadDays: 3,
    airDaysMin: 1,
    airDaysMax: 2,
  },
  {
    id: "sp-bel",
    name: "São Paulo (GRU/VCP) ✈ Belém (BEL)",
    origin: "São Paulo - SP (Sudeste)",
    destination: "Belém - PA (Norte)",
    distanceKm: 2470,
    flightHours: "3h 30m",
    roadDays: 9,
    airDaysMin: 1,
    airDaysMax: 3,
  },
  {
    id: "custom",
    name: "⚙ Rota Personalizada (Definir Distância)",
    origin: "Origem Personalizada",
    destination: "Destino Personalizado",
    distanceKm: 1500,
    flightHours: "2h 30m",
    roadDays: 6,
    airDaysMin: 1,
    airDaysMax: 3,
  },
];

type CargoType = "geral" | "eletronico_bateria" | "perecivel" | "cosmetico_liquido" | "industrial_pesado";

export default function FreteAereoCalculator() {
  // Inputs
  const [selectedRouteId, setSelectedRouteId] = useState<string>("sp-mao");
  const [customDistance, setCustomDistance] = useState<number>(1500);
  const [customOrigin, setCustomOrigin] = useState<string>("São Paulo - SP");
  const [customDestination, setCustomDestination] = useState<string>("Manaus - AM");

  const [lengthCm, setLengthCm] = useState<number>(40);
  const [widthCm, setWidthCm] = useState<number>(30);
  const [heightCm, setHeightCm] = useState<number>(30);
  const [actualWeightKg, setActualWeightKg] = useState<number>(4);
  const [quantity, setQuantity] = useState<number>(1);
  const [declaredValue, setDeclaredValue] = useState<number>(850);
  const [cargoType, setCargoType] = useState<CargoType>("geral");
  const [copied, setCopied] = useState<boolean>(false);

  // Active route
  const currentRoute = useMemo(() => {
    if (selectedRouteId === "custom") {
      const estimatedRoadDays = Math.max(2, Math.round(customDistance / 350));
      return {
        id: "custom",
        name: `${customOrigin} ✈ ${customDestination}`,
        origin: customOrigin,
        destination: customDestination,
        distanceKm: customDistance,
        flightHours: `${(customDistance / 750).toFixed(1)}h`,
        roadDays: estimatedRoadDays,
        airDaysMin: 1,
        airDaysMax: customDistance > 2000 ? 3 : 2,
      };
    }
    return PRESET_ROUTES.find((r) => r.id === selectedRouteId) || PRESET_ROUTES[0];
  }, [selectedRouteId, customDistance, customOrigin, customDestination]);

  // Calculations
  const calculations = useMemo(() => {
    // 1. Cubagem Aérea IATA: (C x L x A) / 6000 (cm) = kg por volume
    const volumeM3Single = (lengthCm * widthCm * heightCm) / 1_000_000;
    const totalVolumeM3 = volumeM3Single * quantity;

    // Fator IATA aéreo padrão: 6000 cm³/kg (= 166.67 kg/m³)
    const cubedWeightAirSingle = (lengthCm * widthCm * heightCm) / 6000;
    const totalCubedWeightAir = cubedWeightAirSingle * quantity;

    // Fator Rodoviário convencional: 300 kg/m³
    const totalCubedWeightRoad = totalVolumeM3 * 300;

    // Peso faturado aéreo (maior entre real e cubado IATA)
    const taxableWeightAir = Math.max(actualWeightKg, totalCubedWeightAir);
    const isCubedAirApplied = totalCubedWeightAir > actualWeightKg;

    // Seguro Ad-Valorem (0.35% a 0.50% do valor da carga declarada na NF)
    const adValoremAir = Math.max(4.5, (declaredValue * 0.004));

    // Base de cálculo para as 4 modalidades de transportadoras da imagem de referência:
    // 1. Azul Cargo Express (Amanhã)
    // 2. LATAM Cargo (éFácil)
    // 3. Correios (SEDEX - Aéreo/Expresso)
    // 4. Jadlog (.Package / Expresso)

    const distanceFactor = Math.sqrt(currentRoute.distanceKm / 1000);

    // Azul Cargo Express - Modalidade Amanhã
    // Ultra rápida, entrega no dia seguinte ou até 48h, forte capilaridade regional
    const azulBaseRate = 42.0;
    const azulKgRate = 7.8 * distanceFactor;
    const azulFreight = azulBaseRate + (taxableWeightAir * azulKgRate) + adValoremAir + 12.0;
    const azulDays = `${currentRoute.airDaysMin} a ${currentRoute.airDaysMin + 1} dias úteis`;

    // LATAM Cargo - Modalidade éFácil
    // Focada em e-commerce, hubs estratégicos, excelente custo para capitais
    const latamBaseRate = 38.0;
    const latamKgRate = 6.9 * distanceFactor;
    const latamFreight = latamBaseRate + (taxableWeightAir * latamKgRate) + adValoremAir + 9.5;
    const latamDays = `${currentRoute.airDaysMin + 1} a ${currentRoute.airDaysMax} dias úteis`;

    // Correios - SEDEX
    // RPN (Rede Postal Noturna) e capilaridade absoluta
    const sedexBaseRate = 34.0;
    const sedexKgRate = 6.2 * distanceFactor;
    const sedexFreight = sedexBaseRate + (taxableWeightAir * sedexKgRate) + (declaredValue * 0.0035);
    const sedexDays = `${Math.min(currentRoute.roadDays, currentRoute.airDaysMax + 1)} a ${Math.min(currentRoute.roadDays + 1, currentRoute.airDaysMax + 2)} dias úteis`;

    // Jadlog - .Package / Expresso
    // Rodoviário expresso consolidado, econômico mas com prazo rodoviário
    const jadlogTaxableWeight = Math.max(actualWeightKg, totalCubedWeightRoad);
    const jadlogBaseRate = 28.0;
    const jadlogKgRate = 3.6 * distanceFactor;
    const jadlogFreight = jadlogBaseRate + (jadlogTaxableWeight * jadlogKgRate) + (declaredValue * 0.003);
    const jadlogDays = `${currentRoute.roadDays - 1} a ${currentRoute.roadDays + 2} dias úteis`;

    // Comparativo de Tempo e Custo da Urgência
    const avgAirPrice = (azulFreight + latamFreight) / 2;
    const avgAirDays = (currentRoute.airDaysMin + currentRoute.airDaysMax) / 2;
    const daysSaved = Math.max(1, currentRoute.roadDays - avgAirDays);
    const priceDiff = Math.max(0, avgAirPrice - jadlogFreight);
    const costPerDaySaved = priceDiff / daysSaved;

    // Percentual do frete sobre o valor da mercadoria
    const freightSharePercentage = (avgAirPrice / Math.max(1, declaredValue)) * 100;

    // Checagem de Restrições IATA / Aeronaves
    const isNarrowBodyLimit = heightCm > 80 || widthCm > 110 || lengthCm > 140 || (taxableWeightAir / quantity) > 150;
    const isDGRAlert = cargoType === "eletronico_bateria" || cargoType === "cosmetico_liquido";

    return {
      totalVolumeM3,
      totalCubedWeightAir,
      totalCubedWeightRoad,
      taxableWeightAir,
      isCubedAirApplied,
      adValoremAir,
      azulFreight,
      azulDays,
      latamFreight,
      latamDays,
      sedexFreight,
      sedexDays,
      jadlogFreight,
      jadlogDays,
      daysSaved,
      costPerDaySaved,
      freightSharePercentage,
      isNarrowBodyLimit,
      isDGRAlert,
    };
  }, [lengthCm, widthCm, heightCm, actualWeightKg, quantity, declaredValue, currentRoute, cargoType]);

  const handleCopyQuote = () => {
    const quoteText = `✈ *COTAÇÃO DE FRETE AÉREO | FreteLab*
📍 *Rota:* ${currentRoute.origin} ➔ ${currentRoute.destination} (~${currentRoute.distanceKm} km)
📦 *Volume:* ${quantity}x (${lengthCm}x${widthCm}x${heightCm} cm) | Peso Real: ${actualWeightKg} kg
⚖ *Peso Faturado IATA:* ${calculations.taxableWeightAir.toFixed(2)} kg (Fator 6.000)
💰 *Valor Declarado:* R$ ${declaredValue.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}

📊 *MODALIDADES COMPARADAS:*
1️⃣ *Azul Cargo Express (Amanhã):* R$ ${calculations.azulFreight.toFixed(2)} (${calculations.azulDays})
2️⃣ *LATAM Cargo (éFácil):* R$ ${calculations.latamFreight.toFixed(2)} (${calculations.latamDays})
3️⃣ *Correios (SEDEX):* R$ ${calculations.sedexFreight.toFixed(2)} (${calculations.sedexDays})
4️⃣ *Jadlog (.Package Rodoviário):* R$ ${calculations.jadlogFreight.toFixed(2)} (${calculations.jadlogDays})

⚡ *Vantagem Aérea:* Economia estimada de ~${calculations.daysSaved.toFixed(0)} dias com custo de R$ ${calculations.costPerDaySaved.toFixed(2)}/dia adiantado.
Simulado gratuitamente em: https://fretelab.com.br/ferramentas/calculadora-frete-aereo`;

    if (navigator.clipboard) {
      navigator.clipboard.writeText(quoteText);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 no-print">
        {/* COLUNA ESQUERDA: PARÂMETROS E FORMULÁRIO (5 COLUNAS) */}
        <div className="lg:col-span-5 space-y-6">
          {/* Seletor de Rota / Corredor Aéreo */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm space-y-4">
            <div className="flex items-center gap-2 text-slate-900 font-bold text-sm">
              <span className="w-2.5 h-2.5 bg-blue-600 rounded-full"></span>
              Corredor Aéreo e Destino
            </div>

            <div>
              <label htmlFor="routeSelect" className="block text-xs font-semibold text-slate-700 mb-1.5">
                Selecione o Corredor de Voo Nacional
              </label>
              <select
                id="routeSelect"
                value={selectedRouteId}
                onChange={(e) => setSelectedRouteId(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 text-slate-800 bg-slate-50/50 font-medium"
              >
                {PRESET_ROUTES.map((route) => (
                  <option key={route.id} value={route.id}>
                    {route.name}
                  </option>
                ))}
              </select>
            </div>

            {selectedRouteId === "custom" && (
              <div className="space-y-3 pt-2 border-t border-slate-100">
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-600 mb-1">Cidade de Origem</label>
                    <input
                      type="text"
                      value={customOrigin}
                      onChange={(e) => setCustomOrigin(e.target.value)}
                      placeholder="Ex: São Paulo - SP"
                      className="w-full px-2.5 py-1.5 text-xs border border-slate-200 rounded-lg text-slate-800"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-600 mb-1">Cidade de Destino</label>
                    <input
                      type="text"
                      value={customDestination}
                      onChange={(e) => setCustomDestination(e.target.value)}
                      placeholder="Ex: Belém - PA"
                      className="w-full px-2.5 py-1.5 text-xs border border-slate-200 rounded-lg text-slate-800"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                    Distância Aérea Aproximada: {customDistance} km
                  </label>
                  <input
                    type="range"
                    min="300"
                    max="4000"
                    step="50"
                    value={customDistance}
                    onChange={(e) => setCustomDistance(Number(e.target.value))}
                    className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                  />
                  <div className="flex justify-between text-[10px] text-slate-400">
                    <span>300 km</span>
                    <span>4.000 km</span>
                  </div>
                </div>
              </div>
            )}

            {/* Resumo da Rota Selecionada */}
            <div className="bg-blue-50/60 border border-blue-100 rounded-xl p-3 flex items-center justify-between text-xs">
              <div>
                <span className="text-slate-500 block text-[11px]">Distância em Linha Reta:</span>
                <span className="font-bold text-blue-900">{currentRoute.distanceKm.toLocaleString("pt-BR")} km</span>
              </div>
              <div>
                <span className="text-slate-500 block text-[11px]">Tempo de Voo Est.:</span>
                <span className="font-bold text-blue-900">{currentRoute.flightHours}</span>
              </div>
              <div>
                <span className="text-slate-500 block text-[11px]">Trânsito Rodoviário:</span>
                <span className="font-semibold text-slate-700">~{currentRoute.roadDays} dias</span>
              </div>
            </div>
          </div>

          {/* Dimensões, Peso e Cubagem IATA */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-slate-900 font-bold text-sm">
                <span className="w-2.5 h-2.5 bg-secondary rounded-full"></span>
                Dimensões e Balança
              </div>
              <span className="text-[11px] font-semibold px-2 py-0.5 bg-slate-100 text-slate-600 rounded">
                Padrão IATA (Fator 6.000)
              </span>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div>
                <label htmlFor="lengthCm" className="block text-xs font-semibold text-slate-700 mb-1">
                  Comprimento (cm)
                </label>
                <input
                  id="lengthCm"
                  type="number"
                  min="5"
                  max="300"
                  value={lengthCm}
                  onChange={(e) => setLengthCm(Math.max(1, Number(e.target.value)))}
                  className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 text-slate-800 bg-white"
                />
              </div>

              <div>
                <label htmlFor="widthCm" className="block text-xs font-semibold text-slate-700 mb-1">
                  Largura (cm)
                </label>
                <input
                  id="widthCm"
                  type="number"
                  min="5"
                  max="200"
                  value={widthCm}
                  onChange={(e) => setWidthCm(Math.max(1, Number(e.target.value)))}
                  className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 text-slate-800 bg-white"
                />
              </div>

              <div>
                <label htmlFor="heightCm" className="block text-xs font-semibold text-slate-700 mb-1">
                  Altura (cm)
                </label>
                <input
                  id="heightCm"
                  type="number"
                  min="5"
                  max="200"
                  value={heightCm}
                  onChange={(e) => setHeightCm(Math.max(1, Number(e.target.value)))}
                  className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 text-slate-800 bg-white"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="actualWeightKg" className="block text-xs font-semibold text-slate-700 mb-1">
                  Peso Real Total (Balança kg)
                </label>
                <input
                  id="actualWeightKg"
                  type="number"
                  step="0.1"
                  min="0.1"
                  max="1500"
                  value={actualWeightKg}
                  onChange={(e) => setActualWeightKg(Math.max(0.1, Number(e.target.value)))}
                  className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 text-slate-800 bg-white"
                />
              </div>

              <div>
                <label htmlFor="quantity" className="block text-xs font-semibold text-slate-700 mb-1">
                  Volumes Iguais (Qtd)
                </label>
                <input
                  id="quantity"
                  type="number"
                  min="1"
                  max="100"
                  value={quantity}
                  onChange={(e) => setQuantity(Math.max(1, Number(e.target.value)))}
                  className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 text-slate-800 bg-white"
                />
              </div>
            </div>

            {/* Valor Declarado da Carga */}
            <div className="pt-1">
              <label htmlFor="declaredValue" className="block text-xs font-semibold text-slate-700 mb-1">
                Valor Declarado na Nota Fiscal (R$)
              </label>
              <div className="relative">
                <span className="absolute left-3 top-2 text-slate-400 text-sm font-semibold">R$</span>
                <input
                  id="declaredValue"
                  type="number"
                  min="10"
                  max="100000"
                  value={declaredValue}
                  onChange={(e) => setDeclaredValue(Math.max(0, Number(e.target.value)))}
                  className="w-full pl-9 pr-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 text-slate-800 bg-white"
                />
              </div>
              <span className="text-[10px] text-slate-400 mt-1 block">
                Utilizado para o cálculo de Seguro de Carga Aérea (Ad-Valorem / GRIS)
              </span>
            </div>

            {/* Categoria de Mercadoria e Alertas IATA */}
            <div>
              <label htmlFor="cargoType" className="block text-xs font-semibold text-slate-700 mb-1">
                Classificação da Mercadoria
              </label>
              <select
                id="cargoType"
                value={cargoType}
                onChange={(e) => setCargoType(e.target.value as CargoType)}
                className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 text-slate-800 bg-white"
              >
                <option value="geral">Carga Geral / E-commerce (Vestuário, Livros, Utensílios)</option>
                <option value="eletronico_bateria">Eletrônicos com Bateria de Lítio (Smartphones, Notebooks)</option>
                <option value="perecivel">Perecíveis / Farmacêuticos (Requer Agilidade Térmica)</option>
                <option value="cosmetico_liquido">Cosméticos / Perfumes / Aerossóis (Líquidos)</option>
                <option value="industrial_pesado">Peças Industriais / Ferramentas Pesadas</option>
              </select>
            </div>
          </div>
        </div>

        {/* COLUNA DIREITA: RESULTADOS INOVADORES E TABELA COMPARATIVA (7 COLUNAS) */}
        <div className="lg:col-span-7 space-y-6">
          {/* Card 1: Comparativo Inteligente de Peso e Cubagem IATA */}
          <div className="bg-slate-900 text-white p-5 rounded-2xl border border-slate-800 shadow-md">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3 mb-4">
              <div>
                <span className="text-secondary text-[11px] font-bold uppercase tracking-wider block">
                  Regra de Cobrança IATA Aérea
                </span>
                <h3 className="text-lg font-black text-white">Análise de Peso Tributável (Faturado)</h3>
              </div>
              <span
                className={`text-xs font-bold px-2.5 py-1 rounded-full ${
                  calculations.isCubedAirApplied
                    ? "bg-amber-500/20 text-amber-300 border border-amber-500/30"
                    : "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30"
                }`}
              >
                {calculations.isCubedAirApplied ? "📦 Cobrado por Cubagem" : "⚖ Cobrado por Peso Real"}
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
              <div className="bg-slate-800/60 p-2.5 rounded-xl border border-slate-700/50">
                <span className="text-[10px] text-slate-400 block font-medium">Peso Real</span>
                <span className="text-base font-extrabold text-white">{actualWeightKg.toFixed(2)} kg</span>
              </div>
              <div
                className={`p-2.5 rounded-xl border ${
                  calculations.isCubedAirApplied
                    ? "bg-amber-950/40 border-amber-500/40 text-amber-200"
                    : "bg-slate-800/60 border-slate-700/50 text-slate-300"
                }`}
              >
                <span className="text-[10px] opacity-75 block font-medium">Cubado Aéreo (6.000)</span>
                <span className="text-base font-extrabold">{calculations.totalCubedWeightAir.toFixed(2)} kg</span>
              </div>
              <div className="bg-slate-800/60 p-2.5 rounded-xl border border-slate-700/50">
                <span className="text-[10px] text-slate-400 block font-medium">Volume Total</span>
                <span className="text-base font-extrabold text-white">{calculations.totalVolumeM3.toFixed(3)} m³</span>
              </div>
              <div className="bg-blue-950/60 border border-blue-500/40 p-2.5 rounded-xl text-blue-200">
                <span className="text-[10px] opacity-75 block font-medium">Peso Faturado Final</span>
                <span className="text-base font-black text-white">{calculations.taxableWeightAir.toFixed(2)} kg</span>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
              <span>
                💡 No frete aéreo o fator é <strong>6.000</strong> (167 kg/m³). No rodoviário convencional é{" "}
                <strong>300 kg/m³</strong> ({calculations.totalCubedWeightRoad.toFixed(1)} kg).
              </span>
            </div>
          </div>

          {/* Card 2: TABELA COMPARATIVA MULTIMODAL (Inspirada na imagem do usuário) */}
          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden">
            <div className="p-4 bg-slate-900 text-white flex items-center justify-between">
              <div>
                <h4 className="font-extrabold text-base tracking-tight text-white flex items-center gap-2">
                  <span className="text-secondary">✦</span> Cotação Multimodal: Aéreo vs Expresso
                </h4>
                <p className="text-xs text-slate-400">
                  Valores e prazos estimados para {currentRoute.origin.split(" - ")[0]} ➔{" "}
                  {currentRoute.destination.split(" - ")[0]}
                </p>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={handleCopyQuote}
                  className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-xs font-semibold rounded-lg border border-slate-700 transition-all flex items-center gap-1.5 cursor-pointer"
                  title="Copiar cotação para enviar ao cliente"
                >
                  {copied ? (
                    <>
                      <span className="text-emerald-400">✓</span> Copiado!
                    </>
                  ) : (
                    <>📋 Copiar Cotação</>
                  )}
                </button>
                <button
                  type="button"
                  onClick={handlePrint}
                  className="px-3 py-1.5 bg-secondary hover:bg-secondary-hover text-white text-xs font-bold rounded-lg transition-all shadow-sm cursor-pointer"
                >
                  🖨 Imprimir
                </button>
              </div>
            </div>

            {/* Tabela Comparativa Estilo da Imagem */}
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-950 text-white text-xs font-bold border-b border-slate-800">
                    <th className="py-3 px-4">Transportadora</th>
                    <th className="py-3 px-4">Modalidade de frete</th>
                    <th className="py-3 px-4 text-right">Valor estimado*</th>
                    <th className="py-3 px-4 text-center">Prazo estimado</th>
                    <th className="py-3 px-4 text-center">Destaque</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-xs">
                  {/* LATAM Cargo */}
                  <tr className="hover:bg-blue-50/40 transition-colors">
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded bg-red-700 text-white font-black flex items-center justify-center text-[10px] tracking-tighter">
                          LATAM
                        </div>
                        <div>
                          <span className="font-bold text-slate-900 block">LATAM CARGO</span>
                          <span className="text-[10px] text-slate-500">Malha Aérea Nacional</span>
                        </div>
                      </div>
                    </td>
                    <td className="py-3.5 px-4 font-semibold text-slate-700">éFácil</td>
                    <td className="py-3.5 px-4 text-right">
                      <span className="font-black text-slate-900 text-sm">
                        R$ {calculations.latamFreight.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-center font-medium text-slate-600">
                      {calculations.latamDays}
                    </td>
                    <td className="py-3.5 px-4 text-center">
                      <span className="inline-block px-2 py-0.5 rounded-full text-[10px] font-bold bg-blue-100 text-blue-800 border border-blue-200">
                        Melhor Custo Aéreo
                      </span>
                    </td>
                  </tr>

                  {/* Azul Cargo Express */}
                  <tr className="hover:bg-blue-50/40 transition-colors bg-blue-50/20">
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded bg-blue-600 text-white font-black flex items-center justify-center text-[10px]">
                          Azul
                        </div>
                        <div>
                          <span className="font-bold text-slate-900 block">Azul Cargo Express</span>
                          <span className="text-[10px] text-slate-500">Líder Regional (+4.500 mun.)</span>
                        </div>
                      </div>
                    </td>
                    <td className="py-3.5 px-4 font-semibold text-slate-700">Amanhã</td>
                    <td className="py-3.5 px-4 text-right">
                      <span className="font-black text-slate-900 text-sm">
                        R$ {calculations.azulFreight.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-center font-medium text-slate-600">
                      {calculations.azulDays}
                    </td>
                    <td className="py-3.5 px-4 text-center">
                      <span className="inline-block px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-800 border border-amber-200">
                        ⚡ Mais Rápido
                      </span>
                    </td>
                  </tr>

                  {/* Correios */}
                  <tr className="hover:bg-blue-50/40 transition-colors">
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded bg-yellow-400 text-blue-900 font-black flex items-center justify-center text-[10px]">
                          COR
                        </div>
                        <div>
                          <span className="font-bold text-slate-900 block">Correios</span>
                          <span className="text-[10px] text-slate-500">RPN / Rede Postal</span>
                        </div>
                      </div>
                    </td>
                    <td className="py-3.5 px-4 font-semibold text-slate-700">SEDEX</td>
                    <td className="py-3.5 px-4 text-right">
                      <span className="font-black text-slate-900 text-sm">
                        R$ {calculations.sedexFreight.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-center font-medium text-slate-600">
                      {calculations.sedexDays}
                    </td>
                    <td className="py-3.5 px-4 text-center">
                      <span className="inline-block px-2 py-0.5 rounded-full text-[10px] font-medium bg-slate-100 text-slate-700">
                        Alta Cobertura
                      </span>
                    </td>
                  </tr>

                  {/* Jadlog */}
                  <tr className="hover:bg-blue-50/40 transition-colors">
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded bg-red-600 text-white font-black flex items-center justify-center text-[10px]">
                          JAD
                        </div>
                        <div>
                          <span className="font-bold text-slate-900 block">Jadlog</span>
                          <span className="text-[10px] text-slate-500">Expresso Rodoviário</span>
                        </div>
                      </div>
                    </td>
                    <td className="py-3.5 px-4 font-semibold text-slate-700">.Package</td>
                    <td className="py-3.5 px-4 text-right">
                      <span className="font-black text-slate-900 text-sm">
                        R$ {calculations.jadlogFreight.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-center font-medium text-slate-600">
                      {calculations.jadlogDays}
                    </td>
                    <td className="py-3.5 px-4 text-center">
                      <span className="inline-block px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-200">
                        💰 Mais Barato
                      </span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="p-3 bg-slate-50 border-t border-slate-100 text-[11px] text-slate-500">
              * Estimativas referenciais com base em rotas aeroportuárias (hub-to-hub e door-to-door), seguro ad-valorem (R$ {calculations.adValoremAir.toFixed(2)}) e cubagem padrão. Valores finais sujeitos à contratação direta com as companhias ou integradores como Melhor Envio.
            </div>
          </div>

          {/* Card 3: INOVAÇÃO EXCLUSIVA - Análise de ROI da Urgência ("Vale a Pena Ir de Avião?") */}
          <div className="bg-gradient-to-br from-indigo-900 via-slate-900 to-slate-950 text-white p-5 rounded-2xl border border-indigo-800/50 shadow-md">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-lg">⚡</span>
              <h4 className="font-extrabold text-sm text-white uppercase tracking-wider">
                Inovação FreteLab: Inteligência de ROI da Urgência
              </h4>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-4">
              <div className="bg-white/10 backdrop-blur-sm p-3 rounded-xl border border-white/10">
                <span className="text-[11px] text-slate-300 block">Tempo Economizado</span>
                <span className="text-xl font-black text-emerald-400">
                  ~{calculations.daysSaved.toFixed(0)} dias a menos
                </span>
                <span className="text-[10px] text-slate-300 block mt-0.5">em relação ao rodoviário</span>
              </div>

              <div className="bg-white/10 backdrop-blur-sm p-3 rounded-xl border border-white/10">
                <span className="text-[11px] text-slate-300 block">Custo por Dia Adiantado</span>
                <span className="text-xl font-black text-amber-300">
                  R$ {calculations.costPerDaySaved.toFixed(2)}/dia
                </span>
                <span className="text-[10px] text-slate-300 block mt-0.5">diferença vs modalidade lenta</span>
              </div>

              <div className="bg-white/10 backdrop-blur-sm p-3 rounded-xl border border-white/10">
                <span className="text-[11px] text-slate-300 block">Peso do Frete no Pedido</span>
                <span className="text-xl font-black text-cyan-300">
                  {calculations.freightSharePercentage.toFixed(1)}%
                </span>
                <span className="text-[10px] text-slate-300 block mt-0.5">do valor do produto na NF</span>
              </div>
            </div>

            {/* Veredito Inteligente */}
            <div className="bg-white/5 border border-white/10 rounded-xl p-3 text-xs leading-relaxed text-slate-200">
              {calculations.freightSharePercentage < 15 && calculations.daysSaved >= 3 ? (
                <div className="flex items-start gap-2">
                  <span className="text-base text-emerald-400">✔</span>
                  <div>
                    <strong className="text-emerald-300">Altamente Recomendado o Modal Aéreo:</strong> Para uma
                    mercadoria de R$ {declaredValue.toLocaleString("pt-BR")}, o custo aéreo representa uma fração
                    pequena e antecipa a entrega em {calculations.daysSaved.toFixed(0)} dias, diminuindo cancelamentos,
                    aumentando avaliações 5 estrelas no e-commerce e girando o estoque com velocidade recorde.
                  </div>
                </div>
              ) : (
                <div className="flex items-start gap-2">
                  <span className="text-base text-amber-400">ℹ</span>
                  <div>
                    <strong className="text-amber-300">Análise Estratégica:</strong> O frete aéreo compensa se o seu
                    cliente exigir urgência (como reparos industriais ou farmácia) ou se ele mesmo optar pelo pagamento do
                    frete expresso no checkout da loja virtual. Para envios rotineiros sem urgência, a Jadlog .Package
                    oferece a maior economia financeira.
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Card 4: Alertas Técnicos ANAC / IATA de Embarque */}
          {(calculations.isNarrowBodyLimit || calculations.isDGRAlert) && (
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-xs text-amber-900 space-y-2">
              <strong className="font-bold flex items-center gap-1 text-amber-800">
                ⚠️ Observações de Embarque ANAC / IATA para este Envio:
              </strong>
              <ul className="list-disc pl-5 space-y-1 text-amber-800/90">
                {calculations.isNarrowBodyLimit && (
                  <li>
                    <strong>Limite de Aeronaves Passageiros (Narrow-Body):</strong> Dimensões superiores a 80 cm de altura
                    ou pesos unitários acima de 150 kg não cabem nos porões de aeronaves como Boeing 737 e Airbus A320,
                    exigindo aeronaves cargueiras dedicadas (Freighter) ou trânsito especial.
                  </li>
                )}
                {cargoType === "eletronico_bateria" && (
                  <li>
                    <strong>Baterias de Íons de Lítio (UN 3481 / UN 3480):</strong> Requer etiqueta IATA Lithium Battery Mark
                    afixada na caixa e nível de carga (SoC) inferior a 30% para embarque aéreo seguro.
                  </li>
                )}
                {cargoType === "cosmetico_liquido" && (
                  <li>
                    <strong>Líquidos e Inflamáveis:</strong> Embalagens com perfumes, aerossóis ou tintas exigem
                    verificação prévia de inflamabilidade (ponto de fulgor) e declaração DGR (Dangerous Goods) perante a ANAC.
                  </li>
                )}
              </ul>
            </div>
          )}
        </div>
      </div>

      {/* Relatório Técnico de Impressão */}
      <PrintReportTemplate
        reportTitle="Cotação de Frete Aéreo e Análise Multimodal"
        parameters={[
          { label: "Corredor Aéreo", value: `${currentRoute.origin} ➔ ${currentRoute.destination}` },
          { label: "Distância Aérea", value: `${currentRoute.distanceKm} km` },
          { label: "Dimensões Unitárias", value: `${lengthCm} x ${widthCm} x ${heightCm} cm` },
          { label: "Volumes", value: `${quantity} unidade(s)` },
          { label: "Peso Real na Balança", value: `${actualWeightKg} kg` },
          { label: "Peso Cubado IATA (Fator 6.000)", value: `${calculations.totalCubedWeightAir.toFixed(2)} kg` },
          { label: "Peso Tributável Aplicado", value: `${calculations.taxableWeightAir.toFixed(2)} kg`, isBold: true },
          { label: "Valor Declarado na NF", value: `R$ ${declaredValue.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}` },
          { label: "Classificação", value: cargoType },
        ]}
        results={[
          {
            label: "LATAM Cargo (éFácil)",
            value: `R$ ${calculations.latamFreight.toFixed(2)} (Prazo: ${calculations.latamDays})`,
            isHighlight: true,
          },
          {
            label: "Azul Cargo Express (Amanhã)",
            value: `R$ ${calculations.azulFreight.toFixed(2)} (Prazo: ${calculations.azulDays})`,
            isHighlight: true,
          },
          {
            label: "Correios (SEDEX)",
            value: `R$ ${calculations.sedexFreight.toFixed(2)} (Prazo: ${calculations.sedexDays})`,
          },
          {
            label: "Jadlog (.Package - Rodoviário)",
            value: `R$ ${calculations.jadlogFreight.toFixed(2)} (Prazo: ${calculations.jadlogDays})`,
          },
          {
            label: "Dias Economizados com Aéreo",
            value: `~${calculations.daysSaved.toFixed(0)} dias`,
            isBold: true,
          },
          {
            label: "Custo por Dia Adiantado",
            value: `R$ ${calculations.costPerDaySaved.toFixed(2)}/dia`,
          },
        ]}
        notes="Valores referenciais calculados para fins de planejamento logístico pelo simulador oficial do FreteLab (fretelab.com.br). Cotações sujeitas a variação de taxas aeroportuárias e combustível na contratação final."
      />
    </>
  );
}
