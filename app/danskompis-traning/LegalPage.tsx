import Image from "next/image";
import Link from "next/link";
import s from "./legal.module.css";

// Danskompis Träning's privacy and terms pages, in English and Swedish. The app
// links to these paths and carries the Swedish texts itself, in
// DansKompisWorkout/android/app/src/main/assets/legal/. Change both languages and
// the app's copy together, and the date at the top with the text.

export type Lang = "en" | "sv";
export type LegalKind = "privacy" | "terms";

const TEXT = {
  en: {
    byline: "Danskompis Träning · An app from Triple7 Studios, published by Bluedeer IT AB",
    pages: "Danskompis Träning pages",
    languages: "Language",
    privacy: "Privacy",
    terms: "Terms",
    spotify:
      "Danskompis Träning is not affiliated with, sponsored or endorsed by Spotify. Spotify is a trademark of Spotify AB.",
    company:
      "Bluedeer IT AB · Olle Edfeldts väg 8, 243 93 Höör, Sweden · Org. no. 559337-9562 · VAT no. SE559337956201",
  },
  sv: {
    byline: "Danskompis Träning · En app från Triple7 Studios, utgiven av Bluedeer IT AB",
    pages: "Sidor om Danskompis Träning",
    languages: "Språk",
    privacy: "Integritet",
    terms: "Villkor",
    spotify:
      "Danskompis Träning är inte kopplad till, sponsrad eller godkänd av Spotify. Spotify är ett varumärke som tillhör Spotify AB.",
    company:
      "Bluedeer IT AB · Olle Edfeldts väg 8, 243 93 Höör · Org.nr 559337-9562 · Momsreg.nr SE559337956201",
  },
};

export const legalPath = (lang: Lang, kind: LegalKind) =>
  lang === "en" ? `/danskompis-traning/${kind}` : `/danskompis-traning/sv/${kind}`;

/** Metadata links between the English and Swedish versions of a page. */
export const legalAlternates = (lang: Lang, kind: LegalKind) => ({
  canonical: `https://www.triple7.se${legalPath(lang, kind)}`,
  languages: {
    en: `https://www.triple7.se${legalPath("en", kind)}`,
    sv: `https://www.triple7.se${legalPath("sv", kind)}`,
  },
});

export function Email() {
  return (
    <a className={s.email} href="mailto:contact@triple7.se">
      contact@triple7.se
    </a>
  );
}

export function LegalPage({
  lang,
  kind,
  children,
}: {
  lang: Lang;
  kind: LegalKind;
  children: React.ReactNode;
}) {
  const t = TEXT[lang];
  return (
    <div lang={lang} className={s.root}>
      <header className={s.top}>
        <Link className={s.brand} href="/danskompis-traning">
          <Image src="/danskompis-traning/icon.png" alt="" width={40} height={40} />
          Danskompis Träning
        </Link>
        <nav aria-label={t.pages} className={`${s.nav} ${s.pages}`}>
          {(["privacy", "terms"] as const).map((k) => (
            <Link
              key={k}
              href={legalPath(lang, k)}
              aria-current={k === kind ? "page" : undefined}
            >
              {t[k]}
            </Link>
          ))}
        </nav>
        <nav aria-label={t.languages} className={`${s.nav} ${s.langs}`}>
          <Link
            href={legalPath("en", kind)}
            hrefLang="en"
            lang="en"
            title="English"
            aria-label="English"
            aria-current={lang === "en" ? "true" : undefined}
          >
            EN
          </Link>
          <Link
            href={legalPath("sv", kind)}
            hrefLang="sv"
            lang="sv"
            title="Svenska"
            aria-label="Svenska"
            aria-current={lang === "sv" ? "true" : undefined}
          >
            SV
          </Link>
        </nav>
      </header>

      <main>{children}</main>

      <footer className={s.footer}>
        <span>{t.byline}</span>
        <p className={s.company}>{t.company}</p>
        <p className={s.company}>{t.spotify}</p>
        <Link href={legalPath(lang, "privacy")}>{t.privacy}</Link>
        <Link href={legalPath(lang, "terms")}>{t.terms}</Link>
        <Email />
      </footer>
    </div>
  );
}
