import type { Metadata } from "next";
import { Email, LegalPage, privacyAlternates } from "../../LegalPage";
import s from "../../legal.module.css";

export const metadata: Metadata = {
  title: "Copperdeeps integritetspolicy",
  description:
    "Copperdeep har inga konton. Dina framsteg och topplistor stannar i din enhet. Gratisappen visar annonser från Google, och i Europa anpassas de bara om du godkänner det.",
  alternates: privacyAlternates("sv"),
};

export default function CopperdeepPrivacySvPage() {
  return (
    <LegalPage lang="sv">
      <div className={s.hero}>
        <h1>Copperdeeps integritetspolicy</h1>
        <p className={s.note}>Senast uppdaterad: 3 december 2026</p>
        <p className={s.lede}>Copperdeep har inga konton och inget att logga in på. Dina framsteg, topplistor och inställningar stannar i din enhet. Gratisappen för iPhone och Android visar annonser från Google. I Europa anpassas de efter dig bara om du godkänner det. På webben spelar du Copperdeep på Poki, och där gäller Pokis egen integritetspolicy för webbplatsen och dess annonser.</p>
      </div>

      <h2>Vilka vi är</h2>
      <p>Copperdeep görs av Triple7 Studios och ges ut av Bluedeer IT AB, Olle Edfeldts väg 8, 243 93 Höör (org.nr 559337-9562, momsreg.nr SE559337956201). Bluedeer IT AB bestämmer hur dina uppgifter används i spelet och är därför personuppgiftsansvarig enligt EU:s dataskyddsförordning (GDPR). ”Vi” i den här policyn betyder Bluedeer IT AB. Frågor: <Email />.</p>

      <h2>Det som stannar i din enhet</h2>
      <ul>
        <li>Hur långt du har kommit, vilket avgör vilka banor du kan starta från.</li>
        <li>Topplistan: de tio bästa poängen, var och en med de tre bokstäver som skrevs in och banan man nådde.</li>
        <li>De tre bokstäver du skrev senast, och om ljudet är på.</li>
      </ul>
      <p>Vi får aldrig något av detta. Tar du bort appen, eller rensar webbplatsdata i webbläsaren, försvinner allt.</p>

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

      <h2>På webben (Poki)</h2>
      <p>Webbversionen av Copperdeep finns bara på Poki. Poki driver webbplatsen och visar sina annonser enligt sin egen integritetspolicy, som länkas längst ner på varje sida hos Poki. Spelet självt sparar dina framsteg, topplistor och inställningar i webbläsarens lagring och skickar inget till oss.</p>

      <h2>Det här gör vi aldrig</h2>
      <ul>
        <li>Inga konton, ingen inloggning, ingen e-postadress eller telefonnummer.</li>
        <li>Inga egna verktyg för statistik eller kraschrapporter.</li>
        <li>Ingen chatt. Det enda någon skriver är tre bokstäver till topplistan.</li>
        <li>Vi säljer eller hyr aldrig ut uppgifter till någon.</li>
      </ul>

      <h2>Vilka som hjälper oss</h2>
      <div className={s.tableWrap}>
      <table>
        <thead><tr><th>Företag</th><th>Vad de gör åt oss</th><th>Var</th></tr></thead>
        <tbody>
          <tr><td>Google (Google Ireland Limited och Google LLC)</td><td>Visar annonserna i appen och samtyckesformuläret (AdMob)</td><td>Googles nätverk, även i USA</td></tr>
          <tr><td>Poki B.V.</td><td>Driver webbversionen och dess annonser</td><td>Nederländerna. Pokis egen integritetspolicy gäller</td></tr>
          <tr><td>Apple och Google (appbutikerna)</td><td>Levererar appen</td><td>Deras egna integritetspolicyer gäller</td></tr>
        </tbody>
      </table>
      </div>
      <p>När uppgifter skickas till USA skyddas de av EU–US Data Privacy Framework eller EU:s standardavtalsklausuler.</p>

      <h2>Vår rättsliga grund (GDPR)</h2>
      <ul>
        <li>Anpassade annonser, och användningen av ditt annons-id för dem: ditt samtycke, som du kan återkalla när som helst med knappen PRIVACY.</li>
        <li>Icke-anpassade annonser, räkning av annonser och skydd mot bedrägerier: vårt berättigade intresse av att kunna hålla spelet gratis.</li>
      </ul>

      <h2>Barn</h2>
      <p>Copperdeep är för spelare från 13 år och riktar sig inte till barn under 13. Spelet frågar inte efter namn, kontaktuppgifter eller bilder; de tre bokstäverna i topplistan stannar i enheten.</p>

      <h2>Dina rättigheter</h2>
      <p>Du kan begära att få se, rätta, exportera eller radera dina uppgifter, invända mot hur de används eller begära att användningen begränsas.</p>
      <ul>
        <li>Allt i din enhet: ta bort appen, eller rensa webbplatsdata i webbläsaren.</li>
        <li>Annonsuppgifter: ändra ditt val med knappen PRIVACY, återställ ditt annons-id eller använd <a href="https://myadcenter.google.com/">Googles Mitt annonscenter</a>. Vi har själva inga uppgifter om dig och kan därför inte söka fram något, men du är välkommen att skriva till <Email />.</li>
        <li>Klagomål: du kan vända dig till Integritetsskyddsmyndigheten, IMY (imy.se), eller till myndigheten där du bor.</li>
      </ul>

      <h2>Ändringar</h2>
      <p>Om vi ändrar policyn uppdaterar vi den här och ändrar datumet överst. Om en ändring berör dig berättar vi det också i spelet.</p>
    </LegalPage>
  );
}
