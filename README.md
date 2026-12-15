# Extended3DPreview

Adds an **Articulations** (joint pose) menu to ComfyUI's native **Preview 3D (Advanced)** node, so you can inspect and pose the joints of a rigged 3D model (GLB with a skeleton) directly in the workflow.

> This is a frontend (UI) extension. It adds **no node** to the node library: it extends the existing 3D preview nodes. It is shipped like a custom node pack because ComfyUI only loads custom JavaScript from the `custom_nodes` folder.

## What it does

When the preview node loads a model that contains bones:

1. The skeleton is shown automatically (same as the native **Skeleton** toggle).
2. A new **Articulations** category appears in the viewer's first dropdown (next to Scene, Model 3D, Camera, Light, HDRI, Gizmo).
3. Selecting it shows a toolbar, like the native **Gizmo** one:
   - **Articulations**: toggle pose mode on/off.
   - **Rotation**: rotate the selected joint with a gizmo.
   - **Move**: translate the selected joint with a gizmo.
   - **Reset pose**: put every joint back to the rest pose.
   - A **joint dropdown** to pick a joint by name.

   In a narrow node the toolbar shrinks like the native one: buttons keep only their icon (tooltip on hover) and Rotation / Move / Reset pose fold into a single menu.
   Switching to another category leaves pose mode.
4. In pose mode, each joint is drawn as a yellow dot over the model:
   - click a dot (or pick it in the toolbar dropdown) to select it;
   - drag the gizmo to pose it, the mesh deforms with the skeleton;
   - click empty space to deselect (orbiting the camera does not deselect);
   - keyboard shortcuts: `R` = rotation, `G` = move.

The extension also attaches to the `Preview3DAnimation` and `Preview3D` nodes. Models without bones are left untouched: the category does not appear.

## Install

You need a recent ComfyUI with the Vue frontend 1.61 or later (bundled with current ComfyUI releases; no extra frontend package to install).

1. Open a terminal in your ComfyUI `custom_nodes` folder:
   - ComfyUI Desktop (Windows): `%LOCALAPPDATA%\Comfy-Desktop\ComfyUI-Installs\ComfyUI\ComfyUI\custom_nodes` (the path may differ on your machine; it is the `custom_nodes` folder next to `models` and `user`).
   - Manual install: `ComfyUI/custom_nodes`.
2. Clone the repository:
   ```
   git clone <this repository> Extended3DPreview
   ```
   No git? Download the repository as a ZIP and extract it so that `custom_nodes/Extended3DPreview` contains `__init__.py` and `web/`.
3. **Restart ComfyUI** (the server must restart once to serve the new extension files).
4. Reload the browser page (`Ctrl+F5` if ComfyUI was already open).

No Python dependency, no model, no download is needed.

## Use

1. Add a **Preview 3D (Advanced)** node and connect a rigged model to its `model 3D` input (for example the output of a rigging node that produces a GLB with a skeleton).
2. Run the workflow so the preview loads the model.
3. In the viewer toolbar, open the first dropdown and choose **Articulations**, then **Rotation** or **Move**.
4. Click a joint dot and drag the gizmo.

If the **Articulations** entry is missing from the dropdown, the loaded model has no bones.

## Compatibility and limits

- Developed and tested against ComfyUI frontend 1.61.x. The extension uses the frontend's internal `comfyAPI.load3dService` and 3D viewer classes, which are not a public API: a future frontend update may break it.
- The pose is a view-only manipulation: it is not saved in the workflow, not exported, and not sent to downstream nodes.
- The pose is reset when the model is reloaded.

## Code layout

- `web/extended-3d-preview.js`: extension entry point (named after the extension).
- `web/lib/`, one small module per responsibility, grouped by folder, each folder holding its own `*.constants.js` file:
  - `viewer/`: attaching to the native viewer, render loop, listener cleanup.
  - `pose/`: pose state, selection, commands, rest pose.
  - `gizmo/`: rotate/move gizmo.
  - `overlay/`: joint dots, projection, picking.
  - `bone-list/`: joint dropdown (placed in the toolbar).
  - `category/`: Articulations category entry, toolbar, compact mode and mode menu.
  - `input/`: click picking and keyboard shortcuts.
  - `i18n/`: UI labels (`en`, `fr`), picked from ComfyUI's language setting, English as fallback. To add a language, create `<code>.constants.js` and register it in `i18n.constants.js`.

Code rules: arrow functions, kebab-case file names (`name.js`, `name.constants.js`), constants declared apart, 20 lines max per file.

## Uninstall

Delete the `custom_nodes/Extended3DPreview` folder and restart ComfyUI.

## License

MIT
