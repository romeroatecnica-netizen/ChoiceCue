import type { LangCode } from '../types/story';

export const CANONICAL_ORIGIN = 'https://choicecue.bastelar.com';

export interface LanguageMeta {
  code: LangCode;
  nativeName: string;
  englishName: string;
  dir: 'ltr' | 'rtl';
  hreflang: string;
  ogLocale: string;
}

export const SUPPORTED_LANGUAGES: LanguageMeta[] = [
  { code: 'en', nativeName: 'English', englishName: 'English', dir: 'ltr', hreflang: 'en', ogLocale: 'en_US' },
  { code: 'es', nativeName: 'Español', englishName: 'Spanish', dir: 'ltr', hreflang: 'es', ogLocale: 'es_ES' },
  { code: 'fr', nativeName: 'Français', englishName: 'French', dir: 'ltr', hreflang: 'fr', ogLocale: 'fr_FR' },
  { code: 'de', nativeName: 'Deutsch', englishName: 'German', dir: 'ltr', hreflang: 'de', ogLocale: 'de_DE' },
  { code: 'pt', nativeName: 'Português', englishName: 'Portuguese', dir: 'ltr', hreflang: 'pt', ogLocale: 'pt_BR' },
  { code: 'ar', nativeName: 'العربية', englishName: 'Arabic', dir: 'rtl', hreflang: 'ar', ogLocale: 'ar_SA' },
  { code: 'hi', nativeName: 'हिन्दी', englishName: 'Hindi', dir: 'ltr', hreflang: 'hi', ogLocale: 'hi_IN' },
  { code: 'ru', nativeName: 'Русский', englishName: 'Russian', dir: 'ltr', hreflang: 'ru', ogLocale: 'ru_RU' },
  { code: 'zh', nativeName: '中文', englishName: 'Chinese', dir: 'ltr', hreflang: 'zh', ogLocale: 'zh_CN' },
  { code: 'ja', nativeName: '日本語', englishName: 'Japanese', dir: 'ltr', hreflang: 'ja', ogLocale: 'ja_JP' },
];

export const VALID_LANG_CODES = new Set<LangCode>(SUPPORTED_LANGUAGES.map((l) => l.code));

export function isValidLangCode(value: string | null | undefined): value is LangCode {
  return Boolean(value && VALID_LANG_CODES.has(value as LangCode));
}

export function getLanguageMeta(lang: LangCode): LanguageMeta {
  return SUPPORTED_LANGUAGES.find((item) => item.code === lang) ?? SUPPORTED_LANGUAGES[0];
}

export function getCanonicalUrl(lang: LangCode): string {
  return lang === 'en' ? `${CANONICAL_ORIGIN}/` : `${CANONICAL_ORIGIN}/?lang=${lang}`;
}

export function detectInitialLanguage(savedLanguage?: string | null): LangCode {
  if (typeof window !== 'undefined') {
    const params = new URLSearchParams(window.location.search);
    const urlLang = params.get('lang')?.toLowerCase();
    if (isValidLangCode(urlLang)) {
      return urlLang;
    }
  }

  if (isValidLangCode(savedLanguage)) {
    return savedLanguage;
  }

  if (typeof navigator !== 'undefined') {
    const candidates = navigator.languages?.length ? navigator.languages : [navigator.language];
    for (const candidate of candidates) {
      if (!candidate) continue;
      const base = candidate.toLowerCase().split('-')[0];
      if (isValidLangCode(base)) {
        return base;
      }
    }
  }

  return 'en';
}

export interface SeoPayload {
  title: string;
  description: string;
  ogTitle: string;
  ogDescription: string;
  howToName: string;
  howToSteps: { name: string; text: string }[];
  faqs: { q: string; a: string }[];
}

export function syncDocumentSeo(lang: LangCode, seo: SeoPayload): void {
  if (typeof document === 'undefined') return;

  const meta = getLanguageMeta(lang);
  const canonicalUrl = getCanonicalUrl(lang);

  document.documentElement.lang = lang;
  document.documentElement.dir = meta.dir;
  document.title = seo.title;

  const setMetaContent = (selector: string, content: string) => {
    const el = document.querySelector<HTMLMetaElement>(selector);
    if (el) el.content = content;
  };

  setMetaContent('meta[name="description"]', seo.description);
  setMetaContent('meta[property="og:url"]', canonicalUrl);
  setMetaContent('meta[property="og:locale"]', meta.ogLocale);
  setMetaContent('meta[property="og:title"]', seo.ogTitle);
  setMetaContent('meta[property="og:description"]', seo.ogDescription);
  setMetaContent('meta[name="twitter:title"]', seo.ogTitle);
  setMetaContent('meta[name="twitter:description"]', seo.ogDescription);

  const canonicalLink = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (canonicalLink) {
    canonicalLink.href = canonicalUrl;
  }

  for (const item of SUPPORTED_LANGUAGES) {
    const altLink = document.querySelector<HTMLLinkElement>(
      `link[rel="alternate"][hreflang="${item.hreflang}"]`
    );
    if (altLink) {
      altLink.href = getCanonicalUrl(item.code);
    }
  }

  const xDefaultLink = document.querySelector<HTMLLinkElement>('link[rel="alternate"][hreflang="x-default"]');
  if (xDefaultLink) {
    xDefaultLink.href = `${CANONICAL_ORIGIN}/`;
  }

  const jsonLdScript = document.getElementById('choicecue-jsonld');
  if (jsonLdScript) {
    const graph = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebApplication',
          name: 'ChoiceCue — Visual Interactive Story & Branching Adventure Game',
          url: canonicalUrl,
          applicationCategory: 'GameApplication',
          operatingSystem: 'All',
          inLanguage: lang,
          description: seo.description,
          offers: {
            '@type': 'Offer',
            price: '0',
            priceCurrency: 'USD',
          },
        },
        {
          '@type': 'HowTo',
          name: seo.howToName,
          step: seo.howToSteps.map((s) => ({
            '@type': 'HowToStep',
            name: s.name,
            text: s.text,
          })),
        },
        {
          '@type': 'FAQPage',
          mainEntity: seo.faqs.map((faq) => ({
            '@type': 'Question',
            name: faq.q,
            acceptedAnswer: {
              '@type': 'Answer',
              text: faq.a,
            },
          })),
        },
      ],
    };
    jsonLdScript.textContent = JSON.stringify(graph);
  }
}
