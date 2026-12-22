"use client";

import { useEffect, useState } from "react";

// Espaços de anúncio desligados em 22/12/2026 a pedido do Alexandre:
// a conta do AdSense ainda não foi aprovada e os slots são placeholders,
// então as caixas apareciam vazias ("Publicidade") para o visitante.
// O snippet de verificação, a metatag e o ads.txt continuam no layout.
// Para reativar após a aprovação: trocar ADS_ENABLED para true e substituir
// os slots placeholder (1000000000, 1000000001, ...) pelos blocos reais
// criados no painel do AdSense.
const ADS_ENABLED = false;

interface AdSenseBannerProps {
  slot: string;
  format?: "auto" | "fluid" | "rectangle";
  className?: string;
  minHeight: number;
}

export default function AdSenseBanner({
  slot,
  format = "auto",
  className = "",
  minHeight,
}: AdSenseBannerProps) {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (!ADS_ENABLED) return;
    try {
      // @ts-ignore
      (window.adsbygoogle = window.adsbygoogle || []).push({});
      setLoaded(true);
    } catch (err) {
      console.error("AdSense initialization warning", err);
    }
  }, []);

  if (!ADS_ENABLED) return null;

  return (
    <div
      className={`relative w-full overflow-hidden bg-slate-100/50 border border-slate-200/50 flex items-center justify-center my-6 rounded-xl no-print ${className}`}
      style={{ minHeight: `${minHeight}px` }}
    >
      <span className="absolute top-1 right-2 text-[9px] uppercase tracking-wider text-slate-500 font-bold select-none">
        Publicidade
      </span>
      {/* Real AdSense tag */}
      <ins
        className="adsbygoogle"
        style={{ display: "block", minWidth: "250px", minHeight: `${minHeight}px` }}
        data-ad-client={process.env.NEXT_PUBLIC_ADSENSE_CLIENT || "ca-pub-5289679295360370"}
        data-ad-slot={slot}
        data-ad-format={format}
        data-full-width-responsive="true"
      />
    </div>
  );
}
