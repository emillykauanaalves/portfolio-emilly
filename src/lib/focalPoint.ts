export function getFocalPoint(image?: any, fallback = '50% 50%'): string {
  if (image?.hotspot?.x != null && image?.hotspot?.y != null) {
    const x = Math.round(image.hotspot.x * 100)
    const y = Math.round(image.hotspot.y * 100)
    return `${x}% ${y}%`
  }
  return fallback
}