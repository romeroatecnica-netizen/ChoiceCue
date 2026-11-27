import { isValidLangCode } from '../config/seo';
import { STORIES_GRAPH, STORY_IDS } from '../data/storiesGraph';
import type { ChoiceCueStorage, LangCode, StoryId, StoryRunState } from '../types/story';

export const STORAGE_KEY = 'choicecue_state_v1';
export const LANG_STORAGE_KEY = 'choicecue_lang';

export function createInitialRunState(): StoryRunState {
  return {
    currentSceneId: 'start',
    items: [],
    visitedScenes: ['start'],
    history: [],
  };
}

export function createDefaultStorage(initialLang: LangCode = 'en'): ChoiceCueStorage {
  return {
    version: 1,
    language: initialLang,
    activeStoryId: 'lighthouse',
    runs: {
      lighthouse: createInitialRunState(),
      skybridge: createInitialRunState(),
      bazaar: createInitialRunState(),
      cabin: createInitialRunState(),
    },
    discoveredEndings: {
      lighthouse: [],
      skybridge: [],
      bazaar: [],
      cabin: [],
    },
    notes: {
      lighthouse: '',
      skybridge: '',
      bazaar: '',
      cabin: '',
    },
  };
}

export function isValidStoryId(value: string | null | undefined): value is StoryId {
  return Boolean(value && STORY_IDS.includes(value as StoryId));
}

function sanitizeRunState(storyId: StoryId, raw: unknown): StoryRunState {
  const graph = STORIES_GRAPH[storyId];
  const fallback = createInitialRunState();
  if (!raw || typeof raw !== 'object') return fallback;

  const obj = raw as Record<string, unknown>;
  const currentSceneId =
    typeof obj.currentSceneId === 'string' && graph.scenes[obj.currentSceneId]
      ? obj.currentSceneId
      : 'start';

  const items = Array.isArray(obj.items)
    ? Array.from(
        new Set(obj.items.filter((i): i is string => typeof i === 'string' && graph.itemIds.includes(i)))
      )
    : [];

  const visitedScenes = Array.isArray(obj.visitedScenes)
    ? obj.visitedScenes.filter((s): s is string => typeof s === 'string' && Boolean(graph.scenes[s]))
    : ['start'];
  if (!visitedScenes.includes(currentSceneId)) {
    visitedScenes.push(currentSceneId);
  }

  const history = Array.isArray(obj.history)
    ? obj.history
        .filter((step): step is Record<string, unknown> => Boolean(step && typeof step === 'object'))
        .map((step) => ({
          sceneId: typeof step.sceneId === 'string' && graph.scenes[step.sceneId] ? step.sceneId : 'start',
          choiceId: typeof step.choiceId === 'string' ? step.choiceId : '',
          grantedItem:
            typeof step.grantedItem === 'string' && graph.itemIds.includes(step.grantedItem)
              ? step.grantedItem
              : undefined,
          itemsSnapshot: Array.isArray(step.itemsSnapshot)
            ? step.itemsSnapshot.filter((i): i is string => typeof i === 'string' && graph.itemIds.includes(i))
            : [],
        }))
        .filter((step) => step.choiceId.length > 0)
    : [];

  return {
    currentSceneId,
    items,
    visitedScenes,
    history,
  };
}

export function validateAndNormalizeStorage(
  raw: unknown,
  fallbackLang: LangCode = 'en'
): ChoiceCueStorage | null {
  if (!raw || typeof raw !== 'object') return null;
  const data = raw as Record<string, unknown>;

  const base = createDefaultStorage(fallbackLang);

  if (typeof data.language === 'string' && isValidLangCode(data.language)) {
    base.language = data.language;
  }

  if (typeof data.activeStoryId === 'string' && isValidStoryId(data.activeStoryId)) {
    base.activeStoryId = data.activeStoryId;
  }

  const rawRuns = data.runs && typeof data.runs === 'object' ? (data.runs as Record<string, unknown>) : {};
  const rawEndings =
    data.discoveredEndings && typeof data.discoveredEndings === 'object'
      ? (data.discoveredEndings as Record<string, unknown>)
      : {};
  const rawNotes = data.notes && typeof data.notes === 'object' ? (data.notes as Record<string, unknown>) : {};

  for (const id of STORY_IDS) {
    base.runs[id] = sanitizeRunState(id, rawRuns[id]);

    const endingsList = rawEndings[id];
    if (Array.isArray(endingsList)) {
      const validSet = new Set(STORIES_GRAPH[id].endingIds);
      base.discoveredEndings[id] = Array.from(
        new Set(endingsList.filter((e): e is string => typeof e === 'string' && validSet.has(e)))
      );
    }

    const noteVal = rawNotes[id];
    if (typeof noteVal === 'string') {
      base.notes[id] = noteVal.slice(0, 4000);
    }
  }

  return base;
}

export function loadStorage(initialLang: LangCode): ChoiceCueStorage {
  if (typeof window === 'undefined') return createDefaultStorage(initialLang);
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createDefaultStorage(initialLang);
    const parsed = JSON.parse(raw);
    const normalized = validateAndNormalizeStorage(parsed, initialLang);
    return normalized ?? createDefaultStorage(initialLang);
  } catch {
    return createDefaultStorage(initialLang);
  }
}

export function saveStorage(state: ChoiceCueStorage): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    window.localStorage.setItem(LANG_STORAGE_KEY, state.language);
  } catch {
    // Ignore storage quota errors gracefully
  }
}
