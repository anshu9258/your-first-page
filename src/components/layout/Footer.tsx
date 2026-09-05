import Image from "next/image";
import Link from "next/link";
import { navLinks, site } from "@/data/site";
export function Footer() {
  return (
    <footer className="bg-ink py-16 pb-8 text-[#B7BECC]">
      <div className="mx-auto max-w-content px-8">
        <div className="mb-12 grid grid-cols-2 gap-8 md:grid-cols-4">
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="flex items-center gap-3">
  <Image
    src="/images/logo.png"
    alt="Your First Page"
    width={90}
    height={90}
    className="h-16 w-16 object-contain"
  />

  <span className="font-display text-lg font-extrabold text-white">
    Your First Page
  </span>
</Link>
            <p className="mt-3.5 max-w-[32ch] text-sm text-[#8A93A4]">
              Website development, SEO, and digital marketing for businesses in Gorakhpur, Uttar Pradesh.
            </p>
          </div>

          <div>
            <h5 className="mb-3.5 text-[13.5px] font-semibold text-white">Navigate</h5>
            <ul className="flex flex-col gap-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm transition-colors hover:text-amber">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h5 className="mb-3.5 text-[13.5px] font-semibold text-white">Contact</h5>
            <ul className="flex flex-col gap-2.5">
              <li>
                <a href={`tel:${site.phoneHref}`} className="text-sm transition-colors hover:text-amber">
                  {site.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${site.email}`} className="text-sm transition-colors hover:text-amber">
                  {site.email}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h5 className="mb-3.5 text-[13.5px] font-semibold text-white">Follow</h5>
            <ul className="flex flex-col gap-2.5">
              <li>
                <a href={site.social.facebook} target="_blank" rel="noopener noreferrer" className="text-sm transition-colors hover:text-amber">
                  Facebook
                </a>
              </li>
              <li>
                <a href={site.social.instagram} target="_blank" rel="noopener noreferrer" className="text-sm transition-colors hover:text-amber">
                  Instagram
                </a>
              </li>
              <li>
                <a href={site.social.youtube} target="_blank" rel="noopener noreferrer" className="text-sm transition-colors hover:text-amber">
                  YouTube
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-6 text-[13px] text-[#788093]">
          <span>© {new Date().getFullYear()} Your First Page. All rights reserved.</span>
          <span>Gorakhpur, Uttar Pradesh, India</span>
        </div>
      </div>
    </footer>
  );
}
