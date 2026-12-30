export function safeRedirectPath(value) {
  if (typeof value !== 'string') return null

  const target = value.trim()

  if (!target.startsWith('/') || target.startsWith('//') || target.startsWith('/\\')) {
    return null
  }

  const pathname = target.split(/[?#]/, 1)[0].toLowerCase()

  if (pathname === '/login' || pathname === '/accesscode') {
    return null
  }

  return target
}
