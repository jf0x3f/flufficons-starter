# Flufficons Starter

[![npm version](https://img.shields.io/npm/v/flufficons)](https://www.npmjs.com/package/flufficons)
[![npm downloads](https://img.shields.io/npm/dm/flufficons)](https://www.npmjs.com/package/flufficons)
[![GitHub issues](https://img.shields.io/github/issues/jf0x3f/flufficons-starter)](https://github.com/jf0x3f/flufficons-starter/issues)

The free Flufficons Starter includes 100 designs and 400 animated variants across Outline, Solid, Duotone, and Glass. It is the free tier only; the full 7,500-design library and paid account data are not in this repository.

## Preview

| Rocket launch | Ringing bell |
| --- | --- |
| ![Rocket launch animated icon](https://flufficons.com/api/previews/ph-rocket-launch/outline?format=gif&v=4) | ![Ringing bell animated icon](https://flufficons.com/api/previews/ph-bell-ringing/outline?format=gif&v=4) |

| Heart | Lightning |
| --- | --- |
| ![Heart animated icon](https://flufficons.com/api/previews/ph-heart/outline?format=gif&v=4) | ![Lightning animated icon](https://flufficons.com/api/previews/ph-lightning/outline?format=gif&v=4) |

## Install

```sh
npm install flufficons
# or: pnpm add flufficons
# or: yarn add flufficons
```

### React

```jsx
import { Bell } from "flufficons/react";

export function Notifications() {
  return <Bell variant="solid" sound title="Notifications" />;
}
```

### Vue

```vue
<script setup>
import { FluffIcon } from "flufficons/vue";
</script>

<template>
  <FluffIcon name="bell" variant="solid" sound label="Notifications" />
</template>
```

### Svelte

```svelte
<script>
  import FluffIcon from "flufficons/svelte";
</script>

<FluffIcon name="bell" variant="solid" sound label="Notifications" />
```

### JavaScript and Web Components

```js
import { createIcon, defineFluffIcons } from "flufficons/web";

document.body.append(
  createIcon("bell", { variant: "solid", sound: true, label: "Notifications" }),
);

defineFluffIcons();
```

Or use the custom element directly:

```html
<fluff-icon name="bell" variant="solid" sound label="Notifications"></fluff-icon>
```

Animation runs on hover by default. Use `animate={false}` in React or `animate: false` in JavaScript to keep an icon still. Sound is optional and off by default.

## License and artwork credits

The Flufficons runtime, animation engine, framework adapters, and spatial sound recipes are MIT licensed. Original glyph artwork retains each source collection’s license. See the package [`LICENSE`](packages/flufficons/LICENSE), [`NOTICE.txt`](packages/flufficons/NOTICE.txt), and [`licenses/`](packages/flufficons/licenses/) files. Flufficons is not endorsed by the upstream icon projects.

## Requests and support

Use [GitHub Issues](https://github.com/jf0x3f/flufficons-starter/issues) to report a problem or request a Starter icon. Browse the full library at [flufficons.com/free?utm_source=github](https://flufficons.com/free?utm_source=github) or see the [installation guides](https://flufficons.com/installation?utm_source=github).
