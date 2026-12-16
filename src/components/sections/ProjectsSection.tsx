'use client';

import React, { useMemo, useState } from 'react';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import { useApp } from '@/context/AppContext';
import { PROJECTS_DATA } from '@/data/projects';
import { UI_STRINGS } from '@/data/i18n';
import type { CartridgeColor, ProjectCategory, ProjectItem } from '@/types/portfolio';
import { PixelCarousel } from '@/components/common/PixelCarousel';
import { PixelButton } from '@/components/ui/PixelButton';
import { PixelBadge } from '@/components/ui/PixelBadge';
import { PixelIcon } from '@/components/ui/PixelIcon';
import { Tilt3D } from '@/components/ui/Tilt3D';

const PixelModal = dynamic(
  () => import('@/components/common/PixelModal').then((mod) => mod.PixelModal),
  { ssr: false }
);

const CATEGORIES: ProjectCategory[] = ['All', 'Web', 'Mobile', 'Game', 'Data', 'Other'];

const CARTRIDGE_HEADER: Record<CartridgeColor, string> = {
  blue: 'bg-[var(--blue)] text-[#FFFFFF]',
  pink: 'bg-[var(--pink)] text-[#141414]',
  yellow: 'bg-[var(--yellow)] text-[#141414]',
  violet: 'bg-[var(--violet)] text-[#FFFFFF]',
  grass: 'bg-[var(--grass)] text-[#141414]',
};

export function ProjectsSection() {
  const { l } = useApp();
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('All');
  const [activeIndex, setActiveIndex] = useState(0);
  const [flippedId, setFlippedId] = useState<string | null>(null);
  const [detailProject, setDetailProject] = useState<ProjectItem | null>(null);
  const [galleryIndex, setGalleryIndex] = useState(0);

  const filtered = useMemo(() => {
    if (selectedCategory === 'All') return PROJECTS_DATA;
    return PROJECTS_DATA.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  const total = filtered.length;
  const padNum = (n: number) => String(n).padStart(2, '0');
  const safeIndex = total > 0 ? Math.min(activeIndex, total - 1) : 0;
  const indicatorText = `STAGE ${padNum(safeIndex + 1)}/${padNum(total)}`;

  const handleCategoryChange = (cat: ProjectCategory) => {
    setSelectedCategory(cat);
    setActiveIndex(0);
    setFlippedId(null);
  };

  return (
    <section
      id="projects"
      className="cv-auto bg-[var(--pink)] text-[#141414] px-6 sm:px-12 lg:px-16 py-20 sm:py-28"
    >
      <div className="max-w-[1200px] mx-auto">
        <div className="flex flex-wrap items-end justify-between gap-6 mb-10">
          <div>
            <h2 className="font-display text-[36px] sm:text-[56px] leading-none text-[#141414] mb-3">
              {l(UI_STRINGS.sections.projTitle)}
            </h2>
            <p className="font-body text-[16px] text-[#141414]/85 max-w-[56ch]">
              {l({
                id: 'Pilih kartrid proyek untuk melihat pratinjau konsol, spesifikasi singkat, dan studi kasus.',
                en: 'Choose a game cartridge to inspect the console preview, brief specs, and case study.',
              })}
            </p>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap gap-2" role="group" aria-label="Project categories">
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => handleCategoryChange(cat)}
                  aria-pressed={active}
                  data-sfx="click"
                  className={`font-pixel text-[12px] min-h-[40px] px-3 py-2 border-2 border-[#141414] ${
                    active
                      ? 'bg-[var(--yellow)] text-[#141414]'
                      : 'bg-[#F3F1F4] text-[#141414] hover:bg-[var(--blue)] hover:text-[#FFFFFF]'
                  }`}
                >
                  {cat === 'All' ? l(UI_STRINGS.common.all) : cat}
                </button>
              );
            })}
          </div>
        </div>

        {total === 0 ? (
          <div className="pixel-box bg-[#F3F1F4] text-[#141414] p-8 text-center font-body">
            {l({
              id: 'Belum ada proyek pada kategori ini.',
              en: 'No projects in this category yet.',
            })}
          </div>
        ) : (
          <PixelCarousel
            items={filtered}
            activeIndex={safeIndex}
            onChangeIndex={(idx) => {
              setActiveIndex(idx);
              setFlippedId(null);
            }}
            loop={true}
            indicatorText={indicatorText}
            ariaLabel={l(UI_STRINGS.sections.projTitle)}
            renderContent={(project) => {
              const isFlipped = flippedId === project.id;

              return (
                <div className="flex flex-col gap-6">
                  {/* Console Frame */}
                  <div className="bg-[#141414] text-[#F3F1F4] border-4 border-[#141414] shadow-[8px_8px_0_0_#141414] p-4 sm:p-6">
                    <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-6 border-b-4 border-[#F3F1F4]/20">
                      <span className="font-pixel text-[12px] text-[var(--yellow)]">
                        CHOOSE A GAME · {indicatorText}
                      </span>
                      <PixelButton
                        variant="yellow"
                        size="sm"
                        onClick={() =>
                          setFlippedId((prev) => (prev === project.id ? null : project.id))
                        }
                      >
                        {isFlipped
                          ? l({ id: 'LIHAT COVER', en: 'VIEW COVER' })
                          : l({ id: 'FLIP SPEC', en: 'FLIP SPEC' })}
                      </PixelButton>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                      {/* Cartridge Visual / Flipped Spec */}
                      <div className="lg:col-span-6">
                        <Tilt3D maxDeg={7}>
                          <div className="bg-[#F3F1F4] text-[#141414] border-4 border-[#F3F1F4]">
                            <div
                              className={`px-4 py-2 border-b-4 border-[#141414] flex items-center justify-between font-pixel text-[12px] ${
                                CARTRIDGE_HEADER[project.cartridgeColor]
                              }`}
                            >
                              <span>{project.category}</span>
                              <span>{project.year}</span>
                            </div>

                            {isFlipped ? (
                              <div className="p-5 min-h-[240px] flex flex-col justify-between gap-4 bg-[#FFEF5E] text-[#141414]">
                                <div>
                                  <div className="font-pixel text-[12px] mb-2">CARTRIDGE SPEC</div>
                                  <p className="font-body text-[15px] mb-2">
                                    <strong>Role:</strong> {l(project.role)}
                                  </p>
                                  <p className="font-body text-[15px]">
                                    {l(project.summary)}
                                  </p>
                                </div>
                                <div className="flex flex-wrap gap-2">
                                  {project.technologies.map((tech) => (
                                    <PixelBadge key={tech} color="paper">
                                      {tech}
                                    </PixelBadge>
                                  ))}
                                </div>
                              </div>
                            ) : (
                              <div className="p-3 bg-[#141414]">
                                <Image
                                  src={project.coverImage}
                                  alt={l(project.title)}
                                  width={480}
                                  height={300}
                                  className="w-full h-[220px] sm:h-[260px] object-cover pixel-render"
                                />
                              </div>
                            )}
                          </div>
                        </Tilt3D>
                      </div>

                      {/* Featured Info */}
                      <div className="lg:col-span-6 flex flex-col gap-4">
                        <div className="font-pixel text-[12px] text-[var(--pink)]">
                          {l(project.role)} · {project.year}
                        </div>
                        <h3 className="font-display text-[28px] sm:text-[40px] leading-tight text-[#FFFFFF]">
                          {l(project.title)}
                        </h3>
                        <p className="font-body text-[16px] text-[#F3F1F4]/90">
                          {l(project.summary)}
                        </p>

                        <div className="flex flex-wrap gap-2">
                          {project.technologies.map((tech) => (
                            <PixelBadge key={tech} color="yellow">
                              {tech}
                            </PixelBadge>
                          ))}
                        </div>

                        <div className="flex flex-wrap gap-3 pt-2">
                          <PixelButton
                            variant="accent"
                            size="md"
                            onClick={() => {
                              setDetailProject(project);
                              setGalleryIndex(0);
                            }}
                          >
                            <span>{l(UI_STRINGS.common.detail)}</span>
                          </PixelButton>

                          {project.demoUrl && (
                            <a
                              href={project.demoUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="font-pixel text-[12px] min-h-[48px] px-4 py-3 inline-flex items-center gap-2 bg-[var(--grass)] text-[#141414] pixel-box-sm"
                            >
                              <PixelIcon name="external" size={16} />
                              <span>{l(UI_STRINGS.common.liveDemo)}</span>
                            </a>
                          )}

                          {project.sourceUrl && (
                            <a
                              href={project.sourceUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="font-pixel text-[12px] min-h-[48px] px-4 py-3 inline-flex items-center gap-2 bg-[#F3F1F4] text-[#141414] pixel-box-sm"
                            >
                              <PixelIcon name="code" size={16} />
                              <span>{l(UI_STRINGS.common.sourceCode)}</span>
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Cartridge Thumbnail Strip */}
                  {total > 1 && (
                    <div className="flex items-center gap-3 overflow-x-auto pb-2">
                      {filtered.map((item, idx) => {
                        const active = idx === safeIndex;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => {
                              setActiveIndex(idx);
                              setFlippedId(null);
                            }}
                            data-sfx="click"
                            className={`shrink-0 flex items-center gap-3 px-4 py-3 border-4 border-[#141414] font-pixel text-[12px] ${
                              active
                                ? 'bg-[var(--yellow)] text-[#141414] shadow-[4px_4px_0_0_#141414]'
                                : 'bg-[#F3F1F4] text-[#141414] opacity-85 hover:opacity-100'
                            }`}
                          >
                            <span>{padNum(idx + 1)}</span>
                            <span>{l(item.title)}</span>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            }}
          />
        )}
      </div>

      {/* Lazy-Loaded Case Study Modal */}
      {detailProject && (
        <PixelModal
          open={true}
          onClose={() => setDetailProject(null)}
          title={l(detailProject.title)}
        >
          <div className="flex flex-col gap-5">
            {detailProject.galleryImages.length > 0 && (
              <div>
                <div className="border-4 border-[var(--ink)] bg-[#141414]">
                  <Image
                    src={
                      detailProject.galleryImages[galleryIndex] ??
                      detailProject.coverImage
                    }
                    alt={l(detailProject.title)}
                    width={640}
                    height={380}
                    className="w-full h-auto max-h-[320px] object-contain pixel-render"
                  />
                </div>
                {detailProject.galleryImages.length > 1 && (
                  <div className="flex items-center justify-between mt-3">
                    <PixelButton
                      variant="ghost"
                      size="sm"
                      onClick={() =>
                        setGalleryIndex((prev) =>
                          prev === 0 ? detailProject.galleryImages.length - 1 : prev - 1
                        )
                      }
                    >
                      <PixelIcon name="arrow-left" size={16} />
                      <span>{l(UI_STRINGS.carousel.before)}</span>
                    </PixelButton>
                    <span className="font-pixel text-[12px]">
                      {galleryIndex + 1}/{detailProject.galleryImages.length}
                    </span>
                    <PixelButton
                      variant="primary"
                      size="sm"
                      onClick={() =>
                        setGalleryIndex((prev) =>
                          prev === detailProject.galleryImages.length - 1 ? 0 : prev + 1
                        )
                      }
                    >
                      <span>{l(UI_STRINGS.carousel.next)}</span>
                      <PixelIcon name="arrow-right" size={16} />
                    </PixelButton>
                  </div>
                )}
              </div>
            )}

            <p className="font-body text-[15px]">{l(detailProject.summary)}</p>

            {detailProject.caseStudy && (
              <div className="flex flex-col gap-3 border-t-4 border-[var(--ink)] pt-4 font-body text-[15px]">
                <div>
                  <strong className="font-pixel text-[12px] block mb-1">PROBLEM</strong>
                  <p>{l(detailProject.caseStudy.problem)}</p>
                </div>
                <div>
                  <strong className="font-pixel text-[12px] block mb-1">SOLUTION</strong>
                  <p>{l(detailProject.caseStudy.solution)}</p>
                </div>
                <div>
                  <strong className="font-pixel text-[12px] block mb-1">RESULT</strong>
                  <p>{l(detailProject.caseStudy.result)}</p>
                </div>
              </div>
            )}
          </div>
        </PixelModal>
      )}
    </section>
  );
}
