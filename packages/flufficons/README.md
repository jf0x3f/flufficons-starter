# Flufficons

100 icon designs in Outline, Solid, Duotone and Glass. Each design has a 650 ms hover gesture and optional stereo foley. Install the package in your application.

```sh
npm install flufficons
# or pnpm add flufficons
# or yarn add flufficons
```

### JavaScript and Web Components

```js
import { createIcon } from "flufficons/web";
document.body.append(createIcon("bell", { variant: "solid", sound: true, label: "Notifications" }));
```

For markup, call `defineFluffIcons()` from the same module once in the browser and render `<fluff-icon name="bell" variant="solid" sound label="Notifications"></fluff-icon>`. This works in plain HTML, Lit, and other custom-element hosts. Angular standalone components can allow the tag using `CUSTOM_ELEMENTS_SCHEMA`.

Animation is on by default. Pass `animate: false` to `createIcon`, or write `animate="false"` on `<fluff-icon>`, to keep an icon still and silent. `sound` controls audio separately and defaults to off.

### React 18 and 19

```jsx
import { Bell } from "flufficons/react";
export default function Example() {
  return <Bell variant="solid" sound title="Notifications" />;
}
```

Root and individual React imports also work, including `import Bell from "flufficons/bell"`.
Use `<Bell animate={false} />` to disable its hover gesture.

### Vue 3

```vue
<script setup>
import { FluffIcon } from "flufficons/vue";
</script>
<template>
  <FluffIcon name="bell" variant="solid" sound label="Notifications" />
</template>
```

Set `:animate="false"` to disable animation in Vue.

### Svelte 5

```svelte
<script>
  import FluffIcon from "flufficons/svelte";
</script>
<FluffIcon name="bell" variant="solid" sound label="Notifications" />
```

Set `animate={false}` to disable animation in Svelte.

Use the subpath for the framework already installed in your app. JavaScript and Web Components have zero framework dependencies. Components default to 32 pixels, Outline, animation on, and sound off. Disabling animation also prevents that icon's sound from playing. Browsers require a user gesture before audio playback. Reduced-motion and touch users see a still. The installed icons work offline, and image CSPs must allow `data:` and `blob:` for playback.

The 100 Starter names and import paths are in `dist/entrypoints.json`. Licensed framework kits include per-design definitions that you can load with `registerIcon` from `flufficons/web`.

The Flufficons runtime is covered by `LICENSE`. Original vector artwork retains
its source license; see `NOTICE.txt` and `licenses/` before redistributing it.
