const STORAGE_KEY = 'templ-theme';

function readPreference(): string | null {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

export function initTheme(): void {
  const root = document.documentElement;
  const button = document.querySelector<HTMLButtonElement>('[data-theme-toggle]');
  const meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');

  const sync = (): void => {
    const dark = root.dataset.theme === 'dark';
    button?.setAttribute('aria-pressed', String(dark));
    if (meta) meta.setAttribute('content', dark ? '#0C0E11' : '#F2EFE7');
  };

  sync();

  button?.addEventListener('click', () => {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next;
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* storage is optional */
    }
    sync();
  });

  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (event) => {
    if (readPreference()) return;
    root.dataset.theme = event.matches ? 'dark' : 'light';
    sync();
  });
}
