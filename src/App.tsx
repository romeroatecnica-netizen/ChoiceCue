import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Award,
  Check,
  CheckCircle2,
  Compass,
  Download,
  Globe,
  KeyRound,
  Link2,
  Lock,
  Printer,
  RotateCcw,
  Undo2,
  Upload,
} from 'lucide-react';
import { AdSlot } from './components/AdSlot';
import { ChoiceSceneSvg } from './components/ChoiceSceneSvg';
import { EditorialSection } from './components/EditorialSection';
import { PrintChronicle } from './components/PrintChronicle';
import {
  CANONICAL_ORIGIN,
  SUPPORTED_LANGUAGES,
  detectInitialLanguage,
  getCanonicalUrl,
  syncDocumentSeo,
} from './config/seo';
import { getLocalizedStory } from './data/stories';
import { STORIES_GRAPH, STORY_IDS } from './data/storiesGraph';
import { getUiTranslation } from './i18n';
import type { ChoiceCueStorage, LangCode, StoryId } from './types/story';
import {
  LANG_STORAGE_KEY,
  createInitialRunState,
  isValidStoryId,
  loadStorage,
  saveStorage,
  validateAndNormalizeStorage,
} from './utils/storage';

export default function App() {
  const [storage, setStorage] = useState<ChoiceCueStorage>(() => {
    const savedLang =
      typeof window !== 'undefined' ? window.localStorage.getItem(LANG_STORAGE_KEY) : null;
    const initialLang = detectInitialLanguage(savedLang);
    const loaded = loadStorage(initialLang);

    let initialStory = loaded.activeStoryId;
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const urlStory = params.get('story');
      if (isValidStoryId(urlStory)) {
        initialStory = urlStory;
      }
    }

    return {
      ...loaded,
      language: initialLang,
      activeStoryId: initialStory,
    };
  });

  const [copySuccess, setCopySuccess] = useState(false);
  const [importFeedback, setImportFeedback] = useState<{
    type: 'success' | 'error';
    message: string;
  } | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const lang = storage.language;
  const activeStoryId = storage.activeStoryId;
  const ui = useMemo(() => getUiTranslation(lang), [lang]);
  const storyGraph = STORIES_GRAPH[activeStoryId];
  const storyContent = useMemo(
    () => getLocalizedStory(activeStoryId, lang),
    [activeStoryId, lang]
  );
  const runState = storage.runs[activeStoryId];
  const currentSceneNode = storyGraph.scenes[runState.currentSceneId] ?? storyGraph.scenes.start;
  const currentSceneText = storyContent.scenes[currentSceneNode.id] ?? storyContent.scenes.start;
  const activeDiscovered = storage.discoveredEndings[activeStoryId];

  // Persist to localStorage whenever state updates
  useEffect(() => {
    saveStorage(storage);
  }, [storage]);

  // Synchronize document SEO metadata, canonical/hreflang, lang, dir, and JSON-LD
  useEffect(() => {
    syncDocumentSeo(lang, ui.seo);
  }, [lang, ui.seo]);

  // Update browser query param cleanly on language or story changes without leaving localhost/preview canonical ambiguity
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    if (lang === 'en') {
      params.delete('lang');
    } else {
      params.set('lang', lang);
    }
    const query = params.toString();
    const nextUrl = `${window.location.pathname}${query ? `?${query}` : ''}${window.location.hash}`;
    window.history.replaceState(null, '', nextUrl);
  }, [lang]);

  // Total endings across all 4 stories (16 total)
  const totalEndingsPossible = useMemo(
    () => STORY_IDS.reduce((sum, id) => sum + STORIES_GRAPH[id].endingIds.length, 0),
    []
  );
  const totalEndingsFound = useMemo(
    () => STORY_IDS.reduce((sum, id) => sum + storage.discoveredEndings[id].length, 0),
    [storage.discoveredEndings]
  );
  const overallCompletionPct = Math.round((totalEndingsFound / totalEndingsPossible) * 100);

  const handleLanguageChange = (nextLang: LangCode) => {
    setStorage((prev) => ({
      ...prev,
      language: nextLang,
    }));
  };

  const handleSelectStory = (storyId: StoryId) => {
    setStorage((prev) => ({
      ...prev,
      activeStoryId: storyId,
    }));
    setImportFeedback(null);
  };

  const handleChooseOption = useCallback(
    (choiceId: string) => {
      setStorage((prev) => {
        const sId = prev.activeStoryId;
        const graph = STORIES_GRAPH[sId];
        const currentRun = prev.runs[sId];
        const scene = graph.scenes[currentRun.currentSceneId];
        if (!scene || scene.isEnding) return prev;

        const choice = scene.choices.find((c) => c.id === choiceId);
        if (!choice) return prev;
        if (choice.requiredItem && !currentRun.items.includes(choice.requiredItem)) {
          return prev;
        }

        const nextScene = graph.scenes[choice.nextSceneId];
        if (!nextScene) return prev;

        const nextItems =
          choice.grantsItem && !currentRun.items.includes(choice.grantsItem)
            ? [...currentRun.items, choice.grantsItem]
            : currentRun.items;

        const nextVisited = currentRun.visitedScenes.includes(nextScene.id)
          ? currentRun.visitedScenes
          : [...currentRun.visitedScenes, nextScene.id];

        const nextHistory = [
          ...currentRun.history,
          {
            sceneId: currentRun.currentSceneId,
            choiceId: choice.id,
            grantedItem: choice.grantsItem,
            itemsSnapshot: currentRun.items,
          },
        ];

        const prevEndings = prev.discoveredEndings[sId];
        const nextEndings =
          nextScene.isEnding && !prevEndings.includes(nextScene.id)
            ? [...prevEndings, nextScene.id]
            : prevEndings;

        return {
          ...prev,
          runs: {
            ...prev.runs,
            [sId]: {
              currentSceneId: nextScene.id,
              items: nextItems,
              visitedScenes: nextVisited,
              history: nextHistory,
            },
          },
          discoveredEndings: {
            ...prev.discoveredEndings,
            [sId]: nextEndings,
          },
        };
      });
    },
    []
  );

  const handleStepBack = useCallback(() => {
    setStorage((prev) => {
      const sId = prev.activeStoryId;
      const currentRun = prev.runs[sId];
      if (currentRun.history.length === 0) return prev;

      const lastStep = currentRun.history[currentRun.history.length - 1];
      const nextHistory = currentRun.history.slice(0, -1);

      return {
        ...prev,
        runs: {
          ...prev.runs,
          [sId]: {
            currentSceneId: lastStep.sceneId,
            items: lastStep.itemsSnapshot,
            visitedScenes: currentRun.visitedScenes,
            history: nextHistory,
          },
        },
      };
    });
  }, []);

  const handleRestartStory = useCallback(() => {
    setStorage((prev) => ({
      ...prev,
      runs: {
        ...prev.runs,
        [prev.activeStoryId]: createInitialRunState(),
      },
    }));
  }, []);

  const handleNotesChange = (value: string) => {
    setStorage((prev) => ({
      ...prev,
      notes: {
        ...prev.notes,
        [prev.activeStoryId]: value,
      },
    }));
  };

  const handleCopyDirectLink = async () => {
    const baseCanonical = getCanonicalUrl(lang);
    const separator = baseCanonical.includes('?') ? '&' : '?';
    const shareUrl = `${baseCanonical}${separator}story=${activeStoryId}`;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopySuccess(true);
      window.setTimeout(() => setCopySuccess(false), 2200);
    } catch {
      // Fallback via temporary input if clipboard API is restricted
      const temp = document.createElement('input');
      temp.value = shareUrl;
      document.body.appendChild(temp);
      temp.select();
      document.execCommand('copy');
      document.body.removeChild(temp);
      setCopySuccess(true);
      window.setTimeout(() => setCopySuccess(false), 2200);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const handleExportJson = () => {
    const payload = JSON.stringify(storage, null, 2);
    const blob = new Blob([payload], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    const dateStamp = new Date().toISOString().slice(0, 10);
    anchor.href = url;
    anchor.download = `choicecue-backup-${dateStamp}.json`;
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
    URL.revokeObjectURL(url);
  };

  const handleImportFile = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        const normalized = validateAndNormalizeStorage(parsed, lang);
        if (!normalized) {
          setImportFeedback({ type: 'error', message: ui.controls.importError });
          return;
        }
        setStorage(normalized);
        setImportFeedback({ type: 'success', message: ui.controls.importSuccess });
      } catch {
        setImportFeedback({ type: 'error', message: ui.controls.importError });
      }
    };
    reader.readAsText(file);
    event.target.value = '';
  };

  // Keyboard shortcuts 1, 2, 3 for quick story choices when not inside textarea/input/select
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'TEXTAREA' ||
          target.tagName === 'INPUT' ||
          target.tagName === 'SELECT')
      ) {
        return;
      }
      if (currentSceneNode.isEnding) return;

      const idx = Number(e.key) - 1;
      if (idx >= 0 && idx < currentSceneNode.choices.length) {
        const option = currentSceneNode.choices[idx];
        const unlocked = !option.requiredItem || runState.items.includes(option.requiredItem);
        if (unlocked) {
          handleChooseOption(option.id);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [currentSceneNode, runState.items, handleChooseOption]);

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900">
      {/* Screen UI (hidden when printing) */}
      <div className="no-print">
        {/* 3-Zone Top Bar */}
        <header className="border-b border-[#E2E8F0] bg-white">
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-4 py-3.5 sm:px-6">
            {/* Zone 1: Brand Wordmark */}
            <a
              href={getCanonicalUrl(lang)}
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex shrink-0 items-center gap-2.5 whitespace-nowrap font-display text-lg font-extrabold tracking-tight text-slate-900"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#1E40AF] text-white">
                <Compass className="h-4 w-4" />
              </span>
              <span>ChoiceCue</span>
            </a>

            {/* Zone 2: Concise Navigation Links */}
            <nav
              aria-label="Primary navigation"
              className="hidden items-center gap-6 text-sm font-medium text-slate-600 md:flex"
            >
              <a
                href="#adventures"
                className="shrink-0 whitespace-nowrap transition-colors hover:text-[#1E40AF] hover:underline"
              >
                {ui.nav.adventures}
              </a>
              <a
                href="#how-it-works"
                className="shrink-0 whitespace-nowrap transition-colors hover:text-[#1E40AF] hover:underline"
              >
                {ui.nav.howItWorks}
              </a>
              <a
                href="#faq"
                className="shrink-0 whitespace-nowrap transition-colors hover:text-[#1E40AF] hover:underline"
              >
                {ui.nav.faq}
              </a>
              <a
                href="#reading-shelf"
                className="shrink-0 whitespace-nowrap transition-colors hover:text-[#1E40AF] hover:underline"
              >
                {ui.nav.readingShelf}
              </a>
            </nav>

            {/* Zone 3: Language Selector */}
            <div className="flex shrink-0 items-center gap-2">
              <label htmlFor="choicecue-lang-select" className="sr-only">
                {ui.nav.languageLabel}
              </label>
              <div className="relative flex items-center">
                <Globe className="pointer-events-none absolute start-3 h-4 w-4 text-slate-500" />
                <select
                  id="choicecue-lang-select"
                  value={lang}
                  onChange={(e) => handleLanguageChange(e.target.value as LangCode)}
                  aria-label={ui.nav.languageLabel}
                  className="min-h-[40px] cursor-pointer appearance-none rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] py-1.5 pe-8 ps-9 text-xs font-semibold text-slate-800 transition-colors hover:border-[#1E40AF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E40AF] sm:text-sm"
                >
                  {SUPPORTED_LANGUAGES.map((item) => (
                    <option key={item.code} value={item.code}>
                      {item.nativeName}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </header>

        {/* Compact Editorial Hero */}
        <section className="mx-auto max-w-6xl px-4 pt-8 pb-4 sm:px-6">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-wide text-[#1E40AF]">
              {ui.hero.kicker}
            </p>
            <h1 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-slate-900 sm:text-4xl [text-wrap:balance]">
              {ui.hero.h1}
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              {ui.hero.subtitle}
            </p>
          </div>
        </section>

        {/* Adventure Selector Tabs */}
        <section id="adventures" className="mx-auto max-w-6xl px-4 py-3 sm:px-6">
          <div
            role="tablist"
            aria-label={ui.nav.adventures}
            className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4"
          >
            {STORY_IDS.map((id) => {
              const content = getLocalizedStory(id, lang);
              const isSelected = id === activeStoryId;
              const foundCount = storage.discoveredEndings[id].length;
              const totalCount = STORIES_GRAPH[id].endingIds.length;
              return (
                <button
                  key={id}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => handleSelectStory(id)}
                  className={`flex min-h-[76px] flex-col justify-between rounded-xl border p-4 text-start transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E40AF] ${
                    isSelected
                      ? 'border-[#1E40AF] bg-white ring-2 ring-[#1E40AF]/15'
                      : 'border-[#E2E8F0] bg-white hover:border-slate-300'
                  }`}
                >
                  <div className="flex w-full items-start justify-between gap-2">
                    <span
                      className={`font-display text-sm font-bold leading-snug ${
                        isSelected ? 'text-[#1E40AF]' : 'text-slate-900'
                      }`}
                    >
                      {content.title}
                    </span>
                    <span className="shrink-0 text-xs font-semibold text-[#059669] tabular-nums">
                      {foundCount}/{totalCount}
                    </span>
                  </div>
                  <div className="mt-2 flex items-center gap-2 text-xs text-slate-500">
                    <span>{content.genre}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{content.readingTime}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Main Interactive Story Stage + Sidebar */}
        <main className="mx-auto max-w-6xl px-4 py-4 sm:px-6">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
            {/* Story Play Stage (8 columns) */}
            <section className="rounded-2xl border border-[#E2E8F0] bg-white p-5 sm:p-7 lg:col-span-8">
              {/* Metadata Header */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E2E8F0] pb-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500 tabular-nums">
                    <span className="font-semibold text-[#1E40AF]">
                      {currentSceneNode.isEnding
                        ? ui.stats.endingReached
                        : `${ui.stats.chapter} ${runState.history.length + 1}`}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{storyContent.genre}</span>
                    <span aria-hidden="true">·</span>
                    <span>{storyContent.readingTime}</span>
                  </div>
                  <h2 className="mt-1 font-display text-xl font-bold text-slate-900 sm:text-2xl">
                    {currentSceneText.title}
                  </h2>
                </div>

                <div className="flex items-center gap-2 text-xs font-semibold text-slate-600 tabular-nums">
                  <span>
                    {ui.stats.stepsTaken}: {runState.history.length}
                  </span>
                </div>
              </div>

              {/* Dynamic SVG Scene */}
              <div className="mt-5">
                <ChoiceSceneSvg
                  storyId={activeStoryId}
                  sceneId={currentSceneNode.id}
                  mood={currentSceneNode.mood}
                  items={runState.items}
                  isEnding={currentSceneNode.isEnding}
                  endingTier={currentSceneNode.endingTier}
                  sceneTitle={currentSceneText.title}
                  storyTitle={storyContent.title}
                />
              </div>

              {/* Story Narrative Prose */}
              <div className="mt-6">
                <p className="max-w-[68ch] text-base leading-relaxed text-slate-800 sm:text-[17px]">
                  {currentSceneText.body}
                </p>
              </div>

              {/* Interactive Choices OR Ending Outcome */}
              {!currentSceneNode.isEnding ? (
                <div className="mt-7">
                  <h3 className="text-xs font-semibold tracking-wide text-slate-500">
                    {ui.controls.chooseNext}
                  </h3>
                  <div className="mt-3 space-y-3">
                    {currentSceneNode.choices.map((option, idx) => {
                      const choiceCopy = currentSceneText.choices[option.id];
                      const missingRequired =
                        option.requiredItem && !runState.items.includes(option.requiredItem);
                      const requiredItemMeta = option.requiredItem
                        ? storyContent.items[option.requiredItem]
                        : null;
                      const grantedItemMeta = option.grantsItem
                        ? storyContent.items[option.grantsItem]
                        : null;

                      return (
                        <button
                          key={option.id}
                          type="button"
                          disabled={Boolean(missingRequired)}
                          onClick={() => handleChooseOption(option.id)}
                          className={`group flex min-h-[54px] w-full items-start justify-between gap-4 rounded-xl border p-4 text-start transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E40AF] ${
                            missingRequired
                              ? 'cursor-not-allowed border-slate-200 bg-slate-50 text-slate-400'
                              : 'border-[#E2E8F0] bg-[#F8FAFC] text-slate-900 hover:border-[#D97706] hover:bg-amber-50/50'
                          }`}
                        >
                          <div className="flex items-start gap-3.5">
                            <span
                              className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-xs font-bold tabular-nums ${
                                missingRequired
                                  ? 'bg-slate-200 text-slate-500'
                                  : 'bg-[#1E40AF] text-white group-hover:bg-[#D97706]'
                              }`}
                            >
                              {idx + 1}
                            </span>
                            <div>
                              <div className="text-sm font-semibold sm:text-base">
                                {choiceCopy?.label}
                              </div>
                              {choiceCopy?.hint && !missingRequired && (
                                <div className="mt-0.5 text-xs text-slate-500">
                                  {choiceCopy.hint}
                                </div>
                              )}
                              {grantedItemMeta && !missingRequired && (
                                <div className="mt-1 inline-flex items-center gap-1.5 text-xs font-medium text-[#D97706]">
                                  <KeyRound className="h-3.5 w-3.5" />
                                  <span>
                                    {ui.controls.grantsItem}: {grantedItemMeta.name}
                                  </span>
                                </div>
                              )}
                              {requiredItemMeta && (
                                <div
                                  className={`mt-1 inline-flex items-center gap-1.5 text-xs font-medium ${
                                    missingRequired ? 'text-slate-500' : 'text-[#059669]'
                                  }`}
                                >
                                  {missingRequired ? (
                                    <Lock className="h-3.5 w-3.5" />
                                  ) : (
                                    <CheckCircle2 className="h-3.5 w-3.5" />
                                  )}
                                  <span>
                                    {ui.controls.requiresItem}: {requiredItemMeta.name}
                                  </span>
                                </div>
                              )}
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ) : (
                <div className="mt-7 rounded-xl border border-emerald-200 bg-emerald-50/75 p-5 sm:p-6">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#059669]">
                    <Award className="h-4 w-4" />
                    <span>
                      {currentSceneNode.endingTier
                        ? ui.tiers[currentSceneNode.endingTier]
                        : ui.stats.endingReached}
                    </span>
                  </div>
                  <h3 className="mt-1.5 font-display text-xl font-bold text-slate-900">
                    {currentSceneText.endingTitle ?? currentSceneText.title}
                  </h3>
                  {currentSceneText.endingSummary && (
                    <p className="mt-2 text-sm leading-relaxed text-slate-700 sm:text-base">
                      {currentSceneText.endingSummary}
                    </p>
                  )}

                  <div className="mt-5 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={handleStepBack}
                      disabled={runState.history.length === 0}
                      className="inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border border-[#E2E8F0] bg-white px-4 py-2 text-sm font-semibold text-slate-800 transition-colors hover:border-[#1E40AF] hover:text-[#1E40AF] disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      <Undo2 className="h-4 w-4" />
                      <span>{ui.controls.stepBackExplore}</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleRestartStory}
                      className="inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-[#059669] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-emerald-700"
                    >
                      <RotateCcw className="h-4 w-4" />
                      <span>{ui.controls.replayFromStart}</span>
                    </button>
                  </div>
                </div>
              )}

              {/* Story Action Toolbar */}
              <div className="mt-7 flex flex-wrap items-center gap-2.5 border-t border-[#E2E8F0] pt-5">
                <button
                  type="button"
                  onClick={handleStepBack}
                  disabled={runState.history.length === 0}
                  className="inline-flex min-h-[40px] shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border border-[#E2E8F0] bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-[#1E40AF] hover:text-[#1E40AF] disabled:cursor-not-allowed disabled:opacity-45 sm:text-sm"
                >
                  <Undo2 className="h-4 w-4" />
                  <span>{ui.controls.stepBack}</span>
                </button>

                <button
                  type="button"
                  onClick={handleRestartStory}
                  className="inline-flex min-h-[40px] shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border border-[#E2E8F0] bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-[#D97706] hover:text-[#D97706] sm:text-sm"
                >
                  <RotateCcw className="h-4 w-4" />
                  <span>{ui.controls.restart}</span>
                </button>

                <button
                  type="button"
                  onClick={handleCopyDirectLink}
                  className="inline-flex min-h-[40px] shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border border-[#E2E8F0] bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-[#1E40AF] hover:text-[#1E40AF] sm:text-sm"
                >
                  {copySuccess ? (
                    <Check className="h-4 w-4 text-[#059669]" />
                  ) : (
                    <Link2 className="h-4 w-4" />
                  )}
                  <span>{copySuccess ? ui.controls.linkCopied : ui.controls.copyLink}</span>
                </button>

                <button
                  type="button"
                  onClick={handlePrint}
                  className="inline-flex min-h-[40px] shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border border-[#E2E8F0] bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-[#1E40AF] hover:text-[#1E40AF] sm:text-sm"
                >
                  <Printer className="h-4 w-4" />
                  <span>{ui.controls.printStory}</span>
                </button>
              </div>
            </section>

            {/* Right Sidebar: Counters, Clues, Endings, Notes, JSON Save (4 columns) */}
            <aside className="space-y-5 lg:col-span-4">
              {/* Counters & Completion Card */}
              <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="text-xs text-slate-500">{ui.stats.scenesVisited}</div>
                    <div className="mt-0.5 font-display text-2xl font-bold text-slate-900 tabular-nums">
                      {runState.visitedScenes.length}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-slate-500">{ui.stats.storyEndings}</div>
                    <div className="mt-0.5 font-display text-2xl font-bold text-[#059669] tabular-nums">
                      {activeDiscovered.length}/{storyGraph.endingIds.length}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-slate-500">{ui.stats.totalEndings}</div>
                    <div className="mt-0.5 font-display text-xl font-bold text-slate-900 tabular-nums">
                      {totalEndingsFound}/{totalEndingsPossible}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-slate-500">{ui.stats.completion}</div>
                    <div className="mt-0.5 font-display text-xl font-bold text-[#1E40AF] tabular-nums">
                      {overallCompletionPct}%
                    </div>
                  </div>
                </div>
                <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-[#059669] transition-all duration-300"
                    style={{ width: `${overallCompletionPct}%` }}
                  />
                </div>
              </div>

              {/* Clues & Items Carried */}
              <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5">
                <h3 className="font-display text-sm font-bold text-slate-900">
                  {ui.sidebar.cluesTitle}
                </h3>
                {runState.items.length === 0 ? (
                  <p className="mt-2 text-xs leading-relaxed text-slate-500">
                    {ui.sidebar.cluesEmpty}
                  </p>
                ) : (
                  <ul className="mt-3 space-y-2.5">
                    {runState.items.map((itemId) => {
                      const item = storyContent.items[itemId];
                      if (!item) return null;
                      return (
                        <li
                          key={itemId}
                          className="rounded-xl border border-amber-200 bg-amber-50/60 p-3"
                        >
                          <div className="flex items-center gap-2 text-xs font-bold text-[#D97706]">
                            <KeyRound className="h-3.5 w-3.5 shrink-0" />
                            <span>{item.name}</span>
                          </div>
                          <p className="mt-1 text-xs leading-relaxed text-slate-700">
                            {item.clue}
                          </p>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>

              {/* Discovered Endings Tracker */}
              <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5">
                <h3 className="font-display text-sm font-bold text-slate-900">
                  {ui.sidebar.endingsTitle} ({activeDiscovered.length}/{storyGraph.endingIds.length})
                </h3>
                <ul className="mt-3 space-y-2">
                  {storyGraph.endingIds.map((endId) => {
                    const isUnlocked = activeDiscovered.includes(endId);
                    const endScene = storyContent.scenes[endId];
                    const endNode = storyGraph.scenes[endId];
                    return (
                      <li
                        key={endId}
                        className={`flex items-start gap-2.5 rounded-xl border p-3 text-xs ${
                          isUnlocked
                            ? 'border-emerald-200 bg-emerald-50/70 text-slate-900'
                            : 'border-[#E2E8F0] bg-[#F8FAFC] text-slate-500'
                        }`}
                      >
                        {isUnlocked ? (
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#059669]" />
                        ) : (
                          <Lock className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
                        )}
                        <div>
                          <div className="font-semibold">
                            {isUnlocked
                              ? endScene?.endingTitle ?? endScene?.title
                              : ui.sidebar.undiscoveredEnding}
                          </div>
                          {isUnlocked && endNode?.endingTier && (
                            <div className="mt-0.5 text-[11px] font-medium text-[#059669]">
                              {ui.tiers[endNode.endingTier]}
                            </div>
                          )}
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>

              {/* Decision Log + Personal Notes */}
              <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5">
                <h3 className="font-display text-sm font-bold text-slate-900">
                  {ui.sidebar.historyTitle}
                </h3>
                {runState.history.length === 0 ? (
                  <p className="mt-2 text-xs text-slate-500">{ui.sidebar.historyEmpty}</p>
                ) : (
                  <ol className="mt-3 max-h-44 space-y-2 overflow-y-auto pe-1 text-xs">
                    {runState.history.map((step, i) => {
                      const sceneText = storyContent.scenes[step.sceneId];
                      const choiceText = sceneText?.choices[step.choiceId];
                      return (
                        <li
                          key={`${step.sceneId}-${i}`}
                          className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2"
                        >
                          <div className="font-semibold text-slate-500 tabular-nums">
                            {i + 1}. {sceneText?.title}
                          </div>
                          <div className="mt-0.5 font-medium text-slate-800">
                            → {choiceText?.label}
                          </div>
                        </li>
                      );
                    })}
                  </ol>
                )}

                <div className="mt-5 border-t border-[#E2E8F0] pt-4">
                  <label
                    htmlFor="choicecue-reader-notes"
                    className="block font-display text-sm font-bold text-slate-900"
                  >
                    {ui.sidebar.notesTitle}
                  </label>
                  <textarea
                    id="choicecue-reader-notes"
                    rows={3}
                    value={storage.notes[activeStoryId]}
                    onChange={(e) => handleNotesChange(e.target.value)}
                    placeholder={ui.sidebar.notesPlaceholder}
                    className="mt-2 w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3 text-xs leading-relaxed text-slate-800 placeholder:text-slate-400 focus:border-[#1E40AF] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              {/* Local JSON Export / Import */}
              <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5">
                <h3 className="font-display text-sm font-bold text-slate-900">
                  {ui.sidebar.saveToolsTitle}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">
                  {ui.sidebar.saveToolsDesc}
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={handleExportJson}
                    className="inline-flex min-h-[40px] flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg bg-[#1E40AF] px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-800"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>{ui.controls.exportJson}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="inline-flex min-h-[40px] flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-xs font-semibold text-slate-800 transition-colors hover:border-[#1E40AF] hover:text-[#1E40AF]"
                  >
                    <Upload className="h-3.5 w-3.5" />
                    <span>{ui.controls.importJson}</span>
                  </button>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="application/json,.json"
                    onChange={handleImportFile}
                    className="hidden"
                    aria-label={ui.controls.importJson}
                  />
                </div>
                {importFeedback && (
                  <p
                    className={`mt-2.5 text-xs font-medium ${
                      importFeedback.type === 'success' ? 'text-[#059669]' : 'text-red-600'
                    }`}
                  >
                    {importFeedback.message}
                  </p>
                )}
              </div>
            </aside>
          </div>
        </main>

        {/* Media.net Ad Slot 1: Between Interactive Story and Editorial SEO Section */}
        <AdSlot
          slotId="mid-content"
          label={ui.ads.sponsoredSlot}
          reservedText={ui.ads.adSpaceReserved}
        />

        {/* Editorial SEO, How-To, Privacy Notice, FAQ, and Contextual Affiliate Shelf */}
        <EditorialSection ui={ui} />

        {/* Media.net Ad Slot 2: Bottom Responsive Unit */}
        <AdSlot
          slotId="bottom-responsive"
          label={ui.ads.sponsoredSlot}
          reservedText={ui.ads.adSpaceReserved}
        />

        {/* Clean Footer */}
        <footer className="border-t border-[#E2E8F0] bg-white py-8">
          <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 text-xs text-slate-600 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <div>
              <span className="font-display font-bold text-slate-900">ChoiceCue</span>
              <span className="mx-2 text-slate-300">·</span>
              <span>{ui.footer.tagline}</span>
            </div>
            <div>
              <span>{ui.footer.canonicalNote} </span>
              <a
                href={CANONICAL_ORIGIN}
                className="font-semibold text-[#1E40AF] hover:underline"
              >
                {CANONICAL_ORIGIN}
              </a>
            </div>
          </div>
        </footer>
      </div>

      {/* Print-Only Story Chronicle */}
      <PrintChronicle
        storyGraph={storyGraph}
        storyContent={storyContent}
        runState={runState}
        notes={storage.notes[activeStoryId]}
        ui={ui}
      />
    </div>
  );
}
