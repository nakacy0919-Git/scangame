// Relative static assets work at a custom domain or a GitHub Pages subpath.
export function assetUrl(path) {
  return import.meta.env.BASE_URL + path.replace(/^\/+/, '');
}

export function scannerUrl(team, currentUrl = window.location.href) {
  const url = new URL(currentUrl);
  url.search = '';
  url.hash = '';
  url.searchParams.set('mode', 'scanner');
  if (team) url.searchParams.set('team', team);
  return url.href;
}

// Avoid downloading audio on every React render or before it is used.
export function createAudio(path) {
  const audio = new Audio();
  audio.preload = 'none';
  audio.src = assetUrl(path);
  return audio;
}
