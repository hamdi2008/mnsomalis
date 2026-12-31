import type { Metadata } from "next";

// The guide itself is updated at this address. Keep dated facts there, not here.
const GUIDE = "https://claude.ai/artifact/8m1FMpedrYYviWHejthWvb";

const title = "Somalia Money Guide";
const description =
  "The US ban on sending money to Somalia, explained simply in English and Somali.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  manifest: "/moneyban.webmanifest",
  appleWebApp: { title: "Money Guide" },
  alternates: { canonical: "/moneyban" },
  openGraph: {
    title,
    description,
    url: "/moneyban",
    siteName: "MN Somalis",
    type: "website",
  },
  twitter: { card: "summary_large_image", title, description },
};

export default function MoneyBanPage() {
  return (
    <section className="moneyban">
      <div className="wrap-narrow">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/moneyban-192.png" alt="" width={96} height={96} />
        <h1>Somalia Money Guide</h1>
        <p>
          The US ban on sending money to Somalia, explained simply. Choose your
          language.
        </p>
        <p lang="so">Dooro luqaddaada.</p>
        <div className="mb-choices">
          <a href={`${GUIDE}#english`}>Read in English</a>
          <a href={`${GUIDE}#somali`} lang="so">
            Ku akhri Soomaali
          </a>
        </div>
        <p className="mb-note">
          The guide opens on Claude. You don&apos;t need an account or the app.
        </p>
        <p className="mb-note">
          General information from a community member, not legal advice.
          <br />
          <span lang="so">Waa macluumaad guud. Ma aha talo sharci.</span>
        </p>
      </div>
    </section>
  );
}
