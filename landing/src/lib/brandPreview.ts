import { useEffect, useSyncExternalStore } from 'react'

/**
 * Brand preview: switch the whole landing between the two proposals, Rovai and Stelaris, to compare
 * them side by side without keeping two copies of the site (BRAND.md §15).
 *
 * Stelaris is the default (December 2026); Rovai is the alternative a visitor can pick.
 * - Colors and elevation: <html data-brand="stelaris"> swaps the tokens (brand/tokens.css). index.html
 *   ships the attribute and drops it before first paint when Rovai was picked, so there is no flash.
 * - Marks: components render both marks and CSS shows the one for the active brand ([data-brand-only]).
 * - Name: copy is written once, as "Stelaris", in content/copy.ts. When Rovai is picked, every visible
 *   "Stelaris" (text, alt, aria-label, title, the tab title) becomes "Rovai". Subtrees marked
 *   [data-brand-keep] are left alone.
 *
 * The choice is kept in this browser only (localStorage). Turn the switch off with SHOW_BRAND_SWITCH.
 */
// Hex values here are preview data only (theme-color meta, swatches in the switch); the page itself
// takes every color from brand/tokens.css. Swatches: paper, primary, accent.
export const BRANDS = {
  rovai: { name: 'Rovai', themeColor: '#f6f4ee', swatches: ['#f6f4ee', '#565f2d', '#b4643c'] },
  stelaris: { name: 'Stelaris', themeColor: '#F1F2F4', swatches: ['#F1F2F4', '#34486A', '#9C7A4C'] },
} as const

export type BrandKey = keyof typeof BRANDS

/** The brand the page is written and prerendered in. */
export const DEFAULT_BRAND: BrandKey = 'stelaris'

const STORAGE_KEY = 'rovai.brand'
const listeners = new Set<() => void>()

function read(): BrandKey {
  return document.documentElement.dataset.brand === 'stelaris' ? 'stelaris' : 'rovai'
}

export function setBrand(brand: BrandKey) {
  const root = document.documentElement
  if (brand === 'rovai') delete root.dataset.brand
  else root.dataset.brand = brand
  try {
    localStorage.setItem(STORAGE_KEY, brand)
  } catch {
    // Private mode or storage off: the switch still works for this visit.
  }
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', BRANDS[brand].themeColor)
  swapName(document.documentElement, brand)
  listeners.forEach((l) => l())
}

/** The active brand. Renders as the default on the server and during hydration, then the real value. */
export function useBrand() {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb)
      return () => listeners.delete(cb)
    },
    read,
    () => DEFAULT_BRAND,
  )
}

// --- Name swap -------------------------------------------------------------------------------

const SKIP = new Set(['SCRIPT', 'STYLE', 'NOSCRIPT', 'TEXTAREA', 'INPUT'])
const ATTRS = ['alt', 'aria-label', 'title', 'placeholder'] as const

function pattern(from: string) {
  return new RegExp(`\\b${from}\\b`, 'g')
}

function swapName(root: Node, brand: BrandKey) {
  const from = brand === 'stelaris' ? BRANDS.rovai.name : BRANDS.stelaris.name
  const to = BRANDS[brand].name
  const re = pattern(from)
  const kept = (el: Element | null) => Boolean(el?.closest('[data-brand-keep]'))

  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT, {
    acceptNode(node) {
      if (node.nodeType === Node.ELEMENT_NODE) {
        const el = node as Element
        if (SKIP.has(el.tagName) || el.hasAttribute('data-brand-keep')) return NodeFilter.FILTER_REJECT
      }
      return NodeFilter.FILTER_ACCEPT
    },
  })
  if (kept(root.nodeType === Node.ELEMENT_NODE ? (root as Element) : root.parentElement)) return

  for (let node: Node | null = walker.currentNode; node; node = walker.nextNode()) {
    if (node.nodeType === Node.TEXT_NODE) {
      const text = node.nodeValue
      if (text && text.includes(from)) node.nodeValue = text.replace(re, to)
    } else if (node.nodeType === Node.ELEMENT_NODE) {
      const el = node as Element
      for (const attr of ATTRS) {
        const value = el.getAttribute(attr)
        if (value && value.includes(from)) el.setAttribute(attr, value.replace(re, to))
      }
    }
  }
}

/**
 * Keeps the name in step with what React renders later (sheets, success states, route changes).
 * Call once at the root, after hydration, so React never sees text it did not render.
 */
export function useBrandNameSwap() {
  useEffect(() => {
    // The sections below the hero hydrate later, each in its own Suspense boundary (App.tsx). Renaming
    // their text before React has hydrated them is a hydration mismatch (React error #418, and React
    // throws that HTML away), so the first pass waits until the page is idle, after hydration.
    const first = () => {
      const brand = read()
      if (brand !== DEFAULT_BRAND) swapName(document.documentElement, brand)
    }
    const idle = typeof window.requestIdleCallback === 'function'
    const id = idle ? window.requestIdleCallback(first, { timeout: 3000 }) : window.setTimeout(first, 1200)
    const observer = new MutationObserver((records) => {
      const brand = read()
      if (brand === DEFAULT_BRAND) return
      for (const r of records) {
        if (r.type === 'childList') r.addedNodes.forEach((n) => swapName(n, brand))
        else swapName(r.target, brand)
      }
    })
    observer.observe(document.documentElement, {
      subtree: true,
      childList: true,
      characterData: true,
      attributes: true,
      attributeFilter: [...ATTRS],
    })
    return () => {
      if (idle) window.cancelIdleCallback(id)
      else window.clearTimeout(id)
      observer.disconnect()
    }
  }, [])
}
