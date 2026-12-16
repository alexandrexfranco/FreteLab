"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ANTT_COEFFICIENTS, type AnttCargoType } from "@/lib/anttCoefficients";
import { CONAB_FRETES } from "@/lib/conabFretes";

const BRL = (v: number) =>
  v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
const PCT = (v: number) =>
  `${v >= 0 ? "+" : ""}${v.toLocaleString("pt-BR", { maximumFractionDigits: 1 })}%`;

const inputCls =
  "w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-slate-800 bg-white";
const labelCls = "block text-sm font-semibold text-slate-700 mb-2";

export default function ValeAPenaRodarCalculator() {
  const [distance, setDistance] = useState<number>(1000);
  const [cargoType, setCargoType] = useState<AnttCargoType>("general");
  const [axles, setAxles] = useState<number>(6);
  const [offer, setOffer] = useState<number>(7000);
  const [toll, setToll] = useState<number>(0);
  const [routeIdx, setRouteIdx] = useState<number>(-1);
  const [weight, setWeight] = useState<number>(30);
  // Parâmetros do custo referencial estimado (editáveis pelo usuário)
  const [dieselPrice, setDieselPrice] = useState<number>(5.89);
  const [consumption, setConsumption] = useState<number>(2.5);
  const [maintPerKm, setMaintPerKm] = useState<number>(1.2);
  const [taxPct, setTaxPct] = useState<number>(12);
  const [copied, setCopied] = useState(false);

  const r = useMemo(() => {
    const coef = ANTT_COEFFICIENTS[cargoType].byAxles[axles];
    const floor = distance * coef.ccd + coef.cc;
    const diesel = consumption > 0 ? (distance / consumption) * dieselPrice : 0;
    const maint = distance * maintPerKm;
    const baseCost = diesel + maint + toll;
    // Impostos incidem sobre o valor do frete: custo total = base / (1 - alíquota)
    const taxRate = Math.min(Math.max(taxPct, 0), 90) / 100;
    const refCost = taxRate < 1 ? baseCost / (1 - taxRate) : baseCost;
    const route = routeIdx >= 0 ? CONAB_FRETES.rotas[routeIdx] : null;
    const conabTotal = route ? route.valorTonelada * weight : null;
    // Saudável = pelo menos 10% acima da maior referência (piso legal ou custo)
    const minToRun = Math.max(floor, refCost) * 1.1;
    const proposed = Math.ceil(Math.max(minToRun, conabTotal ?? 0) / 50) * 50;

    let level: "red" | "yellow" | "green";
    if (offer < floor) level = "red";
    else if (offer < minToRun) level = "yellow";
    else level = "green";

    return { coef, floor, diesel, maint, baseCost, refCost, route, conabTotal, minToRun, proposed, level };
  }, [distance, cargoType, axles, offer, toll, routeIdx, weight, dieselPrice, consumption, maintPerKm, taxPct]);

  const semaforo = {
    red: {
      emoji: "🔴",
      titulo: "Não vale a pena — abaixo do piso legal",
      texto: `A oferta está ${BRL(r.floor - offer)} abaixo do piso mínimo da ANTT para essa viagem. Rodar assim é prejuízo na certa — e pagar abaixo do piso é ilegal para o contratante.`,
      cls: "bg-red-50 border-red-300 text-red-900",
      badge: "bg-red-600",
    },
    yellow: {
      emoji: "🟡",
      titulo: "Cobre a lei, mas aperta a margem",
      texto:
        offer < r.refCost
          ? `A oferta paga o piso da ANTT, mas fica ${BRL(r.refCost - offer)} abaixo do seu custo referencial estimado (diesel, manutenção, pedágio e impostos). Você roda, mas "troca figurinha" e não forma caixa para manutenção.`
          : `A oferta cobre o piso e o custo estimado, mas está colada no mínimo — menos de 10% acima da maior referência. Qualquer imprevisto na estrada come o resultado. Negocie um pouco mais.`,
      cls: "bg-amber-50 border-amber-300 text-amber-900",
      badge: "bg-amber-500",
    },
    green: {
      emoji: "🟢",
      titulo: "Operação saudável — vale a pena rodar",
      texto: `A oferta supera o piso da ANTT e o custo referencial estimado com margem de pelo menos 10% sobre a maior referência${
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
      `Olá! Sobre o frete de ${distance.toLocaleString("pt-BR")} km (${ANTT_COEFFICIENTS[cargoType].name.toLowerCase()}, ${axles} eixos), a oferta de ${BRL(offer)} não fecha para a minha operação.`,
      `O piso mínimo da ANTT para essa viagem é ${BRL(r.floor)} (Tabela A, Portaria SUROC nº 22/2026).`,
      `Meu custo referencial da viagem (diesel, manutenção, pedágio e impostos) fica em torno de ${BRL(r.refCost)}.`,
    ];
    if (r.route && r.conabTotal) {
      lines.push(
        `Na rota ${r.route.origem} → ${r.route.destino}, a média praticada registrada pela CONAB (${CONAB_FRETES.mesReferencia}) é de ${BRL(r.route.valorTonelada)}/t, o que dá cerca de ${BRL(r.conabTotal)} para ${weight} t.`
      );
    }
    lines.push(
      `Consigo rodar por ${BRL(r.proposed)}, com nota e compromisso de prazo. Fica bom para você?`
    );
    return lines.join("\n\n");
  }, [distance, cargoType, axles, offer, r, weight]);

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
            <label htmlFor="vpr-distance" className={labelCls}>Distância da viagem (km)</label>
            <input id="vpr-distance" type="number" min="1" step="10" value={distance}
              onChange={(e) => setDistance(Number(e.target.value))} className={inputCls} />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="vpr-cargo" className={labelCls}>Tipo de carga</label>
              <select id="vpr-cargo" value={cargoType}
                onChange={(e) => setCargoType(e.target.value as AnttCargoType)} className={inputCls}>
                {Object.entries(ANTT_COEFFICIENTS).map(([key, val]) => (
                  <option key={key} value={key}>{val.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="vpr-axles" className={labelCls}>Eixos</label>
              <select id="vpr-axles" value={axles}
                onChange={(e) => setAxles(Number(e.target.value))} className={inputCls}>
                <option value={2}>2 eixos</option>
                <option value={3}>3 eixos (truck)</option>
                <option value={4}>4 eixos</option>
                <option value={5}>5 eixos (carreta)</option>
                <option value={6}>6 eixos (carreta LS)</option>
                <option value={7}>7 eixos (bitrem)</option>
                <option value={9}>9 eixos (rodotrem)</option>
              </select>
            </div>
          </div>
          <div>
            <label htmlFor="vpr-toll" className={labelCls}>
              Pedágio estimado da rota (R$, opcional)
            </label>
            <input id="vpr-toll" type="number" min="0" step="10" value={toll}
              onChange={(e) => setToll(Number(e.target.value))} className={inputCls} />
            <p className="text-xs text-slate-500 mt-1">
              Não sabe o pedágio? Use a{" "}
              <Link href="/ferramentas/calculadora-pedagio" className="text-primary font-semibold underline">
                calculadora de pedágio
              </Link>
              . Se o embarcador paga o vale-pedágio à parte, deixe zero.
            </p>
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
              <span className={`w-4 h-4 rounded-full ${semaforo.badge}`} aria-hidden="true" />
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
                  {distance > 0 ? `${BRL(offer / distance)}/km` : ""}
                </span>
              </div>
              <div>
                <span className="block text-xs font-semibold uppercase tracking-wider opacity-70">
                  Valor mínimo para rodar
                </span>
                <span className="text-lg font-extrabold">{BRL(r.minToRun)}</span>
                <span className="block text-xs opacity-80">10% acima da maior referência (piso ANTT ou custo)</span>
              </div>
            </div>
          </div>

          <div className={`grid grid-cols-1 gap-4 flex-1 ${r.route && r.conabTotal !== null ? "sm:grid-cols-3" : "sm:grid-cols-2"}`}>
            <div className="bg-white border border-slate-200 rounded-xl p-4">
              <span className="block text-xs font-semibold uppercase tracking-wider text-slate-500">
                Piso mínimo ANTT
              </span>
              <span className="block text-xl font-extrabold text-slate-900 mt-1">{BRL(r.floor)}</span>
              <span className={`text-xs font-semibold ${offer >= r.floor ? "text-emerald-600" : "text-red-600"}`}>
                oferta {PCT(diff(r.floor))} vs. piso
              </span>
              <span className="block text-[11px] text-slate-500 mt-2 leading-normal">
                Tabela A, Portaria SUROC nº 22/2026 (CCD {BRL(r.coef.ccd)}/km + CC {BRL(r.coef.cc)}).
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
                {toll > 0 ? ` + pedágio ${BRL(toll)}` : ""} + impostos de {taxPct}%.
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
