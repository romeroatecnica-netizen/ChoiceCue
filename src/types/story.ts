export type LangCode =
  | 'en'
  | 'es'
  | 'fr'
  | 'de'
  | 'pt'
  | 'ar'
  | 'hi'
  | 'ru'
  | 'zh'
  | 'ja';

export type StoryId = 'lighthouse' | 'skybridge' | 'bazaar' | 'cabin';

export type SceneVisualMood =
  | 'arrival'
  | 'storm'
  | 'ascent'
  | 'interior'
  | 'secret'
  | 'ending_triumph'
  | 'ending_discovery'
  | 'ending_mystery'
  | 'ending_reflection';

export type EndingTier = 'triumph' | 'discovery' | 'mystery' | 'reflection';

export interface ChoiceOption {
  id: string;
  nextSceneId: string;
  grantsItem?: string;
  requiredItem?: string;
  tone: 'bold' | 'curious' | 'cautious';
}

export interface StorySceneNode {
  id: string;
  chapterNum: number;
  mood: SceneVisualMood;
  focusProp?: string;
  isEnding?: boolean;
  endingTier?: EndingTier;
  choices: ChoiceOption[];
}

export interface StoryGraph {
  id: StoryId;
  accentColor: string;
  itemIds: string[];
  endingIds: string[];
  scenes: Record<string, StorySceneNode>;
}

export interface LocalizedSceneText {
  title: string;
  body: string;
  prompt?: string;
  endingTitle?: string;
  endingSummary?: string;
  choices: Record<
    string,
    {
      label: string;
      hint?: string;
    }
  >;
}

export interface LocalizedStoryContent {
  title: string;
  subtitle: string;
  genre: string;
  readingTime: string;
  teaser: string;
  items: Record<string, { name: string; clue: string }>;
  scenes: Record<string, LocalizedSceneText>;
}

export interface HistoryStep {
  sceneId: string;
  choiceId: string;
  grantedItem?: string;
  itemsSnapshot: string[];
}

export interface StoryRunState {
  currentSceneId: string;
  items: string[];
  visitedScenes: string[];
  history: HistoryStep[];
}

export interface ChoiceCueStorage {
  version: number;
  language: LangCode;
  activeStoryId: StoryId;
  runs: Record<StoryId, StoryRunState>;
  discoveredEndings: Record<StoryId, string[]>;
  notes: Record<StoryId, string>;
}
