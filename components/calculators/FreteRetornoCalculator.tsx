"use client";

import { useState, useMemo } from "react";
import PrintReportTemplate from "../shared/PrintReportTemplate";

export default function FreteRetornoCalculator() {
  // Inputs da Rota e Viagem
  const [returnDistanceKm, setReturnDistanceKm] = useState<number>(850);
  const [offeredFreight, setOfferedFreight] = useState<number>(3800); // R$ ofertado para a volta
  const [dieselPrice, setDieselPrice] = useState<number>(6.19); // R$/litro

  // Consumo de Combustível (Vazio vs Carregado)
  const [consumptionEmpty, setConsumptionEmpty] = useState<number>(3.2); // km/l vazio
  const [consumptionLoaded, setConsumptionLoaded] = useState<number>(2.4); // km/l com carga

  // Pedágios e Eixos Suspensos
  const [tollCostLoaded, setTollCostLoaded] = useState<number>(340); // R$ pedágio integral da rota carregada = vale-pedágio do contratante (Lei 10.209/2001), fora do custo
  const [hasSuspendedAxleDiscount, setHasSuspendedAxleDiscount] = useState<boolean>(true); // Lei 13.103/2015
  const [tollCostEmptyCustom, setTollCostEmptyCustom] = useState<number>(210); // R$ pedágio vazio

  // Custos Adicionais e Tempo de Espera
  const [waitingHours, setWaitingHours] = useState<number>(12); // horas perdidas aguardando carregar/descarregar
  const [hourlyOpportunityCost, setHourlyOpportunityCost] = useState<number>(45); // custo estimado da hora parada (R$/h)
  const [helpersAndTaxes, setHelpersAndTaxes] = useState<number>(250); // chapa, comissão de agenciador, lona/cintas, taxas
  const [desiredProfitMargin, setDesiredProfitMargin] = useState<number>(20); // margem desejada %

  const calculations = useMemo(() => {
    // 1. CUSTO DE VOLTAR VAZIO
    const litersEmpty = returnDistanceKm / Math.max(0.5, consumptionEmpty);
    const dieselCostEmpty = litersEmpty * dieselPrice;
    const tollEmpty = hasSuspendedAxleDiscount ? tollCostEmptyCustom : tollCostLoaded;
    const totalCostEmpty = dieselCostEmpty + tollEmpty;

    // 2. CUSTO DE VOLTAR CARREGADO
    const litersLoaded = returnDistanceKm / Math.max(0.5, consumptionLoaded);
    const dieselCostLoaded = litersLoaded * dieselPrice;
    const tollLoaded = tollCostLoaded;
    const waitingCost = waitingHours * hourlyOpportunityCost;
    const extraTireWearAndMaintenance = returnDistanceKm * 0.45; // desgaste extra por km rodando pesado

    // Pedágio do retorno carregado é vale-pedágio do contratante desse frete
    // (Lei nº 10.209/2001): não é custo do transportador, fica fora da conta.
    const totalCostLoaded =
      dieselCostLoaded + helpersAndTaxes + waitingCost + extraTireWearAndMaintenance;

    // 3. CUSTO MARGINAL (Diferença real entre carregar e voltar vazio)
    // Para compensar, o frete deve pagar pelo menos esse custo marginal adicional:
    const marginalDieselCost = dieselCostLoaded - dieselCostEmpty;
    const marginalTollCost = 0 - tollEmpty; // carregado: vale do contratante; aceitar a carga ainda economiza o pedágio do retorno vazio
    const marginalExpenses = marginalDieselCost + marginalTollCost + helpersAndTaxes + waitingCost + extraTireWearAndMaintenance;

    // 4. PONTO DE EQUILÍBRIO (Break-Even)
    // O valor do frete que cobre os custos da volta com carga:
    const breakEvenFreightCost = totalCostLoaded;
    // O valor mínimo aceitável (que cobre exatamente os custos e paga a volta):
    const suggestedMinimumFreight = totalCostLoaded / (1 - desiredProfitMargin / 100);

    // 5. RESULTADO LÍQUIDO DA OFERTA ATUAL
    const netProfitOfReturn = offeredFreight - totalCostLoaded;
    // Ganho comparativo em relação a voltar vazio (que é prejuízo certo de totalCostEmpty):
    const advantageOverEmpty = netProfitOfReturn - (-totalCostEmpty);

    // 6. STATUS / VEREDITO DO SEMÁFORO
    let verdictType: "bom" | "alerta" | "cilada" = "alerta";
    let verdictTitle = "";
    let verdictDescription = "";

    if (netProfitOfReturn >= totalCostLoaded * (desiredProfitMargin / 100)) {
      verdictType = "bom";
      verdictTitle = "🟢 Excelente Negócio: Vale a Pena Pegar!";
      verdictDescription = `O frete de R$ ${offeredFreight.toLocaleString("pt-BR", { minimumFractionDigits: 2 })} cobre integralmente o diesel carregado, hora de espera (o pedágio da volta carregada é vale-pedágio do contratante, fora do frete) e gera um lucro líquido de R$ ${netProfitOfReturn.toLocaleString("pt-BR", { minimumFractionDigits: 2 })} (${((netProfitOfReturn / offeredFreight) * 100).toFixed(1)}% de margem). É R$ ${advantageOverEmpty.toLocaleString("pt-BR", { minimumFractionDigits: 2 })} mais vantajoso do que voltar vazio.`;
    } else if (netProfitOfReturn > 0) {
      verdictType = "alerta";
      verdictTitle = "🟡 Compensa com Ressalvas: Margem Apertada";
      verdictDescription = `O valor oferecido cobre os custos operacionais da volta e sobra R$ ${netProfitOfReturn.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}, mas a margem é baixa para o desgaste do caminhão. Só aceite se o carregamento for imediato (menos de ${waitingHours}h) e o pagamento for à vista/sem carta-frete duvidosa.`;
    } else if (advantageOverEmpty > 0 && netProfitOfReturn <= 0) {
      verdictType = "alerta";
      verdictTitle = "🟡 Ajuda no Diesel, mas não dá Lucro";
      verdictDescription = `Você terá um resultado contábil negativo de R$ ${Math.abs(netProfitOfReturn).toFixed(2)}, porém gastará menos do que voltar 100% vazio (onde o prejuízo seco seria de R$ ${totalCostEmpty.toFixed(2)}). Avalie se o risco de atrasos na descarga ou avarias compensa essa pequena ajuda de custo.`;
    } else {
      verdictType = "cilada";
      verdictTitle = "🔴 Cilada: Melhor Voltar Vazio!";
      verdictDescription = `Cuidado! Esse frete não paga nem o custo extra de rodar pesado. Você gastará R$ ${totalCostLoaded.toLocaleString("pt-BR", { minimumFractionDigits: 2 })} entre diesel adicional, desgaste de pneus e tempo perdido (mesmo com o pedágio da volta sendo vale-pedágio do contratante), acumulando um prejuízo de R$ ${Math.abs(netProfitOfReturn).toLocaleString("pt-BR", { minimumFractionDigits: 2 })}. Voltar vazio é mais rápido, poupa seu veículo e evita dor de cabeça.`;
    }

    return {
      dieselCostEmpty,
      tollEmpty,
      totalCostEmpty,
      dieselCostLoaded,
      tollLoaded,
      waitingCost,
      extraTireWearAndMaintenance,
      totalCostLoaded,
      marginalExpenses,
      breakEvenFreightCost,
      suggestedMinimumFreight,
      netProfitOfReturn,
      advantageOverEmpty,
      verdictType,
      verdictTitle,
      verdictDescription,
    };
  }, [
    returnDistanceKm,
    offeredFreight,
    dieselPrice,
    consumptionEmpty,
    consumptionLoaded,
    tollCostLoaded,
    hasSuspendedAxleDiscount,
    tollCostEmptyCustom,
    waitingHours,
    hourlyOpportunityCost,
    helpersAndTaxes,
    desiredProfitMargin,
  ]);

  return (
    <>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 no-print">
        {/* COLUNA ESQUERDA: PARÂMETROS E FORMULÁRIO (5 COLUNAS) */}
        <div className="lg:col-span-5 space-y-6">
          {/* Card 1: Rota e Proposta Ofertada */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm space-y-4">
            <div className="flex items-center gap-2 text-slate-900 font-bold text-sm">
              <span className="w-2.5 h-2.5 bg-secondary rounded-full"></span>
              Proposta do Frete de Retorno
            </div>

            <div>
              <label htmlFor="returnDistance" className="block text-xs font-semibold text-slate-700 mb-1">
                Distância da Viagem de Retorno: {returnDistanceKm} km
              </label>
              <input
                id="returnDistance"
                type="range"
                min="50"
                max="3500"
                step="25"
                value={returnDistanceKm}
                onChange={(e) => setReturnDistanceKm(Number(e.target.value))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-secondary"
              />
              <div className="flex justify-between text-[11px] text-slate-400 mt-1">
                <span>50 km</span>
                <span>3.500 km</span>
              </div>
            </div>

            <div>
              <label htmlFor="offeredFreight" className="block text-xs font-semibold text-slate-700 mb-1">
                Valor Bruto Oferecido para a Carga de Retorno (R$)
              </label>
              <div className="relative">
                <span className="absolute left-3 top-2 text-slate-400 text-sm font-semibold">R$</span>
                <input
                  id="offeredFreight"
                  type="number"
                  step="50"
                  min="0"
                  value={offeredFreight}
                  onChange={(e) => setOfferedFreight(Math.max(0, Number(e.target.value)))}
                  className="w-full pl-9 pr-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary/20 focus:border-secondary text-slate-800 bg-white font-semibold"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="dieselPrice" className="block text-xs font-semibold text-slate-700 mb-1">
                  Preço do Diesel (R$/L)
                </label>
                <input
                  id="dieselPrice"
                  type="number"
                  step="0.05"
                  min="3"
                  value={dieselPrice}
                  onChange={(e) => setDieselPrice(Math.max(1, Number(e.target.value)))}
                  className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg text-slate-800"
                />
              </div>
              <div>
                <label htmlFor="desiredMargin" className="block text-xs font-semibold text-slate-700 mb-1">
                  Margem Desejada (%)
                </label>
                <input
                  id="desiredMargin"
                  type="number"
                  step="1"
                  min="5"
                  max="60"
                  value={desiredProfitMargin}
                  onChange={(e) => setDesiredProfitMargin(Math.max(0, Number(e.target.value)))}
                  className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg text-slate-800"
                />
              </div>
            </div>
          </div>

          {/* Card 2: Comparativo de Consumo e Pedágios */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-slate-900 font-bold text-sm flex items-center gap-2">
                <span className="w-2.5 h-2.5 bg-blue-600 rounded-full"></span>
                Consumo e Pedágio (Vale do Contratante vs Retorno Vazio)
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="consumptionEmpty" className="block text-[11px] font-semibold text-slate-600 mb-1">
                  Média Vazio (km/l)
                </label>
                <input
                  id="consumptionEmpty"
                  type="number"
                  step="0.1"
                  min="1"
                  max="10"
                  value={consumptionEmpty}
                  onChange={(e) => setConsumptionEmpty(Math.max(0.5, Number(e.target.value)))}
                  className="w-full px-3 py-1.5 text-xs border border-slate-200 rounded-lg text-slate-800 bg-slate-50/50"
                />
              </div>
              <div>
                <label htmlFor="consumptionLoaded" className="block text-[11px] font-semibold text-slate-600 mb-1">
                  Média Carregado (km/l)
                </label>
                <input
                  id="consumptionLoaded"
                  type="number"
                  step="0.1"
                  min="0.5"
                  max="8"
                  value={consumptionLoaded}
                  onChange={(e) => setConsumptionLoaded(Math.max(0.5, Number(e.target.value)))}
                  className="w-full px-3 py-1.5 text-xs border border-slate-200 rounded-lg text-slate-800 bg-slate-50/50"
                />
              </div>
            </div>

            <div className="space-y-3 pt-2 border-t border-slate-100">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="tollLoaded" className="block text-[11px] font-semibold text-slate-600 mb-1">
                    Vale-pedágio da volta carregada (R$)
                  </label>
                  <input
                    id="tollLoaded"
                    type="number"
                    min="0"
                    value={tollCostLoaded}
                    onChange={(e) => setTollCostLoaded(Math.max(0, Number(e.target.value)))}
                    className="w-full px-3 py-1.5 text-xs border border-slate-200 rounded-lg text-slate-800"
                  />
                </div>
                <div>
                  <label htmlFor="tollEmpty" className="block text-[11px] font-semibold text-slate-600 mb-1">
                    Pedágio Vazio (R$)
                  </label>
                  <input
                    id="tollEmpty"
                    type="number"
                    min="0"
                    value={tollCostEmptyCustom}
                    onChange={(e) => setTollCostEmptyCustom(Math.max(0, Number(e.target.value)))}
                    disabled={!hasSuspendedAxleDiscount}
                    className="w-full px-3 py-1.5 text-xs border border-slate-200 rounded-lg text-slate-800 disabled:opacity-50"
                  />
                </div>
              </div>

              <label className="flex items-center gap-2 cursor-pointer text-xs text-slate-600">
                <input
                  type="checkbox"
                  checked={hasSuspendedAxleDiscount}
                  onChange={(e) => setHasSuspendedAxleDiscount(e.target.checked)}
                  className="rounded text-secondary focus:ring-secondary"
                />
                Considerar isenção de eixos suspensos ao rodar vazio (Lei 13.103/15)
              </label>
              <p className="text-[11px] text-slate-500 leading-relaxed">
                O pedágio da volta carregada não entra no seu custo: por lei (Lei nº 10.209/2001), o contratante desse frete antecipa o vale-pedágio, separado do frete. O campo acima é só referência do valor a cobrar dele. Já o pedágio do retorno vazio é custo seu — por isso ele entra na Opção 1.
              </p>
            </div>
          </div>

          {/* Card 3: Custos Ocultos de Pátio e Despesas */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm space-y-4">
            <span className="text-slate-900 font-bold text-sm flex items-center gap-2">
              <span className="w-2.5 h-2.5 bg-amber-500 rounded-full"></span>
              Custos Ocultos de Espera e Despesas
            </span>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="waitingHours" className="block text-[11px] font-semibold text-slate-600 mb-1">
                  Espera Carga/Descarga (h)
                </label>
                <input
                  id="waitingHours"
                  type="number"
                  min="0"
                  max="120"
                  value={waitingHours}
                  onChange={(e) => setWaitingHours(Math.max(0, Number(e.target.value)))}
                  className="w-full px-3 py-1.5 text-xs border border-slate-200 rounded-lg text-slate-800"
                />
              </div>
              <div>
                <label htmlFor="hourlyCost" className="block text-[11px] font-semibold text-slate-600 mb-1">
                  Custo da Hora Parada (R$/h)
                </label>
                <input
                  id="hourlyCost"
                  type="number"
                  min="0"
                  value={hourlyOpportunityCost}
                  onChange={(e) => setHourlyOpportunityCost(Math.max(0, Number(e.target.value)))}
                  className="w-full px-3 py-1.5 text-xs border border-slate-200 rounded-lg text-slate-800"
                />
              </div>
            </div>

            <div>
              <label htmlFor="helpers" className="block text-[11px] font-semibold text-slate-600 mb-1">
                Outras Despesas (Chapa, Agenciador, Lona, Taxas) (R$)
              </label>
              <input
                id="helpers"
                type="number"
                min="0"
                value={helpersAndTaxes}
                onChange={(e) => setHelpersAndTaxes(Math.max(0, Number(e.target.value)))}
                className="w-full px-3 py-1.5 text-xs border border-slate-200 rounded-lg text-slate-800"
              />
            </div>
          </div>
        </div>

        {/* COLUNA DIREITA: RESULTADOS, SEMÁFORO E ANÁLISE COMPARATIVA (7 COLUNAS) */}
        <div className="lg:col-span-7 space-y-6">
          {/* Card 1: SEMÁFORO DO VEREDITO INTELIGENTE */}
          <div
            className={`p-6 rounded-2xl border shadow-md transition-all ${
              calculations.verdictType === "bom"
                ? "bg-emerald-950/90 border-emerald-500/40 text-emerald-50"
                : calculations.verdictType === "alerta"
                ? "bg-amber-950/90 border-amber-500/40 text-amber-50"
                : "bg-red-950/90 border-red-500/40 text-red-50"
            }`}
          >
            <div className="flex items-center justify-between gap-3 mb-2">
              <span className="text-xs uppercase font-extrabold tracking-wider opacity-80">
                Veredito do Simulador FreteLab
              </span>
              <span
                className={`text-xs font-black px-2.5 py-0.5 rounded-full ${
                  calculations.verdictType === "bom"
                    ? "bg-emerald-500 text-slate-950"
                    : calculations.verdictType === "alerta"
                    ? "bg-amber-400 text-slate-950"
                    : "bg-red-500 text-white"
                }`}
              >
                {calculations.verdictType === "bom"
                  ? "Recomendado"
                  : calculations.verdictType === "alerta"
                  ? "Atenção Redobrada"
                  : "Não Compensa"}
              </span>
            </div>

            <h3 className="text-xl font-black mb-3">{calculations.verdictTitle}</h3>
            <p className="text-xs leading-relaxed opacity-95">{calculations.verdictDescription}</p>

            <div className="mt-5 pt-4 border-t border-white/10 grid grid-cols-2 sm:grid-cols-3 gap-3 text-center">
              <div className="bg-black/20 p-2.5 rounded-xl">
                <span className="text-[10px] opacity-75 block">Resultado Líquido</span>
                <span className="text-lg font-black">
                  {calculations.netProfitOfReturn >= 0 ? "+" : ""}R${" "}
                  {calculations.netProfitOfReturn.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </span>
              </div>
              <div className="bg-black/20 p-2.5 rounded-xl">
                <span className="text-[10px] opacity-75 block">Custo de Voltar Vazio</span>
                <span className="text-lg font-black text-rose-300">
                  -R$ {calculations.totalCostEmpty.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </span>
              </div>
              <div className="bg-black/20 p-2.5 rounded-xl col-span-2 sm:col-span-1">
                <span className="text-[10px] opacity-75 block">Vantagem vs Vazio</span>
                <span className="text-lg font-black text-cyan-300">
                  +R$ {calculations.advantageOverEmpty.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </span>
              </div>
            </div>
          </div>

          {/* Card 2: COMPARATIVO LADO A LADO: VOLTAR VAZIO VS CARREGADO */}
          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden">
            <div className="p-4 bg-slate-900 text-white flex items-center justify-between">
              <div>
                <h4 className="font-extrabold text-sm tracking-tight text-white flex items-center gap-2">
                  <span>⚖</span> Comparativo Direto de Viabilidade
                </h4>
                <p className="text-xs text-slate-400">Detalhamento de gastos para tomada de decisão no pátio</p>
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
              <div className="grid grid-cols-2 gap-4">
                {/* Opção A: Voltar Vazio */}
                <div className="border border-slate-200 rounded-xl p-4 bg-slate-50/60 space-y-3">
                  <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                    <span className="text-xs font-bold text-slate-700">🚚 Opção 1: Voltar Vazio</span>
                    <span className="text-[10px] px-2 py-0.5 rounded bg-slate-200 text-slate-700 font-semibold">
                      Sem Espera
                    </span>
                  </div>

                  <div className="space-y-1.5 text-xs text-slate-600">
                    <div className="flex justify-between">
                      <span>Diesel ({consumptionEmpty} km/l):</span>
                      <span className="font-semibold text-slate-800">
                        R$ {calculations.dieselCostEmpty.toFixed(2)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>Pedágio (eixos suspensos):</span>
                      <span className="font-semibold text-slate-800">R$ {calculations.tollEmpty.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Tempo de Espera:</span>
                      <span className="font-semibold text-emerald-700">0h (Retorno direto)</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Desgaste de Pneus:</span>
                      <span className="font-semibold text-emerald-700">Mínimo</span>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-slate-200 flex justify-between items-center">
                    <span className="text-xs font-bold text-slate-900">Prejuízo Seco:</span>
                    <span className="text-sm font-black text-rose-700">
                      -R$ {calculations.totalCostEmpty.toFixed(2)}
                    </span>
                  </div>
                </div>

                {/* Opção B: Voltar Carregado com a Oferta */}
                <div className="border border-blue-200 rounded-xl p-4 bg-blue-50/30 space-y-3">
                  <div className="flex items-center justify-between border-b border-blue-200 pb-2">
                    <span className="text-xs font-bold text-blue-950">📦 Opção 2: Carregar Retorno</span>
                    <span className="text-[10px] px-2 py-0.5 rounded bg-blue-200 text-blue-900 font-semibold">
                      Oferta Atual
                    </span>
                  </div>

                  <div className="space-y-1.5 text-xs text-slate-600">
                    <div className="flex justify-between">
                      <span>Diesel ({consumptionLoaded} km/l):</span>
                      <span className="font-semibold text-slate-800">
                        R$ {calculations.dieselCostLoaded.toFixed(2)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>Pedágio (vale do contratante):</span>
                      <span className="font-semibold text-emerald-700">R$ 0,00 p/ você</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Custo de Espera ({waitingHours}h):</span>
                      <span className="font-semibold text-amber-700">R$ {calculations.waitingCost.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Chapa, Agenciador e Desgaste:</span>
                      <span className="font-semibold text-slate-800">
                        R$ {(helpersAndTaxes + calculations.extraTireWearAndMaintenance).toFixed(2)}
                      </span>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-blue-200 flex justify-between items-center">
                    <span className="text-xs font-bold text-slate-900">Custo Total da Viagem:</span>
                    <span className="text-sm font-black text-slate-900">
                      R$ {calculations.totalCostLoaded.toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>

              {/* Ponto de Equilíbrio e Frete Sugerido */}
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3">
                <span className="text-xs font-bold text-slate-800 block">
                  🎯 Metas de Negociação para este Frete de Retorno:
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="p-3 bg-white border border-slate-200 rounded-lg">
                    <span className="text-[11px] text-slate-500 block">Frete Mínimo de Empate (Zero a Zero):</span>
                    <span className="text-base font-extrabold text-slate-900">
                      R$ {calculations.breakEvenFreightCost.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </span>
                    <span className="text-[10px] text-slate-400 block mt-0.5">
                      Abaixo desse valor, você estará pagando do bolso para transportar carga alheia.
                    </span>
                  </div>
                  <div className="p-3 bg-white border border-slate-200 rounded-lg">
                    <span className="text-[11px] text-slate-500 block">Frete Justo com Lucro ({desiredProfitMargin}%):</span>
                    <span className="text-base font-extrabold text-secondary">
                      R$ {calculations.suggestedMinimumFreight.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </span>
                    <span className="text-[10px] text-slate-400 block mt-0.5">
                      Valor ideal para cobrir todas as despesas e remunerar dignamente sua viagem.
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Relatório Técnico de Impressão */}
      <PrintReportTemplate
        reportTitle="Análise de Viabilidade: Frete de Retorno vs Volta Vazia"
        parameters={[
          { label: "Distância do Retorno", value: `${returnDistanceKm} km` },
          { label: "Frete Bruto Oferecido", value: `R$ ${offeredFreight.toFixed(2)}` },
          { label: "Preço do Diesel", value: `R$ ${dieselPrice.toFixed(2)}/L` },
          { label: "Média de Consumo (Vazio / Carregado)", value: `${consumptionEmpty} km/l / ${consumptionLoaded} km/l` },
          { label: "Pedágio (retorno vazio = seu custo / volta carregada = vale do contratante)", value: `R$ ${calculations.tollEmpty.toFixed(2)} / R$ ${calculations.tollLoaded.toFixed(2)} (fora do frete)` },
          { label: "Tempo Estimado de Espera", value: `${waitingHours} horas` },
          { label: "Despesas Extras (Chapa, taxas, agenciamento)", value: `R$ ${helpersAndTaxes.toFixed(2)}` },
        ]}
        results={[
          { label: "Custo Total de Voltar Vazio", value: `-R$ ${calculations.totalCostEmpty.toFixed(2)}` },
          { label: "Custo Total de Voltar Carregado", value: `R$ ${calculations.totalCostLoaded.toFixed(2)}` },
          { label: "Resultado Líquido da Oferta", value: `R$ ${calculations.netProfitOfReturn.toFixed(2)}`, isHighlight: true },
          { label: "Frete Mínimo de Empate (Zero a Zero)", value: `R$ ${calculations.breakEvenFreightCost.toFixed(2)}`, isBold: true },
          { label: "Frete Sugerido com Lucro Justo", value: `R$ ${calculations.suggestedMinimumFreight.toFixed(2)}`, isHighlight: true },
          { label: "Veredito da Simulação", value: calculations.verdictTitle },
        ]}
        notes="Análise gerada pelo simulador oficial do FreteLab (fretelab.com.br). Recomenda-se sempre checar as condições de pagamento e prazos contratuais de descarga antes de fechar viagens de retorno."
      />
    </>
  );
}
