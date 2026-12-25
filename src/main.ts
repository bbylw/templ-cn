import './styles/tokens.css';
import './styles/base.css';
import './styles/layout.css';
import './styles/sections.css';
import './styles/ui.css';

import { paintCodeBlocks } from './modules/highlight';
import { initCopy } from './modules/copy';
import { initTheme } from './modules/theme';
import { initTabs } from './modules/tabs';
import { initCommands, focusTask } from './modules/commands';
import { initPalette } from './modules/palette';
import { initCompile } from './modules/compile';
import { initReveal, initNavState } from './modules/reveal';

paintCodeBlocks();
initTheme();
initCopy();
initTabs();
initCommands();
initPalette(focusTask);
initCompile();
initReveal();
initNavState();
