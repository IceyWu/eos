import { SCENE_MARKER_STYLES } from "./scene.css";

const HTMLElementBase = (globalThis.HTMLElement ??
	class {}) as typeof HTMLElement;

/**
 * @customElement eos-scene-marker
 * @attr {string} label - Name shown beside the marker.
 * @attr {string} description - Optional detail shown when expanded.
 * @attr {boolean} expanded - Whether the detail is visible.
 * @attr {string} label-side - Place the label on the left or right.
 * @attr {string} card-side - Align the detail card to the left or right.
 * @attr {string} placement - Place the detail card above or below the point.
 * @slot card-content - Custom content replacing the default title and description.
 * @fires {CustomEvent} marker-activate - The marker button was activated.
 */
export class EosSceneMarker extends HTMLElementBase {
	static get observedAttributes() {
		return ["label", "description", "expanded"];
	}

	constructor() {
		super();
		this.attachShadow({ mode: "open" });
	}

	connectedCallback() {
		const root = this.shadowRoot;
		if (!root) return;
		if (!root.hasChildNodes()) {
			root.innerHTML = `
				<style>${SCENE_MARKER_STYLES}</style>
				<button type="button" part="trigger">
					<span class="dot" part="dot" aria-hidden="true"></span>
					<span class="label" part="label"></span>
				</button>
				<div class="card" id="details" part="card" hidden>
					<slot name="card-content">
						<div class="title" part="title"></div>
						<div class="description" part="description"></div>
					</slot>
				</div>
			`;
			root.querySelector("button")?.addEventListener("click", (event) => {
				// The ancestor may treat any native click as a request to preview the slide.
				event.stopPropagation();
				this.dispatchEvent(
					new CustomEvent("marker-activate", { bubbles: true, composed: true }),
				);
			});
			root
				.querySelector("slot")
				?.addEventListener("slotchange", () => this.updateContent());
			const card = root.querySelector(".card");
			card?.addEventListener("pointerdown", (event) => event.stopPropagation());
			card?.addEventListener("click", (event) => event.stopPropagation());
		}
		this.updateContent();
	}

	attributeChangedCallback() {
		this.updateContent();
	}

	/** Whether the detail is visible. The caller controls this state. */
	get expanded(): boolean {
		return this.hasAttribute("expanded");
	}

	set expanded(value: boolean) {
		this.toggleAttribute("expanded", value);
	}

	private updateContent() {
		const root = this.shadowRoot;
		const button = root?.querySelector("button");
		const card = root?.querySelector<HTMLElement>(".card");
		const label = root?.querySelector(".label");
		const title = root?.querySelector(".title");
		const description = root?.querySelector(".description");
		if (!(button && card && label && title && description)) return;
		const name = this.getAttribute("label") ?? "";
		const detail = this.getAttribute("description") ?? "";
		label.textContent = name;
		label.toggleAttribute("hidden", !name);
		title.textContent = name;
		description.textContent = detail;
		const customContent =
			root?.querySelector("slot")?.assignedElements().length ?? 0;
		const canExpand = detail.trim().length > 0 || customContent > 0;
		card.hidden = !this.expanded || !canExpand;
		if (canExpand) {
			button.setAttribute("aria-expanded", String(!card.hidden));
			button.setAttribute("aria-controls", "details");
		} else {
			button.removeAttribute("aria-expanded");
			button.removeAttribute("aria-controls");
		}
	}
}
