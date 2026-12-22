import '@fontsource/cinzel/latin-500.css';
import '@fontsource/cinzel/latin-700.css';
import '@fontsource/eb-garamond/latin-400.css';
import '@fontsource/eb-garamond/latin-400-italic.css';
import './app.css';
import { mount } from 'svelte';
import App from './App.svelte';

const target = document.getElementById('app')!;

const path = location.pathname.replace(/\/$/, '');
const devRoot = `${import.meta.env.BASE_URL}dev`;

if (import.meta.env.DEV && (path === devRoot || path === `${devRoot}/cursors`)) {
  void import('./dev/DevApp.svelte').then(({ default: DevApp }) => mount(DevApp, {
    target,
    props: { page: path === devRoot ? 'hub' : 'cursors' },
  }));
} else {
  mount(App, { target });
}
