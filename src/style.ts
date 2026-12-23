/**
 * The page's CSS: the tabs, the bookmarks and where things sit. The buttons,
 * fields, the loading bar and the empty states are playhound's kit classes
 * (ph-*, see kit.ts); colours are the app's CSS custom properties.
 */
export const CSS = `
.phb { display: flex; flex-direction: column; flex: 1; min-height: 0; gap: 6px; padding: 8px 10px 10px; color: var(--text); font-size: 12.5px; }
.phb * { box-sizing: border-box; }
.phb-tabs { display: flex; gap: 4px; min-width: 0; align-items: center; overflow-x: auto; }
.phb-tab { display: flex; align-items: center; flex: 0 1 190px; min-width: 68px; border-radius: var(--radius-sm, 6px); background: var(--bg-850); color: var(--text-muted); transition: background var(--dur-fast, 120ms), color var(--dur-fast, 120ms); }
.phb-tab:hover:not([data-current]) { background: var(--bg-800); color: var(--text); }
.phb-tab[data-current] { color: var(--text); background: var(--accent-soft); box-shadow: inset 0 -2px var(--accent); }
.phb-pick { flex: 1; min-width: 0; text-align: left; padding: 0 10px; height: 30px; border: 0; background: none; font: inherit; color: inherit; cursor: pointer; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.phb-pick:focus-visible { outline: 2px solid var(--accent); outline-offset: -2px; border-radius: var(--radius-sm, 6px); }
.phb-tab .phb-btn { width: 22px; height: 22px; margin-right: 4px; }
.phb-rename { flex: 1; }
.phb-bar { display: flex; align-items: center; gap: 4px; min-width: 0; }
.phb-mark:focus-visible, .phb-open:focus-visible { outline: 2px solid var(--accent); outline-offset: 1px; }
/* The kit's buttons set their own display: hidden still hides. */
.phb [hidden] { display: none; }
.phb-addr { flex: 1; height: 30px; padding: 0 12px; border-radius: 99px; font-size: 13px; }
.phb-info { display: flex; align-items: center; gap: 8px; min-width: 0; min-height: 22px; padding: 0 4px; }
.phb-blocker { flex: none; color: var(--text-muted); font-size: 12px; }
.phb-title { flex: 1; min-width: 0; color: var(--text-muted); font-size: 12px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.phb-error { color: var(--danger); }
.phb-link { flex: none; padding: 0 2px; border: 0; background: none; font: inherit; font-size: 12px; }
.phb-marks { display: flex; gap: 4px; min-width: 0; padding: 0 2px 2px; overflow-x: auto; scrollbar-width: none; }
.phb-marks::-webkit-scrollbar { display: none; }
.phb-marks[hidden] { display: none; }
.phb-mark { flex: none; max-width: 160px; height: 22px; padding: 0 9px; border: 1px solid var(--border); border-radius: 99px; background: var(--bg-850); color: var(--text-muted); font: inherit; font-size: 11.5px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; cursor: pointer; }
.phb-mark:hover { color: var(--text); border-color: var(--border-strong); }
.phb-frame { position: relative; flex: 1; min-height: 0; display: flex; flex-direction: column; }
.phb-progress { position: absolute; left: 0; right: 0; top: -4px; height: 2px; background: none; opacity: 0; transition: opacity var(--dur, 200ms); }
.phb-progress[data-on] { opacity: 1; }
.phb-manage { flex: 1; min-height: 0; display: flex; flex-direction: column; gap: 8px; padding: 12px; border-radius: var(--radius-md, 10px); background: var(--bg-900); overflow: hidden; }
.phb-manage[hidden], .phb-view[hidden] { display: none; }
.phb-manage-head { display: flex; align-items: center; gap: 8px; }
.phb-manage-head b { flex: 1; font-size: 13px; font-weight: 600; color: var(--text); }
.phb-list { flex: 1; min-height: 0; overflow-y: auto; display: flex; flex-direction: column; gap: 2px; margin: 0; padding: 0; list-style: none; }
.phb-item { display: flex; align-items: center; gap: 4px; min-height: 40px; padding: 2px 4px 2px 10px; border-radius: var(--radius-sm, 6px); }
.phb-item:hover { background: var(--bg-850); }
.phb-open { flex: 1; min-width: 0; display: flex; flex-direction: column; align-items: flex-start; gap: 1px; padding: 4px 0; border: 0; background: none; color: var(--text); font: inherit; text-align: left; cursor: pointer; }
.phb-open span { max-width: 100%; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.phb-open small { max-width: 100%; color: var(--text-faint); font-size: 11px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.phb-empty { flex: 1; color: var(--text-faint); font-size: 12px; }
.phb-view { flex: 1; min-height: 0; border-radius: var(--radius-md, 10px); background: var(--bg-900); border: 0; display: flex; align-items: center; justify-content: center; color: var(--text-faint); font-size: 12px; text-align: center; padding: 16px; }
`
