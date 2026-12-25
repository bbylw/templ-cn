export function initCompile(): void {
  const figure = document.querySelector<HTMLElement>('[data-compile]');
  if (!figure) return;

  const panes = figure.querySelectorAll<HTMLElement>('.pane');
  const sourceLines = Array.from(panes[0]?.querySelectorAll<HTMLElement>('.cl') ?? []);
  const outputLines = Array.from(panes[1]?.querySelectorAll<HTMLElement>('.cl') ?? []);
  const replay = figure.querySelector<HTMLButtonElement>('[data-compile-replay]');
  if (!sourceLines.length || !outputLines.length) return;

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let timers: number[] = [];

  const reset = (): void => {
    timers.forEach((timer) => window.clearTimeout(timer));
    timers = [];
    figure.classList.remove('is-compiling');
    figure.querySelectorAll<HTMLElement>('.cl').forEach((line) => line.classList.remove('is-on'));
  };

  const run = (): void => {
    reset();

    if (reduceMotion) {
      figure.querySelectorAll<HTMLElement>('.cl').forEach((line) => line.classList.add('is-on'));
      return;
    }

    figure.classList.add('is-compiling');
    const step = 62;
    const start = 140;

    sourceLines.forEach((line, index) => {
      timers.push(window.setTimeout(() => line.classList.add('is-on'), start + index * step));
    });

    const outputStart = start + sourceLines.length * step + 420;
    outputLines.forEach((line, index) => {
      timers.push(window.setTimeout(() => line.classList.add('is-on'), outputStart + index * 38));
    });

    timers.push(
      window.setTimeout(() => figure.classList.remove('is-compiling'), outputStart + outputLines.length * 38 + 360),
    );
  };

  replay?.addEventListener('click', run);

  if (reduceMotion) {
    run();
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        observer.disconnect();
        run();
      }
    },
    { threshold: 0.25 },
  );

  observer.observe(figure);
}
