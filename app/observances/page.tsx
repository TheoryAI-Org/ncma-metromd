import type { Metadata } from "next";
import Image from "next/image";
import { PageHeader } from "@/components/shared/page-header";
import { currentObservances, pastObservances, type Observance } from "@/data/observances";

export const metadata: Metadata = {
  title: "Observances & Holidays | NCMA MetroMD",
  description:
    "NCMA MetroMD recognizes the holidays, heritage months and observances that matter to our members and community.",
  alternates: { canonical: "/observances" },
  openGraph: {
    title: "Observances & Holidays | NCMA MetroMD",
    description: "Holidays, heritage months and observances recognized by NCMA MetroMD.",
    url: "/observances",
  },
};

// Re-checked hourly so posters move to Past observances without a redeploy.
export const revalidate = 3600;

function Poster({ o, sizes, large }: { o: Observance; sizes: string; large?: boolean }) {
  return (
    <article style={{ display: "grid", gap: 12, alignContent: "start" }}>
      <a href={o.image} target="_blank" rel="noopener noreferrer" aria-label={`Open the ${o.title} poster full size`}>
        <Image
          src={o.image}
          alt={o.alt}
          width={o.width}
          height={o.height}
          sizes={sizes}
          style={{
            width: "100%",
            height: "auto",
            display: "block",
            borderRadius: "var(--radius-md)",
            border: "1px solid var(--color-neutral-200)",
          }}
        />
      </a>
      <div>
        <h3 style={{ fontSize: large ? 24 : 19, margin: "0 0 4px" }}>{o.title}</h3>
        <p style={{ fontSize: 16, color: "var(--color-neutral-700)", margin: 0 }}>{o.when}</p>
        {o.message && (
          <p style={{ fontSize: 17, lineHeight: 1.6, margin: "10px 0 0", maxWidth: "60ch" }}>{o.message}</p>
        )}
      </div>
    </article>
  );
}

export default function ObservancesPage() {
  const current = currentObservances();
  const past = pastObservances();

  return (
    <main id="main" className="pg" style={{ paddingTop: 48, paddingBottom: 88 }}>
      <PageHeader kicker="Community" title="Observances & Holidays">
        <p className="lede">
          NCMA MetroMD recognizes the holidays, heritage months and observances that matter
          to our members and the communities we serve.
        </p>
      </PageHeader>

      <section aria-labelledby="now-heading" style={{ marginTop: 48 }}>
        <h2
          id="now-heading"
          className="rule-section"
          style={{ fontSize: "clamp(24px, 4.6vw, 32px)", margin: "0 0 24px", paddingTop: 24 }}
        >
          This month
        </h2>
        {current.length > 0 ? (
          <div className="grid-2" style={{ gap: 40, alignItems: "start" }}>
            {current.map((o) => (
              <Poster key={o.id} o={o} large sizes="(max-width: 900px) 100vw, 560px" />
            ))}
          </div>
        ) : (
          <p style={{ fontSize: 18, color: "var(--color-neutral-700)", maxWidth: "58ch", margin: 0 }}>
            No observance posters are up right now. Check back at the start of next month.
          </p>
        )}
      </section>

      {past.length > 0 && (
        <section aria-labelledby="past-heading" style={{ marginTop: 64 }}>
          <h2
            id="past-heading"
            className="rule-section"
            style={{ fontSize: "clamp(24px, 4.6vw, 32px)", margin: "0 0 24px", paddingTop: 24 }}
          >
            Past observances
          </h2>
          <div className="grid-3" style={{ gap: 32, alignItems: "start" }}>
            {past.map((o) => (
              <Poster key={o.id} o={o} sizes="(max-width: 900px) 50vw, 360px" />
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
