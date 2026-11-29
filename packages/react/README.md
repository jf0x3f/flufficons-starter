# Flufficons for React

100 Starter designs, four finishes, and optional spatial audio for React 18 and 19.

```sh
npm install @flufficons/react
# or pnpm add @flufficons/react
# or yarn add @flufficons/react
```

## Use an icon

```jsx
import { Bell } from "@flufficons/react";

export function Notifications() {
  return <Bell variant="solid" sound size={32} title="Notifications" />;
}
```

A leaf import such as `import Bell from "@flufficons/react/bell"` also works. ES modules, CommonJS, and TypeScript declarations are included.

| Prop | Behavior |
| --- | --- |
| `variant` | `outline` (default), `solid`, `duotone`, or `glass` |
| `size` | CSS width and height, 32 by default |
| `title` | Accessible name for a standalone icon |
| `animate` | Plays the hover gesture when `true` (default); `false` keeps the icon still and silent |
| `sound` | Enables quiet stereo foley, off by default |

Use `<Bell animate={false} />` when an icon should remain still. Icons render a still SVG on the server. With `animate` enabled, a sustained mouse or pen hover plays one 650 ms gesture. Leaving stops it. Touch and reduced-motion users see the still. Audio requires a browser gesture. A sound button can call `enableMotionSound()` or `muteMotionSound()`. For sites with an image CSP, allow `data:` and `blob:`. Assets work offline after installation.

## Included designs

`RocketLaunch`, `Bell`, `Heart`, `PaperPlane`, `Lightning`, `Camera`, `Globe`, `MusicNotes`, `ChatBubble`, `Aperture`, `ShoppingBag`, `CursorClick`, `Sparkle`, `MapPin`, `Headphones`, `LockKey`, `CalendarCheck`, `Coffee`, `CloudSun`, `Palette`, `GameController`, `Wallet`, `Leaf`, `BookOpen`, `Gear`, `Ecg`, `House`, `MagnifyingGlass`, `SlidersHorizontal`, `List`, `Funnel`, `ArrowRight`, `ArrowsClockwise`, `CheckCircle`, `XCircle`, `Copy`, `Link`, `Trash`, `Download`, `Upload`, `BookmarkSimple`, `ShareNetwork`, `EnvelopeOpen`, `PhoneCall`, `Megaphone`, `UserCircle`, `UsersThree`, `HandWaving`, `ThumbsUp`, `Smiley`, `PlayCircle`, `PauseCircle`, `SpeakerHigh`, `VideoCamera`, `Microphone`, `Image`, `FilmStrip`, `ShoppingCart`, `CreditCard`, `Receipt`, `Tag`, `Package`, `Gift`, `Storefront`, `Coins`, `ChartBar`, `Compass`, `Bicycle`, `Airplane`, `Train`, `Car`, `Suitcase`, `Desktop`, `DeviceMobile`, `WiFiHigh`, `BatteryCharging`, `Database`, `Code`, `Keyboard`, `Plug`, `Folder`, `FileText`, `ClipboardText`, `Notebook`, `PencilRuler`, `PaintBrush`, `Scissors`, `Stack`, `MagicWand`, `SunHorizon`, `Drop`, `Flower`, `Fire`, `FirstAidKit`, `Pill`, `Stethoscope`, `Trophy`, `Pizza`, `Lightbulb`, `Wrench`.

Licensed framework kits include a local component, its definition, and lazy assets. Keep the entire `react/icons` directory together. The Flufficons runtime is covered by `LICENSE`. Original vector artwork retains its source license; see `NOTICE.txt` and `licenses/` before redistributing it.
