import type { LangCode, LocalizedStoryContent, StoryId } from '../../types/story';
import { BAZAAR_CONTENT } from './bazaar';
import { CABIN_CONTENT } from './cabin';
import { LIGHTHOUSE_CONTENT } from './lighthouse';
import { SKYBRIDGE_CONTENT } from './skybridge';

export const STORIES_CONTENT: Record<StoryId, Record<LangCode, LocalizedStoryContent>> = {
  lighthouse: LIGHTHOUSE_CONTENT,
  skybridge: SKYBRIDGE_CONTENT,
  bazaar: BAZAAR_CONTENT,
  cabin: CABIN_CONTENT,
};

export function getLocalizedStory(storyId: StoryId, lang: LangCode): LocalizedStoryContent {
  return STORIES_CONTENT[storyId]?.[lang] ?? STORIES_CONTENT[storyId].en;
}
