// use:lazyBg={url}: sets the element's --img only once it is within a viewport of the screen, so
// background images below the fold (blurred .scene copies) aren't fetched unless scrolled to
const observer = typeof IntersectionObserver === 'undefined' ? undefined : new IntersectionObserver((entries) => {
	for (const { isIntersecting, target } of entries) {
		if (!isIntersecting) continue;
		const el = target as HTMLElement;
		el.style.setProperty('--img', `url(${el.dataset.bg})`);
		observer!.unobserve(el);
	}
}, { rootMargin: '100% 0px' });

export function lazyBg(el: HTMLElement, url: string) {
	el.dataset.bg = url;
	observer?.observe(el);
	return { destroy: () => observer?.unobserve(el) };
}
