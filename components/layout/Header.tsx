"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import Logo from "@/components/ui/Logo";
import Button from "@/components/ui/Button";
import { primaryNav, solutionsMenu } from "@/data/nav";
import { cn } from "@/lib/utils";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pathname = usePathname();
  const [lastPathname, setLastPathname] = useState(pathname);

  if (pathname !== lastPathname) {
    setLastPathname(pathname);
    setMobileOpen(false);
    setMegaOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const openMega = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setMegaOpen(true);
  };
  const scheduleClose = () => {
    closeTimer.current = setTimeout(() => setMegaOpen(false), 150);
  };

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-[var(--ease-out)]",
        scrolled || megaOpen
          ? "border-b border-border-subtle bg-bg-base/80 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      )}
    >
      <div className="container-izentova flex h-18 items-center justify-between py-4">
        <Link href="/" className="focus-ring flex items-center" aria-label="Izentova Solutions — Home">
          <Logo variant="horizontal" priority className="h-8 sm:h-9" />
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          <div
            className="relative"
            onMouseEnter={openMega}
            onMouseLeave={scheduleClose}
          >
            <button
              className="focus-ring rounded-full px-4 py-2 text-sm text-text-secondary transition-colors hover:text-text-primary"
              aria-expanded={megaOpen}
              onClick={() => setMegaOpen((v) => !v)}
            >
              Solutions
            </button>
            <AnimatePresence>
              {megaOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  className="fixed left-0 right-0 top-18 border-b border-border-subtle bg-bg-surface-1/98 backdrop-blur-xl"
                  onMouseEnter={openMega}
                  onMouseLeave={scheduleClose}
                >
                  <div className="container-izentova grid grid-cols-5 gap-8 py-10">
                    {solutionsMenu.map((cat) => (
                      <div key={cat.label}>
                        <Link
                          href={cat.href}
                          className="focus-ring group mb-3 block text-sm font-semibold text-text-primary"
                        >
                          <span className="link-underline">{cat.label}</span>
                        </Link>
                        <p className="mb-4 text-xs leading-relaxed text-text-muted">
                          {cat.description}
                        </p>
                        <ul className="space-y-2">
                          {cat.links.map((link) => (
                            <li key={link.label}>
                              <Link
                                href={link.href}
                                className="focus-ring text-[13px] text-text-secondary transition-colors hover:text-cyan"
                              >
                                {link.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {primaryNav.slice(1).map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="focus-ring rounded-full px-4 py-2 text-sm text-text-secondary transition-colors hover:text-text-primary"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:block">
          <Button href="/contact" size="md">
            Start a Conversation ↗
          </Button>
        </div>

        <button
          className="focus-ring -mr-2 p-2 text-text-primary lg:hidden"
          aria-label="Toggle menu"
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((v) => !v)}
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-y-auto border-t border-border-subtle bg-bg-base lg:hidden max-h-[calc(100dvh-4.5rem)]"
          >
            <div className="container-izentova flex flex-col gap-6 py-8">
              <div>
                <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-text-muted">
                  Solutions
                </p>
                <ul className="space-y-4">
                  {solutionsMenu.map((cat) => (
                    <li key={cat.label}>
                      <Link
                        href={cat.href}
                        className="focus-ring block py-1 text-base text-text-primary"
                      >
                        {cat.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="h-px bg-border-subtle" />
              <ul className="space-y-4">
                {primaryNav.slice(1).map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="focus-ring block py-1 text-base text-text-primary"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <Button href="/contact" size="lg" className="w-full">
                Start a Conversation ↗
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
