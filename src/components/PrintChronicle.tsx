import React from 'react';
import type { UiTranslation } from '../i18n/types';
import type { LocalizedStoryContent, StoryGraph, StoryRunState } from '../types/story';

interface PrintChronicleProps {
  storyGraph: StoryGraph;
  storyContent: LocalizedStoryContent;
  runState: StoryRunState;
  notes: string;
  ui: UiTranslation;
}

export const PrintChronicle: React.FC<PrintChronicleProps> = ({
  storyGraph,
  storyContent,
  runState,
  notes,
  ui,
}) => {
  const currentSceneNode = storyGraph.scenes[runState.currentSceneId];
  const currentSceneText = storyContent.scenes[runState.currentSceneId];

  return (
    <article className="hidden print:block print:bg-white print:text-slate-900">
      <header className="border-b border-slate-300 pb-4">
        <p className="text-xs text-slate-500">
          {ui.print.generatedOn} · https://choicecue.bastelar.com
        </p>
        <h1 className="mt-1 font-display text-2xl font-bold text-slate-900">
          {storyContent.title}
        </h1>
        <p className="mt-1 text-sm text-slate-600">{storyContent.subtitle}</p>
      </header>

      {runState.items.length > 0 && (
        <section className="mt-5 border-b border-slate-200 pb-4">
          <h2 className="font-display text-base font-bold text-slate-900">
            {ui.print.cluesCarried}
          </h2>
          <ul className="mt-2 space-y-1 text-sm text-slate-700">
            {runState.items.map((itemId) => {
              const item = storyContent.items[itemId];
              if (!item) return null;
              return (
                <li key={itemId}>
                  <strong className="font-semibold">{item.name}:</strong> {item.clue}
                </li>
              );
            })}
          </ul>
        </section>
      )}

      <section className="mt-5 space-y-4">
        <h2 className="font-display text-base font-bold text-slate-900">
          {ui.print.pathLog}
        </h2>
        {runState.history.map((step, index) => {
          const sceneText = storyContent.scenes[step.sceneId];
          const choiceText = sceneText?.choices[step.choiceId];
          return (
            <div key={`${step.sceneId}-${index}`} className="border-b border-slate-200 pb-3">
              <div className="text-xs font-semibold text-slate-500 tabular-nums">
                {ui.stats.chapter} {index + 1} · {sceneText?.title}
              </div>
              <p className="mt-1 text-sm leading-relaxed text-slate-800">{sceneText?.body}</p>
              {choiceText && (
                <p className="mt-2 text-sm font-semibold text-blue-900">
                  → {choiceText.label}
                </p>
              )}
            </div>
          );
        })}

        <div className="pt-2">
          <div className="text-xs font-semibold text-slate-500 tabular-nums">
            {currentSceneNode?.isEnding
              ? ui.print.endingReached
              : `${ui.stats.chapter} ${runState.history.length + 1}`}{' '}
            · {currentSceneText?.endingTitle ?? currentSceneText?.title}
          </div>
          <p className="mt-1 text-sm leading-relaxed text-slate-900">
            {currentSceneText?.body}
          </p>
          {currentSceneText?.endingSummary && (
            <p className="mt-2 text-sm font-medium text-emerald-800">
              {currentSceneText.endingSummary}
            </p>
          )}
        </div>
      </section>

      {notes.trim().length > 0 && (
        <section className="mt-6 border-t border-slate-300 pt-4">
          <h2 className="font-display text-base font-bold text-slate-900">
            {ui.print.personalNotes}
          </h2>
          <p className="mt-2 whitespace-pre-wrap text-sm text-slate-700">{notes}</p>
        </section>
      )}
    </article>
  );
};
