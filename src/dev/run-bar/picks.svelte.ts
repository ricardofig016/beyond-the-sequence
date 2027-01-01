// The components chosen in the lab. Every bar design is built from these.
import { Compass, FingerprintPattern, Lighthouse, Orbit, Sprout } from '@lucide/svelte';
import type { Component } from 'svelte';
import type { ConvergenceProps, DeckProps, Icon, ItemProps, SettingsProps, VitalsProps } from './model.ts';

export interface Variant<P extends Record<string, any>> { id: string; title: string; component: Component<P> }

function variants<P extends Record<string, any>>(modules: Record<string, unknown>, first: string): Variant<P>[] {
  return Object.entries(modules as Record<string, { default: Component<P>; meta?: { title: string } }>)
    .filter(([, module]) => module.meta)
    .map(([path, module]) => ({ id: path.slice(path.lastIndexOf('/') + 1, -'.svelte'.length), title: module.meta!.title, component: module.default }))
    .sort((a, b) => Number(b.id === first) - Number(a.id === first));
}

export const items = variants<ItemProps>(import.meta.glob('./components/items/*.svelte', { eager: true }), 'bare');
export const vitals = variants<VitalsProps>(import.meta.glob('./components/vitals/*.svelte', { eager: true }), 'tubes-2');
export const convergences = variants<ConvergenceProps>(import.meta.glob('./components/convergence/*.svelte', { eager: true }), 'plaque');
export const decks = variants<DeckProps>(import.meta.glob('./components/deck/*.svelte', { eager: true }), 'pile');
export const settings = variants<SettingsProps>(import.meta.glob('./components/settings/*.svelte', { eager: true }), 'gear');
export const stabilityIcons: { id: string; title: string; icon: Icon }[] = [
  { id: 'compass', title: 'Compass', icon: Compass },
  { id: 'fingerprint', title: 'Fingerprint', icon: FingerprintPattern },
  { id: 'roots', title: 'Seedling', icon: Sprout },
  { id: 'lighthouse', title: 'Lighthouse', icon: Lighthouse },
  { id: 'orbit', title: 'Orrery', icon: Orbit },
];

const lists = { item: items, vitals, convergence: convergences, deck: decks, settings, stabilityIcon: stabilityIcons };
export type Slot = keyof typeof lists;

export const picks = $state<Record<Slot, string>>({
  ...(Object.fromEntries(Object.entries(lists).map(([slot, list]) => [slot, list[0].id])) as Record<Slot, string>),
  ...JSON.parse(localStorage.getItem('run-bar-picks-2') ?? '{}'),
});

export function pick(slot: Slot, id: string) {
  picks[slot] = id;
  localStorage.setItem('run-bar-picks-2', JSON.stringify(picks));
}

const chosen = <T extends { id: string }>(list: T[], id: string) => list.find((entry) => entry.id === id) ?? list[0];

/** The picked components, ready to render: `<parts.Item {item} />`. */
export const parts = {
  get Item() { return chosen(items, picks.item).component; },
  get Vitals() { return chosen(vitals, picks.vitals).component; },
  get Convergence() { return chosen(convergences, picks.convergence).component; },
  get Deck() { return chosen(decks, picks.deck).component; },
  get Settings() { return chosen(settings, picks.settings).component; },
  get stabilityIcon() { return chosen(stabilityIcons, picks.stabilityIcon).icon; },
};
