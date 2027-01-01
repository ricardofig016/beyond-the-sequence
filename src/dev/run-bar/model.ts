// The contract between the run bar lab, the bar designs and the components they are built from.
import { Heart } from '@lucide/svelte';
import { finalSequence } from '../../engine/convergence.ts';
import type { PathwayRef } from '../../ui/card/model.ts';
import { health, type VitalColour } from './colours.ts';

export type Icon = typeof Heart;

export interface HudItem {
  /** Unique within the run, so two copies of one item can sit side by side. */
  id: string;
  name: string;
  image: string;
  /** The art is a full rectangle rather than a cut-out object. */
  painting: boolean;
  /** Only consumables have uses. */
  uses?: { left: number; max: number };
}

export interface HudModel {
  pathway: PathwayRef;
  convergence: number;
  hp: number;
  maxHp: number;
  stability: number;
  maxStability: number;
  stabilityColour: VitalColour;
  money: number;
  floor: number;
  deck: number;
  items: HudItem[];
  consumables: HudItem[];
}

export interface HudProps {
  hud: HudModel;
  onDeck: () => void;
  onSettings: () => void;
}

export interface ItemProps { item: HudItem; size?: number }
export interface VitalsProps { hud: HudModel; layout?: 'row' | 'column'; icon: Icon }
export interface ConvergenceProps { value: number; size?: number }
export interface DeckProps { hud: HudModel; onclick: () => void; width?: number }
export interface SettingsProps { onclick: () => void; size?: number }

export const itemTip = ({ name, uses }: HudItem) => (uses ? `${name} · ${uses.left} of ${uses.max} uses` : name);

export const convergenceTip = (value: number) => `Convergence ${value} · Run ends at Sequence ${finalSequence(value)}`;

export const vitalsOf = (hud: HudModel, stabilityIcon: Icon) => [
  { label: 'Health', icon: Heart, value: hud.hp, max: hud.maxHp, tint: health.lit, ...shades(health) },
  { label: 'Stability', icon: stabilityIcon, value: hud.stability, max: hud.maxStability, tint: hud.stabilityColour.lit, ...shades(hud.stabilityColour) },
];

const shades = ({ deep, lit, sign }: VitalColour) => ({ deep, lit, sign });
