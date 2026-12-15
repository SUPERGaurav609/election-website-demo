import React, { useState } from "react";
import { useSiteData } from "@/context/SiteDataContext";
import { submitConnectInquiry } from "@/lib/cms";
import Layout from "@/components/Layout";
import InnerBanner from "@/components/InnerBanner";
import { Reveal } from "@/components/Motion";
import {
  CheckCircleIcon,
  ExternalLinkIcon,
  FacebookIcon,
  InstagramIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
  WhatsAppIcon,
  XTwitterIcon,
  YouTubeIcon,
} from "@/components/Icons";

export default function ConnectPage() {
  const { siteData } = useSiteData();
  const { branding, contact, socialLinks, pages, layout } = siteData;
  const cPage = pages.connect;

  const [name, setName] = useState("");
  const [subject, setSubject] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) {
      setStatusMessage({
        type: "error",
        text: "कृपया नाम (Name) और ईमेल (Email) अवश्य भरें।",
      });
      return;
    }

    setSubmitting(true);
    setStatusMessage(null);

    const res = await submitConnectInquiry(
      { name, subject, email, mobile, message },
      branding.constituency,
      cPage.successMessage,
    );

    setSubmitting(false);

    if (res.ok) {
      setStatusMessage({ type: "success", text: res.message });
      setName("");
      setSubject("");
      setEmail("");
      setMobile("");
      setMessage("");
    } else {
      setStatusMessage({ type: "error", text: res.message });
    }
  };

  return (
    <Layout title={cPage.bannerTitle}>
      <InnerBanner
        kicker={cPage.bannerKicker}
        title={cPage.bannerTitle}
        subtitle={cPage.bannerSubtitle}
        breadcrumbs={[{ label: layout.navLabels.home, href: "/" }, { label: layout.navLabels.connect }]}
      />

      <section className="py-12 sm:py-16 bg-[#F8FAFC]">
        <div className="site-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <Reveal direction="left" className="lg:col-span-7">
              <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-slate-200/90">
                <span className="inline-block px-3 py-1 rounded-full bg-[var(--brand-accent-soft)] border border-[var(--brand-accent-border)] text-[var(--brand-accent)] text-xs font-bold uppercase tracking-wider mb-3">
                  {cPage.formBadge}
                </span>
                <h2 className="text-2xl font-extrabold text-[var(--brand-primary)] mb-6">
                  {cPage.formHeading}
                </h2>

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                        Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="आपका पूरा नाम"
                        className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[var(--brand-accent)] focus:ring-2 focus:ring-[var(--brand-accent-border)]"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                        Subject
                      </label>
                      <input
                        type="text"
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        placeholder="संदेश का विषय"
                        className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[var(--brand-accent)] focus:ring-2 focus:ring-[var(--brand-accent-border)]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                        Email <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="example@email.com"
                        className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[var(--brand-accent)] focus:ring-2 focus:ring-[var(--brand-accent-border)]"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                        Mobile
                      </label>
                      <input
                        type="tel"
                        value={mobile}
                        onChange={(e) => setMobile(e.target.value)}
                        placeholder="+91 98765 43210"
                        className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[var(--brand-accent)] focus:ring-2 focus:ring-[var(--brand-accent-border)]"
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label className="block text-sm font-semibold text-slate-700">
                        Message
                      </label>
                      <span className="text-xs text-slate-400">
                        {message.length}/2000
                      </span>
                    </div>
                    <textarea
                      rows={5}
                      maxLength={2000}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="अपना संदेश, सुझाव या जनसमस्या यहाँ लिखें..."
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[var(--brand-accent)] focus:ring-2 focus:ring-[var(--brand-accent-border)] resize-y"
                    />
                  </div>

                  {statusMessage && (
                    <div
                      role="status"
                      className={`rounded-xl px-4 py-3 text-sm flex items-start gap-2.5 ${
                        statusMessage.type === "success"
                          ? "bg-[var(--brand-primary-soft)] text-[var(--brand-primary)] border border-[var(--brand-primary-border)]"
                          : "bg-red-50 text-red-700 border border-red-200"
                      }`}
                    >
                      <CheckCircleIcon className="h-5 w-5 shrink-0 mt-0.5" />
                      <span>{statusMessage.text}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="px-8 py-3 rounded-full bg-[var(--brand-accent)] text-white text-sm font-bold shadow-sm hover:bg-[var(--brand-accent-dark)] disabled:opacity-60 transition-colors cursor-pointer"
                  >
                    {submitting ? "Submitting..." : cPage.submitLabel}
                  </button>
                </form>
              </div>
            </Reveal>

            <Reveal direction="right" className="lg:col-span-5">
              <aside className="relative bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-slate-200/90">
                {socialLinks.whatsapp && (
                  <a
                    href={socialLinks.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Chat on WhatsApp"
                    className="absolute -top-4 right-5 h-12 w-12 rounded-full bg-[var(--brand-accent)] text-white shadow-lg flex items-center justify-center hover:scale-110 hover:bg-[var(--brand-primary)] transition-all"
                  >
                    <WhatsAppIcon className="h-6 w-6" />
                  </a>
                )}

                <span className="inline-block px-3 py-1 rounded-full bg-[var(--brand-primary-soft)] text-[var(--brand-primary)] text-xs font-bold uppercase tracking-wider mb-3">
                  {cPage.officeBadge}
                </span>
                <h2 className="text-2xl font-extrabold text-[var(--brand-primary)] mb-6">
                  {cPage.officeHeading}
                </h2>

                <div className="space-y-5 text-sm text-slate-600">
                  {contact.officeAddress && (
                    <div className="flex items-start gap-3">
                      <MapPinIcon className="h-5 w-5 text-[var(--brand-accent)] shrink-0 mt-0.5" />
                      <div>
                        <p className="font-bold text-[var(--brand-primary)] mb-1">
                          Office Address
                        </p>
                        <p className="leading-relaxed">{contact.officeAddress}</p>
                        {contact.mapUrl && (
                          <a
                            href={contact.mapUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 mt-1.5 text-xs font-bold text-[var(--brand-accent)] hover:underline"
                          >
                            <span>View on Map</span>
                            <ExternalLinkIcon className="h-3.5 w-3.5" />
                          </a>
                        )}
                      </div>
                    </div>
                  )}

                  {contact.phone && (
                    <div className="flex items-center gap-3">
                      <PhoneIcon className="h-5 w-5 text-[var(--brand-accent)] shrink-0" />
                      <div>
                        <p className="font-bold text-[var(--brand-primary)]">Phone</p>
                        <a
                          href={`tel:${contact.phone.replace(/\s+/g, "")}`}
                          className="hover:text-[var(--brand-accent)]"
                        >
                          {contact.phone}
                        </a>
                      </div>
                    </div>
                  )}

                  {(contact.whatsapp || socialLinks.whatsapp) && (
                    <div className="flex items-center gap-3">
                      <WhatsAppIcon className="h-5 w-5 text-[var(--brand-accent)] shrink-0" />
                      <div>
                        <p className="font-bold text-[var(--brand-primary)]">WhatsApp</p>
                        <a
                          href={socialLinks.whatsapp || `https://wa.me/${(contact.whatsapp || "").replace(/\D/g, "")}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:text-[var(--brand-accent)]"
                        >
                          {contact.whatsapp || contact.phone}
                        </a>
                      </div>
                    </div>
                  )}

                  {contact.email && (
                    <div className="flex items-center gap-3">
                      <MailIcon className="h-5 w-5 text-[var(--brand-accent)] shrink-0" />
                      <div>
                        <p className="font-bold text-[var(--brand-primary)]">Email</p>
                        <a
                          href={`mailto:${contact.email}`}
                          className="hover:text-[var(--brand-accent)]"
                        >
                          {contact.email}
                        </a>
                      </div>
                    </div>
                  )}
                </div>

                {(socialLinks.facebook || socialLinks.twitter || socialLinks.youtube || socialLinks.instagram) && (
                  <div className="mt-7 pt-5 border-t border-slate-100">
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                      {cPage.socialHeading}
                    </p>
                    <div className="flex items-center gap-2.5">
                      {socialLinks.facebook && (
                        <a
                          href={socialLinks.facebook}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label="Facebook"
                          className="h-10 w-10 rounded-full bg-[var(--brand-primary-soft)] text-[var(--brand-primary)] flex items-center justify-center hover:bg-[var(--brand-accent)] hover:text-white transition-colors"
                        >
                          <FacebookIcon className="h-4 w-4" />
                        </a>
                      )}
                      {socialLinks.twitter && (
                        <a
                          href={socialLinks.twitter}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label="X"
                          className="h-10 w-10 rounded-full bg-[var(--brand-primary-soft)] text-[var(--brand-primary)] flex items-center justify-center hover:bg-[var(--brand-accent)] hover:text-white transition-colors"
                        >
                          <XTwitterIcon className="h-4 w-4" />
                        </a>
                      )}
                      {socialLinks.youtube && (
                        <a
                          href={socialLinks.youtube}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label="YouTube"
                          className="h-10 w-10 rounded-full bg-[var(--brand-primary-soft)] text-[var(--brand-primary)] flex items-center justify-center hover:bg-[var(--brand-accent)] hover:text-white transition-colors"
                        >
                          <YouTubeIcon className="h-4 w-4" />
                        </a>
                      )}
                      {socialLinks.instagram && (
                        <a
                          href={socialLinks.instagram}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label="Instagram"
                          className="h-10 w-10 rounded-full bg-[var(--brand-primary-soft)] text-[var(--brand-primary)] flex items-center justify-center hover:bg-[var(--brand-accent)] hover:text-white transition-colors"
                        >
                          <InstagramIcon className="h-4 w-4" />
                        </a>
                      )}
                    </div>
                  </div>
                )}
              </aside>
            </Reveal>
          </div>
        </div>
      </section>
    </Layout>
  );
}
