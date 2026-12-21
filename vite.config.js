import { site } from 'cabin/vite.js';

// Pages load JS (modals, launcher): fonts come inside the HTML, not after the modulepreloads
export default site({}, { inlineFonts: true });
