import Link from "next/link";

export default function Home() {
  return (
    <main className="card-page">
      <svg
        className="business-card"
        viewBox="0 0 720 411"
        role="img"
        aria-label="Ibnu Qayyim business card"
      >
        <a href="tel:+6287798125255" aria-label="Call Ibnu Qayyim">
          <text x="120" y="18" fontSize="26" fontWeight="600" textAnchor="middle">
            (+62) 877 9812 5255
          </text>
        </a>
        <a href="mailto:ibn.ibnuqayyim@gmail.com" aria-label="Email Ibnu Qayyim">
          <text x="120" y="46" fontSize="15" fontWeight="500" textAnchor="middle">
            ibn.ibnuqayyim@gmail.com
          </text>
        </a>

        <text x="600" y="18" fontSize="26" fontWeight="600" textAnchor="middle">
          Sriwijaya University
        </text>
          <text x="600" y="46" fontSize="15" fontWeight="500" textAnchor="middle">
          Computer Science | GPA: 3.93/4.00
        </text>

        <a href="https://www.linkedin.com/in/ibnu-qayyim/" target="_blank" rel="noopener" aria-label="Ibnu Qayyim on LinkedIn">
          <text x="360" y="166" fontSize="48" fontWeight="700" textAnchor="middle" className="small-caps">
            Ibnu Qayyim Al Jauziyah
          </text>
        </a>
        <text x="360" y="215" fontSize="24" fontWeight="400" textAnchor="middle">
          Software &amp; AI/ML Engineer
        </text>

        <text x="360" y="375" fontSize="18" fontWeight="400" textAnchor="middle" lengthAdjust="spacingAndGlyphs">
          <tspan>Palembang, Indonesia | </tspan>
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
        </text>
      </svg>

      {/* SVG text can't reflow, so phones get the same card as HTML instead of a ~8px scaled SVG. Edit both cards. */}
      <div className="card-narrow">
        <h1 className="small-caps">
          <a href="https://www.linkedin.com/in/ibnu-qayyim/" target="_blank" rel="noopener">
            Ibnu Qayyim Al Jauziyah
          </a>
        </h1>
        <p>Software &amp; AI/ML Engineer</p>
        <p className="card-strong">
          <a href="tel:+6287798125255">(+62) 877 9812 5255</a>
        </p>
        <p>
          <a href="mailto:ibn.ibnuqayyim@gmail.com">ibn.ibnuqayyim@gmail.com</a>
        </p>
        <p className="card-strong">Sriwijaya University</p>
        <p>Computer Science | GPA: 3.93/4.00</p>
        <p>Palembang, Indonesia</p>
        <nav className="card-links" aria-label="Links">
          <Link href="/projects">Projects</Link>
          <a href="https://github.com/BuburEncer" target="_blank" rel="noopener">GitHub</a>
          <a href="/resume.pdf">Resume</a>
        </nav>
      </div>
    </main>
  );
}
