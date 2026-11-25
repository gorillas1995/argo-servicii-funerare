import { siteUrl } from '@/lib/site'

/**
 * IndexNow key. The same string is the public file name and the file body:
 * https://www.pompe-funebrebucuresti.ro/c60037b7444f119270a31e32e3648613.txt
 * Do not POST this payload from the app. Submit it only after the file is live.
 */
export const indexNowKey = 'c60037b7444f119270a31e32e3648613'

export const indexNowKeyLocation = `${siteUrl}/${indexNowKey}.txt`

/** Body for a manual POST to https://api.indexnow.org/indexnow. */
export function buildIndexNowPayload(urlList: string[]) {
  const host = new URL(siteUrl).host
  return {
    host,
    key: indexNowKey,
    keyLocation: indexNowKeyLocation,
    urlList,
  }
}
