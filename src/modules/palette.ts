import { categories, tasks } from '../data/tasks';

const categoryLabel = (id: string): string => categories.find((category) => category.id === id)?.label ?? '';

export function initPalette(onPick: (id: string) => void): void {
  const dialog = document.getElementById('palette') as HTMLDialogElement | null;
  const input = document.getElementById('palette-input') as HTMLInputElement | null;
  const list = document.getElementById('palette-list');

  if (!dialog || !input || !list) return;

  let results = tasks;
  let active = 0;

  const setActive = (index: number): void => {
    if (!results.length) return;
    active = (index + results.length) % results.length;
    list.querySelectorAll<HTMLElement>('.palette-item').forEach((item, position) => {
      item.setAttribute('aria-selected', String(position === active));
      if (position === active) item.scrollIntoView({ block: 'nearest' });
    });
    input.setAttribute('aria-activedescendant', `pal-${results[active].id}`);
  };

  const paint = (): void => {
    const query = input.value.trim().toLowerCase();
    results = tasks.filter((task) => {
      const haystack = `${task.name} ${task.desc} ${task.commands.join(' ')} ${categoryLabel(task.cat)}`.toLowerCase();
      return !query || haystack.includes(query);
    });

    if (!results.length) {
      list.innerHTML = '<li class="palette-empty">没有匹配的任务</li>';
      input.removeAttribute('aria-activedescendant');
      return;
    }

    list.innerHTML = results
      .map(
        (task, index) =>
          `<li class="palette-item" role="option" id="pal-${task.id}" data-id="${task.id}" aria-selected="${index === 0}"><span class="p-name">${task.name}</span><span class="p-desc">${task.desc}</span><span class="p-cat">${categoryLabel(task.cat)}</span></li>`,
      )
      .join('');
    active = 0;
    setActive(0);
  };

  const choose = (id: string): void => {
    dialog.close();
    onPick(id);
  };

  const open = (): void => {
    input.value = '';
    paint();
    if (!dialog.open) dialog.showModal();
    input.focus();
  };

  document.querySelectorAll('[data-palette-open]').forEach((trigger) => {
    trigger.addEventListener('click', open);
  });

  input.addEventListener('input', paint);

  input.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActive(active + 1);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActive(active - 1);
    } else if (event.key === 'Enter') {
      event.preventDefault();
      if (results[active]) choose(results[active].id);
    }
  });

  list.addEventListener('click', (event) => {
    const item = (event.target as Element | null)?.closest<HTMLElement>('.palette-item');
    if (item?.dataset.id) choose(item.dataset.id);
  });

  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });

  dialog.addEventListener('close', () => {
    input.blur();
  });

  document.addEventListener('keydown', (event) => {
    const typing = (event.target as HTMLElement | null)?.closest('input, textarea, [contenteditable="true"]');
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      open();
      return;
    }
    if (event.key === '/' && !typing && !dialog.open && !event.metaKey && !event.ctrlKey) {
      const search = document.querySelector<HTMLInputElement>('#task-search');
      if (search) {
        event.preventDefault();
        document.getElementById('commands')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        search.focus({ preventScroll: true });
      }
    }
  });
}
