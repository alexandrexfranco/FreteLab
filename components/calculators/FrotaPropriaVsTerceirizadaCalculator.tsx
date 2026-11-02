"use client";

import { useState, useMemo } from "react";
import PrintReportTemplate from "../shared/PrintReportTemplate";

export default function FrotaPropriaVsTerceirizadaCalculator() {
  // Parâmetros Gerais da Operação
  const [fleetSize, setFleetSize] = useState<number>(3); // Qtd de veículos
  const [monthlyKmPerVehicle, setMonthlyKmPerVehicle] = useState<number>(5500); // km/mês por veículo
  const [dieselPrice, setDieselPrice] = useState<number>(6.19); // R$/L
  const [fuelEfficiency, setFuelEfficiency] = useState<number>(3.0); // km/L médio

  // Custos da Frota Própria (por veículo)
  const [vehicleDepreciationOrFinancing, setVehicleDepreciationOrFinancing] = useState<number>(4500); // R$/mês por veículo
  const [driverBaseSalary, setDriverBaseSalary] = useState<number>(3200); // R$/mês salário base CLT
  const [laborChargesPercent, setLaborChargesPercent] = useState<number>(70); // % encargos (FGTS, INSS patronal, 13º, férias, benefícios)
  const [insuranceAndTrackerMonthly, setInsuranceAndTrackerMonthly] = useState<number>(1400); // R$/mês seguro casco + telemetria
  const [ipvaAndTaxesMonthly, setIpvaAndTaxesMonthly] = useState<number>(650); // R$/mês IPVA e taxas anualizadas
  const [maintenanceAndTiresPerKm, setMaintenanceAndTiresPerKm] = useState<number>(0.65); // R$/km manutenção, pneus e lubrificantes

  // Custos da Terceirização Alternativa
  // Modelo 1: Contratação de Agregado Fixo (diária ou valor contratado)
  // Modelo 2: Terceirização por km / frete spot contratado (R$/km fechado)
  const [outsourcedRatePerKm, setOutsourcedRatePerKm] = useState<number>(4.8); // R$/km com tudo incluso cobrado por transportadora/agregado
  const [outsourcedAdminOverheadPercent, setOutsourcedAdminOverheadPercent] = useState<number>(5); // % gestão de fretes terceirizados

  const calculations = useMemo(() => {
    const totalFleetMonthlyKm = fleetSize * monthlyKmPerVehicle;

    // 1. CUSTOS DA FROTA PRÓPRIA (MENSAL POR VEÍCULO)
    // Custo Fixo Próprio
    const driverTotalCost = driverBaseSalary * (1 + laborChargesPercent / 100);
    const fixedCostPerVehicle =
      vehicleDepreciationOrFinancing + driverTotalCost + insuranceAndTrackerMonthly + ipvaAndTaxesMonthly;
    const totalFleetFixedCost = fixedCostPerVehicle * fleetSize;

    // Custo Variável Próprio (Combustível + Manutenção)
    const fuelCostPerKm = dieselPrice / Math.max(0.5, fuelEfficiency);
    const variableCostPerKm = fuelCostPerKm + maintenanceAndTiresPerKm;
    const variableCostPerVehicle = monthlyKmPerVehicle * variableCostPerKm;
    const totalFleetVariableCost = variableCostPerVehicle * fleetSize;

    // Custo Total Próprio
    const totalOwnFleetCost = totalFleetFixedCost + totalFleetVariableCost;
    const ownCostPerKm = totalOwnFleetCost / Math.max(1, totalFleetMonthlyKm);
    const ownCostPerVehicle = totalOwnFleetCost / Math.max(1, fleetSize);

    // 2. CUSTOS DA FROTA TERCEIRIZADA (MENSAL)
    const outsourcedDirectCost = totalFleetMonthlyKm * outsourcedRatePerKm;
    const outsourcedManagementCost = outsourcedDirectCost * (outsourcedAdminOverheadPercent / 100);
    const totalOutsourcedCost = outsourcedDirectCost + outsourcedManagementCost;
    const outsourcedCostPerKm = totalOutsourcedCost / Math.max(1, totalFleetMonthlyKm);
    const outsourcedCostPerVehicle = totalOutsourcedCost / Math.max(1, fleetSize);

    // 3. ANÁLISE COMPARATIVA
    const costDifferenceMonthly = Math.abs(totalOwnFleetCost - totalOutsourcedCost);
    const costDifferenceYearly = costDifferenceMonthly * 12;
    const percentSavings = (costDifferenceMonthly / Math.max(totalOwnFleetCost, totalOutsourcedCost)) * 100;
    const isOwnCheaper = totalOwnFleetCost < totalOutsourcedCost;

    // 4. PONTO DE EQUILÍBRIO DE QUILOMETRAGEM (BREAK-EVEN KM MENSAL POR VEÍCULO)
    // Onde Custo Fixo + (Km * Custo Variável) = Km * Tarifa Terceirizada
    // Km * (Tarifa Terceirizada - Custo Variável) = Custo Fixo
    // Km = Custo Fixo / (Tarifa Terceirizada - Custo Variável)
    const marginContributionKm = outsourcedRatePerKm * (1 + outsourcedAdminOverheadPercent / 100) - variableCostPerKm;
    let breakEvenKmPerVehicle = 0;
    if (marginContributionKm > 0) {
      breakEvenKmPerVehicle = Math.round(fixedCostPerVehicle / marginContributionKm);
    }

    // 5. ANÁLISE DE RISCO DE QUEDA DE DEMANDA (-30%)
    const lowSeasonKm = totalFleetMonthlyKm * 0.7;
    const ownCostLowSeason = totalFleetFixedCost + (lowSeasonKm * variableCostPerKm);
    const outsourcedCostLowSeason = (lowSeasonKm * outsourcedRatePerKm) * (1 + outsourcedAdminOverheadPercent / 100);

    // Veredito Executivo
    let recommendationTitle = "";
    let recommendationDescription = "";

    if (isOwnCheaper && monthlyKmPerVehicle > breakEvenKmPerVehicle * 1.15) {
      recommendationTitle = "🚛 Manter ou Investir em Frota Própria";
      recommendationDescription = `Com uma rodagem de ${monthlyKmPerVehicle.toLocaleString()} km/mês por veículo, a alta quilometragem dilui perfeitamente os custos fixos (motoristas CLT, depreciação e seguros). A frota própria gera uma economia de R$ ${costDifferenceMonthly.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}/mês (R$ ${costDifferenceYearly.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}/ano), além de garantir padronização e domínio absoluto do nível de serviço.`;
    } else if (!isOwnCheaper) {
      recommendationTitle = "🤝 Terceirizar Operação (Autônomos / Agregados)";
      recommendationDescription = `Terceirizar é R$ ${costDifferenceMonthly.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}/mês mais econômico para o volume atual. Você elimina passivos trabalhistas de motoristas CLT, riscos de desvalorização dos caminhões e não fica com despesas fixas pesadas caso ocorra queda de vendas ou sazonalidade.`;
    } else {
      recommendationTitle = "⚖ Empate Técnico: Operação Híbrida Recomendada";
      recommendationDescription = `Os custos estão muito próximos (diferença de apenas ${percentSavings.toFixed(1)}%). A melhor estratégia para este perfil é a **Frota Híbrida**: manter uma base própria para a demanda fixa regular e terceirizar os picos sazonais com autônomos ou agregados spot.`;
    }

    return {
      totalFleetMonthlyKm,
      fixedCostPerVehicle,
      totalFleetFixedCost,
      variableCostPerKm,
      totalFleetVariableCost,
      totalOwnFleetCost,
      ownCostPerKm,
      ownCostPerVehicle,
      totalOutsourcedCost,
      outsourcedCostPerKm,
      outsourcedCostPerVehicle,
      costDifferenceMonthly,
      costDifferenceYearly,
      percentSavings,
      isOwnCheaper,
      breakEvenKmPerVehicle,
      ownCostLowSeason,
      outsourcedCostLowSeason,
      recommendationTitle,
      recommendationDescription,
    };
  }, [
    fleetSize,
    monthlyKmPerVehicle,
    dieselPrice,
    fuelEfficiency,
    vehicleDepreciationOrFinancing,
    driverBaseSalary,
    laborChargesPercent,
    insuranceAndTrackerMonthly,
    ipvaAndTaxesMonthly,
    maintenanceAndTiresPerKm,
    outsourcedRatePerKm,
    outsourcedAdminOverheadPercent,
  ]);

  return (
    <>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 no-print">
        {/* COLUNA ESQUERDA: PARÂMETROS E FORMULÁRIO (5 COLUNAS) */}
        <div className="lg:col-span-5 space-y-6">
          {/* Card 1: Escopo da Operação */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm space-y-4">
            <div className="flex items-center gap-2 text-slate-900 font-bold text-sm">
              <span className="w-2.5 h-2.5 bg-secondary rounded-full"></span>
              Dimensão da Frota e Rodagem
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="fleetSize" className="block text-xs font-semibold text-slate-700 mb-1">
                  Qtd de Veículos
                </label>
                <input
                  id="fleetSize"
                  type="number"
                  min="1"
                  max="100"
                  value={fleetSize}
                  onChange={(e) => setFleetSize(Math.max(1, Number(e.target.value)))}
                  className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary/20 focus:border-secondary text-slate-800 bg-white font-bold"
                />
              </div>

              <div>
                <label htmlFor="monthlyKm" className="block text-xs font-semibold text-slate-700 mb-1">
                  Rodagem/mês por Carro (km)
                </label>
                <input
                  id="monthlyKm"
                  type="number"
                  step="250"
                  min="500"
                  max="25000"
                  value={monthlyKmPerVehicle}
                  onChange={(e) => setMonthlyKmPerVehicle(Math.max(100, Number(e.target.value)))}
                  className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary/20 focus:border-secondary text-slate-800 bg-white font-bold"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="diesel" className="block text-[11px] font-semibold text-slate-600 mb-1">
                  Preço do Diesel (R$/L)
                </label>
                <input
                  id="diesel"
                  type="number"
                  step="0.05"
                  min="3"
                  value={dieselPrice}
                  onChange={(e) => setDieselPrice(Math.max(1, Number(e.target.value)))}
                  className="w-full px-2.5 py-1.5 text-xs border border-slate-200 rounded-lg text-slate-800"
                />
              </div>

              <div>
                <label htmlFor="efficiency" className="block text-[11px] font-semibold text-slate-600 mb-1">
                  Média Consumo (km/L)
                </label>
                <input
                  id="efficiency"
                  type="number"
                  step="0.1"
                  min="1"
                  max="15"
                  value={fuelEfficiency}
                  onChange={(e) => setFuelEfficiency(Math.max(0.5, Number(e.target.value)))}
                  className="w-full px-2.5 py-1.5 text-xs border border-slate-200 rounded-lg text-slate-800"
                />
              </div>
            </div>
          </div>

          {/* Card 2: Custos de Manter Frota Própria */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm space-y-4">
            <span className="text-slate-900 font-bold text-sm flex items-center gap-2">
              <span className="w-2.5 h-2.5 bg-blue-600 rounded-full"></span>
              Custos Próprios por Veículo / Motorista
            </span>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="depreciation" className="block text-[11px] font-semibold text-slate-600 mb-1">
                  Financ./Depreciação (R$/mês)
                </label>
                <input
                  id="depreciation"
                  type="number"
                  step="200"
                  min="0"
                  value={vehicleDepreciationOrFinancing}
                  onChange={(e) => setVehicleDepreciationOrFinancing(Math.max(0, Number(e.target.value)))}
                  className="w-full px-2.5 py-1.5 text-xs border border-slate-200 rounded-lg text-slate-800"
                />
              </div>

              <div>
                <label htmlFor="driverSalary" className="block text-[11px] font-semibold text-slate-600 mb-1">
                  Salário Base CLT (R$/mês)
                </label>
                <input
                  id="driverSalary"
                  type="number"
                  step="100"
                  min="1500"
                  value={driverBaseSalary}
                  onChange={(e) => setDriverBaseSalary(Math.max(0, Number(e.target.value)))}
                  className="w-full px-2.5 py-1.5 text-xs border border-slate-200 rounded-lg text-slate-800"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="charges" className="block text-[11px] font-semibold text-slate-600 mb-1">
                  Encargos Trabalhistas (%)
                </label>
                <input
                  id="charges"
                  type="number"
                  step="5"
                  min="30"
                  max="120"
                  value={laborChargesPercent}
                  onChange={(e) => setLaborChargesPercent(Math.max(0, Number(e.target.value)))}
                  className="w-full px-2.5 py-1.5 text-xs border border-slate-200 rounded-lg text-slate-800"
                />
              </div>

              <div>
                <label htmlFor="insurance" className="block text-[11px] font-semibold text-slate-600 mb-1">
                  Seguro + Rastreamento (R$/mês)
                </label>
                <input
                  id="insurance"
                  type="number"
                  step="100"
                  min="0"
                  value={insuranceAndTrackerMonthly}
                  onChange={(e) => setInsuranceAndTrackerMonthly(Math.max(0, Number(e.target.value)))}
                  className="w-full px-2.5 py-1.5 text-xs border border-slate-200 rounded-lg text-slate-800"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="taxes" className="block text-[11px] font-semibold text-slate-600 mb-1">
                  IPVA/Licenc./mês (R$)
                </label>
                <input
                  id="taxes"
                  type="number"
                  step="50"
                  min="0"
                  value={ipvaAndTaxesMonthly}
                  onChange={(e) => setIpvaAndTaxesMonthly(Math.max(0, Number(e.target.value)))}
                  className="w-full px-2.5 py-1.5 text-xs border border-slate-200 rounded-lg text-slate-800"
                />
              </div>

              <div>
                <label htmlFor="maintenanceKm" className="block text-[11px] font-semibold text-slate-600 mb-1">
                  Manut.+ Pneus (R$/km)
                </label>
                <input
                  id="maintenanceKm"
                  type="number"
                  step="0.05"
                  min="0.1"
                  value={maintenanceAndTiresPerKm}
                  onChange={(e) => setMaintenanceAndTiresPerKm(Math.max(0, Number(e.target.value)))}
                  className="w-full px-2.5 py-1.5 text-xs border border-slate-200 rounded-lg text-slate-800"
                />
              </div>
            </div>
          </div>

          {/* Card 3: Custos de Terceirização Equivalente */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm space-y-4">
            <span className="text-slate-900 font-bold text-sm flex items-center gap-2">
              <span className="w-2.5 h-2.5 bg-amber-500 rounded-full"></span>
              Cotação Terceirizada (Transportadora / Agregado)
            </span>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="outsourcedRate" className="block text-[11px] font-semibold text-slate-600 mb-1">
                  Tarifa Terceirizada (R$/km)
                </label>
                <input
                  id="outsourcedRate"
                  type="number"
                  step="0.1"
                  min="1"
                  value={outsourcedRatePerKm}
                  onChange={(e) => setOutsourcedRatePerKm(Math.max(0.5, Number(e.target.value)))}
                  className="w-full px-2.5 py-1.5 text-xs border border-slate-200 rounded-lg text-slate-800 font-bold"
                />
              </div>

              <div>
                <label htmlFor="overhead" className="block text-[11px] font-semibold text-slate-600 mb-1">
                  Overhead Gestão Frete (%)
                </label>
                <input
                  id="overhead"
                  type="number"
                  step="1"
                  min="0"
                  max="20"
                  value={outsourcedAdminOverheadPercent}
                  onChange={(e) => setOutsourcedAdminOverheadPercent(Math.max(0, Number(e.target.value)))}
                  className="w-full px-2.5 py-1.5 text-xs border border-slate-200 rounded-lg text-slate-800"
                />
              </div>
            </div>
          </div>
        </div>

        {/* COLUNA DIREITA: RESULTADOS FINANCEIROS, BREAK-EVEN E ANÁLISE DE RISCO (7 COLUNAS) */}
        <div className="lg:col-span-7 space-y-6">
          {/* Card 1: VEREDITO EXECUTIVO FRETE LAB */}
          <div
            className={`p-6 rounded-2xl border shadow-md transition-all ${
              calculations.isOwnCheaper
                ? "bg-slate-900 border-emerald-500/40 text-white"
                : "bg-slate-900 border-amber-500/40 text-white"
            }`}
          >
            <div className="flex items-center justify-between gap-3 mb-2">
              <span className="text-secondary text-xs uppercase font-extrabold tracking-wider">
                Parecer de Viabilidade Operacional
              </span>
              <span
                className={`text-xs font-black px-2.5 py-0.5 rounded-full ${
                  calculations.isOwnCheaper
                    ? "bg-emerald-500 text-slate-950"
                    : "bg-amber-400 text-slate-950"
                }`}
              >
                {calculations.isOwnCheaper ? "Frota Própria Mais Barata" : "Terceirização Mais Vantajosa"}
              </span>
            </div>

            <h3 className="text-xl font-black mb-3 text-white">{calculations.recommendationTitle}</h3>
            <p className="text-xs leading-relaxed text-slate-300">{calculations.recommendationDescription}</p>

            <div className="mt-5 pt-4 border-t border-slate-800 grid grid-cols-2 sm:grid-cols-3 gap-3 text-center">
              <div className="bg-slate-800/70 p-2.5 rounded-xl border border-slate-700/60">
                <span className="text-[10px] text-slate-400 block">Diferença Mensal</span>
                <span className="text-lg font-black text-white">
                  R$ {calculations.costDifferenceMonthly.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </span>
                <span className="text-[10px] text-slate-400 block">({calculations.percentSavings.toFixed(1)}%)</span>
              </div>
              <div className="bg-slate-800/70 p-2.5 rounded-xl border border-slate-700/60">
                <span className="text-[10px] text-slate-400 block">Impacto Anualizado</span>
                <span className="text-lg font-black text-emerald-400">
                  R$ {calculations.costDifferenceYearly.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </span>
                <span className="text-[10px] text-slate-400 block">ao ano</span>
              </div>
              <div className="bg-slate-800/70 p-2.5 rounded-xl border border-slate-700/60 col-span-2 sm:col-span-1">
                <span className="text-[10px] text-slate-400 block">Ponto de Equilíbrio (Break-even)</span>
                <span className="text-lg font-black text-cyan-300">
                  {calculations.breakEvenKmPerVehicle > 0 ? `${calculations.breakEvenKmPerVehicle.toLocaleString()} km` : "N/D"}
                </span>
                <span className="text-[10px] text-slate-400 block">km/mês por veículo</span>
              </div>
            </div>
          </div>

          {/* Card 2: COMPARATIVO LADO A LADO: PRÓPRIA VS TERCEIRIZADA */}
          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden">
            <div className="p-4 bg-slate-900 text-white flex items-center justify-between">
              <div>
                <h4 className="font-extrabold text-sm tracking-tight text-white flex items-center gap-2">
                  <span>📊</span> Matriz de Custos Totais: {fleetSize} Veículo(s) ({calculations.totalFleetMonthlyKm.toLocaleString()} km/mês)
                </h4>
                <p className="text-xs text-slate-400">Detalhamento para apresentação financeira e diretoria</p>
              </div>
              <button
                type="button"
                onClick={() => window.print()}
                className="px-3 py-1.5 bg-secondary hover:bg-secondary-hover text-white text-xs font-bold rounded-lg transition-all shadow-sm cursor-pointer"
              >
                🖨 Imprimir Parecer
              </button>
            </div>

            <div className="p-5 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Frota Própria */}
                <div
                  className={`border rounded-xl p-4 space-y-3 ${
                    calculations.isOwnCheaper
                      ? "border-emerald-500 bg-emerald-50/20 shadow-sm"
                      : "border-slate-200 bg-slate-50/50"
                  }`}
                >
                  <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                    <span className="text-xs font-bold text-slate-900">🚛 Frota Própria</span>
                    <span className="text-[10px] px-2 py-0.5 rounded bg-blue-100 text-blue-800 font-semibold">
                      Ativo da Empresa
                    </span>
                  </div>

                  <div className="space-y-2 text-xs text-slate-600">
                    <div className="flex justify-between">
                      <span>Custo Fixo Total (Folha + Deprec.):</span>
                      <span className="font-semibold text-slate-800">
                        R$ {calculations.totalFleetFixedCost.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>Custo Variável (Diesel + Manut.):</span>
                      <span className="font-semibold text-slate-800">
                        R$ {calculations.totalFleetVariableCost.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </span>
                    </div>
                    <div className="flex justify-between pt-1 border-t border-slate-200">
                      <span className="font-bold text-slate-900">Total Mensal Próprio:</span>
                      <span className="font-black text-sm text-slate-900">
                        R$ {calculations.totalOwnFleetCost.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </span>
                    </div>
                    <div className="flex justify-between text-[11px] text-slate-500">
                      <span>Custo Efetivo por km:</span>
                      <span className="font-bold text-slate-700">R$ {calculations.ownCostPerKm.toFixed(2)}/km</span>
                    </div>
                  </div>
                </div>

                {/* Frota Terceirizada */}
                <div
                  className={`border rounded-xl p-4 space-y-3 ${
                    !calculations.isOwnCheaper
                      ? "border-amber-500 bg-amber-50/20 shadow-sm"
                      : "border-slate-200 bg-slate-50/50"
                  }`}
                >
                  <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                    <span className="text-xs font-bold text-slate-900">🤝 Frota Terceirizada</span>
                    <span className="text-[10px] px-2 py-0.5 rounded bg-amber-100 text-amber-800 font-semibold">
                      Serviço Sob Demanda
                    </span>
                  </div>

                  <div className="space-y-2 text-xs text-slate-600">
                    <div className="flex justify-between">
                      <span>Custo Fixo Operacional:</span>
                      <span className="font-semibold text-emerald-700">R$ 0,00 (Sem passivo)</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Fretes Diretos ({outsourcedRatePerKm.toFixed(2)}/km):</span>
                      <span className="font-semibold text-slate-800">
                        R$ {(calculations.totalFleetMonthlyKm * outsourcedRatePerKm).toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </span>
                    </div>
                    <div className="flex justify-between pt-1 border-t border-slate-200">
                      <span className="font-bold text-slate-900">Total Mensal Terceirizado:</span>
                      <span className="font-black text-sm text-slate-900">
                        R$ {calculations.totalOutsourcedCost.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </span>
                    </div>
                    <div className="flex justify-between text-[11px] text-slate-500">
                      <span>Custo Efetivo por km:</span>
                      <span className="font-bold text-slate-700">R$ {calculations.outsourcedCostPerKm.toFixed(2)}/km</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Stress Test: O que acontece se a demanda cair 30%? */}
              <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-2 text-xs">
                <span className="font-bold text-slate-800 block">
                  ⚠️ Teste de Estresse: E se a demanda cair 30% em períodos de baixa?
                </span>
                <p className="text-slate-600 leading-relaxed">
                  Na <strong>Frota Própria</strong>, seu custo mensal cairá para apenas{" "}
                  <strong>R$ {calculations.ownCostLowSeason.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</strong>,
                  pois todos os salários CLT, seguros e depreciação continuam sendo pagos mesmo com os caminhões parados no pátio.
                  Já na <strong>Frota Terceirizada</strong>, o custo acompanha a queda e cai diretamente para{" "}
                  <strong>R$ {calculations.outsourcedCostLowSeason.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</strong>.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Relatório Técnico de Impressão */}
      <PrintReportTemplate
        reportTitle="Estudo de Viabilidade: Frota Própria vs Frota Terceirizada"
        parameters={[
          { label: "Veículos Avaliados", value: `${fleetSize} unidade(s)` },
          { label: "Quilometragem Média por Veículo", value: `${monthlyKmPerVehicle.toLocaleString()} km/mês` },
          { label: "Quilometragem Total da Frota", value: `${calculations.totalFleetMonthlyKm.toLocaleString()} km/mês` },
          { label: "Custo Fixo Mensal Próprio por Carro", value: `R$ ${calculations.fixedCostPerVehicle.toFixed(2)}` },
          { label: "Custo Variável Próprio por km", value: `R$ ${calculations.variableCostPerKm.toFixed(2)}/km` },
          { label: "Tarifa Terceirizada Contratada", value: `R$ ${outsourcedRatePerKm.toFixed(2)}/km` },
        ]}
        results={[
          { label: "Custo Mensal Frota Própria", value: `R$ ${calculations.totalOwnFleetCost.toFixed(2)} (R$ ${calculations.ownCostPerKm.toFixed(2)}/km)` },
          { label: "Custo Mensal Frota Terceirizada", value: `R$ ${calculations.totalOutsourcedCost.toFixed(2)} (R$ ${calculations.outsourcedCostPerKm.toFixed(2)}/km)`, isHighlight: true },
          { label: "Economia Mensal Estimada", value: `R$ ${calculations.costDifferenceMonthly.toFixed(2)} (${calculations.percentSavings.toFixed(1)}%)`, isHighlight: true },
          { label: "Impacto Anualizado", value: `R$ ${calculations.costDifferenceYearly.toFixed(2)} ao ano`, isBold: true },
          { label: "Ponto de Equilíbrio (Break-Even)", value: `${calculations.breakEvenKmPerVehicle.toLocaleString()} km/mês por veículo` },
          { label: "Recomendação Operacional", value: calculations.recommendationTitle },
        ]}
        notes="Análise elaborada pelo simulador oficial do FreteLab (fretelab.com.br). Recomenda-se avaliar a sazonalidade e particularidades sindicais antes da tomada de decisão de aquisição de ativos."
      />
    </>
  );
}
