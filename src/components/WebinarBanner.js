import React from "react";

// Link to the recorded CMSF–SPCh training run by the Chilean adaptation team
// (Universidad Santo Tomás), recorded 3 December 2026.
//
// This replaced a dated announcement for the live session. That version expired
// itself on the event date, which was right for an event; a recording does not
// go stale the same way, so there is no automatic expiry here — an expiry would
// only mean the link quietly disappearing one day with nobody noticing. Set
// SHOW to false to take it down.
//
// SHOW_LANGS controls which editions display it. It is Spanish-only: the
// recording is in Spanish, and the English homepage carries nothing. Add "en"
// here (and check COPY.en) to show it there too.
//
// COPY, RECORDING_URL and isWebinarLive are exported so WebinarModal.js shows
// the same text — the wording lives here only, in one place.

const SHOW = true;
const SHOW_LANGS = ["es"];

export const RECORDING_URL = "https://youtu.be/xozrISx3qzU";

export function isWebinarLive(lang = "es") {
  return SHOW && SHOW_LANGS.includes(lang) && Boolean(COPY[lang]);
}

export const COPY = {
  es: {
    eyebrow: "Grabación disponible",
    heading: "Grabación de la capacitación sobre el CMSF–SPCh",
    body:
      "Puede revisar la capacitación sobre la aplicación de la herramienta, realizada el 3 de diciembre de 2026 e impartida por Allison Hilger, PhD, CCC-SLP, codesarrolladora del instrumento original. Está dirigida a fonoaudiólogas y fonoaudiólogos que trabajan con personas adultas con disartria, apraxia del habla adquirida u otros trastornos motores del habla.",
    note:
      "La capacitación forma parte de un estudio piloto de la Universidad Santo Tomás, con aprobación de su Comité Ético Científico.",
    cta: "Ver la grabación",
    share: "Comparta la grabación con colegas que puedan estar interesados.",
    dismiss: "Cerrar",
    later: "Ahora no",
  },
};

function WebinarBanner({ lang = "es" }) {
  if (!isWebinarLive(lang)) return null;

  const t = COPY[lang];

  return (
    <div className="bg-sky-50 rounded-3xl p-6 md:p-8 border border-sky-300 mb-8 shadow-sm no-print">
      <p className="text-[10px] font-black uppercase tracking-widest text-sky-700 mb-3">
        {t.eyebrow}
      </p>

      <h2 className="text-xl md:text-2xl font-bold text-slate-900 mb-3 leading-tight">
        {t.heading}
      </h2>

      <p className="text-base text-slate-700 leading-relaxed mb-5 max-w-3xl">
        {t.body}
      </p>

      <div className="flex flex-col sm:flex-row sm:items-center gap-4">
        <a
          href={RECORDING_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="px-6 py-4 bg-sky-500 text-white font-black uppercase tracking-widest rounded-2xl shadow-md hover:bg-sky-600 transition-all text-center text-xs min-h-[56px] flex items-center justify-center sm:w-auto"
        >
          {t.cta}
        </a>
        <p className="text-xs text-slate-600 font-medium">{t.share}</p>
      </div>

      <p className="text-xs text-slate-600 leading-relaxed mt-5 pt-4 border-t border-sky-200 max-w-3xl">
        {t.note}
      </p>
    </div>
  );
}

export default WebinarBanner;
