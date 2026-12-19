"use client";

import { useEffect, useRef, useState } from "react";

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
  const [unfilled, setUnfilled] = useState(false);
  const insRef = useRef<HTMLModElement>(null);

  useEffect(() => {
    try {
      // @ts-ignore
      (window.adsbygoogle = window.adsbygoogle || []).push({});

    } catch (err) {
      console.error("AdSense initialization warning", err);
    }
    // Se o bloco nao for preenchido (ex.: conta em analise), colapsa o espaco
    // para nao exibir caixa vazia de publicidade ao visitante.
    const timer = setTimeout(() => {
      const el = insRef.current;
      if (!el || el.getAttribute("data-ad-status") !== "filled") {
        setUnfilled(true);
      }
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  if (unfilled) return null;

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
        ref={insRef}
        className="adsbygoogle"
        style={{ display: "block", minWidth: "250px", minHeight: `${minHeight}px` }}
        data-ad-client={process.env.NEXT_PUBLIC_ADSENSE_CLIENT || "ca-pub-6106386795153028"}
        data-ad-slot={slot}
        data-ad-format={format}
        data-full-width-responsive="true"
      />
    </div>
  );
}
