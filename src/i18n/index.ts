import type { LangCode } from '../types/story';
import type { UiTranslation } from './types';
import { UI_PART_1 } from './uiPart1';
import { UI_PART_2 } from './uiPart2';

export const UI_TRANSLATIONS: Record<LangCode, UiTranslation> = {
  ...UI_PART_1,
  ...UI_PART_2,
};

export function getUiTranslation(lang: LangCode): UiTranslation {
  return UI_TRANSLATIONS[lang] ?? UI_TRANSLATIONS.en;
}
