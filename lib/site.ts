/** The business site's public origin. The only place the domain is written down. */
export const SITE_URL = "https://joinourmarriage.com";

/**
 * Instagram handle for card orders, without the @ (e.g. "joinourmarriage").
 * While it is empty the landing page shows "Instagram link coming soon" instead of a link.
 */
export const INSTAGRAM_HANDLE = "joinourmarriage.com__";

export const INSTAGRAM_URL = INSTAGRAM_HANDLE ? `https://www.instagram.com/${INSTAGRAM_HANDLE}/` : null;
