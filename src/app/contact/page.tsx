import type { Metadata } from "next";
import EnquiryForm from "@/components/EnquiryForm";
import PageHero from "@/components/PageHero";
import { SITE } from "@/lib/constants";
import { getSettings } from "@/lib/data";
import { mapEmbedUrl, telHref, whatsappHref } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with The Wellness Club Gym Xpress.",
};

export default async function ContactPage({ searchParams }: { searchParams: { subject?: string } }) {
  const { contact } = await getSettings();
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let's talk"
        subtitle="Questions about gyms, memberships or franchises? We'd love to hear from you."
        image={SITE.defaultGymImage}
      />
      <section className="section">
        <div className="container-x grid gap-12 lg:grid-cols-5">
          <div className="space-y-6 lg:col-span-2">
            <div className="card p-6">
              <h2 className="font-display text-2xl font-bold uppercase">Head office</h2>
              <p className="mt-3 text-sm text-zinc-400">{contact.address}</p>
            </div>
            <div className="card space-y-3 p-6 text-sm">
              <h2 className="font-display text-2xl font-bold uppercase">Reach us</h2>
              {contact.phone && (
                <p>
                  <span className="text-zinc-500">Phone: </span>
                  <a className="hover:text-brand" href={telHref(contact.phone)}>{contact.phone}</a>
                </p>
              )}
              {contact.email && (
                <p>
                  <span className="text-zinc-500">Email: </span>
                  <a className="break-all hover:text-brand" href={`mailto:${contact.email}`}>{contact.email}</a>
                </p>
              )}
              {contact.whatsapp && (
                <a href={whatsappHref(contact.whatsapp, "Hi, I have an enquiry.")} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-sm mt-2">
                  WhatsApp us
                </a>
              )}
            </div>
            <div className="overflow-hidden rounded-2xl border border-white/10">
              <iframe title="Head office map" src={mapEmbedUrl(contact.address)} className="h-64 w-full" loading="lazy" />
            </div>
          </div>
          <div className="lg:col-span-3">
            <EnquiryForm kind="contact" defaultSubject={searchParams.subject ?? ""} submitLabel="Send Message" />
          </div>
        </div>
      </section>
    </>
  );
}
