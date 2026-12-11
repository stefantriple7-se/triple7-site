import type { Metadata } from "next";
import { Email, LegalPage, legalAlternates } from "../../LegalPage";
import s from "../../legal.module.css";

export const metadata: Metadata = {
  title: "Danskompis Träning integritetspolicy",
  description:
    "Danskompis Träning har inga servrar, ingen reklam och ingen spårning. Dina pass stannar på telefonen, och appen pratar bara med Spotify.",
  alternates: legalAlternates("sv", "privacy"),
};

export default function DanskompisPrivacySvPage() {
  return (
    <LegalPage lang="sv" kind="privacy">
      <div className={s.hero}>
        <h1>Danskompis Träning integritetspolicy</h1>
        <p className={s.note}>Senast uppdaterad: 11 december 2026</p>
        <p className={s.lede}>Danskompis Träning har inga egna servrar, ingen reklam och ingen spårning. Du loggar in med Spotify, och det appen behöver går direkt mellan Spotify och din telefon. Dina pass och mallar sparas bara på telefonen. Vi får aldrig se något av det.</p>
      </div>

      <h2>Vem vi är</h2>
      <p>Danskompis Träning görs av Triple7 Studios och ges ut av Bluedeer IT AB, Olle Edfeldts väg 8, 243 93 Höör (org.nr 559337-9562). Bluedeer IT AB bestämmer hur appen hanterar dina uppgifter och är därför personuppgiftsansvarig enligt dataskyddsförordningen (GDPR). ”Vi” betyder Bluedeer IT AB. Appens insamling och användning av uppgifter följer den här policyn. Frågor: <Email />.</p>

      <h2>Inloggning med Spotify</h2>
      <p>Du loggar in på Spotifys egen inloggningssida, så vi ser aldrig ditt lösenord. Där godkänner du att appen får:</p>
      <ul>
        <li>läsa dina spellistor, även privata och sådana du samarbetar i;</li>
        <li>styra uppspelningen i Spotify-appen på telefonen.</li>
      </ul>
      <p>Appen får sedan en inloggningsnyckel från Spotify. Den sparas bara på telefonen.</p>

      <h2>Vad appen hämtar från Spotify</h2>
      <ul>
        <li>Ditt användar-ID hos Spotify, för att bara visa spellistor som du äger eller samarbetar i.</li>
        <li>Dina spellistor: namn, omslagsbild och antal låtar.</li>
        <li>Låtarna i en spellista du öppnar: titel, artister, längd och omslagsbild.</li>
        <li>Om ditt konto kan spela valfri låt, alltså om du har Spotify Premium.</li>
      </ul>
      <p>Appen använder det bara för att visa det för dig och för att spela passet. Spellistor och låtar sparas inte: de hämtas på nytt och finns bara i telefonens minne medan appen används. Omslagsbilderna hämtas direkt från Spotify och kan ligga kvar en tid i appens cache på telefonen.</p>

      <h2>Vad som sparas på telefonen</h2>
      <ul>
        <li>Inloggningen: nycklarna från Spotify.</li>
        <li>Dina pass och mallar: speltid, vila och startpunkt för varje låt, de namn du ger dem, och spellistans och låtarnas ID hos Spotify.</li>
      </ul>
      <p>Inloggningen tas aldrig med i telefonens säkerhetskopia. Om du har säkerhetskopiering till Google påslagen kan dina pass och mallar ingå i den, så att de följer med till en ny telefon. Den säkerhetskopian sköts av Google enligt dina inställningar, och vi kommer inte åt den.</p>

      <h2>Uppspelning</h2>
      <p>Appen styr Spotify-appen på telefonen. Det sker direkt mellan apparna, och musiken spelas av Spotify som vanligt. Låtarna hamnar därför i din lyssningshistorik hos Spotify, precis som när du spelar dem själv. Ljudsignalerna under vilan skapas i appen.</p>

      <h2>Vem som får uppgifter</h2>
      <p>Bara Spotify. Allt appen hämtar kommer från Spotify AB, och Spotify ser att appen hämtar det med ditt konto, liksom telefonens IP-adress, som vid all trafik på internet. För det Spotify gör gäller <a href="https://www.spotify.com/legal/privacy-policy/">Spotifys integritetspolicy</a>.</p>
      <p>Om du trycker på ”Hämta Spotify gratis” öppnas Google Play, där Googles villkor gäller.</p>

      <h2>Vad vi aldrig gör</h2>
      <ul>
        <li>Vi har inga servrar för appen, och inget du gör i den skickas till oss.</li>
        <li>Ingen reklam, ingen statistik, ingen kraschrapportering och ingen spårning.</li>
        <li>Vi säljer eller lämnar aldrig ut några uppgifter, och inget från Spotify används för reklam.</li>
        <li>Vi skickar inga mejl till dig.</li>
      </ul>

      <h2>Kakor (cookies)</h2>
      <p>Appen använder inga kakor och låter ingen annan sätta kakor, så det finns inga kakinställningar att göra. Spotifys inloggningssida omfattas av Spotifys egen policy för kakor.</p>

      <h2>Behörigheter på telefonen</h2>
      <ul>
        <li>Internet: för att nå Spotify.</li>
        <li>Aviseringar: visar att ett pass pågår och vilken låt i ordningen som spelas.</li>
        <li>Uppspelning i förgrunden: håller passet igång när skärmen är släckt.</li>
      </ul>

      <h2>Rättslig grund</h2>
      <p>Uppgifterna behandlas för att ge dig det du har bett om, alltså för att fullgöra avtalet med dig (artikel 6.1 b i GDPR).</p>

      <h2>Hur länge uppgifterna finns kvar</h2>
      <ul>
        <li>Pass och mallar finns kvar tills du tar bort dem, loggar ut eller avinstallerar appen.</li>
        <li>Inloggningen finns kvar tills du loggar ut eller avinstallerar appen.</li>
        <li>Om du tar bort appens åtkomst i ditt Spotify-konto raderar appen inloggningen och alla pass och mallar nästa gång den ansluter till Spotify.</li>
      </ul>

      <h2>Koppla bort appen från Spotify</h2>
      <ul>
        <li>Logga ut i appen: menyn på startsidan, Logga ut. Då raderas inloggningen och alla pass och mallar från telefonen direkt.</li>
        <li>Ta bort appens åtkomst i ditt Spotify-konto på <a href="https://www.spotify.com/account/apps/">spotify.com/account/apps</a>.</li>
        <li>Avinstallera appen. Då raderas allt som appen har sparat på telefonen.</li>
      </ul>

      <h2>Säkerhet</h2>
      <p>Inloggningen ligger i appens egen lagring, som andra appar inte kommer åt. All trafik till Spotify är krypterad. Appen loggar in med PKCE, så den innehåller ingen hemlig nyckel som kan läcka.</p>

      <h2>Barn</h2>
      <p>Du behöver vara gammal nog för ett eget Spotify-konto där du bor. Appen riktar sig inte till barn som är yngre än så.</p>

      <h2>Dina rättigheter</h2>
      <p>Enligt GDPR har du rätt att få se, rätta, radera och flytta dina uppgifter, och att invända mot eller begränsa hur de används. Allt finns på din telefon och vi har inga uppgifter om dig, så det gör du enklast själv: ändra eller ta bort pass och mallar, logga ut eller avinstallera appen. Uppgifter som Spotify har om dig hanteras av Spotify. Har du frågor kan du skriva till <Email />.</p>
      <p>Du kan klaga hos Integritetsskyddsmyndigheten (<a href="https://www.imy.se/">imy.se</a>) eller hos dataskyddsmyndigheten där du bor.</p>

      <h2>Ändringar</h2>
      <p>Om vi ändrar policyn uppdaterar vi den här och ändrar datumet överst. Om en ändring är viktig för dig berättar vi det i appen.</p>
    </LegalPage>
  );
}
