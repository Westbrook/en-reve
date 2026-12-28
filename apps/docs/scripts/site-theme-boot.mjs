/**
 * Tiny synchronous <head> boot script that applies persisted site appearance and
 * cached non-default theme CSS before first paint to avoid flashing default theme.
 */
const BOOT_SCRIPT = `(function(){try{var d=document.documentElement;var a=localStorage.getItem('en-reve-site-appearance');if(a==='light'||a==='dark'||a==='auto'){d.setAttribute('data-en-appearance',a);d.style.colorScheme=a==='auto'?'light dark':a;}var id=localStorage.getItem('en-reve-site-theme');if(id&&id!=='default'){var raw=localStorage.getItem('en-reve-site-theme-css');if(raw){var c=JSON.parse(raw);if(c&&c.id===id&&c.name&&c.css){var s=document.createElement('style');s.setAttribute('data-en-document-theme','boot');s.textContent=c.css;document.head.appendChild(s);d.setAttribute('data-en-theme',c.name);}}}}catch(e){}})();`;

export function injectSiteThemeBoot(html) {
	if (!html.includes('/src/site/site.css') || html.includes('en-reve-site-theme-css')) return html;
	return html.replace(/<\/head>/i, `<script>${BOOT_SCRIPT}</script>\n</head>`);
}

export function siteThemeBootPlugin() {
	return {
		name: 'en-reve-site-theme-boot',
		transformIndexHtml: {
			order: 'pre',
			handler(html) {
				return injectSiteThemeBoot(html);
			},
		},
	};
}
