import { codeTextOf } from './highlight';

let toastTimer = 0;

function showToast(message: string): void {
  const toast = document.querySelector<HTMLElement>('[data-toast]');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('is-on');
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove('is-on'), 1900);
}

async function writeClipboard(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.append(area);
    area.select();
    const copied = document.execCommand('copy');
    area.remove();
    return copied;
  }
}

function labelOf(button: HTMLButtonElement): HTMLElement | null {
  return button.querySelector('span');
}

export function initCopy(): void {
  document.addEventListener('click', async (event) => {
    const button = (event.target as Element | null)?.closest<HTMLButtonElement>('.copy-btn');
    if (!button) return;

    let text = button.dataset.copy ?? '';
    if (!text) {
      const card = button.closest('.code-card');
      text = card ? codeTextOf(card) : '';
    }
    if (!text) return;

    const copied = await writeClipboard(text);
    if (!copied) {
      showToast('复制失败，请手动选择命令');
      return;
    }

    const label = labelOf(button);
    const previous = label?.textContent ?? '复制';
    button.dataset.state = 'done';
    if (label) label.textContent = '已复制';
    showToast('已复制到剪贴板');

    window.setTimeout(() => {
      delete button.dataset.state;
      if (label) label.textContent = previous;
    }, 1700);
  });
}
