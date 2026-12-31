// The user's ranking of the lab's designs, best first.
// Ids are paths under ./designs. A design in neither list is unjudged: it comes before both and is marked new.

/** Add each new design at the top of this list, so the newest comes first. */
export const recent: readonly string[] = [
  'fronts/plain-art-gilded-dark-2',
  'fronts/plain-art-gilded-dark',
];

export const liked: readonly string[] = [
  'fronts/plain-art-gilded',
  'fronts/plain-art',
  'fronts/plain-art-beads',
  'fronts/plain-art-framed',
  'fronts/occult-grimoire',
  'fronts/object-case-file',
  'fronts/challenges-torn-leaf',
  'fronts/reliquary',
  'fronts/reliquary-nocturne',
  'fronts/reliquary-votive',
  'fronts/plain-ornament',
  'fronts/plain-layers',
  'fronts/arcanum',
  'fronts/rite-offering',
  'fronts/arcana-crimson-star',
  'fronts/turning-prayer-drum',
  'fronts/challenges-astrolabe',
  'fronts/arcana-blasphemy',
  'fronts/object-leaded-window',
  'fronts/identity-ribbon',

  'backs/backs-aureole',
  'backs/backs-blasphemy',
  'backs/backs-crimson-moon',
  'backs/pathway-banner',
  'backs/backs-sealed-file',
  'backs/backs-bronze-table',
  'backs/gray-fog',

  'selectors/wax-drops',
  'selectors/prayer-beads',

  'methods/brass-amulets',
  'methods/divining-stones',
  'methods/node-tokens',

  'costs/spirit-flame-pathway',
  'costs/spirit-flame',
  'costs/ritual-flame',
  'costs/cogitation',

  'tiers/crest-tracery',
  'tiers/crests',

  'studies/challenges-peeking',
  'studies/identity-board',
  'studies/states-board',
  'studies/artfirst-artwork',
  'studies/artwork-ratio',
  'studies/backs-piles',
];

export const disliked: readonly string[] = [
  'fronts/plain-colour',
  'fronts/rite-altar-cloth',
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

  'tiers/crest-luminaries',
  'tiers/crest-seals',
];

export function byPreference(a: string, b: string) {
  const rank = (id: string) => {
    if (liked.includes(id)) return liked.indexOf(id);
    if (disliked.includes(id)) return liked.length + disliked.indexOf(id);
    // Unjudged: ahead of everything, in the order of `recent`.
    return (recent.includes(id) ? recent.indexOf(id) : recent.length) - recent.length - 1;
  };
  return rank(a) - rank(b);
}

export const unjudged = (id: string) => !liked.includes(id) && !disliked.includes(id);
