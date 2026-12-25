import { css } from 'lit';
import { token as t } from './internal/values.js';

/**
 * Token-driven native scroll-area helper.
 * Preserves native wheel, trackpad momentum, touch, keyboard, RTL and print scrolling
 * while harmonizing scrollbar presentation with active En Reve theme tokens.
 */
export const scrollAreaStyles = css`
	.en-scroll-area {
		overflow: auto;
		overscroll-behavior: contain;
		min-inline-size: 0;
		min-block-size: 0;
		scrollbar-width: thin;
		scrollbar-color: ${t('--en-color-line')} transparent;
	}

	.en-scroll-area[data-orientation='vertical'] {
		overflow-x: hidden;
		overflow-y: auto;
	}

	.en-scroll-area[data-orientation='horizontal'] {
		overflow-x: auto;
		overflow-y: hidden;
	}

	.en-scroll-area:focus-visible {
		outline: ${t('--en-focus-width')} solid ${t('--en-color-focus')};
		outline-offset: ${t('--en-focus-offset')};
	}

	.en-scroll-area::-webkit-scrollbar {
		inline-size: 0.5rem;
		block-size: 0.5rem;
	}

	.en-scroll-area::-webkit-scrollbar-track {
		background: transparent;
	}

	.en-scroll-area::-webkit-scrollbar-thumb {
		background-color: ${t('--en-color-line')};
		border-radius: ${t('--en-radius-pill')};
		border: 2px solid transparent;
		background-clip: content-box;
	}

	@media (hover: hover) {
		.en-scroll-area::-webkit-scrollbar-thumb:hover {
			background-color: ${t('--en-color-text-muted')};
		}
	}

	.en-scroll-area::-webkit-scrollbar-corner {
		background: transparent;
	}

	@media (forced-colors: active) {
		.en-scroll-area {
			scrollbar-color: auto;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.en-scroll-area {
			scroll-behavior: auto;
		}
	}
`;
