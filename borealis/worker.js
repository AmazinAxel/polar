// Runs only for paths no built file matches (wrangler.jsonc): send them home
export default {
	/** @param {Request} request */
	fetch: (request) => Response.redirect(new URL('/', request.url).href, 302)
};
