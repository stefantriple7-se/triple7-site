import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Silkscreen } from "next/font/google";
import s from "./copperdeep.module.css";

// A showcase of Copperdeep. The pictures are the Google Play store art from the game's
// repo (marketing/google-play, rendered by scripts/store-art.mjs): the feature graphic,
// and the screenshots scaled down to 1280x720. When the game goes live, add the store
// links (as on the Wisplight page) and change the chips from "coming soon".

const pixel = Silkscreen({ subsets: ["latin"], weight: "700" });

export const metadata: Metadata = {
  title: "Copperdeep – Triple7 Studios",
  description:
    "A pixel-art cave rescue: fly a gyro-pack rescuer down a flooding copper mine, blast through barricades and bring the trapped miners home before the air runs out.",
};

const SCREENS = [
  "The beam zaps a spider in a lantern-lit cave",
  "Flood! Flying the rescued miner back up to the lift",
  "One shot of the beam sets a pocket of firedamp ablaze",
  "TNT opens a timber barricade",
  "Deep down: magma, barricades and the helmet lamp",
  "The title screen",
];

const STEPS = [
  {
    title: "Fly down",
    text: "Hold up to take off on your rotor pack and steer through tight shafts. Land with care: the ledges are narrow.",
  },
  {
    title: "Clear the way",
    text: "The beam zaps bats, spiders and crawlers. TNT blasts through timber barricades, as long as you aren't standing next to it.",
  },
  {
    title: "Bring them home",
    text: "Reach the trapped miner before the air runs out. On some levels the mine floods, and you carry the miner back up to the lift.",
  },
];

const FEATURES = [
  {
    title: "Light and dark",
    text: "The deeper you go, the darker it gets. The lanterns you light become checkpoints.",
  },
  {
    title: "Flood escapes",
    text: "Reach the miner and the water starts to rise. Fly back up to the lift with it at your heels.",
  },
  {
    title: "Firedamp",
    text: "From level 21, pockets of gas thin your air. One shot sets them ablaze, and the fire burns barricades away. Just don't fire from inside the gas.",
  },
  {
    title: "30 hand-built levels",
    text: "Restart from level 5, 9, 13, 17, 21 or 25 once you have reached it. After level 30 comes a harder expert loop.",
  },
  {
    title: "Score chase",
    text: "A top-10 hall of fame with your initials, and an extra life every 20,000 points.",
  },
  {
    title: "Made for thumbs",
    text: "Left thumb: the stick moves and flies, and pulling down drops TNT. Right thumb: the beam.",
  },
];

const TECH = [
  {
    title: "One codebase",
    items: [
      "TypeScript, built with Vite into about 120 kB of JavaScript",
      "The same game runs in the browser and, through Capacitor, in the iOS and Android apps",
    ],
  },
  {
    title: "Drawn and synthesised",
    items: [
      "Every sprite, tile and light is drawn in code on a 2D canvas, with dynamic lighting",
      "Retro sound synthesised live with Web Audio: the game has no image or audio files",
    ],
  },
  {
    title: "Deterministic and tested",
    items: [
      "A fixed-step, seeded simulation: the same input always gives the same run",
      "An autopilot flies every level in the real physics on every test run",
    ],
  },
  {
    title: "Ads and privacy",
    items: [
      "Google AdMob in the apps, with Google's consent form",
      "No accounts and no analytics of our own",
    ],
  },
];

export default function CopperdeepPage() {
  return (
    <main className={s.page}>
      <Link href="/" className={s.back}>
        ← Triple7 Studios
      </Link>

      <section className={s.hero}>
        <Image
          className={s.banner}
          src="/copperdeep/feature.jpg"
          alt="The Copperdeep logo over a mine shaft, with the rescuer hovering on a rotor pack"
          width={1024}
          height={500}
          sizes="(max-width: 1020px) 100vw, 980px"
          priority
        />
        <div className={s.heroBody}>
          <span className={s.kicker}>A pixel-art cave rescue</span>
          <h1 className={`${s.title} ${pixel.className}`}>Copperdeep</h1>
          <p className={`${s.tagline} ${pixel.className}`}>A gyro-pack mine rescue</p>
          <p className={s.lede}>
            The old copper mine has caved in, and there are miners trapped down there. You have a
            rotor on your back, a beam that zaps whatever lives in the dark, a few sticks of TNT
            and not much air. Off you go.
          </p>
          <div className={s.chips}>
            <span className={s.chip}>
              <span className={s.soon} />
              Google Play — Coming soon
            </span>
            <span className={s.chip}>
              <span className={s.soon} />
              App Store — Coming soon
            </span>
            <span className={s.chip}>
              <span className={s.soon} />
              Web, on Poki — Coming soon
            </span>
            <span className={s.chip}>TypeScript · Canvas · Capacitor</span>
            <span className={s.chip}>Ages 13+</span>
          </div>
          <p className={s.role}>Role: creator and developer. Published by Bluedeer IT AB.</p>
        </div>
      </section>

      <section>
        <h2 className={s.sectionTitle}>Screenshots</h2>
        <p className={s.sectionSubtitle}>Real moments from real levels. Scroll sideways to see all six.</p>
        <div className={s.screens}>
          {SCREENS.map((caption, i) => (
            <figure className={s.screen} key={caption}>
              <Image
                src={`/copperdeep/screens/${i + 1}.jpg`}
                alt={caption}
                width={1280}
                height={720}
                sizes="(max-width: 640px) 62vw, 540px"
              />
              <figcaption>{caption}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section>
        <h2 className={s.sectionTitle}>How a rescue goes</h2>
        <p className={s.sectionSubtitle}>Every level is a race against the air gauge.</p>
        <div className={s.grid}>
          {STEPS.map((step, i) => (
            <article className={s.panel} key={step.title}>
              <span className={s.step}>{i + 1}</span>
              <div className={s.cardTitle}>{step.title}</div>
              <p className={s.cardText}>{step.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className={s.tribute}>
        <h2 className={`${s.sectionTitle} ${pixel.className}`}>A love letter to the 8-bit cave rescues</h2>
        <p>
          If you ever spent an afternoon lowering yourself down a mine shaft on a home computer,
          you&apos;ll feel right at home. If you didn&apos;t: welcome down. Copperdeep keeps the
          good bits (the tight shafts, the TNT, the panic when the air runs low) and digs a little
          deeper, with light, floods and firedamp of its own.
        </p>
      </section>

      <section>
        <h2 className={s.sectionTitle}>What&apos;s down there</h2>
        <p className={s.sectionSubtitle}>Magma, deep water and some very unfriendly spiders, too.</p>
        <div className={s.grid}>
          {FEATURES.map((f) => (
            <article className={s.panel} key={f.title}>
              <div className={s.cardTitle}>{f.title}</div>
              <p className={s.cardText}>{f.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section>
        <h2 className={s.sectionTitle}>Free, with fair ads</h2>
        <p className={s.sectionSubtitle}>The apps are free and paid for by ads.</p>
        <article className={s.panel}>
          <ul className={s.list}>
            <li>A full-screen ad can appear when you start a new game, never in the middle of a level.</li>
            <li>
              At game over you can choose to watch an ad for three extra lives. Your score then
              starts again from zero, so an ad never buys points.
            </li>
            <li>
              In Europe, ads are personalised only if you agree, and the PRIVACY button on the title
              screen changes your choice.
            </li>
            <li>
              No accounts and no sign-in. Your progress stays on your device, and the global
              high-score list gets only three letters and your score.
            </li>
          </ul>
        </article>
      </section>

      <section>
        <h2 className={s.sectionTitle}>Technical overview</h2>
        <p className={s.sectionSubtitle}>One small web game, three places to play it.</p>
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
        <h2 className={s.sectionTitle}>Get Copperdeep</h2>
        <p className={s.sectionSubtitle}>
          Coming soon to Google Play and the App Store, and on the web at Poki.
        </p>
        <div className={s.links}>
          <Link className={s.link} href="/copperdeep/privacy">
            Privacy policy
          </Link>
          <Link className={s.link} href="/copperdeep/sv/privacy" hrefLang="sv" lang="sv">
            Integritetspolicy på svenska
          </Link>
          <a className={s.link} href="mailto:contact@triple7.se">
            contact@triple7.se
          </a>
        </div>
      </section>

      <footer className={s.footer}>Triple7 Studios · Apps, games &amp; digital products</footer>
    </main>
  );
}
