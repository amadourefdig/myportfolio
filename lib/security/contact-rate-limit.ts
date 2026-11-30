const WINDOW_MS = 15 * 60 * 1000
const MAX_ATTEMPTS = 3
const attemptsByAddress = new Map<string, number[]>()

export function allowContactAttempt(address: string, now = Date.now()) {
  if (attemptsByAddress.size > 1000) {
    for (const [key, attempts] of attemptsByAddress) {
      const recent = attempts.filter((time) => now - time < WINDOW_MS)
      if (recent.length) attemptsByAddress.set(key, recent)
      else attemptsByAddress.delete(key)
    }
  }

  const recentAttempts = (attemptsByAddress.get(address) ?? []).filter((time) => now - time < WINDOW_MS)
  if (recentAttempts.length >= MAX_ATTEMPTS) {
    attemptsByAddress.set(address, recentAttempts)
    return false
  }

  recentAttempts.push(now)
  attemptsByAddress.set(address, recentAttempts)
  return true
}
