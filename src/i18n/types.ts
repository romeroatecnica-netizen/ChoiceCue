import type { SeoPayload } from '../config/seo';
import type { EndingTier } from '../types/story';

export interface UiTranslation {
  seo: SeoPayload;
  nav: {
    adventures: string;
    howItWorks: string;
    faq: string;
    readingShelf: string;
    languageLabel: string;
  };
  hero: {
    kicker: string;
    h1: string;
    subtitle: string;
  };
  stats: {
    stepsTaken: string;
    scenesVisited: string;
    storyEndings: string;
    totalEndings: string;
    completion: string;
    chapter: string;
    endingReached: string;
  };
  controls: {
    stepBack: string;
    restart: string;
    copyLink: string;
    linkCopied: string;
    printStory: string;
    exportJson: string;
    importJson: string;
    importSuccess: string;
    importError: string;
    chooseNext: string;
    requiresItem: string;
    grantsItem: string;
    replayFromStart: string;
    stepBackExplore: string;
  };
  sidebar: {
    cluesTitle: string;
    cluesEmpty: string;
    endingsTitle: string;
    undiscoveredEnding: string;
    historyTitle: string;
    historyEmpty: string;
    notesTitle: string;
    notesPlaceholder: string;
    saveToolsTitle: string;
    saveToolsDesc: string;
  };
  tiers: Record<EndingTier, string>;
  ads: {
    sponsoredSlot: string;
    adSpaceReserved: string;
  };
  editorial: {
    sectionTitle: string;
    sectionLead: string;
    cards: {
      title: string;
      body: string;
    }[];
    howToTitle: string;
    howToSteps: { name: string; text: string }[];
    faqTitle: string;
    faqs: { q: string; a: string }[];
    privacyNotice: string;
  };
  affiliate: {
    title: string;
    subtitle: string;
    disclosure: string;
    ctaLabel: string;
    items: {
      category: string;
      title: string;
      description: string;
      href: string;
    }[];
  };
  print: {
    chronicleHeading: string;
    generatedOn: string;
    cluesCarried: string;
    pathLog: string;
    endingReached: string;
    personalNotes: string;
  };
  footer: {
    tagline: string;
    canonicalNote: string;
  };
}
