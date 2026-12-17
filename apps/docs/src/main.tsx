import React from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';
import { DesignSystemBoard } from './DesignSystemBoard';
import WorkbenchClonePage from './WorkbenchClonePage';
import PageWorkbenchPage from './PageWorkbenchPage';
import { getTypographyCssVariables } from '../../../packages/tokens/src/typography';
import { getColorCssVariables } from '../../../packages/tokens/src/semantic-colors';
import { getFoundationCssVariables } from '../../../packages/tokens/src/foundations';
import { componentCssVariables } from '../../../packages/tokens/src/components';
// oxlint-disable-next-line import/no-unassigned-import -- global stylesheet is loaded for its side effect
import './styles.css';

for (const [name, value] of Object.entries(getTypographyCssVariables())) {
  document.documentElement.style.setProperty(name, value);
}
for (const [name, value] of Object.entries(getColorCssVariables())) {
  document.documentElement.style.setProperty(name, value);
}
for (const [name, value] of Object.entries(getFoundationCssVariables())) {
  document.documentElement.style.setProperty(name, value);
}
for (const [name, value] of Object.entries(componentCssVariables)) {
  document.documentElement.style.setProperty(name, value);
}

createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    {new URLSearchParams(window.location.search).get('view') === 'page-workbench' ? (
      <PageWorkbenchPage />
    ) : new URLSearchParams(window.location.search).get('view') === 'workbench' ? (
      <WorkbenchClonePage />
    ) : new URLSearchParams(window.location.search).get('view') === 'docs' ? (
      <App />
    ) : (
      <DesignSystemBoard />
    )}
  </React.StrictMode>,
);
