import Link from "next/link";
import Logo from "@/components/ui/Logo";
import GridBackground from "@/components/visualizations/GridBackground";

const columns = [
  {
    title: "Solutions",
    links: [
      { label: "Telecommunications", href: "/solutions/telecommunications" },
      { label: "Artificial Intelligence", href: "/solutions/artificial-intelligence" },
      { label: "IT Solutions", href: "/solutions/it-solutions" },
      { label: "Cybersecurity", href: "/solutions/cybersecurity" },
      { label: "Consulting", href: "/solutions/consulting" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Industries", href: "/industries" },
      { label: "Insights", href: "/insights" },
      { label: "Careers", href: "/careers" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Connect",
    links: [
      { label: "LinkedIn", href: "#" },
      { label: "contact@izentova.com", href: "mailto:contact@izentova.com" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-border-subtle bg-bg-surface-1">
      <GridBackground fade={false} className="opacity-40" />
      <div className="container-izentova relative py-20">
        <div className="grid grid-cols-1 gap-14 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Link href="/" className="focus-ring flex items-center" aria-label="Izentova Solutions — Home">
              <Logo variant="horizontal" className="h-9" />
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-text-secondary">
              Engineering the Intelligent Future.
            </p>
            <div className="mt-6 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.15em] text-text-faint">
              <span className="h-1.5 w-1.5 rounded-full bg-aqua" />
              Systems / Operational
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.2em] text-text-muted">
                {col.title}
              </p>
              <ul className="space-y-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="focus-ring text-sm text-text-secondary transition-colors hover:text-cyan"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 flex flex-col-reverse items-start justify-between gap-6 border-t border-border-subtle pt-8 md:flex-row md:items-center">
          <p className="text-xs text-text-faint">
            © {new Date().getFullYear()} Izentova Solutions. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <Link href="/privacy" className="focus-ring text-xs text-text-muted hover:text-text-primary">
              Privacy
            </Link>
            <Link href="/terms" className="focus-ring text-xs text-text-muted hover:text-text-primary">
              Terms
            </Link>
            <span className="font-mono text-xs tracking-[0.1em] text-text-faint">IZENTOVA.COM</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
