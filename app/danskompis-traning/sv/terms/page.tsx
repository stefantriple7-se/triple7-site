import type { Metadata } from "next";
import { Email, LegalPage, legalAlternates } from "../../LegalPage";
import s from "../../legal.module.css";

export const metadata: Metadata = {
  title: "Danskompis Träning användarvillkor",
  description: "Reglerna för att använda Danskompis Träning, korta och enkla.",
  alternates: legalAlternates("sv", "terms"),
};

export default function DanskompisTermsSvPage() {
  return (
    <LegalPage lang="sv" kind="terms">
      <div className={s.hero}>
        <h1>Danskompis Träning användarvillkor</h1>
        <p className={s.note}>Senast uppdaterad: 11 december 2026</p>
        <p className={s.lede}>Det här är reglerna för att använda Danskompis Träning. Vi har hållit dem korta och enkla. När du godkänner dem innan du loggar in blir de ett avtal mellan dig och oss.</p>
      </div>

      <h2>Vilka vi är</h2>
      <p>Danskompis Träning görs av Triple7 Studios och ges ut av Bluedeer IT AB, Olle Edfeldts väg 8, 243 93 Höör (org.nr 559337-9562). Villkoren är ett avtal mellan dig och Bluedeer IT AB (”vi”). Frågor: <Email />.</p>

      <h2>Vad appen är</h2>
      <p>Appen gör dina egna spellistor i Spotify till intervallpass: varje låt spelas en bestämd tid, följd av vila med ljudsignaler. Appen är gratis och har ingen reklam och inga köp.</p>

      <h2>Vad du behöver</h2>
      <ul>
        <li>Spotify Premium och Spotify-appen på samma telefon. Spotifys villkor gäller för ditt konto och för musiken.</li>
        <li>Du behöver vara gammal nog för ett eget Spotify-konto där du bor.</li>
      </ul>

      <h2>Bara för personligt bruk</h2>
      <p>Använd appen för din egen träning, ensam eller tillsammans med till exempel din danspartner. Använd den inte i någon verksamhet: inte för klasser, kurser, gym, dansskolor eller annan träning som du leder för en grupp eller tar betalt för, och inte för att spela musik offentligt.</p>

      <h2>Spotify</h2>
      <ul>
        <li>Appen är inte gjord av Spotify och är inte sponsrad, godkänd eller på något sätt kopplad till Spotify. Spotify är ett varumärke som tillhör Spotify AB.</li>
        <li>Vi lämnar inga garantier eller utfästelser för Spotifys räkning. Vi frånsäger oss uttryckligen alla underförstådda garantier för Spotify-plattformen, Spotify-tjänsten och innehåll från Spotify, bland annat garantier om säljbarhet, lämplighet för ett visst ändamål och att de inte gör intrång i någon annans rättigheter.</li>
        <li>Du får inte ändra Spotify-plattformen, Spotify-tjänsten eller innehåll från Spotify, och inte skapa verk som bygger på dem.</li>
        <li>Du får inte dekompilera, baklängeskonstruera, disassemblera eller på annat sätt göra om Spotify-plattformen, Spotify-tjänsten eller innehåll från Spotify till källkod eller annan form som människor kan läsa, så långt lagen tillåter.</li>
        <li>Vi ansvarar för appen. Spotify och andra tredje parter har inget ansvar för den.</li>
        <li>Spotify (Spotify AB och dess koncernbolag) är tredje man med rätt att åberopa de här villkoren och kan göra dem gällande direkt mot dig.</li>
      </ul>

      <h2>Appen</h2>
      <p>Du får en personlig rätt att använda appen, som inte gäller kommersiellt bruk. Du får inte kopiera, sälja eller bygga om appen, och inte dekompilera eller baklängeskonstruera den, utom där lagen tillåter det.</p>

      <h2>Träna på eget ansvar</h2>
      <p>Appen är ett träningsverktyg, inte medicinsk rådgivning. Anpassa passen efter din form, ta paus om något känns fel, och fråga vården om du är osäker. Håll volymen på en nivå som inte skadar hörseln.</p>

      <h2>Om något går fel</h2>
      <p>Appen tillhandahålls i befintligt skick. Den bygger på Spotify, som kan ändras eller ligga nere, och appen kan ha fel. Så långt lagen tillåter ansvarar vi inte för förluster som det orsakar. Ingenting i villkoren begränsar de rättigheter du har som konsument enligt lagen där du bor.</p>

      <h2>Appen kan ändras</h2>
      <p>Vi arbetar vidare med appen, så den kan ändras. Vi kan också sluta erbjuda den, och den kan sluta fungera om Spotify ändrar sina tjänster eller villkor.</p>

      <h2>Avsluta</h2>
      <p>Du kan sluta när du vill: logga ut och avinstallera appen. Bryter du mot villkoren eller mot Spotifys villkor upphör din rätt att använda appen.</p>

      <h2>Ändringar</h2>
      <p>Om vi ändrar villkoren uppdaterar vi dem här och ändrar datumet överst. Om en ändring är viktig för dig berättar vi det i appen.</p>

      <h2>Lag och tvister</h2>
      <p>Svensk lag gäller, tillsammans med det konsumentskydd som gäller där du bor. Har du klagomål, skriv först till <Email />.</p>
    </LegalPage>
  );
}
