export function formatHyperfollow(url: string): string {
  if (url.startsWith('http')) {
    return url
  }
  return `https://distrokid.com/hyperfollow/zigo/${url}`
}
