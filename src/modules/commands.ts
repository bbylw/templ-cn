const normalize = (value: string): string => value.replace(/\s+/g, ' ').trim().toLowerCase();

export function initCommands(): void {
  const search = document.querySelector<HTMLInputElement>('#task-search');
  const chips = Array.from(document.querySelectorAll<HTMLButtonElement>('.chip[data-cat]'));
  const rows = Array.from(document.querySelectorAll<HTMLElement>('.task'));
  const groups = Array.from(document.querySelectorAll<HTMLElement>('.cmd-group'));
  const countLabel = document.querySelector<HTMLElement>('[data-cmd-count]');
  const empty = document.querySelector<HTMLElement>('[data-cmd-empty]');
  const clear = document.querySelector<HTMLButtonElement>('[data-clear-search]');
  const reset = document.querySelector<HTMLButtonElement>('[data-reset-filters]');

  if (!search || !rows.length) return;

  let category = 'all';

  const apply = (): void => {
    const query = normalize(search.value);
    const matchesQuery = rows.filter((row) => !query || normalize(row.textContent ?? '').includes(query));
    const perCategory = new Map<string, number>();
    for (const row of matchesQuery) {
      const cat = row.dataset.cat ?? '';
      perCategory.set(cat, (perCategory.get(cat) ?? 0) + 1);
    }

    let visible = 0;
    for (const group of groups) {
      let groupVisible = 0;
      group.querySelectorAll<HTMLElement>('.task').forEach((row) => {
        const show = matchesQuery.includes(row) && (category === 'all' || row.dataset.cat === category);
        row.hidden = !show;
        if (show) groupVisible += 1;
      });
      group.hidden = groupVisible === 0;
      visible += groupVisible;
      const badge = group.querySelector<HTMLElement>('[data-group-count]');
      if (badge) badge.textContent = String(groupVisible);
    }

    if (countLabel) countLabel.textContent = `显示 ${visible} 条任务`;
    if (empty) empty.hidden = visible !== 0;
    if (clear) clear.hidden = !search.value;

    chips.forEach((chip) => {
      const cat = chip.dataset.cat ?? 'all';
      const active = cat === category;
      chip.classList.toggle('is-active', active);
      chip.setAttribute('aria-pressed', String(active));
      const badge = chip.querySelector<HTMLElement>('[data-cat-count]');
      if (badge) {
        badge.textContent = String(cat === 'all' ? matchesQuery.length : (perCategory.get(cat) ?? 0));
      }
    });
  };

  search.addEventListener('input', apply);

  search.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && search.value) {
      event.preventDefault();
      search.value = '';
      apply();
    }
  });

  clear?.addEventListener('click', () => {
    search.value = '';
    search.focus();
    apply();
  });

  reset?.addEventListener('click', () => {
    search.value = '';
    category = 'all';
    apply();
    search.focus();
  });

  chips.forEach((chip) => {
    chip.addEventListener('click', () => {
      category = chip.dataset.cat ?? 'all';
      apply();
    });
  });

  apply();
}

export function focusTask(id: string): void {
  const row = document.getElementById(`task-${id}`);
  if (!row) return;

  const search = document.querySelector<HTMLInputElement>('#task-search');
  if (search?.value) {
    search.value = '';
    search.dispatchEvent(new Event('input'));
  }
  const allChip = document.querySelector<HTMLButtonElement>('.chip[data-cat="all"]');
  allChip?.click();

  row.hidden = false;
  const group = row.closest<HTMLElement>('.cmd-group');
  if (group) group.hidden = false;

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  row.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
  row.classList.add('is-target');
  window.setTimeout(() => row.classList.remove('is-target'), 2400);
}
