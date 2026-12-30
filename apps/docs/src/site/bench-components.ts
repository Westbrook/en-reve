import { html } from 'lit';
import type { SystemBenchmarkRow } from './benchmark-data.js';

const hoverTimers = new WeakMap<HTMLElement, ReturnType<typeof setTimeout>>();

function clearHoverTimer(el: HTMLElement) {
	const timer = hoverTimers.get(el);
	if (timer !== undefined) {
		clearTimeout(timer);
		hoverTimers.delete(el);
	}
}

function getPopover(wrapper: HTMLElement | null): HTMLElement | null {
	return wrapper?.querySelector<HTMLElement>('[popover]') ?? null;
}

function showHoverPopover(popover: HTMLElement, trigger: HTMLElement) {
	if (popover.matches(':popover-open')) return;
	popover.dataset.openReason = 'hover';
	try {
		(popover as HTMLElement & { showPopover: (options?: { source?: HTMLElement }) => void }).showPopover({ source: trigger });
	} catch {
		popover.showPopover();
	}
}

function onPointerEnter(event: PointerEvent) {
	if (event.pointerType !== 'mouse') return;
	const wrapper = event.currentTarget as HTMLElement;
	const popover = getPopover(wrapper);
	const trigger = wrapper.querySelector<HTMLElement>('[popovertarget]');
	if (!popover || !trigger || popover.matches(':popover-open')) return;
	clearHoverTimer(popover);
	hoverTimers.set(
		popover,
		setTimeout(() => {
			hoverTimers.delete(popover);
			showHoverPopover(popover, trigger);
		}, 120),
	);
}

function onPointerLeave(event: PointerEvent) {
	if (event.pointerType !== 'mouse') return;
	const wrapper = event.currentTarget as HTMLElement;
	const popover = getPopover(wrapper);
	if (!popover) return;
	clearHoverTimer(popover);
	if (popover.matches(':popover-open') && popover.dataset.openReason === 'hover') {
		popover.hidePopover();
	}
}

function onTriggerClick(event: MouseEvent) {
	const trigger = event.currentTarget as HTMLElement;
	const popover = getPopover(trigger.closest<HTMLElement>('.bench-comp-wrap'));
	if (!popover) return;
	clearHoverTimer(popover);
	if (popover.matches(':popover-open') && popover.dataset.openReason === 'hover') {
		// Clicking a hover-opened popover pins it open instead of immediately toggling it shut.
		event.preventDefault();
		popover.dataset.openReason = 'click';
	} else {
		delete popover.dataset.openReason;
	}
}

function onPopoverToggle(event: ToggleEvent) {
	if (event.newState === 'closed') {
		const popover = event.currentTarget as HTMLElement;
		clearHoverTimer(popover);
		delete popover.dataset.openReason;
	}
}

export function renderComponentPopover(row: SystemBenchmarkRow, id: string, label: string) {
	return html`
		<span
			class="bench-comp-wrap"
			@pointerenter=${onPointerEnter}
			@pointerleave=${onPointerLeave}
		>
			<button
				type="button"
				class="bench-comp-trigger"
				popovertarget=${id}
				@click=${onTriggerClick}
			>${label}</button>
			<div
				id=${id}
				popover="auto"
				class="bench-comp-panel"
				role="region"
				aria-label=${`${row.name} components`}
				@toggle=${onPopoverToggle}
			>
				<span class="bench-comp-title">${row.name} (${row.componentCount})</span>
				<ul class="bench-comp-list">
					${row.components.map(name => html`<li>${name}</li>`)}
				</ul>
			</div>
		</span>
	`;
}
