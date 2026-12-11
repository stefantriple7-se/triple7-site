import type { Metadata } from "next";
import { Email, LegalPage, legalAlternates } from "../LegalPage";
import s from "../legal.module.css";

export const metadata: Metadata = {
  title: "Danskompis Träning privacy policy",
  description:
    "Danskompis Träning has no servers, no ads and no tracking. Your workouts stay on your phone, and the app talks only to Spotify.",
  alternates: legalAlternates("en", "privacy"),
};

export default function DanskompisPrivacyPage() {
  return (
    <LegalPage lang="en" kind="privacy">
      <div className={s.hero}>
        <h1>Danskompis Träning privacy policy</h1>
        <p className={s.note}>Last updated: 11 December 2026</p>
        <p className={s.lede}>Danskompis Träning has no servers of its own, no ads and no tracking. You sign in with Spotify, and what the app needs goes straight between Spotify and your phone. Your workouts and templates are saved only on your phone. We never see any of it.</p>
      </div>

      <h2>Who we are</h2>
      <p>Danskompis Träning is made by Triple7 Studios and published by Bluedeer IT AB, Olle Edfeldts väg 8, 243 93 Höör, Sweden (company reg. no. 559337-9562). Bluedeer IT AB decides how the app handles your data, so it is the “controller” under the EU’s data protection law (GDPR). In this policy, “we” means Bluedeer IT AB. The app’s collection and use of data is subject to this policy. Questions: <Email />.</p>

      <h2>Signing in with Spotify</h2>
      <p>You sign in on Spotify’s own sign-in page, so we never see your password. There you allow the app to:</p>
      <ul>
        <li>read your playlists, including private ones and ones you collaborate on;</li>
        <li>control playback in the Spotify app on your phone.</li>
      </ul>
      <p>The app then gets a sign-in key from Spotify. It is stored only on your phone.</p>

      <h2>What the app gets from Spotify</h2>
      <ul>
        <li>Your Spotify user ID, to show only the playlists you own or collaborate on.</li>
        <li>Your playlists: name, cover image and number of tracks.</li>
        <li>The tracks in a playlist you open: title, artists, length and cover image.</li>
        <li>Whether your account can play any track you choose, that is, whether you have Spotify Premium.</li>
      </ul>
      <p>The app uses this only to show it to you and to play the workout. Playlists and tracks are not saved: they are fetched again, and kept only in the phone’s memory while the app is in use. Cover images are loaded straight from Spotify and may stay in the app’s cache on the phone for a while.</p>

      <h2>What is saved on your phone</h2>
      <ul>
        <li>Your sign-in: the keys from Spotify.</li>
        <li>Your workouts and templates: play time, rest and start point for each track, the names you give them, and the Spotify IDs of the playlist and its tracks.</li>
      </ul>
      <p>Your sign-in is never included in the phone’s backup. If you have backup to Google turned on, your workouts and templates may be included, so that they move with you to a new phone. That backup is handled by Google according to your settings, and we can’t access it.</p>

      <h2>Playback</h2>
      <p>The app controls the Spotify app on your phone. This happens directly between the two apps, and Spotify plays the music as usual. So the tracks appear in your Spotify listening history, just as when you play them yourself. The beeps during rest are made by the app.</p>

      <h2>Who receives data</h2>
      <p>Only Spotify. Everything the app fetches comes from Spotify AB, and Spotify sees that the app fetches it with your account, and your phone’s IP address, as with any traffic on the internet. <a href="https://www.spotify.com/legal/privacy-policy/">Spotify’s privacy policy</a> applies to what Spotify does.</p>
      <p>If you tap “Hämta Spotify gratis” (Get Spotify free), Google Play opens, and Google’s terms apply there.</p>

      <h2>What we never do</h2>
      <ul>
        <li>We have no servers for the app, and nothing you do in it is sent to us.</li>
        <li>No ads, no analytics, no crash reporting and no tracking.</li>
        <li>We never sell or share any data, and nothing from Spotify is used for advertising.</li>
        <li>We don’t send you emails.</li>
      </ul>

      <h2>Cookies</h2>
      <p>The app uses no cookies and lets no one else set cookies, so there are no cookie settings to manage. Spotify’s sign-in page is covered by Spotify’s own cookie policy.</p>

      <h2>Phone permissions</h2>
      <ul>
        <li>Internet: to reach Spotify.</li>
        <li>Notifications: show that a workout is running, and which track in the order is playing.</li>
        <li>Foreground playback: keeps the workout running when the screen is off.</li>
      </ul>

      <h2>Our legal ground (GDPR)</h2>
      <p>We process the data to give you what you asked for, that is, to perform our agreement with you (GDPR Article 6(1)(b)).</p>

      <h2>How long data is kept</h2>
      <ul>
        <li>Workouts and templates stay until you delete them, sign out or uninstall the app.</li>
        <li>Your sign-in stays until you sign out or uninstall the app.</li>
        <li>If you remove the app’s access in your Spotify account, the app deletes your sign-in and all workouts and templates the next time it connects to Spotify.</li>
      </ul>

      <h2>Disconnecting the app from Spotify</h2>
      <ul>
        <li>Sign out in the app: the menu on the home screen, “Logga ut” (Sign out). Your sign-in and all workouts and templates are deleted from the phone at once.</li>
        <li>Remove the app’s access in your Spotify account at <a href="https://www.spotify.com/account/apps/">spotify.com/account/apps</a>.</li>
        <li>Uninstall the app. Everything the app has saved on the phone is deleted.</li>
      </ul>

      <h2>Security</h2>
      <p>Your sign-in is kept in the app’s own storage, which other apps can’t read. All traffic to Spotify is encrypted. The app signs in with PKCE, so it contains no secret key that could leak.</p>

      <h2>Children</h2>
      <p>You need to be old enough for your own Spotify account where you live. The app isn’t directed at children younger than that.</p>

      <h2>Your rights</h2>
      <p>Under the GDPR, you have the right to see, correct, delete and move your data, and to object to or limit how it is used. Everything is on your phone and we hold no data about you, so the easiest way is to do it yourself: change or delete workouts and templates, sign out or uninstall the app. Data that Spotify holds about you is handled by Spotify. If you have questions, write to <Email />.</p>
      <p>You can complain to Sweden’s data protection authority, IMY (<a href="https://www.imy.se/">imy.se</a>), or to the authority where you live.</p>

      <h2>Changes</h2>
      <p>If we change this policy, we update it here and change the date at the top. If a change matters to you, we will also tell you in the app.</p>
    </LegalPage>
  );
}
