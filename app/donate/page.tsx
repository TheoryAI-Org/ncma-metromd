import type { Metadata } from "next";
import Link from "next/link";
import { DONATE_PAYPAL_URL } from "@/data/site";

export const metadata: Metadata = {
  title: "Donate | NCMA MetroMD",
  description:
    "Support NCMA Metro Maryland. Your gift helps expand access to professional development, strengthen government-industry dialogue and support emerging leaders in the acquisition community.",
  alternates: { canonical: "/donate" },
  openGraph: {
    title: "Donate to NCMA MetroMD",
    description:
      "Support professional development and emerging leaders across Maryland's acquisition community.",
    url: "/donate",
  },
};

const supports = [
  "Keeps chapter programs and dinner meetings affordable",
  "Expands access to professional development and certification study",
  "Strengthens dialogue between government and industry",
  "Supports emerging leaders and students entering the profession",
];

export default function DonatePage() {
  return (
    <main id="main" className="pg" style={{ paddingTop: 56, paddingBottom: 88 }}>
      <p className="kick">Support the chapter</p>
      <h1 style={{ fontSize: "clamp(34px, 8vw, 60px)", maxWidth: "18ch", margin: "16px 0 20px" }}>
        Donate to NCMA MetroMD
      </h1>
      <p className="lede" style={{ maxWidth: "60ch", margin: "0 0 32px" }}>
        NCMA Metro Maryland is run by volunteers who believe strong acquisition
        communities create stronger outcomes for government, industry, and the
        people they serve. Every gift helps us keep a seat at the table open to
        more professionals.
      </p>

      <div
        className="grid-split"
        style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) minmax(0, 420px)", gap: 48, alignItems: "start" }}
      >
        <section aria-labelledby="supports-heading">
          <h2 id="supports-heading" style={{ fontSize: "clamp(22px, 4vw, 28px)", margin: "0 0 16px" }}>
            What your gift supports
          </h2>
          <ul style={{ listStyle: "disc", paddingLeft: 24, margin: 0, display: "grid", gap: 10, fontSize: 19, lineHeight: 1.55 }}>
            {supports.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </section>

        <aside
          aria-labelledby="give-heading"
          style={{
            padding: "28px 28px 26px",
            background: "var(--color-accent-100)",
            borderTop: "4px solid var(--color-accent)",
            borderRadius: "0 0 var(--radius-md) var(--radius-md)",
            display: "grid",
            gap: 16,
          }}
        >
          <h2 id="give-heading" style={{ fontSize: 24, margin: 0 }}>
            Give securely with PayPal
          </h2>
          <p style={{ fontSize: 17, margin: 0, color: "var(--color-neutral-800)" }}>
            Give any amount through PayPal&rsquo;s secure checkout.
          </p>
          <a
            className="btn btn-primary btn-lg"
            href={DONATE_PAYPAL_URL}
            target="_blank"
            rel="noopener noreferrer"
            style={{ justifyContent: "center" }}
          >
            Donate with PayPal
          </a>
          <p style={{ fontSize: 14, color: "var(--color-neutral-700)", margin: 0 }}>
            Opens PayPal in a new tab. Questions about giving?{" "}
            <Link href="/contact">Contact the chapter</Link>.
          </p>
        </aside>
      </div>

      <div
        className="rule-section"
        style={{ marginTop: 64, paddingTop: 28, display: "flex", flexWrap: "wrap", gap: "12px 24px", alignItems: "center", justifyContent: "space-between" }}
      >
        <p style={{ fontSize: 18, margin: 0, maxWidth: "52ch" }}>
          Representing an organization? Sponsorship packages offer year-round or
          event visibility.
        </p>
        <Link className="btn btn-secondary" href="/sponsors">
          See sponsorship options
        </Link>
      </div>
    </main>
  );
}
