# Changelog

## 0.4.1

For playhound 2.2.8 and newer (plugin API 7).

- **Try again** shows when a page fails to load. It never did: the error line was drawn and the rest of the bar was skipped, so the star and the bookmarks bar could be stale too.
- The line saying that four tabs are open stays four seconds, instead of going at the page's next update.
- Tabs close and open with drawn icons, light up under the pointer, and show keyboard focus.
- The bookmarks bar and list are built again only when the bookmarks change, so hover and the bar's scroll position hold while a page loads.
- Buttons, fields, the loading bar and the empty states are playhound's own (its plugin kit); on a playhound without the kit the plugin brings a copy, so it looks the same there.

## 0.4.0

For playhound 2.2.8 and newer (plugin API 7); the shortcuts and the uBlock Origin label need playhound 2.4.8. Thanks to FapLandPartyDev.

- **Tabs**: up to four, with a + button, closing and switching. The four are shared with other plugins' web pages.
- **Browser keys** while a page or the address bar has focus (playhound 2.4.8 and newer): Ctrl+T and Ctrl+W for a new and a closed tab, Ctrl+Shift+T to reopen the last one, Ctrl+Tab and Ctrl+PageDown / PageUp to switch, Ctrl+1–4 and Ctrl+9 to pick one, Ctrl+L for the address, Ctrl+R or F5 to reload, Ctrl+D to bookmark, Alt+Left / Right / Home, and Ctrl+plus / minus / 0 to zoom.
- Shows **uBlock Origin** when playhound's desktop app has it running (2.4.8 and newer), or **Basic ad blocking** with playhound's own list.
- Music in a tab keeps playing when you switch views (playhound 2.4.8 and newer); close the tab to stop it.

## 0.3.0

For playhound 2.2.8 and newer (plugin API 7).

- The plugin contract (`src/types.ts`) is playhound's API 7 copy. The browser works as before.

## 0.1.0

First version, for playhound 2.0's desktop app.

- A **Browser** page on the stage: address bar with search, back, forward, reload and stop, home, the page title and a loading bar.
- Up to 12 bookmarks under the bar; the last page comes back next time.
- Settings: home page, search address, page zoom.
- A palette command, **Open the browser**.
