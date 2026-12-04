import { createHighlighterCore } from 'shiki/core';
import { createJavaScriptRegexEngine } from 'shiki/engine/javascript';
import type { ExampleProject } from '@/features/services/example-projects';

export interface HighlightedProject extends Omit<ExampleProject, 'beforeCode' | 'afterCode'> {
  beforeHtml: string;
  afterHtml: string;
}

// The JavaScript regex engine does not load WebAssembly, so the highlighter also runs in the jsdom tests.
const highlighterPromise = createHighlighterCore({
  themes: [import('shiki/themes/github-dark.mjs')],
  langs: [import('shiki/langs/typescript.mjs')],
  engine: createJavaScriptRegexEngine()
});

async function highlightCode(code: string): Promise<string> {
  const highlighter = await highlighterPromise;
  return highlighter.codeToHtml(code, { lang: 'typescript', theme: 'github-dark' });
}

// The page runs this function at build time, so the browser does not download the highlighter.
export async function highlightProject(project: ExampleProject): Promise<HighlightedProject> {
  const { beforeCode, afterCode, ...details } = project;
  const beforeHtml = await highlightCode(beforeCode);
  const afterHtml = await highlightCode(afterCode);

  return { ...details, beforeHtml, afterHtml };
}
