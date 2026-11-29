import type { Metadata } from "next";

// The approved announcement of the signed DISTANCE // ZERO × CEP Agency partnership (owner, 29 Nov 2026), word for word.
const TITLE = "DISTANCE // ZERO × CEP Agency — A Partnership Without Borders";
const SUMMARY = "From a shared vision to an official international partnership.";
const URL = "https://lab.djandykofficial.com/news/distance-zero-cep-agency-partnership-without-borders";

export const metadata: Metadata = {
  title: TITLE,
  description: SUMMARY,
  alternates: { canonical: URL },
  openGraph: { type: "article", title: TITLE, description: SUMMARY, url: URL, images: [{ url: "/news/d0-cep-partnership.jpg", width: 1254, height: 1254 }] },
};

export default function CepPartnership() {
  return (
    <div className="tool-page-bg min-h-screen py-16 px-4">
      <div className="max-w-3xl mx-auto">
        <article className="glass-card p-8 md:p-12">
          <p className="font-mono text-xs text-[#111111] tracking-widest uppercase mb-4">News · 29 November 2026 · Partnership</p>
          <h1 className="text-3xl font-bold mb-3">{TITLE}</h1>
          <p className="text-base font-semibold opacity-80 mb-4">{SUMMARY}</p>
          <p className="text-xs font-mono opacity-50 mb-8">By Alexander Reed · PR &amp; Communications Director, REED PR &amp; COMMUNICATIONS</p>
          <figure className="mb-8 max-w-md">
            <img src="/news/d0-cep-partnership.jpg" width={1254} height={1254} alt="DISTANCE // ZERO × CEP — Creative Events Promoter (CEP Agency)" className="w-full h-auto rounded-lg" />
          </figure>
          <div className="prose-legal">
            <p>DISTANCE // ZERO and Creative Events Promoter (CEP Agency) have officially signed their collaboration agreement, marking the beginning of a new international creative partnership.</p>
            <p>Built around a shared belief in music, artistic opportunities and international collaboration, the partnership connects creative communities across Europe and Australia.</p>
            <p>One of its first initiatives is <strong>10 DJs. 10 Opportunities.</strong> — a collaborative pilot programme developed by DISTANCE // ZERO, CEP Agency and ANDY’K Music Lab to create new opportunities for electronic music artists.</p>
            <p>What began as a conversation about possibilities has now become an official commitment to building something together.</p>
            <p>This is not simply about connecting organisations. It is about connecting people, talent, ideas and opportunities across borders.</p>
            <p><strong>Two partners. One shared vision. No borders.</strong></p>
            <p>DISTANCE // ZERO × Creative Events Promoter</p>
            <p><em>The next chapter begins now.</em></p>
            <p>Read the announcement on <a href="https://distancezeroshow.com/news/distance-zero-cep-agency-partnership-without-borders">DISTANCE // ZERO</a>.</p>
          </div>
          <p className="text-xs font-mono opacity-50 mt-10">Alexander Reed · PR &amp; Communications Director · REED PR &amp; COMMUNICATIONS</p>
        </article>
      </div>
    </div>
  );
}
