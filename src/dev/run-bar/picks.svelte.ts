// The components chosen in the lab. Every bar design is built from these.
import { Anchor, Brain, Compass, FingerprintPattern, Flame, Hourglass, Lighthouse, Orbit, Scale, Sprout, VenetianMask } from '@lucide/svelte';
import type { Component } from 'svelte';
import { stabilityColours } from './colours.ts';
import type { ConvergenceProps, DeckProps, Icon, ItemProps, SettingsProps, VitalsProps } from '../../ui/hud/model.ts';

export interface Variant<P extends Record<string, any>> { id: string; title: string; component: Component<P> }

// `order` runs from the newest and favourite designs down to the ones moved aside. Nothing is removed from the lab.
function variants<P extends Record<string, any>>(modules: Record<string, unknown>, order: string[]): Variant<P>[] {
  return Object.entries(modules as Record<string, { default: Component<P>; meta?: { title: string } }>)
    .filter(([, module]) => module.meta)
    .map(([path, module]) => ({ id: path.slice(path.lastIndexOf('/') + 1, -'.svelte'.length), title: module.meta!.title, component: module.default }))
    .sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id));
}

export const items = variants<ItemProps>(import.meta.glob('./components/items/*.svelte', { eager: true }), ['bare', 'niche', 'socket']);
export const vitals = variants<VitalsProps>(import.meta.glob('./components/vitals/*.svelte', { eager: true }), ['tubes-6', 'tubes-5', 'tubes-4', 'tubes-3', 'tubes', 'tubes-2', 'flasks', 'numerals']);
export const convergences = variants<ConvergenceProps>(import.meta.glob('./components/convergence/*.svelte', { eager: true }), [
  'moon-6', 'moon-7', 'moon-3', 'moon-4', 'moon-5', 'moon-2', 'moon-numeral', 'plaque', 'drum', 'star', 'moon', 'beads', 'clock', 'orbit', 'seal',
]);
export const decks = variants<DeckProps>(import.meta.glob('./components/deck/*.svelte', { eager: true }), ['pile-2', 'pile', 'fan']);
export const settings = variants<SettingsProps>(import.meta.glob('./components/settings/*.svelte', { eager: true }), [
  'meshed-3', 'meshed-4', 'meshed-5', 'meshed-2', 'meshed', 'gear', 'valve', 'gauge', 'medallion', 'diamond',
]);
export const stabilityIcons: { id: string; title: string; icon: Icon }[] = [
  { id: 'brain', title: 'Mind', icon: Brain },
  { id: 'anchor', title: 'Anchor', icon: Anchor },
  { id: 'scale', title: 'Scales', icon: Scale },
  { id: 'flame', title: 'Flame', icon: Flame },
  { id: 'hourglass', title: 'Hourglass', icon: Hourglass },
  { id: 'compass', title: 'Compass', icon: Compass },
  { id: 'fingerprint', title: 'Fingerprint', icon: FingerprintPattern },
  { id: 'roots', title: 'Seedling', icon: Sprout },
  { id: 'lighthouse', title: 'Lighthouse', icon: Lighthouse },
  { id: 'orbit', title: 'Orrery', icon: Orbit },
  { id: 'mask', title: 'Venetian mask', icon: VenetianMask },
];

const lists = { item: items, vitals, convergence: convergences, deck: decks, settings, stabilityIcon: stabilityIcons, stabilityColour: stabilityColours };
export type Slot = keyof typeof lists;

export const picks = $state<Record<Slot, string>>({
  ...(Object.fromEntries(Object.entries(lists).map(([slot, list]) => [slot, list[0].id])) as Record<Slot, string>),
  ...JSON.parse(localStorage.getItem('run-bar-picks-7') ?? '{}'),
});

export function pick(slot: Slot, id: string) {
  picks[slot] = id;
  localStorage.setItem('run-bar-picks-7', JSON.stringify(picks));
}

const chosen = <T extends { id: string }>(list: T[], id: string) => list.find((entry) => entry.id === id) ?? list[0];

/** The picked components, ready to render: `<parts.Item {item} />`. */
export const parts = {
  get Item() { return chosen(items, picks.item).component; },
  get Vitals() { return chosen(vitals, picks.vitals).component; },
  get Convergence() { return chosen(convergences, picks.convergence).component; },
  get Deck() { return chosen(decks, picks.deck).component; },
  get Settings() { return chosen(settings, picks.settings).component; },
  get stabilityColour() { return chosen(stabilityColours, picks.stabilityColour); },
  get stabilityIcon() { return chosen(stabilityIcons, picks.stabilityIcon).icon; },
};
