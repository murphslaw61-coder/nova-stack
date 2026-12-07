// Store catalog. `id` must match the product IDs in App Store Connect and
// Google Play Console, and the products must be attached to an offering in
// RevenueCat. Non-consumables grant RevenueCat *entitlements* (so they
// restore on reinstall / new device); consumables grant items locally.
export const PRODUCTS = [
  {
    id: 'nova_stack_starter_bundle', type: 'nonconsumable', featured: true,
    name: 'Starter Bundle', desc: 'No ads forever + 5 of every power-up',
    entitlements: ['remove_ads'], grant: { bomb: 5, shuffle: 5, lock: 5, flip: 5 }, fallbackPrice: '$4.99',
    badge: 'BEST VALUE',
  },
  {
    id: 'nova_stack_remove_ads', type: 'nonconsumable',
    name: 'Remove Ads', desc: 'No banners, no interstitials. Optional reward ads stay available.',
    entitlements: ['remove_ads'], fallbackPrice: '$3.99',
  },
  {
    id: 'nova_stack_powerup_pack', type: 'consumable',
    name: 'Power-Up Pack', desc: '+3 Bomb, +3 Shuffle, +3 Lock, +3 Delay',
    grant: { bomb: 3, shuffle: 3, lock: 3, flip: 3 }, fallbackPrice: '$1.99',
  },
  {
    id: 'nova_stack_mega_pack', type: 'consumable',
    name: 'Mega Pack', desc: '+12 of every power-up',
    grant: { bomb: 12, shuffle: 12, lock: 12, flip: 12 }, fallbackPrice: '$5.99', badge: '-25%',
  },
  {
    id: 'nova_stack_skin_golden', type: 'nonconsumable',
    name: 'Golden Hour Skin', desc: 'Warm sunset tones on every planet',
    entitlements: ['skin_golden'], skin: 'golden', fallbackPrice: '$1.99',
  },
  {
    id: 'nova_stack_skin_neon', type: 'nonconsumable',
    name: 'Neon Void Skin', desc: 'Glowing synthwave planets',
    entitlements: ['skin_neon'], skin: 'neon', fallbackPrice: '$1.99',
  },
];
export const productById = (id) => PRODUCTS.find((p) => p.id === id);

// Nova Stack Pro: a subscription (Monthly / Yearly) or Lifetime purchase that
// grants this entitlement. Configured in RevenueCat as the "default" offering.
export const PRO_ENTITLEMENT = 'nova_stack_pro';
export const PRO_PERKS = ['No ads, ever', 'Every planet skin', '+1 of every power-up each day'];

// The plans behind Nova Stack Pro, in the order they are shown. `fallbackPrice`
// is only used if the store has not returned live pricing yet; it must match
// the prices configured in App Store Connect / Google Play.
// Apple Guideline 3.1.2(c) requires the title, length and price of each
// auto-renewing plan to be visible before the user is asked to buy.
export const PRO_PLANS = [
  { id: 'nova_stack_pro_monthly', name: 'Monthly', period: 'month', per: '/month', fallbackPrice: '$2.99', autoRenews: true },
  { id: 'nova_stack_pro_yearly', name: 'Yearly', period: 'year', per: '/year', fallbackPrice: '$19.99', autoRenews: true, note: 'Best value' },
  { id: 'nova_stack_pro_lifetime', name: 'Lifetime', period: null, per: ' one-time', fallbackPrice: '$29.99', autoRenews: false },
];

// Shown on the Pro card before the paywall opens (Guideline 3.1.2).
export const PRO_TERMS =
  'Monthly and yearly plans renew automatically unless auto-renew is turned off at least 24 hours before the period ends. ' +
  'Your Apple Account is charged at confirmation of purchase and again at each renewal, at the price shown above. ' +
  'Manage or cancel any time in your Apple Account settings. Lifetime is a one-time purchase and does not renew.';

// Effective perks: one-time purchases never expire; Pro lasts while active.
export const hasNoAds = (p) => !!(p.adsRemoved || p.isPro);
export const hasSkin = (p, id) => id === 'cosmic' || p.ownedSkins.includes(id) || !!p.isPro;

// Map RevenueCat entitlement ids → profile changes.
export function profilePatchForEntitlements(profile, active) {
  let p = profile;
  if (active.includes('remove_ads') && !p.adsRemoved) p = { ...p, adsRemoved: true };
  for (const [ent, skin] of [['skin_golden', 'golden'], ['skin_neon', 'neon']]) {
    if (active.includes(ent) && !p.ownedSkins.includes(skin)) p = { ...p, ownedSkins: [...p.ownedSkins, skin] };
  }
  return p;
}
