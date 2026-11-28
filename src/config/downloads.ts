import { identity } from '../../site.config.js';

export const download = {
  windowsUrl: identity.windowsUrl,
  macUrl: identity.macUrl,
  buttonText: '立即下载千问办公',
  trackClick: false,
};

export type DownloadPlatform = 'windows' | 'mac' | 'auto';

export function isWindowsDesktop(platform: string, userAgent: string): boolean {
  if (/Android|iPhone|iPad|iPod|Windows Phone|Mobile/i.test(userAgent)) return false;
  return /^(?:win32|win64|windows)$/i.test(platform) || /Windows NT/i.test(userAgent);
}
