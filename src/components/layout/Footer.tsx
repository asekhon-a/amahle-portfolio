import Link from "next/link";
import { Mail, ExternalLink, MapPin } from "lucide-react";

const footerLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Projects", href: "/projects" },
  { name: "Skills", href: "/skills" },
  { name: "Certifications", href: "/certifications" },
  { name: "Contact", href: "/contact" },
];

export default function Footer() {
  return (
    <footer className="bg-[#202A25] text-white">
      <div className="mx-auto max-w-7xl px-6 pt-16 pb-8 lg:px-8">

        <div className="grid gap-12 md:grid-cols-3">

          {/* BRAND AND INTRODUCTION */}

          <div>
            <Link
              href="/"
              className="text-2xl font-semibold tracking-tight"
            >
              Amahle <span className="text-[#A9D5B5]">Nzama.</span>
            </Link>

            <p className="mt-5 text-sm font-medium text-gray-200">
              Management Services Graduate
            </p>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-gray-300">
              University of Johannesburg graduate with an
              academic foundation in operations management,
              business analysis and organisational improvement.
            </p>

            <div className="mt-6 flex items-center gap-2 text-sm text-gray-300">
              <MapPin size={17} className="text-[#A9D5B5]" />
              Johannesburg, Gauteng, South Africa
            </div>
          </div>

          {/* QUICK LINKS */}

          <div>
            <h2 className="mb-6 text-base font-semibold text-white">
              Quick Links
            </h2>

            <nav aria-label="Footer navigation">
              <ul className="space-y-3">
                {footerLinks.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-sm text-gray-300 transition-colors hover:text-[#A9D5B5]"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* CONTACT INFORMATION */}

          <div>
            <h2 className="mb-6 text-base font-semibold text-white">
              Get in Touch
            </h2>

            <p className="mb-6 text-sm leading-relaxed text-gray-300">
              Open to graduate programmes, internships and
              entry-level opportunities in business operations,
              management and analysis.
            </p>

            <div className="space-y-4">

              <a
                href="mailto:amahlenzama074@gmail.com"
                className="flex items-start gap-3 text-sm text-gray-300 transition-colors hover:text-[#A9D5B5]"
              >
                <Mail size={18} className="mt-0.5 shrink-0" />
                <span className="break-all">
                  amahlenzama074@gmail.com
                </span>
              </a>

              <a
                href="https://www.linkedin.com/in/amahle-nzama-175978331"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-sm text-gray-300 transition-colors hover:text-[#A9D5B5]"
              >
                <ExternalLink size={18} />
                LinkedIn Profile
              </a>

            </div>
          </div>

        </div>

        {/* COPYRIGHT */}

        <div className="mt-16 flex flex-col gap-4 border-t border-white/20 pt-8 text-sm text-gray-300 sm:flex-row sm:items-center sm:justify-between">

          <p>
            © 2026 Amahle Asiphile Nzama.
            All rights reserved.
          </p>

          <p>
            Designed with purpose and professionalism.
          </p>

        </div>

      </div>
    </footer>
  );
}