import Link from "next/link";
import { Zap, Linkedin, Twitter, Instagram } from "lucide-react";
import { FOOTER_LINKS } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="border-t border-line bg-panel">
      <div className="container-content py-16 md:py-20">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-6">
          <div className="col-span-2 md:col-span-2">
            <Link href="/" className="flex items-center gap-2" aria-label="FiEV Mobility home">
              <span className="flex h-8 w-8 items-center justify-center rounded-md bg-volt">
                <Zap className="h-4.5 w-4.5 text-ink" strokeWidth={2.5} aria-hidden="true" />
              </span>
              <span className="font-display text-lg font-semibold">FiEV</span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-text-muted">
              India&apos;s electric mobility platform — built on real-time fleet telemetry and a
              90-second battery-swap network.
            </p>
            <div className="mt-6 flex gap-3">
              {[
                { icon: Linkedin, href: "https://www.linkedin.com/company/fievmobility", label: "LinkedIn" },
                { icon: Twitter, href: "https://twitter.com/fievmobility", label: "Twitter" },
                { icon: Instagram, href: "https://www.instagram.com/fievmobility", label: "Instagram" },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-md border border-line text-text-muted transition-colors hover:border-white/20 hover:text-text"
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          {Object.entries(FOOTER_LINKS).map(([heading, links]) => (
            <div key={heading}>
              <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-text-faint">
                {heading}
              </h3>
              <ul className="mt-4 space-y-3">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-text-muted transition-colors hover:text-text"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-line pt-8 text-sm text-text-faint md:flex-row md:items-center">
          <p>© {new Date().getFullYear()} FiEV Mobility Technologies Pvt. Ltd. All rights reserved.</p>
          <p>Registered office: Bengaluru, Karnataka, India</p>
        </div>
      </div>
    </footer>
  );
}
