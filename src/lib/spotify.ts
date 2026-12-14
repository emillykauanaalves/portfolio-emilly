export function getSpotifyEmbedUrl(url?: string | null): string | null {
  if (!url) return null

  const match = url.match(
    /open\.spotify\.com\/(?:intl-[a-z-]+\/)?(episode|show|track|playlist)\/([A-Za-z0-9]+)/i
  )
  if (!match) return null

  const tipo = match[1].toLowerCase()
  const id = match[2]

  return `https://open.spotify.com/embed/${tipo}/${id}?utm_source=generator&theme=0`
}