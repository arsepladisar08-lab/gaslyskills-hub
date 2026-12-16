export type ThemeMode = 'light' | 'dark';

const THEME_STORAGE_KEY = 'gaslyskills_theme';

export function getInitialTheme(): ThemeMode {
  if (typeof window === 'undefined') return 'light';
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'dark' || saved === 'light') return saved;
  } catch {
    // Abaikan jika localStorage dibatasi
  }
  if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    return 'dark';
  }
  return 'light';
}

export function applyThemeToDom(mode: ThemeMode): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  if (mode === 'dark') {
    root.classList.add('dark');
  } else {
    root.classList.remove('dark');
  }
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, mode);
  } catch {
    // Abaikan
  }
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) {
    metaTheme.setAttribute('content', mode === 'dark' ? '#13141B' : '#FFFFFF');
  }
}

interface ViewTransitionLike {
  ready: Promise<void>;
}

/**
 * Mengganti tema dengan efek radial circle-reveal dari koordinat klik tombol tema.
 * Menggunakan View Transitions API bila tersedia, dengan fallback overlay halus.
 */
export function transitionThemeRadial(
  nextMode: ThemeMode,
  onCommit: (mode: ThemeMode) => void,
  origin?: { x: number; y: number }
): void {
  const reducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const x = origin?.x ?? (typeof window !== 'undefined' ? window.innerWidth - 48 : 0);
  const y = origin?.y ?? 32;

  const doc = document as Document & {
    startViewTransition?: (cb: () => void) => ViewTransitionLike;
  };

  if (reducedMotion || typeof document === 'undefined') {
    applyThemeToDom(nextMode);
    onCommit(nextMode);
    return;
  }

  const maxRadius = Math.hypot(
    Math.max(x, window.innerWidth - x),
    Math.max(y, window.innerHeight - y)
  );

  if (typeof doc.startViewTransition === 'function') {
    const transition = doc.startViewTransition(() => {
      applyThemeToDom(nextMode);
      onCommit(nextMode);
    });
    transition.ready
      .then(() => {
        document.documentElement.animate(
          {
            clipPath: [
              `circle(0px at ${x}px ${y}px)`,
              `circle(${maxRadius}px at ${x}px ${y}px)`
            ]
          },
          {
            duration: 520,
            easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
            pseudoElement: '::view-transition-new(root)'
          }
        );
      })
      .catch(() => {
        // Fallback diam bila transisi dibatalkan
      });
    return;
  }

  // Fallback radial pulse untuk browser tanpa View Transitions API
  const veil = document.createElement('div');
  veil.style.cssText = [
    'position:fixed',
    'inset:0',
    'z-index:9999',
    'pointer-events:none',
    `background:${nextMode === 'dark' ? '#13141B' : '#FFFFFF'}`,
    `clip-path:circle(0px at ${x}px ${y}px)`,
    'transition:clip-path 460ms cubic-bezier(0.22, 1, 0.36, 1), opacity 220ms ease'
  ].join(';');
  document.body.appendChild(veil);

  requestAnimationFrame(() => {
    veil.style.clipPath = `circle(${maxRadius}px at ${x}px ${y}px)`;
  });

  setTimeout(() => {
    applyThemeToDom(nextMode);
    onCommit(nextMode);
    veil.style.opacity = '0';
    setTimeout(() => veil.remove(), 230);
  }, 240);
}
