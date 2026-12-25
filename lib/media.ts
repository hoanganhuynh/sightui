export const MEDIA_BASE_URL = (
  process.env.NEXT_PUBLIC_MEDIA_BASE_URL ??
  "https://pub-4a6bc9f1d2a944978617c20f1958a273.r2.dev"
).replace(/\/+$/, "")

/** Returns Cloudflare R2 MP4 and WebM URLs for an offloaded demo clip slug. */
export function r2Video(slug: string): { mp4: string; webm: string } {
  const clean = slug.replace(/^\/+/, "")
  return {
    mp4: `${MEDIA_BASE_URL}/demo/${clean}.mp4`,
    webm: `${MEDIA_BASE_URL}/demo/${clean}.webm`,
  }
}
