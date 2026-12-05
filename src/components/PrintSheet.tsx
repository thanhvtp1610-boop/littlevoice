import {
  NEWSLETTER_IMAGES,
  PHOTO_CREDITS,
  renderFormattedText,
  type NewsletterData,
} from '../data/newsletterContent';

interface PrintSheetProps {
  data: NewsletterData;
  isPreviewMode?: boolean;
}

export function PrintSheet({ data, isPreviewMode = false }: PrintSheetProps) {
  const pageOneTips = data.tips.slice(0, 4);
  const pageTwoTips = data.tips.slice(4);

  return (
    <div
      className={
        isPreviewMode
          ? 'flex flex-col items-center gap-8 py-4'
          : 'hidden print-only-container'
      }
    >
      {/* ==================== PAGE 1 ==================== */}
      <article
        className={`letter-sheet ${
          isPreviewMode
            ? 'rounded-xl border border-[#DDD3C3] shadow-[0_14px_40px_rgba(44,38,33,0.09)]'
            : ''
        }`}
      >
        {/* Cozy Editorial Masthead */}
        <header className="rounded-xl bg-gradient-to-br from-[#9A6B4A]/92 to-[#B58367]/88 text-[#FCF8F2] px-5 py-4 mb-3 flex items-center justify-between gap-4">
          <div>
            <h1 className="text-[22pt] font-extrabold tracking-tight leading-[1.08] text-[#FFFFFF]">
              {data.meta.title}
            </h1>
            <p className="text-[10.5pt] font-semibold text-[#FDE9EB] mt-1">
              {data.meta.subtitle}
              {data.meta.ageRange ? ` (${data.meta.ageRange})` : ''}
            </p>
          </div>
          <div className="rounded-lg bg-white/14 border border-white/30 px-3 py-2 text-right text-[7.8pt] leading-[1.35] shrink-0">
            <div className="font-bold text-[#FFFFFF]">{data.meta.edition}</div>
            <div className="text-[#FCF2E8]">{data.meta.community}</div>
            <div className="text-[#FCF2E8]">{data.meta.supportLine}</div>
          </div>
        </header>

        {/* Warm Welcome Note */}
        <div className="rounded-lg bg-[#FBF1DF]/78 border border-[#EAD3B0]/85 px-3.5 py-2 mb-3.5 text-[8.4pt] leading-[1.38] text-[#4E3E33] italic">
          <strong className="not-italic font-bold text-[#3A2B22]">
            {data.meta.welcomeLead}
          </strong>{' '}
          {data.meta.welcomeBody}
        </div>

        {/* Two-column Newsletter Grid */}
        <div className="grid grid-cols-2 gap-5 flex-1">
          {/* Page 1: Left Column */}
          <div className="flex flex-col">
            <h2 className="text-[11.2pt] font-extrabold text-[#9A6B4A] border-b border-[#E5D4C1] pb-1 mb-2">
              {data.developmentalHeading}
            </h2>
            {data.developmentalParagraphs.map((paragraph, index) => (
              <p key={index} className="text-[8.45pt] leading-[1.42] text-[#2C2621] mb-2">
                {renderFormattedText(paragraph)}
              </p>
            ))}

            {/* Real Photograph 1 */}
            <figure className="my-2 rounded-lg bg-[#FAF7F2] border border-[#E5DDD0] p-2">
              <div className="h-[134px] w-full overflow-hidden rounded-md bg-[#F3EDE3]">
                <img
                  src={NEWSLETTER_IMAGES.readingHero}
                  alt="Mother in a knitted sweater reading a book at a table with her young child"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <figcaption className="text-[7.2pt] italic text-[#63594F] text-center mt-1.5 leading-[1.3]">
                {data.captions.readingHero}
                <span className="block not-italic text-[6.5pt] text-[#7D7267] mt-0.5">
                  Photo: {PHOTO_CREDITS.readingHero.author} ({PHOTO_CREDITS.readingHero.date}),{' '}
                  {PHOTO_CREDITS.readingHero.sourceName}, {PHOTO_CREDITS.readingHero.licenseName}.
                </span>
              </figcaption>
            </figure>

            {/* Did You Know Callout */}
            <div className="rounded-lg bg-[#FBECEF]/78 border border-[#EED0D6]/85 px-3 py-2.5 mt-auto">
              <h3 className="text-[9.4pt] font-extrabold text-[#8A4B56] mb-1">
                {data.didYouKnow.title}
              </h3>
              <p className="text-[8.15pt] leading-[1.38] text-[#3A2B22]">
                {renderFormattedText(data.didYouKnow.body)}
              </p>
            </div>
          </div>

          {/* Page 1: Right Column */}
          <div>
            <h2 className="text-[11.2pt] font-extrabold text-[#9A6B4A] border-b border-[#E5D4C1] pb-1 mb-2">
              {data.tipsHeading}
            </h2>

            <div className="space-y-2.5">
              {pageOneTips.map((tip, idx) => (
                <div key={tip.id}>
                  <h3 className="text-[9.3pt] font-extrabold text-[#A8532C] mb-0.5">
                    {idx + 1}. {tip.title}
                  </h3>
                  <p className="text-[8.3pt] leading-[1.36] text-[#2C2621] mb-1">
                    {renderFormattedText(tip.lead)}
                  </p>
                  <ul className="list-disc pl-4 space-y-0.5 text-[8.2pt] leading-[1.35] text-[#3B332C]">
                    {tip.bullets.map((bullet, bIdx) => (
                      <li key={bIdx}>{renderFormattedText(bullet)}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>

        <footer className="absolute bottom-[0.2in] left-[0.45in] right-[0.45in] flex items-center justify-between text-[7.4pt] text-[#7D7267] border-t border-[#ECE4D8] pt-1.5">
          <span>
            {data.meta.title} ({data.meta.ageRange})
          </span>
          <span className="tabular-nums">Page 1 of 2</span>
        </footer>
      </article>

      {/* ==================== PAGE 2 ==================== */}
      <article
        className={`letter-sheet ${
          isPreviewMode
            ? 'rounded-xl border border-[#DDD3C3] shadow-[0_14px_40px_rgba(44,38,33,0.09)]'
            : ''
        }`}
      >
        <div className="grid grid-cols-2 gap-5">
          {/* Page 2: Left Column */}
          <div>
            {pageTwoTips.map((tip, idx) => (
              <div key={tip.id} className="mb-2.5">
                <h3 className="text-[9.3pt] font-extrabold text-[#A8532C] mb-0.5">
                  {idx + 5}. {tip.title}
                </h3>
                <p className="text-[8.3pt] leading-[1.36] text-[#2C2621] mb-1">
                  {renderFormattedText(tip.lead)}
                </p>
                <ul className="list-disc pl-4 space-y-0.5 text-[8.2pt] leading-[1.35] text-[#3B332C]">
                  {tip.bullets.map((bullet, bIdx) => (
                    <li key={bIdx}>{renderFormattedText(bullet)}</li>
                  ))}
                </ul>
              </div>
            ))}

            {/* When to Check In */}
            <div className="rounded-lg bg-[#FAF2E8]/72 border border-[#EBD6BF]/80 px-3 py-2.5 mb-2.5">
              <h3 className="text-[9.3pt] font-extrabold text-[#9E4924] mb-1">
                {data.whenToCheckIn.title}
              </h3>
              <p className="text-[8.15pt] leading-[1.37] text-[#3B332C]">
                {renderFormattedText(data.whenToCheckIn.body)}
              </p>
            </div>

            {/* Real Photograph 2 */}
            <figure className="my-2 rounded-lg bg-[#FAF7F2] border border-[#E5DDD0] p-2">
              <div className="h-[98px] w-full overflow-hidden rounded-md bg-[#F3EDE3]">
                <img
                  src={NEWSLETTER_IMAGES.familyCircle}
                  alt="Four generations of one family smiling together: a baby, mother, grandmother, and great-grandmother"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <figcaption className="text-[7.2pt] italic text-[#63594F] text-center mt-1.5 leading-[1.3]">
                {data.captions.familyCircle}
                <span className="block not-italic text-[6.5pt] text-[#7D7267] mt-0.5">
                  Photo: {PHOTO_CREDITS.familyCircle.author} ({PHOTO_CREDITS.familyCircle.date}),{' '}
                  {PHOTO_CREDITS.familyCircle.sourceName}, {PHOTO_CREDITS.familyCircle.licenseName}.
                </span>
              </figcaption>
            </figure>

            {/* Further Information */}
            <h2 className="text-[10.8pt] font-extrabold text-[#9A6B4A] border-b border-[#E5D4C1] pb-1 mb-2 mt-3">
              {data.furtherInfoHeading}
            </h2>
            <ul className="space-y-1.5 text-[8.15pt] leading-[1.36] text-[#4E3E33]">
              {data.furtherInfoLinks.map((item) => (
                <li key={item.id}>
                  <strong className="font-bold text-[#3A2B22]">{item.name}</strong> (
                  <span className="font-bold text-[#9A6B4A]">{item.domain}</span>):{' '}
                  {item.description}
                </li>
              ))}
            </ul>
          </div>

          {/* Page 2: Right Column */}
          <div>
            <h2 className="text-[10.8pt] font-extrabold text-[#9A6B4A] border-b border-[#E5D4C1] pb-1 mb-2">
              {data.communityHeading}
            </h2>
            <p className="text-[8.15pt] leading-[1.36] text-[#4E3E33] mb-2">
              {renderFormattedText(data.communityIntro)}
            </p>

            <div className="space-y-2.5">
              {data.communityResources.map((res, idx) => (
                <div
                  key={res.id}
                  className="rounded-lg bg-[#FCF8F2]/80 border border-[#E8D9C7]/85 px-3 py-2"
                >
                  <h3 className="text-[9pt] font-extrabold text-[#8A5A3B] mb-0.5">
                    {idx + 1}. {res.name}
                  </h3>
                  <p className="text-[8.05pt] leading-[1.34] text-[#4E3E33] mb-1">
                    {renderFormattedText(res.description)}{' '}
                    {res.highlight && (
                      <strong className="font-bold text-[#3A2B22]">{res.highlight}</strong>
                    )}
                  </p>
                  <ul className="space-y-0.5 text-[7.85pt] leading-[1.32] text-[#5C4A3E]">
                    {res.location && (
                      <li>
                        <strong className="font-bold text-[#3A2B22]">Location:</strong>{' '}
                        {res.location}
                        {res.schedule ? ` - ${res.schedule}.` : ''}
                      </li>
                    )}
                    {res.phoneDisplay && res.id === 'macaulay-earlyon' && (
                      <li>
                        <strong className="font-bold text-[#3A2B22]">Phone:</strong>{' '}
                        {res.phoneDisplay} &nbsp;|&nbsp;{' '}
                        <strong className="font-bold text-[#3A2B22]">Web:</strong>{' '}
                        <em>{res.website}</em>
                      </li>
                    )}
                    <li>
                      <strong className="font-bold text-[#3A2B22]">How to Access:</strong>{' '}
                      {renderFormattedText(res.howToAccess)}
                    </li>
                    <li>
                      <strong className="font-bold text-[#3A2B22]">Cost:</strong> {res.cost}{' '}
                      &nbsp;|&nbsp;{' '}
                      <strong className="font-bold text-[#3A2B22]">Languages:</strong>{' '}
                      {res.languages}
                    </li>
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Full-Width APA References Section */}
        <section className="mt-auto pt-2.5 border-t border-[#E5D4C1]">
          <h2 className="text-[9.6pt] font-extrabold text-[#9A6B4A] mb-1.5">
            References
          </h2>
          <div>
            {data.references.map((ref) => (
              <p key={ref.id} className="apa-print-ref">
                {renderFormattedText(ref.citation)} {ref.url}
              </p>
            ))}
          </div>
        </section>

        <footer className="absolute bottom-[0.2in] left-[0.45in] right-[0.45in] flex items-center justify-between text-[7.4pt] text-[#7D7267] border-t border-[#ECE4D8] pt-1.5">
          <span>
            {data.meta.title} ({data.meta.ageRange})
          </span>
          <span className="tabular-nums">Page 2 of 2</span>
        </footer>
      </article>
    </div>
  );
}
