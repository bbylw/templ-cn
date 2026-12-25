import { defineConfig } from 'vite-plus';
import { categories, tasks } from './src/data/tasks';

const escapeHtml = (value: string): string =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const copyIcon = `<svg viewBox="0 0 20 20" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true" focusable="false"><rect x="7.2" y="7.2" width="9.6" height="9.6" rx="1.2"></rect><path d="M12.8 4.4V3.2H3.2v9.6h1.2" stroke-linecap="square"></path></svg>`;

const renderGroups = (): string =>
  categories
    .map((category) => {
      const items = tasks.filter((task) => task.cat === category.id);
      const rows = items
        .map((task) => {
          const command = task.commands.join('\n');
          const meta = task.meta?.length
            ? `<p class="task-meta">${task.meta.map((entry) => `<span>${escapeHtml(entry)}</span>`).join('')}</p>`
            : '';
          return `<article class="task" id="task-${task.id}" data-task="${task.id}" data-cat="${category.id}">
  <div class="task-id">
    <h4><code>${escapeHtml(task.name)}</code></h4>
    <p class="task-desc">${escapeHtml(task.desc)}</p>
    ${meta}
  </div>
  <div class="cmd-block">
    <pre class="code" data-lang="sh"><code>${escapeHtml(command)}</code></pre>
    <button class="copy-btn on-dark" type="button" data-copy="${escapeHtml(command)}" aria-label="复制 ${escapeHtml(task.name)} 任务的命令">${copyIcon}<span>复制</span></button>
  </div>
</article>`;
        })
        .join('\n');

      return `<section class="cmd-group" data-group="${category.id}">
  <div class="group-head">
    <h3>${category.label}</h3>
    <p>${category.caption}</p>
    <span class="group-count" data-group-count>${items.length}</span>
  </div>
  ${rows}
</section>`;
    })
    .join('\n');

export default defineConfig({
  base: '/',
  plugins: [
    {
      name: 'inject-task-index',
      transformIndexHtml(html: string) {
        return html.replace('<!-- tasks -->', () => renderGroups());
      },
    },
  ],
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    target: 'baseline-widely-available',
  },
  fmt: {
    singleQuote: true,
    printWidth: 120,
  },
  lint: {
    ignorePatterns: ['dist/**', 'node_modules/**'],
    options: {
      typeAware: true,
      typeCheck: true,
    },
  },
});
