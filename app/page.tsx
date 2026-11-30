import Link from "next/link";

type Spot = { x: number; y: number; size: number };

// One card, two layouts: SVG text can't reflow, so phones get a portrait viewBox
// with bigger relative type instead of the landscape card scaled down to ~8px.
const LAYOUTS = {
  wide: {
    viewBox: "0 0 720 411",
    phone: { x: 120, y: 18, size: 26 },
    email: { x: 120, y: 46, size: 15 },
    school: { x: 600, y: 18, size: 26 },
    major: { x: 600, y: 46, size: 15 },
    name: { x: 360, y: 166, size: 48 },
    role: { x: 360, y: 215, size: 24 },
    place: { x: 360, y: 375, size: 18 },
    links: null,
  },
  narrow: {
    viewBox: "0 0 360 520",
    name: { x: 180, y: 40, size: 30 },
    role: { x: 180, y: 80, size: 18 },
    phone: { x: 180, y: 180, size: 22 },
    email: { x: 180, y: 210, size: 15 },
    school: { x: 180, y: 280, size: 22 },
    major: { x: 180, y: 310, size: 15 },
    place: { x: 180, y: 420, size: 17 },
    links: { x: 180, y: 455, size: 19 },
  },
} satisfies Record<string, Record<string, Spot | string | null>>;

function at(spot: Spot, weight: number) {
  return {
    x: spot.x,
    y: spot.y,
    fontSize: spot.size,
    fontWeight: weight,
    textAnchor: "middle" as const,
  };
}

function CardLinks() {
  return (
    <>
      <Link href="/projects">
        <tspan fontWeight="700">Projects</tspan>
      </Link>
      <tspan> | </tspan>
      <a href="https://github.com/BuburEncer" target="_blank" rel="noopener">
        <tspan fontWeight="700">GitHub</tspan>
      </a>
      <tspan> | </tspan>
      <a href="/resume.pdf">
        <tspan fontWeight="700">Resume</tspan>
      </a>
    </>
  );
}

function Card({ layout }: { layout: keyof typeof LAYOUTS }) {
  const l = LAYOUTS[layout];
  return (
    <svg
      className={`business-card business-card-${layout}`}
      viewBox={l.viewBox}
      role="img"
      aria-label="Ibnu Qayyim business card"
    >
      <a href="tel:+6287798125255" aria-label="Call Ibnu Qayyim">
        <text {...at(l.phone, 600)}>(+62) 877 9812 5255</text>
      </a>
      <a href="mailto:ibn.ibnuqayyim@gmail.com" aria-label="Email Ibnu Qayyim">
        <text {...at(l.email, 500)}>ibn.ibnuqayyim@gmail.com</text>
      </a>

      <text {...at(l.school, 600)}>Sriwijaya University</text>
      <text {...at(l.major, 500)}>Computer Science | GPA: 3.93/4.00</text>

      <a href="https://www.linkedin.com/in/ibnu-qayyim/" target="_blank" rel="noopener" aria-label="Ibnu Qayyim on LinkedIn">
        <text {...at(l.name, 700)} className="small-caps">
          Ibnu Qayyim Al Jauziyah
        </text>
      </a>
      <text {...at(l.role, 400)}>Software &amp; AI/ML Engineer</text>

      {l.links ? (
        <>
          <text {...at(l.place, 400)}>Palembang, Indonesia</text>
          <text {...at(l.links, 400)}>
            <CardLinks />
          </text>
        </>
      ) : (
        <text {...at(l.place, 400)} lengthAdjust="spacingAndGlyphs">
          <tspan>Palembang, Indonesia | </tspan>
          <CardLinks />
        </text>
      )}
    </svg>
  );
}

export default function Home() {
  return (
    <main className="card-page">
      <Card layout="wide" />
      <Card layout="narrow" />
    </main>
  );
}
