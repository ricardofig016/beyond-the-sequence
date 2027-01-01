// The components chosen in the lab. Every bar design is built from these.
import { Anchor, Brain, Flame, Hourglass, Scale } from '@lucide/svelte';
import type { Component } from 'svelte';
import type { ConvergenceProps, DeckProps, Icon, ItemProps, SettingsProps, VitalsProps } from './model.ts';

export interface Variant<P extends Record<string, any>> { id: string; title: string; component: Component<P> }

function variants<P extends Record<string, any>>(modules: Record<string, unknown>, first: string): Variant<P>[] {
  return Object.entries(modules as Record<string, { default: Component<P>; meta?: { title: string } }>)
    .filter(([, module]) => module.meta)
    .map(([path, module]) => ({ id: path.slice(path.lastIndexOf('/') + 1, -'.svelte'.length), title: module.meta!.title, component: module.default }))
    .sort((a, b) => Number(b.id === first) - Number(a.id === first));
}

export const items = variants<ItemProps>(import.meta.glob('./components/items/*.svelte', { eager: true }), 'socket');
export const vitals = variants<VitalsProps>(import.meta.glob('./components/vitals/*.svelte', { eager: true }), 'tubes');
export const convergences = variants<ConvergenceProps>(import.meta.glob('./components/convergence/*.svelte', { eager: true }), 'moon');
export const decks = variants<DeckProps>(import.meta.glob('./components/deck/*.svelte', { eager: true }), 'pile');
export const settings = variants<SettingsProps>(import.meta.glob('./components/settings/*.svelte', { eager: true }), 'medallion');
export const stabilityIcons: { id: string; title: string; icon: Icon }[] = [
  { id: 'anchor', title: 'Anchor', icon: Anchor },
  { id: 'brain', title: 'Mind', icon: Brain },
  { id: 'scale', title: 'Scales', icon: Scale },
  { id: 'flame', title: 'Flame', icon: Flame },
  { id: 'hourglass', title: 'Hourglass', icon: Hourglass },
];

const lists = { item: items, vitals, convergence: convergences, deck: decks, settings, stabilityIcon: stabilityIcons };
export type Slot = keyof typeof lists;

export const picks = $state<Record<Slot, string>>({
  ...(Object.fromEntries(Object.entries(lists).map(([slot, list]) => [slot, list[0].id])) as Record<Slot, string>),
  ...JSON.parse(localStorage.getItem('run-bar-picks') ?? '{}'),
});

export function pick(slot: Slot, id: string) {
  picks[slot] = id;
  localStorage.setItem('run-bar-picks', JSON.stringify(picks));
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
