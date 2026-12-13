import type { Metadata } from "next";
import { Email, LegalPage, privacyAlternates } from "../../LegalPage";
import s from "../../legal.module.css";

export const metadata: Metadata = {
  title: "Copperdeeps integritetspolicy",
  description:
    "Copperdeep har inga konton. Dina framsteg stannar i din enhet, och den globala topplistan får bara tre bokstäver och dina poäng. Gratisappen visar annonser från Google, och i Europa anpassas de bara om du godkänner det.",
  alternates: privacyAlternates("sv"),
};

export default function CopperdeepPrivacySvPage() {
  return (
    <LegalPage lang="sv">
      <div className={s.hero}>
        <h1>Copperdeeps integritetspolicy</h1>
        <p className={s.note}>Senast uppdaterad: 13 december 2026</p>
        <p className={s.lede}>Copperdeep har inga konton och inget att logga in på. Dina framsteg och inställningar stannar i din enhet. När en runda är slut skickas dina poäng och tre bokstäver till spelets globala topplista, utan ditt namn eller något enhets-id. Gratisappen för iPhone och Android visar annonser från Google. I Europa anpassas de efter dig bara om du godkänner det.</p>
      </div>

      <h2>Vilka vi är</h2>
      <p>Copperdeep görs av Triple7 Studios och ges ut av Bluedeer IT AB, Olle Edfeldts väg 8, 243 93 Höör (org.nr 559337-9562, momsreg.nr SE559337956201). Bluedeer IT AB bestämmer hur dina uppgifter används i spelet och är därför personuppgiftsansvarig enligt EU:s dataskyddsförordning (GDPR). ”Vi” i den här policyn betyder Bluedeer IT AB. Frågor: <Email />.</p>

      <h2>Det som stannar i din enhet</h2>
      <ul>
        <li>Hur långt du har kommit, vilket avgör vilka banor du kan starta från.</li>
        <li>Topplistan i enheten: de tio bästa poängen, var och en med de tre bokstäver som skrevs in och banan man nådde.</li>
        <li>De tre bokstäver du skrev senast, och om ljudet är på.</li>
      </ul>
      <p>Utöver det som den globala topplistan behöver (se nedan) får vi aldrig något av detta. Tar du bort appen, eller rensar webbplatsdata i webbläsaren, försvinner allt.</p>

      <h2>Den globala topplistan</h2>
      <p>När en runda är slut skickar spelet den till vår topplisteserver, så att du kan se hur du ligger till mot alla andra. Appen för iPhone och Android har en gemensam lista, och webben har en egen. Spelet skickar:</p>
      <ul>
        <li>de tre bokstäver du skrev in (har du inte skrivit några, de du använde senast);</li>
        <li>poängen, banan du startade från och banan du nådde, och hur lång tid rundan tog;</li>
        <li>spelets version, och om det är iPhone-, Android- eller webbversionen;</li>
        <li>en inspelning av rundan: vilka knappar som trycktes och när. Den innehåller inget annat, och gör att vi kan spela upp rundan igen och kontrollera att poängen stämmer.</li>
      </ul>
      <p>Som alla webbplatser ser servern din IP-adress. Vi sparar den inte. Vi sparar bara en omkastad kod som räknas fram ur den (en hash) och som byts varje dygn, så att ingen kan skicka mer än 20 rundor i timmen. Koden raderas inom två dygn.</p>
      <ul>
        <li>De tio bästa på varje lista visas för alla som spelar, med bokstäver, poäng och bana. Din egen placering visas bara för dig.</li>
        <li>Poängen sparas så länge listan finns, eftersom den gäller alla tider. Inspelningar sparas bara för rundor som når topp 100.</li>
        <li>Vi tar bort poäng som vi bedömer är fusk. Stötande bokstäver visas som ???.</li>
        <li>Utan uppkoppling sparar spelet upp till tre avslutade rundor och skickar dem senare.</li>
      </ul>

      <h2>Annonser i appen</h2>
      <p>Appen är gratis och betalas av annonser från Google AdMob. En helsidesannons kan visas när du startar en ny runda, högst en gång med några minuters mellanrum. Vid game over kan du också välja att titta på en annons för tre extra liv.</p>
      <p>För att visa annonser samlar Googles programvara i appen in uppgifter från din enhet och skickar dem direkt till Google; vi får dem inte. Det gäller:</p>
      <ul>
        <li>enhetens annons-id (på iPhone bara om du tillåter det, se nedan);</li>
        <li>din IP-adress, och den ungefärliga plats den ger;</li>
        <li>uppgifter om enheten och systemet, till exempel modell, språk och systemversion;</li>
        <li>vilka annonser som visades och om du tryckte på dem.</li>
      </ul>
      <p>Google använder detta för att välja och visa annonser, räkna visningar och tryck och stoppa bedrägerier. Google ansvarar själv för sin användning av uppgifterna (Google är självständigt personuppgiftsansvarigt); se <a href="https://policies.google.com/technologies/partner-sites?hl=sv">hur Google använder uppgifter från appar som använder Googles tjänster</a>.</p>

      <h2>Ditt val om annonser</h2>
      <ul>
        <li>I EU/EES, Storbritannien och Schweiz frågar appen om ditt samtycke första gången den startar, med Googles samtyckesformulär. Annonserna anpassas efter dig bara om du godkänner det. Gör du inte det visar Google icke-anpassade annonser, som ändå använder vissa uppgifter, till exempel för att räkna annonserna och stoppa bedrägerier.</li>
        <li>Du kan ändra ditt val när som helst med knappen PRIVACY på titelskärmen.</li>
        <li>På iPhone frågar iOS om Copperdeep får spåra dig. Säger du nej delas inte ditt annons-id.</li>
        <li>Du kan återställa eller radera ditt annons-id i telefonens inställningar.</li>
      </ul>

      <h2>På webben</h2>
      <p>På en spelsajt som Poki driver sajten sidan och visar sina annonser enligt sin egen integritetspolicy, som den länkar till på varje sida. Där sparar spelet bara topplistan i din enhet och skickar inget till oss. Där vi själva lägger ut spelet sparar det dina framsteg i webbläsarens lagring och använder webbens topplista som beskrivs ovan.</p>

      <h2>Det här gör vi aldrig</h2>
      <ul>
        <li>Inga konton, ingen inloggning, ingen e-postadress eller telefonnummer.</li>
        <li>Inga egna verktyg för statistik eller kraschrapporter.</li>
        <li>Ingen chatt och inga profiler. Det enda någon skriver är tre bokstäver till topplistorna.</li>
        <li>Vi säljer eller hyr aldrig ut uppgifter till någon.</li>
      </ul>

      <h2>Vilka som hjälper oss</h2>
      <div className={s.tableWrap}>
      <table>
        <thead><tr><th>Företag</th><th>Vad de gör åt oss</th><th>Var</th></tr></thead>
        <tbody>
          <tr><td>Google (Google Ireland Limited och Google LLC)</td><td>Visar annonserna i appen och samtyckesformuläret (AdMob)</td><td>Googles nätverk, även i USA</td></tr>
          <tr><td>Cloudflare, Inc.</td><td>Driver topplisteservern och dess databas</td><td>Databasen ligger i Västeuropa. Anrop kan gå genom Cloudflares världsomspännande nätverk, även i USA</td></tr>
          <tr><td>Poki B.V.</td><td>Driver webbversionen på Poki och dess annonser</td><td>Nederländerna. Pokis egen integritetspolicy gäller</td></tr>
          <tr><td>Apple och Google (appbutikerna)</td><td>Levererar appen</td><td>Deras egna integritetspolicyer gäller</td></tr>
        </tbody>
      </table>
      </div>
      <p>När uppgifter skickas till USA skyddas de av EU–US Data Privacy Framework eller EU:s standardavtalsklausuler.</p>

      <h2>Vår rättsliga grund (GDPR)</h2>
      <ul>
        <li>Anpassade annonser, och användningen av ditt annons-id för dem: ditt samtycke, som du kan återkalla när som helst med knappen PRIVACY.</li>
        <li>Icke-anpassade annonser, räkning av annonser och skydd mot bedrägerier: vårt berättigade intresse av att kunna hålla spelet gratis.</li>
        <li>Den globala topplistan, inspelningarna och den dagliga IP-koden: vårt berättigade intresse av att driva en rättvis topplista för alla som spelar. Du kan invända genom att skriva till oss.</li>
      </ul>

      <h2>Barn</h2>
      <p>Copperdeep är för spelare från 13 år och riktar sig inte till barn under 13. Spelet frågar inte efter namn, kontaktuppgifter eller bilder. Det enda man skriver är tre bokstäver, som kan visas på topplistorna.</p>

      <h2>Dina rättigheter</h2>
      <p>Du kan begära att få se, rätta, exportera eller radera dina uppgifter, invända mot hur de används eller begära att användningen begränsas.</p>
      <ul>
        <li>Allt i din enhet: ta bort appen, eller rensa webbplatsdata i webbläsaren.</li>
        <li>Topplistan: vi vet inte vem som står bakom en poäng, men om du berättar bokstäverna, poängen och ungefär när du spelade letar vi upp den och tar bort den. Skriv till <Email />.</li>
        <li>Annonsuppgifter: ändra ditt val med knappen PRIVACY, återställ ditt annons-id eller använd <a href="https://myadcenter.google.com/">Googles Mitt annonscenter</a>. Vi har själva inga annonsuppgifter om dig och kan därför inte söka fram något där.</li>
        <li>Klagomål: du kan vända dig till Integritetsskyddsmyndigheten, IMY (imy.se), eller till myndigheten där du bor.</li>
      </ul>

      <h2>Ändringar</h2>
      <p>Om vi ändrar policyn uppdaterar vi den här och ändrar datumet överst. Om en ändring berör dig berättar vi det också i spelet.</p>
    </LegalPage>
  );
}
