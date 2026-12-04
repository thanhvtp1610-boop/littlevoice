import { useState } from 'react';
import { Check, Copy, ExternalLink, Plus, Trash2 } from 'lucide-react';
import {
  NEWSLETTER_IMAGES,
  PHOTO_CREDITS,
  renderFormattedText,
  stripFormatting,
  type CommunityResource,
  type NewsletterData,
  type PhotoCredit,
} from '../data/newsletterContent';
import { CozyImage } from './CozyImage';

type ResourceFilter = 'all' | CommunityResource['category'];

interface ReadingGuideProps {
  data: NewsletterData;
  isEditing: boolean;
  comfortText: boolean;
  onUpdateData: (updater: (prev: NewsletterData) => NewsletterData) => void;
}

const inputBaseClass =
  'w-full rounded-xl bg-white/75 backdrop-blur-sm border border-[#D7CAB7]/80 px-3 py-2 text-[#241F1B] focus:outline-none focus:border-[#2C5E53] focus:bg-white/95 focus:ring-2 focus:ring-[#2C5E53]/15 transition-colors';

function renderPhotoCredit(credit: PhotoCredit) {
  return (
    <>
      Photo: {credit.author} ({credit.date}).{' '}
      <em className="italic">{credit.title}</em> [Photograph].{' '}
      <a
        href={credit.sourceUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="text-[#2C5E53] underline underline-offset-2 hover:text-[#1D423A]"
      >
        {credit.sourceName}
      </a>
      . Licensed under{' '}
      <a
        href={credit.licenseUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="text-[#2C5E53] underline underline-offset-2 hover:text-[#1D423A]"
      >
        {credit.licenseName}
      </a>
      .
    </>
  );
}

export function ReadingGuide({
  data,
  isEditing,
  comfortText,
  onUpdateData,
}: ReadingGuideProps) {
  const [selectedWordId, setSelectedWordId] = useState<string>(
    data.earlyWordExamples[0]?.id ?? ''
  );
  const [resourceFilter, setResourceFilter] = useState<ResourceFilter>('all');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const activeWordExample =
    data.earlyWordExamples.find((item) => item.id === selectedWordId) ??
    data.earlyWordExamples[0];

  const filteredResources =
    resourceFilter === 'all' || isEditing
      ? data.communityResources
      : data.communityResources.filter((res) => res.category === resourceFilter);

  const handleCopy = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      window.setTimeout(() => {
        setCopiedKey((current) => (current === key ? null : current));
      }, 2000);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopiedKey(key);
      window.setTimeout(() => {
        setCopiedKey((current) => (current === key ? null : current));
      }, 2000);
    }
  };

  const proseSize = comfortText
    ? 'text-[17.5px] leading-[1.78]'
    : 'text-[16px] leading-[1.72]';

  return (
    <div className="space-y-20 md:space-y-24 pb-20">
      {/* Subtle Edit Mode Guide Strip */}
      {isEditing && (
        <div className="mt-6 rounded-2xl bg-[#EDF4F0]/65 backdrop-blur-md border border-[#CFE0D7]/75 px-5 py-3.5 flex flex-wrap items-center justify-between gap-3 text-sm text-[#1F4A40]">
          <p>
            <strong className="font-bold">Edit mode is active.</strong> Click any field below to
            update text - use <code className="font-mono text-xs bg-white/70 px-1.5 py-0.5 rounded">*italic*</code> or{' '}
            <code className="font-mono text-xs bg-white/70 px-1.5 py-0.5 rounded">**bold**</code>{' '}
            for emphasis. All changes save automatically in your browser.
          </p>
        </div>
      )}

      {/* ==================== HERO SPREAD ==================== */}
      <section className={isEditing ? 'pt-2' : 'pt-8 md:pt-12'}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Editorial Intro Column */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-6">
            <div>
              {isEditing ? (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 mb-4">
                  <div>
                    <label className="block text-[11px] font-bold text-[#6B6056] mb-1">
                      Edition
                    </label>
                    <input
                      type="text"
                      value={data.meta.edition}
                      onChange={(e) =>
                        onUpdateData((prev) => ({
                          ...prev,
                          meta: { ...prev.meta, edition: e.target.value },
                        }))
                      }
                      className={`${inputBaseClass} text-xs`}
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-[#6B6056] mb-1">
                      Community
                    </label>
                    <input
                      type="text"
                      value={data.meta.community}
                      onChange={(e) =>
                        onUpdateData((prev) => ({
                          ...prev,
                          meta: { ...prev.meta, community: e.target.value },
                        }))
                      }
                      className={`${inputBaseClass} text-xs`}
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-[#6B6056] mb-1">
                      Age Range
                    </label>
                    <input
                      type="text"
                      value={data.meta.ageRange}
                      onChange={(e) =>
                        onUpdateData((prev) => ({
                          ...prev,
                          meta: { ...prev.meta, ageRange: e.target.value },
                        }))
                      }
                      className={`${inputBaseClass} text-xs`}
                    />
                  </div>
                </div>
              ) : (
                <p className="text-xs font-semibold tracking-wide text-[#6B6056] flex flex-wrap items-center gap-x-2 gap-y-1">
                  <span>{data.meta.edition}</span>
                  <span aria-hidden="true">·</span>
                  <span>{data.meta.community}</span>
                  <span aria-hidden="true">·</span>
                  <span>{data.meta.ageRange}</span>
                </p>
              )}

              {isEditing ? (
                <div className="space-y-3 mt-2">
                  <div>
                    <label className="block text-[11px] font-bold text-[#6B6056] mb-1">
                      Newsletter Title
                    </label>
                    <input
                      type="text"
                      value={data.meta.title}
                      onChange={(e) =>
                        onUpdateData((prev) => ({
                          ...prev,
                          meta: { ...prev.meta, title: e.target.value },
                        }))
                      }
                      className={`${inputBaseClass} text-2xl font-extrabold`}
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <div>
                      <label className="block text-[11px] font-bold text-[#6B6056] mb-1">
                        Subtitle
                      </label>
                      <input
                        type="text"
                        value={data.meta.subtitle}
                        onChange={(e) =>
                          onUpdateData((prev) => ({
                            ...prev,
                            meta: { ...prev.meta, subtitle: e.target.value },
                          }))
                        }
                        className={`${inputBaseClass} text-sm font-semibold`}
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-[#6B6056] mb-1">
                        Support Line
                      </label>
                      <input
                        type="text"
                        value={data.meta.supportLine}
                        onChange={(e) =>
                          onUpdateData((prev) => ({
                            ...prev,
                            meta: { ...prev.meta, supportLine: e.target.value },
                          }))
                        }
                        className={`${inputBaseClass} text-sm`}
                      />
                    </div>
                  </div>
                </div>
              ) : (
                <>
                  <h1 className="text-4xl sm:text-5xl lg:text-[3.35rem] font-extrabold tracking-tight text-[#241F1B] leading-[1.1] mt-4 text-balance">
                    {data.meta.title}
                  </h1>
                  <p className="text-xl sm:text-2xl text-[#2C5E53] font-bold mt-3 text-balance">
                    {data.meta.subtitle}
                  </p>
                </>
              )}
            </div>

            {/* Warm Educator Welcome Note */}
            <div className="rounded-2xl bg-[#FAF2E8]/62 backdrop-blur-md border border-white/75 ring-1 ring-[#EADBC8]/70 shadow-[0_6px_24px_rgba(44,38,33,0.03)] p-6 md:p-7">
              {isEditing ? (
                <div className="space-y-3">
                  <div>
                    <label className="block text-[11px] font-bold text-[#8E4322] mb-1">
                      Welcome Heading
                    </label>
                    <input
                      type="text"
                      value={data.meta.welcomeLead}
                      onChange={(e) =>
                        onUpdateData((prev) => ({
                          ...prev,
                          meta: { ...prev.meta, welcomeLead: e.target.value },
                        }))
                      }
                      className={`${inputBaseClass} text-sm font-bold`}
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-[#8E4322] mb-1">
                      Welcome Message
                    </label>
                    <textarea
                      rows={4}
                      value={data.meta.welcomeBody}
                      onChange={(e) =>
                        onUpdateData((prev) => ({
                          ...prev,
                          meta: { ...prev.meta, welcomeBody: e.target.value },
                        }))
                      }
                      className={`${inputBaseClass} text-sm leading-relaxed`}
                    />
                  </div>
                </div>
              ) : (
                <>
                  <p className="text-base font-bold text-[#8E4322] mb-2">
                    {data.meta.welcomeLead}
                  </p>
                  <p className={`${proseSize} text-[#463B32] italic`}>{data.meta.welcomeBody}</p>
                </>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <a
                href="#daily-tips"
                className="inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-[#2C5E53] text-[#FFFFFF] text-sm font-bold hover:bg-[#234C43] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2C5E53]"
              >
                Read Daily Tips
              </a>
            </div>
          </div>

          {/* Hero Real Photograph */}
          <div className="lg:col-span-6 flex flex-col gap-2">
            <CozyImage
              src={NEWSLETTER_IMAGES.readingHero}
              alt="Mother in a cozy knitted sweater reading an open book at a wooden table with her smiling toddler resting a hand on the page"
              caption={isEditing ? undefined : data.captions.readingHero}
              credit={renderPhotoCredit(PHOTO_CREDITS.readingHero)}
              fallbackTitle="Reading face-to-face together"
              className="w-full flex flex-col flex-1"
              imgClassName="aspect-[4/3] lg:h-full lg:min-h-[380px]"
            />
            {isEditing && (
              <div>
                <label className="block text-[11px] font-bold text-[#6B6056] mb-1">
                  Illustration Caption
                </label>
                <input
                  type="text"
                  value={data.captions.readingHero}
                  onChange={(e) =>
                    onUpdateData((prev) => ({
                      ...prev,
                      captions: { ...prev.captions, readingHero: e.target.value },
                    }))
                  }
                  className={`${inputBaseClass} text-xs italic`}
                />
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ==================== SECTION 1: DEVELOPMENTAL BACKGROUND ==================== */}
      <section id="development" className="scroll-mt-24 pt-12 border-t border-[#E6DDD0]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Narrative Column (7 cols) */}
          <div className="lg:col-span-7 max-w-2xl">
            <p className="text-xs font-semibold text-[#6B6056] mb-2">
              01 · Understanding Early Language
            </p>
            {isEditing ? (
              <input
                type="text"
                value={data.developmentalHeading}
                onChange={(e) =>
                  onUpdateData((prev) => ({
                    ...prev,
                    developmentalHeading: e.target.value,
                  }))
                }
                className={`${inputBaseClass} text-2xl font-extrabold mb-5`}
              />
            ) : (
              <h2 className="text-3xl sm:text-[2.1rem] font-extrabold text-[#241F1B] tracking-tight mb-6 text-balance">
                {data.developmentalHeading}
              </h2>
            )}

            <div className={`space-y-5 text-[#37302A] ${proseSize}`}>
              {data.developmentalParagraphs.map((paragraph, pIdx) =>
                isEditing ? (
                  <div key={pIdx}>
                    <label className="block text-[11px] font-bold text-[#6B6056] mb-1">
                      Paragraph {pIdx + 1}
                    </label>
                    <textarea
                      rows={5}
                      value={paragraph}
                      onChange={(e) =>
                        onUpdateData((prev) => ({
                          ...prev,
                          developmentalParagraphs: prev.developmentalParagraphs.map((p, idx) =>
                            idx === pIdx ? e.target.value : p
                          ),
                        }))
                      }
                      className={`${inputBaseClass} text-sm leading-relaxed`}
                    />
                  </div>
                ) : (
                  <p key={pIdx}>{renderFormattedText(paragraph)}</p>
                )
              )}
            </div>
          </div>

          {/* Right Margin Callout & Interactive Word Explorer (5 cols) */}
          <aside className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl bg-[#EDF4F0]/66 backdrop-blur-md border border-white/75 ring-1 ring-[#CFE0D7]/70 shadow-[0_6px_24px_rgba(44,38,33,0.03)] p-6 md:p-7">
              {isEditing ? (
                <div className="space-y-3">
                  <div>
                    <label className="block text-[11px] font-bold text-[#1E473E] mb-1">
                      Callout Heading
                    </label>
                    <input
                      type="text"
                      value={data.didYouKnow.title}
                      onChange={(e) =>
                        onUpdateData((prev) => ({
                          ...prev,
                          didYouKnow: { ...prev.didYouKnow, title: e.target.value },
                        }))
                      }
                      className={`${inputBaseClass} text-base font-bold`}
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-[#1E473E] mb-1">
                      Callout Text
                    </label>
                    <textarea
                      rows={4}
                      value={data.didYouKnow.body}
                      onChange={(e) =>
                        onUpdateData((prev) => ({
                          ...prev,
                          didYouKnow: { ...prev.didYouKnow, body: e.target.value },
                        }))
                      }
                      className={`${inputBaseClass} text-sm leading-relaxed`}
                    />
                  </div>
                </div>
              ) : (
                <>
                  <h3 className="text-xl font-extrabold text-[#1E473E] mb-3">
                    {data.didYouKnow.title}
                  </h3>
                  <p className="text-[15.5px] leading-[1.68] text-[#2C2621]">
                    {renderFormattedText(data.didYouKnow.body)}
                  </p>
                </>
              )}
            </div>

            {/* Interactive Early Communication Examples */}
            {activeWordExample && (
              <div className="rounded-2xl bg-white/62 backdrop-blur-md border border-white/80 ring-1 ring-[#E5DDD0]/60 shadow-[0_6px_24px_rgba(44,38,33,0.03)] p-6">
                <h3 className="text-lg font-extrabold text-[#241F1B] mb-1">
                  What Early Talking Looks Like
                </h3>
                <p className="text-sm text-[#63594F] mb-4">
                  Select a moment below to see how it builds language.
                </p>

                <div
                  className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-5"
                  role="tablist"
                  aria-label="Early talking examples"
                >
                  {data.earlyWordExamples.map((example) => {
                    const isActive = example.id === activeWordExample.id;
                    return (
                      <button
                        key={example.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setSelectedWordId(example.id)}
                        className={`px-3.5 py-2.5 rounded-xl text-left text-xs font-bold transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2C5E53] ${
                          isActive
                            ? 'bg-[#2C5E53] text-[#FFFFFF]'
                            : 'bg-[#F6F1E9] text-[#3B332C] hover:bg-[#ECE4D7]'
                        }`}
                      >
                        <span className="block truncate">{example.soundOrGesture}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="rounded-xl bg-[#FAF7F2]/68 backdrop-blur-sm border border-[#EBE3D6]/75 p-4">
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="text-base font-bold text-[#2C5E53]">
                      {activeWordExample.meaning}
                    </span>
                    <span className="text-xs font-semibold text-[#6B6056] whitespace-nowrap shrink-0">
                      {activeWordExample.source}
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed text-[#3B332C]">
                    {activeWordExample.whyItCounts}
                  </p>
                </div>
              </div>
            )}
          </aside>
        </div>
      </section>

      {/* ==================== SECTION 2: TIPS & STRATEGIES ==================== */}
      <section id="daily-tips" className="scroll-mt-24 pt-12 border-t border-[#E6DDD0]">
        <div className="mb-8 max-w-2xl">
          <p className="text-xs font-semibold text-[#6B6056] mb-2">
            02 · Everyday Play &amp; Routines
          </p>
          {isEditing ? (
            <input
              type="text"
              value={data.tipsHeading}
              onChange={(e) =>
                onUpdateData((prev) => ({ ...prev, tipsHeading: e.target.value }))
              }
              className={`${inputBaseClass} text-2xl font-extrabold`}
            />
          ) : (
            <h2 className="text-3xl sm:text-[2.1rem] font-extrabold text-[#241F1B] tracking-tight text-balance">
              {data.tipsHeading}
            </h2>
          )}
        </div>

        {/* 5 Strategy Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {data.tips.map((tip, index) => {
            const isLastOdd =
              index === data.tips.length - 1 && data.tips.length % 2 === 1;

            return (
              <article
                key={tip.id}
                className={`rounded-2xl border backdrop-blur-md p-6 md:p-7 flex flex-col justify-between transition-colors shadow-[0_6px_24px_rgba(44,38,33,0.03)] bg-white/62 border-white/80 ring-1 ring-[#E5DDD0]/60 ${
                  isLastOdd ? 'md:col-span-2' : ''
                }`}
              >
                <div>
                  <div className="mb-3">
                    <span className="text-sm font-extrabold text-[#A8532C] tabular-nums">
                      Tip {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>

                  {isEditing ? (
                    <div className="space-y-3">
                      <div>
                        <label className="block text-[11px] font-bold text-[#6B6056] mb-1">
                          Tip Title
                        </label>
                        <input
                          type="text"
                          value={tip.title}
                          onChange={(e) =>
                            onUpdateData((prev) => ({
                              ...prev,
                              tips: prev.tips.map((t) =>
                                t.id === tip.id ? { ...t, title: e.target.value } : t
                              ),
                            }))
                          }
                          className={`${inputBaseClass} text-base font-bold`}
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold text-[#6B6056] mb-1">
                          Short Lead Sentence
                        </label>
                        <textarea
                          rows={2}
                          value={tip.lead}
                          onChange={(e) =>
                            onUpdateData((prev) => ({
                              ...prev,
                              tips: prev.tips.map((t) =>
                                t.id === tip.id ? { ...t, lead: e.target.value } : t
                              ),
                            }))
                          }
                          className={`${inputBaseClass} text-sm`}
                        />
                      </div>

                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <label className="text-[11px] font-bold text-[#6B6056]">
                            Bullet Points
                          </label>
                          <button
                            type="button"
                            onClick={() =>
                              onUpdateData((prev) => ({
                                ...prev,
                                tips: prev.tips.map((t) =>
                                  t.id === tip.id
                                    ? { ...t, bullets: [...t.bullets, 'New strategy detail...'] }
                                    : t
                                ),
                              }))
                            }
                            className="inline-flex items-center gap-1 text-xs font-bold text-[#2C5E53] hover:underline cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                            Add Bullet
                          </button>
                        </div>

                        {tip.bullets.map((bullet, bIdx) => (
                          <div key={bIdx} className="flex items-start gap-2">
                            <textarea
                              rows={2}
                              value={bullet}
                              onChange={(e) =>
                                onUpdateData((prev) => ({
                                  ...prev,
                                  tips: prev.tips.map((t) =>
                                    t.id === tip.id
                                      ? {
                                          ...t,
                                          bullets: t.bullets.map((b, i) =>
                                            i === bIdx ? e.target.value : b
                                          ),
                                        }
                                      : t
                                  ),
                                }))
                              }
                              className={`${inputBaseClass} text-sm`}
                            />
                            {tip.bullets.length > 1 && (
                              <button
                                type="button"
                                aria-label="Remove bullet"
                                onClick={() =>
                                  onUpdateData((prev) => ({
                                    ...prev,
                                    tips: prev.tips.map((t) =>
                                      t.id === tip.id
                                        ? {
                                            ...t,
                                            bullets: t.bullets.filter((_, i) => i !== bIdx),
                                          }
                                        : t
                                    ),
                                  }))
                                }
                                className="p-2 rounded-lg text-[#7D7267] hover:text-[#9E3B24] hover:bg-[#FAF2E8] transition-colors cursor-pointer shrink-0"
                              >
                                <Trash2 className="w-4 h-4" aria-hidden="true" />
                              </button>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <>
                      <h3 className="text-xl font-extrabold text-[#241F1B] mb-2">{tip.title}</h3>
                      <p className={`${proseSize} text-[#524940] mb-4`}>
                        {renderFormattedText(tip.lead)}
                      </p>

                      <ul
                        className={`space-y-2.5 text-[#37302A] list-disc pl-5 ${
                          comfortText
                            ? 'text-[16.5px] leading-[1.7]'
                            : 'text-[15.2px] leading-[1.65]'
                        }`}
                      >
                        {tip.bullets.map((bullet, bIdx) => (
                          <li key={bIdx}>{renderFormattedText(bullet)}</li>
                        ))}
                      </ul>
                    </>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        {/* Multigenerational Real Photograph + When to Check In Spread */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-10 items-stretch">
          <div className="lg:col-span-7 flex flex-col gap-2">
            <CozyImage
              src={NEWSLETTER_IMAGES.familyCircle}
              alt="Four generations of one family smiling together: a baby held by their mother alongside their grandmother and great-grandmother"
              caption={isEditing ? undefined : data.captions.familyCircle}
              credit={renderPhotoCredit(PHOTO_CREDITS.familyCircle)}
              fallbackTitle="Multigenerational family together"
              className="w-full flex flex-col flex-1"
              imgClassName="aspect-[16/10] object-top lg:h-full"
            />
            {isEditing && (
              <div>
                <label className="block text-[11px] font-bold text-[#6B6056] mb-1">
                  Illustration Caption
                </label>
                <input
                  type="text"
                  value={data.captions.familyCircle}
                  onChange={(e) =>
                    onUpdateData((prev) => ({
                      ...prev,
                      captions: { ...prev.captions, familyCircle: e.target.value },
                    }))
                  }
                  className={`${inputBaseClass} text-xs italic`}
                />
              </div>
            )}
          </div>

          <div className="lg:col-span-5 rounded-2xl bg-[#FAF2E8]/62 backdrop-blur-md border border-white/75 ring-1 ring-[#EADBC8]/70 shadow-[0_6px_24px_rgba(44,38,33,0.03)] p-7 flex flex-col justify-center">
            <p className="text-xs font-bold text-[#9E4924] mb-2">Gentle Guidance</p>
            {isEditing ? (
              <div className="space-y-3">
                <input
                  type="text"
                  value={data.whenToCheckIn.title}
                  onChange={(e) =>
                    onUpdateData((prev) => ({
                      ...prev,
                      whenToCheckIn: { ...prev.whenToCheckIn, title: e.target.value },
                    }))
                  }
                  className={`${inputBaseClass} text-lg font-extrabold`}
                />
                <textarea
                  rows={5}
                  value={data.whenToCheckIn.body}
                  onChange={(e) =>
                    onUpdateData((prev) => ({
                      ...prev,
                      whenToCheckIn: { ...prev.whenToCheckIn, body: e.target.value },
                    }))
                  }
                  className={`${inputBaseClass} text-sm leading-relaxed`}
                />
              </div>
            ) : (
              <>
                <h3 className="text-2xl font-extrabold text-[#241F1B] mb-3">
                  {data.whenToCheckIn.title}
                </h3>
                <p className={`${proseSize} text-[#463B32]`}>
                  {renderFormattedText(data.whenToCheckIn.body)}
                </p>
              </>
            )}
          </div>
        </div>
      </section>

      {/* ==================== SECTION 3: LOCAL COMMUNITY RESOURCES ==================== */}
      <section id="community" className="scroll-mt-24 pt-12 border-t border-[#E6DDD0]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start mb-10">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold text-[#6B6056] mb-2">
              03 · Eglinton &amp; Jane Neighbourhood
            </p>
            {isEditing ? (
              <div className="space-y-3 max-w-2xl">
                <input
                  type="text"
                  value={data.communityHeading}
                  onChange={(e) =>
                    onUpdateData((prev) => ({ ...prev, communityHeading: e.target.value }))
                  }
                  className={`${inputBaseClass} text-2xl font-extrabold`}
                />
                <textarea
                  rows={2}
                  value={data.communityIntro}
                  onChange={(e) =>
                    onUpdateData((prev) => ({ ...prev, communityIntro: e.target.value }))
                  }
                  className={`${inputBaseClass} text-sm`}
                />
              </div>
            ) : (
              <>
                <h2 className="text-3xl sm:text-[2.1rem] font-extrabold text-[#241F1B] tracking-tight mb-3 text-balance">
                  {data.communityHeading}
                </h2>
                <p className={`${proseSize} text-[#524940] max-w-2xl`}>
                  {renderFormattedText(data.communityIntro)}
                </p>
              </>
            )}

            {!isEditing && (
              <div
                className="inline-flex flex-wrap items-center gap-1 p-1 mt-6 rounded-xl bg-[#EBE3D6]/55 backdrop-blur-sm border border-white/65"
                role="tablist"
                aria-label="Filter community programs"
              >
                {[
                  { id: 'all', label: 'All Programs' },
                  { id: 'speech', label: 'Speech Support' },
                  { id: 'drop-in', label: 'Drop-In Play' },
                  { id: 'young-parents', label: 'Young Parents' },
                ].map((tab) => {
                  const active = resourceFilter === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setResourceFilter(tab.id as ResourceFilter)}
                      className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2C5E53] ${
                        active
                          ? 'bg-white/88 text-[#241F1B] shadow-xs'
                          : 'text-[#5E544B] hover:text-[#241F1B]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <div className="lg:col-span-5 space-y-2">
            <CozyImage
              src={NEWSLETTER_IMAGES.communityPlay}
              alt="Educators reading a picture book aloud to young children and families during a bilingual community library storytime"
              caption={isEditing ? undefined : data.captions.communityPlay}
              credit={renderPhotoCredit(PHOTO_CREDITS.communityPlay)}
              fallbackTitle="Community bilingual storytime"
              imgClassName="aspect-[4/3]"
            />
            {isEditing && (
              <div>
                <label className="block text-[11px] font-bold text-[#6B6056] mb-1">
                  Illustration Caption
                </label>
                <input
                  type="text"
                  value={data.captions.communityPlay}
                  onChange={(e) =>
                    onUpdateData((prev) => ({
                      ...prev,
                      captions: { ...prev.captions, communityPlay: e.target.value },
                    }))
                  }
                  className={`${inputBaseClass} text-xs italic`}
                />
              </div>
            )}
          </div>
        </div>

        {/* Resource Cards */}
        <div className="grid grid-cols-1 gap-5">
          {filteredResources.map((res, idx) => (
            <article
              key={res.id}
              className="rounded-2xl bg-white/62 backdrop-blur-md border border-white/80 ring-1 ring-[#E5DDD0]/60 shadow-[0_6px_24px_rgba(44,38,33,0.03)] p-6 md:p-7"
            >
              {isEditing ? (
                <div className="space-y-3.5">
                  <div className="text-xs font-extrabold text-[#A8532C]">
                    Program {String(idx + 1).padStart(2, '0')}
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-bold text-[#6B6056] mb-1">
                        Program Name
                      </label>
                      <input
                        type="text"
                        value={res.name}
                        onChange={(e) =>
                          onUpdateData((prev) => ({
                            ...prev,
                            communityResources: prev.communityResources.map((r) =>
                              r.id === res.id ? { ...r, name: e.target.value } : r
                            ),
                          }))
                        }
                        className={`${inputBaseClass} text-sm font-bold`}
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-[#6B6056] mb-1">
                        Highlight Note (optional)
                      </label>
                      <input
                        type="text"
                        value={res.highlight}
                        onChange={(e) =>
                          onUpdateData((prev) => ({
                            ...prev,
                            communityResources: prev.communityResources.map((r) =>
                              r.id === res.id ? { ...r, highlight: e.target.value } : r
                            ),
                          }))
                        }
                        className={`${inputBaseClass} text-sm`}
                        placeholder="e.g., Dinner and TTC tickets are provided!"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-[#6B6056] mb-1">
                      Description
                    </label>
                    <textarea
                      rows={2}
                      value={res.description}
                      onChange={(e) =>
                        onUpdateData((prev) => ({
                          ...prev,
                          communityResources: prev.communityResources.map((r) =>
                            r.id === res.id ? { ...r, description: e.target.value } : r
                          ),
                        }))
                      }
                      className={`${inputBaseClass} text-sm`}
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-bold text-[#6B6056] mb-1">
                        Location (optional)
                      </label>
                      <input
                        type="text"
                        value={res.location}
                        onChange={(e) =>
                          onUpdateData((prev) => ({
                            ...prev,
                            communityResources: prev.communityResources.map((r) =>
                              r.id === res.id ? { ...r, location: e.target.value } : r
                            ),
                          }))
                        }
                        className={`${inputBaseClass} text-sm`}
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-[#6B6056] mb-1">
                        Schedule (optional)
                      </label>
                      <input
                        type="text"
                        value={res.schedule}
                        onChange={(e) =>
                          onUpdateData((prev) => ({
                            ...prev,
                            communityResources: prev.communityResources.map((r) =>
                              r.id === res.id ? { ...r, schedule: e.target.value } : r
                            ),
                          }))
                        }
                        className={`${inputBaseClass} text-sm`}
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-[#6B6056] mb-1">
                        Phone
                      </label>
                      <input
                        type="text"
                        value={res.phone}
                        onChange={(e) =>
                          onUpdateData((prev) => ({
                            ...prev,
                            communityResources: prev.communityResources.map((r) =>
                              r.id === res.id
                                ? { ...r, phone: e.target.value, phoneDisplay: e.target.value }
                                : r
                            ),
                          }))
                        }
                        className={`${inputBaseClass} text-sm`}
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-[#6B6056] mb-1">
                        Website Label
                      </label>
                      <input
                        type="text"
                        value={res.website}
                        onChange={(e) =>
                          onUpdateData((prev) => ({
                            ...prev,
                            communityResources: prev.communityResources.map((r) =>
                              r.id === res.id ? { ...r, website: e.target.value } : r
                            ),
                          }))
                        }
                        className={`${inputBaseClass} text-sm`}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-[#6B6056] mb-1">
                      How to Access
                    </label>
                    <textarea
                      rows={2}
                      value={res.howToAccess}
                      onChange={(e) =>
                        onUpdateData((prev) => ({
                          ...prev,
                          communityResources: prev.communityResources.map((r) =>
                            r.id === res.id ? { ...r, howToAccess: e.target.value } : r
                          ),
                        }))
                      }
                      className={`${inputBaseClass} text-sm`}
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-bold text-[#6B6056] mb-1">
                        Cost
                      </label>
                      <input
                        type="text"
                        value={res.cost}
                        onChange={(e) =>
                          onUpdateData((prev) => ({
                            ...prev,
                            communityResources: prev.communityResources.map((r) =>
                              r.id === res.id ? { ...r, cost: e.target.value } : r
                            ),
                          }))
                        }
                        className={`${inputBaseClass} text-sm`}
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-[#6B6056] mb-1">
                        Languages
                      </label>
                      <input
                        type="text"
                        value={res.languages}
                        onChange={(e) =>
                          onUpdateData((prev) => ({
                            ...prev,
                            communityResources: prev.communityResources.map((r) =>
                              r.id === res.id ? { ...r, languages: e.target.value } : r
                            ),
                          }))
                        }
                        className={`${inputBaseClass} text-sm`}
                      />
                    </div>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
                  <div className="max-w-3xl">
                    <p className="text-xs font-semibold text-[#6B6056] flex flex-wrap items-center gap-2 mb-1.5">
                      <span className="tabular-nums font-extrabold text-[#A8532C]">
                        Program {res.number}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{res.categoryLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-bold text-[#2C5E53]">{res.cost}</span>
                    </p>

                    <h3 className="text-xl sm:text-2xl font-extrabold text-[#241F1B] mb-2.5">
                      {res.name}
                    </h3>

                    <p className={`${proseSize} text-[#3B332C] mb-4`}>
                      {renderFormattedText(res.description)}{' '}
                      {res.highlight && (
                        <strong className="font-bold text-[#241F1B]">{res.highlight}</strong>
                      )}
                    </p>

                    <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3 text-sm pt-4 border-t border-[#EFE8DC]">
                      {res.location && (
                        <div>
                          <dt className="text-xs font-bold text-[#6B6056] mb-0.5">Location</dt>
                          <dd className="text-[#2C2621]">
                            {res.location}
                            {res.schedule ? ` - ${res.schedule}` : ''}
                          </dd>
                        </div>
                      )}
                      <div>
                        <dt className="text-xs font-bold text-[#6B6056] mb-0.5">How to Access</dt>
                        <dd className="text-[#2C2621] leading-relaxed">
                          {renderFormattedText(res.howToAccess)}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs font-bold text-[#6B6056] mb-0.5">Languages</dt>
                        <dd className="text-[#2C2621]">{res.languages}</dd>
                      </div>
                    </dl>
                  </div>

                  {/* Quick Utility Actions */}
                  <div className="flex flex-wrap lg:flex-col gap-2.5 shrink-0 lg:min-w-[190px]">
                    {res.phone && (
                      <button
                        type="button"
                        onClick={() => handleCopy(res.phone, `phone-${res.id}`)}
                        className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#2C5E53] text-[#FFFFFF] text-xs font-bold hover:bg-[#234C43] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2C5E53]"
                      >
                        {copiedKey === `phone-${res.id}` ? (
                          <>
                            <Check className="w-3.5 h-3.5" aria-hidden="true" />
                            Copied {res.phone}
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                            Copy {res.phone}
                          </>
                        )}
                      </button>
                    )}

                    {res.location && (
                      <button
                        type="button"
                        onClick={() => handleCopy(res.location, `addr-${res.id}`)}
                        className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#F5EFE6] text-[#2C2621] border border-[#E5DDD0] text-xs font-bold hover:bg-[#EBE2D4] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2C5E53]"
                      >
                        {copiedKey === `addr-${res.id}` ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-[#2C5E53]" aria-hidden="true" />
                            Address Copied
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                            Copy Address
                          </>
                        )}
                      </button>
                    )}

                    {res.websiteUrl && (
                      <a
                        href={res.websiteUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white/70 backdrop-blur-sm text-[#2C5E53] border border-[#D4E2DB]/85 text-xs font-bold hover:bg-white/92 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2C5E53]"
                      >
                        <span>{res.website}</span>
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              )}
            </article>
          ))}
        </div>

        {/* Further Information Directory */}
        <div className="mt-12 pt-10 border-t border-[#E6DDD0]">
          <h3 className="text-2xl font-extrabold text-[#241F1B] mb-2">
            {data.furtherInfoHeading}
          </h3>
          <p className="text-sm text-[#5E544B] mb-6">
            Trusted Canadian speech, literacy, and early childhood guides to explore at home.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {data.furtherInfoLinks.map((item) =>
              isEditing ? (
                <div
                  key={item.id}
                  className="rounded-2xl bg-white/62 backdrop-blur-md border border-white/80 ring-1 ring-[#E5DDD0]/60 p-5 space-y-2.5"
                >
                  <div>
                    <label className="block text-[11px] font-bold text-[#6B6056] mb-1">
                      Resource Name
                    </label>
                    <input
                      type="text"
                      value={item.name}
                      onChange={(e) =>
                        onUpdateData((prev) => ({
                          ...prev,
                          furtherInfoLinks: prev.furtherInfoLinks.map((l) =>
                            l.id === item.id ? { ...l, name: e.target.value } : l
                          ),
                        }))
                      }
                      className={`${inputBaseClass} text-sm font-bold`}
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-[#6B6056] mb-1">
                      Domain Label
                    </label>
                    <input
                      type="text"
                      value={item.domain}
                      onChange={(e) =>
                        onUpdateData((prev) => ({
                          ...prev,
                          furtherInfoLinks: prev.furtherInfoLinks.map((l) =>
                            l.id === item.id ? { ...l, domain: e.target.value } : l
                          ),
                        }))
                      }
                      className={`${inputBaseClass} text-xs`}
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-[#6B6056] mb-1">
                      Description
                    </label>
                    <textarea
                      rows={3}
                      value={item.description}
                      onChange={(e) =>
                        onUpdateData((prev) => ({
                          ...prev,
                          furtherInfoLinks: prev.furtherInfoLinks.map((l) =>
                            l.id === item.id ? { ...l, description: e.target.value } : l
                          ),
                        }))
                      }
                      className={`${inputBaseClass} text-xs`}
                    />
                  </div>
                </div>
              ) : (
                <a
                  key={item.id}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group rounded-2xl bg-white/62 backdrop-blur-md border border-white/80 ring-1 ring-[#E5DDD0]/60 shadow-[0_6px_24px_rgba(44,38,33,0.03)] p-6 hover:bg-white/82 hover:ring-[#2C5E53]/50 transition-colors flex flex-col justify-between gap-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2C5E53]"
                >
                  <div>
                    <h4 className="text-lg font-extrabold text-[#241F1B] group-hover:text-[#2C5E53] transition-colors mb-2">
                      {item.name}
                    </h4>
                    <p className="text-sm leading-relaxed text-[#524940]">{item.description}</p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#2C5E53]">
                    {item.domain}
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </a>
              )
            )}
          </div>
        </div>
      </section>

      {/* ==================== SECTION 4: APA REFERENCES ==================== */}
      <section id="references" className="scroll-mt-24 pt-12 border-t border-[#E6DDD0]">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#241F1B] tracking-tight">
              References
            </h2>
          </div>

          {isEditing ? (
            <button
              type="button"
              onClick={() =>
                onUpdateData((prev) => ({
                  ...prev,
                  references: [
                    ...prev.references,
                    {
                      id: `ref-${Date.now()}`,
                      citation: 'Author, A. A. (Year). *Title of work*. Publisher.',
                      url: 'https://example.org',
                    },
                  ],
                }))
              }
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#2C5E53] text-[#FFFFFF] text-xs font-bold hover:bg-[#234C43] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" aria-hidden="true" />
              Add Reference
            </button>
          ) : (
            <button
              type="button"
              onClick={() =>
                handleCopy(
                  data.references
                    .map((ref) => `${stripFormatting(ref.citation)} ${ref.url}`.trim())
                    .join('\n\n'),
                  'apa-all'
                )
              }
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/65 backdrop-blur-sm text-[#2C2621] border border-[#E2D8C8]/80 text-xs font-bold hover:bg-white/90 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2C5E53]"
            >
              {copiedKey === 'apa-all' ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#2C5E53]" aria-hidden="true" />
                  Citations Copied
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  Copy All APA References
                </>
              )}
            </button>
          )}
        </div>

        <div className="rounded-2xl bg-white/62 backdrop-blur-md border border-white/80 ring-1 ring-[#E5DDD0]/60 shadow-[0_6px_24px_rgba(44,38,33,0.03)] p-6 md:p-8 space-y-4">
          {data.references.map((ref) =>
            isEditing ? (
              <div
                key={ref.id}
                className="rounded-xl bg-[#FAF7F2]/68 backdrop-blur-sm border border-[#E6DDD0]/75 p-4 space-y-2.5"
              >
                <div className="flex items-start gap-2">
                  <div className="flex-1 space-y-2">
                    <textarea
                      rows={2}
                      value={ref.citation}
                      onChange={(e) =>
                        onUpdateData((prev) => ({
                          ...prev,
                          references: prev.references.map((r) =>
                            r.id === ref.id ? { ...r, citation: e.target.value } : r
                          ),
                        }))
                      }
                      className={`${inputBaseClass} text-sm`}
                      placeholder="Citation text (use *italics* for book or journal titles)"
                    />
                    <input
                      type="url"
                      value={ref.url}
                      onChange={(e) =>
                        onUpdateData((prev) => ({
                          ...prev,
                          references: prev.references.map((r) =>
                            r.id === ref.id ? { ...r, url: e.target.value } : r
                          ),
                        }))
                      }
                      className={`${inputBaseClass} text-xs`}
                      placeholder="https://..."
                    />
                  </div>
                  {data.references.length > 1 && (
                    <button
                      type="button"
                      aria-label="Remove reference"
                      onClick={() =>
                        onUpdateData((prev) => ({
                          ...prev,
                          references: prev.references.filter((r) => r.id !== ref.id),
                        }))
                      }
                      className="p-2 rounded-lg text-[#7D7267] hover:text-[#9E3B24] hover:bg-[#FAF2E8] transition-colors cursor-pointer shrink-0"
                    >
                      <Trash2 className="w-4 h-4" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </div>
            ) : (
              <p
                key={ref.id}
                className="apa-hanging text-sm leading-relaxed text-[#463E37] break-words"
              >
                {renderFormattedText(ref.citation)}{' '}
                {ref.url && (
                  <a
                    href={ref.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#2C5E53] underline underline-offset-2 hover:text-[#1D423A]"
                  >
                    {ref.url}
                  </a>
                )}
              </p>
            )
          )}
        </div>
      </section>
    </div>
  );
}
