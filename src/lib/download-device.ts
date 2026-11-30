export function detectDownloadDevice(userAgent: string, platform: string, maxTouchPoints: number) {
  const device = `${userAgent} ${platform}`;
  if (/android|iphone|ipad|ipod|\bios\b|openharmony|harmony\s?os|ohos/i.test(device)) return 'h5';
  if (/mac/i.test(platform) && maxTouchPoints > 1) return 'h5';
  if (/windows|\bwin(?:32|64)\b/i.test(device)) return 'windows';
  if (/macintosh|mac\s?os|macintel|macppc|\bmac\b/i.test(device)) return 'macos';
  return null;
}
