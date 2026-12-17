"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ANTT_CARGO_TYPES,
  ANTT_TABLE_INFO,
  availableAxles,
  getAnttCoefficient,
  type AnttOfficialCargoType,
  type AnttTableId,
} from "@/lib/anttCoefficients";
import { CONAB_FRETES } from "@/lib/conabFretes";

const BRL = (v: number) =>
  v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
const PCT = (v: number) =>
  `${v >= 0 ? "+" : ""}${v.toLocaleString("pt-BR", { maximumFractionDigits: 1 })}%`;
const KM = (v: number) => `${v.toLocaleString("pt-BR", { maximumFractionDigits: 0 })} km`;

const inputCls =
  "w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-slate-800 bg-white";
const labelCls = "block text-sm font-semibold text-slate-700 mb-2";
const hintCls = "text-xs text-slate-500 mt-1 leading-relaxed";

type CargoSelection = AnttOfficialCargoType | "special";
type TableMode = "auto" | "manual";
type Contracting = "full" | "traction";

const AXLE_LABELS: Record<number, string> = {
  2: "2 eixos",
  3: "3 eixos (truck)",
  4: "4 eixos",
  5: "5 eixos (carreta)",
  6: "6 eixos (carreta LS)",
  7: "7 eixos (bitrem)",
  9: "9 eixos (rodotrem)",
};

export default function ValeAPenaRodarCalculator() {
  const [distance, setDistance] = useState<number>(1000);
  const [cargoType, setCargoType] = useState<CargoSelection>("general");
  // Carga especial: a ANTT não tem tipo oficial; estimativa sobre um tipo oficial + adicional
  const [specialBase, setSpecialBase] = useState<AnttOfficialCargoType>("general");
  const [specialExtraPct, setSpecialExtraPct] = useState<number>(30);
  const [axles, setAxles] = useState<number>(6);
  const [offer, setOffer] = useState<number>(7000);
  // Vale-pedágio da ida: por lei (Lei nº 10.209/2001) é do contratante, antecipado e
  // fora do frete — campo apenas informativo, NÃO entra no custo nem no semáforo
  const [valePedagio, setValePedagio] = useState<number>(0);
  const [routeIdx, setRouteIdx] = useState<number>(-1);
  const [weight, setWeight] = useState<number>(30);
  // Tabela ANTT: automática (pela forma de contratação) ou manual
  const [tableMode, setTableMode] = useState<TableMode>("auto");
  const [contracting, setContracting] = useState<Contracting>("full");
  const [highPerformance, setHighPerformance] = useState<boolean>(false);
  const [manualTable, setManualTable] = useState<AnttTableId>("A");
  // Retorno vazio
  const [emptyReturn, setEmptyReturn] = useState<boolean>(false);
  const [returnDistance, setReturnDistance] = useState<number | null>(null); // null = mesma distância da ida
  const [emptyPct, setEmptyPct] = useState<number>(100); // % do retorno rodado vazio
  const [returnToll, setReturnToll] = useState<number | null>(null); // null = mesmo valor do vale-pedágio informado
  // Parâmetros do custo referencial estimado (editáveis pelo usuário)
  const [dieselPrice, setDieselPrice] = useState<number>(5.89);
  const [consumption, setConsumption] = useState<number>(2.5);
  const [maintPerKm, setMaintPerKm] = useState<number>(1.2);
  const [taxPct, setTaxPct] = useState<number>(12);
  const [copied, setCopied] = useState(false);

  const isSpecial = cargoType === "special";
  const officialCargo: AnttOfficialCargoType = isSpecial ? specialBase : cargoType;
  const cargoName = isSpecial
    ? "Carga especial (indivisível/excedente)"
    : ANTT_CARGO_TYPES[officialCargo].name;

  const table: AnttTableId =
    tableMode === "manual"
      ? manualTable
      : highPerformance
        ? contracting === "traction"
          ? "D"
          : "C"
        : contracting === "traction"
          ? "B"
          : "A";

  const axleOptions = availableAxles(officialCargo, table);
  const effectiveAxles = axleOptions.includes(axles)
    ? axles
    : (axleOptions.reduce((best, a) =>
        Math.abs(a - axles) < Math.abs(best - axles) ? a : best
      ) ?? axles);
  const axlesAdjusted = effectiveAxles !== axles;

  const r = useMemo(() => {
    const coef = getAnttCoefficient(officialCargo, table, effectiveAxles)!;
    const extraRate = isSpecial ? Math.max(specialExtraPct, 0) / 100 : 0;

    // Piso ANTT da ida (oficial) e, na carga especial, referência estimada com adicional
    const floorOutboundOfficial = distance * coef.ccd + coef.cc;
    const floorOutbound = floorOutboundOfficial * (1 + extraRate);

    // Retorno vazio: regra oficial 0,92 × km vazios × CCD (Res. 5.867/2020)
    const retDist = returnDistance ?? distance;
    const emptyKm = emptyReturn ? retDist * (Math.min(Math.max(emptyPct, 0), 100) / 100) : 0;
    const floorReturnOfficial = 0.92 * emptyKm * coef.ccd;
    const floorReturn = floorReturnOfficial * (1 + extraRate);
    const floor = floorOutbound + floorReturn;

    // Custo referencial: km totais (ida + retorno vazio) diluídos no frete de ida
    const totalKm = distance + emptyKm;
    // Pedágio da ida carregada é do contratante (vale-pedágio, Lei nº 10.209/2001):
    // fora do custo. Só o pedágio do retorno vazio é custo do transportador.
    const returnTollCost = emptyReturn && emptyKm > 0 ? (returnToll ?? valePedagio) : 0;
    const taxRate = Math.min(Math.max(taxPct, 0), 90) / 100;
    const costFor = (km: number, tollValue: number) => {
      const diesel = consumption > 0 ? (km / consumption) * dieselPrice : 0;
      const maint = km * maintPerKm;
      const base = diesel + maint + tollValue;
      return {
        diesel,
        maint,
        total: taxRate < 1 ? base / (1 - taxRate) : base,
      };
    };
    const cost = costFor(totalKm, returnTollCost);
    const costNoReturn = costFor(distance, 0);
    const refCost = cost.total;

    const route = routeIdx >= 0 ? CONAB_FRETES.rotas[routeIdx] : null;
    const conabTotal = route ? route.valorTonelada * weight : null;
    // Saudável = pelo menos 10% acima da maior referência (piso ou custo)
    const minToRun = Math.max(floor, refCost) * 1.1;
    const minToRunNoReturn =
      Math.max(floorOutbound, costNoReturn.total) * 1.1;
    const proposed = Math.ceil(Math.max(minToRun, conabTotal ?? 0) / 50) * 50;

    let level: "red" | "yellow" | "green";
    if (offer < floor) level = "red";
    else if (offer < minToRun) level = "yellow";
    else level = "green";

    return {
      coef,
      floorOutboundOfficial,
      floorOutbound,
      floorReturnOfficial,
      floorReturn,
      floor,
      retDist,
      emptyKm,
      totalKm,
      returnTollCost,
      diesel: cost.diesel,
      maint: cost.maint,
      refCost,
      refCostNoReturn: costNoReturn.total,
      route,
      conabTotal,
      minToRun,
      minToRunNoReturn,
      proposed,
      level,
    };
  }, [
    officialCargo, table, effectiveAxles, isSpecial, specialExtraPct, distance,
    emptyReturn, returnDistance, emptyPct, returnToll, valePedagio, dieselPrice,
    consumption, maintPerKm, taxPct, routeIdx, weight, offer,
  ]);

  const tableReason =
    tableMode === "manual"
      ? `Você selecionou manualmente a ${ANTT_TABLE_INFO[table].name}.`
      : `Tabela ${table} escolhida automaticamente: ${
          contracting === "traction"
            ? "contratação só da unidade de tração"
            : "contratação da composição completa/caminhão simples"
        }${highPerformance ? ", em operação de alto desempenho" : ", operação comum de lotação"}.`;

  const semaforo = {
    red: {
      emoji: "🔴",
      titulo: isSpecial
        ? "Não vale a pena — abaixo da referência da carga especial"
        : "Não vale a pena — abaixo do piso legal",
      texto: `A oferta está ${BRL(r.floor - offer)} abaixo ${
        isSpecial
          ? `da referência estimada para carga especial (piso oficial de ${ANTT_CARGO_TYPES[officialCargo].name.toLowerCase()} + ${specialExtraPct}% de adicional)`
          : `do piso mínimo da ANTT (Tabela ${table})`
      } para essa viagem${emptyReturn && r.emptyKm > 0 ? ", já contando o retorno vazio configurado" : ""}. Rodar assim é prejuízo na certa${
        isSpecial ? "" : " — e pagar abaixo do piso é ilegal para o contratante"
      }.`,
      cls: "bg-red-50 border-red-300 text-red-900",
      badge: "bg-red-600",
    },
    yellow: {
      emoji: "🟡",
      titulo: "Cobre a lei, mas aperta a margem",
      texto:
        offer < r.refCost
          ? `A oferta paga ${isSpecial ? "a referência da carga especial" : "o piso da ANTT"}, mas fica ${BRL(r.refCost - offer)} abaixo do seu custo referencial estimado (diesel, manutenção e impostos${emptyReturn && r.emptyKm > 0 ? ", incluindo o retorno vazio e o pedágio dele" : ""}). Você roda, mas "troca figurinha" e não forma caixa para manutenção.`
          : `A oferta cobre ${isSpecial ? "a referência" : "o piso"} e o custo estimado, mas está colada no mínimo — menos de 10% acima da maior referência. Qualquer imprevisto na estrada come o resultado. Negocie um pouco mais.`,
      cls: "bg-amber-50 border-amber-300 text-amber-900",
      badge: "bg-amber-500",
    },
    green: {
      emoji: "🟢",
      titulo: "Operação saudável — vale a pena rodar",
      texto: `A oferta supera ${isSpecial ? "a referência da carga especial" : "o piso da ANTT"} e o custo referencial estimado com margem de pelo menos 10% sobre a maior referência${
        r.conabTotal
          ? offer >= r.conabTotal
            ? " e está alinhada ou acima da média praticada na rota (CONAB)."
            : ", embora ainda abaixo da média praticada na rota (CONAB) — pode haver espaço para negociar."
          : "."
      }`,
      cls: "bg-emerald-50 border-emerald-300 text-emerald-900",
      badge: "bg-emerald-600",
    },
  }[r.level];

  const counterText = useMemo(() => {
    const lines = [
      `Olá! Sobre o frete de ${KM(distance)} (${cargoName.toLowerCase()}, ${effectiveAxles} eixos), a oferta de ${BRL(offer)} não fecha para a minha operação.`,
    ];
    if (isSpecial) {
      lines.push(
        `É carga especial (indivisível/excedente): a ANTT não tem tabela própria para esse tipo, então a referência é o piso oficial de ${ANTT_CARGO_TYPES[officialCargo].name.toLowerCase()} (Tabela ${table}, Portaria SUROC nº 22/2026), de ${BRL(r.floorOutboundOfficial)}, mais o adicional de ${specialExtraPct}% pelos custos de licença, escolta e restrições — referência de ${BRL(r.floorOutbound)} só na ida.`
      );
    } else {
      lines.push(
        `O piso mínimo da ANTT para essa viagem é ${BRL(r.floorOutbound)} (Tabela ${table} — ${ANTT_TABLE_INFO[table].short}, Portaria SUROC nº 22/2026).`
      );
    }
    if (emptyReturn && r.emptyKm > 0) {
      lines.push(
        `Além disso, nessa rota eu retorno vazio por ${KM(r.emptyKm)}: pela regra da ANTT (0,92 × CCD × distância de retorno), o retorno vazio vale ${BRL(r.floorReturn)} e precisa entrar na conta.`
      );
    }
    lines.push(
      `Meu custo referencial da viagem (diesel, manutenção e impostos${emptyReturn && r.emptyKm > 0 ? ", já com o retorno vazio e o pedágio dele" : ""}) fica em torno de ${BRL(r.refCost)}.`
    );
    if (r.route && r.conabTotal) {
      lines.push(
        `Na rota ${r.route.origem} → ${r.route.destino}, a média praticada registrada pela CONAB (${CONAB_FRETES.mesReferencia}) é de ${BRL(r.route.valorTonelada)}/t, o que dá cerca de ${BRL(r.conabTotal)} para ${weight} t.`
      );
    }
    lines.push(
      `Consigo rodar por ${BRL(r.proposed)} de frete${valePedagio > 0 ? `, mais o vale-pedágio de ${BRL(valePedagio)}` : ", mais o vale-pedágio da ida"}, antecipado até o embarque e separado do frete, como prevê a Lei nº 10.209/2001. Com nota e compromisso de prazo. Fica bom para você?`
    );
    return lines.join("\n\n");
  }, [distance, cargoName, effectiveAxles, offer, isSpecial, officialCargo, table, r, specialExtraPct, emptyReturn, weight, valePedagio]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(counterText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const diff = (ref: number) => (ref > 0 ? ((offer - ref) / ref) * 100 : 0);

  return (
    <div className="no-print space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-5">
          <div>
            <label htmlFor="vpr-offer" className={labelCls}>
              Valor ofertado pelo embarcador (R$ total da viagem)
            </label>
            <input id="vpr-offer" type="number" min="0" step="50" value={offer}
              onChange={(e) => setOffer(Number(e.target.value))} className={inputCls} />
          </div>
          <div>
            <label htmlFor="vpr-distance" className={labelCls}>Distância da viagem — ida (km)</label>
            <input id="vpr-distance" type="number" min="1" step="10" value={distance}
              onChange={(e) => setDistance(Number(e.target.value))} className={inputCls} />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="vpr-cargo" className={labelCls}>Tipo de carga</label>
              <select id="vpr-cargo" value={cargoType}
                onChange={(e) => setCargoType(e.target.value as CargoSelection)} className={inputCls}>
                {Object.entries(ANTT_CARGO_TYPES).map(([key, val]) => (
                  <option key={key} value={key}>{val.name}</option>
                ))}
                <option value="special">Carga especial (indivisível/excedente)</option>
              </select>
            </div>
            <div>
              <label htmlFor="vpr-axles" className={labelCls}>Eixos</label>
              <select id="vpr-axles" value={effectiveAxles}
                onChange={(e) => setAxles(Number(e.target.value))} className={inputCls}>
                {Object.entries(AXLE_LABELS).map(([value, label]) => (
                  <option key={value} value={value} disabled={!axleOptions.includes(Number(value))}>
                    {label}{!axleOptions.includes(Number(value)) ? " (sem coeficiente)" : ""}
                  </option>
                ))}
              </select>
              {axlesAdjusted && (
                <p className={hintCls}>
                  A Tabela {table} não tem coeficiente oficial de {axles} eixos para{" "}
                  {ANTT_CARGO_TYPES[officialCargo].name.toLowerCase()} — usando {effectiveAxles} eixos.
                </p>
              )}
            </div>
          </div>

          {isSpecial && (
            <div className="border border-amber-200 bg-amber-50 rounded-lg p-4 space-y-4">
              <p className="text-sm text-amber-900 leading-relaxed">
                <strong>A ANTT não tem tabela própria para carga especial</strong> (indivisível,
                excedente em peso/dimensão): são 12 tipos oficiais de carga. Aqui a referência é
                uma <strong>estimativa declarada</strong>: piso oficial do tipo base + adicional
                percentual pelos custos típicos da carga especial (AET/licenças, escolta,
                restrições de horário e rota, menor velocidade média). Ajuste o adicional à sua
                operação — ele não é um valor oficial.
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="vpr-special-base" className={labelCls}>Tipo oficial base</label>
                  <select id="vpr-special-base" value={specialBase}
                    onChange={(e) => setSpecialBase(e.target.value as AnttOfficialCargoType)}
                    className={inputCls}>
                    {Object.entries(ANTT_CARGO_TYPES).map(([key, val]) => (
                      <option key={key} value={key}>{val.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="vpr-special-extra" className={labelCls}>
                    Adicional carga especial (%)
                  </label>
                  <input id="vpr-special-extra" type="number" min="0" step="5" value={specialExtraPct}
                    onChange={(e) => setSpecialExtraPct(Number(e.target.value))} className={inputCls} />
                </div>
              </div>
              <p className={hintCls}>
                Sugestão inicial de 30% sobre o piso base — confira licenças e escolta do seu caso
                concreto antes de fechar.
              </p>
            </div>
          )}

          <fieldset className="border border-slate-200 rounded-lg p-4 bg-slate-50">
            <legend className="text-sm font-semibold text-slate-700 px-1">
              Tabela ANTT do piso mínimo
            </legend>
            <div className="flex flex-wrap gap-2 mb-4" role="radiogroup" aria-label="Modo de seleção da tabela">
              {(
                [
                  ["auto", "Automática (recomendado)"],
                  ["manual", "Manual"],
                ] as [TableMode, string][]
              ).map(([mode, label]) => (
                <button key={mode} type="button" role="radio" aria-checked={tableMode === mode}
                  onClick={() => setTableMode(mode)}
                  className={`px-3 py-2 rounded-lg text-sm font-semibold border transition-colors cursor-pointer ${
                    tableMode === mode
                      ? "bg-primary text-white border-primary"
                      : "bg-white text-slate-700 border-slate-300 hover:border-primary"
                  }`}>
                  {label}
                </button>
              ))}
            </div>
            {tableMode === "auto" ? (
              <div className="space-y-4">
                <div>
                  <label htmlFor="vpr-contracting" className={labelCls}>O que está sendo contratado?</label>
                  <select id="vpr-contracting" value={contracting}
                    onChange={(e) => setContracting(e.target.value as Contracting)} className={inputCls}>
                    <option value="full">Composição completa (cavalo + carreta) ou caminhão simples</option>
                    <option value="traction">Só a unidade de tração (cavalo mecânico)</option>
                  </select>
                </div>
                <label className="flex items-start gap-2 text-sm text-slate-700 cursor-pointer">
                  <input type="checkbox" checked={highPerformance}
                    onChange={(e) => setHighPerformance(e.target.checked)}
                    className="mt-1 accent-emerald-600" />
                  <span>
                    Operação de <strong>alto desempenho</strong> (frota dedicada/fidelizada em
                    contrato, 2 ou 3 turnos, carga e descarga em até 3 horas pelo contratante)
                  </span>
                </label>
              </div>
            ) : (
              <div>
                <label htmlFor="vpr-manual-table" className={labelCls}>Selecione a tabela</label>
                <select id="vpr-manual-table" value={manualTable}
                  onChange={(e) => setManualTable(e.target.value as AnttTableId)} className={inputCls}>
                  {(Object.keys(ANTT_TABLE_INFO) as AnttTableId[]).map((id) => (
                    <option key={id} value={id}>{ANTT_TABLE_INFO[id].name}</option>
                  ))}
                </select>
                {(manualTable === "C" || manualTable === "D") && (
                  <p className="text-xs text-amber-700 mt-2 leading-relaxed">
                    ⚠️ As Tabelas C e D só valem para operação de alto desempenho comprovada
                    (frota dedicada/fidelizada em contrato, 2–3 turnos, carga/descarga ≤ 3h pelo
                    contratante). Usar C/D numa viagem avulsa comum deixa o piso abaixo do legal.
                  </p>
                )}
              </div>
            )}
            <p className="text-sm text-slate-700 mt-4 leading-relaxed">
              <strong>{tableReason}</strong>{" "}
              {ANTT_TABLE_INFO[table].description}
            </p>
          </fieldset>

          <fieldset className="border border-slate-200 rounded-lg p-4 bg-slate-50">
            <legend className="text-sm font-semibold text-slate-700 px-1">Retorno vazio</legend>
            <label className="flex items-start gap-2 text-sm text-slate-700 cursor-pointer">
              <input type="checkbox" checked={emptyReturn}
                onChange={(e) => setEmptyReturn(e.target.checked)}
                className="mt-1 accent-emerald-600" />
              <span>
                Vou <strong>retornar vazio</strong> (total ou parcialmente) e esse custo precisa
                entrar no frete de ida
              </span>
            </label>
            {emptyReturn && (
              <div className="space-y-4 mt-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="vpr-return-distance" className={labelCls}>
                      Distância de retorno (km)
                    </label>
                    <input id="vpr-return-distance" type="number" min="0" step="10"
                      value={returnDistance ?? distance}
                      onChange={(e) => setReturnDistance(Number(e.target.value))}
                      className={inputCls} />
                    <p className={hintCls}>Padrão: mesma distância da ida. Edite se o retorno for outro trajeto.</p>
                  </div>
                  <div>
                    <label htmlFor="vpr-empty-pct" className={labelCls}>
                      Trecho rodado vazio (%)
                    </label>
                    <input id="vpr-empty-pct" type="number" min="0" max="100" step="5" value={emptyPct}
                      onChange={(e) => setEmptyPct(Number(e.target.value))} className={inputCls} />
                    <p className={hintCls}>
                      100% = volta inteiro vazio. Se costuma arrumar carga em parte do caminho,
                      reduza (ex.: 50%).
                    </p>
                  </div>
                </div>
                <div>
                  <label htmlFor="vpr-return-toll" className={labelCls}>
                    Pedágio do retorno (R$)
                  </label>
                  <input id="vpr-return-toll" type="number" min="0" step="10"
                    value={returnToll ?? valePedagio}
                    onChange={(e) => setReturnToll(Number(e.target.value))}
                    className={inputCls} />
                  <p className={hintCls}>
                    Esse sim é custo seu: o vale-pedágio cobre o trajeto carregado contratado, não
                    o retorno vazio. Padrão: mesmo valor do vale-pedágio informado abaixo — mas
                    costuma sair mais barato, porque os eixos suspensos são isentos no retorno
                    vazio (Lei nº 13.103/2015). Informe o valor real do seu retorno.
                  </p>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Como entra na conta: o piso ganha a parcela oficial do retorno vazio
                  (0,92 × {KM(r.emptyKm)} × CCD de {BRL(r.coef.ccd)}/km ={" "}
                  <strong>{BRL(r.floorReturn)}</strong>) e o custo referencial passa a considerar{" "}
                  {KM(r.totalKm)} no total, diluídos no frete de ida. Pela Resolução ANTT
                  nº 5.867/2020, o pagamento do retorno vazio é <strong>obrigatório</strong> no
                  transporte de contêineres e em frotas específicas/dedicadas (ex.: sanitárias ou
                  certificadas); nos demais casos é custo real seu — e argumento de negociação.
                </p>
              </div>
            )}
          </fieldset>

          <div className="border border-emerald-200 bg-emerald-50 rounded-lg p-4">
            <p className="text-sm text-emerald-900 leading-relaxed">
              <strong>Pedágio da ida não entra na conta.</strong> Por lei (Lei nº 10.209/2001),
              quem contrata antecipa o <strong>vale-pedágio</strong> até o embarque, separado do
              frete — ele não integra o frete nem o piso da ANTT. Se a oferta &quot;inclui
              pedágio&quot;, desconte mentalmente: o frete de verdade é menor.
            </p>
            <div className="mt-3">
              <label htmlFor="vpr-vale-pedagio" className={labelCls}>
                Vale-pedágio que o contratante vai antecipar (R$, opcional)
              </label>
              <input id="vpr-vale-pedagio" type="number" min="0" step="10" value={valePedagio}
                onChange={(e) => setValePedagio(Number(e.target.value))} className={inputCls} />
              <p className={hintCls}>
                Só para exibir separado no resultado e na contraproposta — não soma no custo nem
                muda o semáforo. Não sabe o valor? Use a{" "}
                <Link href="/ferramentas/calculadora-pedagio" className="text-primary font-semibold underline">
                  calculadora de pedágio
                </Link>
                . Exceção: carga fracionada com vários embarcadores não tem antecipação
                obrigatória do vale.
              </p>
            </div>
          </div>
          <div>
            <label htmlFor="vpr-route" className={labelCls}>
              Rota com média CONAB (opcional, grãos)
            </label>
            <select id="vpr-route" value={routeIdx}
              onChange={(e) => {
                const i = Number(e.target.value);
                setRouteIdx(i);
                if (i >= 0) setDistance(CONAB_FRETES.rotas[i].km);
              }}
              className={inputCls}>
              <option value={-1}>Outra rota (sem média CONAB)</option>
              {CONAB_FRETES.rotas.map((rota, i) => (
                <option key={i} value={i}>
                  {rota.origem} → {rota.destino} ({rota.km.toLocaleString("pt-BR")} km · {BRL(rota.valorTonelada)}/t)
                </option>
              ))}
            </select>
          </div>
          {routeIdx >= 0 && (
            <div>
              <label htmlFor="vpr-weight" className={labelCls}>Peso da carga (toneladas)</label>
              <input id="vpr-weight" type="number" min="1" step="1" value={weight}
                onChange={(e) => setWeight(Number(e.target.value))} className={inputCls} />
            </div>
          )}
          <details className="border border-slate-200 rounded-lg p-4 bg-slate-50">
            <summary className="text-sm font-semibold text-slate-700 cursor-pointer">
              Ajustar premissas do custo referencial
            </summary>
            <div className="grid grid-cols-2 gap-4 mt-4">
              <div>
                <label htmlFor="vpr-diesel" className={labelCls}>Diesel (R$/litro)</label>
                <input id="vpr-diesel" type="number" min="0" step="0.05" value={dieselPrice}
                  onChange={(e) => setDieselPrice(Number(e.target.value))} className={inputCls} />
              </div>
              <div>
                <label htmlFor="vpr-consumption" className={labelCls}>Consumo (km/litro)</label>
                <input id="vpr-consumption" type="number" min="0.5" step="0.1" value={consumption}
                  onChange={(e) => setConsumption(Number(e.target.value))} className={inputCls} />
              </div>
              <div>
                <label htmlFor="vpr-maint" className={labelCls}>Manutenção, pneus e desgaste (R$/km)</label>
                <input id="vpr-maint" type="number" min="0" step="0.1" value={maintPerKm}
                  onChange={(e) => setMaintPerKm(Number(e.target.value))} className={inputCls} />
              </div>
              <div>
                <label htmlFor="vpr-tax" className={labelCls}>Impostos sobre o frete (%)</label>
                <input id="vpr-tax" type="number" min="0" max="90" step="1" value={taxPct}
                  onChange={(e) => setTaxPct(Number(e.target.value))} className={inputCls} />
              </div>
            </div>
            <p className="text-xs text-slate-500 mt-3 leading-relaxed">
              Padrões declarados: diesel a R$ 5,89/L, consumo de 2,5 km/L, R$ 1,20/km de
              manutenção/pneus/desgaste e 12% de impostos. Ajuste para a realidade do seu
              caminhão — o custo referencial é uma estimativa transparente, não uma tabela oficial.
            </p>
          </details>
        </div>

        <div className="flex flex-col gap-5">
          <div className={`border-2 rounded-2xl p-6 ${semaforo.cls}`} role="status" aria-live="polite">
            <div className="flex items-center gap-3 mb-2">
              <span className={`w-4 h-4 rounded-full shrink-0 ${semaforo.badge}`} aria-hidden="true" />
              <span className="text-xl md:text-2xl font-extrabold">
                {semaforo.emoji} {semaforo.titulo}
              </span>
            </div>
            <p className="text-sm md:text-base leading-relaxed">{semaforo.texto}</p>
            <div className="grid grid-cols-2 gap-4 mt-4 text-sm">
              <div>
                <span className="block text-xs font-semibold uppercase tracking-wider opacity-70">Oferta</span>
                <span className="text-lg font-extrabold">{BRL(offer)}</span>
                <span className="block text-xs opacity-80">
                  {distance > 0 ? `${BRL(offer / distance)}/km de ida` : ""}
                  {emptyReturn && r.totalKm > distance
                    ? ` · ${BRL(offer / r.totalKm)}/km rodado (ida + retorno vazio)`
                    : ""}
                </span>
              </div>
              <div>
                <span className="block text-xs font-semibold uppercase tracking-wider opacity-70">
                  Valor mínimo para rodar
                </span>
                <span className="text-lg font-extrabold">{BRL(r.minToRun)}</span>
                <span className="block text-xs opacity-80">
                  10% acima da maior referência ({isSpecial ? "referência especial" : "piso ANTT"} ou custo)
                  {emptyReturn && r.emptyKm > 0
                    ? ` · sem retorno vazio seria ${BRL(r.minToRunNoReturn)}`
                    : ""}
                </span>
              </div>
            </div>
            {valePedagio > 0 && (
              <p className="text-sm mt-4 leading-relaxed">
                🛣️ Separado do frete: <strong>vale-pedágio de {BRL(valePedagio)}</strong>{" "}
                antecipado pelo contratante até o embarque (Lei nº 10.209/2001) — não entra no
                custo, no piso nem no semáforo. Frete de {BRL(r.proposed)} + vale-pedágio de{" "}
                {BRL(valePedagio)}.
              </p>
            )}
          </div>

          <div className={`grid grid-cols-1 gap-4 flex-1 ${r.route && r.conabTotal !== null ? "sm:grid-cols-3" : "sm:grid-cols-2"}`}>
            <div className="bg-white border border-slate-200 rounded-xl p-4">
              <span className="block text-xs font-semibold uppercase tracking-wider text-slate-500">
                {isSpecial ? "Referência carga especial (estimada)" : `Piso mínimo ANTT — Tabela ${table}`}
              </span>
              <span className="block text-xl font-extrabold text-slate-900 mt-1">{BRL(r.floor)}</span>
              <span className={`text-xs font-semibold ${offer >= r.floor ? "text-emerald-600" : "text-red-600"}`}>
                oferta {PCT(diff(r.floor))} vs. {isSpecial ? "referência" : "piso"}
              </span>
              <span className="block text-[11px] text-slate-500 mt-2 leading-normal">
                {isSpecial ? (
                  <>
                    Piso oficial de {ANTT_CARGO_TYPES[officialCargo].name.toLowerCase()} (Tabela{" "}
                    {table}): {BRL(r.floorOutboundOfficial)}
                    {emptyReturn && r.emptyKm > 0
                      ? ` + retorno vazio oficial de ${BRL(r.floorReturnOfficial)}`
                      : ""}{" "}
                    + adicional de {specialExtraPct}% (estimativa sua, não oficial).
                  </>
                ) : (
                  <>
                    Tabela {table}, Portaria SUROC nº 22/2026 (CCD {BRL(r.coef.ccd)}/km + CC{" "}
                    {BRL(r.coef.cc)})
                    {emptyReturn && r.emptyKm > 0
                      ? ` + retorno vazio de ${BRL(r.floorReturn)} (0,92 × ${KM(r.emptyKm)} × CCD)`
                      : ""}
                    .
                  </>
                )}
              </span>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-4">
              <span className="block text-xs font-semibold uppercase tracking-wider text-slate-500">
                Custo referencial estimado
              </span>
              <span className="block text-xl font-extrabold text-slate-900 mt-1">{BRL(r.refCost)}</span>
              <span className={`text-xs font-semibold ${offer >= r.refCost ? "text-emerald-600" : "text-red-600"}`}>
                oferta {PCT(diff(r.refCost))} vs. custo
              </span>
              <span className="block text-[11px] text-slate-500 mt-2 leading-normal">
                Diesel {BRL(r.diesel)} + manutenção/pneus {BRL(r.maint)}
                {r.returnTollCost > 0 ? ` + pedágio do retorno vazio ${BRL(r.returnTollCost)}` : ""} + impostos de {taxPct}%
                {" "}(pedágio da ida fora: é vale-pedágio do contratante)
                {emptyReturn && r.emptyKm > 0
                  ? `, sobre ${KM(r.totalKm)} rodados (ida + retorno vazio). Sem retorno vazio: ${BRL(r.refCostNoReturn)}.`
                  : "."}
              </span>
            </div>
            {r.route && r.conabTotal !== null && (
              <div className="bg-white border border-slate-200 rounded-xl p-4">
                <span className="block text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Média praticada CONAB
                </span>
                <span className="block text-xl font-extrabold text-slate-900 mt-1">{BRL(r.conabTotal)}</span>
                <span className={`text-xs font-semibold ${offer >= r.conabTotal ? "text-emerald-600" : "text-red-600"}`}>
                  oferta {PCT(diff(r.conabTotal))} vs. média
                </span>
                <span className="block text-[11px] text-slate-500 mt-2 leading-normal">
                  {BRL(r.route.valorTonelada)}/t × {weight} t · {r.route.origem} → {r.route.destino} ·{" "}
                  {CONAB_FRETES.boletim} (dados de {CONAB_FRETES.mesReferencia}).
                </span>
              </div>
            )}
          </div>
        </div>
      </div>

      <section aria-labelledby="vpr-fontes" className="bg-white border border-slate-200 rounded-2xl p-6 md:p-8">
        <h3 id="vpr-fontes" className="text-lg font-extrabold text-slate-900 mb-2">
          De onde vêm os dados (e por quê)
        </h3>
        <p className="text-sm text-slate-600 leading-relaxed mb-5">
          Cada número do simulador tem uma origem diferente — e é isso que dá força à negociação:
          um é lei, outro é o preço da praça e outro é o seu custo. Saber qual é qual evita
          comparar coisas diferentes.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm leading-relaxed">
          <div className="border border-slate-200 rounded-xl p-4">
            <strong className="text-slate-900">⚖️ Piso mínimo ANTT — valor oficial (lei)</strong>
            <p className="text-slate-600 mt-1">
              Coeficientes oficiais das Tabelas A, B, C e D (Anexo II da Resolução ANTT
              nº 5.867/2020, reajustados pela Portaria SUROC nº 22/2026, vigentes desde
              30/09/2026): piso = distância × CCD + CC, mais 0,92 × CCD × km de retorno vazio
              quando ele é devido. É o <strong>mínimo legal</strong> da viagem: contratar abaixo
              do piso sujeita o contratante a multa e indenização. O piso cobre custo operacional
              de referência — não inclui lucro, pedágio nem impostos.
            </p>
          </div>
          <div className="border border-slate-200 rounded-xl p-4">
            <strong className="text-slate-900">📊 Média CONAB — preço praticado na rota</strong>
            <p className="text-slate-600 mt-1">
              Boletim Logístico mensal da CONAB, com os fretes agrícolas efetivamente praticados
              por rota (R$/tonelada). Não é lei nem custo: é <strong>referência de mercado</strong>{" "}
              para você saber se a oferta está acima ou abaixo do que a praça vem pagando naquele
              trecho.
            </p>
          </div>
          <div className="border border-slate-200 rounded-xl p-4">
            <strong className="text-slate-900">🧮 Custo referencial — estimativa do seu caminhão</strong>
            <p className="text-slate-600 mt-1">
              Calculado com premissas declaradas e editáveis (diesel, consumo, manutenção/pneus
              por km e impostos), porque <strong>cada caminhão tem custo próprio</strong>.
              É uma estimativa transparente, não tabela oficial — ajuste os parâmetros para a sua
              realidade. O pedágio da ida carregada não entra (é vale-pedágio do contratante);
              com retorno vazio, os km e o pedágio do retorno entram no custo e são diluídos no
              frete de ida.
            </p>
          </div>
          <div className="border border-slate-200 rounded-xl p-4">
            <strong className="text-slate-900">💰 Oferta — o valor proposto pelo embarcador</strong>
            <p className="text-slate-600 mt-1">
              É o número que você recebeu e quer testar. O semáforo cruza a oferta com as três
              referências acima: abaixo do piso é ilegal/prejuízo; entre o piso e o custo, roda sem
              formar caixa; acima do custo com margem, a operação é saudável.
            </p>
          </div>
          <div className="border border-emerald-200 bg-emerald-50 rounded-xl p-4 md:col-span-2">
            <strong className="text-slate-900">🛣️ Vale-pedágio — por conta do contratante (lei)</strong>
            <p className="text-slate-600 mt-1">
              Desde 2001, a Lei nº 10.209/2001 manda o embarcador/contratante{" "}
              <strong>antecipar o pedágio da ida carregada até o embarque</strong>, por vale-pedágio
              (regulamentado pela Resolução ANTT nº 6.024/2023, nunca em espécie). O vale{" "}
              <strong>não integra o frete</strong> — por isso ele não entra no custo, no piso nem
              no semáforo desta ferramenta; se a oferta &quot;inclui pedágio&quot;, o frete real é
              a oferta menos o pedágio. O que continua sendo custo do transportador é o pedágio do{" "}
              <strong>retorno vazio</strong>, que o vale não cobre (com eixos suspensos isentos,
              Lei nº 13.103/2015).
            </p>
          </div>
        </div>
        <div className="mt-5 border-t border-slate-200 pt-5">
          <h4 className="font-extrabold text-slate-900 mb-2">
            Tipos de tabela ANTT: A, B, C e D
          </h4>
          <p className="text-sm text-slate-600 leading-relaxed mb-4">
            Todas são de <strong>carga lotação</strong> (caminhão fechado para um contratante) —
            o que muda é <strong>o que é contratado</strong> e se a operação é de{" "}
            <strong>alto desempenho</strong>. No modo automático a ferramenta escolhe a tabela
            pelas suas respostas; no manual, você seleciona direto. Os coeficientes das quatro
            tabelas são os oficiais da Portaria SUROC nº 22/2026.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm leading-relaxed">
            {(Object.keys(ANTT_TABLE_INFO) as AnttTableId[]).map((id) => (
              <div
                key={id}
                className={`border rounded-xl p-4 ${
                  table === id ? "border-primary bg-primary/5" : "border-slate-200"
                }`}
              >
                <strong className="text-slate-900">
                  {ANTT_TABLE_INFO[id].name}
                  {table === id ? " · em uso agora" : ""}
                </strong>
                <p className="text-slate-600 mt-1">{ANTT_TABLE_INFO[id].description}</p>
              </div>
            ))}
          </div>
          <p className="text-sm text-slate-600 leading-relaxed mt-4">
            E a <strong>carga especial</strong> (indivisível/excedente)? Ela não é um dos 12 tipos
            oficiais da ANTT — por isso, ao selecioná-la, a ferramenta usa o piso oficial do tipo
            base que você escolher mais um adicional percentual editável (licenças/AET, escolta e
            restrições), sempre declarado como estimativa, nunca como valor oficial.
          </p>
        </div>
      </section>

      <div className="bg-slate-900 text-white rounded-2xl p-6 md:p-8">
        <h3 className="text-lg font-extrabold mb-1">💬 Contraproposta pronta para o WhatsApp</h3>
        <p className="text-sm text-slate-300 mb-4">
          Texto curto e técnico com os números da sua simulação. Valor proposto:{" "}
          <strong className="text-white">{BRL(r.proposed)}</strong>
        </p>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-stretch">
          <pre className="lg:col-span-2 whitespace-pre-wrap font-sans text-sm leading-relaxed bg-slate-800 border border-slate-700 rounded-lg p-4">
            {counterText}
          </pre>
          <div className="flex flex-col gap-3 justify-center">
            <button onClick={copy}
              className="w-full bg-primary hover:bg-primary-hover text-white font-bold py-3 px-4 rounded-lg transition-colors cursor-pointer">
              {copied ? "✅ Copiado!" : "Copiar texto"}
            </button>
            <a href={`https://wa.me/?text=${encodeURIComponent(counterText)}`}
              target="_blank" rel="noopener noreferrer"
              className="w-full text-center bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 px-4 rounded-lg transition-colors">
              Enviar pelo WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
