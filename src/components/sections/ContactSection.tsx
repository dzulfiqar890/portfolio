'use client';

import React, { useState } from 'react';
import dynamic from 'next/dynamic';
import { useApp } from '@/context/AppContext';
import { PROFILE_DATA } from '@/data/profile';
import { CONTACT_DATA } from '@/data/contact';
import { UI_STRINGS } from '@/data/i18n';
import {
  submitContact,
  validateContactForm,
  type ContactValidationErrors,
} from '@/services/contactService';
import { PixelButton } from '@/components/ui/PixelButton';
import { PixelInput } from '@/components/ui/PixelInput';
import { PixelTextarea } from '@/components/ui/PixelTextarea';
import { PixelIcon } from '@/components/ui/PixelIcon';

const MailboxVoxel3D = dynamic(
  () => import('@/components/three/MailboxVoxel3D').then((m) => m.MailboxVoxel3D),
  { ssr: false }
);

export function ContactSection() {
  const { language, l } = useApp();
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [errors, setErrors] = useState<ContactValidationErrors>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_DATA.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateContactForm(
      { name, email, message, honeypot },
      language
    );
    setErrors(validation);
    if (Object.keys(validation).length > 0) {
      setStatus('error');
      return;
    }

    setStatus('sending');
    try {
      const res = await submitContact({ name, email, message, honeypot });
      if (res.ok) {
        setStatus('success');
        setName('');
        setEmail('');
        setMessage('');
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  return (
    <section
      id="contact"
      className="cv-auto bg-[var(--surface-dark)] text-[var(--ink-on-dark)] px-6 sm:px-12 lg:px-16 py-20 sm:py-28"
    >
      <div className="max-w-[1200px] mx-auto">
        <div className="mb-10">
          <h2 className="font-display text-[36px] sm:text-[56px] leading-none text-[var(--pink)] mb-4">
            {l(CONTACT_DATA.heading)}
          </h2>

          <div className="inline-flex items-center gap-3 px-4 py-2 border-2 border-[#F3F1F4] bg-[#0D0B1A]">
            <span
              aria-hidden="true"
              className={`inline-block w-3 h-3 ${
                PROFILE_DATA.availability === 'open'
                  ? 'bg-[var(--grass)] animate-pixel-blink'
                  : 'bg-[var(--yellow)]'
              }`}
            />
            <span className="font-body text-[14px] text-[#F3F1F4]">
              {l(PROFILE_DATA.availabilityText)}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left: Mailbox 3D + Contact Links */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="border-4 border-[#F3F1F4] bg-[#0D0B1A] p-4 shadow-[6px_6px_0_0_var(--blue)]">
              <div className="font-pixel text-[12px] text-[var(--yellow)] mb-2">
                PIXEL MAILBOX
              </div>
              <MailboxVoxel3D submitted={status === 'success'} />
            </div>

            <div className="flex flex-wrap gap-3">
              <PixelButton
                variant="yellow"
                size="md"
                onClick={handleCopyEmail}
              >
                <PixelIcon name={copied ? 'check' : 'copy'} size={16} />
                <span>
                  {copied ? l(UI_STRINGS.common.copied) : l(UI_STRINGS.common.copyEmail)}
                </span>
              </PixelButton>

              {CONTACT_DATA.links.map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  target={link.href.startsWith('http') ? '_blank' : undefined}
                  rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  data-sfx="click"
                  className="font-pixel text-[12px] min-h-[48px] px-4 py-3 inline-flex items-center gap-2 bg-[#F3F1F4] text-[#141414] border-4 border-[#141414] shadow-[4px_4px_0_0_var(--pink)] hover:bg-[var(--pink)]"
                >
                  <PixelIcon name={link.id === 'email' ? 'mail' : 'external'} size={16} />
                  <span>{link.label}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Right: Contact Form */}
          <div className="lg:col-span-7 bg-[#F3F1F4] text-[#141414] border-4 border-[#F3F1F4] shadow-[8px_8px_0_0_var(--pink)] p-6 sm:p-8">
            <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
              {/* Honeypot */}
              <input
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
                className="hidden"
                aria-hidden="true"
              />

              <PixelInput
                label={l({ id: 'Nama', en: 'Name' })}
                value={name}
                onChange={(e) => setName(e.target.value)}
                error={errors.name}
                maxLength={80}
                required
              />

              <PixelInput
                label="Email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                error={errors.email}
                maxLength={120}
                required
              />

              <PixelTextarea
                label={l({ id: 'Pesan', en: 'Message' })}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                error={errors.message}
                maxLength={1000}
                required
              />

              <div className="flex flex-wrap items-center justify-between gap-4">
                <PixelButton
                  type="submit"
                  variant="primary"
                  size="md"
                  disabled={status === 'sending'}
                >
                  <PixelIcon name="mail" size={16} />
                  <span>
                    {status === 'sending'
                      ? l({ id: 'MENGIRIM...', en: 'SENDING...' })
                      : l({ id: 'KIRIM PESAN', en: 'SEND MESSAGE' })}
                  </span>
                </PixelButton>

                {status === 'success' && (
                  <span
                    role="status"
                    className="font-pixel text-[12px] px-3 py-2 bg-[var(--grass)] text-[#141414] border-2 border-[#141414]"
                  >
                    {l({
                      id: 'PESAN TERKIRIM (DEMO)!',
                      en: 'MESSAGE SENT (DEMO)!',
                    })}
                  </span>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
