/**
 * A stand-in for playhound's ctx, for the harness: web pages whose state a
 * test sets (a failed load, a title arriving), storage, settings. Only what
 * the plugin uses.
 */

import type { PageDef, PluginContext, WebViewState } from '../src/types.ts'

export interface FakeView {
  state: WebViewState
  went: string[]
  reloads: number
  destroyed: boolean
  /** The page reports a change, as playhound passes it on. */
  set: (change: Partial<WebViewState>) => void
}

export function fakeCtx(o: { store?: Record<string, unknown> } = {}) {
  const store = new Map<string, unknown>(Object.entries(o.store ?? {}))
  const settings: Record<string, unknown> = {}
  const views: FakeView[] = []
  let page: PageDef | null = null

  const ctx = {
    settings: {
      get: (k: string) => settings[k],
      set: (k: string, v: unknown) => void (settings[k] = v),
      onChange: () => () => {},
    },
    storage: {
      get: async (k: string) => store.get(k),
      set: async (k: string, v: unknown) => void store.set(k, v),
      del: async (k: string) => void store.delete(k),
    },
    ui: {
      style: () => {},
      settings: () => {},
      page: (def: PageDef) => void (page = def),
      openPage: () => {},
    },
    commands: { register: () => true },
    safety: { panicked: () => false },
    webview: {
      available: true,
      create: (opts: { url?: string } = {}) => {
        const heard = new Set<(s: WebViewState) => void>()
        const v: FakeView = {
          state: { url: opts.url ?? '', title: '', loading: false, canGoBack: false, canGoForward: false, error: null, media: false, audible: false, fullscreen: false, focused: false, shown: false },
          went: [],
          reloads: 0,
          destroyed: false,
          set(change) {
            v.state = { ...v.state, ...change }
            heard.forEach(fn => fn(v.state))
          },
        }
        views.push(v)
        return {
          attach: () => {},
          navigate: (url: string) => {
            v.went.push(url)
            v.set({ url, error: null })
          },
          back: () => {},
          forward: () => {},
          reload: () => void v.reloads++,
          stop: () => {},
          setZoom: () => {},
          state: () => v.state,
          onState: (fn: (s: WebViewState) => void) => {
            heard.add(fn)
            return () => heard.delete(fn)
          },
          destroy: () => void (v.destroyed = true),
          get destroyed() {
            return v.destroyed
          },
        }
      },
    },
    log: () => {},
  }

  return { ctx: ctx as unknown as PluginContext, store, views, page: () => page! }
}
