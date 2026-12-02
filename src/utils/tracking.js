// Minimal click/lead tracker using localStorage; can be replaced with analytics later.
// Stores event names and small non-personal payloads only, and never leaves the browser.
const KEY = 'mmx-tracking'
const MAX_EVENTS = 100

export function getEvents() {
  try {
    return JSON.parse(localStorage.getItem(KEY) || '[]')
  } catch {
    return []
  }
}

export function track(eventName, payload = {}) {
  try {
    const events = getEvents()
    events.push({ event: eventName, at: new Date().toISOString(), ...payload })
    localStorage.setItem(KEY, JSON.stringify(events.slice(-MAX_EVENTS)))
  } catch {
    // Storage can be unavailable (private mode, quota); tracking is best-effort.
  }
}
