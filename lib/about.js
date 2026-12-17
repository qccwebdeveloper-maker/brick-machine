import { getTypes, getSellers, sellerLocation } from './data';

/** Company overview text built only from the seller record and its catalogue (the DB has no overview). */
export function companyOverview() {
  const s = getSellers()[0];
  const loc = sellerLocation(s);
  const names = getTypes().slice(0, 6).map((t) => t.name.toLowerCase());
  return `${s.companyName}${loc ? ` is based in ${loc} and` : ''} supplies tiles and paver block machinery, including ${names.join(', ')} and more. Send an enquiry to get the price, specifications and delivery details directly from the team.`;
}

import { getProducts } from './data';

/** A clean machine photo (no embedded banner text) used behind the hero and page banners. */
export function bannerImage() {
  const pick = getProducts('interlocking-tiles-making-machine').find((p) => p.images[0]) || getProducts().find((p) => p.images[0]);
  return pick?.images[1] || pick?.images[0];
}
