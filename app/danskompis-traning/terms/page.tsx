import type { Metadata } from "next";
import { Email, LegalPage, legalAlternates } from "../LegalPage";
import s from "../legal.module.css";

export const metadata: Metadata = {
  title: "Danskompis Träning terms of use",
  description: "The rules for using Danskompis Träning, kept short and plain.",
  alternates: legalAlternates("en", "terms"),
};

export default function DanskompisTermsPage() {
  return (
    <LegalPage lang="en" kind="terms">
      <div className={s.hero}>
        <h1>Danskompis Träning terms of use</h1>
        <p className={s.note}>Last updated: 11 December 2026</p>
        <p className={s.lede}>These are the rules for using Danskompis Träning. We have kept them short and plain. When you accept them before signing in, they become an agreement between you and us.</p>
      </div>

      <h2>Who we are</h2>
      <p>Danskompis Träning is made by Triple7 Studios and published by Bluedeer IT AB, Olle Edfeldts väg 8, 243 93 Höör, Sweden (company reg. no. 559337-9562). These terms are an agreement between you and Bluedeer IT AB (“we”). Questions: <Email />.</p>

      <h2>What the app is</h2>
      <p>The app turns your own Spotify playlists into interval workouts: each track plays for a set time, followed by rest with beeps. The app is free and has no ads and no purchases.</p>

      <h2>What you need</h2>
      <ul>
        <li>Spotify Premium and the Spotify app on the same phone. Spotify’s terms apply to your account and to the music.</li>
        <li>You need to be old enough for your own Spotify account where you live.</li>
      </ul>

      <h2>Personal use only</h2>
      <p>Use the app for your own training, alone or together with, for example, your dance partner. Don’t use it in any business: not for classes, courses, gyms, dance schools or other training you lead for a group or charge for, and not to play music in public.</p>

      <h2>Spotify</h2>
      <ul>
        <li>The app is not made by Spotify, and it is not sponsored, endorsed or in any way affiliated with Spotify. Spotify is a trademark of Spotify AB.</li>
        <li>We make no warranties or representations on behalf of Spotify. We expressly disclaim all implied warranties with respect to the Spotify Platform, the Spotify Service and Spotify Content, including the implied warranties of merchantability, fitness for a particular purpose and non-infringement.</li>
        <li>You may not modify or create derivative works based on the Spotify Platform, the Spotify Service or Spotify Content.</li>
        <li>You may not decompile, reverse-engineer, disassemble or otherwise reduce the Spotify Platform, the Spotify Service or Spotify Content to source code or any other human-perceivable form, to the full extent allowed by law.</li>
        <li>We are responsible for the app. Spotify and other third parties have no liability for it.</li>
        <li>Spotify (Spotify AB and its affiliates) is a third-party beneficiary of these terms and is entitled to enforce them directly against you.</li>
      </ul>

      <h2>The app</h2>
      <p>You get a personal, non-commercial right to use the app. Don’t copy, sell or rework the app, and don’t decompile or reverse-engineer it, except where the law allows it.</p>

      <h2>Train at your own risk</h2>
      <p>The app is a training tool, not medical advice. Adapt the workouts to your fitness, stop if something feels wrong, and ask a health professional if you are unsure. Keep the volume at a level that doesn’t harm your hearing.</p>

      <h2>If something goes wrong</h2>
      <p>The app is provided as it is. It relies on Spotify, which can change or be unavailable, and the app can have bugs. As far as the law allows, we are not responsible for losses caused by that. Nothing in these terms limits the rights you have as a consumer under the law where you live.</p>

      <h2>The app can change</h2>
      <p>We keep working on the app, so it can change. We may also stop offering it, and it may stop working if Spotify changes its services or terms.</p>

      <h2>Ending</h2>
      <p>You can stop whenever you like: sign out and uninstall the app. If you break these terms or Spotify’s terms, your right to use the app ends.</p>

      <h2>Changes</h2>
      <p>If we change these terms, we update them here and change the date at the top. If a change matters to you, we will also tell you in the app.</p>

      <h2>Law and complaints</h2>
      <p>Swedish law applies, together with the consumer protection that applies where you live. If you have a complaint, write to <Email /> first.</p>
    </LegalPage>
  );
}
