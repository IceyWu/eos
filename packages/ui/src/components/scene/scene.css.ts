import { EOS_THEME_TOKENS } from "../../styles/tokens.css";

const SCENE_THEME_TOKENS = EOS_THEME_TOKENS.replace(
	':host([data-eos-theme="dark"])',
	':host([data-eos-theme="dark"]), :host-context([data-eos-theme="dark"])',
).replace(
	':host([data-eos-theme="light"])',
	':host([data-eos-theme="light"]), :host-context([data-eos-theme="light"])',
);

export const SCENE_STYLES = `
${SCENE_THEME_TOKENS}

:host {
  position: relative;
  display: block;
  width: 100%;
  aspect-ratio: var(--eos-scene-aspect-ratio, 16 / 9);
  overflow: hidden;
  border: 1px solid var(--eos-color-border);
  border-radius: var(--eos-scene-radius, 16px);
  background: var(--eos-color-surface-secondary);
  color: var(--eos-color-foreground);
  isolation: isolate;
  cursor: inherit;
}

:host([hidden]) {
  display: none;
}

.viewport {
  position: absolute;
  inset: 0;
  overflow: hidden;
  border-radius: inherit;
}

.plane {
  position: absolute;
  inset: 0;
}

.content {
  position: absolute;
  inset: 0;
}

slot[name="content"] {
  display: block;
  width: 100%;
  height: 100%;
}

::slotted([slot="content"]) {
  display: block;
  width: 100%;
  height: 100%;
}

slot:not([name]) {
  position: absolute;
  inset: 0;
  pointer-events: none;
}

::slotted(eos-scene-item) {
  pointer-events: auto;
}
`;

export const SCENE_ITEM_STYLES = `
${SCENE_THEME_TOKENS}

:host {
  position: absolute;
  top: var(--eos-scene-item-y, 50%);
  left: var(--eos-scene-item-x, 50%);
  z-index: var(--eos-scene-item-z, 1);
  display: block;
  transform: translate(var(--eos-scene-item-shift-x, -50%), var(--eos-scene-item-shift-y, -50%));
  color: var(--eos-color-foreground);
  pointer-events: auto;
}

:host([hidden]) {
  display: none;
}

.content {
  display: block;
}
`;

export const SCENE_MARKER_STYLES = `
${SCENE_THEME_TOKENS}
:host {
  --_surface: var(--scene-surface, var(--eos-color-surface));
  --_foreground: var(--scene-foreground, var(--eos-color-foreground));
  --_muted: var(--scene-muted, var(--eos-color-muted-foreground, var(--_foreground)));
  --_border: var(--scene-border, var(--eos-color-border));
  --_label-offset: calc(50% + 11px);
  --_marker-ink: #171717;
  --_marker-pill: rgb(255 255 255 / 78%);
  --_marker-ring: rgb(255 255 255 / 94%);
  position: relative;
  display: inline-block;
  vertical-align: top;
}
:host-context(.dark),
:host-context([data-theme="dark"]),
:host-context([data-eos-theme="dark"]),
:host([data-eos-theme="dark"]) {
  --_marker-ink: #fff;
  --_marker-pill: rgb(0 0 0 / 58%);
  --_marker-ring: rgb(0 0 0 / 78%);
}
button {
  display: grid;
  place-items: center;
  inline-size: 44px;
  block-size: 44px;
  border: 0;
  border-radius: 50%;
  background: transparent;
  padding: 0;
  color: inherit;
  font: inherit;
  cursor: var(--eos-scene-marker-cursor, pointer);
  touch-action: none;
}
button:focus-visible .dot { outline: 2px solid var(--_marker-ink); outline-offset: 2px; }
.dot {
  box-sizing: border-box;
  inline-size: 10px;
  block-size: 10px;
  border: 1.5px solid var(--_marker-ring);
  border-radius: 50%;
  background: var(--_marker-ink);
  box-shadow: 0 0 3px 1px rgb(0 0 0 / 58%);
}
.label {
  position: absolute;
  inset-inline-start: var(--_label-offset);
  inset-block-start: 50%;
  transform: translateY(-50%);
  max-inline-size: min(18rem, 44vw);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  border-radius: 999px;
  background: var(--_marker-pill);
  padding: 6px 12px;
  color: var(--_marker-ink);
  font-size: 14px;
  font-weight: 500;
  line-height: 20px;
  box-shadow: 0 1px 5px rgb(0 0 0 / 14%);
}
:host([label-side="left"]) .label {
  inset-inline-start: auto;
  inset-inline-end: var(--_label-offset);
}
.card {
  position: absolute;
  inset-block-end: calc(50% + 18px);
  inset-inline-start: calc(50% + 24px);
  box-sizing: border-box;
  inline-size: min(300px, 70vw);
  max-block-size: min(200px, 45vh);
  overflow: auto;
  overflow-wrap: anywhere;
  border: 1px solid var(--_border);
  border-radius: 12px;
  background: var(--_surface);
  color: var(--_foreground);
  padding: 16px;
  box-shadow: 0 8px 24px rgb(0 0 0 / 18%);
  cursor: auto;
}
:host([card-side="left"]) .card {
  inset-inline-start: auto;
  inset-inline-end: calc(50% + 24px);
}
:host([placement="below"]) .card {
  inset-block-end: auto;
  inset-block-start: calc(50% + 18px);
}
.title { margin-bottom: 4px; font-size: 16px; font-weight: 500; line-height: 24px; }
.description { color: var(--_muted); font-size: 14px; line-height: 20px; white-space: pre-wrap; }
[hidden] { display: none; }
`;
