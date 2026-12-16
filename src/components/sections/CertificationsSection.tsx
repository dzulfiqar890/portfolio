'use client';

import React, { useMemo, useState } from 'react';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import { useApp } from '@/context/AppContext';
import { CERTIFICATIONS_DATA } from '@/data/certifications';
import { UI_STRINGS } from '@/data/i18n';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import { PixelButton } from '@/components/ui/PixelButton';
import { PixelIcon } from '@/components/ui/PixelIcon';
import { CarouselControls } from '@/components/common/CarouselControls';

const PixelModal = dynamic(
  () => import('@/components/common/PixelModal').then((mod) => mod.PixelModal),
  { ssr: false }
);

export function CertificationsSection() {
  const { l, qualityTier } = useApp();
  const reducedMotion = usePrefersReducedMotion();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeIndex, setActiveIndex] = useState(0);
  const [modalIndex, setModalIndex] = useState<number | null>(null);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(CERTIFICATIONS_DATA.map((c) => c.category)));
    return ['All', ...unique];
  }, []);

  const filtered = useMemo(() => {
    if (selectedCategory === 'All') return CERTIFICATIONS_DATA;
    return CERTIFICATIONS_DATA.filter((c) => c.category === selectedCategory);
  }, [selectedCategory]);

  const total = filtered.length;
  const disable3D = reducedMotion || qualityTier === 'low';

  const handleBefore = () => {
    if (total === 0) return;
    setActiveIndex((prev) => (prev === 0 ? total - 1 : prev - 1));
  };

  const handleNext = () => {
    if (total === 0) return;
    setActiveIndex((prev) => (prev === total - 1 ? 0 : prev + 1));
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      handleBefore();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      handleNext();
    }
  };

  const activeModalItem = modalIndex !== null ? filtered[modalIndex] ?? null : null;

  return (
    <section
      id="certifications"
      className="cv-auto bg-[var(--blue)] text-[#FFFFFF] px-6 sm:px-12 lg:px-16 py-20 sm:py-28"
    >
      <div className="max-w-[1200px] mx-auto">
        <div className="flex flex-wrap items-end justify-between gap-6 mb-10">
          <div>
            <h2 className="font-display text-[36px] sm:text-[56px] leading-none text-[#FFFFFF] mb-3">
              {l(UI_STRINGS.sections.certTitle)}
            </h2>
            <p className="font-body text-[16px] text-[#FFFFFF]/90 max-w-[56ch]">
              {l({
                id: 'Lencana pencapaian dan sertifikasi yang dapat diklik untuk melihat detail.',
                en: 'Achievement badges and certifications — click any card to inspect details.',
              })}
            </p>
          </div>

          {/* Show filter if > 6 items */}
          {CERTIFICATIONS_DATA.length > 6 && (
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setSelectedCategory(cat);
                    setActiveIndex(0);
                  }}
                  className={`font-pixel text-[12px] min-h-[40px] px-3 py-2 border-2 border-[#141414] ${
                    selectedCategory === cat
                      ? 'bg-[var(--yellow)] text-[#141414]'
                      : 'bg-[#F3F1F4] text-[#141414]'
                  }`}
                >
                  {cat === 'All' ? l(UI_STRINGS.common.all) : cat}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Coverflow Carousel */}
        <div
          role="region"
          aria-roledescription="carousel"
          aria-label={l(UI_STRINGS.sections.certTitle)}
          tabIndex={0}
          onKeyDown={handleKeyDown}
          className="outline-none focus-visible:outline-4 focus-visible:outline-[var(--yellow)]"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {filtered.map((cert, idx) => {
              const offset = idx - activeIndex;
              const isCenter = offset === 0;
              const rotateY = disable3D ? 0 : offset < 0 ? 12 : offset > 0 ? -12 : 0;
              const scale = disable3D ? 1 : isCenter ? 1 : 0.94;

              return (
                <button
                  key={cert.id}
                  type="button"
                  onClick={() => {
                    setActiveIndex(idx);
                    setModalIndex(idx);
                  }}
                  data-sfx="click"
                  className={`group relative text-left bg-[#F3F1F4] text-[#141414] border-4 border-[#141414] p-4 flex flex-col justify-between transition-transform duration-300 ${
                    isCenter
                      ? 'shadow-[8px_8px_0_0_#141414] z-10'
                      : 'shadow-[4px_4px_0_0_#141414] opacity-95'
                  }`}
                  style={{
                    transform: `perspective(900px) rotateY(${rotateY}deg) scale(${scale})`,
                  }}
                >
                  {/* Decorative hover label */}
                  <span className="font-pixel text-[12px] px-2 py-1 bg-[var(--yellow)] text-[#141414] border-2 border-[#141414] mb-3 inline-block w-fit opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity">
                    {l(UI_STRINGS.common.achievementUnlocked)}
                  </span>

                  <div className="border-4 border-[#141414] bg-[#141414] mb-4 overflow-hidden">
                    <Image
                      src={cert.image}
                      alt={l(cert.title)}
                      width={320}
                      height={200}
                      className="w-full h-40 object-cover pixel-render"
                    />
                  </div>

                  <div>
                    <div className="font-pixel text-[12px] text-[#3A2CFF] mb-1">
                      {cert.issuer} · {cert.date}
                    </div>
                    <h3 className="font-display text-[22px] leading-tight mb-2">
                      {l(cert.title)}
                    </h3>
                    {cert.credentialId && (
                      <div className="font-body text-[13px] text-[#4A4850]">
                        ID: {cert.credentialId}
                      </div>
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Dots + Controls */}
          {total > 1 && (
            <div className="mt-6">
              <div className="flex items-center justify-center gap-2 mb-2">
                {filtered.map((cert, idx) => (
                  <button
                    key={cert.id}
                    type="button"
                    aria-label={`Slide ${idx + 1}`}
                    onClick={() => setActiveIndex(idx)}
                    className={`w-4 h-4 border-2 border-[#141414] ${
                      idx === activeIndex ? 'bg-[var(--yellow)]' : 'bg-[#F3F1F4]'
                    }`}
                  />
                ))}
              </div>
              <CarouselControls
                onBefore={handleBefore}
                onNext={handleNext}
                indicatorText={`PAGE ${activeIndex + 1}/${total}`}
              />
            </div>
          )}
        </div>
      </div>

      {/* Lazy-Loaded Lightbox Modal */}
      {modalIndex !== null && activeModalItem && (
        <PixelModal
          open={true}
          onClose={() => setModalIndex(null)}
          title={l(activeModalItem.title)}
        >
          <div className="flex flex-col gap-5">
            <div className="border-4 border-[var(--ink)] bg-[#141414]">
              <Image
                src={activeModalItem.image}
                alt={l(activeModalItem.title)}
                width={640}
                height={400}
                className="w-full h-auto max-h-[360px] object-contain pixel-render"
              />
            </div>

            <div className="flex flex-col gap-2 font-body text-[15px]">
              <p>
                <strong>Issuer:</strong> {activeModalItem.issuer}
              </p>
              <p>
                <strong>Date:</strong> {activeModalItem.date}
              </p>
              {activeModalItem.credentialId && (
                <p>
                  <strong>Credential ID:</strong> {activeModalItem.credentialId}
                </p>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t-4 border-[var(--ink)]">
              <div className="flex gap-2">
                <PixelButton
                  variant="ghost"
                  size="sm"
                  onClick={() =>
                    setModalIndex((prev) =>
                      prev === null ? 0 : prev === 0 ? total - 1 : prev - 1
                    )
                  }
                >
                  <PixelIcon name="arrow-left" size={16} />
                  <span>{l(UI_STRINGS.carousel.before)}</span>
                </PixelButton>
                <PixelButton
                  variant="primary"
                  size="sm"
                  onClick={() =>
                    setModalIndex((prev) =>
                      prev === null ? 0 : prev === total - 1 ? 0 : prev + 1
                    )
                  }
                >
                  <span>{l(UI_STRINGS.carousel.next)}</span>
                  <PixelIcon name="arrow-right" size={16} />
                </PixelButton>
              </div>

              {activeModalItem.verificationUrl && (
                <a
                  href={activeModalItem.verificationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-pixel text-[12px] min-h-[40px] px-4 py-2 inline-flex items-center gap-2 bg-[var(--grass)] text-[#141414] pixel-box-sm"
                >
                  <PixelIcon name="external" size={16} />
                  <span>{l(UI_STRINGS.common.verify)}</span>
                </a>
              )}
            </div>
          </div>
        </PixelModal>
      )}
    </section>
  );
}
