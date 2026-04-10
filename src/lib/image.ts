// Warm-gray shimmer SVG used as blurDataURL on every next/image.
// Keeps loading states on-brand without needing per-image plaiceholder processing.

const shimmerSvg = `<svg width="8" height="8" xmlns="http://www.w3.org/2000/svg">
  <rect width="8" height="8" fill="#E8E4DF"/>
</svg>`

const toBase64 = (str: string): string =>
  typeof window === 'undefined'
    ? Buffer.from(str).toString('base64')
    : window.btoa(str)

export const blurDataURL = `data:image/svg+xml;base64,${toBase64(shimmerSvg)}`
