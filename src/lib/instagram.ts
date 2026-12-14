export function getInstagramEmbedUrl(url?: string | null): string | null {
  if (!url) return null

  const match = url.match(
    /instagram\.com\/(?:[^/]+\/)?(reel|reels|p|tv)\/([A-Za-z0-9_-]+)/i
  )
  if (!match) return null

  const tipoBruto = match[1].toLowerCase()
  const tipo = tipoBruto === 'reels' ? 'reel' : tipoBruto
  const codigo = match[2]

  return `https://www.instagram.com/${tipo}/${codigo}/embed/captioned/`
}