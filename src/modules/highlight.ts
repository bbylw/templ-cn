const KEYWORDS = new Set([
  'package',
  'templ',
  'func',
  'return',
  'if',
  'else',
  'for',
  'range',
  'switch',
  'case',
  'default',
  'var',
  'const',
  'type',
  'struct',
  'interface',
  'import',
  'defer',
  'go',
  'chan',
  'select',
  'map',
  'nil',
  'true',
  'false',
]);

const escapeHtml = (value: string): string => value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const token = (cls: string, text: string): string => `<span class="${cls}">${escapeHtml(text)}</span>`;

function highlightLine(line: string, lang: string): string {
  let out = '';
  let index = 0;
  const length = line.length;

  while (index < length) {
    const char = line[index];
    const next = line[index + 1];

    if (lang === 'sh' && char === '#') {
      out += token('tok-com', line.slice(index));
      break;
    }

    if (lang !== 'sh' && char === '/' && next === '/') {
      out += token('tok-com', line.slice(index));
      break;
    }

    if (lang !== 'sh' && char === '/' && next === '*') {
      const end = line.indexOf('*/', index + 2);
      const stop = end === -1 ? length : end + 2;
      out += token('tok-com', line.slice(index, stop));
      index = stop;
      continue;
    }

    if (line.startsWith('<!--', index)) {
      const end = line.indexOf('-->', index + 4);
      const stop = end === -1 ? length : end + 3;
      out += token('tok-com', line.slice(index, stop));
      index = stop;
      continue;
    }

    if (char === '"' || char === "'" || char === '`') {
      let cursor = index + 1;
      while (cursor < length) {
        if (line[cursor] === '\\') {
          cursor += 2;
          continue;
        }
        if (line[cursor] === char) {
          cursor += 1;
          break;
        }
        cursor += 1;
      }
      out += token('tok-str', line.slice(index, cursor));
      index = cursor;
      continue;
    }

    if (lang === 'templ' && char === '<' && /[A-Za-z/]/.test(next ?? '')) {
      let cursor = index + 1;
      if (line[cursor] === '/') cursor += 1;
      const nameStart = cursor;
      while (cursor < length && /[A-Za-z0-9:-]/.test(line[cursor])) cursor += 1;
      if (cursor > nameStart) {
        out += escapeHtml(line.slice(index, nameStart)) + token('tok-tag', line.slice(nameStart, cursor));
        index = cursor;
        continue;
      }
    }

    if (/[A-Za-z_$]/.test(char)) {
      let cursor = index;
      while (cursor < length && /[A-Za-z0-9_$]/.test(line[cursor])) cursor += 1;
      const word = line.slice(index, cursor);
      out += KEYWORDS.has(word) ? token('tok-key', word) : escapeHtml(word);
      index = cursor;
      continue;
    }

    if (/[0-9]/.test(char)) {
      let cursor = index;
      while (cursor < length && /[0-9.]/.test(line[cursor])) cursor += 1;
      out += token('tok-num', line.slice(index, cursor));
      index = cursor;
      continue;
    }

    out += escapeHtml(char);
    index += 1;
  }

  return out;
}

export function paintCodeBlocks(root: ParentNode = document): void {
  root.querySelectorAll<HTMLElement>('pre[data-lang] > code').forEach((code) => {
    if (code.dataset.painted === 'true') return;
    const lang = code.parentElement?.dataset.lang ?? 'go';
    const raw = code.textContent ?? '';
    code.innerHTML = raw
      .split('\n')
      .map(
        (line) => `<span class="cl${line.trim() ? '' : ' is-empty'}">${line ? highlightLine(line, lang) : ''}</span>`,
      )
      .join('');
    code.dataset.painted = 'true';
  });
}

export function codeTextOf(container: Element): string {
  const code = container.querySelector('pre > code');
  return (code?.textContent ?? '').replace(/\u00a0/g, ' ');
}
