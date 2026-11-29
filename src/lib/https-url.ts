export function getHttpsUrl(value: string): string | undefined {
  if (/[\s\\\u0000-\u001f\u007f]/.test(value) || !/^https:\/\/[^/]/i.test(value)) return undefined;
  try {
    const url = new URL(value);
    return url.hostname && !url.username && !url.password ? value : undefined;
  } catch {
    return undefined;
  }
}
