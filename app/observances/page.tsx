import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHeader } from "@/components/shared/page-header";
import { currentObservances, observanceDates, type Observance } from "@/data/observances";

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

// Re-checked hourly so observances appear and drop off on their dates.
export const revalidate = 3600;

function Details({ o, large }: { o: Observance; large?: boolean }) {
  return (
    <div style={{ display: "grid", gap: 6 }}>
      <p className="kick-sm" style={{ color: "var(--color-accent-700)", margin: 0 }}>
        {o.federalHoliday ? "Federal holiday" : o.category}
      </p>
      <h3 style={{ fontSize: large ? 24 : 21, margin: 0 }}>{o.title}</h3>
      <p style={{ fontSize: 16, color: "var(--color-neutral-700)", margin: 0 }}>
        {observanceDates(o)}
        {o.note && <> &middot; {o.note}</>}
      </p>
      {o.message && (
        <p style={{ fontSize: 17, lineHeight: 1.6, margin: "6px 0 0", maxWidth: "60ch" }}>{o.message}</p>
      )}
      {o.action && (
        <div style={{ marginTop: 10 }}>
          <Link className="btn btn-primary btn-lg" href={o.action.href}>
            {o.action.label}
          </Link>
        </div>
      )}
    </div>
  );
}

export default function ObservancesPage() {
  const current = currentObservances();
  const withPoster = current.filter((o) => o.poster);
  const withoutPoster = current.filter((o) => !o.poster);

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
          Observing now
        </h2>

        {current.length === 0 && (
          <p style={{ fontSize: 18, color: "var(--color-neutral-700)", maxWidth: "58ch", margin: 0 }}>
            There are no observances today. Check back soon.
          </p>
        )}

        {withPoster.length > 0 && (
          <div className="grid-2" style={{ gap: 40, alignItems: "start", marginBottom: 40 }}>
            {withPoster.map((o) => (
              <article key={o.id} style={{ display: "grid", gap: 14, alignContent: "start" }}>
                <a href={o.poster!.image} target="_blank" rel="noopener noreferrer" aria-label={`Open the ${o.title} poster full size`}>
                  <Image
                    src={o.poster!.image}
                    alt={o.poster!.alt}
                    width={o.poster!.width}
                    height={o.poster!.height}
                    sizes="(max-width: 900px) 100vw, 560px"
                    style={{
                      width: "100%",
                      height: "auto",
                      display: "block",
                      borderRadius: "var(--radius-md)",
                      border: "1px solid var(--color-neutral-200)",
                    }}
                  />
                </a>
                <Details o={o} large />
              </article>
            ))}
          </div>
        )}

        {withoutPoster.length > 0 && (
          <div className="grid-2" style={{ gap: 20, alignItems: "stretch" }}>
            {withoutPoster.map((o) => (
              <article
                key={o.id}
                style={{
                  padding: "20px 22px",
                  borderLeft: "4px solid var(--color-accent-300)",
                  background: "var(--color-neutral-100)",
                  borderRadius: "0 var(--radius-md) var(--radius-md) 0",
                }}
              >
                <Details o={o} />
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
