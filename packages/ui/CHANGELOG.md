# @eosjs/ui

## 0.5.0

### Minor Changes

- 1f028e7: Add `eos-scene-marker` to the root and Scene exports. Scene markers now provide a theme-aware dot and label, an optional description card, and a `card-content` slot for custom content. The `marker-activate` event lets callers show details or navigate directly without also triggering the surrounding carousel preview.
  
  Update the Scene documentation and demo to use the same component, improve image loading metadata and MIME preservation, and update the UI and documentation dependencies.

## 0.4.0

### Minor Changes

- 8e16d43: 新增 Select 和 Scene 组件，并完善组件导出与交互能力。

## 0.3.1

### Patch Changes

- 4dd4c78: Keep the button's internal shadow root separate from public element properties so React attributes cannot overwrite it.

## 0.3.0

### Minor Changes

- b8592fd: Expose selective component entry points and add progress-bar controls, resilient image sizing, and accessibility options for buttons and carousels.

## 0.2.1

### Patch Changes

- bceeb3f: Refresh the package documentation, npm badges, and release verification workflow.

## 0.2.0

### Minor Changes

- 5642fac: Rename the component package to `@eosjs/ui`, and refactor the component demos and documentation around the new public package name.
