<script lang="ts">
  import gsap from 'gsap';
  import { untrack } from 'svelte';
  import { reduceMotion } from '../../ui/motion.ts';

  /** A number that counts to its new value and flashes green or red on the way. */
  let { value }: { value: number } = $props();
  const shown = $state(untrack(() => ({ value })));
  let element: HTMLElement;

  $effect(() => {
    const to = value;
    const from = untrack(() => shown.value);
    if (to === from) return;
    const tween = gsap.to(shown, { value: to, duration: reduceMotion ? 0 : 0.5, snap: { value: 1 }, ease: 'power2.out' });
    if (!reduceMotion) gsap.fromTo(element, { color: to > from ? '#8dff9c' : '#ff6b60' }, { color: '', duration: 0.7, clearProps: 'color', overwrite: true });
    return () => tween.kill();
  });
</script>

<span bind:this={element}>{shown.value}</span>

<style>
  span { font-variant-numeric: lining-nums tabular-nums; }
</style>
