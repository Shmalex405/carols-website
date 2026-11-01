import { seasonal } from '../config';

/** Local-midnight moment the seasonal content stops showing. */
export const seasonalEndsAt = `${seasonal.endsOn}T00:00:00`;

/**
 * Whether this build renders the seasonal content at all. Pages built before the
 * end date also hide it in the browser once `seasonalEndsAt` passes (BaseLayout),
 * so it comes down on time without a redeploy.
 */
export const seasonalActive =
  seasonal.enabled && Date.now() < new Date(seasonalEndsAt).getTime();
