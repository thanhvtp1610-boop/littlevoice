import { useState, type ReactNode } from 'react';
import { Check, Copy, ExternalLink } from 'lucide-react';
import {
  NEWSLETTER_IMAGES,
  PHOTO_CREDITS,
  type CommunityResource,
  type NewsletterData,
  type PhotoCredit,
} from '../data/newsletterContent';
import { CozyImage } from './CozyImage';
import { EditableText } from './EditableText';

type ResourceFilter = 'all' | CommunityResource['category'];

interface ReadingGuideProps {
  data: NewsletterData;
  comfortText: boolean;
  onUpdateData: (updater: (prev: NewsletterData) => NewsletterData) => void;
}

function renderPhotoCredit(credit: PhotoCredit): ReactNode {
  return (
    <>
      Photo: {credit.author} ({credit.date}).{' '}
      <em className="italic">{credit.title}</em> [Photograph].{' '}
      <a
        href={credit.sourceUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="text-[#8E5B3E] underline underline-offset-2 hover:text-[#6E432A]"
      >
        {credit.sourceName}
      </a>
      . Licensed under{' '}
      <a
        href={credit.licenseUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="text-[#8E5B3E] underline underline-offset-2 hover:text-[#6E432A]"
      >
        {credit.licenseName}
      </a>
      .
    </>
  );
}

export function ReadingGuide({ data, comfortText, onUpdateData }: ReadingGuideProps) {
  const [selectedWordId, setSelectedWordId] = useState<string>(
    data.earlyWordExamples[0]?.id ?? ''
  );
  const [resourceFilter, setResourceFilter] = useState<ResourceFilter>('all');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const activeWordExample =
    data.earlyWordExamples.find((item) => item.id === selectedWordId) ??
    data.earlyWordExamples[0];

  const filteredResources =
    resourceFilter === 'all'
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
      {/* ==================== HERO SPREAD ==================== */}
      <section className="pt-8 md:pt-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Editorial Intro Column */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-6">
            <div>
              <p className="text-xs font-semibold tracking-wide text-[#7A6557] flex flex-wrap items-center gap-x-2 gap-y-1">
                <EditableText
                  as="span"
                  singleLine
                  ariaLabel="Community name"
                  value={data.meta.community}
                  onChange={(val) =>
                    onUpdateData((prev) => ({
                      ...prev,
                      meta: { ...prev.meta, community: val },
                    }))
                  }
                />
                <span aria-hidden="true">·</span>
                <EditableText
                  as="span"
                  singleLine
                  ariaLabel="Age range"
                  value={data.meta.ageRange}
                  onChange={(val) =>
                    onUpdateData((prev) => ({
                      ...prev,
                      meta: { ...prev.meta, ageRange: val },
                    }))
                  }
                />
              </p>

              <EditableText
                as="h1"
                singleLine
                ariaLabel="Main title"
                value={data.meta.title}
                onChange={(val) =>
                  onUpdateData((prev) => ({
                    ...prev,
                    meta: { ...prev.meta, title: val },
                  }))
                }
                className="text-4xl sm:text-5xl lg:text-[3.35rem] font-extrabold tracking-tight text-[#3A2B22] leading-[1.1] mt-4 text-balance"
              />
              <EditableText
                as="p"
                singleLine
                ariaLabel="Subtitle"
                value={data.meta.subtitle}
                onChange={(val) =>
                  onUpdateData((prev) => ({
                    ...prev,
                    meta: { ...prev.meta, subtitle: val },
                  }))
                }
                className="text-xl sm:text-2xl text-[#9A6B4A] font-bold mt-3 text-balance"
              />
            </div>

            {/* Warm Educator Welcome Note */}
            <div className="rounded-2xl bg-[#FBF1DF]/68 backdrop-blur-md border border-white/80 ring-1 ring-[#EAD3B0]/75 shadow-[0_6px_24px_rgba(92,64,45,0.035)] p-6 md:p-7">
              <EditableText
                as="p"
                singleLine
                ariaLabel="Welcome heading"
                value={data.meta.welcomeLead}
                onChange={(val) =>
                  onUpdateData((prev) => ({
                    ...prev,
                    meta: { ...prev.meta, welcomeLead: val },
                  }))
                }
                className="text-base font-bold text-[#8A5A3B] mb-2"
              />
              <EditableText
                as="p"
                formatted
                ariaLabel="Welcome message"
                value={data.meta.welcomeBody}
                onChange={(val) =>
                  onUpdateData((prev) => ({
                    ...prev,
                    meta: { ...prev.meta, welcomeBody: val },
                  }))
                }
                className={`${proseSize} text-[#4E3E33] italic`}
              />
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <a
                href="#daily-tips"
                className="inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-[#9A6B4A] text-[#FFFFFF] text-sm font-bold hover:bg-[#83583B] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A6B4A]"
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
              caption={
                <EditableText
                  as="span"
                  singleLine
                  ariaLabel="Hero photo caption"
                  value={data.captions.readingHero}
                  onChange={(val) =>
                    onUpdateData((prev) => ({
                      ...prev,
                      captions: { ...prev.captions, readingHero: val },
                    }))
                  }
                />
              }
              credit={renderPhotoCredit(PHOTO_CREDITS.readingHero)}
              fallbackTitle="Reading face-to-face together"
              className="w-full flex flex-col flex-1"
              imgClassName="aspect-[4/3] lg:h-full lg:min-h-[380px]"
            />
          </div>
        </div>
      </section>

      {/* ==================== SECTION 1: DEVELOPMENTAL BACKGROUND ==================== */}
      <section id="development" className="scroll-mt-24 pt-12 border-t border-[#E8D9C7]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Narrative Column (7 cols) */}
          <div className="lg:col-span-7 max-w-2xl">
            <p className="text-xs font-semibold text-[#7A6557] mb-2">
              01 · Understanding Early Language
            </p>
            <EditableText
              as="h2"
              singleLine
              ariaLabel="Developmental Background heading"
              value={data.developmentalHeading}
              onChange={(val) =>
                onUpdateData((prev) => ({
                  ...prev,
                  developmentalHeading: val,
                }))
              }
              className="text-3xl sm:text-[2.1rem] font-extrabold text-[#3A2B22] tracking-tight mb-6 text-balance"
            />

            <div className={`space-y-5 text-[#4E3E33] ${proseSize}`}>
              {data.developmentalParagraphs.map((paragraph, pIdx) => (
                <EditableText
                  key={pIdx}
                  as="p"
                  formatted
                  ariaLabel={`Developmental paragraph ${pIdx + 1}`}
                  value={paragraph}
                  onChange={(val) =>
                    onUpdateData((prev) => ({
                      ...prev,
                      developmentalParagraphs: prev.developmentalParagraphs.map((p, idx) =>
                        idx === pIdx ? val : p
                      ),
                    }))
                  }
                />
              ))}
            </div>
          </div>

          {/* Right Margin Callout & Interactive Word Explorer (5 cols) */}
          <aside className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl bg-[#FBECEF]/70 backdrop-blur-md border border-white/80 ring-1 ring-[#EED0D6]/80 shadow-[0_6px_24px_rgba(92,64,45,0.035)] p-6 md:p-7">
              <EditableText
                as="h3"
                singleLine
                ariaLabel="Did You Know heading"
                value={data.didYouKnow.title}
                onChange={(val) =>
                  onUpdateData((prev) => ({
                    ...prev,
                    didYouKnow: { ...prev.didYouKnow, title: val },
                  }))
                }
                className="text-xl font-extrabold text-[#8A4B56] mb-3"
              />
              <EditableText
                as="p"
                formatted
                ariaLabel="Did You Know text"
                value={data.didYouKnow.body}
                onChange={(val) =>
                  onUpdateData((prev) => ({
                    ...prev,
                    didYouKnow: { ...prev.didYouKnow, body: val },
                  }))
                }
                className="text-[15.5px] leading-[1.68] text-[#4E3E33]"
              />
            </div>

            {/* Interactive Early Communication Examples */}
            {activeWordExample && (
              <div className="rounded-2xl bg-white/62 backdrop-blur-md border border-white/80 ring-1 ring-[#E9DCCB]/65 shadow-[0_6px_24px_rgba(92,64,45,0.035)] p-6">
                <h3 className="text-lg font-extrabold text-[#3A2B22] mb-1">
                  What Early Talking Looks Like
                </h3>
                <p className="text-sm text-[#7A6557] mb-4">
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
                        className={`px-3.5 py-2.5 rounded-xl text-left text-xs font-bold transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A6B4A] ${
                          isActive
                            ? 'bg-[#9A6B4A] text-[#FFFFFF]'
                            : 'bg-[#F6EDE1]/85 text-[#4E3E33] hover:bg-[#EFE0CE]'
                        }`}
                      >
                        <span className="block truncate">{example.soundOrGesture}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="rounded-xl bg-[#FCF8F2]/75 backdrop-blur-sm border border-[#EDE0D0]/80 p-4">
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <EditableText
                      as="span"
                      singleLine
                      ariaLabel="Example meaning"
                      value={activeWordExample.meaning}
                      onChange={(val) =>
                        onUpdateData((prev) => ({
                          ...prev,
                          earlyWordExamples: prev.earlyWordExamples.map((ex) =>
                            ex.id === activeWordExample.id ? { ...ex, meaning: val } : ex
                          ),
                        }))
                      }
                      className="text-base font-bold text-[#8E5B3E]"
                    />
                    <EditableText
                      as="span"
                      singleLine
                      ariaLabel="Example source"
                      value={activeWordExample.source}
                      onChange={(val) =>
                        onUpdateData((prev) => ({
                          ...prev,
                          earlyWordExamples: prev.earlyWordExamples.map((ex) =>
                            ex.id === activeWordExample.id ? { ...ex, source: val } : ex
                          ),
                        }))
                      }
                      className="text-xs font-semibold text-[#7A6557] whitespace-nowrap shrink-0"
                    />
                  </div>
                  <EditableText
                    as="p"
                    formatted
                    ariaLabel="Example explanation"
                    value={activeWordExample.whyItCounts}
                    onChange={(val) =>
                      onUpdateData((prev) => ({
                        ...prev,
                        earlyWordExamples: prev.earlyWordExamples.map((ex) =>
                          ex.id === activeWordExample.id ? { ...ex, whyItCounts: val } : ex
                        ),
                      }))
                    }
                    className="text-sm leading-relaxed text-[#4E3E33]"
                  />
                </div>
              </div>
            )}
          </aside>
        </div>
      </section>

      {/* ==================== SECTION 2: TIPS & STRATEGIES ==================== */}
      <section id="daily-tips" className="scroll-mt-24 pt-12 border-t border-[#E8D9C7]">
        <div className="mb-8 max-w-2xl">
          <p className="text-xs font-semibold text-[#7A6557] mb-2">
            02 · Everyday Play &amp; Routines
          </p>
          <EditableText
            as="h2"
            singleLine
            ariaLabel="Daily tips heading"
            value={data.tipsHeading}
            onChange={(val) =>
              onUpdateData((prev) => ({
                ...prev,
                tipsHeading: val,
              }))
            }
            className="text-3xl sm:text-[2.1rem] font-extrabold text-[#3A2B22] tracking-tight text-balance"
          />
        </div>

        {/* 5 Strategy Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {data.tips.map((tip, index) => {
            const isLastOdd =
              index === data.tips.length - 1 && data.tips.length % 2 === 1;

            return (
              <article
                key={tip.id}
                className={`rounded-2xl border backdrop-blur-md p-6 md:p-7 flex flex-col justify-between transition-colors shadow-[0_6px_24px_rgba(92,64,45,0.035)] bg-white/62 border-white/80 ring-1 ring-[#E9DCCB]/65 ${
                  isLastOdd ? 'md:col-span-2' : ''
                }`}
              >
                <div>
                  <div className="mb-3">
                    <span className="text-sm font-extrabold text-[#B06572] tabular-nums">
                      Tip {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>

                  <EditableText
                    as="h3"
                    singleLine
                    ariaLabel={`Tip ${index + 1} title`}
                    value={tip.title}
                    onChange={(val) =>
                      onUpdateData((prev) => ({
                        ...prev,
                        tips: prev.tips.map((t) => (t.id === tip.id ? { ...t, title: val } : t)),
                      }))
                    }
                    className="text-xl font-extrabold text-[#3A2B22] mb-2"
                  />
                  <EditableText
                    as="p"
                    formatted
                    ariaLabel={`Tip ${index + 1} lead`}
                    value={tip.lead}
                    onChange={(val) =>
                      onUpdateData((prev) => ({
                        ...prev,
                        tips: prev.tips.map((t) => (t.id === tip.id ? { ...t, lead: val } : t)),
                      }))
                    }
                    className={`${proseSize} text-[#5C4A3E] mb-4`}
                  />

                  <ul
                    className={`space-y-2.5 text-[#4E3E33] list-disc pl-5 ${
                      comfortText
                        ? 'text-[16.5px] leading-[1.7]'
                        : 'text-[15.2px] leading-[1.65]'
                    }`}
                  >
                    {tip.bullets.map((bullet, bIdx) => (
                      <li key={bIdx}>
                        <EditableText
                          as="span"
                          formatted
                          ariaLabel={`Tip ${index + 1} bullet ${bIdx + 1}`}
                          value={bullet}
                          onChange={(val) =>
                            onUpdateData((prev) => ({
                              ...prev,
                              tips: prev.tips.map((t) =>
                                t.id === tip.id
                                  ? {
                                      ...t,
                                      bullets: t.bullets.map((b, i) => (i === bIdx ? val : b)),
                                    }
                                  : t
                              ),
                            }))
                          }
                        />
                      </li>
                    ))}
                  </ul>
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
              caption={
                <EditableText
                  as="span"
                  singleLine
                  ariaLabel="Family photo caption"
                  value={data.captions.familyCircle}
                  onChange={(val) =>
                    onUpdateData((prev) => ({
                      ...prev,
                      captions: { ...prev.captions, familyCircle: val },
                    }))
                  }
                />
              }
              credit={renderPhotoCredit(PHOTO_CREDITS.familyCircle)}
              fallbackTitle="Multigenerational family together"
              className="w-full flex flex-col flex-1"
              imgClassName="aspect-[16/10] object-top lg:h-full"
            />
          </div>

          <div className="lg:col-span-5 rounded-2xl bg-[#FBF1DF]/68 backdrop-blur-md border border-white/80 ring-1 ring-[#EAD3B0]/75 shadow-[0_6px_24px_rgba(92,64,45,0.035)] p-7 flex flex-col justify-center">
            <p className="text-xs font-bold text-[#B06572] mb-2">Gentle Guidance</p>
            <EditableText
              as="h3"
              singleLine
              ariaLabel="When to Check In heading"
              value={data.whenToCheckIn.title}
              onChange={(val) =>
                onUpdateData((prev) => ({
                  ...prev,
                  whenToCheckIn: { ...prev.whenToCheckIn, title: val },
                }))
              }
              className="text-2xl font-extrabold text-[#3A2B22] mb-3"
            />
            <EditableText
              as="p"
              formatted
              ariaLabel="When to Check In body"
              value={data.whenToCheckIn.body}
              onChange={(val) =>
                onUpdateData((prev) => ({
                  ...prev,
                  whenToCheckIn: { ...prev.whenToCheckIn, body: val },
                }))
              }
              className={`${proseSize} text-[#4E3E33]`}
            />
          </div>
        </div>
      </section>

      {/* ==================== SECTION 3: LOCAL COMMUNITY RESOURCES ==================== */}
      <section id="community" className="scroll-mt-24 pt-12 border-t border-[#E8D9C7]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start mb-10">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold text-[#7A6557] mb-2">
              03 · Eglinton &amp; Jane Neighbourhood
            </p>
            <EditableText
              as="h2"
              singleLine
              ariaLabel="Community section heading"
              value={data.communityHeading}
              onChange={(val) =>
                onUpdateData((prev) => ({
                  ...prev,
                  communityHeading: val,
                }))
              }
              className="text-3xl sm:text-[2.1rem] font-extrabold text-[#3A2B22] tracking-tight mb-3 text-balance"
            />
            <EditableText
              as="p"
              formatted
              ariaLabel="Community intro"
              value={data.communityIntro}
              onChange={(val) =>
                onUpdateData((prev) => ({
                  ...prev,
                  communityIntro: val,
                }))
              }
              className={`${proseSize} text-[#5C4A3E] max-w-2xl`}
            />

            <div
              className="inline-flex flex-wrap items-center gap-1 p-1 mt-6 rounded-xl bg-[#EFE4D6]/60 backdrop-blur-sm border border-white/65"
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
                    className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A6B4A] ${
                      active
                        ? 'bg-white/90 text-[#3A2B22] shadow-xs'
                        : 'text-[#755E4E] hover:text-[#3A2B22]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-5 space-y-2">
            <CozyImage
              src={NEWSLETTER_IMAGES.communityPlay}
              alt="Educators reading a picture book aloud to young children and families during a bilingual community library storytime"
              caption={
                <EditableText
                  as="span"
                  singleLine
                  ariaLabel="Community photo caption"
                  value={data.captions.communityPlay}
                  onChange={(val) =>
                    onUpdateData((prev) => ({
                      ...prev,
                      captions: { ...prev.captions, communityPlay: val },
                    }))
                  }
                />
              }
              credit={renderPhotoCredit(PHOTO_CREDITS.communityPlay)}
              fallbackTitle="Community bilingual storytime"
              imgClassName="aspect-[4/3]"
            />
          </div>
        </div>

        {/* Resource Cards */}
        <div className="grid grid-cols-1 gap-5">
          {filteredResources.map((res) => (
            <article
              key={res.id}
              className="rounded-2xl bg-white/62 backdrop-blur-md border border-white/80 ring-1 ring-[#E9DCCB]/65 shadow-[0_6px_24px_rgba(92,64,45,0.035)] p-6 md:p-7"
            >
              <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
                <div className="max-w-3xl">
                  <p className="text-xs font-semibold text-[#7A6557] flex flex-wrap items-center gap-2 mb-1.5">
                    <span className="tabular-nums font-extrabold text-[#B06572]">
                      Program {res.number}
                    </span>
                    <span aria-hidden="true">·</span>
                    <EditableText
                      as="span"
                      singleLine
                      ariaLabel="Program category"
                      value={res.categoryLabel}
                      onChange={(val) =>
                        onUpdateData((prev) => ({
                          ...prev,
                          communityResources: prev.communityResources.map((r) =>
                            r.id === res.id ? { ...r, categoryLabel: val } : r
                          ),
                        }))
                      }
                    />
                    <span aria-hidden="true">·</span>
                    <EditableText
                      as="span"
                      singleLine
                      ariaLabel="Program cost"
                      value={res.cost}
                      onChange={(val) =>
                        onUpdateData((prev) => ({
                          ...prev,
                          communityResources: prev.communityResources.map((r) =>
                            r.id === res.id ? { ...r, cost: val } : r
                          ),
                        }))
                      }
                      className="font-bold text-[#8E5B3E]"
                    />
                  </p>

                  <EditableText
                    as="h3"
                    singleLine
                    ariaLabel="Program name"
                    value={res.name}
                    onChange={(val) =>
                      onUpdateData((prev) => ({
                        ...prev,
                        communityResources: prev.communityResources.map((r) =>
                          r.id === res.id ? { ...r, name: val } : r
                        ),
                      }))
                    }
                    className="text-xl sm:text-2xl font-extrabold text-[#3A2B22] mb-2.5"
                  />

                  <p className={`${proseSize} text-[#4E3E33] mb-4`}>
                    <EditableText
                      as="span"
                      formatted
                      ariaLabel="Program description"
                      value={res.description}
                      onChange={(val) =>
                        onUpdateData((prev) => ({
                          ...prev,
                          communityResources: prev.communityResources.map((r) =>
                            r.id === res.id ? { ...r, description: val } : r
                          ),
                        }))
                      }
                    />{' '}
                    {res.highlight && (
                      <EditableText
                        as="strong"
                        singleLine
                        ariaLabel="Program highlight"
                        value={res.highlight}
                        onChange={(val) =>
                          onUpdateData((prev) => ({
                            ...prev,
                            communityResources: prev.communityResources.map((r) =>
                              r.id === res.id ? { ...r, highlight: val } : r
                            ),
                          }))
                        }
                        className="font-bold text-[#3A2B22]"
                      />
                    )}
                  </p>

                  <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3 text-sm pt-4 border-t border-[#EFE4D6]">
                    {res.location && (
                      <div>
                        <dt className="text-xs font-bold text-[#7A6557] mb-0.5">Location</dt>
                        <dd className="text-[#3A2B22]">
                          <EditableText
                            as="span"
                            singleLine
                            ariaLabel="Program location"
                            value={res.location}
                            onChange={(val) =>
                              onUpdateData((prev) => ({
                                ...prev,
                                communityResources: prev.communityResources.map((r) =>
                                  r.id === res.id ? { ...r, location: val } : r
                                ),
                              }))
                            }
                          />
                          {res.schedule && (
                            <>
                              {' - '}
                              <EditableText
                                as="span"
                                singleLine
                                ariaLabel="Program schedule"
                                value={res.schedule}
                                onChange={(val) =>
                                  onUpdateData((prev) => ({
                                    ...prev,
                                    communityResources: prev.communityResources.map((r) =>
                                      r.id === res.id ? { ...r, schedule: val } : r
                                    ),
                                  }))
                                }
                              />
                            </>
                          )}
                        </dd>
                      </div>
                    )}
                    <div>
                      <dt className="text-xs font-bold text-[#7A6557] mb-0.5">How to Access</dt>
                      <dd className="text-[#3A2B22] leading-relaxed">
                        <EditableText
                          as="span"
                          formatted
                          ariaLabel="How to access program"
                          value={res.howToAccess}
                          onChange={(val) =>
                            onUpdateData((prev) => ({
                              ...prev,
                              communityResources: prev.communityResources.map((r) =>
                                r.id === res.id ? { ...r, howToAccess: val } : r
                              ),
                            }))
                          }
                        />
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs font-bold text-[#7A6557] mb-0.5">Languages</dt>
                      <dd className="text-[#3A2B22]">
                        <EditableText
                          as="span"
                          singleLine
                          ariaLabel="Program languages"
                          value={res.languages}
                          onChange={(val) =>
                            onUpdateData((prev) => ({
                              ...prev,
                              communityResources: prev.communityResources.map((r) =>
                                r.id === res.id ? { ...r, languages: val } : r
                              ),
                            }))
                          }
                        />
                      </dd>
                    </div>
                  </dl>
                </div>

                {/* Quick Utility Actions */}
                <div className="flex flex-wrap lg:flex-col gap-2.5 shrink-0 lg:min-w-[190px]">
                  {res.phone && (
                    <button
                      type="button"
                      onClick={() => handleCopy(res.phone, `phone-${res.id}`)}
                      className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#9A6B4A] text-[#FFFFFF] text-xs font-bold hover:bg-[#83583B] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A6B4A]"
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
                      className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#FBECEF]/80 text-[#6F3E48] border border-[#EED0D6] text-xs font-bold hover:bg-[#F7DFE4] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A6B4A]"
                    >
                      {copiedKey === `addr-${res.id}` ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#8E5B3E]" aria-hidden="true" />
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
                      className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white/72 backdrop-blur-sm text-[#8E5B3E] border border-[#E5D2BE]/90 text-xs font-bold hover:bg-white/95 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A6B4A]"
                    >
                      <span>{res.website}</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Further Information Directory */}
        <div className="mt-12 pt-10 border-t border-[#E8D9C7]">
          <EditableText
            as="h3"
            singleLine
            ariaLabel="Further information heading"
            value={data.furtherInfoHeading}
            onChange={(val) =>
              onUpdateData((prev) => ({
                ...prev,
                furtherInfoHeading: val,
              }))
            }
            className="text-2xl font-extrabold text-[#3A2B22] mb-2"
          />
          <p className="text-sm text-[#7A6557] mb-6">
            Trusted Canadian speech, literacy, and early childhood guides to explore at home.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {data.furtherInfoLinks.map((item) => (
              <div
                key={item.id}
                className="rounded-2xl bg-white/62 backdrop-blur-md border border-white/80 ring-1 ring-[#E9DCCB]/65 shadow-[0_6px_24px_rgba(92,64,45,0.035)] p-6 hover:bg-white/80 hover:ring-[#C99B7B]/65 transition-colors flex flex-col justify-between gap-4"
              >
                <div>
                  <EditableText
                    as="h4"
                    singleLine
                    ariaLabel="Further resource title"
                    value={item.name}
                    onChange={(val) =>
                      onUpdateData((prev) => ({
                        ...prev,
                        furtherInfoLinks: prev.furtherInfoLinks.map((l) =>
                          l.id === item.id ? { ...l, name: val } : l
                        ),
                      }))
                    }
                    className="text-lg font-extrabold text-[#3A2B22] mb-2"
                  />
                  <EditableText
                    as="p"
                    formatted
                    ariaLabel="Further resource description"
                    value={item.description}
                    onChange={(val) =>
                      onUpdateData((prev) => ({
                        ...prev,
                        furtherInfoLinks: prev.furtherInfoLinks.map((l) =>
                          l.id === item.id ? { ...l, description: val } : l
                        ),
                      }))
                    }
                    className="text-sm leading-relaxed text-[#5C4A3E]"
                  />
                </div>
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#9A6B4A] hover:text-[#7A5135] hover:underline underline-offset-2 w-fit"
                >
                  {item.domain}
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== SECTION 4: APA REFERENCES ==================== */}
      <section id="references" className="scroll-mt-24 pt-12 border-t border-[#E8D9C7]">
        <div className="mb-6">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#3A2B22] tracking-tight">
            References
          </h2>
        </div>

        <div className="rounded-2xl bg-white/62 backdrop-blur-md border border-white/80 ring-1 ring-[#E9DCCB]/65 shadow-[0_6px_24px_rgba(92,64,45,0.035)] p-6 md:p-8 space-y-4">
          {data.references.map((ref) => (
            <p
              key={ref.id}
              className="apa-hanging text-sm leading-relaxed text-[#4E3E33] break-words"
            >
              <EditableText
                as="span"
                formatted
                ariaLabel="APA citation"
                value={ref.citation}
                onChange={(val) =>
                  onUpdateData((prev) => ({
                    ...prev,
                    references: prev.references.map((r) =>
                      r.id === ref.id ? { ...r, citation: val } : r
                    ),
                  }))
                }
              />{' '}
              {ref.url && (
                <a
                  href={ref.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#8E5B3E] underline underline-offset-2 hover:text-[#6E432A]"
                >
                  {ref.url}
                </a>
              )}
            </p>
          ))}
        </div>
      </section>
    </div>
  );
}
