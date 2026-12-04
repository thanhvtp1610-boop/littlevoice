import { createElement, Fragment, type ReactNode } from 'react';

export const NEWSLETTER_IMAGES = {
  readingHero: '/src/assets/images/mother_reading_toddler_photo.jpg',
  familyCircle: '/src/assets/images/multigenerational_family_photo.jpg',
  communityPlay: '/src/assets/images/bilingual_storytime_photo.jpg',
} as const;

export interface PhotoCredit {
  author: string;
  date: string;
  title: string;
  sourceName: string;
  sourceUrl: string;
  licenseName: string;
  licenseUrl: string;
}

export const PHOTO_CREDITS: Record<keyof typeof NEWSLETTER_IMAGES, PhotoCredit> = {
  readingHero: {
    author: 'Shixart1985',
    date: '2021, February 10',
    title: 'Mother reading book to daughter closeup',
    sourceName: 'Wikimedia Commons',
    sourceUrl:
      'https://commons.wikimedia.org/wiki/File:Mother_reading_book_to_daughter_closeup.jpg',
    licenseName: 'CC BY 2.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/2.0/',
  },
  familyCircle: {
    author: 'Azoreg',
    date: '2008, August 3',
    title: 'Baby Mother Grandmother and Great Grandmother',
    sourceName: 'Wikimedia Commons',
    sourceUrl:
      'https://commons.wikimedia.org/wiki/File:Baby_Mother_Grandmother_and_Great_Grandmother.jpg',
    licenseName: 'CC BY-SA 3.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
  },
  communityPlay: {
    author: 'Monterey Public Library',
    date: '2011, June 11',
    title: 'Bilingual storytime at the Monterey Public Library',
    sourceName: 'Wikimedia Commons',
    sourceUrl:
      'https://commons.wikimedia.org/wiki/File:Bilingual_storytime_at_the_Monterey_Public_Library.jpg',
    licenseName: 'CC BY 2.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/2.0/',
  },
};

export interface TipStrategy {
  id: string;
  number: string;
  title: string;
  lead: string;
  tryTodayPrompt: string;
  bullets: string[];
}

export interface EarlyWordExample {
  id: string;
  soundOrGesture: string;
  meaning: string;
  whyItCounts: string;
  source: string;
}

export interface CommunityResource {
  id: string;
  number: string;
  name: string;
  category: 'speech' | 'drop-in' | 'young-parents';
  categoryLabel: string;
  description: string;
  highlight: string;
  location: string;
  schedule: string;
  phone: string;
  phoneDisplay: string;
  website: string;
  websiteUrl: string;
  howToAccess: string;
  cost: string;
  languages: string;
}

export interface FurtherInfoLink {
  id: string;
  name: string;
  domain: string;
  url: string;
  description: string;
}

export interface ApaReference {
  id: string;
  citation: string;
  url: string;
}

export interface NewsletterData {
  meta: {
    title: string;
    subtitle: string;
    ageRange: string;
    edition: string;
    community: string;
    supportLine: string;
    welcomeLead: string;
    welcomeBody: string;
  };
  captions: {
    readingHero: string;
    familyCircle: string;
    communityPlay: string;
  };
  developmentalHeading: string;
  developmentalParagraphs: string[];
  didYouKnow: {
    title: string;
    body: string;
  };
  earlyWordExamples: EarlyWordExample[];
  tipsHeading: string;
  tipsIntro: string;
  tips: TipStrategy[];
  whenToCheckIn: {
    title: string;
    body: string;
  };
  communityHeading: string;
  communityIntro: string;
  communityResources: CommunityResource[];
  furtherInfoHeading: string;
  furtherInfoLinks: FurtherInfoLink[];
  references: ApaReference[];
}

export const DEFAULT_NEWSLETTER_DATA: NewsletterData = {
  meta: {
    title: 'Little Voices, Big Steps',
    subtitle: 'Supporting Your Baby’s Early Talking',
    ageRange: '9 to 15 Months',
    edition: 'Infant Room Newsletter',
    community: 'Eglinton & Jane Community',
    supportLine: 'Early Years Family Support',
    welcomeLead: 'A warm note from your Infant Room educators:',
    welcomeBody:
      'Many families have shared how much their little ones love storytime, silly songs, and animal sounds - and wonder, “When will my baby start saying clear words?” The good news is that by talking, laughing, and reading together every day, you are already building your baby’s language!',
  },
  captions: {
    readingHero: 'Reading face-to-face turns simple pictures into joyful conversations.',
    familyCircle: 'Parents, grandparents, and community partners all help little voices grow.',
    communityPlay: 'Warm, free community play spaces near Jane Street welcome babies and parents.',
  },
  developmentalHeading: 'Developmental Background',
  developmentalParagraphs: [
    'Long before babies say their very first clear word, their brains are busy learning language. Around 11 to 12 months, babies who hear everyday conversation usually understand many familiar words - understanding almost always comes before speaking (Shaw & Canadian Paediatric Society, 2021). When your baby turns at the word “dog,” giggles when you say “moo,” or looks at a favourite toy when you name it, that is real language learning in action (American Academy of Pediatrics [AAP], 2009). At this stage, babies also “talk” using lively babbling and gestures like pointing, waving, and reaching up to be held (American Speech-Language-Hearing Association [ASHA], n.d.).',
    'Every baby moves at their own pace. Some say one or two words by their first birthday, while many are still babbling at 12 months - both are completely typical (AAP, 2009). Talking also connects closely with every other area of growth. Good hearing helps babies tune into speech sounds (Canadian Paediatric Society [CPS], n.d.-c), while warm, smiling responses from caring adults build strong brain connections and deepen attachment (CPS, n.d.-b). As your little one begins cruising and walking, they can explore more of their home and discover that everything around them has a name (AAP, 2009; CPS, n.d.-a).',
  ],
  didYouKnow: {
    title: 'Did You Know? What Counts as a “Word”?',
    body: 'A baby’s first words rarely sound like adult words! Any consistent sound your child uses for the same person, toy, or action - like “ba” for ball or “m-m” for more - counts as a real first word (AAP, 2009).',
  },
  earlyWordExamples: [
    {
      id: 'ba-ball',
      soundOrGesture: '“Ba” for ball',
      meaning: 'Consistent word approximation',
      whyItCounts:
        'When your baby repeats the same sound each time they see or want a specific object, their brain has linked a spoken symbol to real meaning.',
      source: 'AAP, 2009',
    },
    {
      id: 'mm-more',
      soundOrGesture: '“M-m” for more',
      meaning: 'Purposeful request sound',
      whyItCounts:
        'Short, steady sounds used to ask for food, songs, or play count as real early words even before the full adult pronunciation appears.',
      source: 'AAP, 2009',
    },
    {
      id: 'animal-giggle',
      soundOrGesture: 'Turning at “dog” or giggling at “moo”',
      meaning: 'Receptive language in action',
      whyItCounts:
        'Around 11 to 12 months, babies understand many familiar words well before they say them aloud - comprehension comes first.',
      source: 'Shaw & CPS, 2021; AAP, 2009',
    },
    {
      id: 'gestures',
      soundOrGesture: 'Pointing, waving, & reaching up',
      meaning: 'Lively non-verbal “talking”',
      whyItCounts:
        'Babbling and everyday gestures let your baby share ideas, ask to be held, and practice back-and-forth conversation.',
      source: 'ASHA, n.d.',
    },
  ],
  tipsHeading: 'Tips & Strategies',
  tipsIntro: 'Small, cozy moments add up quickly. Check off any ideas you try together today.',
  tips: [
    {
      id: 'daily-routines',
      number: '01',
      title: 'Talk Your Way Through Daily Routines',
      lead: 'Everyday moments are the best language lessons (CPS, n.d.-b).',
      tryTodayPrompt: 'Narrate one diaper change, meal, or neighbourhood walk today.',
      bullets: [
        'Narrate diaper changes, meals, and walks: *“Shoes on! One shoe, two shoes.”*',
        'Keep sentences short and use real words consistently (say “bottle” instead of “baba”; stick with “cat” rather than switching to “kitty”) (AAP, 2009).',
      ],
    },
    {
      id: 'serve-and-return',
      number: '02',
      title: 'Play “Serve and Return” Like a Game of Catch',
      lead: 'When your baby babbles or points (“serves”) and you respond (“return”), it boosts language even more than just hearing lots of words (Shaw & Canadian Paediatric Society, 2021).',
      tryTodayPrompt: 'Copy your baby’s babble, then pause 5 seconds for their turn.',
      bullets: [
        'Copy their sounds, then pause 5 seconds so they get a turn to answer back.',
        'Build on their sounds: if they point and say “ba,” smile and say, *“Yes! A blue ball!”* (CPS, n.d.-b).',
      ],
    },
    {
      id: 'book-time',
      number: '03',
      title: 'Make Book Time a Conversation',
      lead: 'You never have to read every word - talking about the pictures matters most (CPS, n.d.-a).',
      tryTodayPrompt: 'Sit face-to-face with a sturdy board book and make silly animal sounds.',
      bullets: [
        'Sit face-to-face so your baby sees your mouth and expressions.',
        'Point to animals, make their sounds, and wait for your baby to laugh or imitate (ASHA, n.d.).',
        'Offer sturdy board books; chewing and flipping pages is how babies explore (CPS, n.d.-a).',
      ],
    },
    {
      id: 'sing-rhyme',
      number: '04',
      title: 'Sing, Rhyme, and Play Copy Games',
      lead: 'Songs make words easier to remember, and actions give babies ways to communicate before words arrive (CPS, n.d.-b).',
      tryTodayPrompt: 'Sing “Itsy Bitsy Spider” and pause before a favourite word.',
      bullets: [
        'Sing action songs like *“Itsy Bitsy Spider”* and pause before a favourite word so your baby can fill in a sound or gesture.',
        'Play peek-a-boo, clap, and wave bye-bye to build turn-taking (ASHA, n.d.).',
        '**Safety tip for new walkers:** Kitchen pots and wooden spoons make great free instruments! Just check that no small parts can fit inside a paper towel roll (choking hazard) (CPS, n.d.-a).',
      ],
    },
    {
      id: 'whole-family',
      number: '05',
      title: 'Invite the Whole Family & Home Languages',
      lead: 'Every caring adult adds richness to your baby’s world.',
      tryTodayPrompt: 'Share a song or story with a family member - in any home language.',
      bullets: [
        'Encourage dads, grandparents, and relatives to sing, read, and narrate - even during short visits or video calls.',
        'If family members speak Portuguese or another heritage language, encourage them to share it! Hearing more than one language celebrates family culture and does **not** cause speech delays (ASHA, n.d.; Shaw & Canadian Paediatric Society, 2021).',
        'Swap screens for faces: screen time is not recommended under age 2, as face-to-face interaction is the best way babies learn (CPS, n.d.-b).',
      ],
    },
  ],
  whenToCheckIn: {
    title: 'When to Check In',
    body: 'Chat with our ECE team or your family doctor if your baby doesn’t turn toward voices, has frequent ear infections, or isn’t babbling or using gestures like pointing and waving (CPS, n.d.-c; ASHA, n.d.). Asking early is always welcome - you never need to “wait and see.”',
  },
  communityHeading: 'Local Community Resources',
  communityIntro:
    'These **free** programs near **Eglinton & Jane** support your baby’s early language while connecting you with welcoming networks for young families:',
  communityResources: [
    {
      id: 'surrey-place',
      number: '01',
      name: 'Preschool Speech & Language Program (Surrey Place)',
      category: 'speech',
      categoryLabel: 'Speech Support',
      description:
        'Free, government-funded program where a speech-language pathologist plays with your child and shares simple home strategies.',
      highlight: '',
      location: '',
      schedule: '',
      phone: '1-833-575-5437',
      phoneDisplay: '1-833-575-5437 (1-833-575-KIDS)',
      website: 'surreyplace.ca',
      websiteUrl: 'https://www.surreyplace.ca',
      howToAccess:
        'Parents can self-refer - no doctor’s note or OHIP card needed! Register at *surreyplace.ca* or call **1-833-575-5437** (1-833-575-KIDS). Referrals near Eglinton & Jane are often matched to Macaulay Centres for Children.',
      cost: 'Free',
      languages: 'English (ask for free interpretation when calling).',
    },
    {
      id: 'macaulay-earlyon',
      number: '02',
      name: 'Macaulay Jane Street Hub EarlyON Centre',
      category: 'drop-in',
      categoryLabel: 'Drop-In Play',
      description:
        'A welcoming drop-in space where you and your baby can enjoy group songs, storytime, and play while meeting other families and ECE staff.',
      highlight: '',
      location: '1541 Jane Street (Jane St. & Trethewey Dr.)',
      schedule: '',
      phone: '416-645-7575',
      phoneDisplay: '416-645-7575',
      website: 'macaulaycentres.org',
      websiteUrl: 'https://www.macaulaycentres.org',
      howToAccess:
        'Free drop-in (first come, first served); some workshops require pre-registration.',
      cost: 'Free',
      languages: 'English (call to inquire about additional languages).',
    },
    {
      id: 'yorktown-young-families',
      number: '03',
      name: 'Supporting Young Families (Yorktown Family Services)',
      category: 'young-parents',
      categoryLabel: 'Young Parents',
      description:
        'An 8-week program designed specifically for young parents and their children, featuring parent-child play, Baby Love, early literacy activities, and parenting workshops.',
      highlight: 'Dinner and TTC tickets are provided!',
      location: 'West Toronto Youth Hub, inside Jane Street Hub (1541 Jane St.)',
      schedule: 'Thursdays, 4:00 to 6:00 PM',
      phone: '416-394-2424',
      phoneDisplay: '416-394-2424',
      website: 'yorktownfamilyservices.com',
      websiteUrl: 'https://www.yorktownfamilyservices.com',
      howToAccess:
        'Pre-register by calling **416-394-2424** (check *yorktownfamilyservices.com* for program extension).',
      cost: 'Free',
      languages: 'English (call to ask about other languages).',
    },
  ],
  furtherInfoHeading: 'Further Information',
  furtherInfoLinks: [
    {
      id: 'hanen',
      name: 'The Hanen Centre - Tips for Parents',
      domain: 'hanen.org',
      url: 'https://www.hanen.org',
      description:
        'A Toronto-based organization offering practical, easy-to-read tips on helping babies talk during daily play.',
    },
    {
      id: 'cps-caring',
      name: 'Caring for Kids - Canadian Paediatric Society',
      domain: 'caringforkids.cps.ca',
      url: 'https://caringforkids.cps.ca',
      description:
        'Trusted Canadian health guidance on early literacy, baby play, hearing, and home safety.',
    },
    {
      id: 'sac-oac',
      name: 'Speech-Language & Audiology Canada',
      domain: 'sac-oac.ca',
      url: 'https://www.sac-oac.ca',
      description:
        'Parent-friendly guides on speech, language, and hearing milestones across Canada.',
    },
  ],
  references: [
    {
      id: 'aap-2009',
      citation:
        'American Academy of Pediatrics. (2009). *Language development: 8 to 12 months*. HealthyChildren.org.',
      url: 'https://www.healthychildren.org/English/ages-stages/baby/Pages/Language-Development-8-to-12-Months.aspx',
    },
    {
      id: 'asha-nd',
      citation:
        'American Speech-Language-Hearing Association. (n.d.). *Communication milestones: Birth to 1 year*.',
      url: 'https://www.asha.org/public/developmental-milestones/communication-milestones-birth-to-1-year/',
    },
    {
      id: 'cps-a',
      citation:
        'Canadian Paediatric Society. (n.d.-a). *Playtime with your baby: Learning and growing in the first year*. Caring for Kids.',
      url: 'https://caringforkids.cps.ca/handouts/behavior-and-development/playtime_with_your_baby',
    },
    {
      id: 'cps-b',
      citation:
        'Canadian Paediatric Society. (n.d.-b). *Read, speak, sing to your baby: How parents can promote literacy from birth*. Caring for Kids.',
      url: 'https://caringforkids.cps.ca/handouts/behavior-and-development/read_speak_sing_to_your_baby',
    },
    {
      id: 'cps-c',
      citation:
        'Canadian Paediatric Society. (n.d.-c). *Your baby’s hearing*. Caring for Kids.',
      url: 'https://caringforkids.cps.ca/handouts/pregnancy-and-babies/your_babys_hearing',
    },
    {
      id: 'shaw-2021',
      citation:
        'Shaw, A., & Canadian Paediatric Society, Early Years Task Force. (2021). Read, speak, sing: Promoting early literacy in the health care setting. *Paediatrics & Child Health*, *26*(3), 182-188.',
      url: 'https://cps.ca/en/documents/position/read-speak-sing-promoting-literacy',
    },
  ],
};

export function normalizeShortDashes(value: string): string {
  return value
    .replace(/\s*—\s*/g, ' - ')
    .replace(/(\d)–(\d)/g, '$1-$2')
    .replace(/\s*–\s*/g, ' - ');
}

export function normalizeNewsletterDashes(data: NewsletterData): NewsletterData {
  return {
    ...data,
    meta: {
      title: normalizeShortDashes(data.meta.title),
      subtitle: normalizeShortDashes(data.meta.subtitle),
      ageRange: normalizeShortDashes(data.meta.ageRange),
      edition: normalizeShortDashes(data.meta.edition),
      community: normalizeShortDashes(data.meta.community),
      supportLine: normalizeShortDashes(data.meta.supportLine),
      welcomeLead: normalizeShortDashes(data.meta.welcomeLead),
      welcomeBody: normalizeShortDashes(data.meta.welcomeBody),
    },
    captions: {
      readingHero: normalizeShortDashes(data.captions.readingHero),
      familyCircle: normalizeShortDashes(data.captions.familyCircle),
      communityPlay: normalizeShortDashes(data.captions.communityPlay),
    },
    developmentalHeading: normalizeShortDashes(data.developmentalHeading),
    developmentalParagraphs: data.developmentalParagraphs.map(normalizeShortDashes),
    didYouKnow: {
      title: normalizeShortDashes(data.didYouKnow.title),
      body: normalizeShortDashes(data.didYouKnow.body),
    },
    earlyWordExamples: data.earlyWordExamples.map((ex) => ({
      ...ex,
      soundOrGesture: normalizeShortDashes(ex.soundOrGesture),
      meaning: normalizeShortDashes(ex.meaning),
      whyItCounts: normalizeShortDashes(ex.whyItCounts),
      source: normalizeShortDashes(ex.source),
    })),
    tipsHeading: normalizeShortDashes(data.tipsHeading),
    tipsIntro: normalizeShortDashes(data.tipsIntro),
    tips: data.tips.map((tip) => ({
      ...tip,
      title: normalizeShortDashes(tip.title),
      lead: normalizeShortDashes(tip.lead),
      tryTodayPrompt: normalizeShortDashes(tip.tryTodayPrompt),
      bullets: tip.bullets.map(normalizeShortDashes),
    })),
    whenToCheckIn: {
      title: normalizeShortDashes(data.whenToCheckIn.title),
      body: normalizeShortDashes(data.whenToCheckIn.body),
    },
    communityHeading: normalizeShortDashes(data.communityHeading),
    communityIntro: normalizeShortDashes(data.communityIntro),
    communityResources: data.communityResources.map((res) => ({
      ...res,
      name: normalizeShortDashes(res.name),
      description: normalizeShortDashes(res.description),
      highlight: normalizeShortDashes(res.highlight),
      location: normalizeShortDashes(res.location),
      schedule: normalizeShortDashes(res.schedule),
      howToAccess: normalizeShortDashes(res.howToAccess),
      languages: normalizeShortDashes(res.languages),
    })),
    furtherInfoHeading: normalizeShortDashes(data.furtherInfoHeading),
    furtherInfoLinks: data.furtherInfoLinks.map((link) => ({
      ...link,
      name: normalizeShortDashes(link.name),
      description: normalizeShortDashes(link.description),
    })),
    references: data.references.map((ref) => ({
      ...ref,
      citation: normalizeShortDashes(ref.citation),
    })),
  };
}

/**
 * Safely renders lightweight **bold** and *italic* markers into React nodes
 * so users can edit strings naturally without HTML injection.
 */
export function renderFormattedText(text: string): ReactNode {
  const tokenRegex = /(\*\*[^*]+\*\*|\*[^*]+\*)/g;
  const parts = text.split(tokenRegex);

  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return createElement(
        'strong',
        { key: idx, className: 'font-bold text-[#241F1B]' },
        part.slice(2, -2)
      );
    }
    if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
      return createElement('em', { key: idx, className: 'italic' }, part.slice(1, -1));
    }
    return createElement(Fragment, { key: idx }, part);
  });
}

export function stripFormatting(text: string): string {
  return text.replace(/\*\*([^*]+)\*\*/g, '$1').replace(/\*([^*]+)\*/g, '$1');
}
