import type { Metadata } from "next";
import { Email, LegalPage, privacyAlternates } from "../LegalPage";
import s from "../legal.module.css";

export const metadata: Metadata = {
  title: "Copperdeep privacy policy",
  description:
    "Copperdeep has no accounts. Your progress stays on your device, and the global high-score list gets only three letters and your score. The free app shows ads from Google; in Europe they are personalised only if you agree.",
  alternates: privacyAlternates("en"),
};

export default function CopperdeepPrivacyPage() {
  return (
    <LegalPage lang="en">
      <div className={s.hero}>
        <h1>Copperdeep privacy policy</h1>
        <p className={s.note}>Last updated: 13 December 2026</p>
        <p className={s.lede}>Copperdeep has no accounts and nothing to sign in to. Your progress and settings stay on your device. When a game ends, your score and three letters go to the game’s global high-score list, without your name or any device ID. The free app for iPhone and Android shows ads from Google. In Europe they are personalised only if you agree.</p>
      </div>

      <h2>Who we are</h2>
      <p>Copperdeep is made by Triple7 Studios and published by Bluedeer IT AB, Olle Edfeldts väg 8, 243 93 Höör, Sweden (company reg. no. 559337-9562, VAT no. SE559337956201). Bluedeer IT AB decides how your data is used in the game, so it is the “controller” under the EU’s data protection law (GDPR). In this policy, “we” means Bluedeer IT AB. Questions: <Email />.</p>

      <h2>What stays on your device</h2>
      <ul>
        <li>How far you have got, which decides the levels you can start from.</li>
        <li>The hall of fame: the ten best scores on this device, each with the three letters typed in and the level reached.</li>
        <li>The three letters you typed last, and whether the sound is on.</li>
      </ul>
      <p>Apart from what the global high-score list needs (see below), we never receive any of this. Deleting the app, or clearing the site data in your browser, deletes all of it.</p>

      <h2>The global high-score list</h2>
      <p>When a game ends, the game sends it to our high-score server, so you can see how you rank against everyone else. The app on iPhone and Android shares one list, and the web has its own. The game sends:</p>
      <ul>
        <li>the three letters you typed (if you typed none, the ones you used last);</li>
        <li>the score, the level you started from and the one you reached, and how long the game took;</li>
        <li>the game’s version, and whether it is the iPhone, Android or web version;</li>
        <li>a recording of the game: which buttons were pressed, and when. It holds nothing else, and lets us play the game back to check that the score is real.</li>
      </ul>
      <p>Like every website, the server sees your IP address. We don’t store it. We keep only a scrambled code made from it (a hash), which changes every day, so that no one can send more than 20 games an hour. We delete that code within two days.</p>
      <ul>
        <li>The top ten of each list, with letters, score and level, are shown to everyone who plays. Your own rank is shown only to you.</li>
        <li>Scores are kept for as long as the list runs, since it counts all time. Recordings are kept only for games that make the top 100.</li>
        <li>We remove scores we believe are cheated. Offensive letters are shown as ???.</li>
        <li>Without a connection, the game keeps up to three finished games and sends them later.</li>
      </ul>

      <h2>Ads in the app</h2>
      <p>The app is free and paid for by ads from Google AdMob. A full-screen ad can appear when you start a new game, at most once every few minutes. At game over you can also choose to watch an ad for three extra lives.</p>
      <p>To show ads, Google’s software in the app collects data from your device and sends it straight to Google; we don’t receive it. It includes:</p>
      <ul>
        <li>your device’s advertising ID (on iPhone only if you allow it, see below);</li>
        <li>your IP address, and the approximate location it gives;</li>
        <li>details about the device and its system, such as the model, language and system version;</li>
        <li>which ads were shown, and whether you tapped them.</li>
      </ul>
      <p>Google uses this to choose and show ads, to count views and taps, and to stop fraud. Google is responsible for its own use of the data (it is a separate controller); see <a href="https://policies.google.com/technologies/partner-sites">how Google uses data from apps that use its services</a>.</p>

      <h2>Your choice about ads</h2>
      <ul>
        <li>In the EU/EEA, the UK and Switzerland, the app asks for your consent the first time it starts, using Google’s consent form. Ads are personalised only if you agree. If you don’t, Google shows non-personalised ads, which still use some data, for example to count the ads and stop fraud.</li>
        <li>You can change your choice at any time with the PRIVACY button on the title screen.</li>
        <li>On iPhone, iOS asks whether Copperdeep may track you. If you say no, your advertising ID is not shared.</li>
        <li>You can reset or delete your advertising ID in your phone’s settings.</li>
      </ul>

      <h2>On the web</h2>
      <p>On a games site such as Poki, the site runs the page and shows its ads under its own privacy policy, which it links to on every page. There the game keeps only the hall of fame on your device and sends nothing to us. Where we host the game ourselves, it saves your progress in your browser’s storage and uses the web high-score list described above.</p>

      <h2>What we never do</h2>
      <ul>
        <li>No accounts, no sign-in, no email address or phone number.</li>
        <li>No analytics or crash-reporting tools of our own.</li>
        <li>No chat and no profiles. The only thing anyone types is three letters for the high-score lists.</li>
        <li>No selling or renting of data to anyone.</li>
      </ul>

      <h2>Who helps us run the game</h2>
      <div className={s.tableWrap}>
      <table>
        <thead><tr><th>Company</th><th>What they do for us</th><th>Where</th></tr></thead>
        <tbody>
          <tr><td>Google (Google Ireland Limited and Google LLC)</td><td>Shows the ads in the app and the consent form (AdMob)</td><td>Google’s network, including the USA</td></tr>
          <tr><td>Cloudflare, Inc.</td><td>Runs the high-score server and its database</td><td>The database is in Western Europe. Requests can pass through Cloudflare’s worldwide network, including the USA</td></tr>
          <tr><td>Poki B.V.</td><td>Runs the web version on Poki and its ads</td><td>The Netherlands. Poki’s own privacy policy applies</td></tr>
          <tr><td>Apple and Google (the app stores)</td><td>Deliver the app</td><td>Their own privacy policies apply</td></tr>
        </tbody>
      </table>
      </div>
      <p>When data goes to the USA, it is protected by the EU–US Data Privacy Framework or the EU’s standard contractual clauses.</p>

      <h2>Our legal grounds (GDPR)</h2>
      <ul>
        <li>Personalised ads, and the use of your advertising ID for them: your consent, which you can withdraw at any time with the PRIVACY button.</li>
        <li>Non-personalised ads, counting ads and stopping fraud: our legitimate interest in keeping the game free.</li>
        <li>The global high-score list, the recordings and the daily IP code: our legitimate interest in running a fair high-score list for everyone who plays. You can object by writing to us.</li>
      </ul>

      <h2>Children</h2>
      <p>Copperdeep is for players aged 13 and up, and it is not directed at children under 13. The game asks for no names, contact details or photos. The only thing typed is three letters, which can appear on the high-score lists.</p>

      <h2>Your rights</h2>
      <p>You can ask to see, correct, export or delete your data, object to how it is used, or ask for it to be limited.</p>
      <ul>
        <li>Everything on your device: delete the app, or clear the site data in your browser.</li>
        <li>The high-score list: we don’t know who is behind a score, but if you tell us the letters, the score and roughly when you played, we will find it and remove it. Write to <Email />.</li>
        <li>Ad data: change your choice with the PRIVACY button, reset your advertising ID, or use <a href="https://myadcenter.google.com/">Google’s My Ad Center</a>. We hold no ad data about you ourselves, so we can’t look anything up there.</li>
        <li>Complaints: you can contact Sweden’s data protection authority, IMY (imy.se), or the authority where you live.</li>
      </ul>

      <h2>Changes</h2>
      <p>If we change this policy, we update it here and change the date at the top. If a change matters for you, we will also tell you in the game.</p>
    </LegalPage>
  );
}
