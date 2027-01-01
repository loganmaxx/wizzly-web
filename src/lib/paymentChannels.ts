/**
 * Temporary payment channel switches.
 * Flip to `true` when PayPal / Ko-fi are active again.
 * Note: For Ko-fi backend & webhook, also flip `KOFI_CHECKOUT_ENABLED` in `functions/_lib/midtrans.ts`.
 */
export const PAYPAL_DONATION_ENABLED = false;
export const KOFI_CHECKOUT_ENABLED = false;
