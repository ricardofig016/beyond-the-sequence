import '@fontsource/cinzel/latin-500.css';
import '@fontsource/cinzel/latin-700.css';
import '@fontsource/eb-garamond/latin-400.css';
import '@fontsource/eb-garamond/latin-400-italic.css';
import './app.css';
import { mount } from 'svelte';
import App from './App.svelte';

const target = document.getElementById('app')!;

// Card text must never be laid out with a fallback font, so wait for the card faces before the first mount.
const fonts = Promise.allSettled(
  ['500 16px Cinzel', '700 16px Cinzel', "400 16px 'EB Garamond'", "italic 400 16px 'EB Garamond'"].map((font) => document.fonts.load(font)),
);

const path = location.pathname.replace(/\/$/, '');
const devRoot = `${import.meta.env.BASE_URL}dev`;
const devPages = new Map([
  [devRoot, 'hub'],
  [`${devRoot}/run-bar`, 'run-bar'],
  [`${devRoot}/cards`, 'cards'],
  [`${devRoot}/card-design`, 'card-design'],
  [`${devRoot}/cursors`, 'cursors'],
  [`${devRoot}/scrollbars`, 'scrollbars'],
  [`${devRoot}/favicons`, 'favicons'],
  [`${devRoot}/items`, 'items'],
] as const);
const devPage = devPages.get(path);

if (import.meta.env.DEV && devPage) {
  void Promise.all([import('./dev/DevApp.svelte'), fonts]).then(([{ default: DevApp }]) => mount(DevApp, {
    target,
    props: { page: devPage },
  }));
} else {
  void fonts.then(() => mount(App, { target }));
}
