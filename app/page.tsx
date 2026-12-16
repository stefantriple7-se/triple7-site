import Image from "next/image";
import Link from "next/link";

const projects = [
  {
    href: "/copperdeep",
    title: "Copperdeep",
    role: "Creator & developer · Coming soon",
    description:
      "A pixel-art cave rescue. Fly a gyro-pack rescuer down a flooding copper mine, blast through barricades with TNT and bring the trapped miners home before the air runs out. 30 hand-built levels, a love letter to the 8-bit cave rescues.",
    meta: "Android & iOS, and the web on Poki · TypeScript · Canvas · Capacitor",
    images: [
      "/copperdeep/screens/2.jpg",
      "/copperdeep/screens/3.jpg",
    ],
    thumbRatio: 16 / 9, // landscape: two fit on one row
  },

  {
    href: "/wisplight",
    title: "Wisplight",
    role: "Co-developer · AR ghost hunt & in-app UX",
    description:
      "An outdoor ghost hunt in augmented reality. Follow the Spirit Radar through your streets, find glowing ghosts through the camera and catch them with the Spook-Vac.",
    meta: "iOS & Android · Unity · AR Foundation · Firebase",
    images: [
      "/wisplight/screens/1.jpg",
      "/wisplight/screens/2.jpg",
      "/wisplight/screens/3.jpg",
    ],
    thumbRatio: 9 / 16, // portrait
    storeHref: "https://play.google.com/store/apps/details?id=se.bluedeer.ghosthunt",
  },

  {
    href: "/gamelings",
    title: "Gamelings",
    role: "Creator & developer",
    description:
      "Five party games in one app: Imposter Hunt, Skitgubbe, Yatzy, Sink the Fleet and Four in a Row. Pass one phone around, play on several phones joined by a QR code, or take on the computer.",
    meta: "Android & iOS · React Native · TypeScript",
    images: [
      "/gamelings/screens/1.jpg",
      "/gamelings/screens/2.jpg",
      "/gamelings/screens/3.jpg",
    ],
    thumbRatio: 9 / 16, // portrait
    storeHref: "https://play.google.com/store/apps/details?id=se.bluedeer.gamelings",
    appStoreHref: "https://apps.apple.com/app/id6833083920",
  },

  {
    href: "/fridgebuddy",
    title: "FridgeBuddy",
    role: "Creator & developer",
    description:
      "Keep track of what's in your fridge and eat it before it goes off. Sorted by best-before date, with a daily reminder, barcode and date scanning, a shopping list, food waste statistics, and sharing with your household.",
    meta: "Android & iOS · Kotlin · Swift",
    images: [
      "/fridgebuddy/screens/fridge.jpg",
      "/fridgebuddy/screens/date.jpg",
      "/fridgebuddy/screens/widget.jpg",
    ],
    thumbRatio: 540 / 1202, // portrait, a tall phone
    storeHref: "https://play.google.com/store/apps/details?id=se.triple7.fridgebuddy",
    appStoreHref: "https://apps.apple.com/app/id6841609496",
  },

  {
    href: "/danskompis-traning",
    title: "Danskompis – Träning",
    role: "Creator & developer",
    description:
      "Train to your own music: turns your Spotify playlists into interval workouts, with play time, rest and start point for every track. For training alone or with your dance partner.",
    meta: "Android · Kotlin · Jetpack Compose · Spotify SDK",
    images: [
      "/danskompis-traning/playlists.jpg",
      "/danskompis-traning/workout.jpg",
      "/danskompis-traning/rest.jpg",
    ],
    thumbRatio: 539 / 1200, // portrait, a tall phone
  },

  {
    href: "/satelliteattack",
    title: "Satellite Attack",
    role: "Creator & developer",
    description:
      "A fast-paced arcade space survival game. Tribute to the classic Satellite Attack on the Philips Videopac G7000.",
    meta: "Android · Unity · C# · Arcade",
    images: [
      "/satelliteattack/splash.jpg",
      "/satelliteattack/gameplay.jpg",
      "/satelliteattack/localhighscore.jpg",
    ],
    thumbRatio: 2048 / 945, // landscape
    storeHref:
      "https://play.google.com/store/apps/details?id=se.triple7.satelliteattack&hl=en",
  },
];

function ProjectThumb({ src, alt, ratio }: { src: string; alt: string; ratio: number }) {
  const isLandscape = ratio > 1;

  // Bigger thumbnails, but controlled:
  // Portrait: slightly narrower; Landscape: wider (otherwise it looks tiny/flat)
  const width = isLandscape ? "clamp(210px, 28vw, 360px)" : "clamp(140px, 18vw, 210px)";

  return (
    <div
      className="projectScreen"
      style={{
        width,
        aspectRatio: String(ratio),
        position: "relative",
        overflow: "hidden",
        borderRadius: "16px",
        border: "1px solid rgba(226,232,240,1)",
        background: "rgba(248,250,252,1)",
        boxShadow: "0 10px 20px rgba(15,23,42,0.08)",
        flex: "0 0 auto",
      }}
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(max-width: 640px) 70vw, (max-width: 1024px) 38vw, 360px"
        style={{ objectFit: "cover" }}
        className="projectScreenImage"
      />
    </div>
  );
}

export default function Home() {
  return (
    <main className="page">
      <header className="header">
        <div className="brand">
          <div className="logoWrap" aria-hidden="true">
            <Image
              src="/t7Logo.png"
              alt="Triple7 Studios logo"
              fill
              priority
              sizes="56px"
              style={{ objectFit: "contain" }}
            />
          </div>

          <div className="brandText">
            <div className="brandName">Triple7 Studios</div>
            <div className="brandTag">Apps & Games</div>
          </div>
        </div>
      </header>

      <section className="hero">
        <div className="heroTop">
          <span className="pill">Independent app & game studio</span>
        </div>

        <h1 className="title">Apps, games & consulting – crafted with care</h1>
        <p className="subtitle">
          Triple7 Studios builds focused, high-quality mobile apps and games, and also
          offers senior consulting within mobile development, product design and
          technical leadership.
        </p>
      </section>

      {/* Projects */}
      <section className="projects">
        <h2 className="sectionTitle">Selected projects</h2>
        <p className="sectionSubtitle">
          A few examples of apps and digital products built under the Triple7 Studios brand.
        </p>

        <div className="mt-6 space-y-4">
          {projects.map((project) => (
            <article className="card" key={project.href}>
              {project.images && project.images.length > 0 && (
                <div
                  className="projectScreens"
                  style={{
                    display: "flex",
                    gap: "12px",
                    alignItems: "center",
                    flexWrap: "wrap",
                  }}
                >
                  {project.images.map((src, idx) => (
                    <ProjectThumb
                      key={src}
                      src={src}
                      ratio={project.thumbRatio ?? 1}
                      alt={`${project.title} – screenshot ${idx + 1}`}
                    />
                  ))}
                </div>
              )}

              <div className="cardTitle">{project.title}</div>

              <div className="cardBody">
                <p className="cardText">
                  <span className="cardMeta">{project.role}</span>
                  <br />
                  {project.description}
                </p>

                <p className="cardMetaSmall">{project.meta}</p>

                <p
                  className="cardLinkWrap"
                  style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}
                >
                  <Link href={project.href} className="link">
                    View project
                  </Link>

                  {project.storeHref && (
                    <a
                      className="link"
                      href={project.storeHref}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Install on Google Play
                    </a>
                  )}

                  {project.appStoreHref && (
                    <a
                      className="link"
                      href={project.appStoreHref}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Download on the App Store
                    </a>
                  )}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Contact / Privacy / Status */}
      <section className="grid">
        <article className="card">
          <div className="cardTitle">Contact</div>
          <div className="cardBody">
            <a className="link" href="mailto:contact@triple7.se">
              contact@triple7.se
            </a>
          </div>
        </article>

        <article className="card">
          <div className="cardTitle">Privacy</div>
          <div className="cardBody">
            <a className="link" href="/privacy">
              Read our policy
            </a>
          </div>
        </article>

        <article className="card">
          <div className="cardTitle">Latest status</div>
          <div className="cardBody">FridgeBuddy 1.3, shared with your household, live on Google Play</div>
        </article>
      </section>

      {/* The company behind the site, as the e-commerce act (lag 2002:562) asks for. */}
      <footer className="footer">
        <span>© {new Date().getFullYear()} Triple7 AB (Triple7 Studios)</span>
        <span className="dot">·</span>
        <span>Linerovägen 4B, 224 75 Lund, Sweden</span>
        <span className="dot">·</span>
        <span>Org. no. 559159-7165</span>
        <span className="dot">·</span>
        <a className="footerLink" href="mailto:contact@triple7.se">
          contact@triple7.se
        </a>
      </footer>
    </main>
  );
}