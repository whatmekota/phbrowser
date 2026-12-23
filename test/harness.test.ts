/**
 * The browser's own bar on a fake playhound and a DOM (happy-dom): the page
 * mounted as the stage does, and the web page's state set as playhound
 * reports it.
 */

import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { Window } from 'happy-dom'
import activate from '../src/index.ts'
import { fakeCtx } from './fakectx.ts'

const win = new Window()
const g = globalThis as any
g.document = win.document
g.window = win
g.requestAnimationFrame = (fn: () => void) => setTimeout(fn, 0)

const tick = () => new Promise(r => setTimeout(r, 0))

async function open(store: Record<string, unknown> = {}) {
  const f = fakeCtx({ store })
  activate(f.ctx)
  const el = document.createElement('div')
  document.body.append(el)
  const leave = f.page().mount(el) as () => void
  await tick()
  const one = <T extends HTMLElement = HTMLElement>(sel: string) => el.querySelector<T>(sel)!
  return {
    f,
    el,
    one,
    view: () => f.views[0],
    leave() {
      leave()
      el.remove()
    },
  }
}

const FAILED = { code: -105, description: 'ERR_NAME_NOT_RESOLVED', url: 'https://nowhere.example/' }

describe('Browser on a fake playhound', () => {
  it('offers "Try again" when a page fails to load, and takes it away once one loads', async () => {
    const p = await open()
    const retry = p.one<HTMLButtonElement>('[data-act="retry"]')
    assert.equal(retry.hidden, true)
    p.view().set({ loading: false, error: FAILED })
    assert.match(p.one('.phb-title').textContent!, /Couldn't open the page: ERR_NAME_NOT_RESOLVED/)
    assert.equal(retry.hidden, false)
    retry.click()
    assert.equal(p.view().went.at(-1), FAILED.url)
    assert.equal(retry.hidden, true)
    assert.equal(p.one('.phb-title').classList.contains('phb-error'), false)
    p.leave()
  })

  it('keeps the star and the bookmarks bar right while an error shows', async () => {
    const p = await open({ bookmarks: [{ url: 'https://one.example/', title: 'One' }] })
    p.view().set({ url: 'https://one.example/', error: FAILED })
    assert.equal(p.one('[data-act="mark"]').getAttribute('aria-pressed'), 'true')
    assert.equal(p.one('.phb-marks').hidden, false)
    assert.equal(p.el.querySelectorAll('.phb-mark').length, 1)
    p.leave()
  })
})
