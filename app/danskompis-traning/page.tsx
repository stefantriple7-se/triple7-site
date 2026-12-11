import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import s from "./danskompis.module.css";

// Screenshots from the app's debug-only preview screens on a Pixel 8 Pro emulator, with made-up
// playlists (no Spotify data), scaled to 539x1200. Spotify's terms allow personal,
// non-commercial use only, so the page speaks of training alone or with a dance partner, never
// of classes, coaches or studios.

export const metadata: Metadata = {
  title: "Danskompis Träning – Triple7 Studios",
  description:
    "Train to your own music. Danskompis Träning turns your Spotify playlists into interval workouts, with play time, rest and start point for every track.",
};

const SCREEN = { width: 539, height: 1200 };

const SCREENS = [
  { file: "login.jpg", alt: "Signing in with Spotify, after accepting the terms of use" },
  { file: "playlists.jpg", alt: "Your playlists, with the number of saved workouts for each" },
  { file: "workout.jpg", alt: "A playlist as a workout, with play time, rest and start point for every track" },
  { file: "track.jpg", alt: "Setting the play time, rest and start point for one track" },
  { file: "playing.jpg", alt: "A workout running: the track plays for its set time" },
  { file: "rest.jpg", alt: "Rest between tracks, with a countdown and the next track" },
  { file: "templates.jpg", alt: "Templates that give every track the same play time and rest" },
];

const FEATURES = [
  {
    icon: "🎵",
    title: "Your own playlists",
    text: "Sign in with Spotify and pick one of your playlists, or one you collaborate on. Spotify plays the music, so it sounds just as it always does.",
  },
  {
    icon: "⏱️",
    title: "Play time, rest and start per track",
    text: "Decide how long each track plays, how long you rest after it, and where in the track it starts, so you can skip a long intro.",
  },
  {
    icon: "🔖",
    title: "Saved workouts and templates",
    text: "Save several workouts for the same playlist. Templates give every track the same play time and rest in one go: four built in, and your own.",
  },
  {
    icon: "🔊",
    title: "Beeps that never cover the music",
    text: "The music fades out at the end of each track. During the rest you hear beeps with 60, 30 and 10 seconds to go, through the same speaker as the music, Bluetooth included.",
  },
  {
    icon: "📱",
    title: "Runs with the screen off",
    text: "Put the phone down. The workout keeps going in the background, with a notification to pause, skip or stop it.",
  },
  {
    icon: "🔒",
    title: "No ads, no tracking",
    text: "Your workouts are saved only on your phone. The app has no servers and talks only to Spotify. It is free, with no purchases.",
  },
];

const TECH = [
  {
    title: "Stack & UI",
    items: [
      "Kotlin, Jetpack Compose and Material 3, light and dark",
      "Coroutines and StateFlow from the workout engine to the screens",
      "Debug-only preview screens with made-up data, to check the UI without Spotify",
    ],
  },
  {
    title: "Spotify",
    items: [
      "Sign-in with Authorization Code and PKCE: no client secret in the app",
      "Web API for your playlists, tracks and cover art",
      "App Remote SDK to control playback in the Spotify app on the phone",
      "Follows Spotify's design guidelines: logo, links back to Spotify, uncropped cover art",
    ],
  },
  {
    title: "Workout engine",
    items: [
      "Runs in a foreground service, so the workout keeps going with the screen off",
      "Play and rest phases, with a volume fade at the end of each track",
      "Beeps generated in the app, played only during the rest",
    ],
  },
  {
    title: "Storage & privacy",
    items: [
      "Workouts and templates in a JSON file on the phone",
      "The Spotify sign-in in DataStore, kept out of backups",
      "Signing out, or removing the app's access in Spotify, deletes everything",
    ],
  },
];

export default function DanskompisTrainingPage() {
  return (
    <main className={s.page}>
      <Link href="/" className={s.back}>
        ← Triple7 Studios
      </Link>

      <section className={s.hero}>
        <Image className={s.icon} src="/danskompis-traning/icon.png" alt="" width={120} height={120} priority />
        <div>
          <span className={s.kicker}>Part of the Danskompis family</span>
          <h1 className={s.title}>Danskompis Träning</h1>
          <p className={s.lede}>
            Train to your own music. Danskompis Träning turns your Spotify playlists into interval
            workouts: you choose how long each track plays, how long you rest and where each track
            starts, and the app takes care of the music, the breaks and the countdown. For your
            own training, alone or with your dance partner.
          </p>
          <div className={s.chips}>
            <span className={s.chip}>
              <span className={s.live} />
              In testing
            </span>
            <span className={s.chip}>Android · Kotlin · Jetpack Compose</span>
            <span className={s.chip}>Needs Spotify Premium</span>
          </div>
        </div>
      </section>

      <section>
        <h2 className={s.sectionTitle}>Screenshots</h2>
        <p className={s.sectionSubtitle}>
          With made-up playlists. The app is in Swedish. Scroll sideways to see them all.
        </p>
        <div className={s.screens}>
          {SCREENS.map((screen) => (
            <div className={s.screen} key={screen.file}>
              <Image
                src={`/danskompis-traning/${screen.file}`}
                alt={screen.alt}
                width={SCREEN.width}
                height={SCREEN.height}
                sizes="220px"
              />
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className={s.sectionTitle}>What it does</h2>
        <p className={s.sectionSubtitle}>The music drives the workout, not the stopwatch.</p>
        <div className={s.grid}>
          {FEATURES.map((feature) => (
            <article className={`${s.panel} ${s.feature}`} key={feature.title}>
              <span className={s.featureIcon} aria-hidden="true">
                {feature.icon}
              </span>
              <div>
                <div className={s.cardTitle}>{feature.title}</div>
                <p className={s.cardText}>{feature.text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section>
        <h2 className={s.sectionTitle}>Technical overview</h2>
        <p className={s.sectionSubtitle}>
          Everything runs on the phone. The app talks only to Spotify, and nothing is sent to us.
        </p>
        <div className={s.grid}>
          {TECH.map((block) => (
            <article className={s.panel} key={block.title}>
              <div className={s.cardTitle}>{block.title}</div>
              <ul className={s.list}>
                {block.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section>
        <h2 className={s.sectionTitle}>Status</h2>
        <p className={s.sectionSubtitle}>In testing, and not yet on Google Play.</p>
        <div className={s.grid}>
          <article className={s.panel}>
            <div className={s.cardTitle}>What you need</div>
            <ul className={s.list}>
              <li>An Android phone with the Spotify app</li>
              <li>Spotify Premium</li>
              <li>Nothing else: the app is free, with no ads and no purchases</li>
            </ul>
          </article>
          <article className={s.panel}>
            <div className={s.cardTitle}>For personal use</div>
            <p className={s.cardText}>
              Made for your own training, alone or with your dance partner. Not for classes,
              gyms or dance schools, and not for playing music in public.
            </p>
          </article>
        </div>
        <div className={s.links}>
          <span>
            <Link className={s.link} href="/danskompis-traning/privacy">
              Privacy policy
            </Link>{" "}
            <span className={s.dim}>·</span>{" "}
            <Link className={s.link} href="/danskompis-traning/sv/privacy" hrefLang="sv">
              Svenska
            </Link>
          </span>
          <span>
            <Link className={s.link} href="/danskompis-traning/terms">
              Terms of use
            </Link>{" "}
            <span className={s.dim}>·</span>{" "}
            <Link className={s.link} href="/danskompis-traning/sv/terms" hrefLang="sv">
              Svenska
            </Link>
          </span>
          <a className={s.link} href="mailto:contact@triple7.se">
            contact@triple7.se
          </a>
        </div>
        <p className={s.spotify}>
          Danskompis Träning is not affiliated with, sponsored or endorsed by Spotify. Spotify is
          a trademark of Spotify AB.
        </p>
      </section>

      <section>
        <h2 className={s.sectionTitle}>Interested in something similar?</h2>
        <p className={s.sectionSubtitle}>
          If you&apos;re looking to build an app for your company, club or organisation,{" "}
          <a className={s.link} href="mailto:contact@triple7.se">
            contact us
          </a>
          .
        </p>
      </section>

      <footer className={s.footer}>Triple7 Studios · Apps, games &amp; digital products</footer>
    </main>
  );
}
