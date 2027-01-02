import type { EditorExtension, EditorChoice, TokenRun } from '../editor/extensions.js';

/** Shared active picker/trigger session state for token-editor and rich-text-editor. */
export interface EditorSession {
  extension: EditorExtension;
  query: string;
  from: number;
  to: number;
  revision: number;
  manual: boolean;
  token?: TokenRun;
  controller: AbortController;
  choices: readonly EditorChoice[];
  active: number;
  loading: boolean;
  error: boolean;
  external: boolean;
}

/** Safely abort an in-flight editor picker session query. */
export function abortEditorSession(session: EditorSession | undefined): void {
  session?.controller.abort();
}
