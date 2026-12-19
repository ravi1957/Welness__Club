import Link from "next/link";
import { NAV, SITE } from "@/lib/constants";
import type { ContactInfo } from "@/lib/types";
import { telHref } from "@/lib/utils";
import NewsletterForm from "./NewsletterForm";

export default function Footer({ contact }: { contact: ContactInfo }) {
  return (
    <footer className="border-t border-white/10 bg-ink-soft">
      <div className="container-x grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="inline-block rounded-lg bg-white px-2 py-1">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={SITE.logo} alt={SITE.name} className="h-10 w-auto" />
          </div>
          <p className="mt-5 max-w-xs text-sm text-zinc-400">
            Empowering every individual to achieve holistic wellness: mind, body and soul. Gyms
            across India and Nepal.
          </p>
          <div className="mt-5 flex gap-3">
            {contact.instagram && (
              <a href={contact.instagram} target="_blank" rel="noopener noreferrer" className="btn btn-ghost btn-sm">
                Instagram
              </a>
            )}
            {contact.facebook && (
              <a href={contact.facebook} target="_blank" rel="noopener noreferrer" className="btn btn-ghost btn-sm">
                Facebook
              </a>
            )}
          </div>
        </div>

        <div>
          <h4 className="font-display text-xl font-bold uppercase">Quick Links</h4>
          <ul className="mt-4 space-y-2 text-sm text-zinc-400">
            {NAV.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="transition hover:text-brand">
                  {n.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/contact" className="transition hover:text-brand">
                Contact
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-display text-xl font-bold uppercase">Contact</h4>
          <ul className="mt-4 space-y-3 text-sm text-zinc-400">
            {contact.address && <li>{contact.address}</li>}
            {contact.phone && (
              <li>
                <a href={telHref(contact.phone)} className="hover:text-brand">
                  {contact.phone}
                </a>
              </li>
            )}
            {contact.email && (
              <li>
                <a href={`mailto:${contact.email}`} className="break-all hover:text-brand">
                  {contact.email}
                </a>
              </li>
            )}
          </ul>
        </div>

        <div>
          <h4 className="font-display text-xl font-bold uppercase">Newsletter</h4>
          <p className="mb-4 mt-4 text-sm text-zinc-400">Updates on new gyms and franchise openings.</p>
          <NewsletterForm />
        </div>
      </div>
      <div className="border-t border-white/10 py-6">
        <div className="container-x flex flex-col justify-between gap-2 text-xs text-zinc-500 sm:flex-row">
          <span>© {new Date().getFullYear()} {SITE.name}. All rights reserved.</span>
          <Link href="/admin/login" className="hover:text-zinc-300">
            Admin
          </Link>
        </div>
      </div>
    </footer>
  );
}
