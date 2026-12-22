// Single place for the domain and the public contact links.
// Only these contact channels may appear on the site: email, LinkedIn, GitHub.
export const SITE = {
  url: 'https://resume.chaiwatgo.com',
  email: 'chaiwat_khongmueng@hotmail.com',
  linkedin: 'https://www.linkedin.com/in/chaiwat-khongmueng-487b40339/',
  github: 'https://github.com/Bundyv11',
  githubName: 'Bundyv11',
};

export type Lang = 'en' | 'th';
export const LANGS: Lang[] = ['en', 'th'];

/** Path of the same page in another language. Paths always end with a slash. */
export function swapLang(path: string, to: Lang): string {
  const bare = path.replace(/^\/th(\/|$)/, '/');
  return to === 'th' ? ('/th' + bare).replace(/\/+$/, '/') : bare;
}

export function href(lang: Lang, path: string): string {
  const p = path.startsWith('/') ? path : '/' + path;
  return lang === 'th' ? '/th' + p : p;
}
