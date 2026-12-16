const KEY = 'feedbackDraft'

export function saveDraft(message) {
  try {
    sessionStorage.setItem(KEY, message)
  } catch {
    // storage unavailable: ignore
  }
}

export function loadDraft() {
  try {
    return sessionStorage.getItem(KEY) || ''
  } catch {
    return ''
  }
}

export function clearDraft() {
  try {
    sessionStorage.removeItem(KEY)
  } catch {
    // storage unavailable: ignore
  }
}