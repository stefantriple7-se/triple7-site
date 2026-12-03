import Image from "next/image";
import Link from "next/link";
import { Nunito } from "next/font/google";
import s from "./legal.module.css";

// Copperdeep's privacy policy, in English and Swedish. The game, AdMob's consent
// message and the store listings link to /copperdeep/privacy, so keep that path.
// Change both languages together, and the date at the top with the text.

const nunito = Nunito({ subsets: ["latin"], weight: ["600", "800", "900"] });

export type Lang = "en" | "sv";

const TEXT = {
  en: {
    byline: "Copperdeep · A Triple7 Studios game, published by Bluedeer IT AB",
    languages: "Language",
    privacy: "Privacy",
    company:
      "Bluedeer IT AB · Olle Edfeldts väg 8, 243 93 Höör, Sweden · Org. no. 559337-9562 · VAT no. SE559337956201",
  },
  sv: {
    byline: "Copperdeep · Ett spel från Triple7 Studios, utgivet av Bluedeer IT AB",
    languages: "Språk",
    privacy: "Integritet",
    company:
      "Bluedeer IT AB · Olle Edfeldts väg 8, 243 93 Höör · Org.nr 559337-9562 · Momsreg.nr SE559337956201",
  },
};

export const privacyPath = (lang: Lang) =>
  lang === "en" ? "/copperdeep/privacy" : "/copperdeep/sv/privacy";

/** Metadata links between the English and Swedish versions of the policy. */
export const privacyAlternates = (lang: Lang) => ({
  canonical: `https://www.triple7.se${privacyPath(lang)}`,
  languages: {
    en: `https://www.triple7.se${privacyPath("en")}`,
    sv: `https://www.triple7.se${privacyPath("sv")}`,
  },
});

export function Email() {
  return (
    <a className={s.email} href="mailto:contact@triple7.se">
      contact@triple7.se
    </a>
  );
}

export function LegalPage({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  const t = TEXT[lang];
  return (
    <div lang={lang} className={`${s.root} ${nunito.className}`}>
      <header className={s.top}>
        <span className={s.brand}>
          <Image src="/copperdeep/icon.png" alt="" width={40} height={40} />
          Copperdeep
        </span>
        <nav aria-label={t.languages} className={`${s.nav} ${s.langs}`}>
          <Link
            href={privacyPath("en")}
            hrefLang="en"
            lang="en"
            title="English"
            aria-label="English"
            aria-current={lang === "en" ? "true" : undefined}
          >
            EN
          </Link>
          <Link
            href={privacyPath("sv")}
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
        <Link href={privacyPath(lang)}>{t.privacy}</Link>
        <Email />
      </footer>
    </div>
  );
}
