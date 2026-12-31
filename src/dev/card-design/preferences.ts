// The user's ranking of the lab's designs, best first. The reasons are in docs/design/possessions/card-design.md.
// Ids are paths under ./designs. A design in neither list is unjudged: it sits between the two and is marked new.

export const liked: readonly string[] = [
  'fronts/occult-grimoire',
  'fronts/object-case-file',
  'fronts/challenges-torn-leaf',
  'fronts/reliquary',
  'fronts/arcanum',
  'fronts/turning-prayer-drum',
  'fronts/challenges-astrolabe',
  'fronts/object-leaded-window',
  'fronts/identity-ribbon',

  'backs/backs-blasphemy',
  'backs/backs-crimson-moon',
  'backs/pathway-banner',
  'backs/backs-sealed-file',
  'backs/backs-bronze-table',
  'backs/gray-fog',

  'selectors/wax-drops',
  'selectors/prayer-beads',
  'selectors/sealed-drops',
  'selectors/bone-studs',

  'methods/brass-amulets',
  'methods/divining-stones',
  'methods/node-tokens',

  'costs/ritual-flame',
  'costs/spirit-flame',
  'costs/cogitation',

  'studies/challenges-peeking',
  'studies/identity-board',
  'studies/states-board',
  'studies/artfirst-artwork',
  'studies/artwork-ratio',
  'studies/backs-piles',
];

export const disliked: readonly string[] = [
  'fronts/occult-spirit-board',
  'fronts/turning-grimoire',
  'fronts/artfirst-keyhole',
  'fronts/artfirst-shard',
  'fronts/states-folio',

  'costs/spirit-pendulum',
  'costs/folio-seal',
  'costs/rose-window',
  'costs/case-seal',
  'costs/spirit-vision',
  'costs/spirit-threads',
  'costs/spirituality-wall',
  'costs/ether-aura',

  'tiers/crests',
];

/** Unjudged designs keep their alphabetical order. */
export function byPreference(a: string, b: string) {
  const rank = (id: string) =>
    liked.includes(id) ? liked.indexOf(id) : disliked.includes(id) ? liked.length + 1 + disliked.indexOf(id) : liked.length;
  return rank(a) - rank(b);
}

export const unjudged = (id: string) => !liked.includes(id) && !disliked.includes(id);
