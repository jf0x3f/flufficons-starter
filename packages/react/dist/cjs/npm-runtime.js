"use client";
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createNpmIconDefinition = createNpmIconDefinition;
// packages/core/src/model.ts
var iconStyles = ["outline", "solid", "duotone", "glass"];
var PREVIEW_FRAME_COUNT = 24;
function isStyle(value) {
    return iconStyles.some((style) => style === value);
}
// packages/core/src/cardiac-cues.ts
var cardiacCues = {
    first: 6 / 24,
    rebound: 9 / 24,
    second: 13 / 24,
    settle: 16 / 24
};
var cardiacSources = /* @__PURE__ */ new Set([
    "ms-ecg",
    "ms-ecg-heart",
    "ms-cardiology",
    "ms-monitor-heart",
    "ms-pulse-alert",
    "ph-heartbeat",
    "ph-pulse",
    "bs-heart-pulse",
    "bs-clipboard2-pulse",
    "ip-electrocardiogram",
    "tb-device-heart-monitor"
]);
function hasCardiacTrace(slug) {
    return cardiacSources.has(slug);
}
function hasHeartBody(slug) {
    return [
        "ms-ecg",
        "ms-ecg-heart",
        "ms-cardiology",
        "ms-pulse-alert",
        "ph-heartbeat",
        "bs-heart-pulse"
    ].includes(slug);
}
// packages/core/src/feature-contacts.ts
var hinges = {
    "ph-book-open": { first: 0.28, second: 0.57, firstPan: 0.43, secondPan: -0.38 },
    "ph-paper-plane-tilt": { first: 0.38, second: 0.57, firstPan: -0.26, secondPan: 0.35 },
    "ph-headphones": { first: 0.29, second: 0.53, firstPan: -0.62, secondPan: 0.62 },
    "ph-music-notes": { first: 0.26, second: 0.56, firstPan: -0.48, secondPan: 0.44 }
};
var clocks = {
    "ph-clock": { first: 0.31, second: 0.52, firstPan: 0.38, secondPan: 0.57 },
    "tb-clock": { first: 0.28, second: 0.56, firstPan: 0.32, secondPan: 0.47 },
    "bs-clock": { first: 0.34, second: 0.52, firstPan: 0.36, secondPan: 0.48 },
    "ip-time": { first: 0.3, second: 0.58, firstPan: 0.28, secondPan: 0.47 },
    "ms-schedule": { first: 0.36, second: 0.6, firstPan: 0.32, secondPan: 0.47 }
};
var hingeContacts = (slug) => hinges[slug];
var clockContacts = (slug) => clocks[slug];
// packages/core/src/motion.ts
var MOTION_DURATION_MS = 650;
function key(at, pose = {}) {
    return { at, x: 0, y: 0, angle: 0, scaleX: 1, scaleY: 1, ...pose };
}
function zoom(at, scale) {
    return key(at, { scaleX: scale, scaleY: scale });
}
function cue(label, duration, ...movement2) {
    const keys = [key(0), ...movement2];
    if (keys[keys.length - 1].at < 100)
        keys.push(key(100));
    return { label, duration, keys };
}
var signatureCues = {
    "ph-rocket-launch": cue("Ignition and liftoff", 2040, key(10), key(23, { x: -1.45, y: 1.9, scaleX: 1.03, scaleY: 0.94 }), key(37, { x: 2.2, y: -3.8, angle: -2.4, scaleY: 1.045 }), key(54, { x: 6.7, y: -8.3, angle: 1.6 }), key(71, { x: 3.8, y: -6, angle: 2.3 }), key(92)),
    "ph-bell-ringing": cue("Bell ring", 1650, key(7), key(20, { x: -2.7, y: -0.45, angle: 17 }), key(35, { x: 2.2, y: -0.3, angle: -14 }), key(50, { x: -1.2, angle: 8 }), key(64, { x: 0.68, angle: -4.5 }), key(76, { x: -0.25, angle: 1.6 }), key(88)),
    "ph-heart": cue("Double heartbeat", 1580, key(10), zoom(23, 1.135), zoom(36, 0.975), zoom(49, 1.085), zoom(64, 0.99), key(77)),
    "ph-paper-plane-tilt": cue("Banking glide", 2180, key(11, { x: -0.8, y: 0.8, angle: -3 }), key(34, { x: 2.2, y: -4.8, angle: -8 }), key(55, { x: 6.8, y: -6.1, angle: 1 }), key(73, { x: 4.5, y: -2.3, angle: 5 }), key(96)),
    "ph-lightning": cue("Bolt strike", 1370, key(9), key(23, { x: 0.9, y: -2.5, scaleX: 0.9, scaleY: 1.05 }), key(33, { x: -1.3, y: 2.6, scaleX: 1.07, scaleY: 0.93 }), key(44), key(58, { x: 0.45, y: -1.4, scaleX: 0.965, scaleY: 1.035 }), key(73)),
    "ph-camera": cue("Shutter release", 1600, key(15), key(29, { y: 1.3, scaleX: 1.035, scaleY: 0.925 }), key(44, { y: -0.7, scaleX: 0.985, scaleY: 1.035 }), key(60), key(80)),
    "ph-globe": cue("Meridian sweep", 2380, key(13), key(34, { x: 0.5, angle: -3, scaleX: 0.905, scaleY: 1.015 }), key(56, { angle: 3, scaleX: 0.975 }), key(75, { x: -0.45, angle: 1.6, scaleX: 0.935 }), key(95)),
    "ph-music-notes": cue("Syncopation", 1760, key(10), key(24, { y: -4.7, angle: -7 }), key(39, { y: 0.7, angle: 2.3 }), key(55, { y: -3.2, angle: 6.5 }), key(71, { y: -0.4, angle: -1.8 }), key(84)),
    "ph-chat-circle-dots": cue("Typing reply", 1840, key(10), key(25, { y: -0.65, scaleX: 1.025, scaleY: 1.045 }), key(41, { y: -1.4, scaleX: 1.045, scaleY: 1.025 }), key(58, { y: -2.05, scaleX: 1.06, scaleY: 1.045 }), key(77, { y: -0.4, scaleX: 1.015 }), key(90)),
    "ph-aperture": cue("Iris turn", 1650, key(12), key(31, { angle: 6, scaleX: 0.965, scaleY: 0.965 }), key(46, { angle: 23, scaleX: 0.89, scaleY: 0.89 }), key(64, { angle: 7, scaleX: 1.025, scaleY: 1.025 }), key(84)),
    "ph-shopping-bag": cue("Handle lift", 1930, key(12), key(28, { y: -2.1, angle: 4.5 }), key(46, { y: -7.3, angle: -4.7, scaleY: 1.03 }), key(66, { y: -4.5, angle: 2.6 }), key(80, { y: 0.65, scaleX: 1.025, scaleY: 0.975 }), key(92)),
    "ph-cursor-click": cue("Pointer click", 1490, key(11), key(29, { x: -2.9, y: -3.2, angle: -2.8 }), key(41, { x: -2.6, y: -2.9, scaleX: 0.88, scaleY: 0.88 }), key(56, { x: -1.8, y: -2.1, scaleX: 1.04, scaleY: 1.04 }), key(78)),
    "ph-sparkle": cue("Twinkle bloom", 1720, key(10), key(26, { angle: -8, scaleX: 0.89, scaleY: 0.96 }), key(45, { angle: 9.5, scaleX: 1.115, scaleY: 1.1 }), key(63, { angle: 3, scaleX: 0.98, scaleY: 1.03 }), key(83)),
    "ph-map-pin": cue("Pin landing", 1760, key(10), key(31, { y: -7.6, scaleX: 0.975, scaleY: 1.045 }), key(50, { y: 1.8, scaleX: 1.075, scaleY: 0.885 }), key(66, { y: -2.4, scaleX: 0.985, scaleY: 1.025 }), key(79, { y: 0.3, scaleY: 0.99 }), key(91)),
    "ph-headphones": cue("Bass response", 1560, key(9), key(23, { y: -0.8, scaleX: 1.105, scaleY: 0.975 }), key(36, { scaleX: 0.98, scaleY: 1.02 }), key(51, { y: -0.5, scaleX: 1.07, scaleY: 0.985 }), key(65), key(77, { scaleX: 1.02 }), key(91)),
    "ph-lock-key": cue("Latch release", 1820, key(12), key(26, { y: 1.4, scaleY: 0.95 }), key(41, { y: -2.8, angle: 3.5, scaleY: 1.04 }), key(59, { y: -2.1, angle: 1.6 }), key(75, { y: 0.5, scaleY: 0.98 }), key(88)),
    "ph-calendar-check": cue("Page and confirm", 1920, key(11), key(33, { y: -2.8, angle: -2, scaleY: 0.79 }), key(48, { y: -0.7, angle: 0.8, scaleY: 1.025 }), key(63, { y: 1.2, scaleX: 1.035, scaleY: 0.955 }), key(79)),
    "ph-coffee": cue("Lift and sip", 2310, key(11), key(33, { y: -4.5, angle: -3.5 }), key(52, { y: -5.6, angle: -13.5 }), key(71, { y: -3.2, angle: -4 }), key(87, { y: 0.4, scaleY: 0.985 }), key(97)),
    "ph-cloud-sun": cue("Passing cloud", 2530, key(10), key(34, { x: 1.45, y: -3, angle: -1.3 }), key(53, { x: 1.1, y: -4.5 }), key(73, { x: -0.7, y: -2.7, angle: 1.1 }), key(96)),
    "ph-palette": cue("Color sweep", 2070, key(11), key(30, { x: -1.8, y: -0.9, angle: -8.3 }), key(51, { x: 0.9, y: -3, angle: 7.2 }), key(69, { x: 2.1, y: -1.3, angle: 3.5 }), key(89)),
    "ph-game-controller": cue("Button combo", 1670, key(9), key(26, { y: 0.7, angle: -7, scaleY: 0.97 }), key(41, { y: -0.75, angle: 1 }), key(57, { y: 0.55, angle: 5, scaleY: 0.98 }), key(72, { angle: -1.2 }), key(86)),
    "ph-wallet": cue("Wallet unfold", 2010, key(10), key(32, { x: -1.75, angle: -3.4, scaleX: 0.82 }), key(51, { x: -0.6, angle: 1.7, scaleX: 1.04 }), key(69, { scaleX: 0.965, angle: -0.8 }), key(89)),
    "ph-leaf": cue("Breeze lift", 2480, key(10), key(34, { x: 1.4, y: -2.7, angle: 12.2 }), key(55, { x: 0.75, y: -5.5, angle: 4.2 }), key(76, { x: -1.15, y: -1.85, angle: -5.2 }), key(98)),
    "ph-book-open": cue("Page turn", 2220, key(10), key(31, { x: -0.8, y: -0.65, angle: -2.6, scaleX: 0.915 }), key(50, { x: -1.25, angle: -3.4, scaleX: 0.815 }), key(67, { x: 0.4, angle: 1.2, scaleX: 1.025 }), key(90)),
    "ph-gear-six": cue("Gear engagement", 1980, key(11), key(24, { angle: -2.6 }), key(47, { angle: 23 }), key(61, { angle: 18.3 }), key(77, { angle: 7 }), key(94))
};
var gestures = {
    turn: cue("Dial turn", 1770, key(11), key(27, { angle: -2 }), key(52, { angle: 25 }), key(66, { angle: 19 }), key(90)),
    spin: cue("Rotor spin", 1670, key(7, { scaleX: 0.96, scaleY: 0.96 }), key(91, { angle: 360, scaleX: 0.96, scaleY: 0.96 }), key(100, { angle: 360 })),
    orbit: cue("Orbit", 2180, key(13), key(36, { x: 0.7, angle: -4, scaleX: 0.89 }), key(62, { angle: 3, scaleX: 0.97 }), key(79, { scaleX: 0.945 }), key(95)),
    launch: cue("Liftoff", 1770, key(11), key(27, { x: -1.1, y: 2, scaleX: 1.03, scaleY: 0.94 }), key(51, { x: 5.8, y: -7.5, angle: -2.1, scaleY: 1.03 }), key(70, { x: 3.3, y: -5.1 }), key(90)),
    glide: cue("Glide", 2120, key(11), key(35, { x: 1.8, y: -3.2, angle: -6.8 }), key(58, { x: 6.1, y: -4.9, angle: 1.2 }), key(76, { x: 3.6, y: -1.9, angle: 4.3 }), key(96)),
    ring: cue("Ring", 1620, key(8), key(22, { x: -2.1, y: -0.5, angle: 15 }), key(38, { x: 1.65, y: -0.35, angle: -11.5 }), key(54, { x: -0.95, angle: 6.5 }), key(69, { x: 0.45, angle: -3.2 }), key(85)),
    heartbeat: cue("Heartbeat", 1530, key(10), zoom(24, 1.12), zoom(36, 0.98), zoom(49, 1.075), key(70)),
    shutter: cue("Shutter release", 1480, key(14), key(32, { y: 1, scaleX: 1.025, scaleY: 0.92 }), key(47, { y: -0.7, scaleY: 1.035 }), key(66)),
    flash: cue("Electric strike", 1400, key(12), key(26, { y: -2.1, scaleX: 0.95, scaleY: 1.06 }), key(40, { y: 1.3, scaleX: 1.05, scaleY: 0.945 }), key(53), zoom(65, 1.025), key(83)),
    twinkle: cue("Twinkle", 1700, key(10), key(29, { angle: -7, scaleX: 0.915, scaleY: 0.965 }), key(49, { angle: 9, scaleX: 1.1, scaleY: 1.105 }), key(69, { angle: 2.7 }), key(88)),
    rhythm: cue("On the beat", 1690, key(11), key(26, { y: -3.6, angle: -4.8, scaleY: 1.03 }), key(41, { y: 0.65, scaleY: 0.965 }), key(58, { y: -2.5, angle: 4.1 }), key(79)),
    typing: cue("Reply", 1810, key(10), key(27, { y: -0.7, scaleX: 1.025, scaleY: 1.045 }), key(45, { y: -1.6, scaleX: 1.05, scaleY: 1.025 }), key(63, { y: -2.4, scaleX: 1.065, scaleY: 1.055 }), key(87)),
    land: cue("Touch down", 1690, key(10), key(32, { y: -6.8, scaleX: 0.975, scaleY: 1.035 }), key(51, { y: 1.5, scaleX: 1.065, scaleY: 0.9 }), key(67, { y: -2.1, scaleY: 1.02 }), key(84)),
    press: cue("Press and release", 1370, key(13), key(33, { y: 1.2, scaleX: 0.92, scaleY: 0.89 }), key(52, { y: -0.65, scaleX: 1.035, scaleY: 1.045 }), key(74)),
    latch: cue("Latch release", 1740, key(12), key(28, { y: 1, scaleY: 0.965 }), key(45, { y: -2.7, angle: 4, scaleY: 1.03 }), key(61, { y: -1.6, angle: 1.7 }), key(82)),
    flip: cue("Page flip", 1860, key(10), key(33, { y: -2.3, angle: -1.4, scaleY: 0.805 }), key(52, { y: -0.5, scaleY: 1.035 }), key(65, { y: 0.45, scaleY: 0.985 }), key(88)),
    hinge: cue("Unfold", 1900, key(12), key(35, { x: -1.7, angle: -3.5, scaleX: 0.82 }), key(54, { angle: 1.6, scaleX: 1.04 }), key(71, { scaleX: 0.97 }), key(90)),
    pour: cue("Tip and pour", 2140, key(12), key(34, { y: -3.6, angle: -4 }), key(55, { y: -4.5, angle: -13 }), key(72, { y: -2.5, angle: -5 }), key(93)),
    float: cue("Float", 2330, key(9), key(33, { x: 0.95, y: -3.2, angle: -1.4 }), key(56, { x: 0.45, y: -5 }), key(77, { x: -0.6, y: -2.4, angle: 1.1 }), key(98)),
    sway: cue("Sway", 2190, key(9), key(35, { x: 1.2, y: -2.1, angle: 11 }), key(55, { y: -3.7, angle: 3 }), key(76, { x: -0.9, y: -1.8, angle: -5.5 }), key(97)),
    rock: cue("Rock", 1680, key(11), key(30, { y: 0.55, angle: -7.9 }), key(48, { y: -1, angle: 2 }), key(63, { angle: 5.5 }), key(84)),
    breathe: cue("Breathe", 2200, key(10), key(42, { y: -1.2, scaleX: 1.055, scaleY: 1.085 }), key(58, { y: -0.9, scaleX: 1.048, scaleY: 1.065 }), zoom(79, 0.988), key(96)),
    lift: cue("Lift and set down", 1860, key(10), key(31, { y: -2.1, scaleY: 1.02 }), key(51, { y: -6.7 }), key(69, { y: -3.8 }), key(82, { y: 0.6, scaleX: 1.025, scaleY: 0.977 }), key(94)),
    bounce: cue("Bounce", 1590, key(10), key(25, { y: 1.4, scaleX: 1.065, scaleY: 0.91 }), key(44, { y: -7.7, scaleX: 0.97, scaleY: 1.04 }), key(62, { y: 1, scaleX: 1.04, scaleY: 0.96 }), key(76, { y: -2 }), key(90)),
    scan: cue("Scan", 1990, key(10), key(29, { x: -2.5, y: -1.2, angle: -4 }), key(50, { x: 0.1, y: -3.7, scaleX: 1.055, scaleY: 1.055 }), key(70, { x: 2.8, y: 0.3, angle: 3 }), key(93)),
    signal: cue("Signal pulse", 1790, key(11), zoom(28, 1.045), zoom(40, 0.985), zoom(58, 1.11), zoom(75, 1.02), key(91)),
    draw: cue("Brush stroke", 1900, key(10), key(27, { x: -2.7, y: 0.7, angle: -7 }), key(47, { x: 0.4, y: -2.7, angle: 5.5 }), key(65, { x: 2.6, y: -1.5, angle: 2.7 }), key(87)),
    stack: cue("Stack and settle", 1760, key(12), key(33, { y: -3.2, scaleX: 0.975, scaleY: 1.055 }), key(48, { y: 1.6, scaleX: 1.065, scaleY: 0.91 }), key(64, { y: -0.9, scaleY: 1.02 }), key(83)),
    tick: cue("Tick", 1580, key(13), key(28, { angle: 3.5 }), key(42, { angle: 2.8 }), key(55, { angle: 6.9 }), key(69, { angle: 5.8 }), key(90)),
    roll: cue("Roll forward", 1840, key(11), key(32, { x: 1.6, y: -0.65, angle: -1.3 }), key(54, { x: 5.5, y: -0.5, angle: 1.1 }), key(73, { x: 2.8, y: 0.55 }), key(94)),
    stretch: cue("Expand", 1760, key(12), key(34, { scaleX: 1.055, scaleY: 1.055 }), key(50, { scaleX: 1.12, scaleY: 1.12 }), zoom(70, 0.986), key(90)),
    nod: cue("Nod", 1620, key(11), key(30, { y: 2.3, angle: 3, scaleY: 0.945 }), key(49, { y: -1.9, angle: -1.5, scaleY: 1.025 }), key(68, { y: 0.45 }), key(87))
};
var subjectCues = {
    scan: [
        [
            /-(qr|barcode|scanner|scan-line)(-|$)/,
            cue("Scan line", 1850, key(12), key(31, { y: -3.8, scaleY: 0.982 }), key(62, { y: 4.1, scaleY: 1.025 }), key(87))
        ],
        [
            /-(eye|eyes|visibility)(-|$)/,
            cue("Blink", 1730, key(19), key(36, { y: 0.9, scaleX: 1.025, scaleY: 0.73 }), key(53, { scaleY: 1.025 }), key(70))
        ]
    ],
    lift: [
        [
            /-(bookmark|tag|label|paperclip)(-|$)/,
            cue("Pull tab", 1750, key(10), key(29, { y: 1.9, scaleY: 1.035 }), key(50, { y: -5.3, scaleY: 0.99 }), key(68, { y: -3.9, angle: 1.3 }), key(91))
        ],
        [
            /-(file|paper|document|clipboard|sheet)(-|$)/,
            cue("Lift sheet", 1870, key(11), key(32, { y: -1.9, angle: -3.1, scaleX: 0.98 }), key(52, { y: -5, angle: 1.7, scaleX: 0.945 }), key(72, { y: -2.6, angle: 1.1 }), key(92))
        ]
    ],
    nod: [
        [
            /-(check|verified|approved|thumbs?-up|okay)(-|$)/,
            cue("Confirm", 1510, key(10), zoom(25, 0.935), key(46, { y: -2.1, angle: -2.8, scaleX: 1.08, scaleY: 1.065 }), key(63, { y: -0.4, scaleY: 0.975 }), key(84))
        ],
        [
            /-(thumbs?-down|dislike)(-|$)/,
            cue("Thumb down", 1590, key(11), key(31, { y: -1.1, angle: -3 }), key(54, { y: 4.3, angle: 4, scaleY: 0.96 }), key(81))
        ]
    ],
    press: [
        [
            /-(keyboard|keycap|key-square)(-|$)/,
            cue("Key travel", 1330, key(13), key(35, { y: 2.5, scaleX: 1.035, scaleY: 0.86 }), key(48, { y: 1.8, scaleY: 0.9 }), key(65, { y: -0.6, scaleY: 1.025 }), key(80))
        ],
        [
            /-(switch|toggle)(-|$)/,
            cue("Switch detent", 1490, key(12), key(34, { angle: -3.3, scaleX: 0.93 }), key(52, { angle: 2.7, scaleX: 1.035 }), key(72, { angle: 0.8 }), key(87))
        ]
    ],
    sway: [
        [
            /-(tree|grass|plant|wheat|palm)(-|$)/,
            cue("Stem sway", 2170, key(10), key(34, { x: 1.7, y: -0.4, angle: 6.9 }), key(55, { x: 0.5, angle: 2 }), key(75, { x: -0.9, y: -0.2, angle: -3.8 }), key(97))
        ]
    ],
    signal: [
        [
            /-(microphone|mic|speaker|volume)(-|$)/,
            cue("Sound response", 1590, key(10), key(26, { scaleX: 1.065, scaleY: 0.985 }), zoom(38, 0.985), key(56, { scaleX: 1.12, scaleY: 1.02 }), key(72, { scaleX: 1.015 }), key(87))
        ]
    ],
    stretch: [
        [
            /-(zoom|magnification)(-|$)/,
            cue("Zoom", 1730, key(12), zoom(35, 1.08), zoom(54, 1.145), zoom(70, 1.035), key(91))
        ]
    ],
    flip: [
        [
            /-(ticket|badge|card)(-|$)/,
            cue("Present card", 1770, key(11), key(33, { y: -2.1, angle: -3.3, scaleX: 0.8 }), key(54, { y: -1, scaleX: 1.045 }), key(69, { scaleX: 0.987 }), key(88))
        ]
    ],
    heartbeat: [
        [
            /-(ecg|cardiology|heartbeat|pulse)(-|$)/,
            cue("Pulse trace", 1550, key(10), key(26, { scaleX: 1.015, scaleY: 1.105 }), key(39, { scaleY: 0.955 }), key(52, { scaleX: 1.035, scaleY: 1.07 }), key(73))
        ]
    ]
};
var axes = {
    up: { x: 0, y: -1 },
    down: { x: 0, y: 1 },
    left: { x: -1, y: 0 },
    right: { x: 1, y: 0 }
};
function directionSteps(slug) {
    const names = {
        north: "up",
        top: "up",
        upward: "up",
        ascending: "up",
        upwards: "up",
        south: "down",
        bottom: "down",
        downward: "down",
        descending: "down",
        downwards: "down",
        west: "left",
        back: "left",
        backward: "left",
        rewind: "left",
        previous: "left",
        east: "right",
        forward: "right",
        next: "right"
    };
    const words = slug.replace(/(north|south)(east|west)/g, "$1-$2").split("-");
    return words.flatMap((word) => axes[names[word] || word] ? [axes[names[word] || word]] : []);
}
function aimName({ x: x2, y }) {
    const horizontal = x2 < 0 ? "left" : x2 > 0 ? "right" : "";
    const vertical = y < 0 ? "up" : y > 0 ? "down" : "";
    return [vertical, horizontal].filter(Boolean).join(" and ");
}
function travelCue(subject) {
    const slug = subject.slug;
    if (subject.motion === "transfer") {
        const incoming = /download|import|input|arrow-down/.test(slug);
        const dy = incoming ? 1 : -1;
        return cue(incoming ? "Download" : "Upload", incoming ? 1620 : 1780, key(10), key(29, { y: 2.3 * dy, scaleX: 0.98, scaleY: 1.035 }), key(50, { y: 6.7 * dy, scaleX: incoming ? 1.055 : 0.98, scaleY: incoming ? 0.945 : 1.04 }), key(68, { y: 3.7 * dy }), key(90));
    }
    const steps = directionSteps(slug);
    const first = steps[0];
    const last = steps[steps.length - 1];
    const bent = /-(?:bend|elbow|arc|u|turn)-/.test(slug);
    if (bent && last) {
        const lead = steps.length > 1 ? first : { x: -last.y, y: last.x };
        return cue("Bend " + aimName(last), 1870, key(11), key(32, { x: lead.x * 3.4, y: lead.y * 3.4 }), key(50, { x: lead.x * 2.4 + last.x * 3, y: lead.y * 2.4 + last.y * 3 }), key(65, { x: last.x * 6.4, y: last.y * 6.4 }), key(90));
    }
    if (first && last && (first.x * last.x === -1 || first.y * last.y === -1)) {
        return cue(first.x ? "Horizontal exchange" : "Vertical exchange", 1830, key(10), key(33, { x: first.x * 4.6, y: first.y * 4.6 }), key(63, { x: last.x * 4.6, y: last.y * 4.6 }), key(90));
    }
    const target = {
        x: Math.sign(steps.reduce((sum, step) => sum + step.x, 0)),
        y: Math.sign(steps.reduce((sum, step) => sum + step.y, 0))
    };
    if (!target.x && !target.y) {
        target.x = 1;
        target.y = /navigation|external|outward|outgoing/.test(slug) ? -1 : 0;
    }
    const magnitude = Math.hypot(target.x, target.y);
    const x2 = target.x / magnitude, y = target.y / magnitude;
    const distance2 = /double|big|fat|fast/.test(slug) ? 7.9 : 6.5;
    return cue("Point " + aimName(target), 1560, key(10), key(31, { x: x2 * distance2 * 0.37, y: y * distance2 * 0.37 }), key(51, { x: x2 * distance2, y: y * distance2 }), key(64, { x: x2 * distance2 * 0.9, y: y * distance2 * 0.9 }), key(89));
}
function stretchPose(slug, pose) {
    const horizontal = /horizontal|width|left|right|wide/.test(slug);
    const vertical = /vertical|height|top|bottom|(?:^|-)up(?:-|$)|down/.test(slug);
    const stretch = /collapse|contract|minimize|arrows?-in(?:-|$)|zoom-out|close-fullscreen/.test(slug) ? -1 : 1;
    const dx = horizontal || !vertical ? (pose.scaleX - 1) * stretch : 0;
    const dy = vertical || !horizontal ? (pose.scaleY - 1) * stretch : 0;
    const anchoredX = /left/.test(slug) ? -1 : /right/.test(slug) ? 1 : 0;
    const anchoredY = /top|(?:^|-)up(?:-|$)/.test(slug) ? -1 : /bottom|down/.test(slug) ? 1 : 0;
    return {
        ...pose,
        x: anchoredX * dx * 18,
        y: anchoredY * dy * 18,
        scaleX: 1 + dx,
        scaleY: 1 + dy
    };
}
function subjectPose({ slug, motion }, pose) {
    switch (motion) {
        case "turn":
        case "spin": {
            const backwards = /counter-?clockwise|anti-?clockwise|ccw|undo|rotate-left|rotate-back|history/.test(slug);
            return { ...pose, angle: (backwards ? -1 : 1) * pose.angle };
        }
        case "stretch":
            return stretchPose(slug, pose);
        case "launch":
            return /-rocket$|vertical|straight-up/.test(slug) ? { ...pose, x: 0, angle: 0 } : pose;
        case "glide": {
            if (/-airplane$|-aircraft$/.test(slug))
                return { ...pose, x: 0, angle: pose.angle * 0.18 };
            const direction2 = /left|west|return/.test(slug) ? -1 : 1;
            return {
                ...pose,
                x: pose.x * direction2,
                y: /landing|arrival|flight-land/.test(slug) ? -pose.y : pose.y,
                angle: pose.angle * direction2
            };
        }
        case "float":
            return /rain|snow|hail|waterfall/.test(slug) ? { ...pose, y: -pose.y } : pose;
        case "roll":
            if (/(?:^|-)(?:wheel|tire|tyre|roller)(?:-|$)/.test(slug)) {
                const sign = /left|back/.test(slug) ? -1 : 1;
                return { ...pose, x: pose.x * 0.35 * sign, angle: (pose.x * 3.6 + pose.angle) * sign };
            }
            return /left|back/.test(slug) ? { ...pose, x: -pose.x, angle: -pose.angle } : pose;
        default:
            return pose;
    }
}
function seededValues(slug) {
    let state = 2166136261;
    for (let index = 0; index < slug.length; index++) {
        state = Math.imul(state ^ slug.charCodeAt(index), 16777619);
    }
    return () => {
        state ^= state << 13;
        state ^= state >>> 17;
        state ^= state << 5;
        return (state >>> 0) / 4294967296;
    };
}
function round(value) {
    return Math.round(value * 1e3) / 1e3;
}
function personalize(subject, base) {
    const sample = seededValues(subject.slug);
    const tempo = 0.9 + sample() * 0.23;
    const distance2 = 0.82 + sample() * 0.29;
    const rotation = 0.82 + sample() * 0.3;
    const scale = 0.86 + sample() * 0.24;
    const timing = (sample() - 0.5) * 5.5;
    const phrasing = (sample() - 0.5) * 2.6;
    const rebound = (sample() - 0.5) * 0.31;
    const reversible = ["sway", "ring", "rock", "rhythm", "draw", "nod"].includes(subject.motion);
    const mirror = reversible && sample() > 0.5 ? -1 : 1;
    const keys = base.keys.map((frame) => {
        const v = subjectPose(subject, frame);
        const t = frame.at / 100;
        const at = t === 0 || t === 1 ? frame.at : frame.at + timing * Math.sin(Math.PI * t) + phrasing * Math.sin(2 * Math.PI * t);
        const accent = 1 + rebound * (t - 0.45);
        const completeTurn = Math.abs(v.angle) === 360;
        return {
            at: round(at),
            x: round(v.x * distance2 * accent * mirror),
            y: round(v.y * distance2 * accent),
            angle: completeTurn ? v.angle : round(v.angle * rotation * accent * mirror),
            scaleX: round(1 + (v.scaleX - 1) * scale * accent),
            scaleY: round(1 + (v.scaleY - 1) * scale * accent)
        };
    });
    return { label: base.label, duration: Math.round(base.duration * tempo / 10) * 10, keys };
}
var resolved = /* @__PURE__ */ new WeakMap();
function baseCue(subject) {
    if (subject.motion === "point" || subject.motion === "transfer")
        return travelCue(subject);
    const sameSubject = "ph-" + subject.slug.slice(subject.slug.indexOf("-") + 1);
    if (Object.hasOwn(signatureCues, sameSubject))
        return signatureCues[sameSubject];
    for (const [match, profile] of subjectCues[subject.motion] || []) {
        if (match.test(subject.slug))
            return profile;
    }
    const base = gestures[subject.motion];
    if (subject.motion === "turn" && /clockwise|ccw|cw(?:-|$)/.test(subject.slug)) {
        const reverse = /counter-?clockwise|anti-?clockwise|ccw/.test(subject.slug);
        return { ...base, label: reverse ? "Turn counterclockwise" : "Turn clockwise" };
    }
    return base;
}
function settleBeforeLastExposure(keys) {
    const release = 88;
    const restAt = Math.floor(1e6 * (PREVIEW_FRAME_COUNT - 1) / PREVIEW_FRAME_COUNT) / 1e4;
    const settled = keys.map((k) => k.at <= release ? k : {
        ...k,
        at: release + (k.at - release) * (restAt - release) / (100 - release)
    });
    return [...settled, { ...settled[settled.length - 1], at: 100 }];
}
function resolveMotion(subject) {
    const cached = resolved.get(subject);
    if (cached)
        return cached;
    const authored = Object.hasOwn(signatureCues, subject.slug) ? signatureCues[subject.slug] : personalize(subject, baseCue(subject));
    const cardiac = hasCardiacTrace(subject.slug);
    const clock = !!clockContacts(subject.slug);
    const profile = {
        label: cardiac ? hasHeartBody(subject.slug) ? "Heartbeat and ECG sweep" : "ECG sweep" : clock ? "Minute and hour hands" : authored.label,
        keys: cardiac || clock ? [key(0), key(100)] : settleBeforeLastExposure(authored.keys),
        duration: MOTION_DURATION_MS,
        timeScale: MOTION_DURATION_MS / authored.duration
    };
    resolved.set(subject, profile);
    return profile;
}
var easing = "cubic-bezier(0.333333,0,0.666667,1)";
function animationName(subject) {
    return "fi-" + subject.slug.replace(/[^a-zA-Z0-9_-]/g, "-");
}
function motionAnimation(subject) {
    return animationName(subject) + " " + resolveMotion(subject).duration + "ms " + easing + " infinite";
}
function motionKeyframes(subject) {
    const frames = resolveMotion(subject).keys.map(({ at, x: x2, y, angle, scaleX, scaleY }) => "  " + at + "% { transform: translate(" + x2 + "%, " + y + "%) rotate(" + angle + "deg) scale(" + scaleX + ", " + scaleY + "); }");
    return "@keyframes " + animationName(subject) + " {\n" + frames.join("\n") + "\n}";
}
function poseAt(subject, progress) {
    const { keys } = resolveMotion(subject);
    const at = Math.max(0, Math.min(1, Number.isNaN(progress) ? 0 : progress)) * 100;
    const end = keys.findIndex((frame) => frame.at >= at);
    const to = keys[end], from = keys[Math.max(0, end - 1)];
    const t = from === to ? 0 : (at - from.at) / (to.at - from.at);
    const w = t * t * (3 - 2 * t);
    return {
        x: from.x + (to.x - from.x) * w,
        y: from.y + (to.y - from.y) * w,
        angle: from.angle + (to.angle - from.angle) * w,
        scaleX: from.scaleX + (to.scaleX - from.scaleX) * w,
        scaleY: from.scaleY + (to.scaleY - from.scaleY) * w
    };
}
// packages/core/src/foley.ts
var signature = {
    "rocket-launch": "engine",
    "bell-ringing": "brass",
    heart: "heartbeat",
    "paper-plane-tilt": "paper",
    lightning: "spark",
    camera: "shutter",
    globe: "bearing",
    "music-notes": "string",
    "chat-circle-dots": "keycap",
    aperture: "shutter",
    "shopping-bag": "cloth",
    "cursor-click": "switch",
    sparkle: "glass",
    "map-pin": "wood",
    headphones: "bass",
    "lock-key": "keys",
    "calendar-check": "paper",
    coffee: "ceramic",
    "cloud-sun": "air",
    palette: "graphite",
    "game-controller": "keycap",
    wallet: "leather",
    leaf: "leaf",
    "book-open": "paper",
    "gear-six": "ratchet"
};
var materialRules = [
    ["shutter", /(?:^|-)(?:camera|webcam|aperture|shutter|lens|photography)(?:-|$)/],
    ["brass", /(?:^|-)(?:bell|doorbell|gong|cymbal|trumpet|trombone|chime)(?:-|$)/],
    ["keys", /(?:^|-)(?:key|keys|lock|padlock|unlock|chain|zipper|coins?)(?:-|$)/],
    ["keycap", /(?:^|-)(?:keyboard|typewriter|keycap|gamepad|controller|joystick)(?:-|$)/],
    ["switch", /(?:^|-)(?:switch|toggle|button|cursor|mouse)(?:-|$)/],
    ["ratchet", /(?:^|-)(?:gear|gears|cog|ratchet|clockwork|wrench|stopwatch)(?:-|$)/],
    ["bearing", /(?:^|-)(?:wheel|rotor|spinner|globe|axle|roller|compass)(?:-|$)/],
    [
        "glass",
        /(?:^|-)(?:glass|goblet|wine|champagne|crystal|diamond|gem|vial|flask|hourglass)(?:-|$)/
    ],
    ["ceramic", /(?:^|-)(?:mug|cup|teapot|bowl|plate|vase|pottery|dish|coffee|saucer)(?:-|$)/],
    [
        "water",
        /(?:^|-)(?:drop|droplet|liquid|water|rain|splash|bottle|pour|milk|drink|faucet|ocean|swim|pool|shower|beverage)(?:-|$)/
    ],
    [
        "paper",
        /(?:^|-)(?:paper|file|files|book|books|document|receipt|calendar|notebook|letter|mail|envelope|ticket|sheet|newspaper|note|card|bookmark|folder|sticker|map|pages?|inbox)(?:-|$)/
    ],
    [
        "leaf",
        /(?:^|-)(?:leaf|leaves|branch|plant|palm|flower|grass|herb|bamboo|tree|wheat|sprout|vine|fern|feather)(?:-|$)/
    ],
    [
        "cloth",
        /(?:^|-)(?:shirt|hat|cap|dress|pants|sock|scarf|wool|coat|jacket|rug|flag|towel|curtain|umbrella|tent|blanket|knit|laundry|mask)(?:-|$)/
    ],
    [
        "leather",
        /(?:^|-)(?:wallet|purse|briefcase|suitcase|shoe|boot|backpack|saddle|belt|leather|handbag)(?:-|$)/
    ],
    [
        "graphite",
        /(?:^|-)(?:pencil|pen|chalk|brush|crayon|palette|sketch|eraser|paint|stylus|draw)(?:-|$)/
    ],
    [
        "wood",
        /(?:^|-)(?:wood|wooden|board|desk|chair|bench|table|door|shelf|hammer|stamp|log|chess|gavel|cabinet|crate)(?:-|$)/
    ],
    [
        "stone",
        /(?:^|-)(?:stone|rock|brick|tile|pavement|wall|statue|pebble|mountain|monument|castle)(?:-|$)/
    ],
    [
        "steel",
        /(?:^|-)(?:metal|steel|iron|knife|fork|spoon|screw|pipe|tool|shield|anchor|scissors|kettle|pan|saw|bolt|pin|nail)(?:-|$)/
    ],
    [
        "rubber",
        /(?:^|-)(?:rubber|ball|football|soccer|basketball|volleyball|tennis|tire|tyre|shoeprint)(?:-|$)/
    ],
    ["heartbeat", /(?:^|-)(?:heart|pulse|ecg|cardiology|cardiogram|stethoscope)(?:-|$)/],
    [
        "string",
        /(?:^|-)(?:violin|guitar|harp|banjo|music|musical|pluck|piano|string|bass-clef)(?:-|$)/
    ],
    ["bass", /(?:^|-)(?:speaker|headset|headphone|headphones|drum|audio|volume|woofer)(?:-|$)/],
    [
        "engine",
        /(?:^|-)(?:rocket|airplane|aircraft|engine|motor|tractor|truck|train|boat|car|bus|scooter|helicopter|fan)(?:-|$)/
    ],
    ["spark", /(?:^|-)(?:electric|electrical|power|lightning|flash|battery|charging|thunder)(?:-|$)/],
    ["air", /(?:^|-)(?:wind|air|cloud|feathers?|wing|breeze|breath|balloon|sun|moon|kite)(?:-|$)/]
];
var gestureMaterial = {
    point: "air",
    transfer: "paper",
    turn: "ratchet",
    spin: "bearing",
    orbit: "bearing",
    launch: "engine",
    glide: "air",
    ring: "brass",
    heartbeat: "heartbeat",
    shutter: "shutter",
    flash: "spark",
    twinkle: "glass",
    rhythm: "string",
    typing: "keycap",
    land: "wood",
    press: "switch",
    latch: "keys",
    flip: "paper",
    hinge: "leather",
    pour: "water",
    float: "air",
    sway: "cloth",
    rock: "wood",
    breathe: "cloth",
    lift: "wood",
    bounce: "rubber",
    scan: "graphite",
    signal: "plastic",
    draw: "graphite",
    stack: "wood",
    tick: "ratchet",
    roll: "bearing",
    stretch: "rubber",
    nod: "plastic"
};
function chooseMaterial(subject) {
    if (hasCardiacTrace(subject.slug))
        return hasHeartBody(subject.slug) ? "heartbeat" : "switch";
    const name = subject.slug.slice(subject.slug.indexOf("-") + 1);
    if (Object.hasOwn(signature, name))
        return signature[name];
    for (const [material, expression] of materialRules)
        if (expression.test(name))
            return material;
    return gestureMaterial[subject.motion];
}
function seedFor(slug) {
    let value = 2166136261;
    for (const letter of "foley-v1/" + slug)
        value = Math.imul(value ^ letter.charCodeAt(0), 16777619);
    return value >>> 0;
}
function distance(a, b) {
    return Math.hypot(a.x - b.x, a.y - b.y, (a.angle - b.angle) * 0.14, (a.scaleX - b.scaleX) * 37, (a.scaleY - b.scaleY) * 37);
}
var frictionMaterials = /* @__PURE__ */ new Set([
    "paper",
    "leaf",
    "cloth",
    "leather",
    "graphite",
    "air",
    "engine"
]);
function contacts(subject, material, duration, keys, seed, timeScale) {
    if (hasCardiacTrace(subject.slug)) {
        return [cardiacCues.first, cardiacCues.second].map((beat, i2) => ({
            at: Math.round(duration * beat),
            length: Math.round(duration * (i2 === 0 ? 0.145 : 0.115)),
            force: i2 === 0 ? 1 : 0.63,
            type: i2 === 0 ? "strike" : "release"
        }));
    }
    const features = hingeContacts(subject.slug) ?? clockContacts(subject.slug);
    if (features) {
        const rustle = material === "paper";
        return [features.first, features.second].map((beat, i2) => ({
            at: Math.round(duration * (rustle ? beat - 0.11 : beat)),
            length: Math.round(duration * (rustle ? 0.23 : 0.15) * (i2 ? 0.84 : 1)),
            force: i2 ? 0.68 : 1,
            type: rustle ? "brush" : i2 ? "release" : "strike"
        }));
    }
    const moves = [];
    for (let i2 = 1; i2 < keys.length; i2++) {
        const from = keys[i2 - 1], to = keys[i2];
        const length = distance(from, to);
        if (length > 0.025)
            moves.push({ from, to, distance: length, speed: length / Math.max(1, to.at - from.at) });
    }
    if (!moves.length)
        return [];
    const peakSpeed = Math.max(...moves.map((m) => m.speed));
    const force = (move) => 0.34 + 0.66 * Math.sqrt(move.speed / peakSpeed);
    const ms = (percent) => Math.round(duration * percent / 100);
    const events = [];
    const tail = 0.85 + 0.3 * (seed >>> 8 & 255) / 255;
    function add(at, length, strength, type) {
        const start = ms(at);
        const available = Math.min(Math.round(length), duration - 4 - start);
        if (available < 4)
            return;
        events.push({ at: start, length: available, force: Math.round(strength * 1e3) / 1e3, type });
    }
    function hit(move, strength = force(move), type = "strike") {
        const ringing = material === "brass" || material === "glass" || material === "steel";
        const length = ringing ? 570 : material === "string" ? 330 : material === "heartbeat" || material === "bass" ? 200 : 150;
        add(move.to.at, length * tail * timeScale, strength, type);
    }
    const furthest = moves.reduce((best, move) => distance(keys[0], move.to) > distance(keys[0], best.to) ? move : best);
    const last = moves[moves.length - 1];
    if (frictionMaterials.has(material)) {
        const first = moves[0];
        const arrival = furthest.to.at;
        add(first.from.at, ms(arrival) - ms(first.from.at), 0.88 + 0.12 * force(furthest), "brush");
        if (last.to.at > arrival + 4) {
            const release = moves.find((m) => m.from.at >= arrival && m.distance > 0.12);
            if (release)
                add(release.from.at, ms(last.to.at) - ms(release.from.at), 0.29 + 0.24 * force(release), "release");
        }
    }
    else if ((material === "bearing" || material === "ratchet") && ["spin", "turn", "roll", "orbit"].includes(subject.motion)) {
        const begin = moves[0].from.at;
        add(begin, ms(furthest.to.at) - ms(begin), 0.83, "brush");
        hit(furthest, 0.61, "release");
    }
    else if (subject.motion === "heartbeat") {
        const scale = (k) => Math.max(k.scaleX, k.scaleY);
        const peaks = moves.filter((m) => {
            const next = keys[keys.indexOf(m.to) + 1];
            return next && scale(m.to) > 1 && scale(m.to) > scale(m.from) && scale(m.to) > scale(next);
        });
        const highest = Math.max(1e-3, ...peaks.map((m) => scale(m.to) - 1));
        for (const peak of peaks.slice(0, 3))
            hit(peak, 0.34 + 0.66 * (scale(peak.to) - 1) / highest);
    }
    else if (subject.motion === "ring") {
        const angleMax = Math.max(1, ...moves.map((m) => Math.abs(m.to.angle)));
        for (const m of moves.filter((m2) => Math.abs(m2.to.angle) > angleMax * 0.16).slice(0, 4))
            hit(m, 0.2 + 0.8 * Math.abs(m.to.angle) / angleMax);
    }
    else if (subject.motion === "typing") {
        for (const m of moves.slice(0, 3))
            hit(m);
    }
    else if (subject.motion === "shutter" || subject.motion === "press" || subject.motion === "latch") {
        const primary2 = subject.motion === "press" ? moves.reduce((a, b) => a.to.scaleX + a.to.scaleY <= b.to.scaleX + b.to.scaleY ? a : b) : furthest;
        hit(primary2, 1);
        const release = moves.find((m) => m.from.at >= primary2.to.at);
        if (release)
            hit(release, 0.48 + 0.18 * force(release), "release");
    }
    else if (["bounce", "land", "lift", "stack"].includes(subject.motion)) {
        const landings = moves.filter((m) => m.to.y >= -0.1 && m.to.y > m.from.y && m.to.scaleY <= 1.001);
        for (const m of landings.slice(0, 3))
            hit(m);
    }
    else if (material === "water") {
        const begin = moves[0].from.at;
        add(begin, ms(last.to.at) - ms(begin), 0.95, "brush");
    }
    else {
        const candidates = moves.filter((m) => m.to.at < 94).sort((a, b) => b.speed - a.speed);
        const selected = [];
        for (const m of candidates) {
            if (selected.length === 2 || m.speed < 0.22 * peakSpeed)
                break;
            if (selected.every((other) => Math.abs(ms(other.to.at) - ms(m.to.at)) >= Math.max(45, duration * 0.125)))
                selected.push(m);
        }
        selected.sort((a, b) => a.to.at - b.to.at).forEach((m, i2) => hit(m, force(m) * (i2 === 0 ? 1 : 0.72), i2 === 0 ? "strike" : "release"));
    }
    if (!events.length)
        hit(furthest);
    return events.sort((a, b) => a.at - b.at);
}
function panTrack(subject) {
    if (hasCardiacTrace(subject.slug)) {
        if (hasHeartBody(subject.slug))
            return [subject.slug === "ms-ecg" ? 0.43 : 0];
        return [-0.58, -0.48, -0.3, -0.08, 0.15, 0.36, 0.53, 0.58];
    }
    const contactY = subject.motion === "ring" ? 21 : 13;
    const features = hingeContacts(subject.slug) ?? clockContacts(subject.slug);
    const pan = [];
    for (let i2 = 0; i2 <= 32; i2++) {
        const at = i2 / 32;
        const p = poseAt(subject, at);
        const angle = p.angle * Math.PI / 180;
        let contactX = 0;
        if (subject.slug === "ph-chat-circle-dots") {
            for (const [index, beat] of [0.25, 0.41, 0.58].entries()) {
                const t = (at - beat + 0.175) / 0.35;
                if (t > 0 && t < 1)
                    contactX += (index - 1) * 12.35 * Math.sin(Math.PI * t) ** 2;
            }
        }
        const x2 = p.x + contactX * p.scaleX * Math.cos(angle) - contactY * p.scaleY * Math.sin(angle);
        let azimuth = x2 / 14;
        if (features) {
            const arrival = Math.max(0, Math.min(1, at / features.first));
            const transfer = Math.max(0, Math.min(1, (at - features.first) / (features.second - features.first)));
            const s = transfer * transfer * (3 - 2 * transfer);
            azimuth += arrival * (features.firstPan * (1 - s) + features.secondPan * s);
        }
        pan.push(Math.round(Math.max(-0.87, Math.min(0.87, azimuth)) * 1e3) / 1e3);
    }
    return pan.every((x2) => x2 === 0) ? [0] : pan;
}
function createFoleyRecipe(subject) {
    const { duration, keys, timeScale } = resolveMotion(subject);
    const seed = seedFor(subject.slug);
    const material = chooseMaterial(subject);
    return {
        version: 1,
        seed,
        material,
        duration,
        timeScale,
        events: contacts(subject, material, duration, keys, seed, timeScale),
        pan: panTrack(subject)
    };
}
// packages/core/src/cardiac-motion.ts
var ink = "#393d40";
var round2 = (n) => +n.toFixed(4);
var path = (d, attributes = "") => `<path d="${d}" ${attributes}/>`;
var use = (id) => `<use href="#${id}" xlink:href="#${id}"/>`;
var signal = (points, baseline, width, cap = "round", maxHeight = 1.13) => ({ points, baseline, width, cap, maxHeight });
var rect = (x2, y, width, height, rx = 0) => `<rect x="${x2}" y="${y}" width="${width}" height="${height}" rx="${rx}"/>`;
function paths(markup) {
    return Array.from(markup.matchAll(/<path\b[^>]*?\sd="([^"]+)"/g), (m) => m[1]);
}
function contours(d) {
    const result = [];
    const arity = { L: 2, H: 1, V: 1, C: 6, S: 4, Q: 4, T: 2, A: 7 };
    let x2 = 0, y = 0, initialX = 0, initialY = 0, part2 = "";
    for (const item of d.matchAll(/([MmLlHhVvCcSsQqTtAaZz])([^MmLlHhVvCcSsQqTtAaZz]*)/g)) {
        const op = item[1], kind = op.toUpperCase(), relative = op !== kind;
        const numbers = (item[2].match(/[-+]?(?:\d*\.\d+|\d+)(?:e[-+]?\d+)?/gi) || []).map(Number);
        if (kind === "M") {
            if (part2)
                result.push(part2);
            x2 = (relative ? x2 : 0) + numbers[0];
            y = (relative ? y : 0) + numbers[1];
            initialX = x2;
            initialY = y;
            part2 = `M${round2(x2)} ${round2(y)}`;
            for (let j = 2; j < numbers.length; j += 2) {
                part2 += (relative ? "l" : "L") + numbers[j] + " " + numbers[j + 1];
                x2 = (relative ? x2 : 0) + numbers[j];
                y = (relative ? y : 0) + numbers[j + 1];
            }
            continue;
        }
        part2 += item[0];
        if (kind === "Z") {
            x2 = initialX;
            y = initialY;
            continue;
        }
        const n = arity[kind];
        for (let i2 = 0; i2 < numbers.length; i2 += n) {
            if (kind !== "V")
                x2 = (relative ? x2 : 0) + numbers[i2 + (kind === "H" ? 0 : n - 2)];
            if (kind !== "H")
                y = (relative ? y : 0) + numbers[i2 + n - 1];
        }
    }
    if (part2)
        result.push(part2);
    return result;
}
var bootstrapHeart = "M8 1.314C12.438-3.248 23.534 4.735 8 15C-7.534 4.736 3.562-3.248 8 1.314Z";
var phosphorHeart = "M240 102c0 70-103.79 126.66-108.21 129a8 8 0 0 1-7.58 0C119.79 228.66 16 172 16 102a62.07 62.07 0 0 1 62-62c20.65 0 38.73 8.88 50 23.89C139.27 48.88 157.35 40 178 40a62.07 62.07 0 0 1 62 62Z";
var cardiologyHeart = "M12 21.35l-1.45-1.3q-2.625-2.35-4.3-4.025T3.625 13Q2 10.67 2 8.5q0-2.35 1.575-3.925T7.5 3q1.3 0 2.475.55T12 5.1q.85-1 2.025-1.55T16.5 3q2.35 0 3.925 1.575T22 8.5q0 2.17-1.625 4.5q-.95 1.35-2.625 3.025T13.45 20.05Z";
function nativeRig(icon) {
    const out = paths(icon.outline), fill = paths(icon.solid);
    switch (icon.slug) {
        case "ms-ecg": {
            const o = contours(out[0]), s = contours(fill[0]);
            const heart = path(s[2]);
            const definitions = `<mask id="fi-card-gutter" maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24" style="mask-type:luminance"><rect width="24" height="24" fill="white"/>${path(s[2], 'fill="black" stroke="black" stroke-width="4" stroke-linejoin="round"')}</mask>`;
            return {
                definitions,
                casing: {
                    outline: path(o[0] + o[1]),
                    solid: `<g mask="url(#fi-card-gutter)">${rect(2, 4, 20, 16, 2)}</g>`
                },
                heart: { outline: path(o[2] + o[3]), solid: heart },
                pivot: [18, 17.8],
                signal: signal([
                    [2, 12],
                    [5, 12],
                    [7, 16],
                    [11, 8],
                    [13, 12],
                    [17, 12]
                ], 12, 2, "butt")
            };
        }
        case "ms-monitor-heart": {
            const o = contours(out[0]);
            return {
                casing: { outline: path(o[0] + o[1]), solid: rect(2, 4, 20, 16, 2) },
                signal: signal([
                    [2, 12],
                    [8, 12],
                    [10, 16],
                    [14, 8],
                    [16, 12],
                    [22, 12]
                ], 12, 2, "butt")
            };
        }
        case "ms-ecg-heart": {
            const outer = contours(out[0])[0] + "Z";
            return {
                definitions: `<clipPath id="fi-card-perimeter">${path(outer)}</clipPath>`,
                heart: {
                    solid: path(outer),
                    outline: path(outer, 'fill="none" stroke="currentColor" stroke-width="4" stroke-linejoin="round" clip-path="url(#fi-card-perimeter)"')
                },
                pivot: [12, 11.25],
                clipSignalToHeart: true,
                signal: signal([
                    [1.8, 12],
                    [9, 12],
                    [11, 15],
                    [13, 9],
                    [15, 12],
                    [22.2, 12]
                ], 12, 2, "butt")
            };
        }
        case "ms-cardiology": {
            const o = contours(out[0]);
            return {
                heart: { outline: path(o[0] + o[1]), solid: path(cardiologyHeart) },
                pivot: [12, 11.3],
                signal: signal([
                    [1, 12],
                    [9, 12],
                    [11, 15],
                    [13, 9],
                    [15, 12],
                    [23, 12]
                ], 12, 2, "butt")
            };
        }
        case "ms-pulse-alert": {
            const o = contours(out[0]), s = contours(fill[0]);
            const mark = path(o[2] + o[3]);
            const definitions = '<mask id="fi-card-alert-reserve" maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24" style="mask-type:luminance"><rect width="24" height="24" fill="white"/><circle cx="18" cy="13" r="6" fill="black"/></mask>';
            return {
                definitions,
                heart: {
                    outline: path(o[0] + o[1]),
                    solid: `<g mask="url(#fi-card-alert-reserve)">${path(cardiologyHeart)}</g>`
                },
                mark: { outline: mark, solid: path(s[2] + s[3]) },
                pivot: [12, 11.25],
                signal: signal([
                    [1, 13],
                    [6, 13],
                    [8, 10],
                    [10, 13],
                    [12.1, 13]
                ], 13, 2, "butt")
            };
        }
        case "bs-heart-pulse":
            return {
                heart: { outline: path(out[0]), solid: path(bootstrapHeart) },
                pivot: [8, 7.6],
                signal: signal([
                    [0.5, 8.5],
                    [4, 8.5],
                    [6, 5.5],
                    [8, 10.5],
                    [10, 3.5],
                    [12, 8.5],
                    [15.5, 8.5]
                ], 8.5, 1, "round", 1.075)
            };
        case "bs-clipboard2-pulse":
            return {
                casing: {
                    outline: path(out[0]) + path(out[1]),
                    solid: path(fill[0]) + path(contours(fill[1])[0])
                },
                signal: signal([
                    [4.5, 10.5],
                    [5, 10.5],
                    [6.5, 7.5],
                    [8, 12.5],
                    [9.5, 5.5],
                    [11, 10.5],
                    [11.5, 10.5]
                ], 10.5, 1)
            };
        case "ip-electrocardiogram":
            return {
                casing: {
                    outline: path(out[0], 'fill="none" stroke="currentColor" stroke-width="4"'),
                    solid: '<circle cx="24" cy="24" r="22"/>'
                },
                signal: signal([
                    [11, 28.132],
                    [16.685, 28.132],
                    [21.223, 13],
                    [24.895, 35],
                    [29.448, 24.618],
                    [32.913, 28.132],
                    [37, 28.132]
                ], 28.132, 4)
            };
        case "tb-device-heart-monitor": {
            const bottom = contours(out[1]).slice(1).join("");
            const s = contours(fill[0]);
            const window = "M5 13H19V6a1 1 0 0 0-1-1H6a1 1 0 0 0-1 1Z";
            return {
                casing: {
                    outline: `<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2">${path(out[0])}${path(bottom)}</g>`,
                    solid: path(s[0] + s[1] + s[2] + window, 'fill-rule="evenodd"')
                },
                inkOnSolid: true,
                signal: signal([
                    [4, 9],
                    [10, 9],
                    [11, 7],
                    [13, 11],
                    [14, 9],
                    [20, 9]
                ], 9, 2)
            };
        }
        case "ph-heartbeat":
            return {
                heart: { outline: path(contours(out[0])[1]), solid: path(phosphorHeart) },
                pivot: [128, 120],
                signal: signal([
                    [32, 136],
                    [72, 136],
                    [88, 112],
                    [120, 160],
                    [136, 136],
                    [160, 136]
                ], 136, 16),
                solidSignal: signal([
                    [8, 136],
                    [72, 136],
                    [88, 112],
                    [120, 160],
                    [136, 136],
                    [160, 136]
                ], 136, 16)
            };
        case "ph-pulse":
            return {
                casing: { outline: "", solid: path(contours(fill[0])[0]) },
                tintWave: true,
                signal: signal([
                    [24, 128],
                    [56, 128],
                    [96, 40],
                    [160, 208],
                    [200, 128],
                    [232, 128]
                ], 128, 16, "round", 1.3),
                solidSignal: signal([
                    [48, 128],
                    [72, 128],
                    [104, 72],
                    [152, 184],
                    [184, 128],
                    [208, 128]
                ], 128, 16, "round", 1.2)
            };
        default:
            return null;
    }
}
var smooth = (value) => {
    const t = Math.max(0, Math.min(1, value));
    return t * t * (3 - 2 * t);
};
function bump(t, start, top, end) {
    if (t <= start || t >= end)
        return 0;
    return t <= top ? smooth((t - start) / (top - start)) : smooth((end - t) / (end - top));
}
function squeezed(at, center, size, strength) {
    const { first, rebound, second, settle } = cardiacCues;
    const contraction = bump(at, 0.075, first, rebound) + 0.64 * bump(at, 0.425, second, settle);
    const recoil = bump(at, first + 0.014, rebound, 0.435) + 0.58 * bump(at, second + 0.02, settle, 0.85);
    const sx = 1 + strength * (-0.117 * contraction + 0.048 * recoil), sy = 1 + strength * (-0.082 * contraction + 0.033 * recoil);
    const y = strength * size * 0.014 * contraction;
    return `translate(${center[0]} ${round2(center[1] + y)}) scale(${round2(sx)} ${round2(sy)}) translate(${-center[0]} ${-center[1]})`;
}
function sampleSignal(trace, at) {
    const { first, second } = cardiacCues;
    const start = trace.points[0][0], span = trace.points.at(-1)[0] - start;
    const active = smooth((at - 0.015) / 0.13) * smooth((0.99 - at) / 0.16);
    const push = (0.48 * at - 0.222) * active;
    return trace.points.map(([x2, y]) => {
        const u = (x2 - start) / span;
        const delay = (u - 0.5) * 0.155;
        const beat = bump(at - delay, first - 0.14, first, first + 0.13);
        const echo = bump(at - delay, second - 0.105, second, second + 0.15);
        const height = Math.min(trace.maxHeight, 1 + active * (0.35 + 0.99 * beat + 0.7 * echo - 1));
        return [
            round2(x2 + span * push * 4 * u * (1 - u)),
            round2(trace.baseline + (y - trace.baseline) * height)
        ];
    });
}
var polyline = (points) => "M" + points.map(([x2, y]) => x2 + " " + y).join("L");
function signalInk(trace, points, color) {
    return path(polyline(points), `fill="none" stroke="${color}" stroke-width="${trace.width}" stroke-linecap="${trace.cap}" stroke-linejoin="round"`);
}
function edgeExposure(content, index) {
    const distance2 = Math.min(index, PREVIEW_FRAME_COUNT - 1 - index);
    if (distance2 > 2)
        return content;
    const weight = distance2 === 1 ? 0.23 : 0.78;
    const id = "fi-card-dissolve-" + index;
    return `<defs><filter id="${id}" x="0" y="0" width="128" height="128" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB"><feImage href="#fi-glyph" xlink:href="#fi-glyph" x="0" y="0" width="128" height="128" result="poster"/><feComposite in="SourceGraphic" in2="poster" operator="arithmetic" k1="0" k2="${weight}" k3="${round2(1 - weight)}" k4="0"/></filter></defs><g filter="url(#${id})">${content}</g>`;
}
function createCardiacScene(icon, style, glyph) {
    if (!hasCardiacTrace(icon.slug))
        return null;
    const rig = nativeRig(icon);
    if (!rig)
        return null;
    const size = icon.width;
    const layers = { casing: rig.casing, heart: rig.heart, mark: rig.mark };
    const named = Object.entries(layers).flatMap(([name, layer]) => !layer ? [] : ["outline", "solid"].map((kind) => `<g id="fi-card-${name}-${kind}">${layer[kind]}</g>`));
    const definitions = `<defs><g id="fi-glyph">${glyph}</g>${rig.definitions ?? ""}${named.join("")}</defs>`;
    const rest = use("fi-glyph");
    const glassSurface = style === "glass" ? glyph.match(/<g mask="url\(#fi-glass-mask\)">[\s\S]*<\/g>$/)?.[0] : void 0;
    const framed = (body) => `<svg x="18" y="18" width="92" height="92" viewBox="0 0 ${size} ${icon.height}" fill="currentColor">${body}</svg>`;
    const frame = (index) => {
        if (index <= 0 || index >= PREVIEW_FRAME_COUNT - 1)
            return rest;
        const at = index / PREVIEW_FRAME_COUNT;
        const isFill = style === "solid" || style === "glass";
        const trace = isFill ? rig.solidSignal ?? rig.signal : rig.signal;
        const points = sampleSignal(trace, at);
        const heart = rig.pivot ? squeezed(at, rig.pivot, size, icon.slug === "ms-ecg" ? 1.35 : 1) : "";
        const id = `fi-card-${index}`;
        const base = (kind) => (rig.casing ? use("fi-card-casing-" + kind) : "") + (rig.heart ? `<g transform="${heart}">${use("fi-card-heart-" + kind)}</g>` : "") + (rig.mark ? use("fi-card-mark-" + kind) : "");
        const white = `<rect x="-2" y="-2" width="${size + 4}" height="${size + 4}" fill="white"/>`;
        const cut = `<mask id="${id}-trace" maskUnits="userSpaceOnUse" x="-2" y="-2" width="${size + 4}" height="${size + 4}" style="mask-type:luminance">${white}${signalInk(trace, points, "black")}</mask>`;
        const positive = signalInk(trace, points, "currentColor");
        const drawn = rig.clipSignalToHeart ? `<defs><mask id="${id}-inside" maskUnits="userSpaceOnUse" x="0" y="0" width="${size}" height="${size}" style="mask-type:alpha"><g transform="${heart}" color="white">${use("fi-card-heart-solid")}</g></mask></defs><g mask="url(#${id}-inside)">${positive}</g>` : positive;
        const solid = rig.inkOnSolid ? base("solid") + positive : `<defs>${cut}</defs><g mask="url(#${id}-trace)">${base("solid")}</g>`;
        let body;
        if (isFill)
            body = solid;
        else {
            let under = "";
            if (style === "duotone") {
                if (rig.tintWave)
                    under = path(polyline(points) + "Z", 'opacity=".2"');
                else {
                    const opacity = icon.family === "Phosphor" ? 0.2 : icon.family === "IconPark" ? 1 / 3 : 0.3;
                    under = `<g opacity="${round2(opacity)}">${solid}</g>`;
                }
            }
            body = under + base("outline") + drawn;
        }
        const image = framed(body);
        if (!glassSurface)
            return edgeExposure(`<g color="${ink}">${image}</g>`, index);
        const face = id + "-face", mask2 = id + "-material";
        return edgeExposure(`<defs><g id="${face}">${image}</g><mask id="${mask2}" maskUnits="userSpaceOnUse" x="0" y="0" width="128" height="128" style="mask-type:alpha"><g color="white">${use(face)}</g></mask></defs><g color="#465258" transform="translate(0 1.35)">${use(face)}</g>${glassSurface.replace("#fi-glass-mask", "#" + mask2)}`, index);
    };
    return { definitions, hasMovingParts: true, frame };
}
// packages/core/src/clock-motion.ts
var clocks2 = {
    "ph-clock": {
        pivot: [128, 128],
        minute: [128, 72],
        hour: [184, 128],
        width: 16,
        radius: 76,
        tint: 0.2
    },
    "ip-time": {
        pivot: [24.008, 24.01],
        minute: [24.008, 12],
        hour: [32.487, 32.49],
        width: 4,
        radius: 16.1,
        tint: 1 / 3
    },
    "tb-clock": {
        pivot: [12, 12],
        minute: [12, 7],
        hour: [15, 15],
        width: 2,
        radius: 7.5,
        tint: 0.3
    },
    "ms-schedule": {
        pivot: [12, 12],
        minute: [12, 7],
        hour: [16, 16],
        width: 2,
        radius: 7.6,
        tint: 0.3,
        butt: true
    },
    "bs-clock": {
        pivot: [7.5, 9],
        minute: [7.5, 3.5],
        hour: [11, 11],
        width: 1,
        radius: 5.95,
        tint: 0.3
    }
};
var use2 = (id) => '<use href="#' + id + '" xlink:href="#' + id + '"/>';
var ink2 = "#393d40";
var rounded = (n) => Number(n.toFixed(4));
function pulse(at, start, peak, end) {
    if (at <= start || at >= end)
        return 0;
    const u = at < peak ? (at - start) / (peak - start) : (end - at) / (end - peak);
    return u * u * (3 - 2 * u);
}
function createClockScene(icon, style, glyph) {
    const clock = clocks2[icon.slug];
    const contacts2 = clockContacts(icon.slug);
    if (!clock || !contacts2)
        return null;
    const factor = 92 / icon.width;
    const pos = (n) => rounded(18 + n * factor);
    const [px, py] = clock.pivot.map(pos);
    const disc = '<circle cx="64" cy="64" r="' + rounded(clock.radius * factor) + '"/>';
    const staticGlyph = use2("fi-glyph");
    const prefix = "fi-clock-";
    const mask2 = (id, body) => '<mask id="' + id + '" maskUnits="userSpaceOnUse" x="0" y="0" width="128" height="128" style="mask-type:luminance"><rect width="128" height="128" fill="white"/>' + body + "</mask>";
    const hardware = '<g mask="url(#fi-clock-rim)">' + staticGlyph + "</g>";
    const segment = (id, end) => '<path id="' + id + '" d="M' + px + " " + py + "L" + pos(end[0]) + " " + pos(end[1]) + '" stroke-width="' + rounded(clock.width * factor) + '" stroke-linecap="' + (clock.butt ? "butt" : "round") + '" fill="none"/>';
    const definitions = '<defs><g id="fi-glyph">' + glyph + "</g>" + mask2(prefix + "rim", '<g fill="black">' + disc + "</g>") + segment(prefix + "minute", clock.minute) + segment(prefix + "hour", clock.hour) + "</defs>";
    const glassTexture = style === "glass" ? glyph.match(/<g mask="url\(#fi-glass-mask\)">[\s\S]*<\/g>$/)?.[0] : void 0;
    return {
        definitions,
        hasMovingParts: true,
        frame(index) {
            const t = index / PREVIEW_FRAME_COUNT;
            if (index <= 0 || index >= PREVIEW_FRAME_COUNT - 1)
                return staticGlyph;
            const fast = (24 + contacts2.firstPan * 32) * pulse(t, 0.04, contacts2.first, 0.71) - 4 * pulse(t, 0.62, 0.77, 0.93);
            const slow = (7 + contacts2.secondPan * 8) * pulse(t, 0.16, contacts2.second, 0.9);
            if (!fast && !slow)
                return staticGlyph;
            const rotate = (id, angle) => '<g transform="rotate(' + rounded(angle) + " " + px + " " + py + ')">' + use2(prefix + id) + "</g>";
            const hands = rotate("minute", fast) + rotate("hour", slow) + (clock.butt ? '<circle cx="' + px + '" cy="' + py + '" r="' + rounded(clock.width * factor * 0.47) + '" fill="currentColor"/>' : "");
            if (style === "outline" || style === "duotone") {
                const fill = style === "duotone" ? '<g fill="' + ink2 + '" opacity="' + clock.tint + '">' + disc + "</g>" : "";
                return hardware + fill + '<g color="' + ink2 + '" stroke="' + ink2 + '">' + hands + "</g>";
            }
            const cut = prefix + "cut-" + index;
            const stencil2 = mask2(cut, '<g color="black" stroke="black">' + hands + "</g>");
            if (style === "solid")
                return "<defs>" + stencil2 + '</defs><g mask="url(#' + cut + ')">' + staticGlyph + '<g fill="' + ink2 + '">' + disc + "</g></g>";
            const face = prefix + "face-" + index, mat = prefix + "material-" + index;
            return "<defs>" + stencil2 + '<g id="' + face + '" mask="url(#' + cut + ')">' + use2("fi-glass-shape") + disc + '</g><mask id="' + mat + '" maskUnits="userSpaceOnUse" x="0" y="0" width="128" height="128" style="mask-type:alpha">' + use2(face) + '</mask></defs><g color="#465258" fill="currentColor" transform="translate(0 1.35)">' + use2(face) + "</g>" + (glassTexture ?? "").replace("#fi-glass-mask", "#" + mat);
        }
    };
}
// packages/core/src/hinge-motion.ts
var glyphRef = '<use href="#fi-glyph" xlink:href="#fi-glyph"/>';
var round3 = (n) => Number(n.toFixed(4));
function flex(t, start, peak, end) {
    if (t <= start || t >= end)
        return 0;
    const u = t < peak ? (t - start) / (peak - start) : (end - t) / (end - peak);
    return u * u * (3 - 2 * u);
}
var hinges2 = {
    "ph-book-open": {
        x: 64,
        y: 64,
        angle: 90,
        leftFold: 0.42,
        rightFold: 0.22,
        leftLean: 0.18,
        rightLean: -0.13
    },
    "ph-paper-plane-tilt": {
        x: 64,
        y: 64,
        angle: -45,
        leftFold: 0.27,
        rightFold: 0.17,
        leftLean: -0.12,
        rightLean: 0.09
    },
    "ph-headphones": {
        x: 64,
        y: 61.125,
        angle: 0,
        splitPads: true,
        leftFold: 0.14,
        rightFold: 0.12,
        leftLean: 0.18,
        rightLean: -0.16
    },
    "ph-music-notes": {
        x: 64,
        y: 59.7,
        angle: 0,
        splitPads: true,
        leftFold: 0.2,
        rightFold: 0.25,
        leftLean: -0.1,
        rightLean: 0.12
    }
};
function createHingeScene(icon, glyph) {
    const h = hinges2[icon.slug];
    const contacts2 = hingeContacts(icon.slug);
    if (!h || !contacts2)
        return null;
    const origin = "translate(" + h.x + " " + h.y + ") rotate(" + h.angle + ")";
    const inverse = "rotate(" + -h.angle + ") translate(" + -h.x + " " + -h.y + ")";
    const clip = (name, x2, y, width, height) => '<clipPath id="fi-hinge-' + name + '"><rect x="' + x2 + '" y="' + y + '" width="' + width + '" height="' + height + '" transform="' + origin + '"/></clipPath>';
    const rects = h.splitPads ? clip("band", -192, -192, 384, 192.08) + clip("left", -192, 0, 192.04, 192) + clip("right", 0, 0, 192, 192) : clip("left", -192, -192, 384, 192.06) + clip("right", -192, 0, 384, 192);
    const piece = (name, lean, scale) => '<g transform="' + origin + " matrix(1 0 " + round3(lean) + " " + round3(scale) + " 0 0) " + inverse + '"><g clip-path="url(#fi-hinge-' + name + ')">' + glyphRef + "</g></g>";
    return {
        definitions: '<defs><g id="fi-glyph">' + glyph + "</g>" + rects + "</defs>",
        hasMovingParts: true,
        frame(index) {
            const t = index / PREVIEW_FRAME_COUNT;
            if (index <= 0 || index >= PREVIEW_FRAME_COUNT - 1)
                return glyphRef;
            const left = flex(t, 0.04, contacts2.first, 0.72) - 0.16 * flex(t, 0.7, 0.8, 0.94);
            const right = flex(t, 0.19, contacts2.second, 0.9) - 0.11 * flex(t, 0.04, 0.17, 0.3);
            if (!left && !right)
                return glyphRef;
            return (h.splitPads ? '<g clip-path="url(#fi-hinge-band)">' + glyphRef + "</g>" : "") + piece("left", h.leftLean * left, 1 - h.leftFold * left) + piece("right", h.rightLean * right, 1 - h.rightFold * right);
        }
    };
}
// packages/core/src/structural-geometry.ts
function structuralFingerprint(icon) {
    let hash = 2166136261;
    for (const source of [
        String(icon.width),
        String(icon.height),
        icon.outline,
        icon.solid,
        icon.duotone
    ]) {
        for (let i2 = 0; i2 < source.length; i2++)
            hash = Math.imul(hash ^ source.charCodeAt(i2), 16777619);
        hash = Math.imul(hash ^ 255, 16777619);
    }
    return hash >>> 0;
}
var structuralGrid = 160;
// packages/core/src/glyph-paint.ts
var graphite = "#393d40";
function artwork(icon, style) {
    const frame = (fragment) => `<svg x="18" y="18" width="92" height="92" viewBox="0 0 ${icon.width} ${icon.height}" fill="currentColor">${fragment}</svg>`;
    if (style !== "glass")
        return `<g color="${graphite}">${frame(icon[style])}</g>`;
    return `<defs>
  <g id="fi-glass-shape">${frame(icon.solid)}</g>
  <mask id="fi-glass-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="128" height="128" style="mask-type:alpha">
    <use href="#fi-glass-shape" xlink:href="#fi-glass-shape" color="white"/>
  </mask>
  <linearGradient id="fi-glass-material" x1="20" y1="18" x2="103" y2="114" gradientUnits="userSpaceOnUse">
    <stop stop-color="#68757b"/><stop offset=".22" stop-color="#b5c1c5"/><stop offset=".40" stop-color="#eff3f3"/>
    <stop offset=".49" stop-color="#bac5c8"/><stop offset=".52" stop-color="#839095"/>
    <stop offset=".78" stop-color="#68757b"/><stop offset="1" stop-color="#354148"/>
  </linearGradient>
  <linearGradient id="fi-glass-glint" x1="29" y1="18" x2="99" y2="67" gradientUnits="userSpaceOnUse">
    <stop stop-color="white" stop-opacity=".83"/><stop offset="1" stop-color="white" stop-opacity=".04"/>
  </linearGradient>
</defs>
<use href="#fi-glass-shape" xlink:href="#fi-glass-shape" transform="translate(0 1.35)" color="#465258"/>
<g mask="url(#fi-glass-mask)">
  <rect width="128" height="128" fill="url(#fi-glass-material)"/>
  <path d="M0 12 Q54 38 128 8 V30 Q51 65 0 37Z" fill="url(#fi-glass-glint)"/>
  <path d="M0 37 Q52 65 128 30" stroke="white" stroke-opacity=".52" stroke-width="1" fill="none"/>
</g>`;
}
function svgRoot(body) {
    return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 128 128" width="128" height="128" role="img">
${body}
</svg>`;
}
// packages/core/src/structural-transfer.ts
function transferGlyphs(icon, style) {
    if (icon.slug !== "ph-download" && icon.slug !== "ph-upload")
        return null;
    const line = icon.outline.match(/\bd="([^"]+)"/)?.[1];
    const fill = icon.solid.match(/\bd="([^"]+)"/)?.[1];
    if (!line || !fill || !icon.duotone.includes(line))
        return null;
    const down = icon.slug === "ph-download";
    const marker = down ? "m-117.66-2.34" : "M85.66 77.66";
    const start = line.indexOf(marker), indicator = line.indexOf("M200 168", start);
    const solidTray = fill.indexOf("M240 136", 1);
    if (start <= 0 || indicator <= start || solidTray <= 0 || !line.startsWith("M240 136"))
        return null;
    const lineTray = line.slice(0, start) + line.slice(indicator);
    const fillTray = fill.slice(solidTray);
    const lineArrow = (down ? "M122.34 133.66" : marker) + line.slice(start + marker.length, indicator);
    const fillArrow = fill.slice(0, solidTray);
    const fragment = (d) => '<path fill="currentColor" d="' + d + '"/>';
    const tray = artwork({
        ...icon,
        outline: icon.outline.replace(line, lineTray),
        solid: icon.solid.replace(fill, fillTray),
        duotone: icon.duotone.replace(line, lineTray)
    }, style);
    const arrow = artwork({
        ...icon,
        outline: fragment(lineArrow),
        solid: fragment(fillArrow),
        duotone: fragment(lineArrow)
    }, style);
    return { tray, arrow, down };
}
function scopedTransferLayer(markup, prefix) {
    return markup.replace(/\bid="([^"]+)"/g, (_, id) => 'id="' + prefix + id + '"').replace(/\b(href|xlink:href)="#([^"]+)"/g, (_, attr, id) => attr + '="#' + prefix + id + '"').replace(/url\(#([^)]+)\)/g, (_, id) => "url(#" + prefix + id + ")");
}
// packages/core/src/structural-layouts.generated.json
var structural_layouts_generated_default = {
    "bs-0-circle": [[634315806], [21, 21, 139, 139, 80, 80, 100], [57, 49, 103, 111, 80, 80, 33, 0, 511, 76, 8]],
    "bs-0-square": [[1777140944], [21, 21, 139, 139, 80, 80, 100], [57, 49, 103, 111, 80, 80, 29, 0, 511, 76, 9]],
    "bs-1-circle": [[1073507872], [21, 21, 139, 139, 81, 79, 100], [65, 50, 91, 110, 82, 77, 22, 0, 511, 76, 9]],
    "bs-1-square": [[2499017810], [21, 21, 139, 139, 80, 79, 100], [65, 50, 91, 110, 82, 77, 19, 0, 511, 76, 9]],
    "bs-2-circle": [[2161148746], [21, 21, 139, 139, 80, 80, 100], [60, 49, 101, 110, 81, 81, 29, 0, 511, 76, 9]],
    "bs-2-square": [[2477176974], [21, 21, 139, 139, 80, 80, 100], [60, 49, 101, 110, 81, 81, 26, 0, 511, 76, 9]],
    "bs-3-circle": [[3898650090], [21, 21, 139, 139, 81, 80, 100], [58, 49, 102, 111, 82, 80, 30, 0, 511, 76, 8]],
    "bs-3-square": [[3457748362], [21, 21, 139, 139, 81, 80, 100], [58, 49, 102, 111, 82, 80, 27, 0, 511, 76, 9]],
    "bs-4-circle": [[4014881426], [21, 21, 139, 139, 81, 80, 100], [57, 50, 104, 110, 83, 81, 31, 0, 511, 76, 8]],
    "bs-4-square": [[746390952], [21, 21, 139, 139, 81, 80, 100], [57, 50, 104, 110, 83, 81, 28, 0, 511, 76, 9]],
    "bs-5-circle": [[2563757882], [21, 21, 139, 139, 80, 80, 100], [59, 50, 102, 111, 80, 80, 32, 0, 511, 76, 8]],
    "bs-5-square": [[663093962], [21, 21, 139, 139, 80, 80, 100], [59, 50, 102, 111, 80, 80, 28, 0, 511, 76, 9]],
    "bs-6-circle": [[2157035340], [21, 21, 139, 139, 80, 80, 100], [58, 49, 103, 111, 79, 81, 34, 0, 511, 76, 8]],
    "bs-6-square": [[1943214860], [21, 21, 139, 139, 80, 80, 100], [58, 49, 103, 111, 79, 81, 30, 0, 511, 76, 9]],
    "bs-7-circle": [[751439458], [21, 21, 139, 139, 80, 78, 100], [60, 50, 101, 110, 82, 73, 24, 0, 511, 76, 9]],
    "bs-7-square": [[2512212126], [21, 21, 139, 139, 80, 79, 100], [60, 50, 101, 110, 82, 73, 21, 0, 511, 76, 9]],
    "bs-8-circle": [[2629730254], [21, 21, 139, 139, 80, 80, 100], [57, 49, 103, 111, 80, 80, 35, 0, 511, 76, 8]],
    "bs-8-square": [[2816756422], [21, 21, 139, 139, 80, 80, 100], [57, 49, 103, 111, 80, 80, 31, 0, 511, 76, 9]],
    "bs-9-circle": [[426441810], [21, 21, 139, 139, 80, 80, 100], [57, 49, 102, 111, 81, 80, 34, 0, 511, 76, 8]],
    "bs-alarm": [[3248743398], [21, 21, 139, 139, 80, 73, 100], [64, 57, 85, 110, 77, 85, 10, 0, 511, 76, 6]],
    "bs-archive": [[3509591134], [21, 28, 139, 132, 80, 73, 100], [57, 71, 103, 81, 80, 76, 8, 0, 511, 76, 9]],
    "bs-arrow-down-circle": [[683289554], [21, 21, 139, 139, 80, 82, 100], [53, 50, 107, 110, 80, 86, 25, 0, 511, 76, 7]],
    "bs-arrow-down-left-circle": [[2347945142], [21, 21, 139, 139, 79, 81, 100], [57, 57, 103, 103, 76, 84, 24, 0, 511, 76, 9]],
    "bs-arrow-down-left-square": [[2933161226], [21, 21, 139, 139, 79, 81, 100], [57, 57, 103, 103, 76, 84, 21, 0, 511, 76, 9]],
    "bs-arrow-down-right-circle": [[3060332556], [21, 21, 139, 139, 81, 81, 100], [57, 57, 103, 103, 84, 84, 24, 0, 511, 76, 9]],
    "bs-arrow-down-right-square": [[1012249540], [21, 21, 139, 139, 81, 81, 100], [57, 57, 103, 103, 84, 84, 21, 0, 511, 76, 9]],
    "bs-arrow-down-square": [[25331330], [21, 21, 139, 139, 80, 81, 100], [53, 50, 107, 110, 80, 86, 22, 0, 511, 76, 9]],
    "bs-arrow-left-circle": [[1076886164], [21, 21, 139, 139, 78, 80, 100], [50, 53, 110, 107, 74, 80, 25, 0, 511, 76, 7]],
    "bs-arrow-left-square": [[4108339506], [21, 21, 139, 139, 79, 80, 100], [50, 53, 110, 107, 74, 80, 22, 0, 511, 76, 9]],
    "bs-arrow-right-circle": [[1281615394], [21, 21, 139, 139, 82, 80, 100], [50, 53, 110, 107, 86, 80, 25, 0, 511, 76, 7]],
    "bs-arrow-right-square": [[1197429810], [21, 21, 139, 139, 81, 80, 100], [50, 53, 110, 107, 86, 80, 22, 0, 511, 76, 9]],
    "bs-arrow-up-circle": [[1172256650], [21, 21, 139, 139, 80, 78, 100], [53, 50, 107, 110, 80, 74, 25, 0, 511, 76, 7]],
    "bs-arrow-up-left-circle": [[1406829624], [21, 21, 139, 139, 79, 79, 100], [57, 57, 103, 103, 76, 76, 24, 0, 511, 76, 9]],
    "bs-arrow-up-left-square": [[196564998], [21, 21, 139, 139, 79, 79, 100], [57, 57, 103, 103, 76, 76, 21, 0, 511, 76, 9]],
    "bs-arrow-up-right-circle": [[3766686306], [21, 21, 139, 139, 81, 79, 100], [57, 57, 103, 103, 84, 76, 24, 0, 511, 76, 9]],
    "bs-arrow-up-right-square": [[2695883764], [21, 21, 139, 139, 81, 79, 100], [57, 57, 103, 103, 84, 76, 21, 0, 511, 76, 9]],
    "bs-arrow-up-square": [[2383652812], [21, 21, 139, 139, 80, 79, 100], [53, 50, 107, 110, 80, 74, 22, 0, 511, 76, 9]],
    "bs-aspect-ratio": [[1309498834], [21, 35, 139, 125, 80, 80, 100], [35, 50, 67, 81, 46, 61, 10, 0, 511, 76, 4], [93, 79, 125, 110, 114, 99, 10, 0, 511, 76, 4]],
    "bs-backspace": [[2837900898], [21, 28, 137, 132, 86, 80, 100], [62, 57, 108, 103, 85, 80, 24, 0, 511, 76, 6]],
    "bs-backspace-reverse": [[1674039460], [21, 28, 137, 132, 71, 80, 100], [50, 57, 96, 103, 73, 80, 24, 0, 511, 76, 6]],
    "bs-badge-3d": [[1021522774], [21, 35, 139, 125, 81, 80, 100], [79, 57, 117, 103, 96, 80, 21, 0, 511, 76, 3], [43, 56, 77, 104, 62, 80, 16, 0, 511, 76, 3]],
    "bs-badge-4k": [[1984875422], [21, 35, 139, 125, 80, 80, 100], [83, 57, 121, 103, 98, 80, 19, 0, 511, 76, 8], [39, 57, 76, 103, 59, 80, 18, 0, 511, 76, 8]],
    "bs-badge-8k": [[2561034188], [21, 35, 139, 125, 79, 80, 100], [39, 56, 76, 104, 57, 80, 20, 0, 511, 76, 8], [83, 57, 121, 103, 98, 80, 19, 0, 511, 76, 8]],
    "bs-badge-cc": [[2325586026], [21, 35, 139, 125, 79, 80, 100], [39, 57, 77, 105, 56, 81, 18, 0, 511, 76, 7], [83, 57, 121, 105, 100, 81, 18, 0, 511, 76, 7]],
    "bs-badge-hd": [[2785079964], [21, 35, 139, 125, 80, 80, 100], [82, 57, 120, 103, 99, 80, 21, 0, 511, 76, 6], [39, 57, 77, 103, 58, 80, 19, 0, 511, 76, 6]],
    "bs-badge-sd": [[4197608554], [21, 35, 139, 125, 80, 80, 100], [81, 57, 119, 103, 98, 80, 20, 0, 511, 76, 4], [41, 56, 78, 104, 59, 80, 19, 0, 511, 76, 4]],
    "bs-badge-tm": [[2002166546], [21, 35, 139, 125, 82, 79, 100], [76, 57, 121, 103, 99, 80, 25, 0, 511, 76, 3], [38, 57, 74, 103, 56, 74, 12, 0, 511, 76, 3]],
    "bs-bag-check": [[267664202], [28, 21, 132, 139, 80, 84, 100], [61, 79, 103, 110, 82, 95, 12, 0, 511, 76, 9]],
    "bs-bag-dash": [[4092429946], [28, 21, 132, 139, 80, 83, 100], [61, 89, 99, 99, 80, 94, 8, 0, 511, 76, 9]],
    "bs-bag-heart": [[2987124802], [28, 21, 132, 139, 80, 86, 100], [57, 75, 103, 118, 80, 94, 29, 0, 511, 76, 9]],
    "bs-bag-plus": [[3722323988], [28, 21, 132, 139, 80, 84, 100], [61, 75, 99, 114, 80, 94, 13, 0, 511, 76, 9]],
    "bs-bag-x": [[3609350258], [28, 21, 132, 139, 80, 84, 100], [64, 79, 96, 110, 80, 94, 14, 0, 511, 76, 9]],
    "bs-bar-chart": [[1889409352], [100, 28, 132, 133, 116, 81, 50], [64, 64, 96, 133, 80, 99, 32], [28, 93, 60, 133, 44, 113, 18]],
    "bs-basket": [[2062824820], [21, 28, 139, 139, 80, 92, 100], [75, 93, 85, 125, 80, 109, 4, 0, 511, 76, 5]],
    "bs-basket2": [[1066070018], [21, 28, 139, 132, 80, 87, 100], [71, 86, 89, 117, 80, 102, 8, 0, 511, 76, 5]],
    "bs-basket3": [[1248406412], [28, 86, 132, 141, 80, 112, 64], [21, 28, 139, 83, 80, 67, 36]],
    "bs-beaker": [[1136147130], [21, 21, 139, 139, 86, 78, 100], [86, 43, 117, 53, 102, 48, 5, 0, 511, 76, 5], [86, 100, 117, 110, 102, 105, 5, 0, 511, 76, 5], [86, 71, 117, 81, 102, 76, 5, 0, 511, 76, 5], [100, 114, 117, 125, 109, 120, 3, 0, 511, 76, 3], [100, 57, 117, 67, 109, 62, 3, 0, 511, 76, 5], [100, 86, 117, 96, 109, 91, 3, 0, 511, 76, 5]],
    "bs-bell": [[356845132], [28, 21, 132, 119, 80, 78, 94], [64, 122, 96, 141, 80, 130, 6]],
    "bs-bell-slash": [[2691965872], [24, 26, 139, 141, 82, 84, 96], [64, 129, 96, 141, 80, 135, 4]],
    "bs-bookmark-check": [[1560149776], [35, 21, 125, 139, 80, 80, 100], [61, 57, 103, 89, 82, 74, 11, 0, 511, 76, 9]],
    "bs-bookmark-dash": [[368300716], [35, 21, 125, 139, 80, 80, 100], [61, 64, 99, 74, 80, 69, 8, 0, 511, 76, 9]],
    "bs-bookmark-heart": [[337907320], [35, 21, 125, 139, 80, 77, 100], [61, 50, 99, 86, 80, 66, 22, 0, 511, 76, 9]],
    "bs-bookmark-plus": [[720304326], [35, 21, 125, 139, 80, 79, 100], [61, 50, 99, 89, 80, 69, 13, 0, 511, 76, 9]],
    "bs-bookmark-star": [[3075798102], [35, 21, 125, 139, 80, 79, 100], [61, 50, 99, 87, 80, 70, 17, 0, 511, 76, 9]],
    "bs-bookmark-x": [[2394028602], [35, 21, 125, 139, 80, 80, 100], [64, 57, 96, 89, 80, 73, 15, 0, 511, 76, 9]],
    "bs-bootstrap": [[4092243740], [21, 21, 139, 139, 80, 80, 100], [57, 47, 106, 110, 79, 79, 37, 0, 511, 76, 9]],
    "bs-box2-heart": [[3047411020], [21, 21, 139, 139, 80, 81, 100], [56, 74, 104, 118, 80, 93, 24, 0, 511, 76, 9]],
    "bs-brightness-alt-high": [[2086645726], [50, 71, 110, 108, 80, 92, 63], [37, 58, 57, 80, 47, 69, 8], [103, 58, 123, 80, 113, 69, 8], [114, 97, 139, 108, 127, 102, 7], [21, 97, 46, 108, 33, 102, 7], [75, 43, 85, 69, 80, 56, 7]],
    "bs-brightness-alt-low": [[3115059514], [50, 71, 110, 108, 80, 92, 83], [75, 57, 85, 69, 80, 63, 3], [47, 69, 57, 80, 52, 75, 3], [103, 69, 113, 80, 108, 75, 3], [35, 97, 46, 108, 40, 103, 3], [114, 97, 125, 108, 120, 103, 3]],
    "bs-brightness-high": [[2634592348], [50, 50, 110, 112, 80, 81, 64], [21, 75, 46, 87, 33, 81, 5], [114, 75, 139, 87, 127, 81, 5], [37, 37, 57, 59, 47, 48, 5], [103, 37, 123, 59, 113, 48, 5], [37, 103, 57, 125, 47, 114, 5], [103, 103, 123, 125, 113, 114, 5], [75, 114, 85, 141, 80, 128, 4], [75, 21, 85, 47, 80, 34, 4]],
    "bs-brightness-low": [[2247574426], [50, 50, 110, 112, 80, 81, 84], [35, 75, 46, 87, 41, 81, 2], [114, 75, 125, 87, 120, 81, 2], [47, 47, 57, 59, 52, 53, 2], [103, 47, 113, 59, 108, 53, 2], [47, 103, 57, 115, 52, 109, 2], [103, 103, 113, 115, 108, 109, 2], [75, 114, 85, 126, 80, 120, 2], [75, 35, 85, 47, 80, 41, 2]],
    "bs-building": [[2448721290], [35, 21, 125, 139, 80, 79, 100], [71, 35, 89, 53, 80, 44, 4, 0, 511, 76, 5], [50, 35, 67, 53, 58, 44, 4, 0, 511, 76, 5], [93, 35, 110, 53, 102, 44, 4, 0, 511, 76, 5], [71, 57, 89, 74, 80, 66, 4, 0, 511, 76, 5], [71, 79, 89, 96, 80, 87, 4, 0, 511, 76, 5], [50, 79, 67, 96, 59, 87, 4, 0, 511, 76, 5], [93, 79, 110, 96, 102, 87, 4, 0, 511, 76, 5], [50, 57, 67, 74, 58, 66, 4, 0, 511, 76, 5], [93, 57, 110, 74, 102, 66, 4, 0, 511, 76, 5]],
    "bs-buildings": [[807110382], [21, 21, 132, 139, 85, 93, 100], [35, 114, 46, 125, 40, 120, 2, 0, 511, 76, 5], [35, 100, 46, 110, 41, 105, 2, 0, 511, 76, 3], [50, 114, 60, 125, 55, 120, 2, 0, 511, 76, 5], [93, 57, 103, 67, 98, 62, 1, 0, 511, 76, 5], [107, 57, 117, 67, 112, 62, 1, 0, 511, 76, 5], [79, 71, 89, 81, 84, 76, 1, 0, 511, 76, 5], [93, 71, 103, 81, 98, 76, 1, 0, 511, 76, 5], [107, 71, 117, 81, 112, 76, 1, 0, 511, 76, 5], [79, 86, 89, 96, 84, 91, 1, 0, 511, 76, 5], [93, 86, 103, 96, 98, 91, 1, 0, 511, 76, 5], [107, 86, 117, 96, 112, 91, 1, 0, 511, 76, 5], [50, 100, 60, 110, 55, 105, 1, 0, 511, 76, 5], [79, 100, 89, 110, 84, 105, 1, 0, 511, 76, 5], [93, 100, 103, 110, 98, 105, 1, 0, 511, 76, 5], [107, 100, 117, 110, 112, 105, 1, 0, 511, 76, 5]],
    "bs-bus-front": [[1906237926], [21, 21, 139, 139, 80, 77, 100], [43, 50, 117, 89, 80, 69, 33, 0, 511, 76, 4], [64, 93, 96, 110, 80, 102, 5, 0, 511, 76, 5]],
    "bs-c-circle": [[3155097818], [21, 21, 139, 139, 79, 80, 100], [56, 49, 104, 111, 77, 80, 31, 0, 511, 76, 7]],
    "bs-c-square": [[3670096070], [21, 21, 139, 139, 79, 80, 100], [56, 49, 104, 111, 77, 80, 27, 0, 511, 76, 9]],
    "bs-calculator": [[3488364244], [35, 21, 125, 139, 80, 78, 100], [50, 35, 110, 60, 80, 48, 20, 0, 511, 76, 3], [93, 86, 110, 125, 102, 105, 8, 0, 511, 76, 3], [71, 107, 89, 125, 80, 116, 4, 0, 511, 76, 5], [50, 107, 67, 125, 58, 116, 3, 0, 511, 76, 3], [71, 64, 89, 81, 80, 73, 3, 0, 511, 76, 5], [71, 86, 89, 103, 80, 95, 3, 0, 511, 76, 5], [50, 64, 67, 81, 59, 73, 3, 0, 511, 76, 5], [93, 64, 110, 81, 102, 73, 3, 0, 511, 76, 5], [50, 86, 67, 103, 58, 94, 3, 0, 511, 76, 5]],
    "bs-calendar2-check": [[3026172258], [21, 21, 139, 139, 80, 76, 100], [61, 79, 103, 110, 82, 95, 9, 0, 511, 76, 9]],
    "bs-calendar2-date": [[2933333662], [21, 21, 139, 139, 80, 78, 100], [76, 73, 105, 116, 91, 95, 11, 0, 511, 76, 7], [53, 74, 70, 115, 65, 92, 5, 0, 511, 76, 7]],
    "bs-calendar2-day": [[115476900], [21, 21, 139, 139, 80, 77, 100], [50, 73, 75, 114, 59, 90, 7, 0, 511, 76, 4], [78, 81, 95, 114, 84, 95, 4, 0, 511, 76, 4], [99, 82, 107, 114, 103, 98, 3, 0, 511, 76, 3], [99, 71, 108, 80, 103, 76, 1, 0, 511, 76, 3]],
    "bs-calendar2-event": [[1188967034], [21, 21, 139, 139, 81, 75, 100], [100, 71, 117, 89, 109, 80, 5, 0, 511, 76, 9]],
    "bs-calendar2-heart": [[307488436], [21, 21, 139, 139, 80, 79, 100], [57, 75, 103, 118, 80, 94, 23, 0, 511, 76, 9]],
    "bs-calendar2-minus": [[1581078332], [21, 21, 139, 139, 80, 76, 100], [61, 93, 99, 103, 80, 98, 6, 0, 511, 76, 9]],
    "bs-calendar2-plus": [[1922771084], [21, 21, 139, 139, 80, 77, 100], [61, 79, 99, 117, 80, 98, 10, 0, 511, 76, 9]],
    "bs-calendar2-week": [[3361968056], [21, 21, 139, 139, 80, 77, 100], [79, 71, 96, 89, 87, 80, 4, 0, 511, 76, 5], [100, 71, 117, 89, 109, 80, 4, 0, 511, 76, 5], [43, 93, 60, 110, 51, 102, 4, 0, 511, 76, 5], [64, 93, 81, 110, 73, 102, 4, 0, 511, 76, 5]],
    "bs-calendar2-x": [[2544653354], [21, 21, 139, 139, 80, 77, 100], [64, 79, 96, 110, 80, 94, 11, 0, 511, 76, 9]],
    "bs-capslock": [[646939534], [26, 26, 134, 108, 80, 73, 81], [53, 111, 107, 137, 80, 124, 19]],
    "bs-car-front": [[4123549006], [21, 35, 139, 125, 80, 80, 100], [57, 79, 103, 96, 80, 87, 12, 0, 511, 76, 5]],
    "bs-caret-down-square": [[522730334], [21, 21, 139, 139, 80, 80, 100], [46, 64, 114, 107, 80, 79, 32, 0, 511, 76, 9]],
    "bs-caret-left-square": [[1380647862], [21, 21, 139, 139, 81, 80, 100], [57, 46, 99, 114, 84, 80, 32, 0, 511, 76, 9]],
    "bs-caret-right-square": [[471102294], [21, 21, 139, 139, 79, 80, 100], [61, 46, 103, 114, 76, 80, 32, 0, 511, 76, 9]],
    "bs-caret-up-square": [[3594776210], [21, 21, 139, 139, 80, 82, 100], [46, 61, 114, 103, 80, 88, 32, 0, 511, 76, 9]],
    "bs-cart-check": [[2205943250], [21, 28, 132, 139, 81, 86, 100], [64, 61, 107, 92, 85, 77, 11, 0, 511, 76, 6]],
    "bs-cart-dash": [[681682666], [21, 28, 132, 139, 81, 87, 100], [64, 71, 103, 81, 84, 76, 8, 0, 511, 76, 9]],
    "bs-cart-plus": [[176060092], [21, 28, 132, 139, 81, 86, 100], [64, 57, 103, 96, 84, 76, 13, 0, 511, 76, 5]],
    "bs-cart-x": [[161547590], [21, 28, 132, 139, 81, 86, 100], [68, 61, 99, 92, 84, 76, 13, 0, 511, 76, 9]],
    "bs-chat-dots": [[1774796210], [21, 28, 139, 138, 78, 83, 100], [71, 71, 89, 89, 80, 80, 6, 0, 511, 76, 9], [43, 71, 60, 89, 51, 80, 6, 0, 511, 76, 8], [100, 71, 117, 89, 109, 80, 6, 0, 511, 76, 8]],
    "bs-chat-heart": [[2864477426], [21, 28, 139, 138, 78, 82, 100], [57, 61, 103, 104, 80, 79, 32, 0, 511, 76, 9]],
    "bs-chat-left-dots": [[1791102540], [21, 21, 139, 134, 76, 70, 100], [71, 57, 89, 74, 80, 66, 5, 0, 511, 76, 9], [43, 57, 60, 74, 51, 66, 5, 0, 511, 76, 9], [100, 57, 117, 74, 109, 66, 5, 0, 511, 76, 9]],
    "bs-chat-left-heart": [[1088204014], [21, 21, 139, 134, 77, 69, 100], [57, 46, 103, 89, 80, 65, 30, 0, 511, 76, 9]],
    "bs-chat-left-text": [[2630413338], [21, 21, 139, 134, 76, 68, 100], [43, 43, 117, 53, 80, 48, 12, 0, 511, 76, 9], [43, 61, 117, 71, 80, 66, 12, 0, 511, 76, 9], [43, 79, 89, 89, 66, 84, 7, 0, 511, 76, 9]],
    "bs-chat-right-dots": [[631142220], [21, 21, 139, 134, 84, 70, 100], [71, 57, 89, 74, 80, 66, 5, 0, 511, 76, 9], [43, 57, 60, 74, 51, 66, 5, 0, 511, 76, 9], [100, 57, 117, 74, 109, 66, 5, 0, 511, 76, 9]],
    "bs-chat-right-heart": [[241268592], [21, 21, 139, 134, 83, 69, 100], [57, 46, 103, 89, 80, 65, 30, 0, 511, 76, 9]],
    "bs-chat-right-text": [[1778841556], [21, 21, 139, 134, 82, 68, 100], [43, 43, 117, 53, 80, 48, 12, 0, 511, 76, 9], [43, 61, 117, 71, 80, 66, 12, 0, 511, 76, 9], [43, 79, 89, 89, 66, 84, 7, 0, 511, 76, 9]],
    "bs-chat-square-dots": [[2101533480], [21, 21, 139, 134, 80, 70, 100], [71, 57, 89, 74, 80, 66, 5, 0, 511, 76, 9], [43, 57, 60, 74, 51, 66, 5, 0, 511, 76, 9], [100, 57, 117, 74, 109, 66, 5, 0, 511, 76, 9]],
    "bs-chat-square-heart": [[173202654], [21, 21, 139, 134, 80, 69, 100], [57, 46, 103, 89, 80, 65, 30, 0, 511, 76, 9]],
    "bs-chat-square-text": [[612678912], [21, 21, 139, 134, 79, 68, 100], [43, 43, 117, 53, 80, 48, 13, 0, 511, 76, 9], [43, 61, 117, 71, 80, 66, 13, 0, 511, 76, 9], [43, 79, 89, 89, 66, 84, 7, 0, 511, 76, 9]],
    "bs-chat-text": [[1678406850], [21, 28, 139, 138, 77, 82, 100], [50, 57, 110, 67, 80, 62, 11, 0, 511, 76, 6], [50, 75, 110, 85, 80, 80, 11, 0, 511, 76, 9], [50, 93, 89, 103, 69, 98, 7, 0, 511, 76, 6]],
    "bs-check-circle": [[3451547906], [21, 21, 139, 139, 80, 80, 100], [51, 55, 112, 105, 82, 82, 26, 0, 511, 76, 6]],
    "bs-check-square": [[1589407434], [21, 21, 139, 139, 80, 80, 100], [50, 55, 112, 105, 82, 82, 23, 0, 511, 76, 9]],
    "bs-clipboard-minus": [[4054007932], [28, 21, 132, 139, 80, 81, 100], [61, 86, 99, 96, 80, 91, 8, 0, 511, 76, 9]],
    "bs-clipboard-plus": [[2072513494], [28, 21, 132, 139, 80, 81, 100], [61, 71, 99, 110, 80, 91, 13, 0, 511, 76, 9]],
    "bs-clipboard2": [[3684017038], [35, 28, 125, 141, 80, 89, 92], [57, 21, 103, 44, 80, 33, 8]],
    "bs-clipboard2-check": [[2621677422], [35, 28, 125, 141, 80, 89, 92], [57, 21, 103, 44, 80, 33, 8], [61, 71, 103, 103, 82, 88, 12, 0, 511, 76, 9]],
    "bs-clipboard2-data": [[3574248696], [35, 28, 125, 141, 80, 89, 92], [57, 21, 103, 44, 80, 33, 8], [93, 64, 110, 117, 102, 91, 15, 0, 511, 76, 5], [71, 79, 89, 117, 80, 98, 11, 0, 511, 76, 5], [50, 93, 67, 117, 59, 105, 6, 0, 511, 76, 5]],
    "bs-clipboard2-heart": [[3654312660], [36, 28, 125, 141, 81, 89, 92], [58, 21, 103, 44, 80, 33, 8], [58, 64, 103, 107, 80, 82, 29, 0, 511, 76, 9]],
    "bs-clipboard2-minus": [[1083421648], [35, 28, 125, 141, 80, 89, 92], [57, 21, 103, 44, 80, 33, 8], [61, 79, 99, 89, 80, 84, 8, 0, 511, 76, 9]],
    "bs-clipboard2-plus": [[3227817302], [35, 28, 125, 141, 80, 89, 92], [57, 21, 103, 44, 80, 33, 8], [61, 64, 99, 103, 80, 84, 13, 0, 511, 76, 9]],
    "bs-clipboard2-pulse": [[2067704362], [35, 28, 125, 141, 80, 89, 92], [57, 21, 103, 44, 80, 33, 8], [50, 57, 110, 117, 82, 88, 27, 0, 511, 76, 5]],
    "bs-clipboard2-x": [[3601377100], [35, 28, 125, 141, 80, 89, 92], [57, 21, 103, 44, 80, 33, 8], [64, 71, 96, 103, 80, 87, 14, 0, 511, 76, 9]],
    "bs-clock": [[557015434], [21, 21, 139, 139, 80, 80, 100], [71, 43, 107, 107, 82, 79, 18, 0, 511, 76, 3, 26, 80, 80]],
    "bs-cloud-arrow-down": [[490855176], [21, 35, 139, 117, 80, 82, 100], [61, 57, 99, 103, 80, 84, 20, 0, 511, 76, 3]],
    "bs-cloud-arrow-up": [[3377919298], [21, 35, 139, 117, 80, 81, 100], [61, 57, 99, 103, 80, 76, 20, 0, 511, 76, 3]],
    "bs-cloud-check": [[183063268], [21, 35, 139, 117, 80, 82, 100], [57, 64, 99, 96, 78, 81, 15, 0, 511, 76, 4]],
    "bs-cloud-drizzle": [[2486033066], [21, 28, 139, 105, 80, 72, 91], [104, 118, 117, 141, 110, 129, 2], [86, 107, 99, 130, 93, 119, 2], [43, 107, 56, 130, 49, 118, 2], [61, 118, 74, 141, 67, 129, 2]],
    "bs-cloud-fog": [[763196570], [21, 35, 139, 112, 80, 79, 82], [43, 114, 117, 126, 80, 120, 9], [43, 129, 117, 141, 80, 135, 9]],
    "bs-cloud-hail": [[925621440], [21, 25, 139, 101, 80, 68, 88], [66, 104, 85, 141, 76, 123, 4], [37, 104, 56, 141, 47, 123, 4], [95, 104, 114, 141, 105, 123, 4]],
    "bs-cloud-haze": [[3021177902], [21, 21, 139, 98, 80, 65, 75], [50, 100, 125, 112, 87, 106, 8], [28, 114, 103, 126, 66, 120, 8], [43, 129, 117, 141, 80, 135, 8]],
    "bs-cloud-haze2": [[430664182], [21, 35, 139, 112, 82, 78, 90], [21, 114, 96, 126, 58, 120, 10]],
    "bs-cloud-lightning": [[980803150], [21, 21, 139, 98, 80, 65, 90], [64, 100, 96, 141, 80, 119, 10]],
    "bs-cloud-lightning-rain": [[1496921042], [21, 21, 139, 98, 80, 65, 83], [64, 100, 96, 141, 80, 119, 9], [32, 100, 46, 123, 39, 111, 2], [46, 111, 60, 134, 53, 122, 2], [100, 100, 114, 123, 107, 111, 2], [114, 111, 128, 133, 121, 122, 2]],
    "bs-cloud-minus": [[3991064518], [21, 35, 139, 117, 80, 82, 100], [61, 75, 99, 85, 80, 80, 10, 0, 511, 76, 9]],
    "bs-cloud-plus": [[3703885168], [21, 35, 139, 117, 80, 82, 100], [61, 61, 99, 99, 80, 80, 17, 0, 511, 76, 5]],
    "bs-cloud-rain-heavy": [[3680026200], [21, 21, 139, 98, 80, 65, 83], [57, 100, 78, 141, 67, 120, 4], [100, 100, 121, 141, 111, 120, 4], [35, 100, 56, 141, 46, 120, 4], [78, 100, 99, 141, 89, 120, 4]],
    "bs-cloud-sleet": [[2187729858], [21, 21, 139, 98, 80, 65, 85], [30, 118, 49, 141, 40, 129, 3], [59, 118, 78, 141, 68, 129, 3], [88, 118, 107, 141, 97, 129, 3], [100, 100, 114, 119, 107, 110, 2], [43, 100, 56, 119, 49, 110, 2], [71, 100, 85, 119, 78, 110, 2]],
    "bs-cloud-snow": [[3138493100], [21, 23, 139, 99, 80, 66, 85], [32, 104, 51, 126, 42, 115, 3], [111, 104, 130, 126, 121, 115, 3], [91, 118, 110, 141, 101, 129, 3], [71, 104, 90, 126, 81, 115, 3], [52, 118, 71, 141, 61, 129, 3]],
    "bs-cloud-sun": [[598378446], [21, 50, 127, 141, 76, 106, 92], [61, 40, 77, 57, 69, 48, 2], [122, 68, 139, 80, 130, 74, 2], [112, 40, 127, 57, 120, 48, 2], [89, 28, 99, 47, 94, 38, 2]],
    "bs-collection": [[586291832], [21, 53, 139, 130, 80, 92, 86], [35, 39, 125, 51, 80, 45, 9], [50, 25, 110, 36, 80, 31, 5]],
    "bs-collection-play": [[2337712378], [21, 53, 139, 130, 80, 92, 86], [35, 39, 125, 51, 80, 45, 9], [50, 25, 110, 36, 80, 31, 5], [64, 68, 103, 114, 79, 91, 21, 0, 511, 76, 5]],
    "bs-compass": [[326362954], [25, 21, 135, 139, 80, 80, 100], [51, 54, 109, 113, 80, 84, 25, 0, 511, 76, 3]],
    "bs-cpu": [[794134358], [21, 21, 139, 139, 80, 80, 100], [57, 57, 103, 103, 80, 80, 20, 0, 511, 76, 9]],
    "bs-credit-card": [[2199147522], [21, 35, 139, 125, 77, 77, 100], [35, 86, 60, 110, 48, 98, 9, 0, 511, 76, 3]],
    "bs-credit-card-2-back": [[2224725322], [21, 35, 139, 125, 82, 84, 100], [100, 57, 125, 74, 112, 66, 7, 0, 511, 76, 5]],
    "bs-credit-card-2-front": [[1023990316], [21, 35, 139, 125, 75, 81, 100], [35, 79, 81, 89, 58, 84, 8, 0, 511, 76, 5], [35, 57, 60, 74, 48, 66, 8, 0, 511, 76, 5], [35, 93, 53, 103, 44, 98, 3, 0, 511, 76, 5], [79, 93, 96, 103, 87, 98, 3, 0, 511, 76, 5], [100, 93, 117, 103, 109, 98, 3, 0, 511, 76, 5], [57, 93, 74, 103, 66, 98, 3, 0, 511, 76, 5]],
    "bs-cup-hot": [[854885990], [21, 64, 139, 141, 77, 100, 87], [64, 21, 81, 62, 73, 41, 4], [43, 21, 60, 62, 51, 41, 4], [86, 21, 103, 62, 94, 41, 4]],
    "bs-dash-circle": [[2416779780], [21, 21, 139, 139, 80, 80, 100], [50, 75, 110, 85, 80, 80, 14, 0, 511, 76, 9]],
    "bs-dash-square": [[2459378486], [21, 21, 139, 139, 80, 80, 100], [50, 75, 110, 85, 80, 80, 12, 0, 511, 76, 9]],
    "bs-device-hdd": [[1959643158], [35, 21, 125, 139, 79, 79, 100], [71, 64, 89, 81, 80, 73, 4, 0, 511, 76, 3]],
    "bs-diagram-2": [[2840569112], [53, 35, 107, 90, 80, 63, 48], [43, 93, 74, 126, 58, 110, 26], [86, 93, 117, 126, 102, 110, 26]],
    "bs-diagram-3": [[1334655064], [32, 35, 128, 90, 80, 67, 44], [64, 93, 96, 126, 80, 110, 19], [107, 93, 139, 126, 123, 110, 19], [21, 93, 53, 126, 37, 110, 19]],
    "bs-dice-1": [[1533549154], [21, 21, 139, 139, 80, 80, 100], [68, 68, 92, 92, 80, 80, 11, 0, 511, 76, 9]],
    "bs-dice-2": [[4290473748], [21, 21, 139, 139, 80, 80, 100], [96, 97, 121, 121, 109, 109, 10, 0, 511, 76, 5], [39, 39, 63, 63, 51, 51, 10, 0, 511, 76, 5]],
    "bs-dice-3": [[2101640704], [21, 21, 139, 139, 80, 80, 100], [96, 97, 121, 121, 109, 109, 9, 0, 511, 76, 5], [39, 39, 63, 63, 51, 51, 9, 0, 511, 76, 5], [68, 68, 92, 92, 80, 80, 9, 0, 511, 76, 9]],
    "bs-dice-4": [[601793862], [21, 21, 139, 139, 80, 80, 100], [96, 39, 121, 63, 109, 51, 8, 0, 511, 76, 5], [96, 97, 121, 121, 109, 109, 8, 0, 511, 76, 5], [39, 39, 63, 63, 51, 51, 8, 0, 511, 76, 5], [39, 97, 63, 121, 51, 109, 8, 0, 511, 76, 5]],
    "bs-dice-5": [[2035674178], [21, 21, 139, 139, 80, 80, 100], [96, 39, 121, 63, 109, 51, 8, 0, 511, 76, 5], [96, 97, 121, 121, 109, 109, 8, 0, 511, 76, 5], [39, 39, 63, 63, 51, 51, 8, 0, 511, 76, 5], [68, 68, 92, 92, 80, 80, 8, 0, 511, 76, 9], [39, 97, 63, 121, 51, 109, 8, 0, 511, 76, 5]],
    "bs-dice-6": [[2895596012], [21, 21, 139, 139, 80, 80, 100], [96, 39, 121, 63, 109, 51, 7, 0, 511, 76, 5], [96, 97, 121, 121, 109, 109, 7, 0, 511, 76, 5], [39, 39, 63, 63, 51, 51, 7, 0, 511, 76, 5], [39, 97, 63, 121, 51, 109, 7, 0, 511, 76, 5], [39, 68, 63, 92, 51, 80, 7, 0, 511, 76, 6], [97, 68, 121, 92, 109, 80, 7, 0, 511, 76, 6]],
    "bs-disc": [[3113027314], [21, 21, 139, 139, 80, 80, 100], [64, 64, 96, 96, 80, 80, 16, 0, 511, 76, 4]],
    "bs-door-closed": [[2150903818], [28, 28, 132, 139, 81, 88, 100], [86, 79, 103, 96, 94, 87, 6, 0, 511, 76, 5]],
    "bs-door-open": [[932189158], [28, 21, 132, 139, 84, 86, 100], [79, 79, 89, 96, 84, 87, 3, 0, 511, 76, 5]],
    "bs-dpad": [[3693103902], [21, 21, 139, 139, 80, 80, 100], [71, 37, 89, 53, 80, 46, 4, 0, 511, 76, 5], [37, 71, 53, 89, 46, 80, 4, 0, 511, 76, 5], [107, 71, 123, 89, 114, 80, 4, 0, 511, 76, 5], [71, 107, 89, 123, 80, 114, 4, 0, 511, 76, 5]],
    "bs-eject": [[3112553466], [26, 26, 134, 94, 80, 69, 63], [25, 97, 135, 123, 80, 110, 37]],
    "bs-emoji-angry": [[2544479814], [21, 21, 139, 139, 80, 80, 100], [50, 89, 110, 114, 80, 100, 13, 0, 511, 76, 3], [50, 50, 74, 81, 64, 65, 9, 0, 511, 76, 5], [86, 50, 110, 81, 96, 65, 9, 0, 511, 76, 5]],
    "bs-emoji-astonished": [[1406179582], [21, 21, 139, 139, 80, 78, 100], [61, 93, 99, 112, 80, 103, 11, 0, 511, 76, 9], [57, 57, 74, 81, 66, 69, 6, 0, 511, 76, 3], [86, 57, 103, 81, 94, 69, 6, 0, 511, 76, 3]],
    "bs-emoji-dizzy": [[1133571846], [21, 21, 139, 139, 80, 82, 100], [64, 86, 96, 117, 80, 102, 16, 0, 511, 76, 6], [50, 57, 74, 81, 62, 69, 9, 0, 511, 76, 6], [86, 57, 110, 81, 98, 69, 9, 0, 511, 76, 6]],
    "bs-emoji-expressionless": [[3931842802], [21, 21, 139, 139, 80, 81, 100], [50, 93, 110, 103, 80, 98, 13, 0, 511, 76, 8], [50, 64, 74, 74, 62, 69, 5, 0, 511, 76, 9], [86, 64, 110, 74, 98, 69, 5, 0, 511, 76, 9]],
    "bs-emoji-frown": [[2393813910], [21, 21, 139, 139, 80, 81, 100], [50, 89, 110, 114, 80, 100, 14, 0, 511, 76, 3], [57, 57, 74, 81, 66, 69, 7, 0, 511, 76, 9], [86, 57, 103, 81, 94, 69, 7, 0, 511, 76, 9]],
    "bs-emoji-grimace": [[1610669774], [21, 21, 139, 139, 80, 83, 100], [57, 57, 74, 78, 66, 68, 5, 0, 511, 76, 9], [86, 57, 103, 78, 94, 68, 5, 0, 511, 76, 9]],
    "bs-emoji-grin": [[3004845754], [21, 21, 139, 139, 80, 85, 100], [50, 50, 72, 74, 61, 61, 6, 0, 511, 76, 5], [88, 50, 110, 74, 99, 61, 6, 0, 511, 76, 5]],
    "bs-emoji-kiss": [[1690855096], [21, 21, 139, 139, 83, 83, 100], [57, 57, 74, 81, 66, 69, 7, 0, 511, 76, 7], [82, 62, 110, 78, 96, 70, 6, 0, 511, 76, 5]],
    "bs-emoji-laughing": [[3559148590], [21, 21, 139, 139, 80, 85, 100], [57, 57, 74, 73, 66, 65, 4, 0, 511, 76, 9], [86, 57, 103, 73, 94, 65, 4, 0, 511, 76, 9]],
    "bs-emoji-neutral": [[519856368], [21, 21, 139, 139, 80, 81, 100], [50, 93, 110, 103, 80, 98, 12, 0, 511, 76, 8], [57, 57, 74, 81, 66, 69, 7, 0, 511, 76, 9], [86, 57, 103, 81, 94, 69, 7, 0, 511, 76, 9]],
    "bs-emoji-smile": [[4257033022], [21, 21, 139, 139, 80, 82, 100], [50, 89, 110, 114, 80, 103, 14, 0, 511, 76, 3], [57, 57, 74, 81, 66, 69, 7, 0, 511, 76, 9], [86, 57, 103, 81, 94, 69, 7, 0, 511, 76, 9]],
    "bs-emoji-smile-upside-down": [[2748558914], [21, 21, 139, 139, 80, 78, 100], [50, 46, 110, 71, 80, 57, 14, 0, 511, 76, 3], [57, 79, 74, 103, 66, 91, 7, 0, 511, 76, 9], [86, 79, 103, 103, 94, 91, 7, 0, 511, 76, 9]],
    "bs-emoji-sunglasses": [[222086728], [21, 21, 139, 139, 80, 77, 100], [50, 89, 110, 114, 80, 103, 11, 0, 511, 76, 3]],
    "bs-emoji-surprise": [[2448435926], [21, 21, 139, 139, 80, 81, 100], [64, 86, 96, 117, 80, 102, 17, 0, 511, 76, 7], [57, 50, 74, 74, 66, 62, 7, 0, 511, 76, 8], [86, 50, 103, 74, 94, 62, 7, 0, 511, 76, 8]],
    "bs-emoji-wink": [[2692448842], [21, 21, 139, 139, 80, 82, 100], [50, 89, 110, 114, 80, 103, 14, 0, 511, 76, 3], [57, 57, 74, 81, 66, 69, 7, 0, 511, 76, 9], [82, 64, 110, 80, 96, 72, 6, 0, 511, 76, 9]],
    "bs-ev-front": [[1959022910], [21, 35, 139, 125, 80, 83, 100], [64, 50, 96, 96, 80, 73, 15, 0, 511, 76, 5]],
    "bs-ev-station": [[801147748], [21, 21, 132, 139, 76, 78, 100], [43, 35, 89, 81, 66, 58, 30, 0, 511, 76, 3], [46, 91, 88, 117, 65, 104, 8, 0, 511, 76, 6]],
    "bs-exclamation-circle": [[1563532528], [21, 21, 139, 139, 80, 80, 100], [72, 50, 88, 89, 80, 68, 12, 0, 511, 76, 5], [71, 93, 89, 110, 80, 102, 6, 0, 511, 76, 5]],
    "bs-exclamation-diamond": [[3921284392], [21, 21, 139, 139, 79, 80, 100], [72, 50, 88, 89, 80, 68, 13, 0, 511, 76, 5], [71, 93, 89, 110, 80, 102, 6, 0, 511, 76, 5]],
    "bs-exclamation-octagon": [[3172612984], [21, 21, 139, 139, 80, 80, 100], [72, 50, 88, 89, 80, 68, 11, 0, 511, 76, 5], [71, 93, 89, 110, 80, 102, 5, 0, 511, 76, 5]],
    "bs-exclamation-square": [[445436834], [21, 21, 139, 139, 80, 80, 100], [72, 50, 88, 89, 80, 68, 10, 0, 511, 76, 5], [71, 93, 89, 110, 80, 102, 5, 0, 511, 76, 5]],
    "bs-exclamation-triangle": [[273298058], [21, 28, 139, 132, 80, 92, 100], [71, 100, 89, 117, 80, 109, 6, 0, 511, 76, 5]],
    "bs-explicit": [[462933922], [21, 21, 139, 139, 79, 80, 100], [61, 50, 99, 110, 77, 80, 28, 0, 511, 76, 9]],
    "bs-fast-forward-btn": [[4062219010], [21, 35, 139, 125, 79, 80, 100], [50, 57, 114, 103, 77, 80, 37, 0, 511, 76, 9]],
    "bs-file-arrow-down": [[2341475988], [35, 21, 125, 139, 80, 81, 100], [61, 57, 99, 103, 80, 84, 17, 0, 511, 76, 9]],
    "bs-file-arrow-up": [[2614510324], [35, 21, 125, 139, 80, 79, 100], [61, 57, 99, 103, 80, 76, 17, 0, 511, 76, 9]],
    "bs-file-bar-graph": [[2526296126], [35, 21, 125, 139, 82, 83, 100], [93, 57, 110, 110, 102, 84, 16, 0, 511, 76, 5], [71, 71, 89, 110, 80, 91, 12, 0, 511, 76, 5], [50, 86, 67, 110, 58, 98, 7, 0, 511, 76, 5]],
    "bs-file-binary": [[1918093306], [35, 21, 125, 139, 79, 85, 100], [50, 83, 75, 118, 62, 101, 13, 0, 511, 76, 3], [77, 84, 102, 117, 89, 102, 9, 0, 511, 76, 3]],
    "bs-file-break": [[299658488], [35, 21, 125, 90, 80, 56, 60], [35, 107, 125, 141, 80, 123, 28], [21, 93, 139, 105, 80, 99, 12]],
    "bs-file-check": [[1347203238], [35, 21, 125, 139, 80, 80, 100], [61, 64, 103, 96, 82, 81, 13, 0, 511, 76, 9]],
    "bs-file-code": [[655718770], [35, 21, 125, 139, 80, 80, 100], [53, 61, 78, 99, 67, 80, 10, 0, 511, 76, 5], [82, 61, 107, 99, 93, 80, 10, 0, 511, 76, 5]],
    "bs-file-diff": [[4263132590], [35, 21, 125, 139, 80, 80, 100], [61, 50, 99, 89, 80, 69, 13, 0, 511, 76, 5], [61, 93, 99, 103, 80, 98, 7, 0, 511, 76, 5]],
    "bs-file-earmark-bar-graph": [[680120058], [35, 21, 125, 139, 82, 88, 100], [93, 71, 110, 125, 102, 98, 16, 0, 511, 76, 3], [71, 86, 89, 125, 80, 105, 12, 0, 511, 76, 5], [50, 100, 67, 125, 59, 112, 7, 0, 511, 76, 3]],
    "bs-file-earmark-binary": [[1529697842], [35, 21, 125, 139, 78, 86, 100], [50, 91, 75, 125, 62, 108, 12, 0, 511, 76, 3], [77, 91, 102, 125, 89, 110, 9, 0, 511, 76, 3]],
    "bs-file-earmark-break": [[1232655146], [35, 21, 125, 90, 77, 58, 58], [35, 107, 125, 141, 80, 123, 29], [21, 93, 139, 105, 80, 99, 12]],
    "bs-file-earmark-check": [[3865678420], [35, 21, 125, 139, 80, 81, 100], [61, 71, 103, 103, 82, 88, 12, 0, 511, 76, 9]],
    "bs-file-earmark-easel": [[2510825956], [35, 21, 125, 139, 80, 83, 100], [50, 61, 110, 118, 80, 88, 32, 0, 511, 76, 5]],
    "bs-file-earmark-excel": [[3300560924], [35, 21, 125, 139, 80, 83, 100], [57, 68, 103, 121, 80, 94, 24, 0, 511, 76, 8]],
    "bs-file-earmark-font": [[2917890082], [35, 21, 125, 139, 80, 81, 100], [57, 64, 103, 117, 80, 84, 21, 0, 511, 76, 9]],
    "bs-file-earmark-image": [[879181538], [35, 21, 125, 139, 80, 92, 100], [57, 50, 81, 74, 69, 62, 6, 0, 511, 76, 8]],
    "bs-file-earmark-minus": [[2168357516], [35, 21, 125, 139, 79, 81, 100], [61, 82, 99, 92, 80, 87, 8, 0, 511, 76, 9]],
    "bs-file-earmark-music": [[3937882330], [35, 21, 125, 139, 80, 84, 100], [57, 62, 103, 125, 82, 95, 27, 0, 511, 76, 5]],
    "bs-file-earmark-pdf": [[4110158250], [35, 21, 125, 139, 79, 85, 100], [50, 61, 110, 125, 80, 98, 26, 0, 511, 76, 3]],
    "bs-file-earmark-play": [[4078468506], [35, 21, 125, 139, 79, 81, 100], [64, 67, 100, 107, 78, 87, 21, 0, 511, 76, 9]],
    "bs-file-earmark-plus": [[3931656710], [35, 21, 125, 139, 79, 81, 100], [61, 68, 99, 107, 80, 87, 14, 0, 511, 76, 9]],
    "bs-file-earmark-post": [[1159659038], [35, 21, 125, 139, 79, 86, 100], [50, 43, 78, 53, 64, 48, 3, 0, 511, 76, 5]],
    "bs-file-earmark-ppt": [[1707594954], [35, 21, 125, 139, 80, 81, 100], [64, 61, 103, 121, 80, 86, 24, 0, 511, 76, 6]],
    "bs-file-earmark-word": [[456848414], [35, 21, 125, 139, 80, 84, 100], [53, 68, 107, 121, 80, 94, 30, 0, 511, 76, 7]],
    "bs-file-earmark-x": [[1008256116], [35, 21, 125, 139, 80, 81, 100], [64, 71, 96, 103, 80, 87, 15, 0, 511, 76, 9]],
    "bs-file-easel": [[296083540], [35, 21, 125, 139, 80, 80, 100], [50, 53, 110, 110, 80, 81, 33, 0, 511, 76, 5]],
    "bs-file-excel": [[3815824386], [35, 21, 125, 139, 80, 80, 100], [57, 53, 103, 107, 80, 80, 25, 0, 511, 76, 9]],
    "bs-file-font": [[3795962786], [35, 21, 125, 139, 80, 78, 100], [57, 50, 103, 110, 80, 73, 22, 0, 511, 76, 9]],
    "bs-file-image": [[2563889534], [35, 21, 125, 139, 81, 92, 100], [57, 50, 81, 74, 69, 62, 7, 0, 511, 76, 8]],
    "bs-file-lock": [[1255883264], [35, 21, 125, 139, 80, 81, 100], [57, 50, 103, 110, 80, 82, 31, 0, 511, 76, 9]],
    "bs-file-medical": [[370548702], [35, 21, 125, 139, 80, 81, 100], [66, 50, 94, 81, 80, 66, 12, 0, 511, 76, 6], [57, 86, 103, 96, 80, 91, 8, 0, 511, 76, 5], [57, 100, 103, 110, 80, 105, 8, 0, 511, 76, 5]],
    "bs-file-minus": [[3441661698], [35, 21, 125, 139, 80, 80, 100], [61, 75, 99, 85, 80, 80, 9, 0, 511, 76, 9]],
    "bs-file-music": [[4060144578], [35, 21, 125, 139, 81, 80, 100], [57, 43, 107, 117, 83, 81, 30, 0, 511, 76, 8]],
    "bs-file-pdf": [[3602022878], [35, 21, 125, 139, 80, 81, 100], [50, 47, 110, 111, 80, 83, 27, 0, 511, 76, 5]],
    "bs-file-person": [[3380792776], [35, 21, 125, 139, 80, 89, 100], [57, 50, 103, 96, 80, 73, 24, 0, 511, 76, 5]],
    "bs-file-play": [[176718930], [35, 21, 125, 139, 80, 80, 100], [64, 60, 100, 100, 78, 80, 21, 0, 511, 76, 9]],
    "bs-file-plus": [[42179110], [35, 21, 125, 139, 80, 80, 100], [61, 61, 99, 99, 80, 80, 14, 0, 511, 76, 9]],
    "bs-file-post": [[1568009128], [35, 21, 125, 139, 80, 84, 100], [50, 43, 96, 53, 73, 48, 5, 0, 511, 76, 5]],
    "bs-file-ppt": [[4104912878], [35, 21, 125, 139, 80, 79, 100], [64, 50, 103, 110, 80, 75, 25, 0, 511, 76, 9]],
    "bs-file-richtext": [[2193294904], [35, 21, 125, 139, 80, 80, 100], [53, 86, 107, 96, 80, 91, 9, 0, 511, 76, 5], [53, 100, 85, 110, 69, 105, 5, 0, 511, 76, 5], [61, 46, 74, 60, 67, 53, 2, 0, 511, 76, 4]],
    "bs-file-text": [[234081346], [35, 21, 125, 139, 79, 78, 100], [53, 50, 107, 60, 80, 55, 9, 0, 511, 76, 5], [53, 64, 107, 74, 80, 69, 9, 0, 511, 76, 5], [53, 79, 107, 89, 80, 84, 9, 0, 511, 76, 5], [53, 93, 85, 103, 69, 98, 5, 0, 511, 76, 5]],
    "bs-file-word": [[2843666652], [35, 21, 125, 139, 80, 80, 100], [53, 53, 107, 107, 80, 80, 31, 0, 511, 76, 8]],
    "bs-file-x": [[315341426], [35, 21, 125, 139, 80, 80, 100], [64, 64, 96, 96, 80, 80, 15, 0, 511, 76, 9]],
    "bs-filter-circle": [[1466726160], [21, 21, 139, 139, 80, 78, 100], [43, 57, 117, 67, 80, 62, 15, 0, 511, 76, 4], [57, 79, 103, 89, 80, 84, 9, 0, 511, 76, 9], [71, 100, 89, 110, 80, 105, 3, 0, 511, 76, 9]],
    "bs-filter-square": [[2362907536], [21, 21, 139, 139, 80, 79, 100], [50, 79, 110, 89, 80, 84, 10, 0, 511, 76, 9], [64, 100, 96, 110, 80, 105, 5, 0, 511, 76, 9]],
    "bs-folder-symlink": [[2967573366], [22, 28, 138, 125, 77, 77, 100], [50, 61, 110, 106, 81, 81, 25, 0, 511, 76, 9]],
    "bs-fuel-pump": [[2254679268], [21, 21, 139, 139, 80, 74, 100], [43, 35, 89, 81, 66, 58, 31, 0, 511, 76, 3]],
    "bs-fuel-pump-diesel": [[1310247150], [21, 21, 139, 139, 78, 77, 100], [43, 35, 89, 81, 66, 58, 28, 0, 511, 76, 3], [50, 86, 81, 125, 64, 105, 10, 0, 511, 76, 5]],
    "bs-globe-asia-australia": [[1563377926], [21, 21, 139, 139, 78, 76, 100], [55, 104, 72, 116, 64, 110, 1, 0, 511, 76, 4]],
    "bs-grid": [[3539495730], [28, 28, 74, 76, 51, 52, 25], [86, 28, 132, 76, 109, 52, 25], [86, 86, 132, 133, 109, 110, 25], [28, 86, 74, 133, 51, 110, 25]],
    "bs-grid-3x2-gap": [[2561375570], [64, 79, 96, 112, 80, 95, 17], [28, 43, 60, 76, 44, 59, 17], [100, 43, 132, 76, 116, 59, 17], [28, 79, 60, 112, 44, 95, 17], [100, 79, 132, 112, 116, 95, 17], [64, 43, 96, 76, 80, 59, 17], [64, 79, 96, 110, 80, 95, 17, 0, 0, 0, 5]],
    "bs-grid-3x3-gap": [[2187826922], [28, 28, 60, 62, 44, 45, 11], [100, 28, 132, 62, 116, 45, 11], [28, 64, 60, 98, 44, 81, 11], [64, 64, 96, 98, 80, 81, 11], [100, 64, 132, 98, 116, 81, 11], [64, 28, 96, 62, 80, 45, 11], [28, 100, 60, 133, 44, 117, 11], [100, 100, 132, 133, 116, 117, 11], [64, 100, 96, 133, 80, 117, 11], [28, 28, 60, 60, 44, 44, 11, 0, 0, 0, 5]],
    "bs-h-circle": [[3782747556], [21, 21, 139, 139, 80, 80, 100], [57, 50, 103, 110, 80, 80, 33, 0, 511, 76, 8]],
    "bs-h-square": [[916099774], [21, 21, 139, 139, 80, 80, 100], [57, 50, 103, 110, 80, 80, 29, 0, 511, 76, 9]],
    "bs-hdd": [[1630016350], [21, 43, 139, 117, 79, 84, 100], [35, 93, 46, 103, 40, 98, 2, 0, 511, 76, 3], [50, 93, 60, 103, 55, 98, 2, 0, 511, 76, 5]],
    "bs-hdd-network": [[3755841898], [21, 35, 139, 125, 79, 75, 100], [50, 50, 60, 60, 55, 55, 1, 0, 511, 76, 5], [35, 50, 46, 60, 40, 55, 1, 0, 511, 76, 3]],
    "bs-hdd-rack": [[3807577958], [21, 35, 139, 125, 79, 80, 100], [50, 50, 60, 60, 55, 55, 1, 0, 511, 76, 5], [50, 100, 60, 110, 55, 105, 1, 0, 511, 76, 5], [35, 50, 46, 60, 40, 55, 1, 0, 511, 76, 3], [35, 100, 46, 110, 40, 105, 1, 0, 511, 76, 3]],
    "bs-hdd-stack": [[1523774036], [21, 35, 139, 76, 80, 56, 51], [21, 86, 139, 126, 80, 106, 49], [50, 50, 60, 60, 55, 55, 1, 0, 511, 76, 5], [35, 50, 46, 60, 40, 55, 1, 0, 511, 76, 3]],
    "bs-hospital": [[338203894], [21, 21, 139, 139, 80, 90, 100], [65, 57, 95, 88, 80, 73, 9, 0, 511, 76, 6], [35, 114, 46, 125, 41, 120, 1, 0, 511, 76, 5], [114, 114, 125, 125, 120, 120, 1, 0, 511, 76, 5], [35, 86, 46, 96, 41, 91, 1, 0, 511, 76, 5], [114, 86, 125, 96, 120, 91, 1, 0, 511, 76, 5], [35, 100, 46, 110, 40, 105, 1, 0, 511, 76, 5], [114, 100, 125, 110, 120, 105, 1, 0, 511, 76, 5]],
    "bs-image": [[1611500304], [21, 28, 139, 132, 81, 91, 100], [43, 50, 67, 74, 55, 62, 6, 0, 511, 76, 9]],
    "bs-inboxes": [[160141298], [21, 21, 139, 98, 80, 68, 57], [21, 100, 139, 141, 80, 121, 43]],
    "bs-info-circle": [[2836982150], [21, 21, 139, 139, 80, 80, 100], [68, 68, 88, 114, 78, 91, 15, 0, 511, 76, 6], [71, 46, 89, 63, 80, 55, 5, 0, 511, 76, 6]],
    "bs-info-square": [[314752476], [21, 21, 139, 139, 80, 80, 100], [68, 68, 88, 114, 78, 91, 13, 0, 511, 76, 6], [71, 46, 89, 63, 80, 55, 5, 0, 511, 76, 6]],
    "bs-journal-bookmark": [[2826174286], [28, 21, 132, 141, 88, 71, 87], [21, 50, 46, 69, 33, 61, 5], [21, 93, 46, 112, 33, 104, 4], [21, 71, 46, 90, 33, 83, 4]],
    "bs-kanban": [[3583290760], [25, 21, 135, 139, 82, 75, 100], [39, 35, 64, 103, 51, 69, 20, 0, 511, 76, 3], [68, 35, 92, 74, 80, 55, 10, 0, 511, 76, 5]],
    "bs-keyboard": [[1860596274], [21, 50, 139, 117, 80, 84, 100], [50, 93, 96, 103, 73, 98, 9, 0, 511, 76, 5], [35, 64, 53, 74, 44, 69, 3, 0, 511, 76, 3], [93, 79, 110, 89, 102, 84, 3, 0, 511, 76, 5], [114, 64, 125, 74, 120, 69, 2, 0, 511, 76, 3], [35, 93, 46, 103, 40, 98, 2, 0, 511, 76, 3], [114, 93, 125, 103, 120, 98, 2, 0, 511, 76, 3], [35, 79, 46, 89, 41, 84, 2, 0, 511, 76, 5], [114, 79, 125, 89, 120, 84, 2, 0, 511, 76, 5], [57, 64, 67, 74, 62, 69, 2, 0, 511, 76, 5], [71, 64, 81, 74, 76, 69, 2, 0, 511, 76, 5], [50, 79, 60, 89, 55, 84, 2, 0, 511, 76, 5], [64, 79, 74, 89, 69, 84, 2, 0, 511, 76, 5], [100, 93, 110, 103, 105, 98, 2, 0, 511, 76, 5], [86, 64, 96, 74, 91, 69, 2, 0, 511, 76, 5], [100, 64, 110, 74, 105, 69, 2, 0, 511, 76, 5], [79, 79, 89, 89, 84, 84, 2, 0, 511, 76, 5]],
    "bs-luggage": [[1407243100], [21, 28, 139, 141, 83, 98, 95], [35, 71, 46, 119, 41, 95, 5]],
    "bs-markdown": [[4250035682], [21, 35, 139, 125, 79, 80, 100], [39, 57, 84, 103, 61, 80, 25, 0, 511, 76, 3], [86, 57, 125, 103, 105, 84, 13, 0, 511, 76, 3]],
    "bs-measuring-cup": [[3913936152], [21, 21, 139, 139, 81, 74, 100], [50, 100, 81, 110, 65, 105, 5, 0, 511, 76, 5], [50, 43, 81, 53, 65, 48, 5, 0, 511, 76, 5], [50, 71, 81, 81, 65, 76, 5, 0, 511, 76, 5], [50, 114, 67, 125, 58, 120, 3, 0, 511, 76, 3], [50, 86, 67, 96, 58, 91, 2, 0, 511, 76, 5], [50, 57, 67, 67, 58, 62, 2, 0, 511, 76, 5]],
    "bs-menu-app": [[3682930924], [21, 64, 139, 133, 80, 98, 61], [21, 21, 60, 62, 40, 41, 21], [35, 79, 110, 90, 73, 85, 10], [35, 107, 89, 119, 62, 113, 8]],
    "bs-menu-button": [[4106628492], [21, 64, 139, 133, 80, 98, 48], [21, 21, 103, 62, 62, 41, 38], [35, 79, 110, 90, 73, 85, 8], [35, 107, 89, 119, 62, 113, 6]],
    "bs-menu-button-wide": [[1758343376], [21, 21, 139, 133, 80, 68, 88], [35, 79, 110, 90, 73, 85, 7], [35, 107, 89, 119, 62, 113, 5], [35, 35, 67, 46, 51, 41, 4, 0, 511, 76, 4], [110, 35, 122, 45, 116, 39, 1, 0, 511, 76, 5]],
    "bs-modem": [[3822092180], [57, 21, 103, 139, 80, 84, 100], [75, 35, 85, 45, 80, 40, 2, 0, 511, 76, 4], [75, 64, 85, 74, 80, 69, 2, 0, 511, 76, 5], [75, 79, 85, 89, 80, 84, 2, 0, 511, 76, 5], [75, 50, 85, 60, 80, 55, 2, 0, 511, 76, 5]],
    "bs-moon-stars": [[3764841882], [21, 21, 132, 141, 68, 90, 95], [107, 21, 139, 54, 123, 38, 5]],
    "bs-motherboard": [[659258222], [21, 21, 139, 132, 82, 77, 100], [43, 35, 96, 89, 69, 62, 19, 0, 511, 76, 3], [114, 35, 125, 96, 120, 66, 7, 0, 511, 76, 3], [100, 35, 110, 96, 105, 66, 7, 0, 511, 76, 5], [43, 93, 96, 103, 69, 98, 6, 0, 511, 76, 5], [43, 107, 96, 117, 69, 112, 6, 0, 511, 76, 4], [100, 100, 125, 117, 112, 109, 5, 0, 511, 76, 3]],
    "bs-mouse": [[2742502794], [43, 21, 117, 139, 80, 78, 100], [75, 43, 85, 67, 80, 55, 7, 0, 511, 76, 9]],
    "bs-music-player": [[2691101556], [35, 21, 125, 141, 80, 82, 98], [71, 93, 89, 112, 80, 102, 2]],
    "bs-node-minus": [[2814478422], [21, 43, 139, 117, 86, 80, 100], [79, 75, 125, 85, 102, 80, 13, 0, 511, 76, 3]],
    "bs-nvme": [[3335702798], [21, 50, 139, 110, 80, 80, 100], [79, 64, 117, 96, 98, 80, 19, 0, 511, 76, 5], [50, 64, 74, 96, 62, 80, 14, 0, 511, 76, 5]],
    "bs-optical-audio": [[716472530], [21, 35, 139, 132, 80, 86, 100], [71, 79, 89, 96, 80, 87, 4, 0, 511, 76, 3]],
    "bs-p-circle": [[2533425082], [21, 21, 139, 139, 79, 78, 100], [61, 50, 103, 110, 78, 75, 30, 0, 511, 76, 8]],
    "bs-p-square": [[3225938658], [21, 21, 139, 139, 79, 79, 100], [61, 50, 103, 110, 78, 75, 27, 0, 511, 76, 9]],
    "bs-palette": [[3833812296], [21, 21, 139, 139, 78, 77, 100], [68, 35, 92, 60, 80, 48, 9, 0, 511, 76, 3]],
    "bs-passport": [[3864031260], [35, 23, 125, 139, 81, 81, 100], [57, 57, 103, 103, 80, 80, 20, 0, 511, 76, 5], [57, 107, 103, 117, 80, 112, 7, 0, 511, 76, 5]],
    "bs-patch-check": [[3575336368], [21, 21, 139, 139, 80, 80, 100], [57, 64, 99, 96, 78, 81, 13, 0, 511, 76, 9]],
    "bs-patch-exclamation": [[3317009854], [21, 21, 139, 139, 80, 80, 100], [72, 50, 88, 89, 80, 68, 12, 0, 511, 76, 5], [71, 93, 89, 110, 80, 102, 5, 0, 511, 76, 5]],
    "bs-patch-minus": [[1645097390], [21, 21, 139, 139, 80, 80, 100], [61, 75, 99, 85, 80, 80, 9, 0, 511, 76, 9]],
    "bs-patch-plus": [[772519002], [21, 21, 139, 139, 80, 80, 100], [61, 61, 99, 99, 80, 80, 15, 0, 511, 76, 9]],
    "bs-patch-question": [[865269206], [21, 21, 139, 139, 81, 78, 100], [64, 46, 99, 110, 83, 73, 24, 0, 511, 76, 5]],
    "bs-pause": [[219414902], [50, 46, 74, 115, 62, 81, 50], [86, 46, 110, 115, 98, 81, 50]],
    "bs-pause-btn": [[2655403908], [21, 35, 139, 125, 80, 80, 100], [57, 57, 78, 103, 67, 80, 17, 0, 511, 76, 5], [82, 57, 103, 103, 93, 80, 17, 0, 511, 76, 5]],
    "bs-pause-circle": [[1168185584], [21, 21, 139, 139, 80, 80, 100], [57, 57, 78, 103, 67, 80, 18, 0, 511, 76, 5], [82, 57, 103, 103, 93, 80, 18, 0, 511, 76, 5]],
    "bs-people": [[2232774962], [21, 86, 139, 126, 81, 108, 54], [79, 35, 125, 83, 102, 59, 24], [32, 39, 78, 85, 55, 62, 23]],
    "bs-person": [[675013118], [35, 86, 125, 126, 80, 108, 63], [57, 35, 103, 83, 80, 59, 37]],
    "bs-person-badge": [[181641126], [35, 21, 125, 139, 80, 87, 100], [57, 57, 103, 103, 80, 80, 25, 0, 511, 76, 5], [64, 35, 96, 46, 80, 40, 4, 0, 511, 76, 5]],
    "bs-person-plus": [[3391729374], [21, 86, 110, 126, 66, 108, 56], [43, 35, 89, 83, 66, 59, 32], [100, 57, 139, 98, 120, 77, 12]],
    "bs-person-vcard": [[1536137702], [21, 35, 139, 125, 76, 83, 100], [43, 50, 74, 81, 58, 66, 12, 0, 511, 76, 5], [86, 75, 125, 85, 105, 80, 5, 0, 511, 76, 5], [86, 57, 125, 67, 105, 62, 5, 0, 511, 76, 5], [93, 93, 125, 103, 109, 98, 4, 0, 511, 76, 5]],
    "bs-person-x": [[4038641806], [21, 57, 139, 139, 88, 105, 70], [43, 35, 103, 83, 72, 59, 30]],
    "bs-phone": [[2564435804], [43, 21, 117, 139, 80, 82, 100], [71, 107, 89, 125, 80, 116, 7, 0, 511, 76, 5]],
    "bs-phone-landscape": [[1881451132], [21, 39, 139, 114, 82, 76, 100], [107, 68, 125, 85, 116, 76, 7, 0, 511, 76, 5]],
    "bs-phone-vibrate": [[4119292562], [21, 35, 139, 126, 80, 81, 90], [35, 60, 48, 101, 42, 81, 5], [112, 61, 125, 101, 118, 81, 5], [71, 93, 89, 110, 80, 102, 5, 0, 511, 76, 5]],
    "bs-pip": [[1066622216], [21, 35, 139, 125, 86, 84, 100], [79, 79, 125, 110, 102, 95, 29, 0, 511, 76, 4]],
    "bs-play-circle": [[785014040], [21, 21, 139, 139, 79, 80, 100], [64, 57, 99, 103, 77, 80, 25, 0, 511, 76, 9]],
    "bs-plus-circle": [[570109448], [21, 21, 139, 139, 80, 80, 100], [50, 50, 110, 110, 80, 80, 23, 0, 511, 76, 5]],
    "bs-plus-square": [[1326741262], [21, 21, 139, 139, 80, 80, 100], [50, 50, 110, 110, 80, 80, 20, 0, 511, 76, 9]],
    "bs-postage": [[2098008592], [28, 21, 132, 141, 80, 81, 54], [50, 43, 110, 119, 80, 81, 46]],
    "bs-postage-heart": [[2496787502], [28, 21, 132, 141, 80, 81, 54], [50, 43, 110, 119, 80, 81, 46]],
    "bs-postcard": [[1488693338], [21, 35, 139, 125, 80, 78, 100], [93, 57, 125, 89, 109, 73, 14, 0, 511, 76, 5], [75, 50, 85, 110, 80, 80, 9, 0, 511, 76, 5], [35, 57, 71, 67, 53, 62, 5, 0, 511, 76, 5], [35, 71, 71, 81, 53, 76, 5, 0, 511, 76, 5], [35, 86, 71, 96, 53, 91, 5, 0, 511, 76, 5]],
    "bs-postcard-heart": [[2156779116], [21, 35, 139, 125, 81, 78, 100], [86, 57, 125, 96, 105, 74, 19, 0, 511, 76, 5], [71, 50, 81, 110, 76, 80, 9, 0, 511, 76, 5], [35, 57, 67, 67, 51, 62, 4, 0, 511, 76, 5], [35, 86, 67, 96, 51, 91, 4, 0, 511, 76, 5], [35, 71, 67, 81, 51, 76, 4, 0, 511, 76, 5]],
    "bs-projector": [[3486504090], [21, 50, 139, 110, 80, 79, 100], [100, 64, 125, 89, 112, 76, 11, 0, 511, 76, 3], [35, 64, 74, 74, 55, 69, 8, 0, 511, 76, 3], [35, 79, 74, 89, 55, 84, 8, 0, 511, 76, 3]],
    "bs-question-circle": [[1981711594], [21, 21, 139, 139, 80, 78, 100], [59, 46, 101, 93, 82, 66, 21, 0, 511, 76, 5], [70, 97, 88, 114, 79, 105, 5, 0, 511, 76, 5]],
    "bs-question-diamond": [[2887640010], [21, 21, 139, 139, 80, 78, 100], [70, 97, 88, 114, 79, 105, 5, 0, 511, 76, 3]],
    "bs-question-octagon": [[3835493732], [21, 21, 139, 139, 80, 78, 100], [59, 46, 101, 93, 82, 66, 21, 0, 511, 76, 5], [70, 97, 88, 114, 79, 105, 5, 0, 511, 76, 5]],
    "bs-question-square": [[2445682928], [21, 21, 139, 139, 80, 78, 100], [59, 46, 101, 93, 82, 66, 19, 0, 511, 76, 5], [70, 97, 88, 114, 79, 105, 4, 0, 511, 76, 5]],
    "bs-r-circle": [[3817943480], [21, 21, 139, 139, 81, 79, 100], [61, 50, 107, 110, 82, 78, 35, 0, 511, 76, 7]],
    "bs-r-square": [[2350402766], [21, 21, 139, 139, 81, 79, 100], [61, 50, 107, 110, 82, 78, 31, 0, 511, 76, 9]],
    "bs-record-btn": [[4155551554], [21, 35, 139, 125, 80, 80, 100], [57, 57, 103, 103, 80, 80, 34, 0, 511, 76, 9]],
    "bs-record-circle": [[4049156956], [21, 21, 139, 139, 80, 80, 100], [57, 57, 103, 103, 80, 80, 35, 0, 511, 76, 9]],
    "bs-rewind-btn": [[278890252], [21, 35, 139, 125, 81, 80, 100], [46, 57, 110, 103, 83, 80, 37, 0, 511, 76, 9]],
    "bs-router": [[4074599032], [21, 28, 139, 123, 80, 87, 99], [75, 57, 85, 69, 80, 63, 1], [35, 93, 46, 103, 40, 98, 1, 0, 511, 76, 4], [114, 93, 125, 103, 120, 98, 1, 0, 511, 76, 4], [71, 93, 81, 103, 76, 98, 1, 0, 511, 76, 5], [86, 93, 96, 103, 91, 98, 1, 0, 511, 76, 5], [100, 93, 110, 103, 105, 98, 1, 0, 511, 76, 5]],
    "bs-rss": [[1661680844], [21, 21, 139, 139, 79, 81, 100], [39, 97, 63, 121, 51, 109, 6, 0, 511, 76, 5]],
    "bs-search-heart": [[2761662384], [21, 21, 139, 139, 78, 77, 100], [46, 50, 92, 92, 69, 68, 30, 0, 511, 76, 5]],
    "bs-shield-lock": [[1577353356], [28, 21, 132, 139, 80, 75, 100], [68, 57, 92, 99, 80, 76, 18, 0, 511, 76, 9]],
    "bs-sign-dead-end": [[1363146540], [21, 21, 139, 139, 79, 81, 100], [55, 64, 105, 81, 79, 73, 14, 0, 511, 76, 5], [61, 86, 100, 103, 80, 94, 11, 0, 511, 76, 4]],
    "bs-sign-do-not-enter": [[2608221980], [21, 21, 139, 139, 80, 80, 100], [43, 71, 117, 89, 80, 80, 22, 0, 511, 76, 5], [51, 93, 110, 110, 80, 101, 11, 0, 511, 76, 5], [76, 50, 115, 67, 94, 58, 6, 0, 511, 76, 3], [47, 50, 74, 67, 60, 58, 5, 0, 511, 76, 3]],
    "bs-skip-end-btn": [[4206102452], [21, 35, 139, 125, 80, 80, 100], [64, 57, 99, 103, 81, 80, 28, 0, 511, 76, 9]],
    "bs-skip-end-circle": [[2744603838], [21, 21, 139, 139, 80, 80, 100], [64, 57, 99, 103, 81, 80, 29, 0, 511, 76, 9]],
    "bs-skip-start-btn": [[2276068580], [21, 35, 139, 125, 81, 80, 100], [64, 57, 99, 103, 82, 80, 28, 0, 511, 76, 9]],
    "bs-skip-start-circle": [[4152541766], [21, 21, 139, 139, 81, 80, 100], [64, 57, 99, 103, 82, 80, 29, 0, 511, 76, 9]],
    "bs-slash-circle": [[1708579432], [21, 21, 139, 139, 80, 80, 100], [53, 53, 107, 107, 80, 80, 16, 0, 511, 76, 8]],
    "bs-slash-square": [[2701312340], [21, 21, 139, 139, 80, 80, 100], [53, 53, 107, 107, 80, 80, 14, 0, 511, 76, 9]],
    "bs-speaker": [[4273370212], [35, 21, 125, 139, 80, 82, 100], [53, 71, 107, 125, 80, 98, 32, 0, 511, 76, 4], [64, 35, 96, 67, 80, 51, 12, 0, 511, 76, 5]],
    "bs-stop-btn": [[1662971794], [21, 35, 139, 125, 80, 80, 100], [57, 57, 103, 103, 80, 80, 38, 0, 511, 76, 9]],
    "bs-stoplights": [[3659497542], [35, 21, 125, 132, 80, 75, 100], [68, 35, 92, 60, 80, 48, 9, 0, 511, 76, 4], [68, 64, 92, 89, 80, 76, 9, 0, 511, 76, 5], [68, 93, 92, 117, 80, 105, 9, 0, 511, 76, 5]],
    "bs-suitcase": [[1126933048], [43, 21, 117, 139, 80, 83, 100], [75, 57, 85, 117, 80, 87, 11, 0, 511, 76, 5]],
    "bs-sunrise": [[2542639400], [21, 64, 139, 115, 80, 95, 69], [64, 28, 96, 62, 80, 44, 11], [21, 89, 46, 101, 33, 95, 5], [114, 89, 139, 101, 127, 95, 5], [103, 51, 123, 73, 113, 62, 5], [37, 51, 57, 73, 47, 62, 5]],
    "bs-sunset": [[2480435532], [21, 64, 139, 115, 80, 95, 69], [64, 28, 96, 62, 80, 46, 12], [21, 89, 46, 101, 33, 95, 5], [114, 89, 139, 101, 127, 95, 5], [103, 51, 123, 73, 113, 62, 5], [37, 51, 57, 73, 47, 62, 5]],
    "bs-tablet": [[287947802], [35, 21, 125, 139, 80, 82, 100], [71, 107, 89, 125, 80, 116, 6, 0, 511, 76, 5]],
    "bs-tablet-landscape": [[380641610], [21, 35, 139, 125, 82, 80, 100], [107, 71, 125, 89, 116, 80, 6, 0, 511, 76, 5]],
    "bs-taxi-front": [[3119429882], [21, 28, 139, 132, 80, 82, 100], [57, 86, 103, 103, 80, 94, 10, 0, 511, 76, 5]],
    "bs-telephone-forward": [[1909655366], [21, 21, 139, 141, 74, 87, 86], [86, 25, 139, 72, 117, 49, 14]],
    "bs-telephone-inbound": [[1898471600], [21, 21, 139, 141, 74, 87, 85], [93, 21, 139, 69, 112, 49, 15]],
    "bs-telephone-minus": [[86324086], [21, 21, 139, 141, 74, 87, 95], [93, 43, 132, 54, 112, 49, 5]],
    "bs-telephone-outbound": [[4190878216], [21, 21, 139, 141, 74, 87, 85], [93, 21, 139, 69, 119, 41, 15]],
    "bs-telephone-plus": [[3124964360], [21, 21, 139, 141, 74, 87, 91], [93, 28, 132, 69, 112, 49, 9]],
    "bs-telephone-x": [[1252698762], [21, 21, 139, 141, 74, 87, 90], [100, 32, 132, 65, 116, 49, 10]],
    "bs-terminal": [[2417358800], [21, 28, 139, 132, 77, 79, 100], [64, 82, 96, 92, 80, 87, 6, 0, 511, 76, 4]],
    "bs-ticket-detailed": [[2036090852], [21, 43, 139, 117, 80, 80, 100], [50, 71, 110, 89, 80, 80, 19, 0, 511, 76, 5], [50, 57, 110, 67, 80, 62, 10, 0, 511, 76, 5], [50, 93, 110, 103, 80, 98, 10, 0, 511, 76, 5]],
    "bs-train-freight-front": [[1620770174], [28, 21, 132, 139, 80, 80, 100], [64, 35, 96, 46, 80, 40, 4, 0, 511, 76, 3], [43, 93, 53, 103, 48, 98, 1, 0, 511, 76, 3], [107, 93, 117, 103, 112, 98, 1, 0, 511, 76, 3]],
    "bs-train-front": [[676801472], [28, 22, 132, 139, 80, 82, 100], [43, 50, 117, 89, 80, 69, 29, 0, 511, 76, 3]],
    "bs-train-lightrail-front": [[2271253618], [28, 21, 132, 139, 80, 85, 100], [57, 114, 74, 125, 66, 120, 2, 0, 511, 76, 3], [86, 114, 103, 125, 94, 120, 2, 0, 511, 76, 3]],
    "bs-trash3": [[1277225534], [28, 21, 132, 139, 80, 81, 100], [75, 53, 85, 125, 80, 89, 11, 0, 511, 76, 5]],
    "bs-truck-front": [[1669894278], [28, 21, 132, 139, 80, 79, 100], [64, 93, 96, 110, 80, 102, 7, 0, 511, 76, 5]],
    "bs-tv": [[1338358856], [21, 35, 139, 112, 80, 74, 92], [39, 114, 121, 126, 80, 120, 8]],
    "bs-usb-c": [[3361376094], [21, 57, 139, 103, 80, 80, 100], [43, 75, 117, 85, 80, 80, 22, 0, 511, 76, 7]],
    "bs-usb-micro": [[515500370], [21, 50, 139, 110, 80, 81, 100], [50, 71, 110, 89, 80, 80, 28, 0, 511, 76, 9]],
    "bs-usb-mini": [[777048172], [21, 43, 139, 117, 80, 84, 100], [43, 79, 117, 96, 80, 87, 29, 0, 511, 76, 7]],
    "bs-volume-down": [[1469531430], [43, 46, 89, 115, 69, 81, 83], [93, 56, 110, 106, 102, 81, 17]],
    "bs-volume-mute": [[2505968138], [28, 46, 74, 115, 54, 81, 72], [86, 61, 125, 101, 105, 81, 28]],
    "bs-x-circle": [[219547858], [21, 21, 139, 139, 80, 80, 100], [53, 53, 107, 107, 80, 80, 26, 0, 511, 76, 8]],
    "bs-x-octagon": [[2929746816], [21, 21, 139, 139, 80, 80, 100], [53, 53, 107, 107, 80, 80, 25, 0, 511, 76, 8]],
    "bs-x-square": [[979466526], [21, 21, 139, 139, 80, 80, 100], [53, 53, 107, 107, 80, 80, 23, 0, 511, 76, 9]],
    "ip-abnormal": [[2420040326], [35, 26, 134, 136, 86, 87, 88], [55, 50, 98, 64, 76, 57, 8], [55, 67, 79, 81, 67, 74, 4]],
    "ip-acceleration": [[1234854460], [26, 50, 134, 124, 75, 83, 70], [86, 28, 132, 62, 111, 47, 20], [98, 100, 129, 114, 114, 107, 6], [81, 117, 103, 131, 92, 124, 4]],
    "ip-activity-source": [[1304567852], [31, 28, 129, 62, 80, 45, 34], [31, 64, 129, 98, 80, 81, 34], [31, 100, 129, 133, 80, 117, 33]],
    "ip-add": [[2718215120], [31, 31, 129, 129, 80, 80, 100], [55, 55, 105, 105, 80, 80, 20, 0, 511, 85, 9]],
    "ip-add-item": [[792159767], [31, 74, 129, 131, 80, 109, 68], [31, 31, 46, 74, 38, 52, 7], [114, 31, 129, 74, 122, 52, 7], [64, 59, 79, 74, 72, 67, 2], [81, 59, 96, 74, 88, 67, 2], [47, 59, 62, 74, 55, 66, 2], [98, 59, 113, 74, 105, 66, 2], [64, 31, 79, 45, 72, 38, 2], [81, 31, 96, 45, 88, 38, 2], [47, 31, 62, 45, 55, 38, 2], [98, 31, 113, 45, 105, 38, 2]],
    "ip-add-mode": [[723672289], [26, 26, 134, 134, 80, 80, 100], [57, 57, 103, 103, 80, 80, 18, 0, 511, 85, 7]],
    "ip-add-music": [[3350422202], [26, 26, 134, 136, 71, 72, 60], [64, 57, 105, 105, 80, 81, 26], [93, 93, 129, 131, 111, 112, 14]],
    "ip-add-one": [[3623339802], [26, 26, 134, 134, 80, 80, 100], [55, 55, 105, 105, 80, 80, 21, 0, 511, 85, 5]],
    "ip-add-print": [[1648385303], [31, 31, 129, 134, 80, 75, 100], [64, 69, 96, 101, 80, 85, 9, 0, 511, 85, 7]],
    "ip-add-subset": [[4218397427], [40, 83, 129, 131, 89, 106, 68], [31, 31, 60, 78, 43, 55, 14], [76, 31, 105, 78, 93, 55, 14], [61, 31, 75, 45, 68, 38, 3], [61, 64, 75, 78, 68, 71, 3]],
    "ip-add-user": [[2335879787], [31, 26, 129, 136, 80, 75, 86], [62, 98, 98, 136, 80, 117, 14]],
    "ip-add-web": [[1689281694], [26, 35, 134, 127, 78, 76, 100], [55, 50, 67, 62, 61, 56, 2, 0, 511, 85, 3]],
    "ip-address-book": [[2740104059], [31, 26, 125, 136, 79, 81, 72], [55, 47, 105, 114, 80, 81, 28], [31, 74, 53, 86, 42, 80, 4, 0, 0, 0, 3]],
    "ip-adjustment": [[3084058967], [28, 28, 132, 132, 79, 80, 100], [81, 95, 113, 108, 97, 102, 5, 0, 511, 85, 4]],
    "ip-agreement": [[433226330], [35, 26, 125, 136, 78, 75, 84], [55, 83, 105, 112, 77, 99, 16]],
    "ip-air-conditioning": [[3747884319], [26, 35, 134, 126, 81, 70, 94], [55, 102, 67, 121, 61, 112, 3], [93, 102, 105, 121, 99, 112, 3], [74, 98, 86, 125, 80, 111, 5, 0, 0, 0, 3], [93, 50, 115, 62, 104, 56, 4, 0, 0, 0, 3]],
    "ip-airplane-window-one": [[2458461007], [40, 29, 131, 121, 93, 88, 60], [31, 26, 67, 88, 49, 57, 33], [67, 122, 98, 136, 83, 129, 6]],
    "ip-airpods": [[4265843789], [26, 26, 79, 136, 57, 74, 50], [81, 26, 134, 136, 103, 74, 50]],
    "ip-alarm": [[2546792981], [30, 52, 132, 129, 80, 95, 90], [45, 39, 62, 58, 54, 48, 4], [98, 39, 115, 58, 106, 48, 4], [74, 28, 86, 50, 80, 39, 3]],
    "ip-align-bottom": [[2503249940], [57, 31, 103, 112, 80, 71, 75], [31, 117, 129, 131, 80, 124, 25]],
    "ip-align-bottom-two": [[2199569375], [67, 35, 93, 126, 80, 81, 41], [33, 55, 60, 126, 46, 90, 33], [100, 69, 127, 126, 114, 98, 26]],
    "ip-align-horizontal-center-two": [[1478043897], [67, 35, 93, 126, 80, 81, 41], [33, 45, 60, 117, 47, 81, 33], [100, 52, 127, 110, 114, 81, 26]],
    "ip-align-left": [[1649408557], [51, 57, 131, 105, 91, 81, 79], [32, 31, 44, 131, 38, 81, 21]],
    "ip-align-left-one": [[610476225], [55, 102, 129, 131, 92, 117, 34], [55, 67, 115, 95, 85, 81, 27], [55, 31, 105, 59, 80, 45, 22], [31, 31, 43, 131, 37, 81, 17]],
    "ip-align-left-two": [[2476933007], [35, 67, 125, 95, 80, 81, 41], [35, 33, 105, 62, 70, 47, 33], [35, 100, 91, 129, 63, 114, 26]],
    "ip-align-right": [[4050896267], [31, 57, 110, 105, 70, 81, 78], [117, 31, 129, 131, 123, 81, 22]],
    "ip-align-right-one": [[1673223491], [31, 102, 105, 131, 68, 117, 34], [45, 67, 105, 95, 75, 81, 27], [55, 31, 105, 59, 80, 45, 22], [117, 31, 129, 131, 123, 81, 17]],
    "ip-align-right-two": [[3692006130], [35, 67, 125, 95, 80, 81, 41], [55, 33, 125, 62, 90, 47, 33], [69, 100, 125, 129, 97, 114, 26]],
    "ip-align-text-both-one": [[1329698053], [31, 31, 129, 129, 80, 80, 100], [50, 52, 110, 65, 80, 58, 12, 0, 511, 85, 8], [50, 95, 110, 108, 80, 102, 12, 0, 511, 85, 8], [50, 74, 110, 86, 80, 80, 11, 0, 511, 85, 8]],
    "ip-align-text-bottom-one": [[691395292], [31, 31, 129, 129, 79, 83, 100], [50, 81, 110, 93, 80, 87, 13, 0, 511, 85, 6], [50, 98, 93, 110, 72, 104, 9, 0, 511, 85, 6]],
    "ip-align-text-center-one": [[2819373592], [31, 31, 129, 129, 80, 80, 100], [50, 52, 110, 65, 80, 58, 12, 0, 511, 85, 8], [50, 95, 110, 108, 80, 102, 12, 0, 511, 85, 8], [59, 74, 101, 86, 80, 80, 8, 0, 511, 85, 9]],
    "ip-align-text-left-one": [[1073898378], [31, 31, 129, 129, 79, 80, 100], [50, 52, 110, 65, 80, 58, 13, 0, 511, 85, 8], [50, 95, 105, 108, 78, 102, 11, 0, 511, 85, 8], [50, 74, 91, 86, 71, 80, 8, 0, 511, 85, 8]],
    "ip-align-text-middle-one": [[2888378894], [31, 31, 129, 129, 79, 79, 100], [50, 64, 110, 77, 80, 70, 14, 0, 511, 85, 5], [50, 81, 91, 93, 70, 87, 9, 0, 511, 85, 5]],
    "ip-align-text-right-one": [[2562192001], [31, 31, 129, 129, 81, 80, 100], [50, 52, 110, 65, 80, 58, 13, 0, 511, 85, 8], [55, 95, 110, 108, 82, 102, 11, 0, 511, 85, 8], [69, 74, 110, 86, 90, 80, 8, 0, 511, 85, 8]],
    "ip-align-text-top-one": [[1712754699], [31, 31, 129, 129, 79, 75, 100], [50, 47, 110, 60, 80, 54, 14, 0, 511, 85, 5], [50, 64, 91, 77, 70, 70, 9, 0, 511, 85, 5]],
    "ip-align-top": [[630004783], [57, 51, 103, 132, 80, 92, 75], [31, 32, 129, 46, 80, 39, 25]],
    "ip-align-top-two": [[1871317172], [67, 35, 93, 126, 80, 81, 41], [33, 35, 60, 107, 47, 71, 33], [100, 35, 127, 93, 114, 64, 26]],
    "ip-align-vertical-center-two": [[2334426454], [35, 67, 125, 95, 80, 81, 41], [45, 33, 115, 62, 80, 47, 33], [52, 100, 108, 129, 80, 114, 26]],
    "ip-alignment-bottom-center": [[906760546], [31, 31, 129, 129, 80, 84, 100], [74, 74, 86, 115, 80, 94, 9, 0, 511, 85, 3], [88, 83, 101, 115, 94, 99, 7, 0, 511, 85, 3], [59, 93, 72, 115, 66, 104, 5, 0, 511, 85, 3]],
    "ip-alignment-bottom-left": [[1362831268], [31, 31, 129, 129, 77, 84, 100], [74, 83, 86, 115, 80, 99, 7, 0, 511, 85, 3]],
    "ip-alignment-bottom-right": [[2815848439], [31, 31, 129, 129, 83, 84, 100], [74, 93, 86, 115, 80, 104, 4, 0, 511, 85, 3]],
    "ip-alignment-horizontal-bottom": [[2626977529], [31, 31, 129, 129, 80, 83, 100], [64, 74, 96, 86, 80, 80, 7, 0, 511, 85, 3]],
    "ip-alignment-horizontal-center": [[3532907035], [31, 31, 129, 129, 80, 80, 100], [59, 74, 101, 86, 80, 80, 9, 0, 511, 85, 3], [64, 59, 96, 72, 80, 66, 7, 0, 511, 85, 3], [69, 88, 91, 101, 80, 94, 5, 0, 511, 85, 3]],
    "ip-alignment-horizontal-top": [[1259331494], [31, 31, 129, 129, 80, 77, 100], [69, 74, 91, 86, 80, 80, 4, 0, 511, 85, 3]],
    "ip-alignment-left-bottom": [[1071844998], [31, 31, 129, 129, 76, 83, 100], [45, 74, 77, 86, 61, 80, 7, 0, 511, 85, 3]],
    "ip-alignment-left-center": [[3583275824], [31, 31, 129, 129, 76, 80, 100], [45, 74, 86, 86, 66, 80, 9, 0, 511, 85, 3], [45, 59, 77, 72, 61, 66, 7, 0, 511, 85, 3], [45, 88, 67, 101, 56, 94, 5, 0, 511, 85, 3]],
    "ip-alignment-left-top": [[3583567149], [31, 31, 129, 129, 76, 77, 100], [45, 74, 67, 86, 56, 80, 4, 0, 511, 85, 3]],
    "ip-alignment-right-bottom": [[1210077836], [31, 31, 129, 129, 84, 83, 100], [83, 74, 115, 86, 99, 80, 7, 0, 511, 85, 3]],
    "ip-alignment-right-center": [[2739407174], [31, 31, 129, 129, 84, 80, 100], [74, 74, 115, 86, 94, 80, 9, 0, 511, 85, 3], [83, 59, 115, 72, 99, 66, 7, 0, 511, 85, 3], [93, 88, 115, 101, 104, 94, 5, 0, 511, 85, 3]],
    "ip-alignment-right-top": [[4264799483], [31, 31, 129, 129, 84, 77, 100], [93, 74, 115, 86, 104, 80, 4, 0, 511, 85, 3]],
    "ip-alignment-top-center": [[3117453688], [31, 31, 129, 129, 80, 76, 100], [74, 45, 86, 86, 80, 66, 9, 0, 511, 85, 3], [88, 45, 101, 77, 94, 61, 7, 0, 511, 85, 3], [59, 45, 72, 67, 66, 56, 5, 0, 511, 85, 3]],
    "ip-alignment-top-left": [[200516942], [31, 31, 129, 129, 77, 76, 100], [74, 45, 86, 77, 80, 61, 7, 0, 511, 85, 3]],
    "ip-alignment-vertical-center": [[1327737537], [31, 31, 129, 129, 80, 80, 100], [74, 59, 86, 101, 80, 80, 9, 0, 511, 85, 3], [88, 64, 101, 96, 94, 80, 7, 0, 511, 85, 3], [59, 69, 72, 91, 66, 80, 5, 0, 511, 85, 3]],
    "ip-alignment-vertical-left": [[2307039543], [31, 31, 129, 129, 77, 80, 100], [74, 64, 86, 96, 80, 80, 7, 0, 511, 85, 3]],
    "ip-alignment-vertical-right": [[4229798632], [31, 31, 129, 129, 83, 80, 100], [74, 69, 86, 91, 80, 80, 4, 0, 511, 85, 3]],
    "ip-all-application": [[2161583642], [83, 83, 129, 131, 106, 107, 25], [31, 83, 77, 131, 54, 107, 25], [31, 31, 77, 78, 54, 55, 25], [83, 31, 129, 78, 106, 55, 25]],
    "ip-ambulance": [[2673847957], [26, 38, 134, 122, 75, 82, 100], [45, 52, 77, 84, 61, 68, 11, 0, 0, 0, 3]],
    "ip-analysis": [[573330802], [26, 28, 134, 132, 81, 75, 100], [57, 43, 120, 55, 88, 49, 9, 0, 511, 85, 3], [40, 43, 55, 55, 48, 49, 2, 0, 511, 85, 3]],
    "ip-angry-face": [[588184490], [26, 26, 134, 134, 80, 82, 100], [52, 62, 74, 79, 63, 71, 5, 0, 511, 85, 7], [86, 62, 108, 79, 97, 71, 5, 0, 511, 85, 7]],
    "ip-anguished-face": [[4007766171], [26, 26, 134, 134, 80, 83, 100], [57, 59, 70, 74, 63, 67, 3, 0, 511, 85, 8], [90, 59, 103, 74, 97, 67, 3, 0, 511, 85, 8]],
    "ip-announcement": [[3453292953], [26, 33, 134, 127, 78, 85, 100], [45, 74, 101, 86, 73, 80, 12, 0, 511, 85, 8], [45, 93, 77, 105, 61, 99, 6, 0, 511, 85, 8]],
    "ip-anti-corrosion": [[2167159996], [26, 59, 134, 131, 80, 101, 94], [74, 35, 89, 52, 81, 44, 3], [98, 50, 110, 64, 104, 57, 2], [59, 50, 69, 62, 64, 56, 1]],
    "ip-aperture-priority": [[1781180487], [26, 31, 134, 129, 80, 82, 100], [57, 64, 103, 110, 80, 90, 21, 0, 511, 85, 7]],
    "ip-applet-closed": [[65804328], [62, 62, 98, 100, 80, 81, 35], [31, 95, 65, 131, 48, 113, 16], [95, 95, 129, 131, 112, 113, 16], [31, 31, 65, 66, 48, 49, 16], [95, 31, 129, 66, 112, 49, 16]],
    "ip-application-two": [[4136464981], [33, 83, 77, 129, 55, 106, 25], [83, 83, 127, 129, 105, 106, 25], [33, 33, 77, 78, 55, 56, 25], [83, 33, 127, 78, 105, 56, 25], [33, 83, 77, 127, 55, 105, 25, 0, 0, 0, 7]],
    "ip-appointment": [[2167935304], [26, 76, 132, 133, 89, 103, 67], [57, 26, 103, 74, 80, 50, 33]],
    "ip-arithmetic-buttons": [[4040789770], [26, 26, 134, 134, 80, 81, 100], [43, 91, 69, 117, 56, 104, 7, 0, 511, 85, 5], [88, 50, 120, 62, 104, 56, 4, 0, 511, 85, 3], [88, 105, 120, 117, 104, 111, 4, 0, 511, 85, 3], [88, 91, 120, 103, 104, 97, 4, 0, 511, 85, 3]],
    "ip-arrow-keys": [[1281942289], [26, 26, 134, 134, 80, 87, 100], [64, 40, 96, 72, 80, 55, 8, 0, 511, 85, 3], [40, 88, 72, 120, 55, 104, 8, 0, 511, 85, 3], [88, 88, 120, 120, 105, 104, 8, 0, 511, 85, 3]],
    "ip-asterisk": [[1563649239], [26, 26, 134, 134, 80, 80, 100], [52, 55, 108, 105, 80, 80, 29, 0, 511, 85, 3]],
    "ip-asterisk-key": [[2411372538], [31, 31, 129, 129, 80, 80, 100], [58, 55, 102, 105, 80, 80, 26, 0, 511, 85, 9]],
    "ip-astonished-face": [[3152685258], [26, 26, 134, 134, 80, 82, 100], [57, 59, 70, 74, 63, 67, 3, 0, 511, 85, 3], [90, 59, 103, 74, 97, 67, 3, 0, 511, 85, 3]],
    "ip-attention": [[3807196860], [26, 26, 134, 134, 80, 80, 100], [74, 45, 86, 96, 80, 71, 12, 0, 511, 85, 3], [73, 98, 87, 113, 80, 105, 3, 0, 511, 85, 3]],
    "ip-baby": [[2437333741], [21, 26, 139, 133, 80, 79, 100], [61, 92, 99, 109, 80, 101, 9, 0, 511, 85, 4], [57, 65, 71, 84, 64, 74, 4, 0, 511, 85, 9], [89, 65, 103, 84, 96, 74, 4, 0, 511, 85, 9]],
    "ip-baby-one": [[528541345], [28, 23, 132, 134, 80, 83, 100], [62, 23, 98, 60, 80, 42, 21, 0, 0, 0, 3]],
    "ip-baby-taste": [[1902111364], [26, 26, 134, 134, 80, 84, 100], [57, 62, 70, 84, 63, 73, 4, 0, 511, 85, 4], [86, 67, 108, 79, 97, 73, 4, 0, 511, 85, 3]],
    "ip-backpack": [[1793279582], [28, 26, 132, 134, 80, 82, 100], [57, 71, 103, 93, 82, 79, 11, 0, 511, 85, 3]],
    "ip-bad-two": [[2102228385], [59, 28, 135, 133, 94, 72, 75], [26, 28, 58, 100, 43, 65, 25]],
    "ip-badge": [[1291131634], [35, 40, 120, 126, 72, 89, 79], [98, 31, 129, 64, 114, 47, 21]],
    "ip-badminton": [[2500771578], [31, 26, 129, 134, 80, 89, 100], [55, 26, 105, 60, 80, 45, 21, 0, 0, 0, 3]],
    "ip-bank-card": [[3620720611], [26, 35, 134, 125, 81, 78, 100], [81, 93, 115, 105, 98, 99, 6, 0, 511, 85, 8]],
    "ip-bank-card-one": [[3794837945], [26, 33, 134, 127, 78, 82, 100], [43, 98, 74, 110, 59, 104, 5, 0, 511, 85, 3], [76, 98, 93, 110, 85, 104, 3, 0, 511, 85, 3]],
    "ip-bank-card-two": [[1395913244], [26, 35, 134, 125, 79, 78, 100], [45, 86, 62, 98, 54, 92, 3, 0, 511, 85, 3], [64, 86, 81, 98, 73, 92, 3, 0, 511, 85, 3], [83, 86, 101, 98, 92, 92, 3, 0, 511, 85, 3]],
    "ip-bank-transfer": [[4212543062], [26, 40, 134, 120, 81, 79, 100], [86, 86, 117, 98, 102, 92, 6, 0, 511, 85, 6]],
    "ip-barbecue": [[3394915862], [83, 26, 115, 136, 99, 75, 50], [45, 26, 77, 136, 61, 75, 50]],
    "ip-basketball-clothes": [[3440200187], [31, 26, 129, 134, 80, 86, 100], [81, 74, 108, 115, 95, 94, 17, 0, 511, 85, 3], [52, 74, 79, 115, 67, 95, 15, 0, 511, 85, 3]],
    "ip-battery-failure": [[1971955417], [50, 26, 110, 134, 80, 81, 100], [64, 59, 96, 115, 81, 82, 22, 0, 511, 85, 3]],
    "ip-battery-full": [[760875692], [26, 50, 134, 110, 78, 80, 100], [47, 67, 60, 93, 54, 80, 7, 0, 511, 85, 3], [62, 67, 74, 93, 68, 80, 6, 0, 511, 85, 3]],
    "ip-battery-storage": [[1074820796], [50, 26, 110, 134, 80, 82, 100], [64, 59, 96, 115, 80, 87, 22, 0, 511, 85, 3]],
    "ip-battery-tips": [[2469963352], [50, 26, 110, 134, 80, 81, 100], [74, 59, 86, 96, 80, 78, 10, 0, 511, 85, 3], [74, 98, 86, 110, 80, 104, 3, 0, 511, 85, 3]],
    "ip-battery-working": [[1768199268], [26, 50, 134, 110, 76, 80, 100], [47, 67, 60, 93, 54, 80, 8, 0, 511, 85, 3], [62, 67, 74, 93, 68, 80, 7, 0, 511, 85, 3]],
    "ip-battery-working-one": [[760205383], [26, 50, 134, 110, 78, 80, 100], [47, 67, 60, 93, 54, 80, 7, 0, 511, 85, 3], [62, 67, 74, 93, 68, 80, 6, 0, 511, 85, 3]],
    "ip-bear": [[2014885685], [28, 28, 132, 132, 80, 78, 100], [64, 76, 96, 112, 80, 96, 14, 0, 511, 85, 3], [64, 62, 77, 74, 70, 68, 2, 0, 511, 85, 3], [83, 62, 96, 74, 90, 68, 2, 0, 511, 85, 3]],
    "ip-beauty-instrument": [[579637461], [38, 26, 122, 134, 80, 74, 100], [57, 45, 101, 58, 79, 51, 10, 0, 511, 85, 6]],
    "ip-bedside": [[2800251201], [26, 40, 134, 139, 80, 90, 100], [69, 74, 91, 86, 80, 80, 4, 0, 511, 85, 3]],
    "ip-bedside-two": [[733196367], [26, 21, 134, 139, 80, 85, 100], [69, 74, 91, 86, 80, 80, 3, 0, 511, 85, 3]],
    "ip-bill": [[765306418], [40, 26, 120, 134, 80, 80, 100], [59, 88, 101, 101, 80, 94, 9, 0, 511, 85, 7], [59, 69, 101, 81, 80, 75, 8, 0, 511, 85, 7], [59, 50, 101, 62, 80, 56, 8, 0, 511, 85, 7]],
    "ip-bird": [[4270616086], [26, 43, 135, 117, 84, 78, 100], [50, 64, 62, 77, 56, 70, 3, 0, 511, 85, 3]],
    "ip-blackboard": [[2510062010], [26, 33, 134, 127, 79, 72, 100], [55, 62, 96, 74, 75, 68, 8, 0, 511, 85, 3], [55, 76, 81, 89, 68, 83, 5, 0, 511, 85, 3]],
    "ip-blocks-and-arrows": [[2723081881], [31, 83, 77, 131, 54, 107, 27], [31, 31, 77, 78, 54, 55, 27], [83, 31, 129, 78, 106, 55, 27], [83, 83, 129, 131, 104, 104, 19], [31, 83, 77, 129, 54, 106, 26, 0, 0, 0, 7]],
    "ip-boiler": [[2066124179], [28, 31, 132, 129, 80, 78, 100], [57, 64, 103, 115, 80, 91, 23, 0, 0, 0, 3]],
    "ip-bolt-one": [[3583345504], [45, 26, 120, 134, 82, 80, 100], [69, 81, 91, 93, 80, 87, 6, 0, 511, 85, 4]],
    "ip-bookshelf": [[426138329], [28, 83, 132, 131, 80, 107, 50], [28, 31, 132, 78, 80, 54, 50]],
    "ip-bottle": [[3340627089], [45, 26, 115, 134, 79, 84, 100], [61, 79, 73, 115, 67, 97, 9, 0, 511, 85, 4]],
    "ip-bottle-three": [[1092116636], [52, 26, 108, 136, 80, 84, 78], [67, 71, 93, 114, 80, 93, 22]],
    "ip-bowl": [[4091355913], [31, 26, 129, 134, 81, 82, 100], [74, 26, 96, 72, 82, 47, 13, 0, 0, 0, 3], [45, 35, 67, 72, 54, 52, 11, 0, 0, 0, 3], [102, 35, 125, 72, 111, 52, 11, 0, 0, 0, 3]],
    "ip-bowl-one": [[1985236403], [33, 69, 127, 136, 80, 98, 86], [74, 28, 86, 64, 80, 46, 6], [45, 40, 58, 64, 51, 52, 4], [102, 40, 115, 64, 109, 52, 4]],
    "ip-box": [[2644551314], [31, 28, 129, 129, 80, 76, 100], [59, 74, 101, 86, 80, 80, 8, 0, 511, 85, 9]],
    "ip-boy-one": [[2219230800], [35, 26, 125, 134, 80, 80, 100], [57, 26, 103, 72, 80, 49, 35, 0, 0, 0, 3]],
    "ip-brake-pads": [[3830697325], [35, 26, 134, 126, 88, 73, 85], [64, 64, 96, 98, 80, 81, 15]],
    "ip-bread": [[421035768], [26, 64, 134, 126, 80, 97, 89], [74, 33, 86, 62, 80, 47, 4], [45, 38, 58, 62, 51, 50, 4], [102, 38, 115, 62, 109, 50, 4]],
    "ip-bread-machine": [[755131095], [33, 28, 127, 132, 80, 77, 100], [64, 76, 96, 108, 80, 92, 13, 0, 511, 85, 3], [64, 43, 96, 60, 80, 51, 7, 0, 0, 0, 3]],
    "ip-brightness": [[3447165649], [26, 24, 134, 137, 80, 81, 84], [106, 103, 125, 123, 115, 113, 4], [104, 38, 122, 58, 113, 48, 4], [40, 38, 58, 57, 49, 47, 4], [38, 104, 55, 123, 46, 114, 4], [74, 24, 86, 46, 80, 35, 5, 0, 0, 0, 3], [74, 115, 86, 135, 80, 125, 4, 0, 0, 0, 3]],
    "ip-bring-to-front": [[1891198031], [55, 55, 129, 131, 94, 95, 78], [79, 31, 101, 54, 91, 41, 5], [31, 31, 53, 54, 40, 41, 5], [31, 79, 53, 102, 40, 92, 5], [55, 31, 77, 45, 66, 38, 4], [31, 55, 43, 78, 37, 67, 3]],
    "ip-broadcast-radio": [[1224452844], [26, 26, 134, 134, 81, 81, 100], [79, 67, 115, 103, 97, 85, 15, 0, 511, 85, 8], [45, 88, 72, 101, 59, 94, 5, 0, 511, 85, 8], [45, 69, 72, 81, 58, 75, 4, 0, 511, 85, 8]],
    "ip-browser": [[1836669523], [31, 31, 129, 129, 79, 76, 100], [74, 45, 86, 57, 80, 51, 2, 0, 511, 85, 3]],
    "ip-bubble-chart": [[4005059352], [76, 28, 132, 86, 104, 57, 48], [28, 59, 74, 107, 51, 83, 32], [74, 93, 110, 131, 92, 112, 20]],
    "ip-bus": [[3074197122], [31, 31, 129, 131, 80, 75, 95], [50, 88, 67, 102, 59, 95, 3], [93, 88, 110, 102, 102, 95, 3]],
    "ip-bus-one": [[637535316], [35, 28, 125, 132, 80, 76, 100], [59, 47, 101, 60, 80, 54, 9, 0, 511, 85, 7]],
    "ip-bus-two": [[2462676109], [26, 26, 134, 134, 80, 79, 100], [62, 98, 98, 110, 80, 104, 5, 0, 511, 85, 3], [67, 55, 93, 67, 80, 61, 3, 0, 511, 85, 3], [40, 98, 58, 110, 49, 104, 2, 0, 511, 85, 3], [102, 98, 120, 110, 111, 104, 2, 0, 511, 85, 3]],
    "ip-buy": [[3377568524], [31, 31, 129, 129, 80, 82, 100], [55, 98, 105, 110, 80, 104, 11, 0, 511, 85, 8]],
    "ip-calculator": [[1076137120], [31, 26, 129, 134, 80, 78, 100], [47, 40, 113, 74, 80, 57, 25, 0, 511, 85, 3], [45, 83, 74, 113, 60, 98, 9, 0, 511, 85, 3], [83, 100, 115, 113, 99, 106, 5, 0, 511, 85, 3], [83, 86, 115, 98, 99, 92, 4, 0, 511, 85, 3]],
    "ip-calculator-one": [[2661546903], [35, 26, 125, 136, 80, 81, 58], [50, 43, 110, 78, 80, 61, 28], [74, 79, 86, 121, 80, 100, 5], [57, 79, 69, 121, 63, 100, 5], [91, 79, 103, 121, 97, 100, 5]],
    "ip-calendar": [[335902408], [28, 26, 132, 129, 80, 79, 100], [50, 79, 77, 91, 63, 85, 4, 0, 511, 85, 6], [83, 79, 110, 91, 97, 85, 4, 0, 511, 85, 6], [50, 98, 77, 110, 63, 104, 4, 0, 511, 85, 7], [83, 98, 110, 110, 97, 104, 4, 0, 511, 85, 7]],
    "ip-calendar-dot": [[3398738427], [26, 26, 134, 134, 80, 80, 100], [45, 102, 67, 115, 56, 109, 3, 0, 511, 85, 3], [69, 102, 91, 115, 80, 109, 3, 0, 511, 85, 3], [93, 102, 115, 115, 104, 109, 3, 0, 511, 85, 3], [69, 86, 91, 98, 80, 92, 3, 0, 511, 85, 3], [45, 86, 67, 98, 56, 92, 3, 0, 511, 85, 3], [93, 86, 115, 98, 104, 92, 3, 0, 511, 85, 3], [45, 69, 67, 81, 56, 75, 3, 0, 511, 85, 3], [69, 69, 91, 81, 80, 75, 3, 0, 511, 85, 3], [93, 69, 115, 81, 104, 75, 3, 0, 511, 85, 3]],
    "ip-calendar-thirty": [[708688984], [26, 26, 134, 134, 81, 81, 100], [83, 69, 115, 115, 99, 92, 17, 0, 511, 85, 7], [45, 69, 77, 115, 63, 92, 15, 0, 511, 85, 7]],
    "ip-calendar-thirty-two": [[4157706178], [26, 26, 134, 134, 81, 82, 100], [83, 64, 115, 110, 99, 87, 18, 0, 511, 85, 7], [45, 64, 77, 110, 63, 87, 16, 0, 511, 85, 7]],
    "ip-camera": [[3740481149], [26, 31, 134, 129, 80, 82, 100], [55, 62, 105, 113, 80, 87, 25, 0, 511, 85, 5]],
    "ip-camera-four": [[4149666356], [26, 40, 134, 126, 80, 76, 72], [59, 59, 101, 102, 80, 81, 28]],
    "ip-camera-three": [[2147097994], [31, 35, 129, 125, 82, 83, 100], [69, 64, 115, 110, 92, 87, 25, 0, 0, 0, 3]],
    "ip-camera-two": [[3959548292], [45, 26, 115, 134, 80, 77, 100], [74, 86, 86, 98, 80, 92, 2, 0, 0, 0, 3]],
    "ip-camp": [[1830087260], [26, 32, 134, 129, 80, 95, 88], [107, 31, 129, 59, 118, 45, 7], [31, 57, 48, 81, 39, 69, 5]],
    "ip-canned-fruit": [[2618371302], [35, 31, 125, 133, 80, 75, 92], [52, 74, 67, 110, 59, 92, 8]],
    "ip-car-battery": [[1458647021], [23, 31, 132, 129, 77, 77, 100], [91, 67, 117, 79, 104, 73, 5, 0, 511, 85, 3]],
    "ip-carousel": [[4001486603], [26, 38, 134, 117, 80, 78, 100], [64, 57, 96, 98, 80, 78, 19, 0, 511, 85, 7]],
    "ip-carousel-video": [[1167398545], [26, 33, 134, 127, 80, 80, 100], [69, 64, 96, 96, 80, 80, 10, 0, 511, 85, 9]],
    "ip-category-management": [[4151591490], [31, 31, 129, 131, 90, 86, 80], [31, 33, 77, 81, 52, 57, 20]],
    "ip-cattle": [[1180382255], [26, 26, 134, 134, 80, 73, 100], [62, 59, 74, 72, 68, 66, 2, 0, 511, 85, 4], [86, 59, 98, 72, 92, 66, 2, 0, 511, 85, 4]],
    "ip-caution": [[1777655696], [21, 28, 139, 132, 80, 94, 100], [74, 100, 86, 115, 80, 108, 3, 0, 511, 85, 3]],
    "ip-certificate": [[4246349142], [26, 31, 134, 131, 84, 81, 80], [45, 50, 115, 64, 80, 57, 12], [45, 67, 72, 81, 58, 74, 4], [45, 83, 67, 98, 56, 90, 3]],
    "ip-chafing-dish-one": [[3595345315], [31, 26, 129, 131, 80, 85, 93], [35, 43, 58, 57, 46, 50, 3], [102, 43, 125, 57, 114, 50, 3]],
    "ip-change-date-sort": [[1366284410], [31, 28, 129, 133, 80, 86, 66], [52, 28, 107, 86, 79, 58, 34]],
    "ip-charging-treasure": [[99961179], [31, 31, 130, 129, 81, 87, 100], [69, 45, 91, 58, 80, 51, 4, 0, 0, 0, 3]],
    "ip-chart-pie": [[1069893056], [26, 26, 134, 134, 84, 76, 100], [88, 28, 132, 72, 107, 53, 25, 0, 0, 0, 3]],
    "ip-chart-pie-one": [[711088192], [28, 28, 132, 132, 85, 85, 100], [88, 88, 129, 129, 108, 108, 27, 0, 0, 0, 3]],
    "ip-chart-ring": [[3582145171], [26, 26, 134, 136, 79, 82, 64], [55, 55, 105, 107, 80, 81, 36]],
    "ip-chart-stock": [[1428561460], [64, 26, 96, 126, 80, 76, 33], [31, 31, 62, 131, 47, 81, 33], [98, 31, 129, 131, 114, 81, 33]],
    "ip-check-one": [[2573974476], [26, 26, 134, 134, 81, 80, 100], [55, 59, 110, 101, 83, 81, 19, 0, 511, 85, 4]],
    "ip-checkbox": [[2092935285], [31, 31, 129, 129, 80, 80, 100], [55, 55, 105, 105, 80, 80, 31, 0, 511, 85, 9]],
    "ip-checklist": [[2392006197], [26, 40, 91, 74, 58, 57, 38], [26, 88, 91, 121, 59, 105, 37], [98, 40, 129, 74, 114, 57, 14], [95, 88, 134, 121, 115, 105, 11]],
    "ip-cheese": [[2288649614], [28, 29, 132, 129, 78, 83, 100], [57, 91, 74, 108, 66, 99, 4, 0, 511, 85, 3], [45, 76, 58, 89, 51, 82, 2, 0, 511, 85, 4], [76, 81, 89, 93, 82, 87, 2, 0, 511, 85, 3], [98, 93, 110, 105, 104, 99, 2, 0, 511, 85, 8]],
    "ip-chimney": [[2993880396], [26, 26, 134, 134, 81, 92, 100], [74, 26, 105, 48, 90, 37, 8, 0, 0, 0, 3]],
    "ip-chinese": [[647560463], [31, 31, 129, 129, 80, 80, 100], [50, 50, 110, 113, 80, 79, 36, 0, 511, 85, 5]],
    "ip-chinese-one": [[3597875937], [31, 31, 129, 129, 80, 80, 100], [47, 57, 113, 103, 79, 81, 33, 0, 511, 85, 5]],
    "ip-chopping-board": [[2369895251], [26, 35, 134, 125, 80, 80, 100], [45, 64, 58, 96, 51, 80, 8, 0, 511, 85, 4]],
    "ip-circle-five-line": [[3484494899], [64, 64, 96, 98, 80, 81, 15], [26, 102, 58, 136, 42, 119, 15], [102, 102, 134, 136, 118, 119, 15], [26, 26, 58, 59, 42, 43, 15], [102, 26, 134, 59, 118, 43, 15], [64, 35, 96, 50, 80, 43, 7], [64, 112, 96, 126, 80, 119, 7], [35, 64, 48, 98, 42, 81, 6], [112, 64, 125, 98, 118, 81, 6]],
    "ip-circle-left-down": [[2157820408], [26, 26, 134, 134, 79, 81, 100], [57, 57, 103, 103, 77, 83, 26, 0, 511, 85, 7]],
    "ip-circle-left-up": [[2162175939], [26, 26, 134, 134, 79, 79, 100], [57, 57, 103, 103, 77, 77, 26, 0, 511, 85, 7]],
    "ip-circle-right-down": [[2864318795], [26, 26, 134, 134, 81, 81, 100], [57, 57, 103, 103, 83, 83, 26, 0, 511, 85, 7]],
    "ip-circle-right-up": [[317594925], [26, 26, 134, 134, 81, 79, 100], [57, 57, 103, 103, 83, 77, 26, 0, 511, 85, 7]],
    "ip-circle-two-line": [[121434816], [35, 35, 96, 98, 56, 55, 32], [64, 64, 125, 126, 105, 106, 31], [26, 102, 58, 136, 42, 119, 19], [102, 26, 134, 59, 118, 43, 19]],
    "ip-circles-seven": [[1643392004], [64, 26, 96, 59, 80, 43, 14], [31, 83, 63, 117, 47, 100, 14], [97, 83, 129, 117, 113, 100, 14], [31, 45, 63, 78, 47, 62, 14], [64, 103, 96, 136, 80, 119, 14], [64, 64, 96, 98, 80, 81, 14], [97, 45, 129, 78, 113, 62, 14]],
    "ip-city": [[3223816334], [26, 26, 134, 129, 83, 83, 100], [74, 45, 86, 58, 80, 52, 2, 0, 511, 85, 5], [93, 45, 105, 58, 99, 52, 2, 0, 511, 85, 5], [93, 95, 105, 108, 99, 102, 2, 0, 511, 85, 5], [74, 62, 86, 74, 80, 68, 2, 0, 511, 85, 5], [93, 62, 105, 74, 99, 68, 2, 0, 511, 85, 5], [93, 79, 105, 91, 99, 85, 2, 0, 511, 85, 5]],
    "ip-city-one": [[1261547393], [26, 26, 134, 129, 83, 85, 100], [83, 71, 105, 84, 94, 78, 4, 0, 511, 85, 7], [83, 50, 105, 62, 94, 56, 4, 0, 511, 85, 7], [83, 93, 105, 105, 94, 99, 4, 0, 511, 85, 7]],
    "ip-click": [[145440148], [69, 69, 129, 131, 99, 99, 61], [40, 40, 66, 68, 53, 54, 8], [94, 40, 120, 68, 107, 54, 8], [40, 94, 66, 122, 53, 108, 8], [26, 74, 58, 88, 42, 81, 8], [74, 26, 86, 59, 80, 43, 7]],
    "ip-clock-tower": [[3618361360], [26, 26, 134, 136, 89, 91, 93], [52, 102, 74, 117, 63, 110, 4], [52, 86, 74, 100, 63, 93, 4], [93, 71, 110, 89, 102, 80, 4, 0, 511, 85, 5]],
    "ip-close-one": [[4288186446], [26, 26, 134, 134, 80, 80, 100], [60, 60, 100, 100, 80, 80, 22, 0, 511, 85, 9]],
    "ip-cloud-storage": [[1994177335], [26, 28, 134, 129, 81, 80, 100], [52, 43, 108, 84, 80, 66, 22, 0, 0, 0, 3], [100, 100, 115, 115, 108, 108, 2, 0, 511, 85, 3]],
    "ip-cloudy": [[1688022161], [26, 31, 134, 110, 75, 65, 70], [64, 88, 105, 131, 85, 110, 30]],
    "ip-code-laptop": [[3922615761], [26, 38, 134, 129, 76, 98, 84], [86, 33, 108, 66, 98, 50, 8], [110, 33, 132, 66, 120, 50, 8]],
    "ip-coffee-machine": [[874592362], [35, 31, 125, 131, 87, 89, 90], [83, 59, 96, 78, 90, 69, 3], [55, 59, 67, 78, 61, 69, 3], [69, 59, 81, 78, 75, 69, 3], [45, 79, 105, 115, 75, 95, 32, 0, 0, 0, 3]],
    "ip-collect-computer": [[2383337494], [31, 31, 129, 131, 72, 90, 74], [88, 31, 129, 69, 109, 48, 26]],
    "ip-collect-laptop": [[4018796934], [26, 38, 134, 129, 76, 99, 80], [86, 33, 127, 71, 106, 50, 20]],
    "ip-collection-records": [[3380724910], [26, 26, 125, 126, 70, 70, 76], [88, 88, 129, 131, 109, 108, 24]],
    "ip-comment": [[768574693], [26, 31, 134, 127, 79, 75, 100], [74, 63, 86, 83, 80, 73, 4, 0, 511, 85, 9], [50, 63, 62, 83, 56, 73, 4, 0, 511, 85, 9], [98, 63, 110, 83, 104, 73, 4, 0, 511, 85, 9]],
    "ip-comment-one": [[1763470786], [26, 31, 134, 127, 79, 75, 100], [50, 67, 110, 79, 80, 73, 14, 0, 511, 85, 9]],
    "ip-comments": [[1825387564], [26, 31, 134, 127, 80, 77, 100], [45, 50, 86, 62, 66, 56, 8, 0, 511, 85, 8], [45, 69, 72, 81, 58, 75, 5, 0, 511, 85, 8]],
    "ip-communication": [[1219387540], [26, 31, 134, 127, 82, 78, 100], [45, 59, 60, 72, 53, 66, 3, 0, 511, 85, 3], [62, 59, 77, 72, 69, 66, 3, 0, 511, 85, 3], [79, 59, 93, 72, 86, 66, 3, 0, 511, 85, 3]],
    "ip-compass-one": [[2858929650], [33, 26, 127, 134, 80, 83, 100], [64, 64, 96, 110, 80, 87, 19, 0, 511, 85, 3], [62, 26, 98, 38, 80, 32, 8, 0, 0, 0, 3]],
    "ip-compression": [[1513557970], [26, 31, 134, 129, 80, 79, 100], [59, 53, 101, 66, 80, 60, 8, 0, 511, 85, 3], [59, 93, 81, 105, 70, 99, 3, 0, 511, 85, 3]],
    "ip-conditioner": [[1662312596], [35, 26, 125, 134, 80, 90, 100], [55, 91, 105, 117, 80, 104, 20, 0, 511, 85, 6]],
    "ip-config": [[3856464029], [26, 26, 134, 134, 80, 80, 100], [59, 59, 101, 101, 80, 80, 22, 0, 511, 85, 7]],
    "ip-confounded-face": [[2783466055], [26, 26, 134, 134, 80, 82, 100], [55, 57, 74, 84, 63, 70, 7, 0, 511, 85, 6], [86, 57, 105, 84, 97, 70, 7, 0, 511, 85, 6]],
    "ip-confused-face": [[2777096665], [26, 26, 134, 134, 80, 81, 100], [57, 88, 103, 105, 80, 97, 12, 0, 511, 85, 6], [57, 59, 70, 74, 63, 67, 3, 0, 511, 85, 8], [90, 59, 103, 74, 97, 67, 3, 0, 511, 85, 8]],
    "ip-connection-box": [[684432437], [26, 26, 134, 134, 80, 80, 100], [59, 40, 101, 53, 80, 47, 6, 0, 511, 85, 3], [59, 107, 101, 120, 80, 114, 6, 0, 511, 85, 3]],
    "ip-consume": [[541895058], [26, 31, 134, 129, 80, 78, 100], [59, 62, 101, 113, 80, 86, 23, 0, 511, 85, 5]],
    "ip-contrast-view": [[1982321709], [33, 26, 113, 136, 63, 79, 84], [114, 33, 127, 90, 121, 62, 8], [114, 91, 127, 129, 121, 110, 5], [95, 114, 113, 129, 104, 122, 3]],
    "ip-control": [[4040413513], [38, 26, 122, 136, 80, 81, 65], [59, 76, 101, 119, 80, 98, 24], [59, 45, 79, 74, 69, 59, 7], [81, 59, 101, 74, 91, 66, 4]],
    "ip-cook": [[658674244], [26, 64, 134, 131, 87, 95, 88], [83, 31, 96, 59, 90, 45, 5], [59, 35, 72, 59, 66, 47, 4], [107, 35, 120, 59, 114, 47, 4]],
    "ip-cooking": [[2677970955], [31, 26, 129, 129, 79, 89, 100], [57, 76, 70, 98, 63, 87, 5, 0, 511, 85, 5]],
    "ip-cooking-pot": [[2304047331], [26, 26, 134, 134, 80, 84, 100], [67, 26, 93, 38, 80, 32, 6, 0, 0, 0, 3]],
    "ip-copy-link": [[1782986404], [26, 26, 134, 134, 81, 78, 100], [42, 56, 101, 117, 72, 87, 24, 0, 511, 85, 4]],
    "ip-copy-one": [[542480550], [33, 26, 127, 134, 77, 84, 100], [62, 83, 103, 96, 82, 90, 8, 0, 511, 85, 3], [62, 64, 84, 77, 73, 70, 4, 0, 511, 85, 3]],
    "ip-coupon": [[9741524], [26, 38, 134, 125, 80, 81, 100], [59, 55, 101, 110, 80, 79, 26, 0, 511, 85, 3]],
    "ip-cpu": [[2326382055], [21, 21, 139, 139, 80, 80, 100], [59, 59, 101, 101, 80, 80, 20, 0, 511, 85, 9]],
    "ip-cup": [[556182010], [37, 27, 127, 135, 78, 87, 94], [86, 32, 99, 50, 92, 41, 3], [49, 32, 61, 50, 55, 41, 3], [67, 27, 80, 53, 74, 40, 6, 0, 0, 0, 3]],
    "ip-curve-adjustment": [[1632853415], [26, 26, 134, 134, 80, 80, 100], [40, 40, 120, 120, 80, 80, 24, 0, 511, 85, 3]],
    "ip-cuvette": [[348207242], [26, 26, 134, 134, 80, 91, 100], [59, 26, 101, 38, 80, 32, 8, 0, 0, 0, 3], [74, 59, 86, 79, 80, 69, 4, 0, 511, 85, 3], [74, 81, 86, 96, 80, 88, 3, 0, 511, 85, 3]],
    "ip-cycle-one": [[1115948076], [31, 83, 77, 131, 52, 105, 37], [83, 35, 129, 83, 108, 61, 37], [83, 88, 125, 131, 108, 114, 13], [31, 35, 72, 78, 48, 52, 13]],
    "ip-dark-mode": [[1897845378], [26, 26, 134, 134, 81, 81, 100], [57, 57, 105, 105, 84, 83, 25, 0, 511, 85, 5]],
    "ip-data-arrival": [[2419817717], [31, 31, 129, 129, 80, 80, 100], [52, 59, 108, 101, 80, 81, 17, 0, 511, 85, 6]],
    "ip-data-display": [[3361531897], [26, 26, 81, 88, 54, 57, 42], [79, 79, 134, 136, 106, 105, 40], [93, 31, 129, 69, 115, 45, 9], [31, 93, 67, 131, 45, 117, 9]],
    "ip-data-lock": [[4227272698], [26, 26, 134, 136, 79, 82, 82], [93, 31, 129, 69, 115, 45, 9], [31, 93, 67, 131, 45, 117, 9]],
    "ip-data-screen": [[954863505], [26, 31, 134, 132, 80, 81, 100], [45, 50, 115, 96, 80, 73, 28, 0, 511, 85, 7]],
    "ip-data-sheet": [[2381811391], [26, 35, 134, 125, 80, 81, 100], [74, 55, 86, 105, 80, 80, 10, 0, 511, 85, 8], [55, 64, 67, 105, 61, 85, 8, 0, 511, 85, 8], [93, 76, 105, 105, 99, 91, 5, 0, 511, 85, 8]],
    "ip-data-switching": [[1276886328], [26, 26, 134, 136, 80, 80, 82], [93, 31, 129, 69, 115, 45, 9], [31, 93, 67, 131, 45, 117, 9]],
    "ip-data-user": [[3959288239], [26, 26, 134, 136, 78, 81, 81], [93, 31, 129, 69, 115, 45, 10], [31, 93, 67, 131, 45, 117, 9]],
    "ip-deer": [[3486452389], [27, 26, 133, 134, 80, 73, 100], [64, 79, 77, 91, 70, 85, 2, 0, 511, 85, 5], [83, 79, 96, 91, 90, 85, 2, 0, 511, 85, 5], [74, 98, 86, 110, 80, 104, 2, 0, 511, 85, 6]],
    "ip-delete": [[3890006], [26, 26, 134, 134, 80, 79, 100], [64, 64, 77, 108, 70, 86, 9, 0, 511, 85, 7], [83, 64, 96, 108, 90, 86, 9, 0, 511, 85, 7]],
    "ip-delete-five": [[2407701885], [35, 43, 125, 133, 80, 87, 93], [59, 28, 101, 42, 80, 35, 7], [64, 76, 96, 108, 80, 92, 15, 0, 511, 85, 7]],
    "ip-delete-four": [[3498929939], [35, 43, 125, 133, 80, 87, 93], [59, 28, 101, 42, 80, 35, 7]],
    "ip-delete-key": [[1353068802], [26, 40, 134, 120, 89, 80, 100], [79, 62, 115, 98, 97, 80, 21, 0, 511, 85, 8]],
    "ip-delete-mode": [[2237443815], [26, 26, 134, 134, 80, 80, 100], [57, 74, 103, 86, 80, 80, 11, 0, 511, 85, 7]],
    "ip-delete-themes": [[1957446553], [35, 23, 125, 134, 81, 83, 100], [64, 76, 77, 113, 70, 94, 8, 0, 511, 85, 7], [83, 76, 96, 113, 90, 94, 8, 0, 511, 85, 7]],
    "ip-delete-two": [[3083050676], [26, 43, 134, 117, 86, 80, 100], [67, 62, 103, 98, 85, 80, 21, 0, 511, 85, 8]],
    "ip-devices": [[1495687963], [28, 28, 132, 132, 80, 83, 100], [47, 105, 65, 117, 56, 111, 3, 0, 511, 85, 3]],
    "ip-digital-watches": [[253578746], [47, 26, 117, 134, 80, 80, 100], [62, 74, 79, 86, 71, 80, 4, 0, 511, 85, 3], [81, 74, 98, 86, 90, 80, 4, 0, 511, 85, 3]],
    "ip-direction": [[41726625], [31, 31, 129, 129, 80, 80, 100], [68, 46, 92, 61, 80, 55, 5, 0, 511, 85, 4], [46, 68, 61, 92, 55, 80, 5, 0, 511, 85, 4], [99, 68, 114, 92, 105, 80, 5, 0, 511, 85, 4], [68, 99, 92, 114, 80, 105, 5, 0, 511, 85, 4]],
    "ip-direction-adjustment-two": [[4181179307], [59, 26, 101, 136, 80, 81, 59], [26, 59, 62, 102, 44, 81, 20], [98, 59, 134, 102, 116, 81, 20], [64, 64, 96, 96, 80, 80, 19, 0, 0, 0, 3]],
    "ip-disabaled-web": [[1719697795], [26, 35, 134, 126, 75, 68, 81], [93, 86, 134, 129, 113, 107, 19], [55, 50, 67, 62, 61, 56, 2, 0, 511, 85, 3]],
    "ip-disabled-laptop": [[4104820603], [26, 38, 134, 129, 75, 98, 78], [88, 33, 129, 76, 109, 54, 22]],
    "ip-disappointed-face": [[3721668911], [26, 26, 134, 134, 80, 83, 100], [50, 71, 72, 89, 61, 80, 5, 0, 511, 85, 3], [86, 71, 108, 89, 97, 80, 5, 0, 511, 85, 3]],
    "ip-disk-two": [[1092909252], [26, 47, 134, 114, 73, 80, 95], [88, 67, 101, 95, 94, 81, 5]],
    "ip-dislike-two": [[3705254420], [26, 35, 134, 130, 80, 77, 100], [64, 64, 96, 96, 80, 80, 17, 0, 511, 85, 6]],
    "ip-display": [[1866059082], [31, 31, 129, 134, 79, 77, 100], [50, 62, 110, 74, 80, 68, 12, 0, 511, 85, 3], [50, 47, 81, 60, 66, 54, 6, 0, 511, 85, 3]],
    "ip-distraught-face": [[460303064], [26, 26, 134, 134, 80, 82, 100], [57, 86, 103, 108, 80, 98, 16, 0, 511, 85, 3], [55, 57, 74, 84, 63, 70, 7, 0, 511, 85, 3], [86, 57, 105, 84, 97, 70, 7, 0, 511, 85, 3]],
    "ip-distribute-horizontally": [[293884428], [59, 40, 101, 121, 80, 81, 60], [35, 31, 48, 131, 42, 81, 20], [112, 31, 125, 131, 118, 81, 20]],
    "ip-distribute-vertical-spacing": [[1388835086], [50, 64, 110, 98, 80, 81, 42], [28, 35, 132, 50, 80, 43, 30], [28, 112, 132, 126, 80, 119, 28]],
    "ip-distribute-vertically": [[2045450314], [40, 59, 120, 102, 80, 81, 57], [31, 35, 129, 50, 80, 43, 22], [31, 112, 129, 126, 80, 119, 21]],
    "ip-diving": [[2310504603], [31, 31, 129, 134, 88, 71, 100], [55, 74, 91, 101, 73, 87, 13, 0, 0, 0, 3]],
    "ip-division": [[1786918413], [26, 74, 134, 88, 80, 81, 39], [62, 93, 98, 131, 80, 112, 31], [62, 31, 98, 69, 80, 50, 31]],
    "ip-dizzy-face": [[1511455819], [26, 26, 134, 134, 80, 81, 100], [64, 83, 96, 115, 80, 99, 14, 0, 511, 85, 3], [52, 59, 74, 81, 63, 70, 8, 0, 511, 85, 4], [86, 59, 108, 81, 97, 70, 8, 0, 511, 85, 4]],
    "ip-doc-add": [[36082438], [35, 26, 125, 134, 80, 81, 100], [62, 45, 98, 81, 80, 63, 11, 0, 511, 85, 8]],
    "ip-doc-detail": [[550436557], [38, 26, 127, 134, 82, 79, 100], [57, 45, 103, 81, 80, 63, 22, 0, 511, 85, 8]],
    "ip-doc-fail": [[3112458393], [35, 26, 125, 134, 80, 81, 100], [64, 47, 96, 79, 80, 63, 13, 0, 511, 85, 9]],
    "ip-doc-search": [[2139810412], [35, 26, 125, 134, 80, 80, 100], [59, 42, 101, 84, 80, 63, 18, 0, 511, 85, 5]],
    "ip-doc-search-two": [[617778733], [35, 26, 125, 136, 80, 82, 76], [57, 45, 103, 59, 80, 52, 9], [57, 64, 103, 78, 80, 71, 9], [57, 83, 84, 98, 70, 90, 5]],
    "ip-doc-success": [[3701920321], [35, 26, 125, 134, 80, 81, 100], [59, 47, 101, 79, 80, 64, 11, 0, 511, 85, 9]],
    "ip-dog": [[3419004800], [31, 28, 129, 132, 80, 79, 100], [59, 75, 101, 104, 80, 91, 17, 0, 511, 85, 7]],
    "ip-door-handle": [[2911467920], [31, 26, 129, 136, 75, 75, 93], [50, 98, 86, 112, 68, 105, 7]],
    "ip-down-c": [[3218734020], [26, 26, 134, 134, 80, 80, 100], [52, 67, 108, 101, 80, 82, 19, 0, 511, 85, 5]],
    "ip-down-square": [[299235249], [31, 31, 129, 129, 80, 80, 100], [50, 62, 110, 98, 80, 79, 19, 0, 511, 85, 8]],
    "ip-download-four": [[1437259643], [45, 31, 115, 100, 80, 65, 58], [31, 105, 129, 119, 80, 112, 26], [50, 122, 110, 136, 80, 129, 16]],
    "ip-download-laptop": [[2264386318], [26, 38, 134, 129, 75, 98, 86], [91, 33, 127, 76, 109, 57, 14]],
    "ip-download-three": [[1577065490], [31, 31, 129, 129, 80, 80, 100], [55, 64, 105, 115, 80, 93, 21, 0, 511, 85, 3], [55, 50, 105, 62, 80, 56, 10, 0, 511, 85, 3]],
    "ip-download-web": [[2808535165], [26, 35, 134, 127, 78, 77, 100], [55, 50, 67, 62, 61, 56, 2, 0, 511, 85, 3]],
    "ip-eagle": [[4144983521], [28, 29, 134, 129, 82, 77, 100], [71, 55, 84, 67, 78, 61, 3, 0, 511, 85, 6]],
    "ip-edit": [[335839742], [43, 31, 122, 112, 80, 73, 74], [33, 117, 132, 131, 82, 124, 26]],
    "ip-edit-movie": [[361572339], [28, 38, 72, 124, 48, 81, 43], [88, 38, 132, 124, 112, 81, 43], [74, 33, 86, 129, 80, 81, 13]],
    "ip-edit-name": [[1050225541], [57, 26, 103, 74, 80, 50, 44], [81, 83, 127, 131, 103, 108, 33], [26, 76, 81, 129, 49, 97, 23]],
    "ip-effects": [[1062151907], [27, 27, 132, 132, 78, 76, 93], [103, 103, 135, 136, 119, 119, 7]],
    "ip-eight-key": [[2283535415], [31, 31, 129, 129, 80, 80, 100], [62, 50, 98, 108, 80, 79, 28, 0, 511, 85, 8]],
    "ip-electronic-door-lock": [[1505435781], [31, 26, 134, 136, 79, 87, 89], [45, 45, 58, 88, 51, 66, 5], [62, 45, 74, 88, 68, 67, 5], [79, 74, 91, 86, 85, 80, 2, 0, 0, 0, 3]],
    "ip-electronic-locks-close": [[1583734676], [45, 35, 115, 121, 80, 86, 85], [31, 59, 43, 102, 37, 81, 8], [117, 59, 129, 102, 123, 81, 8], [74, 83, 86, 101, 80, 92, 4, 0, 511, 85, 7]],
    "ip-electronic-locks-open": [[1618618790], [45, 35, 115, 121, 80, 86, 85], [31, 59, 43, 102, 37, 81, 8], [117, 59, 129, 102, 123, 81, 8], [74, 83, 86, 101, 80, 92, 4, 0, 511, 85, 7]],
    "ip-elevator": [[869710760], [26, 33, 134, 127, 80, 80, 100], [45, 64, 72, 96, 58, 81, 8, 0, 511, 85, 3], [88, 64, 115, 96, 102, 79, 8, 0, 511, 85, 3]],
    "ip-emotion-happy": [[1203406118], [26, 26, 134, 134, 80, 82, 100], [57, 59, 70, 74, 63, 67, 3, 0, 511, 85, 8], [90, 59, 103, 74, 97, 67, 3, 0, 511, 85, 8]],
    "ip-emotion-unhappy": [[2989992150], [26, 26, 134, 134, 80, 81, 100], [57, 81, 103, 103, 80, 92, 13, 0, 511, 85, 7], [57, 59, 70, 74, 63, 67, 3, 0, 511, 85, 8], [90, 59, 103, 74, 97, 67, 3, 0, 511, 85, 8]],
    "ip-endpoint-displacement": [[1840184090], [67, 31, 132, 133, 107, 87, 50], [31, 28, 93, 66, 59, 47, 25], [28, 67, 65, 131, 46, 101, 25], [67, 95, 129, 132, 100, 114, 25, 0, 0, 0, 3]],
    "ip-engineering-vehicle": [[3071473317], [26, 31, 134, 129, 80, 81, 100], [26, 35, 91, 81, 60, 57, 30, 0, 0, 0, 3], [93, 31, 120, 43, 106, 37, 4, 0, 0, 0, 3]],
    "ip-english": [[2711859804], [31, 31, 129, 129, 79, 80, 100], [47, 57, 113, 103, 77, 81, 35, 0, 511, 85, 5]],
    "ip-enquire": [[1618217098], [35, 26, 129, 129, 82, 76, 100], [93, 31, 129, 67, 111, 49, 20, 0, 0, 0, 3]],
    "ip-enter-the-keyboard": [[535138920], [26, 33, 134, 122, 80, 78, 100], [45, 83, 115, 96, 80, 90, 15, 0, 511, 85, 8], [86, 62, 115, 74, 100, 68, 5, 0, 511, 85, 3], [45, 62, 62, 74, 54, 68, 3, 0, 511, 85, 6], [67, 62, 84, 74, 75, 68, 3, 0, 511, 85, 3]],
    "ip-equal-ratio": [[798828758], [31, 31, 129, 129, 80, 80, 100], [53, 57, 66, 103, 60, 80, 10, 0, 511, 85, 8], [94, 57, 107, 103, 100, 80, 10, 0, 511, 85, 8], [73, 63, 87, 78, 80, 70, 3, 0, 511, 85, 5], [73, 82, 87, 97, 80, 90, 3, 0, 511, 85, 5]],
    "ip-erase": [[1783571509], [33, 26, 127, 112, 81, 72, 77], [26, 117, 134, 131, 80, 124, 23]],
    "ip-excel": [[1436410270], [26, 26, 125, 136, 71, 81, 89], [83, 71, 110, 86, 97, 78, 4], [83, 91, 110, 105, 97, 98, 4], [91, 52, 110, 66, 100, 59, 3], [40, 67, 67, 93, 54, 80, 8, 0, 511, 85, 3]],
    "ip-excel-one": [[3151787828], [31, 31, 129, 129, 79, 80, 100], [59, 55, 101, 105, 77, 80, 28, 0, 511, 85, 9]],
    "ip-exchange-four": [[3323652119], [31, 31, 129, 129, 80, 80, 100], [52, 50, 108, 79, 83, 69, 15, 0, 511, 85, 3], [52, 81, 108, 110, 77, 91, 15, 0, 511, 85, 3]],
    "ip-exchange-one": [[884798855], [38, 31, 122, 129, 80, 87, 100], [57, 88, 103, 113, 78, 97, 15, 0, 511, 85, 3]],
    "ip-exchange-three": [[248492954], [31, 23, 129, 134, 80, 75, 100], [57, 76, 103, 101, 78, 85, 14, 0, 511, 85, 3], [57, 50, 103, 74, 82, 65, 13, 0, 511, 85, 3]],
    "ip-exchange-two": [[385640589], [38, 31, 122, 129, 81, 88, 100], [74, 88, 86, 115, 80, 102, 6, 0, 511, 85, 3], [57, 93, 70, 115, 63, 104, 5, 0, 511, 85, 3]],
    "ip-expand-down": [[2652204358], [31, 31, 129, 129, 80, 82, 100], [64, 55, 96, 77, 80, 65, 9, 0, 511, 85, 9]],
    "ip-expand-left": [[1343342329], [31, 31, 129, 129, 82, 80, 100], [55, 64, 77, 96, 65, 80, 9, 0, 511, 85, 9]],
    "ip-expand-right": [[497034639], [31, 31, 129, 129, 79, 80, 100], [83, 64, 105, 96, 95, 80, 8, 0, 511, 85, 9]],
    "ip-expand-up": [[681136756], [31, 31, 129, 129, 80, 78, 100], [64, 83, 96, 105, 80, 95, 9, 0, 511, 85, 9]],
    "ip-express-delivery": [[3821564227], [35, 26, 125, 136, 80, 82, 90], [55, 98, 105, 112, 80, 105, 10], [74, 26, 86, 48, 80, 37, 4, 0, 0, 0, 3], [55, 26, 67, 48, 61, 37, 4, 0, 0, 0, 3], [93, 26, 105, 48, 99, 37, 4, 0, 0, 0, 3]],
    "ip-expressionless-face": [[260962307], [26, 26, 134, 134, 80, 81, 100], [55, 91, 105, 103, 80, 97, 12, 0, 511, 85, 6], [55, 62, 77, 74, 66, 68, 5, 0, 511, 85, 7], [83, 62, 105, 74, 94, 68, 5, 0, 511, 85, 7]],
    "ip-extend": [[2827639936], [31, 31, 129, 129, 80, 80, 100], [91, 92, 110, 110, 102, 102, 5, 0, 511, 85, 7], [50, 50, 68, 68, 58, 58, 5, 0, 511, 85, 7], [92, 50, 110, 68, 102, 58, 5, 0, 511, 85, 7], [50, 92, 68, 110, 58, 102, 5, 0, 511, 85, 7]],
    "ip-f-eight-key": [[3647706029], [31, 31, 129, 129, 80, 80, 100], [50, 55, 110, 108, 81, 79, 37, 0, 511, 85, 8]],
    "ip-f-five-key": [[3633472791], [31, 31, 129, 129, 80, 79, 100], [50, 55, 110, 105, 80, 78, 36, 0, 511, 85, 8]],
    "ip-f-four-key": [[1855430214], [31, 31, 129, 129, 80, 80, 100], [50, 55, 113, 105, 80, 79, 34, 0, 511, 85, 5]],
    "ip-f-n-key": [[3160702560], [31, 31, 129, 129, 80, 80, 100], [50, 55, 110, 105, 79, 79, 34, 0, 511, 85, 8]],
    "ip-f-nine-key": [[2579023434], [31, 31, 129, 129, 80, 79, 100], [50, 55, 110, 105, 81, 78, 36, 0, 511, 85, 8]],
    "ip-f-one-key": [[666408887], [31, 31, 129, 129, 79, 79, 100], [50, 55, 79, 105, 61, 76, 17, 0, 511, 85, 3], [81, 55, 105, 105, 97, 78, 13, 0, 511, 85, 3]],
    "ip-f-seven-key": [[4124138e3], [31, 31, 129, 129, 79, 79, 100], [50, 55, 110, 105, 77, 76, 31, 0, 511, 85, 8]],
    "ip-f-six-key": [[682258957], [31, 31, 129, 129, 80, 79, 100], [50, 55, 110, 105, 80, 78, 36, 0, 511, 85, 8]],
    "ip-f-three-key": [[3621089087], [31, 31, 129, 129, 80, 79, 100], [81, 55, 110, 105, 97, 79, 18, 0, 511, 85, 3], [50, 55, 79, 105, 61, 76, 16, 0, 511, 85, 3]],
    "ip-f-two-key": [[1917081392], [31, 31, 129, 129, 80, 80, 100], [50, 55, 110, 105, 80, 79, 35, 0, 511, 85, 8]],
    "ip-f-zero-key": [[2595515905], [31, 31, 129, 129, 80, 79, 100], [50, 55, 110, 105, 80, 78, 35, 0, 511, 85, 8]],
    "ip-face-without-mouth": [[3161560996], [26, 26, 134, 134, 80, 79, 100], [57, 59, 70, 74, 63, 67, 3, 0, 511, 85, 8], [90, 59, 103, 74, 97, 67, 3, 0, 511, 85, 8]],
    "ip-factory-building": [[659085085], [26, 26, 134, 134, 77, 87, 100], [45, 83, 77, 115, 61, 99, 14, 0, 511, 85, 7], [83, 83, 115, 115, 99, 99, 14, 0, 511, 85, 7]],
    "ip-file-addition": [[4073953218], [35, 26, 125, 134, 80, 81, 100], [57, 67, 103, 113, 80, 90, 17, 0, 511, 85, 6]],
    "ip-file-code": [[51932995], [35, 26, 125, 134, 80, 82, 100], [55, 74, 79, 110, 68, 92, 10, 0, 511, 85, 3], [81, 74, 105, 110, 92, 92, 10, 0, 511, 85, 3]],
    "ip-file-collection": [[874362126], [35, 26, 125, 134, 80, 81, 100], [57, 67, 103, 113, 80, 87, 24, 0, 511, 85, 6]],
    "ip-file-collection-one": [[4016710446], [35, 26, 125, 136, 72, 69, 67], [81, 88, 127, 136, 104, 110, 33]],
    "ip-file-conversion": [[1241016889], [35, 26, 125, 134, 80, 82, 100], [57, 64, 103, 89, 82, 80, 12, 0, 511, 85, 3], [57, 91, 103, 115, 78, 100, 12, 0, 511, 85, 3]],
    "ip-file-date": [[1708705411], [35, 26, 125, 134, 80, 82, 100], [55, 64, 105, 115, 80, 89, 29, 0, 511, 85, 3]],
    "ip-file-display": [[3973190947], [35, 26, 125, 134, 80, 82, 100], [52, 69, 108, 110, 80, 90, 25, 0, 511, 85, 5]],
    "ip-file-editing": [[877142211], [35, 26, 125, 134, 80, 82, 100], [57, 67, 103, 113, 79, 91, 22, 0, 511, 85, 6]],
    "ip-file-editing-one": [[801475709], [35, 26, 125, 136, 72, 69, 72], [83, 88, 129, 136, 105, 113, 28]],
    "ip-file-excel": [[3702891871], [35, 26, 125, 134, 78, 83, 100], [62, 59, 98, 110, 78, 84, 26, 0, 511, 85, 8]],
    "ip-file-failed": [[2761410332], [35, 26, 125, 134, 80, 82, 100], [59, 69, 101, 110, 80, 89, 20, 0, 511, 85, 8]],
    "ip-file-gif": [[1981413097], [35, 26, 125, 134, 78, 83, 100], [57, 59, 103, 110, 79, 85, 30, 0, 511, 85, 5]],
    "ip-file-hash": [[3456271824], [35, 26, 125, 134, 80, 82, 100], [57, 67, 103, 113, 80, 90, 26, 0, 511, 85, 6]],
    "ip-file-hiding": [[3075866702], [35, 26, 125, 134, 80, 82, 100], [52, 71, 108, 108, 80, 90, 22, 0, 511, 85, 5]],
    "ip-file-jpg": [[893682923], [35, 26, 125, 134, 79, 82, 100], [59, 59, 103, 110, 81, 83, 22, 0, 511, 85, 5]],
    "ip-file-music": [[11181637], [35, 26, 125, 134, 80, 82, 100], [57, 64, 103, 117, 78, 93, 21, 0, 511, 85, 3]],
    "ip-file-music-one": [[1805758870], [35, 26, 125, 134, 79, 79, 100], [83, 86, 125, 134, 103, 112, 24, 0, 0, 0, 3]],
    "ip-file-pdf": [[1432934130], [35, 26, 125, 134, 78, 81, 100], [59, 59, 101, 110, 78, 79, 26, 0, 511, 85, 6]],
    "ip-file-protection": [[111277685], [35, 26, 125, 134, 80, 81, 100], [57, 64, 103, 115, 80, 88, 24, 0, 511, 85, 3]],
    "ip-file-quality": [[853433892], [35, 26, 125, 134, 80, 81, 100], [55, 67, 105, 113, 80, 86, 23, 0, 511, 85, 6]],
    "ip-file-removal": [[4281383773], [35, 26, 125, 134, 80, 81, 100], [57, 83, 103, 96, 80, 90, 11, 0, 511, 85, 9]],
    "ip-file-search": [[3416782637], [35, 26, 129, 136, 82, 83, 78], [50, 83, 77, 112, 63, 98, 10], [50, 50, 77, 78, 63, 64, 7], [83, 57, 110, 71, 97, 64, 5]],
    "ip-file-search-two": [[356131234], [35, 26, 125, 134, 80, 81, 100], [55, 64, 105, 110, 78, 87, 23, 0, 511, 85, 3]],
    "ip-file-staff": [[2438269761], [35, 26, 125, 134, 80, 82, 100], [55, 64, 105, 115, 80, 90, 24, 0, 511, 85, 3]],
    "ip-file-success": [[3712349866], [35, 26, 125, 134, 80, 81, 100], [57, 71, 105, 110, 82, 92, 15, 0, 511, 85, 8]],
    "ip-file-text": [[2520587052], [35, 26, 125, 134, 80, 80, 100], [59, 69, 101, 115, 80, 85, 16, 0, 511, 85, 8]],
    "ip-file-tips": [[4244452999], [35, 26, 125, 134, 80, 80, 100], [74, 62, 86, 98, 80, 80, 8, 0, 511, 85, 4], [73, 103, 87, 117, 80, 110, 3, 0, 511, 85, 6]],
    "ip-file-withdrawal": [[3212683745], [35, 26, 125, 134, 80, 82, 100], [55, 69, 105, 113, 81, 92, 21, 0, 511, 85, 8]],
    "ip-file-word": [[2749902610], [35, 26, 125, 134, 79, 84, 100], [55, 64, 105, 110, 80, 88, 27, 0, 511, 85, 7]],
    "ip-finance": [[4074003080], [26, 26, 134, 134, 80, 79, 100], [59, 52, 101, 110, 80, 78, 30, 0, 511, 85, 4]],
    "ip-financing": [[1781272041], [26, 26, 134, 134, 80, 80, 100], [59, 59, 101, 101, 80, 80, 22, 0, 511, 85, 9]],
    "ip-financing-two": [[3107127585], [26, 26, 134, 134, 82, 77, 100], [50, 57, 96, 115, 73, 84, 23, 0, 511, 85, 5]],
    "ip-find": [[4238504773], [71, 57, 134, 124, 101, 88, 53], [26, 33, 134, 47, 80, 40, 28], [26, 71, 65, 86, 45, 78, 10], [26, 110, 65, 124, 45, 117, 9]],
    "ip-fire-extinguisher-one": [[2647348364], [35, 26, 120, 134, 80, 72, 100], [74, 74, 86, 110, 80, 92, 8, 0, 511, 85, 8]],
    "ip-fireworks": [[3163415617], [31, 33, 134, 131, 74, 88, 90], [64, 28, 77, 42, 70, 35, 3], [117, 81, 129, 95, 123, 88, 2], [117, 26, 129, 40, 123, 33, 2], [110, 102, 122, 117, 116, 110, 2]],
    "ip-first-aid-kit": [[521708969], [28, 35, 132, 125, 80, 79, 100], [64, 79, 96, 110, 80, 94, 9, 0, 0, 0, 3]],
    "ip-fish": [[38231086], [30, 33, 129, 130, 82, 79, 100], [97, 51, 110, 63, 103, 57, 2, 0, 511, 85, 5]],
    "ip-five-key": [[278699230], [31, 31, 129, 129, 80, 79, 100], [64, 50, 98, 108, 81, 77, 27, 0, 511, 85, 8]],
    "ip-flashlamp": [[2950475351], [26, 26, 134, 134, 80, 80, 100], [59, 50, 101, 110, 80, 80, 22, 0, 511, 85, 4]],
    "ip-flashlight": [[4046167250], [38, 26, 122, 134, 80, 71, 100], [74, 83, 86, 105, 80, 94, 4, 0, 511, 85, 5]],
    "ip-flip-horizontally": [[590991082], [26, 45, 67, 112, 51, 86, 39], [93, 45, 134, 112, 109, 86, 39], [74, 31, 86, 131, 80, 81, 23]],
    "ip-flip-vertically": [[2877945582], [50, 26, 115, 69, 76, 53, 38], [50, 93, 115, 136, 76, 109, 37], [31, 74, 129, 88, 80, 81, 25]],
    "ip-focus": [[3100786473], [31, 31, 129, 129, 80, 80, 100], [71, 71, 89, 89, 80, 80, 5, 0, 511, 85, 4]],
    "ip-folder": [[1806845052], [33, 26, 127, 134, 79, 77, 100], [55, 100, 91, 113, 73, 106, 6, 0, 511, 85, 3], [55, 86, 77, 98, 66, 92, 3, 0, 511, 85, 3]],
    "ip-folder-block": [[1613706413], [28, 31, 132, 129, 79, 84, 100], [59, 64, 105, 110, 82, 87, 27, 0, 511, 85, 7]],
    "ip-folder-code": [[2467562985], [28, 31, 132, 129, 78, 83, 100], [52, 69, 77, 105, 66, 87, 10, 0, 511, 85, 7], [83, 69, 108, 105, 94, 87, 10, 0, 511, 85, 7]],
    "ip-folder-conversion": [[3996897247], [28, 31, 132, 129, 79, 84, 100], [57, 88, 103, 113, 78, 97, 13, 0, 511, 85, 3], [57, 62, 103, 86, 82, 77, 12, 0, 511, 85, 3]],
    "ip-folder-download": [[4106452077], [28, 31, 132, 129, 78, 84, 100], [59, 64, 101, 110, 80, 90, 18, 0, 511, 85, 7]],
    "ip-folder-failed": [[2954214813], [28, 31, 132, 129, 78, 83, 100], [62, 69, 98, 105, 80, 87, 18, 0, 511, 85, 9]],
    "ip-folder-focus": [[2560654291], [28, 31, 132, 129, 79, 84, 100], [56, 64, 104, 111, 80, 90, 25, 0, 511, 85, 7]],
    "ip-folder-lock": [[2117478093], [28, 31, 132, 129, 79, 85, 100], [57, 64, 103, 110, 80, 90, 27, 0, 511, 85, 7]],
    "ip-folder-minus": [[2504107245], [28, 33, 132, 132, 78, 86, 100], [59, 83, 101, 96, 80, 90, 10, 0, 511, 85, 9]],
    "ip-folder-music": [[1101552926], [28, 31, 132, 129, 78, 84, 100], [59, 64, 101, 110, 79, 89, 20, 0, 511, 85, 7]],
    "ip-folder-one": [[4008550697], [28, 28, 70, 133, 49, 81, 53], [72, 34, 131, 128, 102, 81, 47], [43, 43, 55, 89, 49, 66, 7, 0, 511, 85, 3], [43, 100, 55, 113, 49, 106, 2, 0, 511, 85, 3]],
    "ip-folder-plus": [[3905904064], [28, 31, 132, 129, 78, 83, 100], [59, 67, 101, 108, 80, 87, 15, 0, 511, 85, 9]],
    "ip-folder-protection": [[3168485639], [28, 31, 132, 129, 79, 83, 100], [59, 64, 101, 110, 80, 85, 22, 0, 511, 85, 7]],
    "ip-folder-quality": [[1378527590], [28, 31, 132, 129, 79, 83, 100], [57, 67, 103, 108, 80, 84, 21, 0, 511, 85, 9]],
    "ip-folder-quality-one": [[1529736651], [28, 31, 132, 131, 67, 74, 70], [81, 86, 127, 129, 104, 104, 30]],
    "ip-folder-search": [[1795000676], [28, 31, 132, 129, 78, 84, 100], [55, 64, 105, 110, 78, 87, 24, 0, 511, 85, 7]],
    "ip-folder-settings": [[164843225], [28, 31, 132, 129, 79, 84, 100], [57, 67, 103, 113, 80, 90, 25, 0, 511, 85, 5]],
    "ip-folder-success": [[1234906804], [28, 31, 132, 129, 79, 84, 100], [59, 69, 105, 108, 83, 90, 15, 0, 511, 85, 9]],
    "ip-folder-upload": [[2087929217], [28, 31, 132, 129, 78, 83, 100], [59, 64, 101, 110, 80, 84, 18, 0, 511, 85, 7]],
    "ip-folder-withdrawal": [[1731967537], [28, 31, 132, 129, 78, 84, 100], [55, 69, 105, 108, 80, 88, 21, 0, 511, 85, 9]],
    "ip-fork-spoon": [[2879333918], [83, 26, 125, 136, 104, 66, 51], [35, 26, 77, 136, 56, 67, 49]],
    "ip-four-key": [[2622666221], [31, 31, 129, 129, 80, 80, 100], [59, 50, 101, 110, 81, 81, 26, 0, 511, 85, 8]],
    "ip-french-fries": [[3445482832], [33, 26, 127, 134, 80, 83, 100], [59, 88, 101, 115, 80, 102, 15, 0, 511, 85, 4]],
    "ip-frog": [[1624271458], [26, 35, 134, 125, 80, 77, 100], [45, 57, 58, 69, 51, 63, 2, 0, 511, 85, 3], [65, 85, 77, 97, 71, 91, 2, 0, 511, 85, 8], [84, 85, 96, 97, 90, 91, 2, 0, 511, 85, 8]],
    "ip-frowning-face-whit-open-mouth": [[4101946736], [26, 26, 134, 134, 80, 83, 100], [57, 86, 103, 108, 80, 98, 17, 0, 511, 85, 4], [57, 64, 70, 79, 63, 72, 3, 0, 511, 85, 8], [90, 64, 103, 79, 97, 72, 3, 0, 511, 85, 8]],
    "ip-full-selection": [[3832547246], [28, 28, 134, 134, 83, 83, 100], [47, 54, 98, 91, 73, 73, 13, 0, 511, 85, 7]],
    "ip-game-console": [[3391087332], [40, 26, 120, 136, 80, 74, 88], [55, 88, 86, 121, 70, 105, 9], [91, 88, 103, 102, 97, 95, 2], [91, 107, 103, 121, 97, 114, 2], [55, 40, 105, 74, 80, 57, 23, 0, 0, 0, 3]],
    "ip-game-console-one": [[2195287420], [40, 26, 120, 136, 80, 81, 60], [55, 45, 105, 117, 79, 75, 40]],
    "ip-game-emoji": [[3326853469], [26, 88, 134, 131, 80, 110, 52], [83, 31, 134, 83, 109, 57, 25], [26, 28, 81, 86, 54, 57, 23]],
    "ip-game-ps": [[418636972], [83, 83, 134, 136, 109, 110, 33], [83, 26, 134, 78, 109, 52, 26], [26, 26, 81, 78, 54, 58, 22], [26, 83, 77, 136, 51, 110, 18]],
    "ip-gas": [[558045369], [55, 50, 132, 88, 100, 74, 36], [32, 91, 93, 123, 66, 105, 32], [32, 39, 93, 71, 66, 57, 32]],
    "ip-gate-machine": [[4280294284], [31, 31, 129, 131, 80, 83, 96], [74, 107, 86, 131, 80, 119, 4], [74, 31, 86, 48, 80, 39, 3, 0, 0, 0, 3]],
    "ip-gavel": [[2101511108], [43, 28, 129, 102, 83, 70, 70], [29, 105, 97, 133, 63, 120, 30]],
    "ip-general-branch": [[798681015], [31, 28, 129, 132, 80, 82, 100], [59, 74, 101, 115, 80, 94, 14, 0, 511, 85, 5]],
    "ip-germs": [[1498462458], [26, 26, 134, 134, 81, 80, 100], [55, 71, 69, 86, 62, 79, 3, 0, 511, 85, 7]],
    "ip-ghost": [[2917120248], [35, 26, 125, 134, 80, 87, 100], [91, 64, 108, 77, 99, 70, 4, 0, 511, 85, 3], [62, 64, 79, 77, 70, 70, 4, 0, 511, 85, 9]],
    "ip-girl-one": [[1778171664], [35, 26, 125, 134, 80, 89, 100], [57, 26, 103, 72, 80, 49, 35, 0, 0, 0, 3]],
    "ip-gongfu": [[2044764156], [79, 59, 125, 133, 98, 91, 39], [35, 59, 72, 133, 55, 88, 38], [59, 26, 91, 59, 75, 43, 23]],
    "ip-good-two": [[929531453], [59, 28, 135, 133, 94, 89, 75], [26, 64, 58, 133, 43, 98, 25]],
    "ip-gopro": [[3194535558], [28, 33, 132, 129, 81, 81, 98], [43, 57, 58, 74, 50, 65, 2], [88, 67, 117, 96, 103, 81, 11, 0, 511, 85, 3]],
    "ip-grimacing-face": [[2892134288], [26, 26, 134, 134, 80, 84, 100], [57, 59, 70, 74, 63, 67, 3, 0, 511, 85, 8], [90, 59, 103, 74, 97, 67, 3, 0, 511, 85, 8]],
    "ip-grinning-face": [[2014051350], [26, 26, 134, 134, 80, 83, 100], [57, 64, 70, 79, 63, 72, 3, 0, 511, 85, 9], [90, 64, 103, 79, 97, 72, 3, 0, 511, 85, 9]],
    "ip-grinning-face-with-open-mouth": [[1209300745], [26, 26, 134, 134, 80, 82, 100], [57, 59, 70, 81, 63, 70, 4, 0, 511, 85, 8], [90, 59, 103, 81, 97, 70, 4, 0, 511, 85, 8]],
    "ip-grinning-face-with-tightly-closed-eyes": [[1973065683], [26, 26, 134, 134, 80, 81, 100], [55, 55, 74, 81, 63, 68, 7, 0, 511, 85, 5], [86, 55, 105, 81, 97, 68, 7, 0, 511, 85, 5]],
    "ip-grinning-face-with-tightly-closed-eyes-open-mouth": [[1149758413], [26, 26, 134, 134, 80, 82, 100], [55, 57, 74, 84, 63, 70, 7, 0, 511, 85, 6], [86, 57, 105, 84, 97, 70, 7, 0, 511, 85, 6]],
    "ip-halo": [[2050331622], [26, 30, 134, 136, 80, 83, 96], [68, 26, 92, 40, 80, 33, 4]],
    "ip-hamburger-one": [[789942787], [28, 28, 132, 132, 80, 87, 98], [72, 45, 87, 61, 79, 53, 2]],
    "ip-hand-painted-plate": [[2242026562], [26, 40, 134, 126, 71, 83, 89], [76, 55, 117, 110, 97, 82, 11], [43, 57, 55, 79, 49, 68, 4, 0, 511, 85, 3], [43, 95, 55, 108, 49, 102, 2, 0, 511, 85, 3], [43, 81, 55, 93, 49, 87, 2, 0, 511, 85, 3]],
    "ip-handheld": [[644669947], [31, 26, 129, 136, 80, 71, 84], [83, 81, 115, 114, 99, 98, 10], [45, 81, 77, 114, 61, 98, 7]],
    "ip-handle-down": [[3695216206], [31, 31, 129, 129, 80, 79, 100], [50, 64, 110, 101, 80, 78, 26, 0, 511, 85, 8]],
    "ip-handle-left": [[2910971172], [31, 31, 129, 129, 81, 80, 100], [59, 50, 96, 110, 82, 80, 26, 0, 511, 85, 8]],
    "ip-handle-right": [[879241337], [31, 31, 129, 129, 79, 80, 100], [64, 50, 101, 110, 78, 80, 26, 0, 511, 85, 8]],
    "ip-handle-up": [[2782677555], [31, 31, 129, 129, 80, 81, 100], [50, 59, 110, 96, 80, 82, 26, 0, 511, 85, 8]],
    "ip-handwashing": [[2840226712], [26, 74, 134, 136, 76, 106, 83], [92, 31, 125, 75, 109, 55, 17]],
    "ip-handwashing-fluid": [[2956513788], [40, 26, 125, 134, 81, 81, 100], [91, 95, 125, 134, 108, 116, 22, 0, 0, 0, 3]],
    "ip-hard-disk": [[2102975616], [26, 28, 134, 129, 81, 83, 100], [100, 100, 115, 115, 108, 108, 3, 0, 511, 85, 3]],
    "ip-harm": [[2650728657], [31, 26, 129, 137, 80, 78, 100], [60, 60, 99, 100, 80, 80, 22, 0, 511, 85, 6]],
    "ip-hashtag-key": [[832654702], [31, 31, 129, 129, 80, 80, 100], [55, 55, 105, 105, 80, 80, 31, 0, 511, 85, 9]],
    "ip-hdd": [[4239282881], [38, 26, 122, 134, 80, 79, 100], [55, 107, 67, 120, 61, 114, 2, 0, 511, 85, 3], [93, 107, 105, 120, 99, 114, 2, 0, 511, 85, 3]],
    "ip-headphone-sound": [[234202774], [26, 40, 134, 121, 80, 84, 78], [55, 79, 105, 121, 80, 100, 22]],
    "ip-headset-two": [[72372577], [81, 40, 132, 136, 101, 81, 50], [28, 26, 79, 121, 59, 67, 50]],
    "ip-health-products": [[365323456], [40, 26, 120, 134, 80, 81, 100], [62, 81, 98, 117, 80, 99, 17, 0, 511, 85, 3], [62, 64, 98, 77, 80, 70, 8, 0, 511, 85, 4]],
    "ip-help": [[756768417], [26, 26, 134, 134, 80, 78, 100], [73, 99, 87, 114, 80, 107, 3, 0, 511, 85, 3]],
    "ip-helpcenter": [[646652894], [31, 31, 129, 129, 80, 78, 100], [59, 47, 101, 97, 82, 68, 20, 0, 511, 85, 3], [73, 99, 87, 114, 80, 107, 3, 0, 511, 85, 3]],
    "ip-high-speed-rail": [[2889169127], [38, 26, 122, 131, 80, 73, 94], [64, 122, 96, 136, 80, 129, 6], [62, 93, 74, 105, 68, 99, 2, 0, 0, 0, 3], [86, 93, 98, 105, 92, 99, 2, 0, 0, 0, 3]],
    "ip-hippo": [[3151268220], [33, 28, 127, 132, 80, 85, 100], [64, 62, 77, 74, 70, 68, 2, 0, 511, 85, 3], [83, 62, 96, 74, 90, 68, 2, 0, 511, 85, 3]],
    "ip-history-query": [[4270363350], [31, 31, 129, 131, 81, 82, 81], [50, 55, 110, 69, 80, 62, 13], [50, 74, 81, 88, 66, 81, 6]],
    "ip-hockey": [[1038529078], [31, 26, 129, 135, 87, 93, 73], [33, 40, 84, 83, 58, 62, 27]],
    "ip-hold-interface": [[4174439827], [26, 74, 135, 136, 80, 107, 64], [79, 38, 129, 81, 104, 60, 36]],
    "ip-home-two": [[2392984653], [26, 26, 134, 136, 80, 86, 96], [74, 98, 86, 136, 80, 117, 4]],
    "ip-homestay": [[1687854921], [31, 31, 129, 133, 75, 95, 51], [35, 50, 115, 78, 77, 65, 33], [93, 79, 105, 112, 99, 95, 6], [117, 55, 129, 83, 123, 69, 5], [79, 79, 91, 102, 85, 91, 4]],
    "ip-horizontal-tidy-up": [[1290987829], [33, 35, 60, 126, 47, 81, 34], [100, 35, 127, 126, 114, 81, 34], [67, 35, 93, 126, 80, 81, 32]],
    "ip-horizontally-centered": [[3428892862], [55, 55, 105, 107, 80, 81, 56], [28, 35, 41, 126, 35, 81, 22], [119, 35, 132, 126, 126, 81, 22]],
    "ip-hospital": [[2492544814], [28, 28, 132, 132, 78, 83, 100], [47, 52, 89, 93, 68, 73, 13, 0, 511, 85, 7]],
    "ip-hospital-four": [[3023415052], [26, 31, 134, 129, 76, 87, 100], [45, 50, 77, 81, 61, 66, 9, 0, 511, 85, 7]],
    "ip-hot-pot": [[1318049122], [26, 26, 134, 134, 80, 84, 100], [64, 76, 96, 89, 80, 82, 7, 0, 511, 85, 3], [74, 26, 86, 55, 80, 41, 6, 0, 0, 0, 3], [55, 33, 67, 55, 61, 44, 4, 0, 0, 0, 3], [93, 33, 105, 55, 99, 44, 4, 0, 0, 0, 3]],
    "ip-hunting-gear": [[1859591526], [26, 28, 134, 131, 80, 90, 82], [50, 45, 110, 83, 80, 64, 18]],
    "ip-i-mac": [[210117851], [26, 31, 134, 129, 79, 80, 100], [64, 64, 77, 77, 70, 70, 2, 0, 511, 85, 3], [45, 64, 58, 77, 51, 70, 2, 0, 511, 85, 3], [83, 64, 96, 77, 90, 70, 2, 0, 511, 85, 3], [64, 50, 77, 62, 71, 56, 2, 0, 511, 85, 3], [83, 50, 96, 62, 90, 56, 2, 0, 511, 85, 3], [45, 50, 58, 62, 51, 56, 2, 0, 511, 85, 3], [102, 50, 115, 62, 109, 56, 2, 0, 511, 85, 7]],
    "ip-icecream-five": [[233448831], [50, 26, 110, 134, 80, 77, 100], [67, 55, 79, 81, 73, 68, 7, 0, 511, 85, 3], [81, 55, 93, 81, 87, 68, 7, 0, 511, 85, 3]],
    "ip-id-card": [[1589765148], [26, 35, 134, 125, 81, 80, 100], [83, 55, 115, 86, 99, 70, 14, 0, 511, 85, 8], [45, 93, 115, 105, 80, 99, 12, 0, 511, 85, 8], [45, 74, 72, 86, 59, 80, 4, 0, 511, 85, 8], [45, 55, 72, 67, 58, 61, 4, 0, 511, 85, 8]],
    "ip-id-card-h": [[9772635], [26, 35, 134, 126, 80, 80, 68], [43, 57, 84, 105, 63, 81, 21], [83, 64, 115, 78, 99, 71, 6], [88, 83, 115, 98, 102, 90, 5]],
    "ip-image-files": [[1445535804], [35, 26, 125, 134, 79, 83, 100], [50, 47, 81, 79, 66, 63, 11, 0, 511, 85, 3]],
    "ip-in-flight": [[3932975035], [31, 33, 129, 128, 77, 80, 87], [110, 84, 125, 102, 117, 93, 3], [28, 105, 41, 124, 34, 114, 3], [117, 105, 130, 124, 123, 114, 3], [36, 84, 50, 102, 43, 93, 3]],
    "ip-inbox": [[2441925284], [26, 31, 134, 133, 80, 92, 86], [55, 69, 105, 83, 80, 76, 8], [62, 50, 98, 64, 80, 57, 6]],
    "ip-inbox-r": [[1415506930], [26, 31, 134, 129, 80, 82, 100], [57, 52, 103, 65, 80, 58, 9, 0, 511, 85, 7], [57, 71, 103, 84, 80, 78, 9, 0, 511, 85, 7]],
    "ip-inbox-success": [[2449518538], [26, 31, 134, 133, 80, 92, 91], [62, 55, 103, 88, 82, 71, 9]],
    "ip-inbox-success-r": [[448920445], [26, 31, 134, 129, 80, 83, 100], [57, 50, 108, 86, 82, 69, 13, 0, 511, 85, 6]],
    "ip-incoming": [[3091805088], [26, 38, 134, 71, 80, 54, 56], [26, 86, 134, 129, 71, 107, 44]],
    "ip-induction-lock": [[3345932451], [38, 31, 122, 129, 80, 87, 100], [74, 69, 86, 110, 80, 90, 10, 0, 511, 85, 5], [57, 79, 70, 101, 63, 90, 5, 0, 511, 85, 5], [90, 79, 103, 101, 97, 90, 5, 0, 511, 85, 5]],
    "ip-info": [[342534693], [26, 26, 134, 134, 80, 81, 100], [67, 64, 96, 110, 81, 90, 16, 0, 511, 85, 3], [73, 47, 87, 62, 80, 55, 3, 0, 511, 85, 3]],
    "ip-install": [[1857996197], [31, 28, 129, 132, 80, 79, 100], [55, 62, 105, 113, 80, 90, 19, 0, 511, 85, 7]],
    "ip-instruction": [[2471898055], [26, 35, 134, 125, 80, 80, 100], [43, 71, 69, 110, 57, 90, 9, 0, 0, 0, 3], [91, 71, 117, 110, 103, 90, 9, 0, 0, 0, 3], [71, 71, 89, 110, 80, 91, 6, 0, 0, 0, 3]],
    "ip-intercom": [[2309461516], [47, 26, 113, 134, 80, 81, 100], [64, 62, 96, 74, 80, 68, 9, 0, 511, 85, 5], [69, 79, 91, 91, 80, 85, 6, 0, 511, 85, 5]],
    "ip-intermediate-mode": [[2898739772], [26, 26, 134, 134, 82, 80, 100], [74, 55, 103, 105, 89, 80, 17, 0, 511, 85, 5]],
    "ip-internal-expansion": [[3206762909], [31, 31, 129, 131, 85, 76, 86], [47, 76, 84, 114, 68, 93, 14]],
    "ip-internal-reduction": [[3781562195], [31, 31, 129, 131, 85, 76, 86], [47, 76, 84, 114, 64, 97, 14]],
    "ip-invert-camera": [[994407736], [31, 31, 129, 131, 80, 81, 67], [50, 64, 91, 98, 70, 81, 25], [93, 64, 110, 98, 102, 81, 8]],
    "ip-ipad": [[2734556782], [38, 28, 122, 132, 80, 82, 100], [69, 102, 91, 115, 80, 109, 6, 0, 511, 85, 5]],
    "ip-ipad-one": [[3662910531], [28, 40, 132, 125, 78, 82, 100], [43, 71, 55, 93, 49, 82, 5, 0, 511, 85, 3]],
    "ip-iphone": [[2354270697], [43, 26, 117, 134, 80, 81, 100], [64, 107, 96, 120, 80, 114, 9, 0, 511, 85, 3], [69, 40, 91, 53, 80, 46, 5, 0, 511, 85, 3]],
    "ip-iron": [[155477263], [26, 35, 134, 125, 87, 88, 100], [95, 93, 113, 105, 104, 99, 3, 0, 511, 85, 3], [57, 93, 74, 105, 66, 99, 3, 0, 511, 85, 3], [76, 93, 93, 105, 85, 99, 3, 0, 511, 85, 3]],
    "ip-iron-three": [[3479014888], [26, 35, 134, 125, 86, 87, 100], [57, 93, 74, 105, 66, 99, 3, 0, 511, 85, 3], [76, 93, 93, 105, 85, 99, 3, 0, 511, 85, 3]],
    "ip-iron-two": [[4001688459], [26, 35, 134, 125, 86, 87, 100], [57, 93, 74, 105, 66, 99, 4, 0, 511, 85, 3]],
    "ip-iwatch": [[3972545138], [40, 26, 122, 134, 79, 80, 100], [62, 64, 93, 96, 77, 80, 14, 0, 511, 85, 7]],
    "ip-iwatch-one": [[71649086], [47, 26, 113, 136, 80, 81, 90], [33, 64, 46, 98, 39, 81, 5], [114, 64, 127, 98, 121, 81, 5]],
    "ip-jump": [[1912437170], [35, 40, 125, 136, 80, 86, 77], [64, 26, 96, 59, 80, 43, 23]],
    "ip-keyboard": [[574692706], [26, 26, 134, 134, 80, 81, 100], [57, 95, 103, 108, 80, 102, 10, 0, 511, 85, 4], [51, 74, 66, 89, 58, 81, 3, 0, 511, 85, 6], [94, 74, 109, 89, 102, 81, 3, 0, 511, 85, 6], [73, 55, 87, 69, 80, 62, 3, 0, 511, 85, 6], [73, 74, 87, 89, 80, 81, 3, 0, 511, 85, 6], [51, 55, 66, 69, 58, 62, 3, 0, 511, 85, 3], [94, 55, 109, 69, 102, 62, 3, 0, 511, 85, 3]],
    "ip-keyhole": [[3766278438], [26, 26, 134, 134, 80, 80, 100], [62, 52, 98, 105, 80, 79, 28, 0, 511, 85, 7]],
    "ip-kitchen-knife": [[2005642590], [50, 26, 120, 135, 79, 77, 100], [69, 40, 81, 53, 75, 46, 3, 0, 511, 85, 3]],
    "ip-knife-fork": [[1930153903], [35, 26, 77, 136, 56, 67, 50], [88, 26, 120, 136, 107, 70, 50]],
    "ip-land-surveying": [[391362779], [40, 31, 125, 78, 81, 51, 63], [45, 79, 115, 136, 80, 111, 37]],
    "ip-landing": [[4029017339], [26, 28, 134, 114, 78, 79, 78], [28, 119, 132, 133, 80, 126, 22]],
    "ip-laptop-computer": [[3580606280], [28, 35, 132, 107, 80, 71, 85], [26, 112, 134, 126, 80, 119, 15], [69, 50, 91, 62, 80, 56, 4, 0, 511, 85, 3]],
    "ip-left-c": [[4118430270], [26, 26, 134, 134, 80, 80, 100], [59, 52, 93, 108, 78, 80, 19, 0, 511, 85, 5]],
    "ip-left-expand": [[191384279], [31, 31, 110, 131, 70, 81, 89], [117, 31, 129, 131, 123, 81, 11]],
    "ip-left-square": [[523883601], [31, 31, 129, 129, 80, 80, 100], [62, 50, 98, 110, 81, 80, 19, 0, 511, 85, 8]],
    "ip-light-house": [[2582319957], [31, 26, 129, 136, 80, 93, 77], [31, 26, 55, 83, 44, 55, 12], [105, 26, 129, 83, 116, 55, 12]],
    "ip-light-member": [[2594701517], [26, 34, 134, 127, 79, 84, 100], [62, 71, 98, 108, 80, 88, 14, 0, 511, 85, 7]],
    "ip-lipstick": [[3705551832], [33, 26, 79, 136, 56, 84, 67], [86, 74, 127, 136, 107, 105, 33]],
    "ip-list-bottom": [[1688088726], [64, 40, 134, 54, 99, 47, 21], [64, 74, 134, 88, 99, 81, 21], [64, 107, 134, 121, 99, 114, 21], [26, 98, 58, 131, 42, 114, 19], [31, 69, 53, 93, 42, 81, 9], [31, 35, 53, 59, 42, 47, 9]],
    "ip-list-checkbox": [[1808646485], [26, 31, 58, 131, 42, 81, 53], [64, 40, 134, 54, 99, 47, 16], [64, 74, 134, 88, 99, 81, 16], [64, 107, 134, 121, 99, 114, 15], [26, 31, 58, 62, 42, 47, 17, 0, 0, 0, 3], [26, 98, 58, 129, 42, 114, 17, 0, 0, 0, 3]],
    "ip-list-fail": [[500847052], [26, 64, 58, 131, 42, 98, 34], [64, 40, 134, 54, 99, 47, 18], [64, 74, 134, 88, 99, 81, 18], [64, 107, 134, 121, 99, 114, 18], [28, 33, 55, 62, 42, 47, 13], [26, 64, 57, 96, 42, 80, 16, 0, 0, 0, 3], [26, 98, 58, 129, 42, 114, 16, 0, 0, 0, 3]],
    "ip-list-middle": [[3256702477], [64, 40, 134, 54, 99, 47, 21], [64, 74, 134, 88, 99, 81, 21], [64, 107, 134, 121, 99, 114, 21], [26, 64, 58, 98, 42, 81, 19], [31, 35, 53, 59, 42, 47, 9], [31, 102, 53, 126, 42, 114, 9]],
    "ip-list-one": [[3563870706], [59, 102, 134, 131, 97, 117, 34], [59, 67, 120, 95, 90, 81, 26], [59, 31, 110, 59, 85, 45, 22], [31, 69, 53, 93, 42, 81, 6], [31, 105, 53, 129, 42, 117, 6], [31, 33, 53, 57, 42, 45, 6]],
    "ip-list-success": [[102867456], [26, 64, 58, 131, 42, 98, 34], [64, 40, 134, 54, 99, 47, 18], [64, 74, 134, 88, 99, 81, 18], [64, 107, 134, 121, 99, 114, 18], [26, 33, 60, 62, 43, 47, 11], [26, 64, 57, 96, 42, 80, 17, 0, 0, 0, 3], [26, 98, 58, 129, 42, 114, 17, 0, 0, 0, 3]],
    "ip-list-top": [[3571505380], [64, 40, 134, 54, 99, 47, 21], [64, 74, 134, 88, 99, 81, 21], [64, 107, 134, 121, 99, 114, 21], [26, 31, 58, 64, 42, 47, 19], [31, 69, 53, 93, 42, 81, 9], [31, 102, 53, 126, 42, 114, 9]],
    "ip-list-two": [[2789910199], [28, 31, 60, 131, 44, 81, 50], [67, 74, 132, 88, 99, 81, 17], [67, 40, 132, 54, 99, 47, 17], [67, 107, 132, 121, 99, 114, 17], [28, 64, 60, 96, 44, 80, 17, 0, 0, 0, 3], [28, 31, 60, 62, 44, 47, 17, 0, 0, 0, 3], [28, 98, 60, 129, 44, 113, 17, 0, 0, 0, 3]],
    "ip-loading-three": [[2838115564], [26, 26, 134, 134, 80, 80, 100], [53, 53, 71, 71, 62, 62, 4, 0, 511, 85, 3], [89, 53, 107, 71, 98, 62, 4, 0, 511, 85, 3], [53, 89, 71, 107, 62, 98, 4, 0, 511, 85, 3], [89, 89, 107, 107, 98, 98, 4, 0, 511, 85, 3], [74, 45, 86, 65, 80, 55, 4, 0, 511, 85, 4], [45, 74, 65, 86, 55, 80, 4, 0, 511, 85, 4], [95, 74, 115, 86, 105, 80, 4, 0, 511, 85, 4], [74, 95, 86, 115, 80, 105, 4, 0, 511, 85, 4]],
    "ip-lock": [[2519805093], [31, 26, 129, 134, 80, 87, 100], [74, 88, 86, 115, 80, 102, 6, 0, 511, 85, 8]],
    "ip-lock-one": [[2315843248], [40, 26, 120, 134, 80, 82, 100], [74, 79, 86, 110, 80, 95, 8, 0, 511, 85, 8]],
    "ip-locking-computer": [[2101056145], [31, 31, 129, 131, 71, 90, 69], [88, 31, 129, 78, 109, 57, 31]],
    "ip-locking-laptop": [[2745663852], [26, 38, 134, 129, 74, 98, 76], [88, 33, 129, 81, 109, 59, 24]],
    "ip-locking-web": [[2117967395], [26, 35, 134, 127, 81, 79, 100], [55, 50, 67, 62, 61, 56, 2, 0, 511, 85, 3]],
    "ip-log": [[669988614], [33, 26, 127, 134, 78, 77, 100], [67, 88, 108, 101, 87, 94, 7, 0, 511, 85, 7], [67, 69, 108, 81, 87, 75, 7, 0, 511, 85, 7]],
    "ip-lotion": [[1902984291], [45, 26, 115, 136, 80, 76, 83], [64, 55, 96, 98, 80, 78, 17]],
    "ip-luggage": [[78637567], [35, 26, 125, 134, 80, 84, 100], [64, 71, 77, 103, 70, 87, 7, 0, 511, 85, 7], [83, 71, 96, 103, 90, 87, 7, 0, 511, 85, 7]],
    "ip-mac-finder": [[964150160], [26, 35, 134, 125, 80, 81, 100], [50, 55, 62, 72, 56, 63, 3, 0, 511, 85, 5], [98, 55, 110, 72, 104, 63, 3, 0, 511, 85, 7]],
    "ip-mail-review": [[3475593962], [26, 28, 134, 132, 80, 85, 100], [64, 62, 96, 74, 80, 68, 5, 0, 511, 85, 3], [64, 47, 86, 60, 75, 54, 3, 0, 511, 85, 3]],
    "ip-mall-bag": [[3637496065], [31, 28, 129, 132, 80, 77, 100], [56, 62, 104, 93, 80, 79, 14, 0, 511, 85, 4]],
    "ip-manual-gear": [[2453569805], [26, 26, 134, 136, 74, 75, 88], [102, 102, 134, 136, 118, 119, 12]],
    "ip-many-to-many": [[3438478423], [26, 33, 134, 127, 80, 80, 100], [40, 59, 72, 101, 56, 80, 17, 0, 511, 85, 3], [88, 59, 120, 101, 104, 80, 17, 0, 511, 85, 3], [74, 64, 86, 79, 80, 72, 2, 0, 511, 85, 3], [74, 81, 86, 96, 80, 88, 2, 0, 511, 85, 3]],
    "ip-map-distance": [[2961607022], [31, 31, 129, 129, 80, 80, 100], [47, 64, 79, 115, 62, 88, 17, 0, 511, 85, 3]],
    "ip-map-road": [[471317468], [26, 26, 134, 134, 80, 80, 100], [45, 45, 67, 115, 56, 80, 12, 0, 511, 85, 7], [95, 45, 117, 115, 106, 80, 12, 0, 511, 85, 6], [74, 69, 86, 91, 80, 80, 3, 0, 511, 85, 3], [74, 45, 86, 67, 80, 56, 3, 0, 511, 85, 3], [74, 93, 86, 115, 80, 104, 3, 0, 511, 85, 3]],
    "ip-market-analysis": [[4003316075], [26, 35, 134, 125, 81, 77, 100], [62, 50, 118, 62, 90, 56, 9, 0, 511, 85, 3], [43, 50, 60, 62, 52, 56, 2, 0, 511, 85, 3]],
    "ip-mascara": [[3886006005], [35, 26, 77, 136, 56, 89, 61], [83, 55, 125, 136, 104, 95, 39]],
    "ip-mask": [[289646304], [26, 35, 134, 125, 80, 79, 100], [59, 67, 101, 108, 80, 87, 15, 0, 511, 85, 4]],
    "ip-mask-one": [[1559333508], [43, 108, 117, 136, 80, 123, 20], [43, 26, 117, 54, 80, 39, 20], [62, 86, 98, 114, 80, 100, 16], [52, 57, 79, 86, 66, 71, 11], [81, 57, 108, 86, 94, 71, 11], [31, 55, 46, 106, 38, 81, 11], [114, 55, 129, 106, 122, 81, 11]],
    "ip-maslow-pyramids": [[2431440923], [52, 26, 108, 136, 80, 70, 47], [21, 78, 70, 131, 46, 110, 26], [91, 78, 139, 131, 114, 110, 26]],
    "ip-master": [[635272807], [40, 26, 120, 136, 80, 88, 77], [55, 45, 105, 86, 80, 65, 23]],
    "ip-medical-box": [[2359121441], [28, 33, 132, 127, 80, 83, 100], [62, 74, 98, 110, 80, 92, 12, 0, 511, 85, 5]],
    "ip-medical-files": [[3714559216], [33, 31, 127, 131, 80, 83, 89], [52, 50, 103, 64, 78, 57, 11]],
    "ip-medical-mark": [[1200739234], [35, 26, 125, 134, 76, 80, 100], [64, 54, 115, 106, 90, 80, 16, 511, 511, 511, 4]],
    "ip-medicine-bottle": [[2526817784], [45, 26, 115, 134, 80, 79, 100], [64, 81, 96, 113, 80, 97, 10, 0, 511, 85, 7]],
    "ip-medicine-bottle-one": [[3964121823], [35, 55, 125, 136, 80, 97, 81], [47, 26, 113, 54, 80, 40, 19], [59, 74, 101, 115, 80, 94, 14, 0, 511, 85, 4]],
    "ip-medicine-chest": [[1803564414], [28, 31, 132, 129, 80, 84, 100], [59, 71, 101, 113, 80, 92, 15, 0, 511, 85, 5]],
    "ip-memory-one": [[1812777157], [28, 83, 132, 131, 80, 107, 50], [28, 31, 132, 78, 80, 55, 50], [91, 100, 113, 113, 102, 106, 3, 0, 511, 85, 5], [47, 100, 60, 113, 54, 106, 2, 0, 511, 85, 5], [67, 100, 79, 113, 73, 106, 1, 0, 511, 85, 5]],
    "ip-message": [[2842186328], [26, 26, 134, 134, 77, 83, 100], [50, 59, 105, 72, 78, 66, 12, 0, 511, 85, 4], [50, 79, 105, 91, 78, 85, 11, 0, 511, 85, 8], [50, 98, 86, 110, 68, 104, 7, 0, 511, 85, 8]],
    "ip-message-emoji": [[339960871], [26, 33, 134, 129, 79, 77, 100], [57, 76, 103, 98, 80, 88, 12, 0, 511, 85, 8], [57, 55, 70, 69, 63, 62, 3, 0, 511, 85, 8], [90, 55, 103, 69, 97, 62, 3, 0, 511, 85, 8]],
    "ip-message-one": [[3804694713], [26, 31, 134, 127, 80, 75, 100], [47, 67, 65, 79, 56, 73, 4, 0, 511, 85, 7], [71, 67, 89, 79, 80, 73, 4, 0, 511, 85, 7], [95, 67, 113, 79, 104, 73, 4, 0, 511, 85, 7]],
    "ip-message-privacy": [[3742362137], [26, 33, 134, 131, 83, 79, 86], [45, 67, 86, 81, 66, 74, 8], [45, 52, 72, 66, 58, 59, 5]],
    "ip-message-security": [[597904429], [26, 33, 134, 131, 82, 79, 86], [45, 67, 86, 81, 66, 74, 8], [45, 52, 72, 66, 58, 59, 5]],
    "ip-message-sent": [[4140739982], [26, 26, 134, 134, 77, 83, 100], [50, 62, 108, 105, 79, 85, 19, 0, 511, 85, 3]],
    "ip-micro-sd": [[542577489], [35, 28, 122, 132, 80, 78, 100], [64, 43, 77, 65, 70, 54, 5, 0, 511, 85, 3], [79, 43, 91, 65, 85, 54, 4, 0, 511, 85, 3], [93, 43, 105, 65, 99, 54, 4, 0, 511, 85, 3]],
    "ip-micro-slr-camera": [[1545598745], [26, 38, 134, 125, 76, 82, 100], [40, 69, 53, 101, 46, 85, 6, 0, 511, 85, 3]],
    "ip-microwave-oven": [[267400424], [26, 31, 134, 131, 80, 78, 61], [40, 52, 93, 95, 67, 74, 31], [98, 67, 120, 95, 109, 78, 5], [98, 52, 120, 66, 109, 59, 3]],
    "ip-milk": [[953227618], [45, 26, 115, 134, 80, 83, 100], [62, 74, 98, 108, 80, 91, 20, 0, 511, 85, 5]],
    "ip-milk-one": [[262635974], [31, 26, 129, 134, 80, 86, 100], [50, 83, 86, 120, 68, 101, 15, 0, 511, 85, 3]],
    "ip-mind-mapping": [[3888152523], [26, 31, 105, 131, 69, 81, 73], [112, 112, 134, 136, 123, 124, 9], [112, 69, 134, 93, 123, 81, 9], [112, 26, 134, 50, 123, 38, 9]],
    "ip-mini-sd-card": [[2372706854], [35, 26, 125, 134, 83, 78, 100], [95, 45, 108, 72, 102, 59, 6, 0, 511, 85, 3], [67, 45, 79, 72, 73, 58, 5, 0, 511, 85, 3], [81, 45, 93, 72, 87, 58, 5, 0, 511, 85, 3]],
    "ip-monitor": [[1342954037], [26, 40, 134, 120, 81, 80, 100], [57, 62, 84, 98, 69, 80, 11, 0, 511, 85, 9]],
    "ip-monitor-one": [[2334894620], [28, 31, 132, 129, 80, 78, 100], [59, 45, 96, 72, 78, 59, 9, 0, 0, 0, 3]],
    "ip-more-app": [[1105462081], [26, 83, 77, 136, 51, 110, 28], [26, 26, 77, 78, 51, 52, 27], [83, 26, 134, 78, 109, 52, 27], [83, 83, 134, 98, 109, 90, 7], [83, 122, 134, 136, 109, 129, 7], [102, 102, 134, 117, 118, 110, 4], [26, 83, 77, 134, 52, 108, 26, 0, 0, 0, 7]],
    "ip-more-three": [[1103116669], [26, 26, 134, 134, 80, 80, 100], [73, 49, 87, 63, 80, 56, 4, 0, 511, 85, 9], [73, 73, 87, 87, 80, 80, 4, 0, 511, 85, 9], [73, 97, 87, 111, 80, 104, 4, 0, 511, 85, 9]],
    "ip-more-two": [[714567252], [26, 26, 134, 134, 80, 80, 100], [71, 71, 89, 89, 80, 80, 5, 0, 511, 85, 7], [47, 71, 65, 89, 56, 80, 5, 0, 511, 85, 7], [95, 71, 113, 89, 104, 80, 5, 0, 511, 85, 7]],
    "ip-mounted": [[4258383687], [47, 55, 113, 136, 80, 94, 70], [38, 26, 122, 54, 80, 40, 30]],
    "ip-move-in-one": [[3401605881], [31, 31, 129, 131, 70, 69, 64], [83, 83, 129, 131, 106, 107, 36]],
    "ip-movie-board": [[2444503896], [26, 31, 134, 129, 79, 75, 100], [45, 74, 115, 86, 80, 80, 11, 0, 511, 85, 8], [45, 93, 86, 105, 66, 99, 6, 0, 511, 85, 8]],
    "ip-multi-picture-carousel": [[14744753], [26, 31, 134, 129, 80, 83, 100], [64, 117, 96, 129, 80, 123, 7, 0, 0, 0, 3], [26, 117, 43, 129, 35, 123, 3, 0, 0, 0, 3], [117, 117, 134, 129, 126, 123, 3, 0, 0, 0, 3], [45, 117, 62, 129, 54, 123, 3, 0, 0, 0, 3], [98, 117, 115, 129, 106, 123, 3, 0, 0, 0, 3]],
    "ip-multicast": [[465967037], [59, 28, 127, 110, 87, 69, 76], [58, 113, 73, 132, 66, 123, 6], [87, 113, 102, 132, 94, 123, 6], [32, 113, 47, 132, 39, 123, 6], [113, 113, 128, 132, 121, 123, 6]],
    "ip-mute": [[762116924], [26, 26, 134, 134, 80, 80, 100], [57, 50, 98, 110, 80, 80, 30, 0, 511, 85, 3]],
    "ip-nail-polish": [[1496603941], [43, 26, 117, 134, 80, 86, 100], [71, 93, 89, 110, 80, 102, 6, 0, 511, 85, 9]],
    "ip-network-drive": [[3796369609], [25, 38, 135, 117, 78, 72, 51], [50, 100, 110, 129, 80, 114, 34], [69, 83, 110, 98, 90, 90, 11], [50, 83, 67, 98, 58, 90, 4]],
    "ip-neutral-face": [[2022223007], [26, 26, 134, 134, 80, 81, 100], [57, 91, 103, 103, 80, 97, 11, 0, 511, 85, 7], [57, 59, 70, 74, 63, 67, 3, 0, 511, 85, 8], [90, 59, 103, 74, 97, 67, 3, 0, 511, 85, 8]],
    "ip-newlybuild": [[3055878172], [28, 28, 132, 129, 79, 80, 100], [45, 76, 81, 113, 63, 94, 13, 0, 511, 85, 5]],
    "ip-newspaper-folding": [[301530866], [31, 26, 129, 134, 79, 80, 100], [45, 83, 79, 96, 62, 90, 6, 0, 511, 85, 3], [45, 64, 77, 77, 61, 70, 5, 0, 511, 85, 3], [45, 45, 74, 58, 60, 51, 5, 0, 511, 85, 3]],
    "ip-nine-key": [[343468884], [31, 31, 129, 129, 81, 80, 100], [62, 50, 101, 108, 82, 79, 30, 0, 511, 85, 8]],
    "ip-nintendo-switch": [[3454361962], [31, 31, 77, 131, 55, 81, 50], [83, 31, 129, 131, 105, 81, 50]],
    "ip-no-shooting": [[3514254995], [26, 31, 134, 129, 80, 82, 100], [55, 62, 105, 113, 80, 87, 29, 0, 511, 85, 5]],
    "ip-notebook-and-pen": [[3162216529], [26, 31, 101, 131, 63, 81, 72], [102, 31, 134, 131, 118, 79, 28]],
    "ip-notebook-one": [[791134912], [35, 26, 125, 134, 78, 78, 100], [74, 64, 105, 77, 90, 70, 6, 0, 511, 85, 7], [74, 45, 105, 58, 90, 51, 6, 0, 511, 85, 7]],
    "ip-notes": [[99676882], [35, 26, 125, 134, 79, 82, 100], [55, 64, 105, 77, 80, 71, 11, 0, 511, 85, 7], [55, 83, 105, 96, 80, 90, 11, 0, 511, 85, 7]],
    "ip-nuclear-plant": [[2964087210], [26, 26, 134, 134, 81, 92, 100], [74, 26, 105, 48, 90, 37, 7, 0, 0, 0, 3]],
    "ip-nurse-cap": [[2235103967], [26, 40, 134, 119, 80, 80, 100], [64, 64, 96, 96, 80, 80, 14, 0, 511, 85, 5]],
    "ip-one-key": [[103044321], [31, 31, 129, 129, 81, 79, 100], [67, 47, 91, 110, 83, 76, 18, 0, 511, 85, 5]],
    "ip-one-to-many": [[223328330], [26, 33, 134, 127, 81, 80, 100], [86, 59, 117, 101, 102, 80, 17, 0, 511, 85, 6], [43, 59, 65, 101, 57, 78, 10, 0, 511, 85, 5], [69, 64, 81, 79, 75, 72, 2, 0, 511, 85, 3], [69, 81, 81, 96, 75, 88, 2, 0, 511, 85, 3]],
    "ip-one-to-one": [[2695834226], [26, 33, 134, 127, 80, 80, 100], [91, 59, 113, 101, 105, 78, 10, 0, 511, 85, 6], [45, 59, 67, 101, 59, 78, 10, 0, 511, 85, 8], [74, 64, 86, 79, 80, 72, 2, 0, 511, 85, 3], [74, 81, 86, 96, 80, 88, 2, 0, 511, 85, 3]],
    "ip-online-meeting": [[2656603190], [26, 35, 134, 132, 79, 79, 100], [64, 55, 77, 101, 71, 78, 9, 0, 511, 85, 7], [45, 62, 58, 93, 51, 78, 6, 0, 511, 85, 7], [102, 62, 115, 93, 109, 78, 6, 0, 511, 85, 7], [83, 67, 96, 89, 90, 78, 4, 0, 511, 85, 7]],
    "ip-open-an-account": [[2296500276], [31, 31, 134, 133, 79, 79, 69], [52, 47, 108, 105, 80, 75, 31]],
    "ip-open-door": [[1916262196], [31, 26, 129, 134, 79, 80, 100], [83, 69, 96, 91, 90, 80, 4, 0, 511, 85, 7]],
    "ip-optional": [[672912825], [31, 31, 129, 129, 80, 80, 100], [50, 62, 110, 96, 80, 79, 21, 0, 511, 85, 8]],
    "ip-order": [[4107450044], [35, 26, 125, 134, 80, 79, 100], [62, 62, 98, 113, 80, 87, 17, 0, 511, 85, 9]],
    "ip-oscillator": [[2759538168], [33, 26, 127, 134, 80, 69, 100], [81, 40, 93, 53, 87, 47, 2, 0, 511, 85, 3], [67, 40, 79, 53, 73, 46, 2, 0, 511, 85, 3]],
    "ip-outdoor": [[2972886967], [26, 40, 134, 131, 77, 100, 84], [93, 26, 129, 64, 111, 45, 16]],
    "ip-outgoing": [[2732545829], [26, 91, 134, 124, 80, 107, 54], [26, 33, 134, 76, 88, 55, 46]],
    "ip-oven": [[1940790446], [26, 35, 134, 129, 80, 78, 100], [45, 55, 96, 96, 70, 76, 26, 0, 511, 85, 7], [102, 86, 120, 98, 111, 92, 3, 0, 511, 85, 3], [102, 69, 120, 81, 111, 75, 3, 0, 511, 85, 3], [105, 52, 117, 65, 111, 58, 2, 0, 511, 85, 5]],
    "ip-pad": [[2566013424], [31, 26, 129, 134, 79, 80, 100], [95, 43, 110, 58, 103, 50, 3, 0, 511, 85, 6], [73, 105, 87, 120, 80, 112, 2, 0, 0, 0, 3]],
    "ip-page-template": [[1945196800], [26, 26, 84, 93, 55, 59, 37], [26, 98, 134, 133, 80, 116, 36], [90, 26, 134, 93, 112, 59, 27], [26, 26, 84, 91, 55, 58, 31, 0, 0, 0, 7]],
    "ip-painted-eggshell": [[680391598], [35, 26, 125, 134, 79, 83, 100], [64, 98, 81, 115, 73, 106, 6, 0, 511, 85, 3], [55, 83, 67, 95, 61, 89, 3, 0, 511, 85, 4]],
    "ip-painted-screen": [[2423307040], [28, 40, 132, 120, 77, 80, 100], [47, 57, 60, 86, 54, 72, 7, 0, 511, 85, 5], [47, 91, 60, 103, 54, 97, 2, 0, 511, 85, 5]],
    "ip-paper-money": [[2622941572], [26, 33, 134, 127, 80, 80, 100], [57, 52, 103, 110, 80, 79, 30, 0, 511, 85, 5]],
    "ip-paragraph-rectangle": [[219363389], [31, 38, 67, 76, 49, 57, 26], [31, 86, 129, 100, 80, 93, 24], [31, 110, 129, 124, 80, 117, 24], [74, 38, 129, 52, 102, 45, 13], [74, 62, 129, 76, 102, 69, 13]],
    "ip-paragraph-round": [[966965340], [31, 86, 129, 100, 80, 93, 25], [31, 110, 129, 124, 80, 117, 25], [33, 38, 69, 76, 51, 57, 22], [74, 38, 129, 52, 102, 45, 14], [74, 62, 129, 76, 102, 69, 14]],
    "ip-paragraph-triangle": [[490837765], [31, 86, 129, 100, 80, 93, 26], [31, 110, 129, 124, 80, 117, 26], [31, 37, 65, 77, 45, 57, 20], [74, 38, 129, 52, 102, 45, 14], [74, 62, 129, 76, 102, 69, 14]],
    "ip-passport": [[4195924372], [40, 26, 120, 134, 80, 82, 100], [64, 64, 96, 96, 80, 80, 14, 0, 511, 85, 3], [64, 98, 96, 110, 80, 104, 6, 0, 511, 85, 3]],
    "ip-pause-one": [[2444684125], [26, 26, 134, 134, 80, 80, 100], [62, 59, 74, 101, 68, 80, 9, 0, 511, 85, 9], [86, 59, 98, 101, 92, 80, 9, 0, 511, 85, 9]],
    "ip-pay-code": [[2939488200], [26, 26, 134, 134, 80, 80, 100], [64, 55, 77, 105, 71, 80, 9, 0, 511, 85, 7], [83, 55, 96, 105, 90, 80, 9, 0, 511, 85, 7], [45, 55, 58, 105, 51, 80, 9, 0, 511, 85, 7], [102, 55, 115, 105, 109, 80, 9, 0, 511, 85, 7]],
    "ip-pay-code-one": [[3533355165], [35, 57, 101, 124, 73, 85, 19], [31, 31, 67, 69, 49, 50, 19], [93, 31, 129, 69, 111, 50, 19], [31, 93, 67, 131, 49, 112, 19], [93, 93, 129, 131, 111, 112, 19], [107, 74, 125, 88, 116, 81, 3], [74, 35, 86, 54, 80, 45, 2], [74, 105, 86, 122, 80, 114, 3, 0, 0, 0, 3]],
    "ip-people": [[3095907926], [31, 83, 129, 131, 80, 108, 72], [57, 31, 103, 78, 80, 54, 28]],
    "ip-people-bottom": [[4046248077], [26, 83, 110, 131, 68, 108, 62], [45, 31, 91, 78, 68, 54, 28], [93, 55, 134, 83, 114, 68, 10]],
    "ip-people-bottom-card": [[680213965], [26, 26, 134, 122, 80, 79, 100], [52, 52, 108, 108, 80, 80, 28, 0, 0, 0, 3]],
    "ip-people-delete": [[3492803534], [45, 31, 91, 78, 68, 54, 41], [31, 83, 93, 131, 60, 108, 41], [95, 91, 127, 124, 111, 107, 18], [45, 31, 91, 77, 68, 54, 36, 0, 0, 0, 7]],
    "ip-people-delete-one": [[4237698659], [26, 83, 110, 131, 68, 108, 60], [45, 31, 91, 78, 68, 54, 28], [98, 52, 129, 86, 114, 69, 12]],
    "ip-people-download": [[2506819294], [45, 31, 91, 78, 68, 54, 42], [31, 83, 93, 131, 60, 108, 42], [95, 88, 127, 126, 111, 109, 16], [45, 31, 91, 77, 68, 54, 37, 0, 0, 0, 7]],
    "ip-people-left": [[2223541473], [26, 83, 110, 131, 68, 108, 62], [45, 31, 91, 78, 68, 54, 28], [107, 43, 134, 86, 122, 64, 10]],
    "ip-people-minus": [[3080423437], [31, 31, 93, 131, 64, 81, 88], [88, 100, 129, 114, 109, 107, 12]],
    "ip-people-minus-one": [[2627739928], [26, 83, 110, 131, 68, 108, 63], [45, 31, 91, 78, 68, 54, 29], [93, 62, 134, 76, 114, 69, 8]],
    "ip-people-plus": [[1624241838], [31, 31, 129, 129, 73, 88, 100], [45, 31, 91, 77, 68, 54, 35, 0, 0, 0, 7]],
    "ip-people-plus-one": [[3191089301], [26, 47, 134, 131, 76, 101, 73], [45, 31, 91, 78, 68, 54, 27]],
    "ip-people-right": [[2093988068], [26, 83, 110, 131, 68, 108, 61], [45, 31, 91, 78, 68, 54, 28], [107, 43, 134, 86, 119, 64, 10]],
    "ip-people-safe-one": [[2641419220], [83, 79, 129, 131, 106, 103, 40], [57, 26, 103, 74, 80, 50, 39], [26, 76, 81, 129, 49, 97, 21]],
    "ip-people-search": [[1868780893], [31, 83, 125, 131, 76, 108, 61], [45, 31, 91, 78, 68, 54, 39]],
    "ip-people-search-one": [[1502818161], [57, 26, 103, 74, 80, 50, 41], [86, 83, 134, 129, 108, 106, 37], [26, 76, 81, 129, 49, 97, 22]],
    "ip-people-speak": [[3841250905], [26, 83, 110, 131, 68, 108, 58], [45, 31, 91, 78, 68, 54, 26], [112, 26, 129, 83, 121, 54, 10], [95, 35, 110, 74, 103, 55, 6]],
    "ip-people-top": [[915051744], [26, 83, 110, 131, 68, 108, 61], [45, 31, 91, 78, 68, 54, 28], [93, 50, 134, 78, 114, 65, 10]],
    "ip-people-top-card": [[2610962958], [26, 35, 134, 132, 80, 79, 100], [52, 50, 108, 105, 80, 78, 27, 0, 0, 0, 3]],
    "ip-people-unknown": [[2103848622], [26, 47, 134, 131, 80, 98, 75], [45, 31, 91, 78, 68, 54, 25]],
    "ip-people-upload": [[2341908860], [45, 31, 91, 78, 68, 54, 42], [31, 83, 93, 131, 60, 108, 42], [95, 88, 127, 126, 111, 105, 16], [45, 31, 91, 77, 68, 54, 37, 0, 0, 0, 7]],
    "ip-peoples": [[3384555744], [26, 83, 110, 131, 68, 108, 57], [45, 31, 91, 78, 68, 54, 26], [94, 33, 115, 76, 105, 55, 8], [111, 85, 134, 131, 125, 107, 8]],
    "ip-peoples-two": [[4253490953], [26, 83, 134, 131, 80, 108, 60], [38, 31, 103, 78, 73, 55, 33], [102, 34, 122, 75, 112, 55, 7]],
    "ip-percentage": [[1050068059], [31, 31, 129, 131, 80, 81, 44], [31, 31, 67, 69, 49, 50, 28], [93, 93, 129, 131, 111, 112, 28]],
    "ip-perfume": [[4058174370], [31, 26, 129, 134, 80, 85, 100], [76, 40, 84, 48, 80, 44, 1, 0, 511, 85, 3]],
    "ip-permissions": [[3285770950], [26, 40, 134, 126, 81, 83, 79], [40, 91, 110, 105, 75, 98, 15], [40, 71, 72, 86, 56, 78, 7]],
    "ip-personal-collection": [[2696200292], [57, 26, 103, 74, 80, 50, 40], [83, 83, 129, 131, 106, 105, 39], [26, 76, 81, 129, 49, 97, 21], [57, 26, 103, 72, 80, 49, 37, 0, 0, 0, 5]],
    "ip-personal-privacy": [[556433630], [81, 76, 127, 129, 104, 106, 43], [57, 26, 103, 74, 80, 50, 37], [26, 76, 81, 129, 49, 97, 20]],
    "ip-pesticide": [[1869528416], [38, 26, 122, 134, 79, 82, 100], [90, 71, 103, 113, 97, 91, 8, 0, 511, 85, 6]],
    "ip-petrol": [[1893189006], [26, 31, 129, 129, 81, 79, 100], [64, 71, 96, 113, 80, 94, 15, 0, 511, 85, 5]],
    "ip-phone": [[2094828348], [35, 26, 125, 134, 80, 84, 100], [69, 105, 91, 117, 80, 111, 4, 0, 511, 85, 5]],
    "ip-phone-incoming": [[3985944155], [32, 40, 123, 132, 75, 88, 76], [86, 33, 129, 78, 106, 59, 24]],
    "ip-phone-incoming-one": [[4130951699], [27, 40, 118, 132, 70, 88, 78], [79, 31, 130, 83, 102, 57, 22]],
    "ip-phone-missed": [[747924211], [33, 37, 124, 130, 76, 86, 84], [89, 38, 122, 73, 105, 56, 16]],
    "ip-phone-one": [[2354492765], [28, 28, 132, 133, 80, 81, 50], [43, 45, 74, 117, 58, 81, 25], [76, 45, 117, 117, 97, 77, 25]],
    "ip-phone-outgoing": [[2352372811], [29, 40, 120, 132, 73, 88, 75], [83, 33, 127, 78, 107, 53, 25]],
    "ip-phone-outgoing-one": [[2842215393], [29, 40, 120, 132, 73, 88, 77], [81, 31, 132, 83, 109, 57, 23]],
    "ip-phone-video-call": [[740384859], [29, 40, 120, 132, 73, 88, 69], [81, 28, 134, 66, 107, 47, 31]],
    "ip-pic": [[765063070], [28, 35, 132, 125, 79, 80, 100], [47, 52, 67, 72, 57, 62, 5, 0, 0, 0, 3]],
    "ip-picture-one": [[4273679943], [31, 31, 129, 131, 80, 85, 83], [47, 47, 84, 86, 66, 66, 17]],
    "ip-pinwheel": [[380662409], [81, 43, 134, 136, 99, 84, 50], [26, 26, 79, 119, 61, 77, 50], [81, 43, 134, 79, 103, 65, 25, 0, 0, 0, 3]],
    "ip-play": [[1652352039], [26, 26, 134, 134, 80, 80, 100], [64, 57, 105, 103, 80, 80, 24, 0, 511, 85, 6]],
    "ip-play-basketball": [[1523890691], [28, 31, 129, 131, 84, 81, 95], [57, 26, 74, 45, 66, 35, 5]],
    "ip-play-two": [[411248587], [31, 31, 129, 129, 79, 80, 100], [61, 55, 105, 105, 78, 80, 25, 0, 511, 85, 9]],
    "ip-play-volleyball": [[1057182425], [26, 26, 120, 136, 80, 79, 94], [112, 64, 129, 83, 121, 74, 6]],
    "ip-play-wrong": [[1448636712], [26, 26, 134, 136, 74, 75, 84], [95, 95, 127, 129, 111, 112, 16]],
    "ip-playback-progress": [[3680880743], [26, 28, 134, 132, 79, 78, 100], [69, 50, 96, 81, 80, 66, 10, 0, 511, 85, 9]],
    "ip-plug": [[3913619701], [31, 26, 129, 134, 80, 83, 100], [69, 74, 91, 86, 80, 80, 5, 0, 511, 85, 9]],
    "ip-plug-one": [[253397266], [35, 26, 115, 134, 77, 82, 100], [69, 74, 91, 86, 80, 80, 5, 0, 511, 85, 9]],
    "ip-poker": [[3064342945], [26, 26, 129, 134, 80, 79, 100], [102, 98, 115, 120, 109, 109, 4, 0, 511, 85, 3]],
    "ip-pot": [[2205212240], [26, 74, 134, 121, 73, 99, 78], [62, 40, 74, 78, 68, 59, 9], [81, 45, 93, 74, 87, 59, 6], [43, 45, 55, 74, 49, 59, 6]],
    "ip-potentiometer": [[3130602814], [26, 26, 134, 136, 80, 77, 91], [55, 98, 67, 131, 61, 114, 5], [93, 98, 105, 131, 99, 114, 5], [74, 98, 86, 134, 80, 116, 7, 0, 0, 0, 3]],
    "ip-pouting-face": [[2324873987], [26, 26, 134, 134, 80, 82, 100], [57, 86, 103, 108, 80, 98, 17, 0, 511, 85, 4], [52, 59, 74, 77, 63, 68, 5, 0, 511, 85, 5], [86, 59, 108, 77, 97, 68, 5, 0, 511, 85, 5]],
    "ip-power-supply": [[2041014941], [36, 31, 124, 134, 80, 79, 100], [74, 45, 86, 72, 80, 59, 6, 0, 511, 85, 3]],
    "ip-power-supply-one": [[3861059362], [35, 26, 125, 134, 84, 80, 100], [59, 67, 101, 79, 80, 73, 10, 0, 511, 85, 4]],
    "ip-powerpoint": [[18238726], [31, 31, 129, 129, 79, 79, 100], [62, 52, 98, 108, 78, 75, 26, 0, 511, 85, 9]],
    "ip-ppt": [[1798508221], [26, 35, 134, 129, 80, 76, 100], [69, 55, 93, 91, 80, 73, 11, 0, 511, 85, 8]],
    "ip-preschool": [[2733938445], [26, 33, 134, 127, 80, 82, 100], [64, 57, 96, 89, 80, 73, 8, 0, 511, 85, 3], [50, 50, 62, 96, 56, 73, 7, 0, 511, 85, 3], [98, 50, 110, 96, 104, 73, 7, 0, 511, 85, 3]],
    "ip-prescription": [[1991131768], [35, 31, 125, 129, 78, 82, 100], [50, 74, 91, 115, 70, 94, 16, 0, 511, 85, 3]],
    "ip-printer-two": [[3619809819], [31, 31, 129, 131, 81, 86, 96], [45, 79, 65, 93, 55, 86, 4]],
    "ip-projector": [[957450970], [26, 38, 134, 121, 84, 81, 93], [40, 74, 72, 88, 56, 81, 7]],
    "ip-projector-one": [[2234388304], [26, 40, 134, 117, 77, 84, 100], [83, 86, 115, 98, 99, 92, 8, 0, 511, 85, 8], [55, 86, 67, 98, 61, 92, 2, 0, 511, 85, 8]],
    "ip-projector-three": [[482215920], [26, 38, 134, 121, 84, 81, 93], [40, 74, 72, 88, 56, 81, 7]],
    "ip-projector-two": [[2386609305], [26, 40, 134, 125, 81, 77, 100], [79, 57, 115, 93, 97, 75, 17, 0, 511, 85, 5], [45, 62, 72, 74, 59, 68, 5, 0, 511, 85, 3], [45, 76, 67, 89, 56, 82, 4, 0, 511, 85, 3]],
    "ip-public-toilet": [[2929417864], [79, 31, 125, 131, 102, 83, 52], [40, 31, 77, 131, 58, 82, 48], [86, 31, 117, 62, 102, 46, 14, 0, 0, 0, 3]],
    "ip-pull-door": [[2768065840], [31, 26, 129, 134, 79, 80, 100], [59, 69, 72, 91, 66, 80, 4, 0, 511, 85, 3]],
    "ip-pull-requests": [[1690452016], [74, 26, 127, 136, 104, 81, 52], [33, 26, 65, 136, 49, 81, 48]],
    "ip-push-door": [[1336668766], [31, 31, 129, 129, 78, 80, 100], [59, 69, 72, 91, 66, 80, 4, 0, 511, 85, 3]],
    "ip-rabbit": [[2904075629], [33, 26, 127, 134, 80, 79, 100], [74, 101, 86, 114, 80, 107, 2, 0, 511, 85, 4], [59, 87, 72, 99, 66, 93, 2, 0, 511, 85, 4], [88, 87, 101, 99, 94, 93, 2, 0, 511, 85, 4]],
    "ip-radiation": [[1866604956], [26, 31, 134, 136, 80, 81, 96], [71, 71, 89, 90, 80, 81, 4], [47, 92, 113, 134, 80, 114, 32, 0, 0, 0, 4]],
    "ip-radio": [[2427715223], [28, 26, 132, 127, 78, 84, 100], [45, 69, 86, 110, 66, 90, 18, 0, 511, 85, 3], [88, 74, 115, 86, 102, 80, 4, 0, 511, 85, 3], [88, 93, 115, 105, 102, 99, 4, 0, 511, 85, 3]],
    "ip-radio-one": [[391622208], [28, 31, 132, 131, 80, 79, 67], [43, 67, 89, 114, 66, 90, 23], [93, 69, 115, 112, 104, 91, 10]],
    "ip-radio-two": [[2406570196], [26, 26, 134, 134, 80, 80, 100], [55, 55, 105, 105, 80, 80, 28, 0, 511, 85, 5]],
    "ip-ranking-list": [[582014492], [26, 35, 134, 125, 80, 81, 100], [74, 57, 86, 103, 80, 80, 9, 0, 511, 85, 8], [55, 69, 67, 103, 61, 86, 7, 0, 511, 85, 8], [93, 74, 105, 103, 99, 88, 6, 0, 511, 85, 8]],
    "ip-receive": [[2881185628], [27, 33, 133, 129, 77, 79, 100], [52, 76, 84, 89, 68, 82, 7, 0, 511, 85, 7]],
    "ip-recent-views-sort": [[1668600107], [31, 28, 129, 133, 80, 86, 62], [47, 38, 113, 81, 80, 59, 38]],
    "ip-record": [[317275318], [28, 31, 132, 129, 80, 81, 100], [59, 74, 103, 115, 80, 96, 16, 0, 511, 85, 3], [52, 31, 108, 43, 80, 37, 10, 0, 0, 0, 3]],
    "ip-record-player": [[2013191256], [28, 35, 132, 126, 74, 80, 67], [62, 52, 117, 110, 90, 81, 33]],
    "ip-rectangular-circular-connection": [[3215509675], [76, 47, 129, 117, 108, 82, 40], [31, 33, 72, 76, 51, 55, 31], [33, 91, 70, 129, 51, 110, 29]],
    "ip-rectangular-circular-separation": [[3091222523], [26, 33, 134, 90, 66, 69, 68], [93, 91, 129, 129, 111, 110, 32], [31, 33, 72, 74, 51, 54, 31, 0, 0, 0, 3]],
    "ip-reduce": [[1022706810], [31, 31, 129, 129, 80, 80, 100], [55, 74, 105, 86, 80, 80, 12, 0, 511, 85, 9]],
    "ip-reduce-one": [[1027556468], [26, 26, 134, 134, 80, 80, 100], [55, 74, 105, 86, 80, 80, 13, 0, 511, 85, 9]],
    "ip-reduce-two": [[1006010204], [31, 31, 129, 129, 80, 80, 100], [48, 48, 67, 67, 59, 59, 5, 0, 511, 85, 5], [93, 48, 112, 67, 101, 59, 5, 0, 511, 85, 5], [48, 93, 67, 112, 59, 101, 5, 0, 511, 85, 5], [93, 93, 112, 112, 101, 101, 5, 0, 511, 85, 5]],
    "ip-reduce-user": [[2978328601], [31, 26, 129, 136, 80, 75, 90], [62, 110, 98, 124, 80, 117, 10]],
    "ip-refrigerator": [[787942209], [38, 26, 117, 134, 76, 78, 100], [52, 86, 65, 108, 58, 97, 5, 0, 511, 85, 3], [52, 43, 65, 65, 59, 54, 5, 0, 511, 85, 3]],
    "ip-relieved-face": [[2608521122], [26, 26, 134, 134, 80, 81, 100], [50, 62, 77, 79, 63, 70, 7, 0, 511, 85, 5], [83, 62, 110, 79, 97, 70, 7, 0, 511, 85, 5]],
    "ip-remind-disable": [[34586091], [26, 26, 134, 134, 80, 84, 100], [62, 57, 98, 93, 80, 75, 18, 0, 511, 85, 6]],
    "ip-remote-control": [[3928044194], [43, 26, 117, 134, 80, 78, 100], [59, 40, 101, 72, 80, 56, 21, 0, 0, 0, 3], [64, 88, 96, 120, 80, 104, 13, 0, 0, 0, 3], [71, 74, 89, 86, 80, 80, 3, 0, 0, 0, 3]],
    "ip-remote-control-one": [[2771714956], [43, 26, 117, 136, 80, 83, 93], [57, 55, 77, 69, 67, 62, 4], [83, 55, 103, 69, 93, 62, 4], [57, 40, 69, 53, 63, 46, 2, 0, 0, 0, 3]],
    "ip-replay-music": [[3834194594], [31, 31, 129, 131, 82, 77, 77], [67, 59, 103, 102, 81, 81, 23]],
    "ip-report": [[1233883712], [26, 26, 115, 114, 76, 75, 83], [35, 117, 125, 131, 80, 124, 17]],
    "ip-reverse-operation-in": [[3365557307], [31, 28, 129, 132, 80, 80, 100], [47, 57, 69, 89, 57, 73, 8, 0, 511, 85, 5], [91, 71, 113, 103, 103, 87, 8, 0, 511, 85, 5]],
    "ip-reverse-operation-out": [[1266473317], [31, 28, 129, 132, 80, 80, 100], [91, 71, 113, 103, 101, 87, 8, 0, 511, 85, 5], [47, 57, 69, 89, 59, 73, 8, 0, 511, 85, 5]],
    "ip-right-c": [[3659591778], [26, 26, 134, 134, 80, 80, 100], [67, 52, 101, 108, 82, 80, 19, 0, 511, 85, 5]],
    "ip-right-expand": [[2519867516], [50, 31, 129, 131, 90, 81, 89], [31, 31, 43, 131, 37, 81, 11]],
    "ip-right-run": [[2482668265], [31, 28, 129, 132, 80, 80, 100], [47, 57, 69, 89, 57, 73, 8, 0, 511, 85, 5], [91, 71, 113, 103, 101, 87, 8, 0, 511, 85, 5]],
    "ip-right-square": [[3308214462], [31, 31, 129, 129, 80, 80, 100], [62, 50, 98, 110, 79, 80, 19, 0, 511, 85, 8]],
    "ip-right-user": [[2821349178], [31, 26, 129, 136, 80, 75, 86], [59, 102, 101, 136, 80, 120, 14]],
    "ip-ring": [[3198547188], [31, 41, 129, 136, 80, 95, 82], [65, 26, 95, 58, 80, 42, 18]],
    "ip-robot": [[4141624260], [26, 28, 134, 133, 80, 84, 78], [55, 74, 105, 107, 80, 90, 22]],
    "ip-robot-one": [[2693228560], [26, 31, 134, 129, 80, 89, 100], [64, 98, 96, 110, 80, 104, 7, 0, 511, 85, 8], [57, 79, 69, 91, 63, 85, 2, 0, 511, 85, 8], [91, 79, 103, 91, 97, 85, 2, 0, 511, 85, 8]],
    "ip-rocket-one": [[1751852157], [31, 27, 129, 136, 80, 79, 94], [55, 112, 67, 131, 61, 122, 3], [93, 112, 105, 131, 99, 122, 3]],
    "ip-rotate": [[3095029827], [45, 74, 129, 131, 87, 102, 74], [31, 31, 121, 71, 68, 49, 26]],
    "ip-round-socket": [[823105146], [26, 26, 134, 134, 80, 80, 100], [52, 79, 69, 105, 61, 92, 6, 0, 511, 85, 3], [91, 79, 108, 105, 99, 92, 6, 0, 511, 85, 3], [74, 47, 86, 74, 80, 61, 6, 0, 511, 85, 7]],
    "ip-router": [[2386036206], [26, 35, 134, 129, 79, 94, 100], [50, 100, 81, 113, 66, 106, 7, 0, 511, 85, 5], [93, 100, 105, 113, 99, 106, 2, 0, 511, 85, 5]],
    "ip-rs-male": [[4057724906], [27, 50, 133, 115, 80, 82, 100], [71, 83, 89, 96, 80, 90, 4, 0, 511, 85, 3], [52, 83, 69, 96, 61, 90, 4, 0, 511, 85, 3], [91, 83, 108, 96, 99, 90, 4, 0, 511, 85, 3], [62, 69, 79, 81, 70, 75, 4, 0, 511, 85, 3], [81, 69, 98, 81, 90, 75, 4, 0, 511, 85, 3]],
    "ip-rss": [[187461442], [35, 26, 125, 134, 80, 78, 100], [59, 50, 101, 91, 80, 70, 15, 0, 511, 85, 9]],
    "ip-run-left": [[1316207243], [31, 28, 129, 132, 80, 80, 100], [47, 57, 69, 89, 59, 73, 8, 0, 511, 85, 5], [91, 71, 113, 103, 103, 87, 8, 0, 511, 85, 5]],
    "ip-sailboat": [[1827362016], [31, 26, 129, 98, 81, 69, 53], [26, 98, 134, 131, 80, 115, 47]],
    "ip-sailboat-one": [[1929906036], [28, 28, 132, 132, 79, 93, 100], [33, 28, 79, 103, 62, 73, 33, 0, 0, 0, 3], [81, 47, 127, 103, 99, 81, 26, 0, 0, 0, 3]],
    "ip-sales-report": [[214756832], [33, 26, 127, 134, 81, 81, 100], [93, 59, 105, 101, 99, 80, 10, 0, 511, 85, 4], [74, 69, 86, 101, 80, 85, 7, 0, 511, 85, 8], [55, 79, 67, 101, 61, 90, 5, 0, 511, 85, 4]],
    "ip-save": [[2038584553], [31, 31, 129, 129, 77, 80, 100], [50, 79, 110, 91, 80, 85, 12, 0, 511, 85, 8], [50, 98, 86, 110, 68, 104, 7, 0, 511, 85, 7]],
    "ip-scan-setting": [[3098588450], [28, 28, 132, 132, 80, 80, 100], [67, 43, 93, 62, 80, 54, 6, 0, 511, 85, 3], [43, 67, 62, 93, 54, 80, 6, 0, 511, 85, 3], [98, 67, 117, 93, 106, 80, 6, 0, 511, 85, 3], [67, 98, 93, 117, 80, 106, 6, 0, 511, 85, 3]],
    "ip-schedule": [[384486086], [26, 31, 134, 125, 79, 81, 100], [50, 91, 110, 103, 80, 97, 12, 0, 511, 85, 8], [50, 71, 89, 84, 69, 78, 8, 0, 511, 85, 8]],
    "ip-scoreboard": [[532159644], [26, 31, 134, 125, 81, 83, 100], [90, 62, 117, 108, 104, 85, 15, 0, 511, 85, 5], [41, 62, 65, 108, 56, 83, 11, 0, 511, 85, 4]],
    "ip-sd": [[3761658093], [38, 28, 122, 132, 81, 77, 100], [95, 43, 108, 65, 102, 54, 5, 0, 511, 85, 3], [67, 43, 79, 65, 73, 54, 5, 0, 511, 85, 3], [81, 43, 93, 65, 87, 54, 5, 0, 511, 85, 3]],
    "ip-sd-card": [[1454930185], [35, 26, 125, 134, 81, 77, 100], [95, 45, 108, 72, 102, 59, 6, 0, 511, 85, 3], [67, 45, 79, 72, 73, 58, 5, 0, 511, 85, 3], [81, 45, 93, 72, 87, 58, 5, 0, 511, 85, 3]],
    "ip-seo": [[1250035038], [26, 35, 134, 125, 81, 80, 100], [93, 59, 120, 103, 106, 81, 14, 0, 511, 85, 3], [40, 58, 67, 102, 54, 80, 12, 0, 511, 85, 3], [69, 59, 91, 103, 79, 81, 12, 0, 511, 85, 3]],
    "ip-seo-folder": [[3654531874], [28, 31, 132, 129, 77, 84, 100], [50, 69, 74, 105, 61, 87, 10, 0, 511, 85, 6], [79, 93, 110, 105, 95, 99, 6, 0, 511, 85, 6]],
    "ip-server": [[2981417545], [26, 83, 134, 136, 80, 110, 50], [26, 26, 134, 78, 80, 52, 50], [64, 102, 77, 115, 70, 109, 2, 0, 511, 85, 7], [45, 102, 58, 115, 51, 109, 2, 0, 511, 85, 7]],
    "ip-setting": [[2125848478], [26, 26, 134, 134, 80, 80, 100], [62, 62, 98, 98, 80, 80, 16, 0, 511, 85, 7]],
    "ip-setting-one": [[949658815], [26, 33, 134, 127, 80, 80, 100], [62, 62, 98, 98, 80, 80, 21, 0, 511, 85, 8]],
    "ip-setting-two": [[1937985481], [26, 28, 134, 132, 80, 80, 100], [57, 57, 103, 103, 80, 80, 24, 0, 511, 85, 3]],
    "ip-setting-web": [[2316979462], [26, 35, 134, 127, 80, 77, 100], [55, 50, 67, 62, 61, 56, 2, 0, 511, 85, 3]],
    "ip-seven-key": [[2959363798], [31, 31, 129, 129, 80, 79, 100], [62, 52, 98, 108, 80, 74, 20, 0, 511, 85, 9]],
    "ip-shake": [[2934988827], [50, 31, 110, 131, 80, 81, 72], [26, 40, 48, 121, 36, 81, 14], [112, 40, 134, 121, 124, 81, 14], [69, 100, 91, 113, 80, 106, 4, 0, 511, 85, 5]],
    "ip-shaver-one": [[314583254], [45, 26, 115, 136, 80, 72, 80], [64, 67, 96, 114, 80, 91, 20]],
    "ip-ship": [[4233017449], [31, 26, 129, 134, 80, 83, 100], [40, 112, 120, 134, 80, 123, 24, 0, 0, 0, 3]],
    "ip-shopping-bag": [[1267571552], [28, 28, 132, 132, 80, 85, 100], [59, 95, 101, 115, 80, 105, 10, 0, 511, 85, 5], [57, 79, 69, 91, 63, 85, 2, 0, 511, 85, 5], [91, 79, 103, 91, 97, 85, 2, 0, 511, 85, 5]],
    "ip-shopping-cart-del": [[825474921], [23, 31, 134, 129, 82, 81, 100], [69, 69, 101, 81, 85, 75, 7, 0, 511, 85, 9]],
    "ip-shoulder-bag": [[3418341807], [27, 31, 133, 129, 80, 87, 100], [67, 83, 93, 110, 80, 97, 12, 0, 511, 85, 7]],
    "ip-shovel-one": [[387071521], [43, 26, 117, 134, 80, 63, 100], [67, 43, 79, 69, 73, 56, 7, 0, 511, 85, 3], [81, 43, 93, 69, 87, 56, 7, 0, 511, 85, 3]],
    "ip-shower-head": [[3150884054], [25, 26, 129, 134, 83, 75, 100], [59, 100, 72, 117, 66, 109, 4, 0, 0, 0, 3], [32, 100, 46, 117, 39, 109, 4, 0, 0, 0, 3], [59, 83, 72, 98, 66, 91, 3, 0, 0, 0, 3], [59, 119, 72, 134, 66, 127, 3, 0, 0, 0, 3], [40, 83, 53, 98, 46, 91, 3, 0, 0, 0, 3], [25, 119, 39, 134, 32, 127, 3, 0, 0, 0, 3]],
    "ip-shutter-priority": [[2872053035], [26, 31, 134, 129, 80, 82, 100], [62, 64, 98, 110, 80, 87, 20, 0, 511, 85, 7]],
    "ip-sim": [[3535349390], [35, 26, 125, 134, 78, 82, 100], [52, 79, 108, 115, 80, 97, 25, 0, 511, 85, 5], [52, 45, 65, 72, 58, 59, 4, 0, 511, 85, 3], [67, 45, 79, 72, 73, 58, 4, 0, 511, 85, 3], [81, 45, 93, 72, 87, 58, 4, 0, 511, 85, 3]],
    "ip-sim-card": [[2354160006], [35, 26, 125, 136, 78, 83, 61], [55, 71, 105, 119, 80, 95, 36], [55, 47, 72, 66, 63, 57, 3]],
    "ip-six-circular-connection": [[2879948299], [31, 26, 129, 136, 80, 81, 87], [64, 64, 96, 98, 80, 81, 13]],
    "ip-six-key": [[2697106826], [31, 31, 129, 129, 80, 80, 100], [62, 50, 101, 108, 80, 79, 29, 0, 511, 85, 8]],
    "ip-six-points": [[1975090626], [31, 26, 129, 117, 80, 81, 57], [64, 103, 96, 136, 80, 119, 14], [31, 45, 62, 78, 46, 62, 14], [98, 45, 129, 78, 114, 62, 14]],
    "ip-sleep": [[4049740972], [31, 34, 127, 131, 70, 92, 83], [91, 40, 127, 74, 109, 57, 17]],
    "ip-sleep-two": [[1988874579], [26, 45, 134, 115, 77, 79, 100], [40, 57, 67, 84, 54, 70, 15, 0, 0, 0, 3]],
    "ip-slide": [[1021849027], [26, 29, 134, 128, 80, 73, 100], [50, 49, 110, 88, 80, 70, 17, 0, 511, 85, 5]],
    "ip-slide-two": [[3134422265], [26, 35, 134, 129, 80, 76, 100], [50, 59, 69, 86, 61, 73, 7, 0, 511, 85, 3], [91, 59, 110, 86, 99, 73, 7, 0, 511, 85, 3]],
    "ip-sliding-horizontal": [[3980118047], [26, 26, 134, 134, 80, 80, 100], [55, 64, 77, 96, 67, 80, 9, 0, 511, 85, 7], [83, 64, 105, 96, 93, 80, 9, 0, 511, 85, 7]],
    "ip-sliding-vertical": [[3655312570], [26, 26, 134, 134, 80, 80, 100], [64, 55, 96, 77, 80, 67, 9, 0, 511, 85, 7], [64, 83, 96, 105, 80, 93, 9, 0, 511, 85, 7]],
    "ip-slightly-frowning-face-whit-open-mouth": [[824013040], [26, 26, 134, 134, 80, 82, 100], [57, 86, 103, 108, 80, 98, 17, 0, 511, 85, 4], [57, 59, 70, 81, 63, 70, 4, 0, 511, 85, 6], [90, 59, 103, 81, 97, 70, 4, 0, 511, 85, 6]],
    "ip-sly-face-whit-smile": [[2152833589], [26, 26, 134, 134, 80, 82, 100], [88, 62, 110, 79, 99, 71, 5, 0, 511, 85, 5], [52, 62, 74, 79, 63, 70, 5, 0, 511, 85, 7]],
    "ip-smiling-face": [[3910349140], [26, 26, 134, 134, 80, 82, 100], [57, 59, 70, 81, 63, 70, 5, 0, 511, 85, 8], [90, 59, 103, 81, 97, 70, 5, 0, 511, 85, 8]],
    "ip-snowman": [[2892723637], [26, 26, 134, 134, 80, 81, 100], [74, 79, 86, 115, 80, 97, 7, 0, 511, 85, 5]],
    "ip-soap-bubble": [[228600541], [31, 40, 134, 136, 79, 92, 89], [26, 26, 58, 59, 42, 43, 11]],
    "ip-soccer-one": [[2058521907], [26, 26, 129, 136, 80, 76, 94], [59, 117, 77, 136, 68, 126, 6]],
    "ip-solid-state-disk": [[2402929197], [26, 28, 134, 129, 79, 86, 100], [40, 101, 93, 114, 67, 108, 11, 0, 511, 85, 3], [100, 100, 115, 115, 108, 108, 3, 0, 511, 85, 3]],
    "ip-sort": [[2504389804], [52, 31, 108, 76, 80, 59, 50], [52, 86, 108, 131, 80, 103, 50]],
    "ip-sound": [[639929332], [35, 26, 125, 136, 80, 75, 77], [50, 79, 110, 121, 80, 102, 23]],
    "ip-sound-one": [[1361301105], [38, 26, 122, 134, 80, 80, 100], [62, 102, 79, 115, 70, 109, 3, 0, 511, 85, 3], [81, 102, 98, 115, 90, 109, 3, 0, 511, 85, 3], [93, 40, 105, 53, 99, 47, 2, 0, 511, 85, 3]],
    "ip-source-code": [[58026968], [26, 35, 134, 126, 75, 67, 86], [88, 95, 110, 129, 100, 112, 7], [112, 95, 134, 129, 122, 112, 7], [55, 50, 67, 62, 61, 56, 2, 0, 511, 85, 3]],
    "ip-soybean-milk-maker": [[3196166607], [33, 28, 129, 132, 83, 79, 100], [67, 105, 89, 117, 78, 111, 4, 0, 511, 85, 3]],
    "ip-speaker": [[2898051541], [35, 21, 125, 139, 80, 81, 100], [59, 79, 101, 120, 80, 99, 17, 0, 511, 85, 7], [64, 40, 96, 72, 80, 56, 12, 0, 511, 85, 7]],
    "ip-speaker-one": [[3318670228], [26, 35, 108, 126, 67, 81, 87], [110, 76, 134, 90, 122, 83, 6], [112, 95, 129, 110, 121, 102, 4], [112, 57, 129, 71, 121, 64, 4]],
    "ip-speed": [[2280650406], [26, 26, 134, 136, 78, 83, 76], [65, 55, 105, 97, 85, 76, 24]],
    "ip-speed-one": [[1963960060], [23, 23, 137, 124, 80, 67, 77], [61, 61, 101, 104, 81, 83, 23]],
    "ip-sporting": [[2358283742], [86, 59, 127, 136, 98, 87, 40], [33, 59, 74, 112, 60, 77, 32], [64, 26, 96, 59, 80, 43, 28]],
    "ip-ssd": [[4045617801], [40, 26, 120, 136, 80, 88, 94], [71, 50, 89, 64, 80, 57, 3], [71, 69, 89, 83, 80, 76, 3]],
    "ip-stack-light": [[570962333], [57, 26, 103, 136, 80, 80, 68], [26, 67, 53, 81, 39, 74, 5], [107, 67, 134, 81, 121, 74, 5], [33, 85, 55, 110, 44, 98, 5], [105, 85, 127, 110, 116, 98, 5], [33, 35, 55, 59, 44, 47, 5], [105, 35, 127, 59, 116, 47, 5]],
    "ip-stamp": [[3995535654], [28, 28, 132, 132, 80, 80, 100], [52, 52, 108, 108, 80, 80, 25, 0, 511, 85, 5]],
    "ip-stereo-one": [[880506002], [38, 28, 122, 132, 80, 81, 100], [59, 74, 101, 115, 80, 95, 19, 0, 0, 0, 3]],
    "ip-stock-market": [[344185764], [64, 50, 96, 136, 80, 90, 43], [31, 40, 62, 112, 46, 83, 29], [98, 26, 129, 112, 114, 67, 28]],
    "ip-stopwatch": [[2352383529], [33, 26, 127, 134, 81, 78, 100], [57, 26, 103, 38, 80, 32, 12, 0, 0, 0, 3], [74, 59, 86, 93, 80, 76, 8, 0, 511, 85, 5]],
    "ip-storage-card-one": [[2958823844], [37, 27, 124, 135, 81, 74, 83], [63, 64, 99, 116, 81, 90, 17]],
    "ip-stretching-one": [[874197922], [64, 26, 127, 136, 91, 65, 63], [33, 59, 74, 129, 57, 92, 37]],
    "ip-strongbox": [[77269290], [26, 26, 134, 134, 80, 80, 100], [45, 45, 58, 58, 51, 51, 2, 0, 511, 85, 3], [102, 45, 115, 58, 109, 51, 2, 0, 511, 85, 3], [45, 102, 58, 115, 51, 109, 2, 0, 511, 85, 3], [102, 102, 115, 115, 109, 109, 2, 0, 511, 85, 3]],
    "ip-success": [[1149710004], [28, 26, 132, 134, 80, 80, 100], [57, 62, 105, 98, 81, 81, 16, 0, 511, 85, 3]],
    "ip-sun": [[2015438060], [38, 23, 122, 138, 80, 81, 93], [23, 74, 43, 88, 33, 81, 4], [117, 74, 137, 88, 127, 81, 4], [74, 23, 86, 43, 80, 33, 3, 0, 0, 0, 3], [74, 117, 86, 137, 80, 127, 3, 0, 0, 0, 3]],
    "ip-sun-one": [[2052718908], [43, 43, 117, 119, 80, 81, 78], [38, 107, 53, 124, 45, 116, 3], [107, 107, 122, 124, 115, 116, 3], [38, 38, 53, 54, 45, 46, 3], [107, 38, 122, 54, 115, 46, 3], [23, 73, 38, 89, 31, 81, 3], [122, 73, 137, 89, 129, 81, 3], [73, 23, 87, 40, 80, 32, 3], [73, 122, 87, 138, 80, 130, 3]],
    "ip-sunset": [[3208590560], [28, 35, 132, 112, 77, 85, 74], [40, 114, 120, 129, 80, 122, 17], [100, 33, 127, 62, 114, 47, 9]],
    "ip-surprised-face-with-open-mouth": [[2948736543], [26, 26, 134, 134, 80, 82, 100], [64, 83, 96, 115, 80, 99, 16, 0, 511, 85, 3], [57, 59, 70, 74, 63, 67, 3, 0, 511, 85, 8], [90, 59, 103, 74, 97, 67, 3, 0, 511, 85, 8]],
    "ip-swimsuit": [[3166562824], [33, 26, 127, 90, 80, 64, 66], [45, 91, 115, 136, 80, 109, 34]],
    "ip-switch-button": [[2027584357], [26, 83, 134, 136, 80, 110, 50], [26, 26, 134, 78, 80, 52, 50]],
    "ip-switch-nintendo": [[497384478], [31, 26, 129, 134, 81, 81, 100], [45, 57, 65, 69, 55, 63, 3, 0, 511, 85, 3], [47, 93, 62, 108, 55, 100, 2, 0, 511, 85, 3], [97, 55, 111, 69, 104, 62, 2, 0, 511, 85, 5]],
    "ip-switch-themes": [[3472429066], [26, 26, 134, 134, 87, 77, 100], [88, 45, 117, 58, 103, 51, 7, 0, 511, 85, 5], [88, 62, 117, 74, 103, 68, 6, 0, 511, 85, 5]],
    "ip-system": [[3883255373], [83, 83, 129, 131, 106, 107, 26], [31, 83, 77, 131, 54, 107, 26], [31, 31, 77, 78, 54, 55, 26], [83, 31, 129, 78, 106, 54, 22]],
    "ip-table": [[2760023917], [35, 26, 125, 134, 79, 80, 100], [50, 45, 110, 115, 77, 80, 37, 0, 511, 85, 3]],
    "ip-table-report": [[1028710623], [28, 26, 132, 134, 78, 81, 100], [43, 62, 84, 74, 63, 68, 8, 0, 511, 85, 3], [43, 45, 74, 58, 58, 51, 6, 0, 511, 85, 3]],
    "ip-tabletennis": [[73844968], [31, 33, 134, 112, 87, 77, 72], [26, 115, 134, 129, 80, 122, 28], [80, 33, 116, 69, 98, 51, 21, 0, 0, 0, 3]],
    "ip-tag": [[1593942981], [35, 26, 125, 134, 80, 78, 100], [55, 59, 105, 72, 80, 66, 12, 0, 511, 85, 8]],
    "ip-tag-one": [[3140318514], [35, 35, 132, 132, 78, 78, 100], [59, 59, 74, 74, 67, 67, 4, 0, 511, 85, 9]],
    "ip-take-off-one": [[4024596094], [26, 34, 134, 105, 78, 74, 74], [28, 114, 132, 129, 80, 122, 26]],
    "ip-tape": [[1779169216], [26, 40, 134, 120, 80, 79, 100], [43, 71, 74, 103, 58, 87, 12, 0, 511, 85, 5], [86, 71, 117, 103, 102, 87, 12, 0, 511, 85, 5]],
    "ip-target-one": [[150665198], [35, 26, 124, 134, 80, 83, 100], [73, 73, 86, 86, 80, 80, 2, 0, 0, 85, 3]],
    "ip-taxi": [[3279176422], [26, 28, 134, 132, 80, 83, 100], [52, 71, 108, 84, 80, 78, 12, 0, 511, 85, 3], [47, 88, 62, 103, 55, 96, 3, 0, 511, 85, 5], [98, 88, 113, 103, 105, 96, 3, 0, 511, 85, 5]],
    "ip-tea": [[4239886370], [43, 59, 127, 131, 81, 91, 88], [71, 28, 84, 57, 78, 43, 5], [100, 35, 113, 57, 106, 46, 4], [43, 35, 55, 57, 49, 46, 3]],
    "ip-tea-drink": [[2743296912], [21, 31, 139, 129, 77, 83, 100], [64, 31, 77, 62, 70, 46, 8, 0, 0, 0, 3], [40, 40, 53, 62, 46, 51, 5, 0, 0, 0, 3], [88, 40, 101, 62, 94, 51, 5, 0, 0, 0, 3]],
    "ip-terminal": [[2313114738], [26, 35, 134, 125, 78, 82, 100], [71, 93, 115, 105, 93, 99, 9, 0, 511, 85, 5]],
    "ip-termination-file": [[1982900417], [35, 26, 134, 136, 86, 87, 88], [55, 50, 98, 64, 76, 57, 8], [55, 67, 79, 81, 67, 74, 4]],
    "ip-test-tube": [[1407635081], [59, 26, 101, 134, 80, 79, 100], [59, 26, 101, 38, 80, 32, 12, 0, 0, 0, 3], [74, 59, 86, 79, 80, 69, 5, 0, 511, 85, 3], [74, 81, 86, 96, 80, 88, 4, 0, 511, 85, 3]],
    "ip-text": [[3117908444], [31, 31, 129, 129, 80, 79, 100], [55, 55, 105, 110, 80, 76, 25, 0, 511, 85, 8]],
    "ip-text-message": [[525241196], [26, 33, 134, 129, 81, 75, 100], [50, 74, 67, 86, 59, 80, 3, 0, 511, 85, 3]],
    "ip-texture-two": [[2689348917], [26, 26, 134, 134, 80, 80, 100], [64, 45, 77, 77, 70, 61, 5, 0, 511, 85, 7], [83, 64, 115, 77, 99, 70, 5, 0, 511, 85, 7], [45, 83, 77, 96, 61, 90, 5, 0, 511, 85, 7], [83, 83, 96, 115, 90, 99, 5, 0, 511, 85, 7], [45, 45, 58, 77, 51, 61, 5, 0, 511, 85, 6], [83, 45, 115, 58, 99, 51, 5, 0, 511, 85, 6], [102, 83, 115, 115, 109, 99, 5, 0, 511, 85, 6], [45, 102, 77, 115, 61, 109, 5, 0, 511, 85, 6]],
    "ip-thermos-cup": [[4051252209], [40, 26, 120, 132, 80, 83, 100], [55, 28, 67, 50, 61, 39, 5, 0, 0, 0, 3], [93, 28, 105, 50, 99, 39, 5, 0, 0, 0, 3]],
    "ip-thin": [[307226152], [32, 26, 128, 136, 80, 71, 97], [74, 112, 86, 131, 80, 122, 3]],
    "ip-thinking-problem": [[1208282998], [31, 28, 132, 132, 79, 80, 100], [57, 50, 93, 93, 76, 68, 19, 0, 511, 85, 3], [69, 95, 81, 110, 75, 103, 3, 0, 511, 85, 3]],
    "ip-three-key": [[2651724544], [31, 31, 129, 129, 80, 80, 100], [62, 50, 98, 110, 82, 79, 26, 0, 511, 85, 8]],
    "ip-thunderbolt": [[915780484], [26, 26, 134, 125, 80, 88, 100], [62, 26, 98, 72, 80, 49, 19, 0, 0, 0, 3], [50, 91, 110, 103, 80, 97, 15, 0, 511, 85, 3]],
    "ip-ticket-one": [[496518292], [26, 35, 134, 125, 81, 80, 100], [76, 67, 115, 79, 96, 73, 7, 0, 511, 85, 3], [76, 81, 115, 93, 96, 87, 7, 0, 511, 85, 3], [57, 62, 70, 79, 63, 70, 3, 0, 511, 85, 3], [57, 81, 70, 98, 63, 90, 3, 0, 511, 85, 3]],
    "ip-tickets-one": [[3890259371], [28, 28, 132, 129, 81, 85, 100], [67, 71, 115, 113, 90, 94, 15, 0, 511, 85, 5], [47, 71, 60, 84, 54, 78, 2, 0, 511, 85, 3], [47, 100, 60, 113, 54, 106, 2, 0, 511, 85, 3], [47, 86, 60, 98, 54, 92, 2, 0, 511, 85, 3]],
    "ip-tickets-two": [[4283101407], [35, 26, 127, 134, 82, 79, 100], [50, 74, 86, 86, 68, 80, 5, 0, 511, 85, 3]],
    "ip-tips": [[1067276148], [35, 26, 125, 134, 80, 78, 100], [59, 57, 101, 84, 80, 71, 19, 0, 511, 85, 6]],
    "ip-tips-one": [[1869831263], [26, 35, 134, 132, 80, 79, 100], [74, 71, 86, 105, 80, 88, 7, 0, 511, 85, 3], [74, 55, 86, 69, 80, 62, 3, 0, 511, 85, 3]],
    "ip-topic-discussion": [[3911247139], [26, 35, 134, 132, 80, 79, 100], [52, 52, 108, 105, 80, 79, 31, 0, 511, 85, 3]],
    "ip-train": [[3615248192], [38, 26, 122, 131, 80, 75, 95], [64, 122, 96, 136, 80, 129, 5], [62, 93, 74, 105, 68, 99, 2, 0, 0, 0, 3], [86, 93, 98, 105, 92, 99, 2, 0, 0, 0, 3]],
    "ip-transaction": [[1338042717], [31, 31, 129, 129, 80, 79, 100], [50, 52, 110, 65, 80, 58, 13, 0, 511, 85, 7], [50, 71, 81, 84, 66, 78, 6, 0, 511, 85, 7]],
    "ip-transaction-order": [[734346991], [38, 26, 122, 134, 79, 81, 100], [55, 62, 105, 74, 80, 68, 10, 0, 511, 85, 6], [55, 81, 96, 93, 75, 87, 8, 0, 511, 85, 6], [55, 100, 86, 113, 70, 106, 7, 0, 511, 85, 6]],
    "ip-transfer": [[940969837], [28, 28, 132, 132, 82, 80, 100], [91, 28, 132, 74, 111, 50, 23, 0, 0, 0, 3]],
    "ip-tray": [[1487963211], [27, 26, 134, 133, 84, 75, 100], [59, 67, 101, 79, 80, 73, 9, 0, 511, 85, 3], [59, 81, 81, 93, 70, 87, 5, 0, 511, 85, 3], [83, 81, 101, 93, 92, 87, 3, 0, 511, 85, 3]],
    "ip-trend": [[998232446], [31, 31, 129, 129, 81, 80, 100], [48, 59, 110, 100, 85, 79, 26, 0, 511, 85, 6]],
    "ip-trend-two": [[2910662921], [26, 26, 134, 121, 97, 78, 68], [26, 122, 134, 136, 80, 129, 17], [26, 79, 58, 121, 42, 101, 15]],
    "ip-triangle-round-rectangle": [[603145668], [83, 83, 134, 136, 109, 110, 34], [31, 86, 77, 133, 54, 110, 33], [50, 26, 110, 81, 80, 60, 33], [83, 83, 134, 134, 109, 109, 31, 0, 0, 0, 5]],
    "ip-trunk": [[4791160], [45, 26, 115, 134, 80, 78, 100], [64, 76, 96, 89, 80, 82, 8, 0, 511, 85, 7]],
    "ip-turn-around": [[1161484037], [26, 26, 134, 134, 79, 86, 100], [62, 26, 98, 62, 80, 44, 19, 0, 0, 0, 3]],
    "ip-tv-one": [[4205789186], [26, 21, 134, 129, 79, 81, 100], [43, 62, 103, 113, 73, 88, 30, 0, 511, 85, 5], [107, 76, 120, 91, 114, 84, 2, 0, 511, 85, 3]],
    "ip-two-dimensional-code": [[2357815500], [31, 83, 77, 131, 54, 107, 29], [31, 31, 77, 78, 54, 55, 29], [83, 31, 129, 78, 106, 55, 29], [114, 83, 127, 131, 121, 107, 7], [86, 83, 98, 131, 92, 107, 6], [31, 83, 77, 129, 54, 106, 28, 0, 0, 0, 7]],
    "ip-two-dimensional-code-one": [[3773609865], [31, 31, 86, 131, 58, 81, 56], [88, 31, 129, 131, 109, 81, 44], [31, 88, 72, 129, 52, 108, 18, 0, 0, 0, 3], [74, 88, 86, 129, 80, 109, 6, 0, 0, 0, 3]],
    "ip-two-dimensional-code-two": [[3205438437], [31, 31, 129, 129, 79, 78, 100], [88, 31, 129, 72, 108, 52, 20, 0, 0, 0, 3], [31, 88, 72, 129, 52, 108, 20, 0, 0, 0, 3], [74, 31, 86, 72, 80, 51, 6, 0, 0, 0, 3], [79, 88, 91, 129, 85, 109, 6, 0, 0, 0, 3], [98, 88, 110, 129, 104, 109, 6, 0, 0, 0, 3], [117, 88, 129, 129, 123, 109, 6, 0, 0, 0, 3]],
    "ip-two-key": [[913993148], [31, 31, 129, 129, 80, 80, 100], [62, 50, 98, 110, 80, 81, 26, 0, 511, 85, 8]],
    "ip-two-semicircles": [[909562313], [26, 28, 134, 90, 80, 63, 75], [50, 93, 110, 131, 80, 110, 25]],
    "ip-type-drive": [[74360790], [26, 40, 134, 120, 80, 80, 100], [43, 57, 117, 89, 80, 73, 30, 0, 511, 85, 5]],
    "ip-u-disk": [[611525106], [47, 26, 113, 134, 80, 77, 100], [64, 67, 96, 79, 80, 73, 8, 0, 511, 85, 5], [64, 86, 96, 98, 80, 92, 8, 0, 511, 85, 5]],
    "ip-unicast": [[1347620201], [59, 28, 98, 110, 76, 62, 68], [58, 113, 73, 132, 66, 123, 8], [87, 113, 102, 132, 94, 123, 8], [32, 113, 47, 132, 39, 123, 8], [113, 113, 128, 132, 121, 123, 8]],
    "ip-universal": [[4054646759], [40, 26, 120, 121, 80, 80, 94], [74, 122, 86, 136, 80, 129, 2], [26, 74, 38, 88, 32, 81, 2], [122, 74, 134, 88, 128, 81, 2], [74, 26, 86, 38, 80, 32, 2, 0, 0, 0, 3]],
    "ip-unlock": [[3382190379], [33, 26, 127, 134, 79, 87, 100], [74, 88, 86, 115, 80, 102, 6, 0, 511, 85, 7]],
    "ip-unlock-one": [[1311595354], [40, 26, 120, 134, 80, 82, 100], [74, 79, 86, 110, 80, 95, 8, 0, 511, 85, 8]],
    "ip-up-and-down": [[1189893138], [45, 45, 134, 136, 98, 99, 80], [26, 59, 60, 95, 42, 79, 10], [59, 26, 93, 62, 78, 42, 10]],
    "ip-up-c": [[1699756327], [26, 26, 134, 134, 80, 80, 100], [52, 59, 108, 93, 80, 78, 19, 0, 511, 85, 5]],
    "ip-up-square": [[392731777], [31, 31, 129, 129, 80, 80, 100], [50, 62, 110, 98, 80, 81, 19, 0, 511, 85, 8]],
    "ip-upload-three": [[62033139], [31, 31, 129, 129, 80, 79, 100], [55, 64, 105, 115, 80, 86, 21, 0, 511, 85, 3], [55, 50, 105, 62, 80, 56, 10, 0, 511, 85, 3]],
    "ip-upload-web": [[765875805], [26, 35, 134, 126, 75, 68, 88], [98, 86, 134, 129, 116, 105, 12], [55, 50, 67, 62, 61, 56, 2, 0, 511, 85, 3]],
    "ip-upside-down-face": [[1318521089], [26, 26, 134, 134, 80, 78, 100], [57, 86, 70, 101, 63, 93, 3, 0, 511, 85, 8], [90, 86, 103, 101, 97, 93, 3, 0, 511, 85, 8]],
    "ip-usb-memory-stick": [[226380598], [35, 26, 125, 134, 80, 80, 100], [67, 40, 79, 58, 73, 49, 3, 0, 511, 85, 3], [81, 40, 93, 58, 87, 49, 3, 0, 511, 85, 3]],
    "ip-usb-one": [[2261534021], [31, 31, 129, 129, 80, 81, 100], [64, 45, 77, 62, 70, 54, 3, 0, 0, 0, 3], [83, 45, 96, 62, 90, 54, 3, 0, 0, 0, 3]],
    "ip-user": [[3153497511], [55, 26, 105, 78, 80, 52, 54], [31, 79, 129, 136, 80, 102, 46]],
    "ip-user-business": [[1611117882], [31, 79, 129, 136, 80, 106, 57], [55, 26, 105, 78, 80, 52, 43]],
    "ip-user-positioning": [[1450858239], [26, 40, 134, 136, 80, 91, 76], [26, 26, 58, 59, 38, 38, 12], [102, 26, 134, 59, 122, 38, 12]],
    "ip-user-to-user-transmission": [[3578806652], [26, 76, 134, 136, 80, 97, 32], [33, 26, 79, 74, 56, 50, 24], [81, 26, 127, 74, 104, 50, 24], [42, 103, 120, 135, 81, 119, 20]],
    "ip-vegetable-basket": [[1157908288], [27, 31, 133, 131, 80, 84, 90], [52, 86, 108, 100, 80, 93, 10], [57, 102, 103, 115, 80, 109, 9, 0, 0, 0, 3]],
    "ip-vertical-tidy-up": [[3276259708], [35, 33, 125, 62, 80, 47, 34], [35, 100, 125, 129, 80, 114, 34], [35, 67, 125, 95, 80, 81, 33]],
    "ip-vertical-timeline": [[2064230271], [26, 45, 134, 133, 83, 96, 74], [26, 28, 134, 42, 80, 35, 20], [35, 45, 48, 62, 42, 53, 2], [71, 45, 84, 62, 78, 53, 2], [35, 64, 48, 81, 42, 73, 2]],
    "ip-vertically-centered": [[114376210], [55, 55, 105, 107, 80, 81, 50], [31, 114, 129, 129, 80, 122, 26], [31, 33, 129, 47, 80, 40, 24]],
    "ip-video": [[1439808237], [26, 35, 134, 125, 80, 80, 100], [67, 62, 98, 98, 79, 80, 11, 0, 511, 85, 5]],
    "ip-video-conference": [[4193801861], [26, 35, 134, 125, 78, 78, 100], [40, 50, 77, 81, 59, 66, 15, 0, 511, 85, 3]],
    "ip-video-file": [[3153850126], [35, 26, 125, 134, 80, 82, 100], [50, 67, 110, 110, 80, 88, 31, 0, 511, 85, 3]],
    "ip-video-one": [[774035603], [26, 35, 134, 125, 78, 79, 100], [45, 55, 81, 91, 63, 73, 17, 0, 511, 85, 8]],
    "ip-videocamera": [[3951335746], [26, 43, 134, 119, 82, 81, 75], [50, 59, 91, 102, 70, 81, 25]],
    "ip-view-grid-card": [[2655088359], [31, 31, 129, 129, 80, 80, 100], [47, 47, 79, 79, 63, 63, 12, 0, 511, 85, 3], [81, 47, 113, 79, 97, 63, 12, 0, 511, 85, 3], [47, 81, 79, 113, 63, 97, 12, 0, 511, 85, 3], [81, 81, 113, 113, 97, 97, 12, 0, 511, 85, 3]],
    "ip-view-grid-detail": [[2612690213], [31, 31, 129, 129, 79, 80, 100], [47, 47, 79, 79, 63, 63, 13, 0, 511, 85, 3], [47, 100, 113, 113, 80, 106, 11, 0, 511, 85, 4], [47, 83, 113, 96, 80, 90, 11, 0, 511, 85, 5], [81, 47, 113, 60, 97, 54, 5, 0, 511, 85, 3], [81, 64, 113, 77, 97, 70, 5, 0, 511, 85, 3]],
    "ip-view-grid-list": [[566896023], [31, 31, 129, 129, 79, 80, 100], [47, 47, 79, 79, 63, 63, 13, 0, 511, 85, 3], [47, 81, 79, 113, 63, 97, 13, 0, 511, 85, 3], [81, 47, 113, 60, 97, 54, 5, 0, 511, 85, 3], [81, 100, 113, 113, 97, 106, 5, 0, 511, 85, 3], [81, 64, 113, 77, 97, 70, 5, 0, 511, 85, 3], [81, 83, 113, 96, 97, 90, 5, 0, 511, 85, 3]],
    "ip-view-list": [[474040735], [35, 26, 125, 134, 80, 80, 100], [67, 50, 108, 62, 87, 56, 8, 0, 511, 85, 3], [67, 98, 108, 110, 87, 104, 8, 0, 511, 85, 3], [67, 74, 108, 86, 87, 80, 8, 0, 511, 85, 3], [52, 74, 65, 86, 58, 80, 2, 0, 511, 85, 3], [52, 50, 65, 62, 58, 56, 2, 0, 511, 85, 3], [52, 98, 65, 110, 58, 104, 2, 0, 511, 85, 3]],
    "ip-virtual-reality-glasses": [[500804542], [26, 55, 134, 126, 80, 90, 86], [31, 40, 129, 54, 80, 47, 14]],
    "ip-voice-one": [[4238543315], [26, 26, 134, 134, 80, 80, 100], [74, 50, 86, 110, 80, 80, 11, 0, 511, 85, 3]],
    "ip-volume-down": [[3806747440], [26, 31, 86, 131, 60, 81, 91], [93, 74, 134, 88, 114, 81, 9]],
    "ip-volume-mute": [[1873642809], [26, 31, 86, 131, 60, 81, 85], [94, 65, 126, 99, 110, 82, 15]],
    "ip-volume-small": [[2245239023], [26, 31, 86, 131, 60, 81, 87], [93, 52, 115, 110, 104, 81, 13]],
    "ip-wallet-one": [[469717597], [28, 33, 132, 122, 82, 78, 100], [98, 79, 108, 89, 103, 84, 1, 0, 511, 85, 3]],
    "ip-wallet-three": [[4251578230], [31, 31, 129, 129, 81, 80, 100], [88, 74, 101, 86, 94, 80, 2, 0, 511, 85, 7]],
    "ip-wallet-two": [[3519957620], [26, 35, 134, 126, 78, 81, 98], [117, 74, 134, 88, 126, 81, 2]],
    "ip-washing-machine": [[2378438188], [37, 27, 124, 135, 81, 76, 75], [58, 71, 103, 118, 81, 95, 25]],
    "ip-washing-machine-one": [[4230294403], [35, 26, 125, 136, 80, 72, 77], [57, 69, 103, 117, 80, 93, 23]],
    "ip-water": [[3246399618], [26, 74, 134, 136, 80, 103, 83], [64, 26, 96, 71, 80, 51, 17]],
    "ip-water-no": [[1310292660], [26, 74, 134, 136, 80, 103, 84], [62, 28, 98, 66, 80, 47, 16]],
    "ip-waterfalls-h": [[2360705953], [31, 76, 77, 131, 54, 104, 29], [83, 31, 129, 86, 106, 58, 29], [31, 31, 77, 71, 54, 51, 21], [83, 91, 129, 131, 106, 111, 21], [31, 76, 77, 129, 54, 102, 28, 0, 0, 0, 7]],
    "ip-waterfalls-v": [[338964233], [76, 83, 129, 131, 103, 107, 29], [31, 31, 84, 78, 57, 55, 29], [31, 83, 70, 131, 50, 107, 21], [90, 31, 129, 78, 110, 55, 21], [76, 83, 129, 129, 102, 106, 28, 0, 0, 0, 7]],
    "ip-watermelon": [[3139933631], [23, 50, 132, 110, 78, 75, 100], [71, 71, 84, 91, 78, 81, 6, 0, 511, 85, 3], [87, 65, 104, 83, 95, 74, 6, 0, 511, 85, 3], [51, 65, 69, 83, 60, 74, 5, 0, 511, 85, 3]],
    "ip-waterpolo-one": [[1321398034], [26, 35, 134, 133, 79, 93, 96], [40, 31, 58, 50, 49, 40, 4]],
    "ip-weary-face": [[1479696075], [26, 26, 134, 134, 80, 82, 100], [57, 86, 103, 108, 80, 98, 17, 0, 511, 85, 4], [52, 59, 74, 77, 63, 68, 5, 0, 511, 85, 5], [86, 59, 108, 77, 97, 68, 5, 0, 511, 85, 5]],
    "ip-web-page": [[2640066735], [26, 35, 134, 125, 79, 77, 100], [55, 50, 67, 62, 61, 56, 2, 0, 511, 85, 3]],
    "ip-weixin-people-nearby": [[3450867158], [40, 31, 77, 131, 58, 82, 50], [83, 31, 120, 131, 102, 82, 50], [43, 31, 74, 62, 58, 46, 15, 0, 0, 0, 3]],
    "ip-wheelchair": [[71160823], [31, 26, 127, 136, 72, 89, 91], [76, 64, 108, 78, 92, 71, 9]],
    "ip-wingsuit-flying": [[3549668892], [35, 26, 125, 134, 80, 89, 100], [62, 26, 98, 62, 80, 44, 19, 0, 0, 0, 3]],
    "ip-winking-face": [[2511765729], [26, 26, 134, 134, 80, 82, 100], [86, 64, 108, 77, 97, 70, 5, 0, 511, 85, 7], [57, 59, 70, 81, 63, 70, 5, 0, 511, 85, 8]],
    "ip-winking-face-with-open-eyes": [[886722288], [26, 26, 134, 134, 79, 80, 100], [86, 55, 108, 86, 98, 70, 8, 0, 511, 85, 4]],
    "ip-word": [[2734173348], [31, 31, 129, 129, 80, 80, 100], [50, 55, 110, 105, 80, 80, 32, 0, 511, 85, 8]],
    "ip-workbench": [[1871775221], [26, 33, 134, 127, 81, 79, 100], [93, 50, 105, 91, 99, 70, 8, 0, 511, 85, 5], [74, 59, 86, 91, 80, 75, 6, 0, 511, 85, 5], [55, 69, 67, 91, 61, 80, 4, 0, 511, 85, 5]],
    "ip-writing-fluently": [[175679496], [26, 74, 134, 136, 80, 109, 58], [74, 26, 134, 88, 103, 58, 42]],
    "ip-wrong-user": [[234891103], [31, 26, 129, 136, 80, 75, 83], [64, 102, 96, 136, 80, 119, 17], [55, 26, 105, 77, 80, 51, 37, 0, 0, 0, 3]],
    "ip-zero-key": [[3529189649], [31, 31, 129, 129, 80, 80, 100], [62, 50, 98, 110, 80, 80, 28, 0, 511, 85, 8]],
    "ip-zip": [[2542094694], [26, 28, 134, 132, 80, 86, 100], [45, 69, 72, 105, 58, 87, 13, 0, 511, 85, 3], [88, 69, 115, 105, 99, 84, 12, 0, 511, 85, 3], [74, 69, 86, 105, 80, 87, 6, 0, 511, 85, 3]],
    "ip-zoom-in": [[3267717816], [26, 26, 129, 129, 76, 76, 100], [52, 52, 93, 93, 73, 73, 18, 0, 511, 85, 4]],
    "ip-zoom-internal": [[1308210270], [26, 26, 134, 134, 81, 81, 100], [74, 74, 115, 115, 97, 97, 20, 0, 511, 85, 8]],
    "ip-zoom-out": [[3474343029], [26, 26, 129, 129, 77, 77, 100], [52, 67, 93, 79, 73, 73, 11, 0, 511, 85, 9]],
    "ms-10k": [[3624657052], [35, 35, 125, 125, 80, 80, 100], [62, 64, 86, 96, 74, 80, 12, 0, 511, 76, 3]],
    "ms-18-up-rating": [[1056767080], [35, 35, 125, 125, 80, 80, 100], [76, 64, 101, 96, 89, 80, 14, 0, 511, 76, 5], [55, 64, 72, 96, 66, 78, 7, 0, 511, 76, 5]],
    "ms-1k": [[999180080], [35, 35, 125, 125, 80, 80, 100], [79, 64, 106, 96, 90, 80, 13, 0, 511, 76, 7], [55, 64, 72, 96, 66, 78, 7, 0, 511, 76, 8]],
    "ms-1k-plus": [[3113215526], [35, 35, 125, 125, 80, 80, 100], [50, 64, 67, 96, 61, 78, 7, 0, 511, 76, 3]],
    "ms-1x-mobiledata-badge": [[3678889340], [26, 35, 134, 125, 81, 80, 100], [76, 55, 115, 105, 96, 80, 19, 0, 511, 76, 8], [45, 55, 67, 105, 59, 77, 11, 0, 511, 76, 8]],
    "ms-2d": [[1184009172], [35, 35, 125, 125, 80, 80, 100], [83, 64, 110, 96, 96, 80, 14, 0, 511, 76, 3], [52, 64, 77, 96, 64, 80, 12, 0, 511, 76, 5]],
    "ms-2k": [[3476024740], [35, 35, 125, 125, 80, 80, 100], [52, 64, 77, 96, 64, 80, 13, 0, 511, 76, 5]],
    "ms-2k-plus": [[3508517464], [35, 35, 125, 125, 80, 80, 100], [50, 64, 72, 96, 61, 80, 11, 0, 511, 76, 3]],
    "ms-3d": [[919740022], [31, 40, 129, 120, 80, 80, 100], [83, 64, 110, 96, 96, 80, 14, 0, 511, 76, 7], [52, 64, 77, 96, 65, 80, 13, 0, 511, 76, 7]],
    "ms-3g-mobiledata-badge": [[2714003092], [26, 35, 134, 125, 80, 80, 100], [79, 55, 115, 105, 96, 81, 20, 0, 511, 76, 3], [45, 55, 77, 105, 62, 80, 18, 0, 511, 76, 3]],
    "ms-3k": [[2714331900], [35, 35, 125, 125, 80, 80, 100], [52, 64, 77, 96, 66, 80, 12, 0, 511, 76, 5]],
    "ms-3p": [[1053976894], [31, 31, 129, 129, 78, 74, 100], [59, 74, 101, 91, 80, 83, 13, 0, 511, 76, 3], [69, 50, 91, 72, 80, 61, 8, 0, 511, 76, 3]],
    "ms-4g-mobiledata-badge": [[3174393560], [26, 35, 134, 125, 80, 80, 100], [83, 55, 120, 105, 101, 81, 21, 0, 511, 76, 3], [40, 55, 81, 105, 59, 78, 18, 0, 511, 76, 3]],
    "ms-4k": [[223805688], [35, 35, 125, 125, 80, 80, 100], [52, 64, 81, 96, 66, 79, 12, 0, 511, 76, 3]],
    "ms-5g-mobiledata-badge": [[297650552], [26, 35, 134, 125, 80, 80, 100], [79, 55, 115, 105, 96, 81, 20, 0, 511, 76, 3], [45, 55, 77, 105, 61, 80, 18, 0, 511, 76, 3]],
    "ms-5k": [[2150778044], [35, 35, 125, 125, 80, 80, 100], [52, 64, 77, 96, 64, 80, 13, 0, 511, 76, 5]],
    "ms-5k-plus": [[3797224364], [35, 35, 125, 125, 80, 80, 100], [50, 64, 72, 96, 61, 80, 11, 0, 511, 76, 3]],
    "ms-6k": [[2320672900], [35, 35, 125, 125, 80, 80, 100], [52, 64, 77, 96, 64, 80, 13, 0, 511, 76, 5]],
    "ms-6k-plus": [[212673400], [35, 35, 125, 125, 79, 80, 100], [50, 64, 72, 96, 61, 80, 11, 0, 511, 76, 3]],
    "ms-7k": [[1310434572], [35, 35, 125, 125, 81, 80, 100], [52, 64, 77, 96, 66, 77, 9, 0, 511, 76, 5]],
    "ms-8k": [[1875943176], [35, 35, 125, 125, 80, 80, 100], [52, 64, 77, 96, 64, 80, 13, 0, 511, 76, 5]],
    "ms-9k": [[3749718396], [35, 35, 125, 125, 80, 80, 100], [52, 64, 77, 96, 65, 80, 13, 0, 511, 76, 5]],
    "ms-account-balance": [[1459579236], [31, 26, 129, 64, 80, 50, 51], [31, 112, 129, 126, 80, 119, 25], [45, 69, 58, 107, 52, 88, 9], [102, 69, 115, 107, 109, 88, 9], [74, 69, 86, 107, 80, 88, 8]],
    "ms-account-balance-wallet": [[3332156282], [35, 35, 129, 125, 84, 80, 100], [91, 71, 108, 89, 99, 80, 4, 0, 511, 76, 5]],
    "ms-account-circle": [[3327755192], [31, 31, 129, 131, 80, 87, 80], [62, 50, 98, 88, 80, 69, 20]],
    "ms-action-key": [[2328307354], [81, 81, 134, 136, 106, 106, 25], [28, 81, 70, 124, 49, 102, 25], [28, 28, 70, 71, 49, 50, 25], [81, 28, 122, 71, 102, 50, 25]],
    "ms-acute": [[4161514074], [55, 40, 134, 121, 94, 81, 86], [26, 74, 53, 88, 40, 81, 5], [31, 55, 53, 69, 42, 62, 4], [31, 93, 53, 107, 42, 100, 4]],
    "ms-adaptive-audio-mic": [[2371246328], [26, 31, 134, 131, 80, 71, 85], [69, 69, 91, 107, 80, 88, 15]],
    "ms-add-a-photo": [[3621900284], [26, 26, 134, 125, 77, 82, 100], [52, 62, 98, 108, 75, 85, 25, 0, 511, 76, 5]],
    "ms-add-alert": [[3875864836], [40, 31, 120, 129, 80, 83, 100], [69, 117, 91, 129, 80, 122, 5, 0, 0, 0, 3]],
    "ms-add-box": [[1940954028], [35, 35, 125, 125, 80, 80, 100], [55, 55, 105, 105, 80, 80, 21, 0, 511, 76, 8]],
    "ms-add-business": [[337141892], [26, 55, 134, 136, 74, 88, 84], [31, 40, 105, 54, 68, 47, 16]],
    "ms-add-call": [[3168006096], [35, 35, 125, 126, 77, 84, 79], [83, 35, 125, 78, 104, 57, 21]],
    "ms-add-card": [[1286419188], [31, 40, 129, 121, 74, 76, 88], [98, 88, 139, 131, 119, 110, 12]],
    "ms-add-chart": [[1558635140], [35, 35, 125, 125, 79, 82, 100], [74, 55, 86, 105, 80, 80, 11, 0, 511, 76, 3], [55, 69, 67, 105, 61, 87, 8, 0, 511, 76, 8], [93, 83, 105, 105, 99, 94, 5, 0, 511, 76, 8]],
    "ms-add-column-left": [[3139314896], [40, 35, 129, 126, 89, 80, 92], [31, 64, 62, 98, 47, 81, 8]],
    "ms-add-column-right": [[1071882260], [31, 35, 120, 126, 71, 80, 92], [98, 64, 129, 98, 114, 81, 8]],
    "ms-add-comment": [[2906564872], [31, 31, 129, 129, 78, 73, 100], [59, 50, 101, 91, 80, 71, 18, 0, 511, 76, 8]],
    "ms-add-location-alt": [[661154826], [40, 21, 134, 129, 84, 71, 100], [69, 59, 91, 81, 80, 70, 11, 0, 511, 76, 7]],
    "ms-add-notes": [[980028272], [35, 35, 134, 134, 84, 84, 100], [55, 55, 105, 67, 80, 61, 9, 0, 511, 76, 8]],
    "ms-add-photo-alternate": [[2891827774], [35, 35, 125, 126, 75, 86, 92], [93, 35, 125, 69, 109, 52, 8], [50, 79, 110, 105, 81, 96, 19, 0, 511, 76, 3]],
    "ms-add-reaction": [[128837240], [31, 26, 139, 129, 83, 79, 100], [55, 59, 72, 77, 63, 68, 5, 0, 511, 76, 4]],
    "ms-add-row-above": [[2930613472], [35, 40, 125, 131, 80, 91, 92], [64, 31, 96, 64, 80, 47, 8]],
    "ms-add-row-below": [[828717892], [35, 31, 125, 121, 80, 71, 92], [64, 98, 96, 131, 80, 114, 8]],
    "ms-add-to-queue": [[3001897386], [31, 35, 129, 125, 80, 79, 100], [59, 55, 101, 96, 80, 75, 16, 0, 511, 76, 7]],
    "ms-adjust": [[2633782170], [31, 31, 129, 129, 80, 80, 100], [64, 64, 96, 96, 80, 80, 20, 0, 511, 76, 9]],
    "ms-agriculture": [[3805856482], [26, 34, 134, 121, 85, 83, 96], [43, 86, 60, 105, 51, 95, 4]],
    "ms-air-freshener": [[2443302426], [45, 21, 115, 129, 80, 81, 100], [50, 26, 72, 48, 61, 37, 7, 0, 0, 0, 3], [88, 26, 110, 48, 99, 37, 7, 0, 0, 0, 3]],
    "ms-air-purifier": [[1258372120], [35, 35, 129, 125, 75, 81, 100], [52, 59, 93, 101, 73, 80, 24, 0, 511, 76, 5]],
    "ms-air-purifier-gen": [[848759314], [35, 35, 86, 126, 61, 82, 73], [91, 52, 136, 72, 114, 62, 9], [91, 71, 136, 91, 114, 81, 9], [91, 90, 136, 109, 114, 100, 9]],
    "ms-airline-seat-flat": [[4128978296], [31, 55, 129, 105, 81, 82, 100], [31, 59, 62, 91, 46, 75, 21, 0, 0, 0, 3]],
    "ms-airline-seat-individual-suite": [[3847939020], [26, 55, 134, 105, 77, 82, 100], [40, 59, 72, 91, 56, 75, 20, 0, 0, 0, 3]],
    "ms-airplane-ticket": [[1107885904], [31, 40, 129, 120, 80, 81, 100], [56, 61, 112, 99, 82, 83, 20, 0, 511, 76, 4]],
    "ms-alarm-on": [[2215301944], [28, 32, 132, 129, 80, 78, 100], [57, 67, 103, 103, 80, 85, 15, 0, 511, 76, 3]],
    "ms-alarm-pause": [[4263186792], [28, 32, 132, 129, 80, 79, 100], [64, 64, 77, 105, 71, 85, 11, 0, 511, 76, 5], [83, 64, 96, 105, 90, 85, 11, 0, 511, 76, 5]],
    "ms-alarm-smart-wake": [[2583537874], [28, 32, 132, 129, 80, 78, 100], [74, 79, 86, 91, 80, 85, 3, 0, 511, 76, 8], [55, 79, 67, 91, 61, 85, 2, 0, 511, 76, 6], [93, 79, 105, 91, 99, 85, 2, 0, 511, 76, 6]],
    "ms-album": [[530620228], [31, 31, 129, 129, 80, 80, 100], [57, 57, 103, 103, 80, 80, 34, 0, 511, 76, 4]],
    "ms-ambulance": [[4105647564], [35, 21, 134, 136, 84, 88, 96], [38, 26, 62, 52, 50, 39, 4], [74, 21, 86, 43, 80, 32, 4, 0, 0, 0, 3], [50, 98, 72, 110, 61, 104, 4, 0, 511, 76, 3]],
    "ms-amend": [[1886369364], [31, 31, 129, 129, 79, 80, 100], [55, 59, 105, 81, 76, 70, 16, 0, 511, 76, 4], [55, 88, 105, 101, 80, 95, 13, 0, 511, 76, 4]],
    "ms-amp-stories": [[4234468184], [55, 40, 105, 122, 80, 81, 74], [35, 50, 48, 112, 42, 81, 13], [112, 50, 125, 112, 119, 81, 13]],
    "ms-analytics": [[2222556084], [35, 35, 125, 125, 81, 81, 100], [93, 55, 105, 105, 99, 80, 11, 0, 511, 76, 8], [55, 79, 67, 105, 61, 92, 6, 0, 511, 76, 8], [74, 88, 86, 105, 80, 97, 4, 0, 511, 76, 8], [74, 69, 86, 81, 80, 75, 2, 0, 511, 76, 8]],
    "ms-android-contacts": [[3435126900], [40, 79, 120, 121, 80, 102, 73], [61, 40, 98, 78, 80, 59, 27]],
    "ms-android-now-playing": [[343446716], [31, 31, 129, 129, 80, 80, 100], [59, 55, 101, 105, 78, 82, 21, 0, 511, 76, 4]],
    "ms-animated-images": [[1067799268], [31, 31, 129, 129, 81, 79, 100], [79, 47, 110, 89, 90, 68, 14, 0, 511, 76, 5]],
    "ms-aod-tablet": [[1958875636], [26, 40, 134, 121, 80, 81, 88], [59, 69, 101, 81, 80, 75, 7], [64, 83, 96, 95, 80, 89, 5]],
    "ms-aod-watch": [[4042552756], [45, 31, 115, 131, 80, 81, 87], [64, 69, 96, 81, 80, 75, 8], [69, 83, 91, 95, 80, 89, 5]],
    "ms-apk-document": [[1475184368], [40, 31, 120, 129, 80, 85, 100], [55, 83, 105, 115, 80, 103, 22, 0, 511, 76, 3]],
    "ms-apk-install": [[1630532150], [31, 31, 110, 131, 66, 81, 89], [98, 88, 139, 131, 118, 110, 11]],
    "ms-app-badging": [[411556814], [31, 31, 129, 131, 76, 85, 89], [93, 35, 125, 69, 109, 52, 11]],
    "ms-app-promo": [[1457187792], [45, 26, 115, 136, 80, 83, 87], [59, 55, 101, 97, 80, 77, 13], [69, 112, 91, 120, 80, 116, 2, 0, 511, 76, 3]],
    "ms-app-registration": [[2385415656], [83, 74, 129, 121, 106, 98, 35], [69, 69, 91, 93, 80, 81, 11], [69, 40, 91, 64, 80, 52, 11], [40, 69, 62, 93, 51, 81, 11], [40, 40, 62, 64, 51, 52, 11], [98, 40, 120, 64, 109, 52, 11], [40, 98, 62, 121, 51, 110, 11]],
    "ms-apps-plus": [[2066899838], [74, 83, 129, 122, 102, 103, 34], [31, 40, 81, 78, 56, 59, 30], [31, 83, 67, 122, 49, 103, 22], [88, 35, 129, 78, 109, 57, 14]],
    "ms-ar-on-you": [[1907186450], [26, 26, 134, 134, 80, 80, 100], [62, 64, 74, 77, 68, 70, 2, 0, 511, 76, 3], [86, 64, 98, 77, 92, 70, 2, 0, 511, 76, 3]],
    "ms-archive": [[1961557656], [35, 35, 125, 125, 80, 79, 100], [59, 69, 101, 110, 80, 90, 16, 0, 511, 76, 3]],
    "ms-arrow-circle-down": [[3365274492], [31, 31, 129, 129, 80, 80, 100], [59, 59, 101, 101, 80, 81, 21, 0, 511, 76, 6]],
    "ms-arrow-circle-left": [[3631373644], [31, 31, 129, 129, 80, 80, 100], [59, 59, 101, 101, 79, 80, 21, 0, 511, 76, 6]],
    "ms-arrow-circle-right": [[931807946], [31, 31, 129, 129, 80, 80, 100], [59, 59, 101, 101, 81, 80, 21, 0, 511, 76, 6]],
    "ms-arrow-circle-up": [[1802318834], [31, 31, 129, 129, 80, 80, 100], [59, 59, 101, 101, 80, 79, 21, 0, 511, 76, 6]],
    "ms-arrow-drop-down-circle": [[4180407216], [31, 31, 129, 129, 80, 80, 100], [59, 74, 101, 96, 80, 82, 13, 0, 511, 76, 8]],
    "ms-art-track": [[2501161492], [26, 45, 96, 117, 61, 81, 76], [102, 45, 115, 117, 109, 81, 13], [122, 45, 134, 117, 128, 81, 11], [40, 76, 81, 96, 61, 89, 9, 0, 511, 76, 3]],
    "ms-article": [[1458222684], [35, 35, 125, 125, 79, 79, 100], [55, 55, 105, 67, 80, 61, 10, 0, 511, 76, 8], [55, 74, 105, 86, 80, 80, 10, 0, 511, 76, 8], [55, 93, 91, 105, 73, 99, 7, 0, 511, 76, 8]],
    "ms-article-shortcut": [[1664056850], [35, 35, 125, 126, 89, 75, 84], [30, 74, 62, 131, 46, 98, 16]],
    "ms-artist": [[3652074552], [35, 40, 129, 120, 80, 87, 100], [55, 40, 96, 81, 75, 61, 32, 0, 0, 0, 3]],
    "ms-aspect-ratio": [[3255459938], [31, 40, 129, 120, 80, 80, 100], [45, 55, 72, 81, 56, 66, 10, 0, 511, 76, 3], [88, 79, 115, 105, 104, 94, 10, 0, 511, 76, 3]],
    "ms-assignment": [[4220394040], [35, 26, 125, 125, 79, 78, 100], [55, 55, 105, 67, 80, 61, 10, 0, 511, 76, 8], [55, 74, 105, 86, 80, 80, 10, 0, 511, 76, 8], [55, 93, 91, 105, 73, 99, 7, 0, 511, 76, 8]],
    "ms-assignment-add": [[4287576864], [35, 26, 134, 134, 84, 82, 100], [55, 55, 105, 67, 80, 61, 9, 0, 511, 76, 8]],
    "ms-assignment-globe": [[1285080734], [35, 26, 134, 134, 83, 81, 100], [55, 55, 105, 67, 80, 61, 9, 0, 511, 76, 8]],
    "ms-assignment-late": [[1014044040], [35, 26, 125, 125, 80, 78, 100], [74, 55, 86, 86, 80, 71, 8, 0, 511, 76, 8], [74, 93, 86, 105, 80, 99, 2, 0, 511, 76, 8]],
    "ms-assignment-return": [[1099718954], [35, 26, 125, 125, 80, 78, 100], [59, 59, 101, 101, 79, 80, 18, 0, 511, 76, 9]],
    "ms-assignment-returned": [[1816393672], [35, 26, 125, 125, 80, 78, 100], [59, 59, 101, 101, 80, 81, 18, 0, 511, 76, 9]],
    "ms-assignment-turned-in": [[4282847792], [35, 26, 125, 125, 80, 78, 100], [52, 58, 108, 101, 80, 80, 17, 0, 511, 76, 5]],
    "ms-assistant": [[4167141432], [35, 31, 125, 134, 80, 77, 100], [55, 50, 105, 100, 80, 75, 19, 0, 511, 76, 8]],
    "ms-assistant-on-hub": [[1270620540], [31, 40, 129, 120, 80, 80, 100], [50, 69, 62, 81, 56, 75, 2, 0, 511, 76, 5], [66, 69, 78, 81, 72, 75, 2, 0, 511, 76, 5], [82, 69, 94, 81, 88, 75, 2, 0, 511, 76, 5], [98, 69, 110, 81, 104, 75, 2, 0, 511, 76, 5]],
    "ms-assured-workload": [[987129956], [31, 26, 129, 64, 80, 50, 44], [98, 88, 139, 141, 118, 114, 26], [31, 112, 93, 126, 62, 119, 13], [45, 69, 58, 107, 52, 88, 7], [74, 69, 86, 107, 80, 88, 7], [102, 69, 115, 89, 108, 78, 3]],
    "ms-audio-file": [[3346767994], [40, 31, 120, 129, 79, 82, 100], [62, 74, 101, 115, 80, 95, 16, 0, 511, 76, 3]],
    "ms-audio-video-receiver": [[63814780], [31, 45, 129, 115, 80, 76, 100], [50, 64, 86, 86, 68, 75, 17, 0, 511, 76, 6], [91, 64, 113, 86, 102, 75, 8, 0, 511, 76, 5]],
    "ms-auto-activity-zone": [[1951743682], [31, 31, 129, 131, 80, 81, 89], [59, 59, 101, 102, 80, 81, 11]],
    "ms-auto-awesome-mosaic": [[3175055606], [35, 35, 77, 126, 56, 81, 52], [83, 83, 125, 126, 104, 104, 24], [83, 35, 125, 78, 104, 57, 24]],
    "ms-auto-detect-voice": [[3480250388], [45, 35, 129, 131, 84, 79, 90], [31, 40, 62, 73, 46, 57, 10]],
    "ms-auto-fix": [[3205345036], [31, 50, 110, 131, 70, 90, 71], [47, 26, 79, 59, 63, 42, 10], [103, 81, 134, 114, 118, 98, 10], [103, 26, 134, 59, 118, 43, 9]],
    "ms-auto-fix-normal": [[1601543254], [31, 50, 110, 131, 70, 90, 88], [103, 26, 134, 59, 118, 43, 12]],
    "ms-auto-fix-off": [[2094436630], [28, 34, 126, 134, 71, 89, 91], [103, 26, 134, 59, 118, 43, 9]],
    "ms-auto-meeting-room": [[623779220], [26, 35, 105, 126, 64, 79, 89], [93, 88, 134, 131, 114, 110, 11], [59, 74, 72, 86, 66, 80, 3, 0, 511, 76, 3]],
    "ms-auto-read-pause": [[3700202194], [31, 31, 129, 129, 78, 73, 100], [64, 50, 77, 91, 71, 71, 11, 0, 511, 76, 7], [83, 50, 96, 91, 90, 71, 11, 0, 511, 76, 7]],
    "ms-auto-read-play": [[2686617528], [31, 31, 129, 129, 78, 73, 100], [69, 50, 101, 91, 80, 71, 16, 0, 511, 76, 8]],
    "ms-auto-schedule": [[1998113700], [35, 31, 125, 129, 80, 80, 100], [59, 74, 101, 115, 80, 94, 11, 0, 0, 0, 3]],
    "ms-auto-stories": [[1981062366], [26, 40, 134, 121, 69, 82, 80], [88, 24, 115, 97, 102, 61, 20]],
    "ms-auto-timer": [[2808096126], [35, 26, 125, 129, 81, 80, 100], [64, 26, 96, 38, 80, 32, 8, 0, 0, 0, 3]],
    "ms-auto-videocam": [[1977167120], [31, 40, 129, 120, 79, 80, 100], [50, 59, 91, 101, 70, 80, 13, 0, 511, 76, 7]],
    "ms-av1": [[1314893736], [26, 40, 134, 120, 79, 80, 100], [43, 64, 67, 96, 55, 80, 12, 0, 511, 76, 3], [69, 64, 96, 96, 82, 79, 9, 0, 511, 76, 3], [100, 64, 117, 96, 111, 78, 6, 0, 511, 76, 5]],
    "ms-avc": [[58425288], [26, 40, 134, 120, 80, 80, 100], [43, 64, 117, 96, 78, 79, 31, 0, 511, 76, 6]],
    "ms-avg-time": [[782209438], [35, 26, 125, 129, 81, 80, 100], [64, 26, 96, 38, 80, 32, 7, 0, 0, 0, 3]],
    "ms-award-star": [[2946754082], [25, 24, 136, 136, 80, 80, 100], [56, 56, 104, 102, 80, 81, 20, 0, 511, 76, 4]],
    "ms-background-dot-large": [[3761704348], [35, 35, 125, 125, 80, 80, 100], [55, 55, 72, 72, 63, 63, 5, 0, 511, 76, 8], [88, 55, 105, 72, 97, 63, 5, 0, 511, 76, 8], [55, 88, 72, 105, 63, 97, 5, 0, 511, 76, 8], [88, 88, 105, 105, 97, 97, 5, 0, 511, 76, 8]],
    "ms-background-dot-small": [[607658926], [35, 35, 125, 125, 80, 80, 100], [71, 71, 89, 89, 80, 80, 4, 0, 511, 76, 5], [71, 50, 89, 67, 80, 58, 4, 0, 511, 76, 3], [50, 71, 67, 89, 59, 80, 4, 0, 511, 76, 3], [93, 71, 110, 89, 102, 80, 4, 0, 511, 76, 3], [71, 93, 89, 110, 80, 102, 4, 0, 511, 76, 3], [50, 50, 67, 67, 58, 58, 4, 0, 511, 76, 3], [93, 50, 110, 67, 102, 58, 4, 0, 511, 76, 3], [50, 93, 67, 110, 58, 102, 4, 0, 511, 76, 3], [93, 93, 110, 110, 102, 102, 4, 0, 511, 76, 3]],
    "ms-background-replace": [[784007984], [35, 35, 125, 126, 81, 86, 96], [73, 35, 94, 48, 84, 41, 3], [35, 35, 47, 48, 40, 40, 1]],
    "ms-backpack": [[1504810902], [40, 31, 120, 129, 80, 82, 100], [57, 79, 103, 101, 83, 87, 15, 0, 511, 76, 5]],
    "ms-backspace": [[532151596], [31, 40, 129, 120, 87, 80, 100], [69, 59, 110, 101, 90, 80, 23, 0, 511, 76, 5]],
    "ms-badge": [[2153026996], [31, 31, 129, 129, 80, 86, 100], [88, 79, 110, 89, 99, 84, 4, 0, 511, 76, 3], [88, 93, 110, 103, 99, 98, 4, 0, 511, 76, 5]],
    "ms-ballot": [[2497034004], [35, 35, 125, 125, 79, 80, 100], [55, 55, 77, 77, 66, 66, 7, 0, 511, 76, 3], [55, 83, 77, 105, 66, 94, 7, 0, 511, 76, 3], [79, 59, 105, 72, 92, 66, 6, 0, 511, 76, 3], [79, 88, 105, 101, 92, 95, 6, 0, 511, 76, 3]],
    "ms-barcode-reader": [[642824198], [35, 35, 105, 126, 65, 73, 87], [109, 64, 132, 83, 121, 74, 4], [109, 31, 132, 50, 121, 40, 4], [112, 51, 134, 63, 123, 57, 4]],
    "ms-barefoot": [[2443707476], [43, 31, 115, 129, 79, 75, 100], [83, 31, 96, 48, 90, 39, 5, 0, 0, 0, 3], [69, 33, 81, 48, 75, 41, 4, 0, 0, 0, 3]],
    "ms-batch-prediction": [[4162511888], [45, 59, 115, 131, 80, 95, 83], [50, 45, 110, 57, 80, 51, 10], [55, 31, 105, 42, 80, 37, 7], [67, 74, 93, 105, 80, 89, 14, 0, 511, 76, 3], [74, 107, 86, 115, 80, 111, 2, 0, 511, 76, 3]],
    "ms-bath-bedrock": [[2213145128], [31, 31, 129, 125, 80, 87, 100], [31, 79, 62, 110, 46, 94, 15, 0, 0, 0, 3]],
    "ms-bath-private": [[2958955436], [31, 26, 129, 129, 79, 88, 100], [35, 50, 55, 69, 45, 60, 5, 0, 0, 0, 3], [105, 50, 125, 69, 115, 60, 5, 0, 0, 0, 3]],
    "ms-bathroom": [[387006722], [31, 31, 129, 129, 80, 80, 100], [59, 83, 72, 96, 66, 90, 2, 0, 511, 76, 3], [88, 83, 101, 96, 94, 90, 2, 0, 511, 76, 3], [74, 83, 86, 96, 80, 90, 2, 0, 511, 76, 3], [59, 98, 72, 110, 66, 104, 2, 0, 511, 76, 3], [88, 98, 101, 110, 94, 104, 2, 0, 511, 76, 3], [74, 98, 86, 110, 80, 104, 2, 0, 511, 76, 3]],
    "ms-bathtub": [[1852966828], [31, 31, 129, 129, 82, 90, 100], [45, 45, 67, 67, 56, 56, 8, 0, 0, 0, 3]],
    "ms-battery-alert": [[4046260038], [55, 31, 105, 129, 80, 81, 100], [74, 59, 86, 91, 80, 75, 10, 0, 511, 76, 7], [74, 98, 86, 110, 80, 104, 3, 0, 511, 76, 8]],
    "ms-battery-android-0": [[660693808], [26, 50, 122, 112, 74, 81, 96], [124, 67, 134, 95, 129, 81, 4]],
    "ms-battery-android-alert": [[472492416], [26, 50, 114, 112, 69, 81, 92], [117, 55, 129, 88, 123, 72, 6], [117, 91, 129, 105, 123, 98, 2]],
    "ms-battery-android-question": [[2764902034], [26, 50, 111, 112, 66, 82, 89], [104, 55, 133, 90, 120, 69, 9], [112, 91, 125, 105, 118, 98, 2]],
    "ms-battery-change": [[2239096708], [55, 31, 105, 129, 80, 81, 100], [69, 61, 91, 108, 80, 85, 17, 0, 511, 76, 3]],
    "ms-battery-charging-full": [[3707219770], [55, 31, 105, 131, 76, 75, 87], [88, 88, 120, 131, 104, 110, 13]],
    "ms-battery-error": [[2233977684], [55, 31, 105, 131, 77, 78, 82], [93, 93, 129, 131, 111, 112, 18]],
    "ms-battery-status-good": [[2528962630], [55, 31, 105, 131, 76, 75, 86], [84, 92, 124, 127, 104, 110, 14]],
    "ms-battery-unknown": [[2196561560], [55, 31, 105, 131, 76, 75, 89], [92, 88, 116, 131, 105, 106, 11]],
    "ms-bedroom-baby": [[2427005434], [31, 31, 129, 129, 79, 82, 100], [45, 55, 115, 110, 77, 85, 36, 0, 511, 76, 3]],
    "ms-bedroom-child": [[4104840470], [31, 31, 129, 129, 80, 80, 100], [50, 55, 110, 105, 80, 80, 32, 0, 511, 76, 8]],
    "ms-bedroom-parent": [[523061756], [31, 31, 129, 129, 80, 79, 100], [45, 55, 115, 105, 80, 78, 36, 0, 511, 76, 3]],
    "ms-beenhere": [[3729809724], [40, 31, 120, 134, 80, 76, 100], [57, 59, 103, 96, 80, 78, 17, 0, 511, 76, 4]],
    "ms-bento": [[788028056], [31, 45, 129, 115, 81, 80, 100], [52, 71, 69, 89, 61, 80, 5, 0, 511, 76, 9]],
    "ms-blender": [[2167751006], [35, 31, 110, 129, 75, 78, 100], [74, 103, 86, 115, 80, 109, 2, 0, 511, 76, 3]],
    "ms-bluetooth-drive": [[2811042924], [31, 45, 120, 126, 72, 89, 85], [96, 26, 129, 78, 114, 52, 15]],
    "ms-blur-circular": [[874521348], [31, 31, 129, 129, 80, 80, 100], [64, 64, 77, 77, 70, 70, 3, 0, 511, 76, 5], [83, 64, 96, 77, 90, 70, 3, 0, 511, 76, 5], [64, 83, 77, 96, 70, 90, 3, 0, 511, 76, 5], [83, 83, 96, 96, 90, 90, 3, 0, 511, 76, 5], [67, 52, 74, 60, 71, 56, 1, 0, 511, 76, 5], [86, 52, 93, 60, 90, 56, 1, 0, 511, 76, 5], [52, 67, 60, 74, 56, 71, 1, 0, 511, 76, 5], [100, 67, 108, 74, 104, 71, 1, 0, 511, 76, 5], [52, 86, 60, 93, 56, 90, 1, 0, 511, 76, 5], [100, 86, 108, 93, 104, 90, 1, 0, 511, 76, 5], [67, 100, 74, 108, 71, 104, 1, 0, 511, 76, 5], [86, 100, 93, 108, 90, 104, 1, 0, 511, 76, 5]],
    "ms-blur-linear": [[2946796920], [35, 35, 125, 125, 74, 80, 100], [59, 74, 72, 86, 66, 80, 3, 0, 511, 76, 5], [59, 55, 72, 67, 66, 61, 3, 0, 511, 76, 5], [59, 93, 72, 105, 66, 99, 3, 0, 511, 76, 5], [79, 74, 91, 86, 85, 80, 3, 0, 511, 76, 8], [79, 55, 91, 67, 85, 61, 3, 0, 511, 76, 8], [79, 93, 91, 105, 85, 99, 3, 0, 511, 76, 8], [100, 76, 108, 84, 104, 80, 1, 0, 511, 76, 9], [100, 57, 108, 65, 104, 61, 1, 0, 511, 76, 9], [100, 95, 108, 103, 104, 99, 1, 0, 511, 76, 9]],
    "ms-bnagent": [[597174842], [45, 26, 115, 136, 80, 80, 90], [59, 79, 101, 105, 80, 90, 10]],
    "ms-boat-bus": [[2011489138], [34, 31, 115, 111, 68, 67, 50], [79, 69, 129, 131, 104, 99, 42], [35, 112, 72, 131, 54, 122, 8]],
    "ms-boat-railway": [[2936554304], [34, 31, 129, 131, 84, 82, 91], [35, 112, 79, 131, 56, 122, 9]],
    "ms-bomb": [[1240458486], [27, 44, 108, 135, 67, 92, 90], [107, 30, 127, 51, 117, 41, 3], [90, 22, 103, 41, 97, 32, 3], [117, 54, 134, 68, 126, 61, 3]],
    "ms-book-3": [[2945055898], [40, 31, 120, 129, 81, 81, 100], [63, 50, 97, 86, 80, 70, 12, 0, 511, 76, 7]],
    "ms-book-6": [[3377949624], [35, 31, 125, 129, 80, 83, 100], [53, 52, 87, 89, 70, 72, 10, 0, 511, 76, 6]],
    "ms-book-ribbon": [[1435220944], [26, 40, 134, 121, 70, 82, 86], [95, 31, 113, 93, 104, 62, 14]],
    "ms-bookmark-add": [[3051302764], [45, 35, 115, 126, 76, 82, 89], [93, 35, 125, 69, 109, 52, 11]],
    "ms-bookmark-added": [[2628295880], [45, 35, 115, 126, 76, 82, 89], [93, 34, 133, 69, 113, 52, 11]],
    "ms-bookmark-check": [[729400480], [45, 35, 115, 125, 80, 78, 100], [60, 58, 100, 91, 80, 75, 14, 0, 511, 76, 3]],
    "ms-bookmark-flag": [[99747014], [45, 35, 115, 125, 80, 77, 100], [67, 55, 98, 91, 80, 69, 18, 0, 511, 76, 5]],
    "ms-bookmark-remove": [[2305819936], [45, 35, 115, 126, 76, 82, 93], [93, 45, 125, 59, 109, 52, 7]],
    "ms-border-color": [[1511332276], [40, 31, 120, 112, 79, 73, 58], [31, 117, 129, 141, 80, 129, 42]],
    "ms-bottom-panel-close": [[2615300566], [35, 35, 125, 126, 80, 87, 91], [59, 57, 101, 81, 80, 66, 9]],
    "ms-bottom-panel-open": [[361672610], [35, 35, 125, 126, 80, 87, 91], [59, 57, 101, 81, 80, 72, 9]],
    "ms-branding-watermark": [[2460898020], [31, 40, 129, 120, 83, 83, 100], [69, 74, 115, 105, 92, 90, 29, 0, 511, 76, 3]],
    "ms-breakfast-dining": [[2256654132], [31, 35, 129, 125, 80, 80, 100], [59, 64, 101, 105, 80, 85, 21, 0, 511, 76, 7]],
    "ms-breaking-news": [[3619584538], [31, 35, 129, 125, 81, 80, 100], [74, 55, 110, 67, 92, 61, 7, 0, 511, 76, 8], [74, 74, 110, 86, 92, 80, 7, 0, 511, 76, 8], [74, 93, 110, 105, 92, 99, 7, 0, 511, 76, 8], [50, 55, 62, 86, 56, 71, 6, 0, 511, 76, 8], [50, 93, 62, 105, 56, 99, 2, 0, 511, 76, 8]],
    "ms-brightness-5": [[1620636374], [24, 24, 136, 137, 80, 81, 65], [55, 55, 105, 107, 80, 81, 35]],
    "ms-brightness-6": [[3597286328], [25, 24, 136, 136, 82, 80, 100], [79, 55, 105, 105, 90, 80, 21, 0, 511, 76, 3]],
    "ms-brightness-7": [[3346670892], [25, 24, 136, 136, 80, 80, 100], [55, 55, 105, 105, 80, 80, 35, 0, 511, 76, 3]],
    "ms-brightness-alert": [[4073217492], [25, 24, 136, 136, 80, 80, 100], [74, 55, 86, 86, 80, 71, 7, 0, 511, 76, 4], [74, 93, 86, 105, 80, 99, 2, 0, 511, 76, 4]],
    "ms-brightness-auto": [[2732208964], [25, 24, 136, 136, 80, 80, 100], [58, 55, 102, 101, 80, 80, 19, 0, 511, 76, 3]],
    "ms-broadcast-on-home": [[1141586582], [26, 40, 134, 129, 78, 82, 100], [41, 74, 52, 84, 46, 79, 1, 0, 511, 76, 3]],
    "ms-browse": [[2261285140], [35, 35, 77, 88, 56, 62, 31], [83, 74, 125, 126, 104, 100, 31], [83, 35, 125, 69, 104, 52, 19], [35, 93, 77, 126, 56, 109, 19]],
    "ms-brunch-dining": [[3129112012], [31, 31, 129, 131, 99, 84, 80], [31, 117, 101, 131, 66, 124, 20]],
    "ms-bucket-check": [[2816276396], [35, 35, 125, 125, 80, 79, 100], [60, 72, 100, 105, 80, 89, 12, 0, 511, 76, 5]],
    "ms-bug-report": [[3226030068], [40, 35, 120, 125, 80, 81, 100], [69, 88, 91, 101, 80, 95, 7, 0, 511, 76, 4], [69, 69, 91, 81, 80, 75, 6, 0, 511, 76, 4]],
    "ms-bungalow": [[1948034268], [41, 36, 119, 125, 80, 89, 100], [74, 79, 86, 91, 80, 85, 4, 0, 511, 76, 5]],
    "ms-burst-mode": [[2194532638], [64, 45, 134, 117, 99, 81, 76], [45, 45, 58, 117, 51, 81, 13], [26, 45, 38, 117, 32, 81, 11], [79, 76, 120, 96, 100, 89, 9, 0, 511, 76, 3]],
    "ms-bus-map-pin-2": [[1220908090], [35, 35, 125, 131, 74, 90, 78], [93, 26, 134, 78, 114, 50, 22], [50, 93, 72, 105, 61, 99, 4, 0, 511, 76, 3], [88, 93, 110, 105, 99, 99, 4, 0, 511, 76, 3]],
    "ms-bus-railway": [[3474683916], [40, 31, 120, 126, 70, 69, 63], [83, 69, 129, 131, 106, 102, 37]],
    "ms-buttons-alt": [[1580236560], [31, 50, 129, 110, 77, 80, 100], [45, 64, 77, 96, 61, 80, 14, 0, 511, 76, 3]],
    "ms-cable-car": [[3697301888], [35, 31, 125, 125, 80, 77, 100], [71, 88, 89, 105, 80, 97, 4, 0, 511, 76, 3]],
    "ms-calculate": [[3937736522], [35, 35, 125, 125, 81, 81, 100], [84, 50, 110, 76, 97, 63, 8, 0, 511, 76, 3], [50, 81, 79, 110, 65, 96, 8, 0, 511, 76, 3], [51, 58, 78, 68, 65, 63, 4, 0, 511, 76, 4], [83, 85, 110, 95, 97, 90, 4, 0, 511, 76, 3], [83, 97, 110, 107, 97, 102, 4, 0, 511, 76, 3]],
    "ms-calendar-add-on": [[944208148], [35, 31, 115, 121, 70, 68, 82], [88, 88, 129, 131, 109, 110, 18]],
    "ms-calendar-apps-script": [[4272933536], [35, 31, 115, 121, 70, 68, 74], [85, 89, 134, 131, 112, 113, 26]],
    "ms-calendar-clock": [[3632528826], [35, 31, 125, 131, 73, 70, 68], [83, 83, 134, 136, 109, 110, 32]],
    "ms-calendar-lock": [[185565346], [35, 31, 125, 131, 74, 71, 81], [98, 88, 129, 131, 114, 112, 19]],
    "ms-calendar-meal": [[2900799864], [35, 26, 125, 125, 80, 77, 100], [57, 55, 81, 105, 69, 76, 14, 0, 511, 76, 6], [86, 55, 103, 105, 96, 78, 12, 0, 511, 76, 6]],
    "ms-calendar-meal-2": [[780640432], [35, 26, 125, 125, 80, 79, 100], [50, 55, 110, 105, 80, 81, 34, 0, 511, 76, 3]],
    "ms-calendar-month": [[1795383264], [35, 31, 125, 131, 80, 78, 89], [74, 98, 86, 112, 80, 105, 2], [93, 98, 105, 112, 99, 105, 2], [55, 79, 67, 93, 61, 86, 2], [55, 98, 67, 112, 61, 105, 2], [74, 79, 86, 93, 80, 86, 2], [93, 79, 105, 93, 99, 86, 2]],
    "ms-calendar-view-day": [[3784807376], [35, 55, 125, 107, 80, 81, 66], [35, 35, 125, 50, 80, 43, 18], [35, 112, 125, 126, 80, 119, 16]],
    "ms-call-log": [[1316287066], [31, 40, 120, 131, 72, 89, 62], [79, 31, 129, 45, 104, 38, 13], [79, 50, 129, 64, 104, 57, 13], [79, 69, 129, 83, 104, 76, 13]],
    "ms-call-quality": [[2322407504], [31, 40, 120, 131, 72, 89, 60], [79, 31, 129, 83, 104, 57, 40]],
    "ms-call-to-action": [[2345724138], [31, 40, 129, 120, 80, 84, 100], [50, 88, 110, 105, 80, 97, 22, 0, 511, 76, 3]],
    "ms-camera-enhance": [[3772771810], [31, 35, 129, 125, 80, 83, 100], [57, 62, 103, 108, 80, 85, 28, 0, 511, 76, 5]],
    "ms-camera-indoor": [[2097908692], [40, 35, 120, 125, 80, 88, 100], [59, 74, 101, 105, 78, 90, 27, 0, 511, 76, 5]],
    "ms-camera-roll": [[2980714412], [31, 26, 129, 129, 79, 79, 100], [64, 59, 77, 72, 71, 66, 3, 0, 511, 76, 3], [64, 93, 77, 105, 71, 99, 3, 0, 511, 76, 3], [83, 93, 96, 105, 90, 99, 3, 0, 511, 76, 3], [102, 93, 115, 105, 109, 99, 3, 0, 511, 76, 3]],
    "ms-cameraswitch": [[3834941664], [21, 21, 139, 139, 80, 79, 100], [69, 69, 91, 91, 80, 80, 7, 0, 511, 76, 3]],
    "ms-campaign": [[4119746802], [31, 50, 86, 117, 61, 83, 70], [98, 40, 122, 64, 110, 52, 8], [98, 98, 122, 121, 110, 110, 8], [107, 74, 129, 88, 118, 81, 8], [88, 63, 98, 99, 92, 81, 7]],
    "ms-cancel-presentation": [[3560654694], [31, 40, 129, 120, 80, 80, 100], [59, 59, 101, 101, 80, 80, 21, 0, 511, 76, 7]],
    "ms-candle": [[3023648212], [35, 26, 134, 129, 84, 94, 100], [65, 26, 95, 62, 80, 46, 17, 0, 0, 0, 3]],
    "ms-candlestick-chart": [[833958548], [45, 40, 77, 122, 61, 81, 56], [83, 40, 115, 122, 99, 80, 44]],
    "ms-car-lock": [[2673178704], [35, 45, 125, 126, 76, 90, 83], [98, 31, 129, 74, 114, 55, 17]],
    "ms-car-rental": [[2853557316], [45, 64, 115, 131, 80, 97, 73], [45, 26, 115, 59, 77, 43, 27]],
    "ms-cards": [[2597484280], [35, 35, 125, 125, 80, 80, 100], [50, 50, 79, 79, 65, 65, 11, 0, 0, 0, 3], [81, 50, 110, 79, 96, 65, 11, 0, 0, 0, 3], [50, 81, 79, 110, 65, 96, 11, 0, 0, 0, 3], [81, 81, 110, 110, 96, 96, 11, 0, 0, 0, 3]],
    "ms-cards-stack": [[38508534], [31, 35, 129, 125, 80, 78, 100], [69, 55, 110, 67, 90, 61, 9, 0, 511, 76, 3], [69, 69, 96, 81, 83, 75, 6, 0, 511, 76, 3]],
    "ms-cards-star": [[1471175574], [31, 31, 129, 129, 81, 79, 100], [73, 48, 111, 84, 92, 67, 12, 0, 511, 76, 6]],
    "ms-castle": [[1874080228], [26, 35, 134, 125, 80, 82, 100], [64, 64, 77, 81, 71, 73, 3, 0, 511, 76, 7], [83, 64, 96, 81, 90, 73, 3, 0, 511, 76, 7]],
    "ms-category": [[547407500], [35, 86, 77, 129, 56, 108, 36], [83, 83, 129, 131, 106, 107, 36], [52, 31, 108, 78, 80, 62, 28]],
    "ms-category-search": [[4247720310], [31, 81, 72, 124, 52, 103, 36], [79, 79, 134, 136, 105, 106, 33], [47, 26, 103, 74, 75, 57, 31], [31, 81, 72, 122, 52, 102, 33, 0, 0, 0, 8]],
    "ms-chair-umbrella": [[2239114690], [31, 35, 122, 126, 74, 76, 83], [98, 93, 129, 126, 114, 108, 17]],
    "ms-chart-data": [[2581802976], [35, 35, 125, 125, 81, 80, 100], [50, 59, 110, 101, 85, 78, 25, 0, 511, 76, 3]],
    "ms-chat": [[1001576740], [31, 31, 129, 129, 78, 72, 100], [50, 64, 110, 77, 80, 71, 13, 0, 511, 76, 3], [50, 50, 110, 62, 80, 56, 12, 0, 511, 76, 3], [50, 79, 91, 91, 71, 85, 8, 0, 511, 76, 3]],
    "ms-chat-add-on": [[1141202036], [35, 35, 129, 120, 76, 74, 100], [55, 55, 96, 67, 76, 61, 11, 0, 511, 76, 4]],
    "ms-chat-apps-script": [[4118002590], [35, 35, 134, 120, 80, 77, 100], [55, 55, 96, 67, 76, 61, 10, 0, 511, 76, 4]],
    "ms-chat-display": [[162573646], [31, 31, 129, 131, 74, 66, 80], [74, 88, 129, 131, 102, 110, 20], [50, 64, 110, 77, 80, 71, 12, 0, 511, 76, 3], [50, 50, 110, 62, 80, 56, 11, 0, 511, 76, 3]],
    "ms-chat-error": [[3273651056], [31, 31, 129, 129, 78, 73, 100], [59, 50, 101, 91, 80, 70, 21, 0, 511, 76, 8]],
    "ms-chat-info": [[2402391940], [31, 31, 129, 129, 78, 73, 100], [74, 64, 86, 96, 80, 80, 8, 0, 511, 76, 3], [74, 45, 86, 57, 80, 51, 2, 0, 511, 76, 3]],
    "ms-chat-paste-go": [[1572356924], [35, 40, 129, 125, 76, 78, 100], [55, 59, 96, 72, 76, 66, 12, 0, 511, 76, 4]],
    "ms-check-box": [[4041669728], [35, 35, 125, 125, 80, 80, 100], [52, 58, 108, 102, 80, 81, 18, 0, 511, 76, 5]],
    "ms-check-circle-unread": [[1971394544], [31, 31, 129, 131, 77, 84, 90], [98, 31, 129, 64, 114, 47, 10]],
    "ms-checkbook": [[1222084784], [31, 45, 134, 125, 75, 80, 100], [50, 64, 81, 77, 66, 71, 9, 0, 511, 76, 7]],
    "ms-checked-bag": [[898286438], [40, 35, 120, 107, 80, 76, 80], [31, 112, 129, 126, 80, 119, 20]],
    "ms-checked-bag-question": [[941258410], [40, 35, 134, 136, 86, 85, 91], [31, 112, 80, 126, 55, 119, 9]],
    "ms-cheer": [[2953408638], [26, 55, 76, 136, 52, 101, 46], [84, 55, 134, 136, 108, 101, 46], [54, 30, 68, 51, 61, 40, 3], [92, 30, 106, 51, 99, 40, 3], [75, 26, 85, 45, 80, 36, 3]],
    "ms-chef-hat": [[2692954124], [33, 31, 127, 129, 80, 83, 100], [64, 64, 77, 91, 71, 78, 7, 0, 511, 76, 7], [83, 64, 96, 91, 90, 78, 7, 0, 511, 76, 7]],
    "ms-chess-bishop-2": [[518827110], [40, 26, 120, 129, 80, 87, 100], [40, 112, 120, 129, 80, 121, 28, 0, 0, 0, 3]],
    "ms-child-friendly": [[542680532], [31, 31, 125, 131, 79, 74, 95], [55, 112, 72, 131, 63, 122, 5], [107, 112, 125, 129, 116, 121, 6, 0, 0, 0, 3]],
    "ms-child-hat": [[2525823060], [35, 26, 125, 131, 80, 75, 97], [61, 74, 75, 90, 68, 82, 3]],
    "ms-chips": [[3973417484], [35, 35, 125, 125, 80, 80, 100], [55, 74, 105, 86, 80, 80, 13, 0, 511, 76, 8]],
    "ms-chrome-reader-mode": [[304723902], [31, 40, 129, 121, 73, 81, 88], [88, 62, 115, 98, 102, 80, 12]],
    "ms-chrome-tote": [[3497745684], [31, 31, 130, 129, 82, 79, 100], [72, 47, 113, 89, 92, 68, 16, 0, 511, 76, 5]],
    "ms-chromecast-device": [[2505796242], [26, 53, 115, 108, 70, 81, 91], [117, 67, 134, 95, 126, 81, 9]],
    "ms-chronic": [[481687648], [31, 31, 134, 134, 84, 87, 100], [93, 107, 105, 120, 99, 114, 2, 0, 511, 76, 3]],
    "ms-church": [[2411471076], [31, 26, 129, 129, 80, 90, 100], [71, 71, 89, 89, 80, 80, 5, 0, 511, 76, 3]],
    "ms-cinematic-blur": [[4013367836], [31, 35, 129, 125, 80, 81, 100], [59, 93, 101, 110, 80, 102, 10, 0, 511, 76, 3], [69, 69, 91, 91, 80, 80, 7, 0, 511, 76, 3]],
    "ms-circles-ext": [[1318611312], [31, 31, 129, 125, 80, 86, 100], [59, 31, 101, 72, 80, 51, 30, 0, 0, 0, 3]],
    "ms-clarify": [[543699698], [31, 35, 129, 125, 80, 80, 100], [98, 55, 110, 105, 104, 80, 10, 0, 511, 76, 8], [50, 55, 86, 67, 68, 61, 7, 0, 511, 76, 8], [50, 74, 86, 86, 68, 80, 7, 0, 511, 76, 8], [50, 93, 86, 105, 68, 99, 7, 0, 511, 76, 8]],
    "ms-clean-hands": [[2992855818], [26, 31, 129, 132, 71, 92, 93], [102, 40, 125, 74, 114, 59, 7]],
    "ms-cleaning-bucket": [[1500403662], [45, 40, 115, 136, 81, 93, 89], [57, 26, 84, 54, 70, 40, 11]],
    "ms-clear-day": [[1863533082], [38, 26, 122, 136, 80, 81, 90], [26, 74, 48, 88, 37, 81, 5], [112, 74, 134, 88, 123, 81, 5], [74, 26, 86, 48, 80, 37, 6, 0, 0, 0, 3], [74, 112, 86, 134, 80, 123, 6, 0, 0, 0, 3]],
    "ms-climate-mini-split": [[451080920], [31, 31, 129, 83, 80, 57, 81], [40, 88, 67, 117, 54, 103, 7], [93, 88, 120, 117, 106, 103, 7], [74, 88, 86, 121, 80, 105, 5]],
    "ms-clinical-notes": [[4163470282], [35, 35, 125, 126, 69, 71, 68], [74, 103, 134, 136, 104, 121, 22], [88, 69, 120, 102, 104, 86, 10]],
    "ms-closed-caption": [[2630272264], [35, 40, 125, 120, 80, 80, 100], [50, 64, 77, 96, 62, 80, 13, 0, 511, 76, 3], [83, 64, 110, 96, 96, 80, 13, 0, 511, 76, 3]],
    "ms-closed-caption-add": [[2547441832], [35, 40, 125, 121, 77, 78, 92], [102, 98, 134, 131, 118, 114, 8], [50, 64, 77, 96, 62, 80, 13, 0, 511, 76, 3]],
    "ms-closed-caption-display": [[4222705336], [35, 40, 125, 121, 73, 71, 75], [74, 88, 129, 131, 102, 110, 25]],
    "ms-cloud-alert": [[141290968], [26, 40, 134, 120, 80, 85, 100], [74, 59, 86, 84, 80, 72, 7, 0, 511, 76, 5], [74, 88, 86, 101, 80, 94, 3, 0, 511, 76, 5]],
    "ms-cloud-lock": [[1750035476], [26, 40, 115, 121, 68, 82, 83], [98, 79, 129, 121, 114, 103, 17]],
    "ms-cloud-sync": [[3773489642], [79, 79, 139, 121, 108, 103, 44], [40, 41, 72, 121, 56, 88, 35], [88, 40, 120, 78, 103, 57, 21]],
    "ms-cloudy-snowing": [[140045624], [31, 31, 129, 117, 79, 73, 96], [59, 122, 72, 136, 66, 129, 2], [88, 122, 101, 136, 94, 129, 2]],
    "ms-co-present": [[2841952990], [26, 35, 134, 129, 76, 80, 100], [26, 93, 105, 129, 66, 113, 35, 0, 0, 0, 3], [45, 50, 86, 91, 66, 70, 20, 0, 0, 0, 3]],
    "ms-code-blocks": [[4088909974], [35, 35, 125, 125, 80, 80, 100], [50, 61, 77, 99, 65, 80, 10, 0, 511, 76, 3], [83, 61, 110, 99, 95, 80, 10, 0, 511, 76, 3]],
    "ms-coffee": [[1017264232], [40, 35, 129, 125, 81, 77, 100], [40, 112, 120, 125, 80, 119, 21, 0, 0, 0, 3]],
    "ms-combine-columns": [[3871128868], [35, 35, 125, 126, 80, 81, 91], [64, 64, 96, 98, 80, 81, 9]],
    "ms-comedy-mask": [[2771145230], [35, 31, 125, 129, 80, 77, 100], [59, 83, 101, 105, 80, 93, 16, 0, 511, 76, 3], [55, 55, 77, 67, 66, 62, 4, 0, 511, 76, 7], [83, 55, 105, 67, 94, 62, 4, 0, 511, 76, 7]],
    "ms-comment": [[197052020], [31, 31, 129, 129, 82, 72, 100], [50, 64, 110, 77, 80, 71, 13, 0, 511, 76, 3], [50, 50, 110, 62, 80, 56, 12, 0, 511, 76, 3], [50, 79, 110, 91, 80, 85, 12, 0, 511, 76, 3]],
    "ms-communities": [[449439336], [31, 31, 129, 129, 80, 80, 100], [83, 79, 105, 101, 94, 90, 8, 0, 511, 76, 3], [55, 79, 77, 101, 66, 90, 8, 0, 511, 76, 3], [69, 55, 91, 77, 80, 66, 8, 0, 511, 76, 3]],
    "ms-computer-arrow-up": [[140281076], [26, 35, 134, 125, 80, 83, 100], [59, 52, 101, 93, 80, 72, 15, 0, 511, 76, 5]],
    "ms-computer-cancel": [[3420949184], [26, 35, 134, 125, 80, 83, 100], [59, 52, 101, 93, 80, 73, 17, 0, 511, 76, 5]],
    "ms-concierge": [[1457390584], [26, 28, 134, 129, 82, 75, 100], [69, 117, 134, 129, 102, 123, 13, 0, 0, 0, 3]],
    "ms-confirmation-number": [[845817720], [31, 40, 129, 120, 80, 80, 100], [74, 55, 86, 67, 80, 61, 2, 0, 511, 76, 3], [74, 74, 86, 86, 80, 80, 2, 0, 511, 76, 8], [74, 93, 86, 105, 80, 99, 2, 0, 511, 76, 3]],
    "ms-contact-emergency": [[2172648764], [21, 35, 139, 125, 79, 81, 100], [93, 50, 124, 81, 109, 66, 10, 0, 511, 76, 3]],
    "ms-contact-page": [[1482752368], [40, 31, 120, 129, 79, 85, 100], [59, 93, 101, 110, 80, 102, 13, 0, 511, 76, 3], [69, 69, 91, 91, 80, 80, 9, 0, 511, 76, 3]],
    "ms-contacts": [[250807136], [31, 26, 129, 121, 80, 75, 90], [40, 122, 120, 136, 80, 129, 10], [40, 26, 120, 38, 80, 32, 13, 0, 0, 0, 3]],
    "ms-contextual-token": [[1626961904], [31, 40, 129, 120, 80, 80, 100], [93, 59, 110, 101, 102, 80, 12, 0, 511, 76, 7], [50, 59, 86, 77, 68, 68, 11, 0, 511, 76, 7], [50, 83, 86, 101, 68, 92, 11, 0, 511, 76, 7]],
    "ms-contextual-token-add": [[1296475554], [31, 40, 129, 121, 75, 85, 92], [98, 35, 129, 69, 114, 52, 8], [50, 59, 86, 77, 68, 68, 12, 0, 511, 76, 3], [50, 83, 86, 101, 68, 92, 12, 0, 511, 76, 7]],
    "ms-contract": [[3989575138], [35, 31, 125, 131, 83, 89, 81], [64, 55, 110, 83, 87, 69, 19]],
    "ms-contract-delete": [[968153692], [35, 31, 125, 131, 75, 81, 64], [64, 55, 110, 83, 87, 69, 20], [95, 90, 132, 129, 114, 110, 16]],
    "ms-contract-edit": [[3092764472], [35, 31, 134, 131, 84, 87, 80], [64, 55, 110, 83, 87, 69, 20]],
    "ms-control-point-duplicate": [[2184745716], [21, 35, 139, 125, 81, 80, 100], [74, 59, 115, 101, 95, 80, 17, 0, 511, 76, 3]],
    "ms-conversation": [[1454319992], [26, 31, 77, 131, 46, 80, 50], [83, 31, 134, 131, 114, 80, 50], [38, 62, 53, 77, 45, 69, 4, 0, 511, 76, 3]],
    "ms-convert-to-text": [[1189607726], [35, 35, 125, 126, 89, 75, 84], [30, 74, 62, 131, 46, 107, 16]],
    "ms-conveyor-belt": [[3517180498], [64, 35, 115, 88, 90, 62, 47], [31, 93, 129, 126, 80, 110, 44], [31, 50, 57, 78, 46, 66, 9]],
    "ms-cookie": [[1735329496], [31, 31, 129, 129, 78, 81, 100], [64, 55, 81, 72, 73, 63, 6, 0, 511, 76, 3], [55, 79, 72, 96, 63, 87, 6, 0, 511, 76, 6], [88, 88, 101, 101, 94, 94, 3, 0, 511, 76, 6]],
    "ms-cooking": [[1226878478], [31, 35, 129, 125, 80, 77, 100], [31, 98, 77, 125, 58, 108, 13, 0, 0, 0, 3], [83, 98, 129, 125, 102, 108, 13, 0, 0, 0, 3]],
    "ms-cool-to-dry": [[2720373606], [40, 28, 119, 124, 74, 74, 72], [82, 86, 131, 131, 107, 108, 28]],
    "ms-copy-all": [[4126381104], [55, 31, 120, 112, 87, 71, 83], [35, 83, 48, 98, 42, 90, 2], [35, 67, 48, 81, 42, 74, 2], [35, 100, 48, 114, 42, 107, 2], [52, 117, 65, 131, 59, 124, 2], [69, 117, 81, 131, 75, 124, 2], [35, 50, 48, 64, 42, 58, 2], [35, 117, 48, 131, 42, 123, 2], [86, 117, 98, 131, 92, 123, 2]],
    "ms-copyright": [[1936683202], [31, 31, 129, 129, 80, 80, 100], [64, 59, 96, 101, 79, 80, 25, 0, 511, 76, 8]],
    "ms-coronavirus": [[1285081870], [31, 31, 129, 129, 80, 80, 100], [74, 74, 86, 86, 80, 80, 2, 0, 511, 76, 3]],
    "ms-counter-0": [[3015926002], [31, 31, 129, 129, 80, 80, 100], [64, 55, 96, 105, 80, 80, 29, 0, 511, 76, 6]],
    "ms-counter-1": [[238641694], [31, 31, 129, 129, 80, 80, 100], [67, 55, 89, 105, 81, 77, 18, 0, 511, 76, 7]],
    "ms-counter-2": [[1822821666], [31, 31, 129, 129, 80, 80, 100], [64, 55, 96, 105, 80, 80, 27, 0, 511, 76, 6]],
    "ms-counter-3": [[2661694022], [31, 31, 129, 129, 81, 80, 100], [64, 55, 96, 105, 82, 80, 25, 0, 511, 76, 6]],
    "ms-counter-4": [[2441279028], [31, 31, 129, 129, 81, 79, 100], [64, 55, 96, 105, 82, 77, 24, 0, 511, 76, 6]],
    "ms-counter-5": [[1970421724], [31, 31, 129, 129, 80, 80, 100], [64, 55, 96, 105, 80, 80, 27, 0, 511, 76, 6]],
    "ms-counter-6": [[3792112736], [31, 31, 129, 129, 80, 80, 100], [64, 55, 96, 105, 79, 81, 27, 0, 511, 76, 6]],
    "ms-counter-7": [[3826896498], [31, 31, 129, 129, 80, 79, 100], [64, 55, 96, 105, 83, 75, 19, 0, 511, 76, 6]],
    "ms-counter-8": [[696215562], [31, 31, 129, 129, 80, 80, 100], [64, 55, 96, 105, 80, 80, 29, 0, 511, 76, 6]],
    "ms-counter-9": [[831119830], [31, 31, 129, 129, 80, 80, 100], [64, 55, 96, 105, 81, 79, 27, 0, 511, 76, 6]],
    "ms-create-new-folder": [[3955750238], [31, 40, 129, 120, 81, 83, 100], [79, 69, 110, 101, 95, 85, 14, 0, 511, 76, 7]],
    "ms-credit-card-heart": [[2903465346], [31, 40, 129, 121, 70, 73, 84], [87, 86, 129, 124, 108, 102, 16]],
    "ms-crown": [[3379225158], [31, 31, 129, 105, 80, 75, 83], [45, 107, 115, 121, 80, 114, 17]],
    "ms-dashboard": [[2223306078], [35, 35, 77, 88, 56, 62, 31], [83, 74, 125, 126, 104, 100, 30], [83, 35, 125, 69, 104, 52, 20], [35, 93, 77, 126, 56, 110, 19]],
    "ms-dashboard-2": [[3446211260], [31, 83, 86, 122, 59, 103, 31], [74, 40, 129, 78, 102, 59, 30], [93, 83, 129, 122, 111, 103, 20], [31, 40, 67, 78, 49, 59, 19], [31, 83, 86, 120, 59, 102, 29, 0, 0, 0, 7]],
    "ms-dashboard-2-add": [[1550685936], [74, 83, 129, 121, 102, 102, 29], [83, 26, 134, 78, 109, 52, 27], [31, 40, 81, 78, 56, 59, 26], [31, 83, 67, 121, 49, 102, 18], [74, 83, 129, 120, 102, 102, 26, 0, 0, 0, 7]],
    "ms-dashboard-2-gear": [[3182593620], [74, 40, 129, 78, 102, 59, 30], [31, 83, 81, 121, 56, 102, 28], [84, 79, 133, 131, 109, 105, 22], [31, 40, 67, 78, 49, 59, 20]],
    "ms-dashboard-customize": [[358562470], [35, 35, 77, 78, 56, 57, 29], [83, 35, 125, 78, 104, 57, 29], [35, 83, 77, 126, 56, 105, 29], [83, 83, 125, 126, 104, 105, 14]],
    "ms-data-loss-prevention": [[523540576], [35, 31, 129, 125, 79, 75, 100], [64, 50, 86, 72, 75, 61, 10, 0, 511, 76, 3]],
    "ms-data-thresholding": [[1077714362], [35, 35, 125, 125, 80, 82, 100], [51, 52, 109, 91, 80, 72, 16, 0, 511, 76, 4]],
    "ms-database-search": [[2808087564], [35, 35, 125, 126, 71, 70, 74], [79, 79, 134, 136, 105, 106, 26]],
    "ms-dataset": [[2685988054], [35, 35, 125, 125, 80, 80, 100], [55, 55, 77, 77, 66, 66, 8, 0, 511, 76, 7], [83, 55, 105, 77, 94, 66, 8, 0, 511, 76, 7], [55, 83, 77, 105, 66, 94, 8, 0, 511, 76, 7], [83, 83, 105, 105, 94, 94, 8, 0, 511, 76, 7]],
    "ms-dataset-linked": [[4225707940], [35, 31, 139, 125, 83, 78, 100], [55, 50, 77, 72, 66, 61, 8, 0, 511, 76, 4], [83, 50, 105, 72, 94, 61, 8, 0, 511, 76, 3]],
    "ms-date-range": [[1587062408], [35, 31, 125, 131, 80, 78, 94], [55, 79, 67, 93, 61, 86, 2], [74, 79, 86, 93, 80, 86, 2], [93, 79, 105, 93, 99, 86, 2]],
    "ms-deblur": [[1040906782], [62, 35, 125, 126, 95, 81, 81], [64, 102, 77, 117, 70, 110, 3], [64, 45, 77, 59, 70, 52, 3], [45, 64, 58, 78, 51, 71, 3], [45, 83, 58, 98, 51, 90, 3], [45, 102, 58, 117, 51, 110, 3], [45, 45, 58, 59, 51, 52, 2], [33, 86, 41, 95, 37, 91, 1], [33, 67, 41, 76, 37, 71, 1], [67, 119, 74, 129, 71, 124, 1], [67, 33, 74, 42, 71, 38, 1]],
    "ms-deck": [[706782206], [31, 31, 129, 131, 80, 66, 57], [93, 79, 128, 131, 112, 108, 22], [32, 79, 67, 131, 48, 108, 22]],
    "ms-delete-sweep": [[2679413606], [31, 43, 91, 117, 61, 81, 76], [93, 59, 129, 74, 111, 67, 10], [93, 79, 125, 93, 109, 86, 8], [93, 98, 115, 112, 104, 105, 5]],
    "ms-delivery-truck-speed": [[761531012], [23, 40, 134, 121, 83, 82, 93], [33, 58, 69, 72, 51, 65, 7]],
    "ms-dermatology": [[2245205392], [31, 31, 129, 125, 80, 92, 100], [50, 100, 60, 110, 55, 105, 1, 0, 511, 76, 3]],
    "ms-description": [[1387876360], [40, 31, 120, 129, 80, 83, 100], [59, 79, 101, 91, 80, 85, 10, 0, 511, 76, 7], [59, 98, 101, 110, 80, 104, 10, 0, 511, 76, 7]],
    "ms-deskphone": [[2784682238], [35, 35, 125, 125, 81, 79, 100], [50, 55, 91, 77, 71, 66, 15, 0, 511, 76, 3], [64, 79, 77, 91, 70, 85, 2, 0, 511, 76, 3], [64, 93, 77, 105, 70, 99, 2, 0, 511, 76, 3], [50, 79, 62, 91, 56, 85, 2, 0, 511, 76, 3], [79, 79, 91, 91, 85, 85, 2, 0, 511, 76, 3], [50, 93, 62, 105, 56, 99, 2, 0, 511, 76, 3], [79, 93, 91, 105, 85, 99, 2, 0, 511, 76, 3]],
    "ms-desktop-cloud-stack": [[3671871992], [26, 26, 134, 134, 78, 76, 100], [35, 54, 106, 106, 70, 83, 23, 511, 511, 511, 4]],
    "ms-desktop-landscape": [[2072036830], [31, 40, 129, 120, 80, 80, 100], [50, 74, 96, 101, 73, 88, 23, 0, 511, 76, 5]],
    "ms-desktop-portrait": [[449808210], [40, 31, 120, 129, 80, 80, 100], [74, 64, 101, 110, 88, 87, 23, 0, 511, 76, 5]],
    "ms-destruction": [[4238165002], [35, 88, 125, 131, 80, 110, 56], [28, 26, 124, 86, 79, 65, 44]],
    "ms-detector-alarm": [[1873574054], [35, 35, 125, 78, 80, 54, 77], [38, 86, 65, 114, 51, 100, 8], [95, 86, 122, 114, 109, 100, 8], [74, 98, 86, 126, 80, 112, 7]],
    "ms-detector-battery": [[2517520666], [35, 35, 125, 78, 80, 54, 58], [45, 88, 125, 126, 82, 107, 42]],
    "ms-detector-co": [[2627688398], [35, 31, 125, 74, 80, 50, 66], [71, 93, 89, 112, 80, 103, 5], [38, 93, 55, 112, 47, 102, 5], [105, 93, 122, 112, 114, 102, 5], [55, 107, 72, 126, 63, 117, 5], [88, 107, 105, 126, 97, 117, 5], [88, 79, 105, 98, 97, 88, 5], [55, 79, 72, 98, 63, 88, 5]],
    "ms-detector-offline": [[1340015998], [35, 35, 125, 78, 80, 54, 75], [59, 83, 101, 126, 80, 105, 25]],
    "ms-detector-smoke": [[3972225314], [35, 35, 125, 78, 80, 54, 65], [91, 82, 110, 132, 101, 107, 12], [50, 82, 68, 132, 59, 107, 12], [71, 82, 89, 132, 80, 107, 11]],
    "ms-detector-status": [[779276632], [35, 35, 125, 78, 80, 54, 82], [57, 88, 103, 126, 80, 107, 18]],
    "ms-developer-board": [[1859637980], [31, 35, 129, 125, 78, 80, 100], [50, 55, 77, 81, 64, 68, 11, 0, 511, 76, 3], [79, 74, 101, 105, 90, 90, 11, 0, 511, 76, 3], [50, 83, 77, 105, 64, 94, 9, 0, 511, 76, 3], [79, 55, 101, 72, 90, 64, 5, 0, 511, 76, 3]],
    "ms-devices": [[18468352], [31, 40, 125, 121, 64, 76, 63], [88, 59, 129, 121, 109, 90, 37], [31, 107, 81, 120, 56, 114, 13, 0, 0, 0, 3]],
    "ms-devices-2": [[2165889582], [31, 40, 129, 121, 63, 76, 66], [88, 59, 129, 121, 109, 90, 34]],
    "ms-devices-fold": [[535533310], [69, 26, 129, 126, 96, 78, 84], [31, 35, 43, 50, 37, 43, 2], [50, 35, 62, 50, 56, 43, 2], [31, 55, 43, 69, 37, 62, 2], [31, 74, 43, 88, 37, 81, 2], [31, 93, 43, 107, 37, 100, 2], [31, 112, 43, 126, 37, 119, 2], [50, 112, 62, 126, 56, 119, 2]],
    "ms-devices-off": [[326672302], [24, 31, 129, 136, 80, 82, 100], [31, 107, 84, 120, 58, 114, 12, 0, 0, 0, 3], [104, 74, 114, 84, 109, 79, 1, 0, 511, 76, 3]],
    "ms-devices-other": [[925853010], [31, 40, 129, 121, 62, 66, 49], [88, 59, 129, 121, 109, 90, 37], [55, 79, 86, 121, 70, 100, 13]],
    "ms-devices-wearables": [[2609107888], [45, 26, 129, 134, 84, 83, 100], [74, 40, 86, 53, 80, 46, 2, 0, 511, 76, 3]],
    "ms-diagnosis": [[395391386], [40, 31, 120, 129, 80, 80, 100], [59, 45, 101, 83, 80, 61, 20, 0, 511, 76, 3]],
    "ms-dialer-sip": [[4170286392], [35, 35, 125, 126, 77, 84, 78], [79, 35, 96, 64, 88, 49, 10], [107, 35, 125, 64, 115, 47, 9], [98, 35, 105, 64, 102, 50, 4]],
    "ms-dialogs": [[2669838090], [35, 35, 125, 125, 80, 80, 100], [59, 59, 101, 101, 80, 80, 33, 0, 511, 76, 9]],
    "ms-diamond-shine": [[2681212292], [35, 55, 125, 131, 80, 87, 87], [33, 38, 53, 59, 43, 49, 4], [107, 38, 127, 59, 117, 48, 4], [74, 31, 86, 50, 80, 41, 4]],
    "ms-difference": [[811008248], [31, 26, 125, 134, 77, 82, 100], [71, 83, 103, 96, 87, 90, 7, 0, 511, 76, 7]],
    "ms-digital-out-of-home": [[4031931522], [21, 26, 77, 136, 49, 79, 67], [79, 35, 139, 136, 112, 87, 33], [40, 64, 60, 86, 47, 75, 3, 0, 511, 76, 5]],
    "ms-digital-wellbeing": [[925193832], [45, 69, 115, 131, 80, 94, 73], [62, 31, 98, 69, 80, 50, 27]],
    "ms-dine-lamp": [[3790842144], [26, 55, 134, 126, 80, 95, 74], [55, 26, 105, 69, 80, 53, 26]],
    "ms-dining": [[2394355764], [31, 31, 129, 129, 80, 79, 100], [80, 50, 107, 115, 93, 76, 18, 0, 511, 76, 3], [52, 50, 77, 115, 64, 77, 17, 0, 511, 76, 3]],
    "ms-directions-boat": [[3761085244], [34, 31, 126, 112, 80, 75, 81], [35, 112, 125, 131, 80, 122, 19]],
    "ms-directions-railway-2": [[2688764946], [40, 26, 120, 129, 80, 78, 100], [40, 117, 120, 129, 80, 123, 14, 0, 0, 0, 3], [71, 79, 89, 96, 80, 87, 4, 0, 511, 76, 3]],
    "ms-disabled-by-default": [[1737528926], [35, 35, 125, 125, 80, 80, 100], [55, 55, 105, 105, 80, 80, 26, 0, 511, 76, 8]],
    "ms-disc-full": [[997874296], [31, 31, 125, 131, 75, 80, 93], [117, 69, 129, 112, 123, 91, 6], [117, 117, 129, 131, 123, 124, 2], [57, 57, 103, 103, 80, 80, 35, 0, 511, 76, 4]],
    "ms-dishwasher": [[2753118972], [35, 35, 125, 125, 80, 80, 100], [69, 79, 91, 110, 80, 97, 9, 0, 0, 0, 3], [98, 50, 110, 62, 104, 56, 2, 0, 511, 76, 3]],
    "ms-dishwasher-gen": [[2053936124], [40, 31, 120, 129, 80, 81, 100], [60, 64, 100, 110, 80, 89, 22, 0, 511, 76, 7], [55, 45, 67, 58, 61, 51, 2, 0, 511, 76, 3], [69, 45, 81, 58, 75, 51, 2, 0, 511, 76, 3]],
    "ms-display-settings": [[1542846780], [31, 35, 129, 125, 80, 79, 100], [50, 61, 91, 71, 71, 66, 7, 0, 511, 76, 3], [69, 80, 110, 90, 90, 85, 7, 0, 511, 76, 3], [93, 55, 110, 77, 100, 66, 5, 0, 511, 76, 3], [50, 74, 67, 96, 60, 85, 5, 0, 511, 76, 3]],
    "ms-distance": [[3690738702], [45, 31, 115, 129, 80, 81, 100], [69, 55, 91, 77, 80, 66, 10, 0, 511, 76, 6]],
    "ms-dns": [[1156695042], [35, 35, 125, 129, 78, 82, 100], [50, 98, 67, 115, 58, 106, 4, 0, 511, 76, 3], [50, 50, 67, 67, 58, 58, 4, 0, 511, 76, 3]],
    "ms-do-not-disturb-on": [[3056253632], [31, 31, 129, 129, 80, 80, 100], [55, 74, 105, 86, 80, 80, 14, 0, 511, 76, 9]],
    "ms-dock": [[99203538], [50, 26, 115, 117, 81, 71, 92], [59, 122, 101, 136, 80, 129, 8], [74, 40, 86, 53, 80, 46, 3, 0, 511, 76, 3]],
    "ms-docs": [[3184490234], [45, 31, 115, 129, 79, 81, 100], [64, 83, 96, 96, 80, 90, 8, 0, 511, 76, 7], [64, 102, 86, 115, 75, 109, 5, 0, 511, 76, 3]],
    "ms-document-scanner": [[1749373568], [31, 26, 129, 134, 80, 80, 100], [64, 59, 96, 72, 80, 66, 6, 0, 511, 76, 3], [64, 88, 96, 101, 80, 95, 6, 0, 511, 76, 3], [64, 74, 96, 86, 80, 80, 6, 0, 511, 76, 3]],
    "ms-document-share-off": [[2190547944], [24, 31, 129, 137, 73, 80, 94], [107, 79, 129, 102, 118, 91, 6]],
    "ms-domain-verification": [[2006860244], [31, 40, 129, 120, 80, 77, 100], [57, 66, 103, 103, 80, 85, 13, 0, 511, 76, 5]],
    "ms-donut-small": [[339312974], [31, 31, 77, 131, 56, 81, 52], [83, 83, 129, 131, 103, 104, 24], [83, 31, 129, 78, 103, 58, 24]],
    "ms-door-back": [[2678201666], [35, 35, 125, 125, 80, 83, 100], [64, 74, 77, 86, 70, 80, 3, 0, 511, 76, 7]],
    "ms-door-front": [[108307020], [35, 35, 125, 125, 80, 83, 100], [83, 74, 96, 86, 90, 80, 3, 0, 511, 76, 7]],
    "ms-door-open": [[3209554064], [35, 35, 125, 125, 81, 83, 100], [69, 74, 81, 86, 75, 80, 2, 0, 511, 76, 3]],
    "ms-door-sensor": [[1809787848], [40, 35, 105, 126, 79, 81, 93], [112, 35, 125, 69, 118, 52, 7], [74, 59, 86, 72, 80, 66, 3, 0, 511, 76, 8]],
    "ms-door-sliding": [[1866428846], [35, 35, 125, 125, 80, 82, 100], [59, 74, 72, 86, 66, 80, 2, 0, 511, 76, 3], [88, 74, 101, 86, 94, 80, 2, 0, 511, 76, 3]],
    "ms-doorbell-3p": [[218039310], [45, 31, 115, 129, 80, 78, 100], [69, 93, 91, 115, 80, 104, 7, 0, 511, 76, 3]],
    "ms-download-2": [[4166840092], [45, 31, 115, 112, 80, 69, 74], [40, 117, 120, 131, 80, 124, 26]],
    "ms-draft-orders": [[1909338904], [31, 31, 129, 131, 80, 81, 73], [59, 55, 105, 102, 82, 79, 27]],
    "ms-draw-abstract": [[1569788026], [26, 26, 129, 126, 65, 66, 66], [88, 88, 134, 136, 111, 112, 34]],
    "ms-drive-export": [[848171254], [32, 35, 123, 126, 73, 83, 85], [95, 98, 129, 133, 114, 114, 15]],
    "ms-drive-file-move": [[3089699916], [31, 40, 129, 120, 79, 83, 100], [59, 64, 101, 105, 81, 85, 19, 0, 511, 76, 3]],
    "ms-drive-file-move-rtl": [[4163248556], [31, 40, 129, 120, 79, 83, 100], [59, 64, 101, 105, 79, 85, 19, 0, 511, 76, 3]],
    "ms-drive-folder-upload": [[1154474988], [31, 40, 129, 120, 79, 83, 100], [59, 64, 101, 105, 80, 84, 19, 0, 511, 76, 3]],
    "ms-dropdown": [[807205590], [35, 35, 125, 125, 83, 77, 100], [74, 50, 110, 86, 92, 68, 26, 0, 511, 76, 3]],
    "ms-dropdown-menu": [[301512540], [26, 45, 134, 115, 81, 80, 100], [74, 74, 110, 93, 92, 81, 10, 0, 511, 76, 5]],
    "ms-duo": [[1153663336], [31, 31, 129, 129, 81, 78, 100], [55, 64, 105, 96, 79, 80, 30, 0, 511, 76, 6]],
    "ms-dvr": [[711313800], [31, 35, 129, 125, 80, 79, 100], [64, 59, 110, 72, 87, 66, 10, 0, 511, 76, 3], [64, 79, 110, 91, 87, 85, 9, 0, 511, 76, 3], [50, 59, 62, 72, 56, 66, 2, 0, 511, 76, 3], [50, 79, 62, 91, 56, 85, 2, 0, 511, 76, 3]],
    "ms-dynamic-form": [[2617358908], [31, 40, 129, 121, 83, 88, 67], [31, 40, 86, 78, 59, 59, 33]],
    "ms-e-mobiledata-badge": [[1715487336], [35, 35, 125, 125, 79, 80, 100], [59, 55, 101, 105, 77, 80, 29, 0, 511, 76, 8]],
    "ms-e911-avatar": [[971508476], [35, 35, 125, 126, 77, 84, 88], [98, 31, 110, 59, 104, 45, 8], [98, 64, 110, 78, 104, 71, 4]],
    "ms-e911-emergency": [[2053976692], [38, 48, 122, 121, 80, 91, 76], [26, 83, 53, 98, 40, 91, 8], [107, 83, 134, 98, 121, 91, 8], [74, 35, 86, 64, 80, 50, 7]],
    "ms-earbuds-2": [[1579106524], [26, 26, 99, 88, 60, 53, 50], [61, 74, 134, 136, 100, 101, 50]],
    "ms-earbuds-battery": [[1778478312], [31, 50, 91, 112, 61, 81, 55], [98, 50, 129, 112, 114, 82, 45]],
    "ms-early-on": [[2467358392], [35, 31, 128, 141, 81, 79, 97], [74, 104, 86, 115, 80, 110, 2], [122, 104, 134, 115, 128, 110, 2], [99, 79, 109, 91, 104, 85, 2, 0, 0, 0, 3]],
    "ms-ecg": [[3189219122], [31, 40, 129, 121, 73, 74, 79], [83, 88, 134, 133, 109, 107, 21]],
    "ms-edit-arrow-down": [[2632224324], [35, 50, 96, 112, 65, 82, 65], [98, 40, 134, 121, 116, 86, 35]],
    "ms-edit-arrow-up": [[2441394040], [35, 50, 96, 112, 65, 82, 65], [98, 40, 134, 121, 116, 75, 35]],
    "ms-edit-calendar": [[2685132992], [35, 31, 125, 131, 73, 70, 77], [88, 83, 134, 131, 110, 108, 23]],
    "ms-edit-note": [[1257605764], [83, 74, 129, 121, 106, 98, 40], [40, 59, 96, 74, 68, 67, 24], [40, 40, 96, 54, 68, 47, 22], [40, 79, 77, 93, 59, 86, 14]],
    "ms-edit-notifications": [[1857068792], [40, 31, 125, 129, 84, 80, 100], [69, 117, 91, 129, 80, 122, 5, 0, 0, 0, 3]],
    "ms-edit-road": [[2719806356], [88, 40, 134, 121, 109, 89, 50], [40, 40, 53, 121, 47, 81, 28], [69, 40, 81, 64, 75, 52, 7], [69, 69, 81, 93, 75, 81, 7], [69, 98, 81, 121, 75, 110, 7]],
    "ms-eject": [[84309020], [47, 45, 113, 98, 80, 80, 67], [45, 102, 115, 117, 80, 110, 33]],
    "ms-electric-bike": [[3614282712], [21, 26, 139, 107, 81, 74, 92], [55, 107, 105, 136, 80, 122, 8]],
    "ms-electric-car": [[1968696690], [35, 26, 125, 107, 80, 68, 92], [55, 107, 105, 136, 80, 122, 8], [50, 64, 67, 81, 58, 73, 4, 0, 511, 76, 3], [93, 64, 110, 81, 102, 73, 4, 0, 511, 76, 3]],
    "ms-electric-meter": [[1735486660], [35, 30, 125, 129, 80, 78, 100], [59, 55, 101, 67, 80, 61, 11, 0, 511, 76, 3]],
    "ms-electric-moped": [[1328348954], [31, 35, 129, 107, 79, 77, 81], [55, 107, 105, 136, 80, 122, 12], [45, 40, 72, 54, 59, 47, 7]],
    "ms-electric-rickshaw": [[1132527612], [26, 35, 134, 107, 76, 71, 91], [55, 107, 105, 136, 80, 122, 9]],
    "ms-elevator": [[1116149548], [35, 35, 125, 125, 79, 80, 100], [50, 67, 77, 110, 63, 87, 17, 0, 511, 76, 3], [83, 55, 110, 77, 97, 69, 6, 0, 511, 76, 3], [83, 83, 110, 105, 97, 91, 6, 0, 511, 76, 3], [56, 50, 71, 65, 63, 57, 3, 0, 511, 76, 3]],
    "ms-emergency-heat": [[3269984662], [35, 35, 115, 129, 74, 88, 93], [117, 35, 129, 78, 123, 56, 7]],
    "ms-emergency-home": [[1346407712], [31, 31, 129, 129, 80, 80, 100], [74, 55, 86, 86, 80, 71, 10, 0, 511, 76, 3], [74, 88, 86, 101, 80, 94, 3, 0, 511, 76, 3]],
    "ms-emergency-recording": [[1266986932], [31, 40, 129, 120, 78, 80, 100], [45, 55, 96, 105, 70, 80, 28, 0, 511, 76, 3]],
    "ms-emergency-share": [[773749470], [41, 21, 119, 139, 80, 74, 100], [71, 86, 89, 103, 80, 94, 6, 0, 511, 76, 4]],
    "ms-emoji-food-beverage": [[2941964394], [40, 35, 129, 107, 80, 68, 85], [40, 112, 120, 126, 80, 119, 15]],
    "ms-emoji-language": [[2127468340], [26, 26, 134, 134, 83, 84, 100], [69, 50, 81, 62, 75, 56, 2, 0, 511, 76, 3]],
    "ms-emoji-transportation": [[3868021610], [31, 31, 129, 131, 83, 86, 90], [74, 50, 86, 64, 80, 57, 2], [50, 79, 62, 93, 56, 86, 2], [50, 98, 62, 112, 56, 105, 2], [50, 117, 62, 131, 56, 124, 2]],
    "ms-empty-dashboard": [[2667689814], [35, 35, 134, 125, 82, 80, 100], [50, 50, 79, 86, 65, 68, 14, 0, 511, 76, 3], [81, 74, 110, 110, 96, 92, 14, 0, 511, 76, 3], [81, 50, 110, 72, 96, 61, 8, 0, 511, 76, 3], [50, 88, 79, 110, 65, 99, 8, 0, 511, 76, 3]],
    "ms-encrypted": [[2760741438], [40, 31, 120, 129, 80, 77, 100], [69, 59, 91, 96, 80, 77, 16, 0, 511, 76, 8]],
    "ms-endocrinology": [[220955500], [29, 29, 131, 126, 80, 73, 60], [55, 68, 105, 117, 80, 93, 40]],
    "ms-energy-program-time-used": [[2564426104], [26, 40, 115, 131, 63, 92, 73], [83, 31, 134, 83, 109, 56, 27], [45, 74, 58, 110, 52, 92, 7, 0, 511, 76, 7]],
    "ms-enhanced-encryption": [[103208156], [40, 26, 120, 129, 80, 84, 100], [59, 74, 101, 115, 80, 95, 17, 0, 511, 76, 3]],
    "ms-enterprise": [[2313397376], [31, 31, 129, 125, 80, 81, 100], [69, 76, 91, 98, 80, 87, 8, 0, 511, 76, 9]],
    "ms-error": [[407264852], [31, 31, 129, 129, 80, 80, 100], [74, 55, 86, 86, 80, 71, 9, 0, 511, 76, 8], [74, 93, 86, 105, 80, 99, 3, 0, 511, 76, 8]],
    "ms-error-med": [[1245361388], [31, 31, 129, 129, 80, 80, 100], [50, 64, 110, 96, 80, 80, 24, 0, 511, 76, 3]],
    "ms-ev-mobiledata-badge": [[3311871692], [26, 35, 134, 125, 79, 80, 100], [45, 55, 77, 105, 59, 80, 19, 0, 511, 76, 3], [79, 55, 115, 105, 97, 78, 16, 0, 511, 76, 3]],
    "ms-ev-shadow-minus": [[4105445236], [31, 31, 129, 131, 77, 74, 91], [88, 102, 129, 117, 109, 110, 9]],
    "ms-event": [[2235647944], [35, 31, 125, 131, 80, 78, 90], [79, 83, 105, 112, 92, 98, 10]],
    "ms-event-available": [[1911732844], [35, 31, 125, 131, 80, 78, 88], [57, 75, 103, 113, 80, 94, 12]],
    "ms-event-busy": [[3107216536], [35, 31, 125, 131, 80, 78, 85], [61, 75, 99, 115, 80, 95, 15]],
    "ms-event-list": [[1051213962], [88, 83, 129, 126, 109, 105, 37], [88, 35, 129, 78, 109, 57, 37], [31, 50, 77, 64, 54, 57, 13], [31, 98, 77, 112, 54, 105, 13], [88, 83, 129, 125, 109, 104, 36, 0, 0, 0, 7]],
    "ms-event-note": [[3703943206], [35, 31, 125, 131, 80, 78, 83], [55, 79, 105, 93, 80, 86, 10], [55, 98, 91, 112, 73, 105, 7]],
    "ms-event-repeat": [[401551100], [35, 31, 125, 131, 74, 70, 75], [88, 88, 139, 141, 112, 113, 25]],
    "ms-event-seat": [[3778990950], [35, 35, 125, 125, 80, 81, 100], [40, 93, 120, 125, 80, 104, 38, 0, 0, 0, 3], [35, 74, 53, 91, 44, 82, 6, 0, 0, 0, 3], [107, 74, 125, 91, 116, 82, 6, 0, 0, 0, 3]],
    "ms-expand-circle-down": [[3978472654], [31, 31, 129, 129, 80, 80, 100], [57, 67, 103, 98, 80, 81, 16, 0, 511, 76, 6]],
    "ms-expand-circle-right": [[2463231534], [31, 31, 129, 129, 80, 80, 100], [67, 57, 98, 103, 81, 80, 16, 0, 511, 76, 6]],
    "ms-expand-circle-up": [[2067400910], [31, 31, 129, 129, 80, 80, 100], [57, 62, 103, 93, 80, 79, 16, 0, 511, 76, 6]],
    "ms-explicit": [[1151735990], [35, 35, 125, 125, 80, 80, 100], [64, 55, 96, 105, 78, 80, 25, 0, 511, 76, 8]],
    "ms-explore": [[2904283550], [31, 31, 129, 129, 80, 80, 100], [57, 57, 103, 103, 80, 80, 25, 0, 511, 76, 4]],
    "ms-explore-nearby": [[142685948], [31, 31, 129, 131, 80, 82, 95], [69, 63, 91, 87, 80, 75, 5]],
    "ms-explosion": [[1384612488], [25, 24, 136, 136, 80, 80, 100], [55, 55, 105, 105, 80, 80, 28, 0, 511, 76, 3]],
    "ms-export-notes": [[3919494614], [35, 35, 134, 134, 84, 84, 100], [55, 55, 105, 67, 80, 61, 9, 0, 511, 76, 8]],
    "ms-eye-tracking": [[1016588268], [35, 47, 125, 114, 80, 81, 71], [26, 107, 53, 136, 37, 124, 7], [107, 107, 134, 136, 123, 124, 7], [26, 26, 53, 54, 37, 37, 7], [107, 26, 134, 54, 123, 37, 7]],
    "ms-face": [[2283207270], [31, 31, 129, 131, 80, 75, 93], [58, 77, 73, 94, 66, 86, 3], [87, 77, 102, 94, 94, 86, 3]],
    "ms-face-2": [[2182437008], [21, 21, 139, 141, 81, 82, 96], [58, 82, 73, 99, 66, 90, 2], [87, 82, 102, 99, 94, 90, 2]],
    "ms-face-3": [[3244661240], [22, 21, 138, 131, 80, 82, 96], [58, 68, 73, 84, 66, 76, 2], [87, 68, 102, 84, 94, 76, 2]],
    "ms-face-4": [[2577124242], [21, 31, 129, 141, 72, 78, 95], [58, 87, 73, 104, 66, 95, 3], [87, 87, 102, 104, 94, 95, 3]],
    "ms-face-6": [[1870272704], [31, 31, 129, 131, 80, 75, 94], [58, 77, 73, 94, 66, 86, 3], [87, 77, 102, 94, 94, 86, 3]],
    "ms-face-down": [[2373135528], [40, 31, 120, 136, 80, 73, 95], [62, 74, 74, 88, 68, 81, 3], [86, 74, 98, 88, 92, 81, 3]],
    "ms-face-left": [[366883460], [40, 31, 120, 136, 80, 73, 97], [81, 69, 93, 83, 87, 76, 3]],
    "ms-face-nod": [[2404883258], [26, 31, 134, 131, 81, 79, 98], [71, 79, 84, 93, 78, 86, 2]],
    "ms-face-retouching-natural": [[3688988920], [31, 26, 134, 131, 80, 74, 93], [58, 77, 73, 94, 66, 86, 3], [87, 77, 102, 94, 94, 86, 3]],
    "ms-face-right": [[1088432822], [40, 31, 120, 136, 80, 73, 97], [67, 69, 79, 83, 73, 76, 3]],
    "ms-face-shake": [[1279743550], [31, 26, 129, 136, 80, 81, 98], [86, 64, 98, 78, 92, 71, 2]],
    "ms-face-up": [[2710111050], [40, 31, 120, 136, 80, 73, 97], [86, 69, 98, 83, 92, 76, 3]],
    "ms-fact-check": [[2239982088], [31, 35, 129, 125, 78, 80, 100], [45, 55, 72, 67, 59, 61, 5, 0, 511, 76, 3], [45, 74, 72, 86, 59, 80, 5, 0, 511, 76, 3], [45, 93, 72, 105, 59, 99, 5, 0, 511, 76, 3]],
    "ms-factory": [[2440260622], [31, 31, 129, 129, 86, 88, 100], [55, 88, 67, 110, 61, 99, 5, 0, 511, 76, 8], [74, 88, 86, 110, 80, 99, 5, 0, 511, 76, 8], [93, 88, 105, 110, 99, 99, 5, 0, 511, 76, 8]],
    "ms-familiar-face-and-zone": [[1983806892], [26, 26, 134, 136, 80, 79, 96], [62, 79, 74, 93, 68, 86, 2], [86, 79, 98, 93, 92, 86, 2]],
    "ms-family-star": [[185212848], [31, 31, 130, 125, 80, 82, 100], [62, 85, 98, 101, 80, 92, 9, 0, 511, 76, 5]],
    "ms-farsight-digital": [[2711238612], [31, 31, 129, 129, 80, 80, 100], [63, 81, 97, 105, 80, 94, 11, 0, 511, 76, 3]],
    "ms-fast-forward": [[4076371568], [33, 50, 79, 112, 49, 81, 50], [81, 50, 127, 112, 97, 81, 50]],
    "ms-fast-rewind": [[2880434830], [33, 50, 79, 112, 63, 81, 50], [81, 50, 127, 112, 111, 81, 50]],
    "ms-fastfood": [[273206718], [26, 26, 134, 136, 92, 79, 72], [26, 102, 101, 117, 64, 110, 15], [26, 122, 101, 136, 63, 129, 13]],
    "ms-featured-play-list": [[3825015194], [31, 40, 129, 120, 78, 78, 100], [50, 59, 96, 72, 73, 66, 12, 0, 511, 76, 3], [50, 74, 96, 86, 73, 80, 11, 0, 511, 76, 3]],
    "ms-featured-video": [[231292946], [31, 40, 129, 120, 76, 78, 100], [45, 55, 91, 91, 68, 73, 32, 0, 511, 76, 3]],
    "ms-feedback": [[1310332440], [31, 31, 129, 129, 78, 73, 100], [74, 45, 86, 77, 80, 61, 8, 0, 511, 76, 3], [74, 83, 86, 96, 80, 90, 3, 0, 511, 76, 3]],
    "ms-fiber-dvr": [[2406830372], [26, 40, 134, 120, 80, 80, 100], [40, 64, 120, 96, 79, 79, 33, 0, 511, 76, 3]],
    "ms-fiber-pin": [[1925962680], [31, 40, 129, 120, 80, 80, 100], [88, 64, 115, 96, 101, 80, 13, 0, 511, 76, 3], [45, 64, 72, 96, 57, 77, 12, 0, 511, 76, 3], [75, 64, 85, 96, 80, 80, 5, 0, 511, 76, 4]],
    "ms-file-export": [[3166946258], [40, 31, 120, 131, 83, 76, 88], [39, 98, 72, 133, 57, 113, 12]],
    "ms-file-map": [[767487494], [35, 35, 125, 125, 80, 79, 100], [56, 50, 104, 110, 80, 77, 36, 0, 511, 76, 3]],
    "ms-file-map-stack": [[465347356], [31, 31, 129, 129, 80, 79, 100], [69, 45, 110, 96, 90, 68, 24, 0, 511, 76, 3]],
    "ms-file-open": [[1291665554], [40, 31, 120, 131, 74, 79, 89], [102, 98, 136, 133, 117, 113, 11]],
    "ms-file-png": [[2016647244], [31, 40, 129, 120, 80, 80, 100], [69, 64, 91, 96, 80, 80, 12, 0, 511, 76, 3], [45, 64, 67, 96, 55, 78, 10, 0, 511, 76, 3], [93, 64, 115, 96, 103, 80, 10, 0, 511, 76, 3]],
    "ms-file-save": [[949720224], [40, 31, 115, 121, 69, 72, 78], [88, 83, 129, 141, 109, 116, 22]],
    "ms-filter": [[413092018], [31, 31, 129, 129, 79, 83, 100], [64, 67, 115, 91, 90, 83, 13, 0, 511, 76, 3]],
    "ms-filter-1": [[1937032324], [31, 31, 129, 129, 80, 81, 100], [79, 45, 101, 96, 93, 68, 14, 0, 511, 76, 3]],
    "ms-filter-2": [[3671744812], [31, 31, 129, 129, 80, 80, 100], [74, 45, 105, 96, 89, 71, 21, 0, 511, 76, 3]],
    "ms-filter-3": [[2753019636], [31, 31, 129, 129, 80, 80, 100], [74, 45, 105, 96, 91, 70, 19, 0, 511, 76, 3]],
    "ms-filter-4": [[1656048694], [31, 31, 129, 129, 80, 80, 100], [74, 45, 105, 96, 92, 67, 18, 0, 511, 76, 3]],
    "ms-filter-5": [[851339124], [31, 31, 129, 129, 80, 80, 100], [74, 45, 105, 96, 89, 70, 21, 0, 511, 76, 3]],
    "ms-filter-6": [[461635e3], [31, 31, 129, 129, 80, 80, 100], [74, 45, 105, 96, 88, 72, 21, 0, 511, 76, 3]],
    "ms-filter-7": [[2197670494], [31, 31, 129, 129, 79, 80, 100], [74, 45, 105, 96, 89, 65, 15, 0, 511, 76, 3]],
    "ms-filter-8": [[1563938010], [31, 31, 129, 129, 80, 80, 100], [74, 45, 105, 96, 90, 70, 23, 0, 511, 76, 3]],
    "ms-filter-9": [[72264470], [31, 31, 129, 129, 80, 80, 100], [74, 45, 105, 96, 91, 69, 21, 0, 511, 76, 3]],
    "ms-filter-cancel": [[1346961434], [31, 40, 110, 121, 70, 69, 79], [91, 81, 127, 119, 109, 100, 21]],
    "ms-filter-frames": [[3888147688], [31, 21, 129, 131, 80, 81, 57], [50, 59, 110, 112, 80, 86, 43]],
    "ms-filter-plus": [[2789683752], [31, 40, 110, 121, 70, 69, 80], [88, 79, 129, 121, 109, 100, 20]],
    "ms-fire-truck": [[4085680452], [26, 35, 134, 125, 80, 82, 100], [26, 45, 77, 72, 51, 59, 19, 0, 0, 0, 3]],
    "ms-fit-page-height": [[1100209784], [40, 31, 120, 129, 80, 80, 100], [64, 50, 96, 67, 80, 61, 7, 0, 511, 76, 8], [64, 93, 96, 110, 80, 99, 7, 0, 511, 76, 8]],
    "ms-fit-page-width": [[2656854888], [31, 40, 129, 120, 80, 80, 100], [50, 64, 67, 96, 61, 80, 7, 0, 511, 76, 8], [93, 64, 110, 96, 99, 80, 7, 0, 511, 76, 8]],
    "ms-fitness-trackers": [[1727085830], [31, 31, 81, 131, 56, 81, 51], [83, 31, 134, 131, 108, 78, 49]],
    "ms-flash-auto": [[817145772], [31, 31, 91, 131, 56, 69, 80], [91, 31, 134, 78, 113, 57, 20]],
    "ms-flight-class": [[408646842], [45, 40, 110, 126, 74, 97, 59], [79, 40, 110, 88, 94, 64, 41], [59, 112, 110, 125, 85, 119, 20, 0, 0, 0, 3]],
    "ms-flights-and-hotels": [[895255030], [40, 26, 120, 134, 80, 88, 100], [55, 88, 77, 110, 66, 99, 8, 0, 0, 0, 3]],
    "ms-float-landscape": [[105124444], [31, 40, 129, 121, 73, 76, 87], [102, 83, 129, 121, 116, 102, 13]],
    "ms-float-landscape-2": [[3611927818], [31, 40, 129, 120, 83, 79, 100], [83, 59, 110, 91, 97, 75, 19, 0, 511, 76, 7]],
    "ms-float-portrait": [[508366910], [40, 31, 120, 131, 75, 75, 87], [93, 93, 120, 131, 107, 112, 13]],
    "ms-float-portrait-2": [[3261787796], [40, 31, 120, 129, 79, 77, 100], [59, 50, 91, 77, 75, 64, 19, 0, 511, 76, 7]],
    "ms-flood": [[2651858716], [31, 31, 129, 110, 80, 75, 80], [31, 112, 129, 131, 80, 122, 20]],
    "ms-floor-lamp": [[649491884], [45, 31, 115, 129, 80, 73, 100], [59, 117, 101, 129, 80, 123, 16, 0, 0, 0, 3]],
    "ms-flowsheet": [[3994216126], [31, 40, 134, 134, 80, 81, 100], [50, 64, 77, 77, 64, 71, 6, 0, 511, 76, 3]],
    "ms-fluid-med": [[3337389458], [83, 55, 134, 131, 109, 90, 51], [31, 31, 81, 133, 56, 75, 49]],
    "ms-fluorescent": [[4033740280], [45, 64, 115, 98, 80, 81, 68], [38, 43, 56, 63, 47, 53, 5], [104, 43, 122, 63, 113, 53, 5], [38, 99, 56, 119, 47, 109, 5], [104, 99, 122, 119, 113, 109, 5], [74, 31, 86, 50, 80, 41, 5], [74, 112, 86, 131, 80, 122, 5]],
    "ms-flyover": [[1019778660], [31, 59, 129, 126, 80, 91, 87], [62, 35, 98, 55, 80, 45, 13]],
    "ms-fmd-bad": [[495074186], [40, 31, 120, 129, 80, 75, 100], [74, 50, 86, 77, 80, 64, 9, 0, 511, 76, 5], [74, 83, 86, 96, 80, 90, 3, 0, 511, 76, 6]],
    "ms-folder-check": [[2628767302], [31, 40, 129, 120, 79, 83, 100], [56, 67, 103, 103, 80, 86, 16, 0, 511, 76, 5]],
    "ms-folder-code": [[2257723024], [31, 40, 129, 121, 71, 75, 84], [107, 95, 134, 134, 119, 114, 8], [74, 95, 101, 134, 89, 114, 8]],
    "ms-folder-data": [[2432435118], [31, 40, 129, 121, 62, 78, 71], [83, 69, 134, 136, 105, 98, 29]],
    "ms-folder-delete": [[1565831246], [31, 40, 129, 120, 82, 83, 100], [79, 64, 115, 105, 97, 84, 21, 0, 511, 76, 3]],
    "ms-folder-limited": [[1147221670], [31, 40, 129, 120, 79, 83, 100], [59, 64, 101, 105, 80, 85, 25, 0, 511, 76, 3]],
    "ms-folder-match": [[623013148], [74, 83, 129, 131, 100, 109, 42], [31, 31, 86, 78, 57, 56, 42], [93, 43, 120, 83, 107, 64, 9], [41, 83, 67, 119, 54, 100, 8]],
    "ms-folder-shared": [[234486292], [31, 40, 129, 120, 82, 84, 100], [74, 88, 115, 105, 94, 97, 13, 0, 511, 76, 3], [83, 64, 105, 86, 94, 75, 8, 0, 511, 76, 3]],
    "ms-folder-special": [[2035306072], [31, 40, 129, 120, 80, 83, 100], [75, 65, 113, 104, 94, 87, 14, 0, 511, 76, 4]],
    "ms-font-download": [[4081717972], [31, 31, 129, 129, 80, 81, 100], [52, 50, 108, 110, 80, 83, 29, 0, 511, 76, 8]],
    "ms-footprint": [[1552441616], [31, 26, 77, 112, 55, 67, 50], [83, 50, 129, 136, 105, 91, 50]],
    "ms-for-you": [[312267722], [40, 71, 120, 131, 80, 102, 75], [59, 31, 101, 74, 80, 52, 25]],
    "ms-fork-chart": [[1916711936], [55, 40, 134, 121, 94, 81, 83], [28, 45, 53, 121, 41, 77, 17]],
    "ms-format-image-back": [[1279032070], [35, 55, 125, 107, 80, 81, 64], [35, 35, 125, 50, 80, 43, 19], [35, 112, 125, 126, 80, 119, 17]],
    "ms-format-image-break-left": [[2426340084], [35, 55, 86, 107, 61, 81, 53], [35, 35, 125, 50, 80, 43, 25], [35, 112, 125, 126, 80, 119, 23]],
    "ms-format-image-break-right": [[2570846548], [74, 55, 125, 107, 100, 81, 53], [35, 35, 125, 50, 80, 43, 25], [35, 112, 125, 126, 80, 119, 23]],
    "ms-format-image-front": [[4023258956], [55, 55, 105, 107, 80, 81, 43], [35, 35, 125, 50, 80, 43, 21], [35, 112, 125, 126, 80, 119, 19], [35, 55, 50, 69, 43, 62, 3], [110, 55, 125, 69, 118, 62, 3], [35, 74, 50, 88, 43, 81, 3], [110, 74, 125, 88, 118, 81, 3], [35, 93, 50, 107, 43, 100, 3], [110, 93, 125, 107, 118, 100, 3]],
    "ms-format-image-inline-left": [[3986331198], [35, 55, 86, 107, 61, 81, 49], [35, 35, 125, 50, 80, 43, 23], [35, 112, 125, 126, 80, 119, 21], [93, 93, 125, 107, 109, 100, 7]],
    "ms-format-image-inline-right": [[742153832], [74, 55, 125, 107, 100, 81, 49], [35, 35, 125, 50, 80, 43, 23], [35, 112, 125, 126, 80, 119, 21], [35, 93, 67, 107, 51, 100, 7]],
    "ms-format-image-left": [[4240569900], [35, 55, 86, 107, 61, 81, 43], [35, 35, 125, 50, 80, 43, 20], [35, 112, 125, 126, 80, 119, 18], [93, 55, 125, 69, 109, 62, 6], [93, 74, 125, 88, 109, 81, 6], [93, 93, 125, 107, 109, 100, 6]],
    "ms-format-image-right": [[3578467732], [74, 55, 125, 107, 100, 81, 43], [35, 35, 125, 50, 80, 43, 20], [35, 112, 125, 126, 80, 119, 18], [35, 55, 67, 69, 51, 62, 6], [35, 74, 67, 88, 51, 81, 6], [35, 93, 67, 107, 51, 100, 6]],
    "ms-format-ink-highlighter": [[2038112098], [38, 31, 130, 112, 87, 74, 62], [31, 117, 129, 141, 80, 129, 38]],
    "ms-format-quote": [[938255096], [40, 50, 81, 112, 61, 76, 50], [83, 50, 125, 112, 104, 76, 50]],
    "ms-format-shapes": [[1062386710], [26, 26, 134, 136, 80, 81, 87], [58, 55, 102, 102, 80, 81, 13]],
    "ms-forms-apps-script": [[133260944], [35, 35, 125, 126, 74, 76, 86], [93, 91, 134, 129, 115, 112, 14]],
    "ms-fragrance": [[2181748040], [35, 35, 86, 126, 61, 85, 85], [112, 31, 125, 45, 118, 38, 3], [83, 50, 96, 64, 90, 57, 3], [112, 50, 125, 64, 118, 57, 2], [112, 69, 125, 83, 118, 76, 2], [98, 40, 110, 54, 104, 47, 2], [98, 59, 110, 74, 104, 66, 2]],
    "ms-frame-bug": [[3107852116], [26, 35, 134, 136, 80, 89, 87], [26, 26, 53, 54, 37, 37, 6], [107, 26, 134, 54, 123, 37, 6], [69, 88, 91, 101, 80, 95, 4, 0, 511, 76, 4], [69, 69, 91, 81, 80, 75, 4, 0, 511, 76, 4]],
    "ms-frame-person": [[180958632], [31, 50, 129, 131, 80, 98, 75], [31, 31, 62, 64, 43, 44, 12], [98, 31, 129, 64, 117, 44, 12], [64, 50, 96, 81, 80, 66, 18, 0, 0, 0, 3]],
    "ms-frame-person-mic": [[3126183396], [31, 31, 129, 131, 74, 89, 88], [98, 31, 129, 64, 117, 44, 12], [59, 50, 91, 81, 75, 66, 17, 0, 0, 0, 3]],
    "ms-frame-person-off": [[2085734052], [24, 31, 129, 137, 70, 89, 85], [98, 31, 129, 64, 117, 44, 12], [117, 98, 129, 117, 124, 106, 3]],
    "ms-free-cancellation": [[2229188272], [35, 31, 130, 132, 77, 79, 100], [50, 74, 81, 105, 66, 90, 13, 0, 0, 0, 3]],
    "ms-full-coverage": [[828143130], [31, 35, 134, 125, 82, 79, 100], [69, 55, 91, 81, 80, 68, 10, 0, 511, 76, 3], [93, 55, 115, 67, 104, 61, 4, 0, 511, 76, 3], [93, 69, 115, 81, 104, 75, 4, 0, 511, 76, 3]],
    "ms-full-hd": [[1968600968], [26, 40, 134, 120, 80, 80, 100], [93, 64, 117, 96, 105, 80, 12, 0, 511, 76, 3], [67, 64, 91, 96, 79, 80, 11, 0, 511, 76, 3], [43, 64, 65, 96, 52, 78, 8, 0, 511, 76, 3]],
    "ms-g-mobiledata-badge": [[1809033188], [35, 35, 125, 125, 80, 80, 100], [59, 55, 101, 105, 79, 81, 29, 0, 511, 76, 8]],
    "ms-gallery-thumbnail": [[1853543418], [26, 45, 96, 117, 61, 81, 72], [102, 83, 134, 117, 118, 100, 14], [102, 45, 134, 78, 118, 62, 14], [40, 76, 81, 96, 61, 89, 9, 0, 511, 76, 3]],
    "ms-game-bumper-left": [[478049580], [31, 40, 129, 120, 80, 79, 100], [81, 62, 109, 98, 94, 80, 16, 0, 511, 76, 5], [53, 62, 77, 98, 61, 84, 9, 0, 511, 76, 5]],
    "ms-game-bumper-right": [[1427240508], [31, 40, 129, 120, 80, 79, 100], [83, 62, 112, 98, 96, 80, 15, 0, 511, 76, 3], [50, 62, 81, 98, 63, 79, 14, 0, 511, 76, 3]],
    "ms-game-button-l": [[1640053742], [31, 40, 129, 120, 80, 82, 100], [72, 62, 96, 98, 80, 84, 10, 0, 511, 76, 9]],
    "ms-game-button-r": [[2617915358], [31, 40, 129, 120, 80, 81, 100], [65, 62, 95, 98, 78, 79, 17, 0, 511, 76, 9]],
    "ms-game-button-r2": [[3317130498], [31, 40, 129, 120, 80, 81, 100], [51, 62, 81, 99, 64, 80, 15, 0, 511, 76, 3], [83, 61, 110, 99, 97, 81, 12, 0, 511, 76, 3]],
    "ms-game-button-zl": [[1315044760], [31, 40, 129, 120, 79, 79, 100], [52, 62, 79, 98, 66, 80, 13, 0, 511, 76, 6], [84, 62, 108, 98, 92, 84, 9, 0, 511, 76, 6]],
    "ms-game-button-zr": [[1324384080], [31, 40, 129, 120, 80, 79, 100], [82, 62, 112, 98, 95, 79, 14, 0, 511, 76, 5], [50, 62, 78, 98, 64, 80, 13, 0, 511, 76, 5]],
    "ms-game-stick-l3": [[4136315440], [31, 50, 129, 131, 80, 87, 94], [64, 26, 96, 49, 80, 34, 6], [73, 67, 91, 93, 79, 83, 5, 0, 511, 76, 4]],
    "ms-game-stick-left": [[600012764], [31, 40, 129, 120, 80, 81, 100], [73, 57, 91, 84, 79, 74, 5, 0, 511, 76, 3]],
    "ms-game-stick-r3": [[359288120], [31, 50, 129, 131, 80, 87, 94], [64, 26, 96, 49, 80, 34, 6], [70, 67, 93, 94, 80, 80, 9, 0, 511, 76, 3]],
    "ms-game-stick-right": [[2989889026], [31, 40, 129, 120, 80, 80, 100], [70, 58, 93, 85, 80, 71, 10, 0, 511, 76, 3]],
    "ms-garage-check": [[2091813376], [31, 31, 129, 131, 71, 72, 78], [83, 83, 134, 136, 109, 109, 22]],
    "ms-garage-money": [[757447296], [31, 31, 129, 131, 72, 69, 78], [74, 88, 134, 131, 104, 110, 22]],
    "ms-gas-meter": [[3559329914], [40, 31, 120, 129, 80, 81, 100], [67, 77, 93, 110, 80, 96, 13, 0, 511, 76, 6], [59, 59, 101, 72, 80, 66, 11, 0, 511, 76, 5]],
    "ms-gate": [[595092424], [45, 45, 115, 117, 80, 82, 82], [31, 55, 43, 107, 37, 81, 9], [117, 55, 129, 107, 123, 81, 9]],
    "ms-general-device": [[1756297730], [59, 35, 101, 125, 80, 82, 100], [59, 112, 101, 125, 80, 119, 19, 0, 0, 0, 3]],
    "ms-generating-tokens": [[3809292120], [26, 26, 134, 134, 79, 80, 100], [50, 64, 81, 98, 66, 78, 13, 0, 511, 76, 3]],
    "ms-gesture-select": [[2344442962], [43, 55, 120, 136, 86, 104, 71], [45, 31, 58, 45, 52, 38, 3], [64, 31, 77, 45, 71, 38, 3], [83, 31, 96, 45, 90, 38, 3], [102, 31, 115, 45, 109, 38, 3], [45, 69, 58, 83, 52, 76, 3], [26, 31, 38, 45, 32, 38, 3], [122, 31, 134, 45, 128, 38, 3], [26, 50, 38, 64, 32, 57, 3], [122, 50, 134, 64, 128, 57, 3], [26, 69, 38, 83, 32, 76, 3], [122, 69, 134, 83, 128, 76, 3]],
    "ms-gif-box": [[3746757820], [35, 35, 125, 125, 80, 80, 100], [50, 64, 72, 96, 60, 80, 11, 0, 511, 76, 3], [74, 64, 84, 96, 79, 80, 5, 0, 511, 76, 3]],
    "ms-glucose": [[310409578], [48, 35, 134, 131, 96, 94, 80], [26, 27, 62, 74, 44, 53, 20]],
    "ms-gpp-bad": [[3175219380], [40, 31, 120, 129, 80, 78, 100], [62, 62, 98, 98, 80, 80, 21, 0, 511, 76, 3]],
    "ms-gpp-maybe": [[631498184], [40, 31, 120, 129, 80, 77, 100], [74, 55, 86, 81, 80, 68, 8, 0, 511, 76, 7], [74, 88, 86, 101, 80, 94, 3, 0, 511, 76, 8]],
    "ms-grid-view": [[1247785194], [35, 35, 77, 78, 56, 57, 25], [83, 35, 125, 78, 104, 57, 25], [35, 83, 77, 126, 56, 105, 25], [83, 83, 125, 126, 104, 105, 25]],
    "ms-grocery": [[3781991104], [31, 31, 129, 129, 78, 79, 100], [86, 40, 125, 67, 103, 57, 13, 0, 0, 0, 3]],
    "ms-group": [[950804866], [26, 40, 134, 121, 74, 91, 85], [86, 40, 115, 83, 101, 62, 15]],
    "ms-group-add": [[2035026626], [21, 40, 101, 121, 61, 89, 75], [107, 55, 139, 88, 123, 71, 11], [81, 40, 101, 83, 92, 62, 8], [100, 87, 120, 121, 112, 105, 6]],
    "ms-group-eye": [[1103863344], [26, 40, 134, 136, 77, 95, 85], [86, 40, 115, 83, 101, 62, 15]],
    "ms-group-off": [[667894698], [24, 31, 134, 137, 73, 91, 86], [86, 40, 115, 83, 101, 61, 14]],
    "ms-group-remove": [[3092032466], [21, 40, 101, 121, 61, 89, 78], [81, 40, 101, 83, 92, 62, 8], [107, 64, 139, 78, 123, 71, 7], [100, 87, 120, 121, 112, 105, 7]],
    "ms-group-work": [[1737532406], [31, 31, 129, 129, 80, 80, 100], [69, 50, 91, 72, 80, 61, 8, 0, 511, 76, 5]],
    "ms-groups": [[3277945860], [21, 50, 139, 110, 80, 87, 100], [107, 64, 129, 86, 118, 75, 10, 0, 0, 0, 3], [31, 64, 53, 86, 42, 75, 10, 0, 0, 0, 3]],
    "ms-groups-2": [[1101270272], [21, 50, 139, 110, 78, 86, 100], [105, 62, 129, 86, 118, 73, 11, 0, 0, 0, 3]],
    "ms-groups-3": [[4184799760], [21, 50, 139, 110, 79, 88, 100], [105, 64, 132, 86, 118, 78, 8, 0, 0, 0, 3]],
    "ms-h-mobiledata-badge": [[516946524], [35, 35, 125, 125, 80, 80, 100], [59, 55, 101, 105, 80, 80, 27, 0, 511, 76, 8]],
    "ms-h-plus-mobiledata-badge": [[1556121276], [26, 35, 134, 125, 78, 80, 100], [43, 55, 84, 105, 64, 80, 23, 0, 511, 76, 3], [86, 64, 117, 96, 102, 80, 10, 0, 511, 76, 3]],
    "ms-hallway": [[2853053764], [35, 21, 125, 129, 80, 83, 100], [50, 83, 110, 110, 81, 101, 18, 0, 511, 76, 3]],
    "ms-hand-bones": [[2433579126], [35, 35, 125, 131, 84, 92, 89], [76, 31, 89, 54, 83, 43, 5], [76, 55, 89, 78, 83, 67, 5], [55, 35, 68, 55, 61, 46, 5, 0, 0, 0, 3]],
    "ms-hangout-meeting": [[3042669112], [35, 31, 125, 134, 81, 78, 100], [62, 59, 103, 91, 81, 75, 28, 0, 511, 76, 3]],
    "ms-hard-disk": [[2921456070], [40, 31, 120, 129, 80, 80, 100], [59, 50, 101, 91, 80, 70, 25, 0, 511, 76, 7], [59, 98, 101, 110, 80, 104, 8, 0, 511, 76, 7]],
    "ms-hard-drive-2": [[3858490210], [35, 31, 125, 129, 81, 83, 100], [83, 102, 96, 115, 90, 109, 2, 0, 511, 76, 3], [98, 102, 110, 115, 104, 109, 2, 0, 511, 76, 3]],
    "ms-hd": [[1662132572], [31, 40, 129, 120, 80, 80, 100], [83, 64, 110, 96, 96, 80, 14, 0, 511, 76, 7], [50, 64, 77, 96, 64, 80, 13, 0, 511, 76, 7]],
    "ms-hdr-enhanced-select": [[2508574576], [50, 31, 110, 93, 80, 62, 55], [83, 98, 139, 131, 107, 114, 21], [52, 98, 79, 131, 65, 115, 13], [21, 98, 48, 131, 35, 114, 11]],
    "ms-hdr-off-select": [[1993784266], [45, 31, 139, 131, 87, 77, 75], [52, 98, 79, 131, 65, 115, 13], [21, 98, 48, 131, 35, 114, 12], [83, 98, 139, 129, 107, 113, 23, 0, 0, 0, 3]],
    "ms-hdr-on-select": [[1521576684], [50, 31, 110, 93, 80, 62, 55], [83, 98, 139, 131, 107, 114, 21], [52, 98, 79, 131, 65, 115, 13], [21, 98, 48, 131, 35, 114, 11]],
    "ms-head-mounted-device": [[3171704336], [38, 50, 122, 112, 80, 81, 93], [26, 69, 36, 93, 31, 81, 4], [124, 69, 134, 93, 129, 81, 4]],
    "ms-headphones-battery": [[881694632], [31, 50, 91, 112, 61, 83, 53], [98, 50, 129, 112, 114, 82, 47]],
    "ms-heap-snapshot-large": [[2557637634], [40, 31, 120, 129, 80, 82, 100], [59, 71, 101, 113, 80, 92, 20, 0, 511, 76, 5]],
    "ms-heap-snapshot-thumbnail": [[2684402532], [26, 45, 96, 117, 61, 81, 72], [102, 83, 134, 117, 118, 100, 14], [102, 45, 134, 78, 118, 62, 14]],
    "ms-heart-minus": [[3400193812], [26, 35, 125, 126, 70, 71, 91], [93, 79, 134, 93, 114, 86, 9]],
    "ms-helicopter": [[2137925896], [26, 31, 134, 129, 74, 79, 100], [35, 31, 115, 43, 75, 37, 15, 0, 0, 0, 3], [35, 117, 86, 129, 61, 123, 9, 0, 0, 0, 3]],
    "ms-help": [[1549047016], [31, 31, 129, 129, 80, 79, 100], [72, 95, 87, 110, 80, 103, 4, 0, 511, 76, 4]],
    "ms-help-center": [[2500727672], [35, 35, 125, 125, 80, 79, 100], [62, 50, 99, 92, 83, 67, 16, 0, 511, 76, 3], [73, 95, 87, 110, 80, 103, 3, 0, 511, 76, 3]],
    "ms-help-clinic": [[2815648528], [40, 35, 120, 125, 80, 87, 100], [74, 79, 86, 105, 80, 92, 8, 0, 511, 76, 8], [74, 59, 86, 72, 80, 66, 3, 0, 511, 76, 3]],
    "ms-hematology": [[1406194878], [64, 83, 105, 136, 85, 110, 30], [55, 26, 96, 78, 75, 52, 30], [33, 29, 53, 132, 44, 81, 20], [107, 29, 127, 132, 116, 81, 20]],
    "ms-high-density": [[3942225600], [35, 35, 105, 107, 70, 71, 80], [112, 35, 125, 50, 119, 43, 2], [112, 55, 125, 69, 119, 62, 2], [112, 74, 125, 88, 119, 81, 2], [112, 93, 125, 107, 119, 100, 2], [35, 112, 48, 126, 42, 119, 2], [112, 112, 125, 126, 119, 119, 2], [55, 112, 67, 126, 61, 119, 2], [74, 112, 86, 126, 80, 119, 2], [93, 112, 105, 126, 99, 119, 2]],
    "ms-high-quality": [[290963590], [31, 40, 129, 120, 80, 80, 100], [83, 64, 110, 103, 97, 82, 15, 0, 511, 76, 5], [50, 64, 77, 96, 64, 80, 13, 0, 511, 76, 7]],
    "ms-highlight": [[1742184448], [38, 42, 122, 131, 80, 88, 95], [74, 31, 86, 50, 80, 41, 5], [38, 42, 58, 62, 48, 52, 7, 0, 0, 0, 3], [102, 43, 122, 62, 112, 53, 7, 0, 0, 0, 3]],
    "ms-highlight-keyboard-focus": [[1484289212], [31, 31, 129, 129, 80, 80, 100], [74, 55, 86, 105, 80, 80, 14, 0, 511, 76, 9]],
    "ms-highlight-text-cursor": [[807682306], [31, 31, 129, 129, 80, 80, 100], [64, 55, 96, 105, 80, 80, 24, 0, 511, 76, 6]],
    "ms-holiday-village": [[2323425846], [31, 40, 129, 120, 82, 82, 100], [55, 74, 67, 86, 61, 80, 2, 0, 511, 76, 6]],
    "ms-home-and-garden": [[900104668], [26, 31, 134, 134, 87, 88, 100], [99, 99, 114, 114, 106, 106, 3, 0, 511, 76, 4]],
    "ms-home-iot-device": [[1499179326], [74, 40, 134, 121, 104, 76, 58], [26, 40, 72, 121, 49, 86, 42], [88, 98, 120, 120, 104, 107, 10, 0, 0, 0, 3]],
    "ms-home-max-dots": [[3602082152], [26, 45, 134, 120, 80, 82, 100], [52, 74, 65, 86, 58, 80, 3, 0, 511, 76, 3], [95, 74, 108, 86, 102, 80, 3, 0, 511, 76, 3], [67, 74, 79, 86, 73, 80, 2, 0, 511, 76, 3], [81, 74, 93, 86, 87, 80, 2, 0, 511, 76, 3]],
    "ms-home-storage": [[1709536384], [35, 35, 125, 125, 80, 80, 100], [45, 50, 115, 62, 80, 56, 17, 0, 0, 0, 3], [55, 35, 105, 48, 80, 42, 13, 0, 0, 0, 3], [64, 83, 96, 96, 80, 90, 8, 0, 511, 76, 7]],
    "ms-home-storage-gear": [[3222114460], [35, 35, 134, 134, 84, 83, 100], [45, 50, 115, 62, 80, 56, 16, 0, 0, 0, 3], [55, 35, 105, 48, 80, 42, 12, 0, 0, 0, 3]],
    "ms-host": [[2294296966], [31, 35, 77, 126, 54, 81, 50], [83, 35, 129, 126, 106, 81, 50], [45, 83, 62, 96, 54, 90, 3, 0, 511, 76, 3], [45, 55, 62, 67, 54, 61, 3, 0, 511, 76, 3], [45, 69, 62, 81, 54, 75, 3, 0, 511, 76, 3]],
    "ms-hotel": [[1603813620], [26, 40, 134, 115, 76, 79, 100], [40, 55, 72, 86, 56, 70, 18, 0, 0, 0, 3]],
    "ms-hotel-class": [[1986326560], [23, 31, 136, 126, 79, 85, 94], [85, 31, 104, 61, 94, 49, 6]],
    "ms-hourglass-arrow-down": [[3014733342], [33, 40, 93, 121, 63, 80, 77], [98, 40, 134, 121, 116, 86, 23]],
    "ms-hourglass-arrow-up": [[3355158352], [33, 40, 93, 121, 63, 80, 77], [98, 40, 134, 121, 116, 75, 23]],
    "ms-how-to-reg": [[471476416], [31, 40, 129, 122, 73, 88, 100], [50, 40, 91, 81, 70, 61, 36, 0, 0, 0, 3]],
    "ms-hr-resting": [[249412376], [40, 35, 120, 107, 80, 66, 79], [35, 112, 125, 126, 80, 119, 21]],
    "ms-id-card": [[269030612], [31, 40, 129, 120, 80, 80, 100], [45, 83, 86, 101, 66, 93, 12, 0, 511, 76, 3], [55, 59, 77, 81, 66, 70, 7, 0, 511, 76, 3], [88, 59, 115, 72, 102, 66, 6, 0, 511, 76, 3], [88, 74, 115, 86, 102, 80, 6, 0, 511, 76, 3]],
    "ms-id-card-2": [[1875890384], [31, 40, 129, 120, 81, 81, 100], [74, 83, 115, 101, 94, 93, 12, 0, 511, 76, 3], [83, 59, 105, 81, 94, 70, 7, 0, 511, 76, 3], [47, 91, 72, 101, 60, 96, 4, 0, 511, 76, 3]],
    "ms-ifl": [[519485910], [35, 35, 125, 125, 80, 80, 100], [71, 71, 89, 89, 80, 80, 5, 0, 511, 76, 5], [52, 52, 69, 69, 61, 61, 5, 0, 511, 76, 5], [91, 91, 108, 108, 99, 99, 5, 0, 511, 76, 5]],
    "ms-iframe": [[3846818604], [31, 40, 129, 121, 80, 76, 80], [69, 69, 110, 98, 90, 84, 20]],
    "ms-image": [[1937409266], [35, 35, 125, 125, 80, 83, 100], [50, 79, 110, 105, 81, 96, 19, 0, 511, 76, 3]],
    "ms-image-aspect-ratio": [[3739105978], [31, 40, 129, 120, 80, 80, 100], [88, 88, 101, 101, 95, 95, 3, 0, 511, 76, 7], [88, 69, 101, 81, 95, 75, 3, 0, 511, 76, 8], [50, 69, 62, 81, 56, 75, 3, 0, 511, 76, 8], [69, 69, 81, 81, 75, 75, 3, 0, 511, 76, 8]],
    "ms-imagesmode": [[1340067912], [35, 35, 125, 125, 79, 82, 100], [50, 79, 110, 105, 81, 96, 18, 0, 511, 76, 3], [55, 55, 72, 72, 63, 63, 4, 0, 511, 76, 8]],
    "ms-important-devices": [[3297160908], [31, 35, 120, 126, 70, 72, 85], [98, 74, 129, 126, 114, 100, 15]],
    "ms-inbox-customize": [[603307284], [35, 31, 125, 121, 67, 72, 69], [84, 74, 134, 126, 109, 100, 31]],
    "ms-inbox-text": [[2696777598], [35, 35, 125, 126, 80, 86, 80], [55, 53, 105, 68, 80, 61, 10], [55, 70, 105, 84, 80, 77, 9]],
    "ms-inbox-text-asterisk": [[3550551686], [35, 35, 125, 126, 68, 76, 61], [88, 83, 130, 125, 109, 105, 18], [55, 53, 105, 68, 80, 61, 12], [55, 70, 102, 84, 75, 77, 9]],
    "ms-inbox-text-person": [[2682419152], [35, 35, 129, 126, 77, 82, 88], [55, 53, 105, 68, 80, 61, 12]],
    "ms-inbox-text-share": [[3606535592], [35, 35, 129, 131, 80, 85, 81], [55, 53, 105, 68, 80, 61, 11], [55, 70, 102, 84, 75, 77, 8]],
    "ms-indeterminate-check-box": [[3991316292], [35, 35, 125, 125, 80, 80, 100], [55, 74, 105, 86, 80, 80, 13, 0, 511, 76, 8]],
    "ms-info": [[3522156416], [31, 31, 129, 129, 80, 80, 100], [74, 74, 86, 105, 80, 90, 9, 0, 511, 76, 8], [74, 55, 86, 67, 80, 61, 3, 0, 511, 76, 8]],
    "ms-inpatient": [[3046263128], [31, 31, 96, 131, 64, 84, 89], [98, 62, 134, 100, 116, 81, 11], [52, 45, 74, 67, 63, 56, 7, 0, 0, 0, 3]],
    "ms-insert-chart": [[374038534], [35, 35, 125, 125, 79, 81, 100], [74, 55, 86, 105, 80, 80, 11, 0, 511, 76, 8], [55, 69, 67, 105, 61, 87, 8, 0, 511, 76, 8], [93, 83, 105, 105, 99, 94, 5, 0, 511, 76, 8]],
    "ms-insert-page-break": [[3142095348], [40, 31, 120, 78, 76, 56, 49], [40, 102, 120, 131, 80, 116, 33], [64, 83, 96, 98, 80, 91, 6], [26, 83, 58, 98, 42, 90, 6], [102, 83, 134, 98, 118, 90, 6]],
    "ms-insert-text": [[3973635020], [26, 26, 134, 136, 80, 81, 88], [59, 59, 101, 102, 80, 74, 12]],
    "ms-integration-instructions": [[86619506], [35, 26, 125, 125, 80, 78, 100], [50, 61, 77, 99, 65, 80, 10, 0, 511, 76, 3], [83, 61, 110, 99, 95, 80, 10, 0, 511, 76, 3]],
    "ms-interests": [[1850173208], [31, 31, 129, 126, 91, 75, 77], [35, 83, 77, 126, 56, 105, 23]],
    "ms-interpreter-mode": [[853470678], [26, 40, 139, 121, 86, 90, 84], [45, 40, 74, 83, 59, 62, 16]],
    "ms-inventory-2": [[4064833778], [31, 31, 129, 129, 80, 77, 100], [64, 79, 96, 91, 80, 85, 7, 0, 511, 76, 9]],
    "ms-jewelry": [[1382835696], [52, 44, 108, 117, 80, 84, 74], [39, 100, 54, 117, 46, 108, 4], [106, 100, 121, 117, 114, 108, 4], [93, 114, 108, 131, 100, 123, 4], [52, 114, 67, 131, 60, 123, 4], [73, 119, 87, 136, 80, 128, 4], [73, 26, 87, 42, 80, 34, 4]],
    "ms-kebab-dining": [[132691950], [35, 26, 77, 136, 56, 76, 50], [83, 26, 125, 136, 104, 76, 50]],
    "ms-keyboard": [[3304742464], [31, 45, 129, 115, 80, 80, 100], [74, 74, 86, 86, 80, 80, 2, 0, 511, 76, 3]],
    "ms-keyboard-alt": [[551294926], [26, 40, 134, 120, 80, 80, 100], [59, 93, 101, 105, 80, 99, 8, 0, 511, 76, 3], [64, 59, 77, 72, 71, 66, 3, 0, 511, 76, 5], [83, 59, 96, 72, 90, 66, 3, 0, 511, 76, 5], [64, 76, 77, 89, 71, 83, 3, 0, 511, 76, 5], [83, 76, 96, 89, 90, 83, 3, 0, 511, 76, 5], [45, 59, 58, 72, 51, 66, 3, 0, 511, 76, 5], [102, 59, 115, 72, 109, 66, 3, 0, 511, 76, 5], [45, 76, 58, 89, 51, 82, 3, 0, 511, 76, 5], [102, 76, 115, 89, 109, 82, 3, 0, 511, 76, 5]],
    "ms-keyboard-capslock-badge": [[2644667892], [35, 35, 125, 125, 80, 81, 100], [55, 53, 105, 86, 80, 71, 14, 0, 511, 76, 6], [55, 93, 105, 105, 80, 99, 11, 0, 511, 76, 8]],
    "ms-keyboard-hide": [[49497024], [31, 35, 129, 107, 80, 71, 93], [59, 112, 101, 136, 80, 121, 7], [59, 79, 101, 91, 80, 85, 8, 0, 511, 76, 3], [74, 64, 86, 77, 80, 71, 2, 0, 511, 76, 3], [74, 50, 86, 62, 80, 56, 2, 0, 511, 76, 3]],
    "ms-keyboard-lock": [[1876755926], [31, 45, 129, 117, 74, 77, 85], [98, 88, 129, 131, 114, 112, 15], [74, 74, 86, 86, 80, 80, 2, 0, 511, 76, 3]],
    "ms-keyboard-onscreen": [[1960189252], [31, 40, 129, 120, 80, 80, 100], [59, 93, 101, 105, 80, 99, 8, 0, 511, 76, 3], [74, 79, 86, 91, 80, 85, 2, 0, 511, 76, 3]],
    "ms-keyboard-previous-language": [[2327069172], [31, 59, 129, 131, 80, 95, 86], [50, 26, 110, 54, 76, 40, 14], [74, 74, 86, 86, 80, 80, 2, 0, 511, 76, 3]],
    "ms-kitchen": [[4062999216], [40, 31, 120, 129, 79, 78, 100], [59, 79, 72, 105, 66, 92, 6, 0, 511, 76, 3], [59, 45, 72, 62, 66, 54, 4, 0, 511, 76, 3]],
    "ms-lab-profile": [[3373983964], [40, 31, 120, 129, 80, 80, 100], [59, 50, 101, 62, 80, 56, 9, 0, 511, 76, 7], [59, 69, 101, 81, 80, 75, 9, 0, 511, 76, 7]],
    "ms-lab-research": [[2425966760], [26, 31, 134, 136, 73, 79, 97], [59, 93, 73, 107, 66, 100, 3]],
    "ms-landscape-2": [[1582184228], [27, 45, 134, 121, 85, 92, 86], [35, 40, 67, 74, 51, 57, 14]],
    "ms-landscape-2-edit": [[1522942788], [27, 45, 134, 126, 84, 91, 85], [35, 40, 67, 74, 51, 57, 15]],
    "ms-layers-clear": [[1255436656], [28, 31, 126, 131, 78, 78, 96], [105, 82, 125, 101, 115, 91, 4]],
    "ms-left-panel-close": [[2953671516], [35, 35, 125, 126, 74, 80, 92], [81, 59, 103, 102, 95, 81, 8]],
    "ms-left-panel-open": [[32935330], [35, 35, 125, 126, 74, 80, 92], [81, 59, 103, 102, 89, 81, 8]],
    "ms-library-add": [[2304736090], [31, 31, 129, 129, 79, 81, 100], [69, 50, 110, 91, 90, 71, 15, 0, 511, 76, 8]],
    "ms-library-add-check": [[3597024602], [31, 31, 129, 129, 79, 81, 100], [65, 54, 112, 91, 89, 73, 13, 0, 511, 76, 4]],
    "ms-library-books": [[3739977198], [31, 31, 129, 129, 79, 80, 100], [69, 64, 110, 77, 90, 71, 8, 0, 511, 76, 3], [69, 50, 110, 62, 90, 56, 8, 0, 511, 76, 3], [69, 79, 91, 91, 80, 85, 4, 0, 511, 76, 3]],
    "ms-library-music": [[2456774286], [31, 31, 129, 129, 79, 81, 100], [69, 45, 110, 96, 88, 72, 17, 0, 511, 76, 3]],
    "ms-license": [[2791868090], [40, 31, 120, 136, 80, 88, 84], [64, 55, 96, 88, 80, 71, 16]],
    "ms-light-group": [[888866936], [26, 31, 134, 129, 78, 81, 100], [35, 117, 77, 129, 56, 123, 9, 0, 0, 0, 3]],
    "ms-light-mode": [[441822202], [55, 55, 105, 107, 80, 81, 52], [26, 74, 48, 88, 37, 81, 6], [112, 74, 134, 88, 123, 81, 6], [40, 99, 61, 122, 51, 111, 6], [99, 99, 120, 122, 110, 111, 6], [40, 40, 61, 63, 50, 51, 6], [99, 40, 120, 62, 110, 51, 6], [74, 26, 86, 50, 80, 38, 6], [74, 112, 86, 136, 80, 124, 6]],
    "ms-light-mode-auto": [[1222516268], [55, 55, 105, 107, 76, 84, 38], [87, 31, 130, 78, 109, 57, 26], [26, 74, 48, 88, 37, 81, 6], [40, 99, 61, 122, 51, 111, 6], [99, 99, 120, 122, 110, 111, 6], [40, 40, 61, 63, 50, 51, 6], [74, 26, 86, 50, 80, 38, 6], [74, 112, 86, 136, 80, 124, 6]],
    "ms-light-off": [[1259198956], [28, 31, 125, 132, 79, 80, 100], [69, 117, 91, 129, 80, 122, 5, 0, 0, 0, 3]],
    "ms-lightbulb": [[2826341936], [43, 31, 117, 129, 80, 77, 100], [69, 117, 91, 129, 80, 122, 6, 0, 0, 0, 3]],
    "ms-lightbulb-2": [[3285128864], [45, 31, 115, 112, 80, 70, 92], [64, 117, 96, 131, 80, 124, 8]],
    "ms-lightbulb-circle": [[2703918542], [31, 31, 129, 129, 80, 79, 100], [64, 93, 96, 103, 80, 98, 6, 0, 511, 76, 3]],
    "ms-lightning-stand": [[96436124], [45, 31, 115, 129, 80, 95, 100], [64, 31, 96, 91, 80, 61, 33, 0, 0, 0, 3]],
    "ms-linked-services": [[3085064740], [26, 26, 134, 136, 68, 69, 78], [93, 93, 134, 136, 114, 114, 22]],
    "ms-liquor": [[2128349404], [74, 31, 129, 131, 102, 87, 66], [35, 50, 67, 131, 51, 89, 34]],
    "ms-list-alt": [[1219611302], [35, 35, 125, 125, 81, 80, 100], [74, 55, 105, 67, 90, 61, 7, 0, 511, 76, 8], [74, 74, 105, 86, 90, 80, 7, 0, 511, 76, 8], [74, 93, 105, 105, 90, 99, 7, 0, 511, 76, 8], [55, 55, 67, 67, 61, 61, 2, 0, 511, 76, 8], [55, 74, 67, 86, 61, 80, 2, 0, 511, 76, 8], [55, 93, 67, 105, 61, 99, 2, 0, 511, 76, 8]],
    "ms-list-alt-add": [[2140499556], [35, 35, 129, 134, 80, 80, 100], [74, 55, 105, 67, 90, 61, 7, 0, 511, 76, 8], [55, 55, 67, 67, 61, 61, 2, 0, 511, 76, 8], [55, 74, 67, 86, 61, 80, 2, 0, 511, 76, 8], [55, 93, 67, 105, 61, 99, 2, 0, 511, 76, 8]],
    "ms-list-alt-check": [[3097204766], [35, 35, 134, 129, 80, 77, 100], [74, 55, 105, 67, 90, 61, 8, 0, 511, 76, 8], [74, 74, 105, 86, 90, 80, 8, 0, 511, 76, 4], [55, 55, 67, 67, 61, 61, 2, 0, 511, 76, 8], [55, 74, 67, 86, 61, 80, 2, 0, 511, 76, 8]],
    "ms-live-help": [[3562965820], [35, 31, 125, 134, 80, 76, 100], [62, 45, 98, 87, 83, 62, 15, 0, 511, 76, 3], [72, 91, 87, 105, 80, 98, 3, 0, 511, 76, 3]],
    "ms-live-tv": [[1023779548], [31, 35, 129, 125, 80, 79, 100], [67, 52, 103, 98, 80, 75, 18, 0, 511, 76, 5]],
    "ms-local-activity": [[3175300320], [31, 40, 129, 120, 80, 80, 100], [57, 55, 103, 101, 80, 80, 17, 0, 511, 76, 3]],
    "ms-local-atm": [[4277664862], [31, 40, 129, 120, 80, 80, 100], [64, 55, 96, 105, 80, 80, 26, 0, 511, 76, 3]],
    "ms-local-cafe": [[458569240], [40, 35, 129, 107, 80, 68, 85], [40, 112, 120, 126, 80, 119, 15]],
    "ms-local-car-wash": [[2352713086], [35, 55, 125, 136, 80, 96, 88], [47, 26, 65, 50, 56, 39, 4], [71, 26, 89, 50, 80, 39, 4], [95, 26, 113, 50, 104, 39, 4], [50, 93, 67, 110, 58, 102, 4, 0, 511, 76, 3], [93, 93, 110, 110, 102, 102, 4, 0, 511, 76, 3]],
    "ms-local-convenience-store": [[3287245072], [31, 35, 130, 125, 80, 78, 100], [59, 83, 77, 110, 68, 97, 6, 0, 511, 76, 3], [83, 83, 101, 110, 93, 95, 5, 0, 511, 76, 3]],
    "ms-local-hospital": [[2924661378], [35, 35, 125, 125, 80, 80, 100], [55, 55, 105, 105, 80, 80, 28, 0, 511, 76, 8]],
    "ms-local-laundry-service": [[1660179688], [40, 31, 120, 129, 79, 82, 100], [55, 64, 105, 115, 79, 89, 32, 0, 511, 76, 3], [55, 45, 67, 58, 61, 51, 2, 0, 511, 76, 3], [69, 45, 81, 58, 75, 51, 2, 0, 511, 76, 3]],
    "ms-local-mall": [[1905808388], [35, 26, 125, 129, 80, 80, 100], [55, 64, 105, 91, 80, 78, 16, 0, 511, 76, 3]],
    "ms-local-post-office": [[1372797636], [31, 31, 129, 131, 79, 91, 92], [69, 59, 110, 74, 90, 67, 8]],
    "ms-location-on": [[3692832404], [40, 31, 120, 129, 80, 75, 100], [69, 59, 91, 81, 80, 70, 11, 0, 511, 76, 9]],
    "ms-lock": [[1187239198], [40, 26, 120, 129, 80, 82, 100], [69, 83, 91, 105, 80, 94, 9, 0, 511, 76, 9]],
    "ms-lock-open": [[340198906], [40, 26, 120, 129, 80, 83, 100], [69, 83, 91, 105, 80, 94, 9, 0, 511, 76, 9]],
    "ms-lock-open-right": [[980254110], [40, 26, 134, 129, 85, 83, 100], [69, 83, 91, 105, 80, 94, 9, 0, 511, 76, 9]],
    "ms-looks-0": [[988706508], [35, 35, 125, 125, 80, 80, 100], [64, 55, 96, 105, 80, 80, 26, 0, 511, 76, 8]],
    "ms-looks-4": [[3519172382], [35, 35, 125, 125, 80, 79, 100], [64, 55, 96, 105, 82, 77, 22, 0, 511, 76, 8]],
    "ms-looks-5": [[3706114812], [35, 35, 125, 125, 80, 80, 100], [64, 55, 96, 105, 80, 80, 24, 0, 511, 76, 8]],
    "ms-looks-6": [[3117527324], [35, 35, 125, 125, 80, 80, 100], [64, 55, 96, 105, 79, 81, 25, 0, 511, 76, 8]],
    "ms-looks-7": [[878594296], [35, 35, 125, 125, 80, 79, 100], [64, 55, 96, 105, 83, 75, 17, 0, 511, 76, 8]],
    "ms-looks-8": [[404956636], [35, 35, 125, 125, 80, 80, 100], [64, 55, 96, 105, 80, 80, 27, 0, 511, 76, 8]],
    "ms-looks-9": [[1233987644], [35, 35, 125, 125, 80, 80, 100], [64, 55, 96, 105, 81, 79, 25, 0, 511, 76, 8]],
    "ms-looks-one": [[3115590388], [35, 35, 125, 125, 80, 80, 100], [69, 55, 91, 105, 83, 77, 15, 0, 511, 76, 8]],
    "ms-looks-two": [[4127474570], [35, 35, 125, 125, 80, 80, 100], [64, 55, 96, 105, 80, 80, 24, 0, 511, 76, 8]],
    "ms-loyalty": [[2254144064], [31, 31, 129, 129, 77, 78, 100], [45, 45, 62, 62, 54, 54, 5, 0, 511, 76, 3]],
    "ms-lte-mobiledata-badge": [[3128121308], [26, 35, 134, 125, 80, 80, 100], [93, 59, 120, 101, 105, 80, 15, 0, 511, 76, 3]],
    "ms-lte-plus-mobiledata-badge": [[919087406], [26, 35, 134, 125, 77, 80, 100], [88, 59, 110, 101, 98, 80, 14, 0, 511, 76, 3]],
    "ms-luggage": [[1140356808], [45, 31, 115, 129, 80, 83, 100], [64, 64, 77, 110, 71, 87, 12, 0, 511, 76, 3], [83, 64, 96, 110, 90, 87, 12, 0, 511, 76, 3]],
    "ms-lunch-dining": [[371231656], [31, 35, 129, 74, 80, 57, 45], [31, 98, 129, 126, 80, 112, 37], [31, 76, 129, 95, 80, 86, 19]],
    "ms-lyrics": [[2863749268], [31, 26, 139, 129, 76, 69, 100], [50, 64, 86, 77, 68, 71, 9, 0, 511, 76, 3], [50, 50, 86, 62, 68, 56, 8, 0, 511, 76, 3], [50, 79, 72, 91, 61, 85, 5, 0, 511, 76, 3]],
    "ms-magnification-small": [[1208957630], [31, 40, 129, 120, 77, 78, 100], [45, 55, 67, 77, 56, 66, 11, 0, 511, 76, 3]],
    "ms-magnify-docked": [[753396496], [31, 40, 129, 121, 80, 86, 89], [79, 57, 110, 90, 95, 74, 11]],
    "ms-magnify-fullscreen": [[832605166], [31, 40, 129, 120, 82, 79, 100], [79, 59, 110, 91, 95, 75, 14, 0, 511, 76, 7]],
    "ms-mail-lock": [[3458202398], [31, 40, 129, 121, 73, 77, 87], [107, 79, 139, 121, 123, 103, 13]],
    "ms-map-pin-review": [[2923938780], [26, 31, 129, 129, 80, 83, 100], [45, 74, 63, 91, 54, 82, 4, 0, 511, 76, 3]],
    "ms-maps-ugc": [[3937661138], [26, 31, 129, 134, 77, 83, 100], [59, 59, 101, 101, 80, 80, 18, 0, 511, 76, 6]],
    "ms-margin": [[1912491238], [35, 35, 125, 125, 80, 79, 100], [55, 55, 67, 67, 61, 61, 2, 0, 511, 76, 8], [74, 55, 86, 67, 80, 61, 2, 0, 511, 76, 8], [93, 55, 105, 67, 99, 61, 2, 0, 511, 76, 8], [55, 74, 67, 86, 61, 80, 2, 0, 511, 76, 8], [74, 74, 86, 86, 80, 80, 2, 0, 511, 76, 8], [93, 74, 105, 86, 99, 80, 2, 0, 511, 76, 8]],
    "ms-mark-chat-read": [[4278394876], [31, 31, 129, 131, 72, 67, 90], [87, 83, 134, 121, 111, 103, 10]],
    "ms-mark-chat-unread": [[1911412240], [31, 31, 129, 131, 75, 76, 90], [98, 21, 129, 54, 114, 38, 10]],
    "ms-mark-email-unread": [[2323420804], [31, 40, 129, 121, 76, 84, 90], [98, 31, 129, 64, 114, 47, 10]],
    "ms-mark-unread-chat-alt": [[791973400], [31, 31, 129, 131, 75, 76, 90], [98, 21, 129, 54, 114, 38, 10], [50, 64, 110, 77, 80, 71, 13, 0, 511, 76, 3], [50, 79, 91, 91, 71, 85, 8, 0, 511, 76, 3]],
    "ms-markdown": [[3533031946], [31, 40, 129, 120, 79, 80, 100], [47, 64, 81, 96, 64, 79, 17, 0, 511, 76, 3], [83, 64, 115, 96, 99, 80, 10, 0, 511, 76, 3]],
    "ms-markdown-convert": [[3889645312], [31, 40, 130, 120, 79, 80, 100], [47, 64, 81, 96, 64, 79, 18, 0, 511, 76, 5]],
    "ms-markdown-copy": [[3894529156], [35, 31, 120, 129, 77, 80, 100], [70, 55, 104, 86, 87, 69, 16, 0, 511, 76, 4]],
    "ms-markdown-document": [[154607348], [35, 35, 125, 126, 72, 71, 78], [79, 83, 129, 131, 104, 104, 22]],
    "ms-massage": [[1409889164], [31, 31, 134, 95, 78, 67, 77], [34, 100, 128, 126, 81, 112, 23]],
    "ms-meal-dinner": [[820536518], [26, 50, 134, 131, 88, 102, 66], [31, 31, 91, 93, 56, 66, 34]],
    "ms-meal-lunch": [[2024402748], [26, 31, 134, 131, 80, 96, 90], [56, 56, 76, 77, 66, 67, 4], [69, 31, 86, 45, 78, 38, 3], [31, 69, 43, 88, 37, 79, 3]],
    "ms-measuring-tape": [[1579830382], [45, 35, 129, 121, 85, 80, 96], [31, 93, 43, 121, 37, 107, 4], [69, 59, 105, 96, 87, 78, 22, 0, 511, 76, 3]],
    "ms-media-link": [[2566081608], [26, 26, 134, 134, 82, 77, 100], [57, 91, 79, 117, 65, 104, 5, 0, 511, 76, 6]],
    "ms-medical-information": [[1654538636], [31, 31, 129, 129, 79, 86, 100], [45, 79, 77, 110, 61, 95, 11, 0, 511, 76, 3], [83, 83, 115, 93, 99, 88, 5, 0, 511, 76, 3], [83, 98, 105, 108, 94, 103, 4, 0, 511, 76, 6]],
    "ms-medical-services": [[3710998310], [31, 31, 129, 129, 80, 83, 100], [59, 69, 101, 110, 80, 90, 17, 0, 511, 76, 8]],
    "ms-medication": [[1194040800], [45, 35, 115, 125, 80, 81, 100], [50, 35, 110, 48, 80, 42, 16, 0, 0, 0, 3]],
    "ms-medication-liquid": [[1113858082], [31, 35, 101, 126, 66, 82, 81], [102, 50, 134, 126, 118, 81, 19], [45, 67, 86, 108, 66, 88, 18, 0, 511, 76, 3], [35, 35, 96, 48, 66, 42, 12, 0, 0, 0, 3]],
    "ms-meeting-room": [[1634253280], [35, 35, 125, 125, 81, 82, 100], [69, 74, 81, 86, 75, 80, 2, 0, 511, 76, 3]],
    "ms-memory": [[3902204164], [35, 35, 125, 126, 80, 81, 79], [64, 64, 96, 98, 80, 81, 21]],
    "ms-memory-alt": [[288169282], [31, 35, 129, 125, 80, 80, 100], [50, 64, 62, 96, 56, 80, 7, 0, 511, 76, 7], [74, 64, 86, 96, 80, 80, 7, 0, 511, 76, 7], [98, 64, 110, 96, 104, 80, 7, 0, 511, 76, 7]],
    "ms-menu-book-2": [[4230662084], [35, 31, 120, 129, 78, 79, 100], [86, 55, 103, 105, 96, 78, 12, 0, 511, 76, 3]],
    "ms-mfg-nest-yale-lock": [[1670916606], [45, 26, 115, 134, 80, 81, 100], [71, 45, 89, 62, 80, 54, 5, 0, 511, 76, 4], [74, 83, 86, 96, 80, 90, 2, 0, 511, 76, 3], [74, 69, 86, 81, 80, 75, 2, 0, 511, 76, 3], [74, 98, 86, 110, 80, 104, 2, 0, 511, 76, 3]],
    "ms-mic-off": [[18011544], [28, 31, 126, 134, 76, 78, 94], [99, 74, 115, 97, 107, 84, 6]],
    "ms-microwave": [[2696770460], [31, 40, 129, 121, 88, 81, 86], [47, 59, 84, 78, 66, 69, 7], [47, 83, 84, 102, 66, 93, 7]],
    "ms-microwave-gen": [[1493786934], [31, 40, 129, 120, 79, 80, 100], [45, 55, 96, 105, 71, 80, 32, 0, 511, 76, 3], [102, 74, 115, 86, 109, 80, 2, 0, 511, 76, 3], [102, 55, 115, 67, 109, 61, 2, 0, 511, 76, 3], [102, 93, 115, 105, 109, 99, 2, 0, 511, 76, 3]],
    "ms-mindfulness": [[2395258402], [35, 31, 129, 129, 82, 77, 100], [74, 55, 86, 91, 80, 73, 9, 0, 511, 76, 3], [59, 59, 72, 81, 66, 70, 6, 0, 511, 76, 3]],
    "ms-minor-crash": [[3492524904], [35, 59, 125, 141, 80, 101, 87], [74, 21, 86, 50, 80, 36, 4], [45, 31, 69, 56, 57, 44, 4], [91, 31, 115, 56, 103, 44, 4], [93, 98, 110, 115, 102, 106, 4, 0, 511, 76, 3], [50, 98, 67, 115, 58, 106, 4, 0, 511, 76, 3]],
    "ms-mitre": [[4099677796], [40, 26, 77, 136, 59, 81, 60], [83, 26, 120, 98, 102, 62, 40]],
    "ms-mixture-med": [[1103425856], [31, 31, 81, 133, 56, 75, 50], [83, 50, 125, 131, 104, 90, 50]],
    "ms-mms": [[1592471834], [31, 31, 129, 129, 78, 75, 100], [50, 64, 110, 91, 81, 82, 19, 0, 511, 76, 8]],
    "ms-mobile": [[460593532], [45, 26, 120, 134, 81, 79, 100], [74, 40, 86, 53, 80, 46, 3, 0, 511, 76, 3]],
    "ms-mobile-2": [[4070431256], [45, 26, 120, 134, 81, 80, 100], [74, 107, 86, 120, 80, 114, 3, 0, 511, 76, 3]],
    "ms-mobile-3": [[1949041344], [45, 26, 120, 134, 81, 82, 100], [64, 107, 96, 120, 80, 114, 8, 0, 511, 76, 3]],
    "ms-mobile-alert": [[1694887736], [45, 26, 120, 134, 81, 79, 100], [74, 55, 86, 86, 80, 71, 8, 0, 511, 76, 8], [74, 93, 86, 105, 80, 99, 2, 0, 511, 76, 8]],
    "ms-mobile-arrow-up-right": [[3111690288], [45, 26, 120, 134, 81, 79, 100], [62, 64, 96, 98, 81, 79, 19, 0, 511, 76, 5]],
    "ms-mobile-camera": [[2815336244], [45, 26, 129, 134, 85, 80, 100], [74, 40, 86, 53, 80, 46, 2, 0, 511, 76, 3]],
    "ms-mobile-camera-front": [[4105168552], [45, 31, 120, 132, 80, 76, 100], [64, 45, 96, 77, 80, 61, 15, 0, 0, 0, 3]],
    "ms-mobile-camera-rear": [[4095028980], [45, 31, 120, 132, 80, 77, 100], [74, 45, 86, 57, 80, 51, 3, 0, 511, 76, 3]],
    "ms-mobile-cancel": [[3657155170], [45, 26, 120, 134, 81, 80, 100], [61, 61, 99, 99, 80, 80, 20, 0, 511, 76, 4]],
    "ms-mobile-cast": [[3589763020], [45, 26, 120, 136, 82, 74, 98], [45, 122, 58, 136, 51, 130, 2], [74, 40, 86, 53, 80, 46, 3, 0, 511, 76, 3]],
    "ms-mobile-charge": [[823968256], [45, 26, 120, 134, 81, 80, 100], [67, 55, 93, 105, 80, 80, 11, 0, 511, 76, 9]],
    "ms-mobile-chat": [[537899456], [45, 26, 129, 134, 84, 81, 100], [74, 40, 86, 53, 80, 46, 2, 0, 511, 76, 3]],
    "ms-mobile-code": [[2405632700], [45, 26, 120, 136, 76, 68, 84], [107, 95, 134, 134, 119, 114, 8], [74, 95, 101, 134, 89, 114, 8], [74, 40, 86, 53, 80, 46, 3, 0, 511, 76, 3]],
    "ms-mobile-dock": [[3305597146], [50, 26, 115, 117, 81, 71, 92], [59, 122, 101, 136, 80, 129, 8], [74, 40, 86, 53, 80, 46, 3, 0, 511, 76, 3]],
    "ms-mobile-dots": [[3548133638], [26, 40, 134, 115, 80, 79, 100], [64, 74, 77, 86, 70, 80, 3, 0, 511, 76, 7], [83, 74, 96, 86, 90, 80, 3, 0, 511, 76, 7], [45, 74, 58, 86, 51, 80, 2, 0, 511, 76, 7], [102, 74, 115, 86, 109, 80, 2, 0, 511, 76, 7]],
    "ms-mobile-gear": [[1908170348], [45, 26, 120, 134, 81, 80, 100], [60, 59, 100, 101, 80, 80, 22, 0, 511, 76, 3]],
    "ms-mobile-hand": [[2279437070], [40, 31, 125, 134, 82, 85, 100], [67, 45, 79, 58, 73, 51, 2, 0, 511, 76, 3]],
    "ms-mobile-hand-left": [[2104548076], [35, 31, 120, 134, 78, 85, 100], [81, 45, 93, 58, 87, 51, 2, 0, 511, 76, 3]],
    "ms-mobile-hand-left-off": [[3664041414], [24, 31, 129, 136, 77, 85, 100], [81, 45, 93, 58, 87, 51, 2, 0, 511, 76, 3]],
    "ms-mobile-info": [[3747940928], [45, 26, 120, 134, 81, 80, 100], [74, 74, 86, 103, 80, 89, 7, 0, 511, 76, 8], [74, 55, 86, 67, 80, 61, 2, 0, 511, 76, 8]],
    "ms-mobile-landscape": [[4108743924], [26, 40, 134, 115, 79, 79, 100], [40, 74, 53, 86, 46, 80, 3, 0, 511, 76, 3]],
    "ms-mobile-layout": [[4272319204], [83, 35, 134, 126, 109, 81, 53], [26, 35, 77, 88, 51, 62, 30], [26, 93, 77, 126, 51, 110, 18], [102, 98, 115, 110, 109, 104, 2, 0, 511, 76, 3]],
    "ms-mobile-lock-portrait": [[195211788], [45, 26, 120, 134, 81, 80, 100], [64, 59, 96, 101, 80, 83, 22, 0, 511, 76, 7]],
    "ms-mobile-loupe": [[150241318], [45, 26, 134, 134, 87, 85, 100], [74, 40, 86, 53, 80, 46, 2, 0, 511, 76, 3]],
    "ms-mobile-menu": [[3657368218], [50, 26, 115, 117, 81, 71, 94], [74, 122, 86, 136, 80, 129, 2], [55, 122, 67, 136, 61, 129, 2], [93, 122, 105, 136, 99, 129, 2], [74, 40, 86, 53, 80, 46, 3, 0, 511, 76, 3]],
    "ms-mobile-off": [[4240196530], [24, 26, 129, 136, 80, 80, 100], [74, 40, 86, 53, 80, 46, 2, 0, 511, 76, 3]],
    "ms-mobile-question": [[2261592800], [45, 26, 120, 134, 81, 79, 100], [65, 55, 95, 90, 82, 69, 11, 0, 511, 76, 3], [74, 92, 86, 105, 80, 99, 2, 0, 511, 76, 3]],
    "ms-mobile-sensor-hi": [[4216140546], [50, 35, 110, 126, 80, 81, 76], [35, 55, 48, 93, 42, 74, 6], [126, 55, 139, 93, 133, 74, 6], [21, 69, 34, 107, 28, 88, 6], [112, 69, 125, 107, 119, 88, 6], [74, 50, 86, 62, 80, 56, 2, 0, 511, 76, 3]],
    "ms-mobile-sensor-lo": [[1103335124], [50, 35, 110, 126, 80, 81, 87], [35, 55, 48, 93, 42, 74, 7], [112, 69, 125, 107, 119, 88, 7], [74, 50, 86, 62, 80, 56, 3, 0, 511, 76, 3]],
    "ms-mobile-share-stack": [[2805576416], [40, 26, 125, 134, 80, 80, 100], [74, 55, 105, 81, 89, 69, 9, 0, 511, 76, 3]],
    "ms-mobile-sound": [[1063381140], [45, 26, 125, 134, 81, 79, 100], [74, 40, 86, 53, 80, 46, 3, 0, 511, 76, 3]],
    "ms-mobile-sound-2": [[2117231032], [55, 40, 105, 121, 80, 81, 70], [21, 55, 39, 107, 29, 81, 10], [121, 55, 139, 107, 131, 81, 10], [38, 65, 52, 97, 45, 81, 5], [108, 65, 122, 97, 115, 81, 5], [75, 55, 85, 65, 80, 60, 1, 0, 511, 76, 3]],
    "ms-mobile-sound-off": [[1556256436], [24, 26, 129, 136, 80, 81, 100], [74, 40, 86, 53, 80, 46, 2, 0, 511, 76, 3]],
    "ms-mobile-speaker": [[1322041730], [35, 31, 134, 135, 74, 81, 96], [102, 84, 115, 116, 108, 100, 4], [62, 45, 74, 57, 68, 51, 2, 0, 511, 76, 3]],
    "ms-mobile-tap": [[269058616], [31, 31, 129, 131, 80, 81, 97], [50, 50, 62, 64, 57, 58, 1], [98, 98, 110, 112, 104, 104, 1], [55, 83, 67, 96, 61, 90, 2, 0, 511, 76, 3]],
    "ms-mobile-text-2": [[2185986148], [45, 26, 120, 134, 81, 80, 100], [64, 86, 96, 98, 80, 92, 8, 0, 511, 76, 6]],
    "ms-mobile-theft": [[1635878532], [26, 26, 134, 136, 76, 77, 93], [100, 105, 129, 136, 116, 118, 7]],
    "ms-mobile-vibrate": [[3075853158], [50, 35, 110, 126, 80, 81, 74], [35, 55, 48, 107, 42, 81, 8], [112, 55, 125, 107, 119, 81, 8], [21, 64, 34, 98, 27, 81, 5], [126, 64, 139, 98, 133, 81, 5], [74, 50, 86, 62, 80, 56, 2, 0, 511, 76, 3]],
    "ms-mobile-wrench": [[3542905310], [45, 26, 129, 134, 83, 80, 100], [74, 40, 86, 53, 80, 46, 3, 0, 511, 76, 3]],
    "ms-money": [[3422239332], [31, 40, 129, 120, 80, 80, 100], [88, 59, 115, 101, 102, 80, 17, 0, 511, 76, 3]],
    "ms-money-bag": [[3788454794], [35, 35, 125, 125, 80, 80, 100], [69, 79, 91, 101, 80, 90, 9, 0, 511, 76, 6]],
    "ms-money-range": [[296373212], [35, 31, 125, 93, 80, 62, 76], [31, 95, 129, 133, 80, 114, 24], [64, 45, 96, 77, 80, 61, 14, 0, 511, 76, 3]],
    "ms-monitor-weight": [[959210324], [35, 35, 125, 125, 80, 78, 100], [64, 50, 96, 81, 80, 66, 17, 0, 511, 76, 3]],
    "ms-monitor-weight-gain": [[3538302502], [35, 35, 134, 134, 81, 78, 100], [64, 50, 96, 81, 80, 66, 17, 0, 511, 76, 3]],
    "ms-monitor-weight-loss": [[1340733888], [35, 35, 125, 126, 75, 75, 93], [93, 107, 134, 121, 114, 114, 7], [64, 50, 96, 81, 80, 66, 18, 0, 511, 76, 3]],
    "ms-mood": [[933695234], [31, 31, 129, 129, 80, 82, 100], [88, 59, 105, 77, 97, 68, 5, 0, 511, 76, 4], [55, 59, 72, 77, 63, 68, 5, 0, 511, 76, 4]],
    "ms-mood-bad": [[1457920280], [31, 31, 129, 129, 80, 82, 100], [88, 59, 105, 77, 97, 68, 5, 0, 511, 76, 4], [55, 59, 72, 77, 63, 68, 5, 0, 511, 76, 4]],
    "ms-mood-heart": [[1560054682], [31, 26, 134, 129, 84, 77, 100], [55, 59, 72, 77, 63, 68, 4, 0, 511, 76, 4]],
    "ms-moon-stars": [[2204702700], [30, 31, 129, 131, 72, 89, 87], [79, 31, 110, 64, 94, 47, 8], [107, 55, 129, 78, 118, 67, 4]],
    "ms-moped": [[2901382388], [31, 45, 129, 115, 79, 84, 100], [45, 50, 72, 62, 59, 56, 8, 0, 0, 0, 3]],
    "ms-moped-package": [[3652898694], [31, 35, 129, 115, 74, 78, 100], [35, 35, 72, 62, 54, 48, 22, 0, 0, 0, 3]],
    "ms-more": [[2648566868], [31, 40, 129, 120, 86, 80, 100], [64, 74, 77, 86, 70, 80, 3, 0, 511, 76, 5], [81, 74, 93, 86, 87, 80, 3, 0, 511, 76, 5], [98, 74, 110, 86, 104, 80, 3, 0, 511, 76, 6]],
    "ms-motion-photos-auto": [[325311920], [31, 31, 129, 131, 82, 83, 96], [40, 40, 58, 59, 49, 50, 4]],
    "ms-motion-photos-on": [[4284944114], [31, 31, 129, 131, 82, 83, 96], [40, 40, 58, 59, 49, 50, 4]],
    "ms-motion-photos-paused": [[2981737328], [31, 31, 129, 131, 82, 83, 96], [40, 40, 58, 59, 49, 50, 4], [64, 64, 77, 96, 71, 80, 10, 0, 511, 76, 4], [83, 64, 96, 96, 90, 80, 10, 0, 511, 76, 4]],
    "ms-motion-play": [[486137490], [31, 31, 129, 131, 82, 83, 96], [40, 40, 58, 59, 49, 50, 4]],
    "ms-mountain-steam": [[3761869346], [31, 31, 129, 112, 77, 77, 79], [31, 112, 129, 131, 80, 122, 21]],
    "ms-mouse-lock": [[3911077164], [45, 31, 115, 131, 76, 76, 83], [93, 88, 125, 131, 109, 113, 17]],
    "ms-move": [[4131900906], [31, 35, 133, 126, 78, 80, 72], [57, 55, 93, 107, 75, 77, 28]],
    "ms-move-location": [[4276852114], [31, 31, 135, 129, 76, 79, 100], [59, 50, 81, 72, 70, 61, 9, 0, 511, 76, 3]],
    "ms-move-selection-left": [[4080702004], [31, 50, 91, 112, 61, 81, 85], [98, 50, 110, 64, 104, 57, 3], [117, 50, 129, 64, 123, 57, 3], [117, 74, 129, 88, 123, 81, 3], [98, 98, 110, 112, 104, 105, 3], [117, 98, 129, 112, 123, 105, 3]],
    "ms-move-selection-right": [[636892896], [69, 50, 129, 112, 99, 81, 85], [31, 50, 43, 64, 37, 57, 3], [50, 50, 62, 64, 56, 57, 3], [31, 74, 43, 88, 37, 81, 3], [31, 98, 43, 112, 37, 105, 3], [50, 98, 62, 112, 56, 105, 3]],
    "ms-move-selection-up": [[1819955858], [50, 31, 110, 93, 80, 62, 85], [50, 98, 62, 112, 56, 105, 3], [98, 98, 110, 112, 104, 105, 3], [50, 117, 62, 131, 56, 124, 3], [74, 117, 86, 131, 80, 124, 3], [98, 117, 110, 131, 104, 124, 3]],
    "ms-movie-filter": [[2510270484], [31, 40, 129, 120, 80, 80, 100], [52, 74, 84, 105, 68, 90, 7, 0, 511, 76, 3], [86, 74, 108, 96, 97, 85, 4, 0, 511, 76, 3]],
    "ms-movie-info": [[39844090], [31, 35, 129, 125, 80, 80, 100], [74, 74, 86, 105, 80, 90, 5, 0, 511, 76, 8], [74, 55, 86, 67, 80, 61, 2, 0, 511, 76, 8]],
    "ms-movie-speaker": [[549189340], [31, 40, 134, 135, 79, 83, 97], [107, 92, 117, 118, 112, 105, 3]],
    "ms-moving-beds": [[385494192], [31, 31, 96, 131, 64, 84, 89], [98, 62, 134, 100, 116, 81, 11], [52, 45, 74, 67, 63, 56, 7, 0, 0, 0, 3]],
    "ms-moving-ministry": [[1731552712], [26, 35, 96, 126, 61, 79, 90], [98, 62, 134, 100, 116, 81, 10], [45, 55, 58, 67, 52, 61, 3, 0, 511, 76, 7], [64, 55, 77, 67, 71, 61, 3, 0, 511, 76, 7], [45, 74, 58, 86, 52, 80, 3, 0, 511, 76, 7], [64, 74, 77, 86, 71, 80, 3, 0, 511, 76, 7]],
    "ms-mp": [[898508884], [35, 35, 125, 125, 80, 80, 100], [50, 64, 84, 96, 67, 78, 16, 0, 511, 76, 3], [86, 64, 110, 96, 97, 78, 11, 0, 511, 76, 3]],
    "ms-multicooker": [[2795189188], [35, 31, 125, 125, 80, 79, 100], [55, 98, 67, 110, 61, 104, 2, 0, 511, 76, 3], [74, 98, 86, 110, 80, 104, 2, 0, 511, 76, 3], [93, 98, 105, 110, 99, 104, 2, 0, 511, 76, 3]],
    "ms-museum": [[1298762980], [31, 31, 129, 129, 80, 88, 100], [59, 74, 101, 110, 80, 91, 24, 0, 511, 76, 7]],
    "ms-music-video": [[1782977950], [31, 40, 129, 120, 80, 80, 100], [59, 55, 101, 105, 78, 82, 20, 0, 511, 76, 3]],
    "ms-my-location": [[1208124590], [26, 26, 134, 136, 80, 81, 72], [59, 59, 101, 102, 80, 81, 28]],
    "ms-nature-people": [[2437112872], [31, 35, 129, 131, 84, 87, 96], [35, 59, 53, 78, 44, 69, 4]],
    "ms-nephrology": [[3426451644], [31, 35, 77, 126, 56, 75, 50], [83, 35, 129, 126, 104, 75, 50]],
    "ms-nest-audio": [[2020556992], [45, 35, 115, 125, 80, 81, 100], [74, 74, 86, 86, 80, 80, 3, 0, 511, 76, 3]],
    "ms-nest-cam-floodlight": [[1995296696], [21, 21, 120, 131, 63, 71, 97], [93, 103, 113, 124, 103, 113, 3]],
    "ms-nest-cam-magnet-mount": [[1672888268], [26, 51, 86, 113, 58, 80, 70], [122, 61, 139, 104, 131, 82, 17], [88, 66, 120, 99, 104, 83, 13]],
    "ms-nest-clock-farsight-analog": [[1421972640], [31, 31, 129, 129, 80, 80, 100], [74, 59, 100, 103, 84, 81, 13, 0, 511, 76, 5, 26, 80, 80]],
    "ms-nest-detect": [[2248110378], [50, 31, 86, 131, 68, 79, 68], [93, 50, 120, 112, 106, 81, 32]],
    "ms-nest-doorbell-visitor": [[2657162740], [55, 31, 129, 129, 85, 84, 100], [88, 112, 129, 129, 109, 121, 16, 0, 0, 0, 3], [98, 88, 120, 110, 109, 99, 10, 0, 0, 0, 3]],
    "ms-nest-farsight-seasonal": [[3037207228], [31, 31, 129, 131, 80, 81, 98], [73, 73, 87, 89, 80, 81, 2]],
    "ms-nest-mini": [[552352716], [35, 21, 125, 129, 80, 81, 100], [95, 79, 108, 91, 102, 85, 3, 0, 511, 76, 3], [52, 79, 65, 91, 58, 85, 3, 0, 511, 76, 3], [67, 79, 79, 91, 73, 85, 3, 0, 511, 76, 3], [81, 79, 93, 91, 87, 85, 3, 0, 511, 76, 3]],
    "ms-nest-remote-comfort-sensor": [[1497344284], [29, 35, 131, 67, 80, 49, 38], [59, 83, 101, 126, 80, 105, 38], [46, 59, 114, 83, 80, 70, 24]],
    "ms-nest-secure-alarm": [[1241539536], [31, 31, 129, 129, 80, 80, 100], [59, 59, 72, 72, 66, 66, 3, 0, 511, 76, 3], [88, 59, 101, 72, 94, 66, 3, 0, 511, 76, 3], [59, 88, 72, 101, 66, 94, 3, 0, 511, 76, 3], [88, 88, 101, 101, 94, 94, 3, 0, 511, 76, 3], [59, 74, 72, 86, 66, 80, 2, 0, 511, 76, 3], [74, 59, 86, 72, 80, 66, 2, 0, 511, 76, 3], [74, 88, 86, 101, 80, 94, 2, 0, 511, 76, 3], [88, 74, 101, 86, 94, 80, 2, 0, 511, 76, 3], [74, 74, 86, 86, 80, 80, 2, 0, 511, 76, 3]],
    "ms-nest-wake-on-approach": [[259494472], [31, 40, 110, 121, 70, 89, 85], [112, 35, 129, 83, 121, 59, 15], [50, 40, 91, 81, 70, 61, 29, 0, 0, 0, 3]],
    "ms-nest-wake-on-press": [[718777512], [26, 35, 105, 126, 69, 90, 86], [112, 40, 129, 88, 121, 64, 14]],
    "ms-nest-wifi-pro": [[2322692730], [35, 31, 125, 129, 80, 81, 100], [71, 88, 89, 105, 80, 97, 6, 0, 511, 76, 9]],
    "ms-news": [[2382941188], [35, 35, 125, 125, 79, 81, 100], [55, 74, 105, 86, 80, 80, 11, 0, 511, 76, 8], [55, 93, 105, 105, 80, 99, 11, 0, 511, 76, 8], [55, 55, 81, 67, 68, 61, 5, 0, 511, 76, 8]],
    "ms-newsmode": [[2260323362], [31, 35, 129, 125, 79, 80, 100], [50, 55, 72, 86, 61, 71, 11, 0, 511, 76, 8], [50, 93, 110, 105, 80, 99, 11, 0, 511, 76, 8], [79, 55, 110, 67, 95, 61, 6, 0, 511, 76, 8], [79, 74, 110, 86, 95, 80, 6, 0, 511, 76, 8]],
    "ms-next-week": [[17615982], [31, 31, 129, 125, 80, 81, 100], [67, 67, 96, 108, 80, 87, 12, 0, 511, 76, 5]],
    "ms-nfc": [[3716169022], [35, 35, 125, 125, 80, 80, 100], [55, 55, 105, 105, 80, 80, 36, 0, 511, 76, 8]],
    "ms-night-shelter": [[2601585792], [40, 35, 120, 125, 80, 89, 100], [55, 74, 105, 110, 81, 92, 27, 0, 511, 76, 3]],
    "ms-night-sight-auto": [[2204503266], [35, 45, 115, 126, 68, 92, 78], [87, 31, 130, 78, 109, 57, 22]],
    "ms-night-sight-auto-off": [[1672422968], [23, 40, 119, 138, 67, 92, 78], [87, 31, 130, 78, 109, 57, 22]],
    "ms-night-sight-max": [[15271256], [35, 45, 115, 126, 68, 92, 81], [88, 35, 129, 78, 109, 57, 19]],
    "ms-no-crash": [[844271178], [35, 59, 125, 141, 80, 101, 91], [65, 21, 105, 56, 85, 39, 9], [93, 98, 110, 115, 102, 106, 4, 0, 511, 76, 3], [50, 98, 67, 115, 58, 106, 4, 0, 511, 76, 3]],
    "ms-no-food": [[94893950], [24, 26, 134, 137, 83, 81, 88], [26, 122, 101, 136, 63, 129, 12]],
    "ms-no-sound": [[3085762938], [35, 40, 81, 121, 62, 81, 67], [88, 59, 129, 102, 109, 81, 33]],
    "ms-no-stroller": [[3984947896], [28, 35, 129, 132, 81, 79, 100], [40, 107, 62, 129, 51, 118, 9, 0, 0, 0, 3]],
    "ms-not-listed-location": [[4121374718], [40, 31, 120, 129, 80, 75, 100], [74, 88, 86, 101, 80, 94, 3, 0, 511, 76, 3]],
    "ms-not-started": [[3891217662], [31, 31, 129, 129, 80, 80, 100], [59, 59, 72, 101, 66, 80, 11, 0, 511, 76, 6]],
    "ms-note-add": [[3335724332], [40, 31, 120, 129, 79, 82, 100], [59, 69, 101, 110, 80, 90, 18, 0, 511, 76, 3]],
    "ms-note-alt": [[3042190486], [35, 26, 125, 125, 80, 78, 100], [55, 55, 105, 105, 79, 81, 20, 0, 511, 76, 8]],
    "ms-notification-add": [[4255525558], [40, 31, 134, 129, 85, 82, 100], [69, 117, 91, 129, 80, 122, 6, 0, 0, 0, 3]],
    "ms-notification-audio-off": [[1293063180], [28, 31, 126, 134, 73, 86, 88], [99, 55, 109, 88, 104, 72, 6], [86, 62, 96, 81, 91, 72, 3], [112, 62, 122, 81, 117, 72, 3], [69, 117, 91, 129, 80, 122, 5, 0, 0, 0, 3]],
    "ms-notification-important": [[2876398844], [40, 31, 120, 129, 80, 83, 100], [74, 59, 86, 86, 80, 73, 8, 0, 511, 76, 3], [69, 117, 91, 129, 80, 122, 6, 0, 0, 0, 3]],
    "ms-notification-settings": [[2357083964], [40, 31, 129, 129, 86, 79, 100], [69, 117, 91, 129, 80, 122, 5, 0, 0, 0, 3]],
    "ms-notification-sound": [[428628074], [40, 31, 125, 131, 81, 84, 94], [93, 59, 108, 90, 101, 75, 6], [69, 117, 91, 129, 80, 122, 6, 0, 0, 0, 3]],
    "ms-notifications": [[843389836], [40, 31, 120, 129, 80, 84, 100], [69, 117, 91, 129, 80, 122, 6, 0, 0, 0, 3]],
    "ms-notifications-active": [[1850103540], [31, 30, 129, 129, 80, 76, 100], [69, 117, 91, 129, 80, 122, 5, 0, 0, 0, 3]],
    "ms-notifications-off": [[2826634036], [28, 31, 125, 132, 77, 83, 100], [69, 117, 91, 129, 80, 122, 5, 0, 0, 0, 3]],
    "ms-notifications-paused": [[1573610476], [40, 31, 120, 129, 80, 83, 100], [69, 117, 91, 129, 80, 122, 5, 0, 0, 0, 3]],
    "ms-notifications-unread": [[3358324228], [40, 31, 120, 131, 78, 86, 84], [93, 35, 125, 69, 109, 52, 16], [69, 117, 91, 129, 80, 122, 6, 0, 0, 0, 3]],
    "ms-ods": [[2388299648], [31, 40, 129, 120, 80, 80, 100], [69, 64, 91, 96, 80, 80, 11, 0, 511, 76, 3], [45, 64, 67, 96, 56, 80, 11, 0, 511, 76, 3], [93, 64, 115, 96, 104, 80, 10, 0, 511, 76, 3]],
    "ms-odt": [[194849154], [31, 40, 129, 120, 79, 80, 100], [69, 64, 91, 96, 80, 80, 12, 0, 511, 76, 3], [45, 64, 67, 96, 56, 80, 12, 0, 511, 76, 3], [93, 64, 115, 96, 104, 77, 7, 0, 511, 76, 3]],
    "ms-offline-pin": [[1851927994], [31, 31, 129, 129, 80, 81, 100], [57, 55, 103, 91, 80, 73, 15, 0, 511, 76, 3], [59, 93, 101, 105, 80, 99, 10, 0, 511, 76, 3]],
    "ms-on-device-training": [[746900324], [40, 26, 120, 136, 79, 81, 96], [93, 69, 105, 102, 99, 86, 4]],
    "ms-on-hub-device": [[3111543710], [55, 35, 105, 125, 80, 80, 100], [59, 112, 101, 125, 80, 119, 18, 0, 0, 0, 3]],
    "ms-ophthalmology": [[1963301180], [87, 42, 125, 120, 105, 81, 50], [35, 83, 83, 130, 59, 105, 25], [35, 32, 83, 78, 60, 56, 25]],
    "ms-oral-disease": [[2367952206], [79, 31, 120, 131, 99, 83, 55], [38, 26, 77, 131, 59, 88, 45]],
    "ms-order-approve": [[2524530554], [35, 35, 134, 134, 83, 84, 100], [50, 55, 110, 67, 80, 61, 11, 0, 511, 76, 3]],
    "ms-order-play": [[2794330932], [35, 35, 134, 134, 83, 84, 100], [50, 55, 110, 67, 80, 61, 11, 0, 511, 76, 3]],
    "ms-orders": [[989030098], [31, 31, 129, 120, 80, 81, 100], [64, 74, 96, 86, 80, 80, 8, 0, 511, 76, 8]],
    "ms-other-admission": [[107553226], [35, 35, 134, 134, 84, 84, 100], [55, 55, 105, 67, 80, 61, 9, 0, 511, 76, 8]],
    "ms-outbound": [[3502185200], [31, 31, 129, 129, 81, 79, 100], [57, 59, 101, 103, 83, 77, 24, 0, 511, 76, 4]],
    "ms-outbox-alt": [[2743988900], [35, 35, 125, 125, 77, 80, 100], [45, 45, 115, 115, 70, 80, 30, 511, 511, 511, 5]],
    "ms-outlet": [[3200618508], [31, 31, 129, 129, 80, 80, 100], [69, 88, 91, 110, 80, 100, 10, 0, 511, 76, 5], [59, 55, 72, 81, 66, 68, 7, 0, 511, 76, 4], [88, 55, 101, 81, 94, 68, 7, 0, 511, 76, 4]],
    "ms-outpatient-med": [[222904972], [26, 35, 96, 126, 61, 82, 90], [98, 62, 134, 100, 116, 81, 10], [40, 67, 81, 108, 61, 87, 21, 0, 511, 76, 3], [31, 35, 91, 48, 61, 42, 14, 0, 0, 0, 3]],
    "ms-oven": [[817074802], [35, 35, 125, 125, 80, 74, 100], [69, 79, 91, 91, 80, 85, 4, 0, 511, 76, 8]],
    "ms-oven-gen": [[1509136192], [35, 35, 125, 125, 80, 80, 100], [55, 50, 67, 62, 61, 56, 2, 0, 511, 76, 3], [74, 50, 86, 62, 80, 56, 2, 0, 511, 76, 3], [93, 50, 105, 62, 99, 56, 2, 0, 511, 76, 3]],
    "ms-overview": [[2392245106], [35, 35, 134, 134, 84, 84, 100], [55, 55, 105, 67, 80, 61, 9, 0, 511, 76, 8]],
    "ms-overview-key": [[2459588318], [26, 45, 96, 117, 61, 81, 76], [102, 45, 115, 117, 109, 81, 13], [122, 45, 134, 117, 128, 81, 11]],
    "ms-p2p": [[2764924420], [26, 31, 134, 131, 80, 81, 96], [55, 74, 67, 88, 61, 81, 1], [74, 74, 86, 88, 80, 81, 1], [93, 74, 105, 88, 99, 81, 1], [46, 45, 56, 55, 51, 50, 1, 0, 511, 76, 3]],
    "ms-package": [[3526277478], [35, 35, 125, 125, 79, 78, 100], [55, 93, 81, 105, 68, 99, 5, 0, 511, 76, 8]],
    "ms-padding": [[2768284932], [35, 35, 125, 125, 80, 79, 100], [55, 55, 67, 67, 61, 61, 2, 0, 511, 76, 8], [74, 55, 86, 67, 80, 61, 2, 0, 511, 76, 8], [93, 55, 105, 67, 99, 61, 2, 0, 511, 76, 8]],
    "ms-padel": [[37492624], [26, 35, 120, 131, 68, 78, 81], [98, 31, 134, 69, 116, 50, 19]],
    "ms-page-footer": [[1356068256], [35, 35, 125, 107, 80, 71, 85], [35, 112, 125, 126, 80, 119, 15]],
    "ms-page-header": [[1069831028], [35, 55, 125, 126, 80, 90, 84], [35, 35, 125, 50, 80, 43, 16]],
    "ms-page-info": [[1693287462], [88, 82, 127, 123, 108, 102, 35], [33, 39, 72, 80, 52, 59, 35], [40, 95, 81, 110, 61, 103, 15], [79, 52, 120, 66, 100, 59, 14], [88, 82, 127, 121, 108, 102, 34, 0, 0, 0, 8]],
    "ms-page-menu-ios": [[1742130760], [35, 35, 125, 88, 80, 62, 71], [35, 93, 125, 107, 80, 100, 17], [35, 112, 96, 126, 66, 119, 12]],
    "ms-pages": [[139153404], [35, 35, 125, 125, 80, 80, 100], [56, 56, 104, 102, 80, 81, 21, 0, 511, 76, 9]],
    "ms-pallet": [[1350749666], [45, 31, 115, 102, 80, 67, 74], [31, 107, 129, 131, 80, 117, 26], [64, 50, 96, 62, 80, 56, 7, 0, 511, 76, 7]],
    "ms-panorama": [[2725101482], [31, 40, 129, 120, 80, 82, 100], [50, 74, 110, 101, 81, 92, 20, 0, 511, 76, 7]],
    "ms-paragliding": [[2562354764], [26, 21, 134, 141, 80, 66, 94], [69, 83, 91, 107, 80, 95, 6]],
    "ms-parent-child-dining": [[3075906702], [26, 31, 134, 129, 75, 95, 100], [52, 31, 84, 62, 68, 47, 15, 0, 0, 0, 3]],
    "ms-parking-meter": [[2724876668], [76, 31, 132, 126, 104, 68, 56], [31, 45, 72, 126, 52, 87, 44]],
    "ms-parking-sign": [[3191596782], [74, 31, 134, 126, 104, 66, 61], [31, 45, 72, 126, 52, 87, 39], [93, 45, 120, 77, 105, 58, 11, 0, 511, 76, 3]],
    "ms-parking-valet": [[4094961904], [31, 45, 72, 126, 52, 87, 54], [86, 31, 122, 126, 104, 79, 46]],
    "ms-partly-cloudy-day": [[3485187472], [26, 26, 122, 125, 73, 85, 96], [112, 74, 134, 88, 123, 81, 4], [74, 26, 86, 48, 80, 37, 5, 0, 0, 0, 3]],
    "ms-passport-spark": [[2871025618], [40, 26, 134, 129, 79, 81, 100], [62, 102, 98, 113, 80, 108, 6, 0, 511, 76, 5]],
    "ms-patient-list": [[3640114212], [69, 59, 129, 121, 99, 97, 55], [35, 40, 96, 54, 66, 47, 19], [35, 59, 81, 74, 57, 66, 14], [35, 79, 77, 93, 56, 86, 13], [83, 59, 115, 91, 99, 75, 19, 0, 0, 0, 3]],
    "ms-pause": [[3382013042], [45, 45, 77, 117, 61, 81, 50], [83, 45, 115, 117, 99, 81, 50]],
    "ms-pause-circle": [[1231257964], [31, 31, 129, 129, 80, 80, 100], [64, 59, 77, 101, 71, 80, 12, 0, 511, 76, 7], [83, 59, 96, 101, 90, 80, 12, 0, 511, 76, 7]],
    "ms-pause-presentation": [[3804636670], [31, 40, 129, 120, 80, 80, 100], [64, 59, 77, 101, 71, 80, 11, 0, 511, 76, 7], [83, 59, 96, 101, 90, 80, 11, 0, 511, 76, 7]],
    "ms-payment-arrow-down": [[417812922], [35, 31, 125, 129, 80, 69, 100], [64, 45, 96, 77, 80, 61, 17, 0, 511, 76, 3], [59, 93, 101, 129, 80, 111, 16, 0, 0, 0, 3]],
    "ms-payment-card": [[655153132], [31, 40, 129, 120, 76, 80, 100], [83, 55, 115, 67, 99, 61, 6, 0, 511, 76, 3]],
    "ms-payments": [[1954970904], [26, 40, 134, 120, 80, 80, 100], [74, 55, 105, 86, 90, 70, 14, 0, 511, 76, 3]],
    "ms-pending": [[1050977682], [31, 31, 129, 129, 80, 80, 100], [71, 71, 89, 89, 80, 80, 6, 0, 511, 76, 7], [47, 71, 65, 89, 56, 80, 6, 0, 511, 76, 3], [95, 71, 113, 89, 104, 80, 6, 0, 511, 76, 3]],
    "ms-percent-discount": [[953485248], [31, 31, 129, 129, 80, 80, 100], [59, 59, 101, 101, 80, 80, 23, 0, 511, 76, 6]],
    "ms-pergola": [[2315045596], [35, 31, 125, 126, 80, 68, 87], [59, 98, 101, 126, 80, 108, 13]],
    "ms-perm-contact-calendar": [[436815830], [35, 31, 125, 131, 80, 89, 82], [62, 55, 98, 93, 80, 74, 18]],
    "ms-perm-media": [[112577188], [26, 31, 134, 125, 78, 82, 100], [64, 62, 115, 86, 90, 78, 12, 0, 511, 76, 7]],
    "ms-perm-phone-msg": [[4176600792], [35, 35, 125, 126, 77, 84, 62], [79, 35, 125, 88, 101, 56, 38]],
    "ms-perm-scan-wifi": [[122528204], [21, 40, 139, 124, 80, 75, 100], [74, 69, 86, 96, 80, 83, 8, 0, 511, 76, 3], [74, 55, 86, 67, 80, 61, 3, 0, 511, 76, 3]],
    "ms-person": [[3878455680], [40, 40, 120, 120, 80, 89, 100], [59, 40, 101, 81, 80, 61, 35, 0, 0, 0, 3]],
    "ms-person-2": [[692676268], [40, 40, 120, 120, 80, 88, 100], [58, 40, 102, 81, 80, 62, 37, 0, 0, 0, 3]],
    "ms-person-add": [[401816008], [26, 40, 134, 120, 76, 85, 100], [45, 40, 86, 81, 66, 61, 28, 0, 0, 0, 3]],
    "ms-person-alert": [[3131717782], [26, 40, 105, 121, 66, 89, 90], [112, 35, 125, 78, 118, 55, 10], [45, 40, 86, 81, 66, 61, 31, 0, 0, 0, 3]],
    "ms-person-apron": [[3169069888], [40, 40, 120, 120, 80, 90, 100], [59, 40, 101, 81, 80, 61, 31, 0, 0, 0, 3]],
    "ms-person-cancel": [[3403006366], [26, 40, 105, 121, 66, 89, 82], [98, 50, 134, 88, 116, 69, 18], [45, 40, 86, 81, 66, 61, 28, 0, 0, 0, 3]],
    "ms-person-check": [[2506526242], [26, 40, 105, 121, 66, 89, 85], [88, 45, 135, 83, 112, 64, 15], [45, 40, 86, 81, 66, 61, 29, 0, 0, 0, 3]],
    "ms-person-edit": [[2754279428], [40, 40, 134, 125, 85, 89, 100], [59, 40, 101, 81, 80, 61, 32, 0, 0, 0, 3]],
    "ms-person-eye": [[2117326438], [31, 40, 134, 134, 80, 94, 100], [50, 40, 91, 81, 70, 61, 29, 0, 0, 0, 3]],
    "ms-person-heart": [[2699906362], [40, 40, 129, 120, 83, 88, 100], [59, 40, 101, 81, 80, 61, 33, 0, 0, 0, 3]],
    "ms-person-pin-circle": [[1818484186], [40, 31, 120, 129, 80, 76, 100], [69, 50, 91, 72, 80, 61, 10, 0, 511, 76, 3]],
    "ms-person-play": [[629770268], [29, 43, 125, 131, 71, 91, 66], [95, 50, 130, 83, 112, 67, 18], [64, 26, 96, 59, 80, 43, 17]],
    "ms-person-raised-hand": [[3193790140], [32, 26, 120, 121, 72, 80, 83], [31, 122, 129, 136, 80, 129, 17]],
    "ms-person-remove": [[2664870206], [26, 40, 105, 121, 66, 89, 91], [98, 64, 129, 78, 114, 71, 9], [45, 40, 86, 81, 66, 61, 32, 0, 0, 0, 3]],
    "ms-person-search": [[2026821920], [35, 40, 137, 137, 83, 91, 100], [35, 83, 77, 120, 55, 104, 27, 0, 0, 0, 3]],
    "ms-person-shield": [[3025472318], [40, 40, 129, 129, 85, 90, 100], [40, 83, 85, 120, 61, 104, 31, 0, 0, 0, 3]],
    "ms-person-text": [[2963027086], [31, 50, 91, 112, 61, 87, 63], [83, 50, 129, 64, 106, 57, 16], [93, 74, 129, 88, 111, 81, 12], [102, 98, 129, 112, 116, 105, 9], [45, 50, 77, 81, 61, 66, 23, 0, 0, 0, 3]],
    "ms-personal-injury": [[3463127210], [40, 31, 120, 129, 80, 90, 100], [59, 31, 101, 72, 80, 51, 26, 0, 0, 0, 3]],
    "ms-phone-bluetooth-speaker": [[3187778490], [35, 35, 125, 126, 77, 84, 77], [88, 31, 121, 83, 106, 57, 23]],
    "ms-phone-callback": [[34842590], [35, 35, 125, 126, 77, 84, 74], [83, 34, 126, 78, 102, 59, 26]],
    "ms-phone-cancel": [[3473016792], [35, 35, 125, 126, 77, 84, 78], [88, 35, 125, 74, 106, 55, 22]],
    "ms-phone-forwarded": [[93108092], [35, 35, 125, 126, 77, 84, 77], [83, 31, 129, 74, 107, 52, 23]],
    "ms-phone-locked": [[3966898664], [35, 35, 125, 126, 77, 84, 74], [93, 31, 125, 74, 109, 55, 26]],
    "ms-phone-paused": [[2232725696], [35, 35, 125, 126, 77, 84, 79], [112, 35, 125, 74, 119, 55, 11], [93, 35, 105, 74, 99, 55, 10]],
    "ms-photo-album": [[1096600532], [40, 31, 120, 129, 81, 79, 100], [55, 86, 105, 110, 81, 102, 13, 0, 511, 76, 3]],
    "ms-photo-camera": [[1835092426], [31, 35, 129, 125, 80, 83, 100], [57, 62, 103, 108, 80, 85, 26, 0, 511, 76, 5]],
    "ms-photo-camera-back": [[3527604496], [31, 35, 129, 125, 80, 85, 100], [50, 79, 110, 105, 81, 96, 19, 0, 511, 76, 8]],
    "ms-photo-camera-front": [[959255532], [31, 35, 129, 125, 80, 84, 100], [59, 88, 101, 105, 80, 97, 12, 0, 511, 76, 3], [69, 64, 91, 86, 80, 75, 8, 0, 511, 76, 3]],
    "ms-photo-frame": [[1206351274], [26, 40, 134, 125, 80, 85, 100], [45, 64, 115, 96, 81, 85, 21, 0, 511, 76, 7]],
    "ms-photo-prints": [[1246571906], [31, 31, 129, 129, 82, 78, 100], [71, 45, 114, 91, 92, 70, 21, 0, 511, 76, 3]],
    "ms-physical-therapy": [[2714236354], [35, 31, 125, 129, 76, 86, 100], [50, 31, 91, 72, 70, 51, 27, 0, 0, 0, 3]],
    "ms-pickleball": [[3211081324], [26, 35, 120, 131, 68, 78, 80], [98, 31, 134, 69, 116, 50, 20]],
    "ms-picture-as-pdf": [[1008901744], [31, 31, 129, 129, 79, 80, 100], [64, 57, 81, 84, 71, 68, 5, 0, 511, 76, 3]],
    "ms-picture-in-picture-center": [[3884264610], [31, 40, 129, 120, 80, 80, 100], [59, 64, 101, 96, 80, 80, 28, 0, 511, 76, 9]],
    "ms-pin": [[636889680], [31, 40, 129, 120, 81, 80, 100], [93, 64, 115, 96, 105, 80, 9, 0, 511, 76, 3], [67, 64, 89, 96, 78, 81, 9, 0, 511, 76, 5], [45, 64, 61, 96, 55, 79, 6, 0, 511, 76, 3]],
    "ms-pin-drop": [[1474647602], [45, 31, 115, 129, 80, 81, 100], [45, 117, 115, 129, 80, 123, 22, 0, 0, 0, 3], [69, 55, 91, 77, 80, 66, 10, 0, 511, 76, 6]],
    "ms-pinboard": [[743188962], [31, 40, 129, 121, 97, 72, 52], [31, 59, 77, 131, 54, 87, 48]],
    "ms-pinboard-unread": [[3588708914], [31, 31, 129, 131, 80, 83, 86], [31, 40, 87, 54, 60, 47, 14]],
    "ms-pinch": [[3737213548], [57, 55, 134, 136, 100, 105, 74], [26, 26, 77, 78, 52, 52, 26]],
    "ms-pinch-zoom-in": [[330444588], [57, 55, 134, 136, 100, 105, 74], [23, 55, 53, 85, 40, 68, 13], [55, 23, 84, 54, 68, 40, 13]],
    "ms-pinch-zoom-out": [[3866961148], [52, 26, 134, 136, 95, 96, 87], [26, 52, 55, 83, 39, 69, 13]],
    "ms-pip-exit": [[2145800076], [31, 40, 129, 121, 86, 86, 87], [31, 40, 67, 69, 49, 55, 13], [79, 69, 113, 103, 94, 84, 18, 0, 511, 76, 3]],
    "ms-plagiarism": [[3324153110], [40, 31, 120, 129, 80, 82, 100], [59, 69, 105, 115, 81, 90, 23, 0, 511, 76, 3]],
    "ms-planner-banner-ad-pt": [[4279364912], [40, 31, 120, 129, 80, 83, 100], [55, 86, 105, 110, 81, 102, 16, 0, 511, 76, 3]],
    "ms-play-circle": [[3907606766], [31, 31, 129, 129, 80, 80, 100], [67, 57, 103, 103, 80, 80, 21, 0, 511, 76, 4]],
    "ms-play-shapes": [[3484856380], [83, 83, 125, 126, 104, 105, 33], [35, 83, 77, 126, 56, 105, 26], [31, 31, 81, 78, 56, 62, 23], [83, 33, 125, 76, 104, 55, 18]],
    "ms-playing-cards": [[1709622974], [50, 31, 129, 126, 88, 80, 96], [31, 78, 43, 116, 38, 99, 4]],
    "ms-playlist-add-check-circle": [[2188370630], [31, 31, 129, 129, 80, 80, 100], [55, 69, 91, 81, 73, 75, 8, 0, 511, 76, 3], [55, 83, 72, 96, 64, 90, 4, 0, 511, 76, 3]],
    "ms-playlist-add-circle": [[456007490], [31, 31, 129, 129, 81, 80, 100], [55, 69, 91, 81, 73, 75, 8, 0, 511, 76, 3], [55, 83, 72, 96, 64, 90, 4, 0, 511, 76, 3]],
    "ms-plug-connect": [[3003334266], [74, 40, 134, 121, 105, 81, 55], [26, 40, 67, 121, 51, 81, 45]],
    "ms-policy-alert": [[1140865172], [40, 31, 120, 131, 78, 78, 93], [117, 79, 129, 112, 123, 96, 5], [117, 117, 129, 131, 123, 124, 2]],
    "ms-position-bottom-left": [[3322128364], [35, 35, 125, 125, 79, 83, 100], [50, 88, 96, 105, 73, 97, 17, 0, 511, 76, 3]],
    "ms-position-bottom-right": [[3868007878], [35, 35, 125, 125, 81, 83, 100], [64, 88, 110, 105, 87, 97, 17, 0, 511, 76, 3]],
    "ms-position-top-right": [[3948282948], [35, 35, 125, 125, 81, 77, 100], [64, 55, 110, 72, 87, 64, 17, 0, 511, 76, 3]],
    "ms-power-settings-circle": [[4202626784], [31, 31, 129, 129, 80, 81, 100], [74, 50, 86, 81, 80, 66, 7, 0, 511, 76, 6]],
    "ms-prayer-times": [[984359050], [24, 24, 136, 136, 79, 81, 100], [55, 55, 105, 105, 78, 83, 27, 0, 511, 76, 3]],
    "ms-preliminary": [[3186532330], [31, 31, 129, 129, 80, 80, 100], [59, 93, 72, 105, 66, 99, 2, 0, 511, 76, 3], [88, 93, 101, 105, 94, 99, 2, 0, 511, 76, 3], [74, 93, 86, 105, 80, 99, 2, 0, 511, 76, 3]],
    "ms-prescriptions": [[2338908714], [35, 26, 134, 134, 82, 80, 100], [55, 55, 105, 67, 80, 61, 9, 0, 511, 76, 8]],
    "ms-preview": [[217470544], [35, 35, 125, 126, 80, 76, 71], [50, 64, 110, 107, 80, 86, 29]],
    "ms-price-change": [[3399983104], [31, 40, 129, 120, 78, 80, 100], [50, 55, 81, 105, 66, 80, 24, 0, 511, 76, 3], [88, 89, 110, 102, 99, 94, 3, 0, 511, 76, 6], [88, 59, 110, 72, 99, 67, 3, 0, 511, 76, 7]],
    "ms-print-connect": [[1411992046], [31, 35, 129, 126, 73, 75, 90], [93, 87, 134, 122, 114, 105, 10]],
    "ms-print-error": [[2169168204], [31, 35, 128, 126, 73, 76, 93], [107, 79, 120, 107, 114, 93, 5], [107, 112, 120, 126, 114, 119, 2]],
    "ms-print-lock": [[2989225076], [31, 35, 129, 126, 73, 75, 84], [98, 83, 129, 126, 114, 108, 16]],
    "ms-priority": [[2707185168], [35, 35, 125, 125, 80, 80, 100], [57, 62, 105, 101, 81, 82, 17, 0, 511, 76, 4]],
    "ms-privacy-tip": [[1516347224], [40, 31, 120, 129, 80, 78, 100], [74, 74, 86, 105, 80, 90, 10, 0, 511, 76, 6], [74, 55, 86, 67, 80, 61, 3, 0, 511, 76, 7]],
    "ms-problem": [[1144426752], [31, 40, 129, 120, 80, 80, 100], [69, 64, 110, 77, 90, 71, 10, 0, 511, 76, 7], [69, 83, 110, 96, 90, 90, 10, 0, 511, 76, 7], [50, 59, 62, 86, 56, 73, 6, 0, 511, 76, 3], [50, 88, 62, 101, 56, 94, 2, 0, 511, 76, 3]],
    "ms-productivity": [[325024326], [31, 21, 139, 121, 83, 77, 86], [91, 21, 120, 64, 106, 42, 14]],
    "ms-psychology": [[4209720372], [35, 31, 129, 129, 82, 77, 100], [60, 55, 100, 96, 80, 75, 24, 0, 511, 76, 3]],
    "ms-psychology-alt": [[2476533152], [35, 31, 129, 129, 82, 77, 100], [65, 50, 95, 85, 82, 64, 13, 0, 511, 76, 3], [74, 88, 86, 101, 80, 94, 3, 0, 511, 76, 4]],
    "ms-pulse-alert": [[2490470216], [26, 35, 129, 126, 70, 70, 92], [102, 64, 115, 107, 109, 84, 8]],
    "ms-queue-play-next": [[1260406272], [31, 35, 129, 126, 76, 75, 92], [107, 86, 139, 133, 121, 109, 8]],
    "ms-quick-reorder": [[3085418476], [26, 31, 129, 120, 81, 83, 100], [74, 74, 105, 86, 90, 80, 7, 0, 511, 76, 8]],
    "ms-quickreply": [[266486490], [31, 31, 129, 131, 73, 69, 88], [102, 79, 132, 136, 115, 100, 12]],
    "ms-quiz": [[2333577868], [31, 31, 129, 129, 79, 81, 100], [75, 45, 105, 81, 92, 60, 10, 0, 511, 76, 3], [83, 83, 96, 96, 90, 89, 2, 0, 511, 76, 3]],
    "ms-radio": [[3489680900], [31, 26, 129, 129, 78, 84, 100], [47, 88, 74, 115, 61, 102, 10, 0, 511, 76, 3]],
    "ms-railway-alert": [[3832634072], [31, 31, 129, 129, 77, 78, 100], [62, 88, 79, 105, 70, 97, 4, 0, 511, 76, 3]],
    "ms-railway-alert-2": [[1828370194], [31, 26, 129, 129, 77, 75, 100], [31, 117, 110, 129, 71, 123, 13, 0, 0, 0, 3]],
    "ms-range-hood": [[2271430468], [31, 35, 129, 120, 80, 84, 100], [69, 94, 91, 104, 80, 99, 4, 0, 511, 76, 4]],
    "ms-rear-camera": [[609079604], [31, 35, 129, 125, 79, 80, 100], [95, 50, 108, 62, 102, 56, 2, 0, 0, 0, 3]],
    "ms-rebase": [[3645549340], [31, 25, 96, 137, 60, 81, 65], [98, 31, 129, 131, 114, 81, 35]],
    "ms-rebase-edit": [[1541566298], [31, 25, 96, 131, 55, 71, 49], [69, 69, 129, 131, 98, 101, 37], [98, 31, 129, 64, 114, 47, 14]],
    "ms-receipt": [[814607070], [35, 31, 125, 129, 80, 80, 100], [50, 55, 110, 67, 80, 61, 11, 0, 511, 76, 3], [50, 74, 110, 86, 80, 80, 11, 0, 511, 76, 3], [50, 93, 110, 105, 80, 99, 11, 0, 511, 76, 3]],
    "ms-receipt-long": [[3016910006], [35, 31, 125, 131, 83, 89, 83], [64, 55, 96, 83, 80, 69, 13], [98, 55, 110, 83, 104, 69, 4]],
    "ms-receipt-long-off": [[2501341422], [24, 31, 129, 137, 80, 85, 96], [98, 55, 110, 83, 104, 69, 4]],
    "ms-recent-actors": [[3142716032], [26, 45, 96, 117, 61, 82, 72], [102, 45, 115, 117, 109, 81, 15], [122, 45, 134, 117, 128, 81, 13]],
    "ms-recent-patient": [[1893871550], [40, 40, 101, 121, 73, 85, 74], [98, 83, 129, 141, 112, 104, 26], [59, 40, 101, 81, 80, 61, 32, 0, 0, 0, 3]],
    "ms-record-voice-over": [[1841919682], [26, 31, 134, 126, 76, 89, 91], [94, 46, 112, 87, 103, 67, 9], [45, 45, 86, 86, 66, 66, 25, 0, 0, 0, 3]],
    "ms-rectangle-add": [[1195649120], [31, 40, 129, 120, 80, 80, 100], [59, 59, 101, 101, 80, 80, 18, 0, 511, 76, 7]],
    "ms-release-alert": [[272110772], [26, 28, 134, 132, 80, 80, 100], [74, 55, 86, 86, 80, 71, 8, 0, 511, 76, 7], [74, 93, 86, 105, 80, 99, 2, 0, 511, 76, 7]],
    "ms-remember-me": [[942241096], [45, 26, 115, 134, 80, 80, 100], [64, 55, 96, 86, 80, 70, 12, 0, 0, 0, 3]],
    "ms-remote-gen": [[2488193726], [50, 26, 110, 134, 80, 79, 100], [64, 40, 96, 72, 80, 56, 16, 0, 511, 76, 3], [83, 107, 96, 120, 90, 114, 2, 0, 511, 76, 3], [64, 107, 77, 120, 70, 114, 2, 0, 511, 76, 3], [64, 79, 77, 91, 70, 85, 2, 0, 511, 76, 3], [83, 79, 96, 91, 90, 85, 2, 0, 511, 76, 3], [64, 93, 77, 105, 70, 99, 2, 0, 511, 76, 3], [83, 93, 96, 105, 90, 99, 2, 0, 511, 76, 3]],
    "ms-remove-from-queue": [[4180178212], [31, 35, 129, 125, 80, 80, 100], [59, 69, 101, 81, 80, 75, 10, 0, 511, 76, 9]],
    "ms-replace-image": [[618664068], [50, 69, 110, 131, 80, 100, 69], [38, 31, 125, 64, 88, 47, 31], [64, 100, 96, 115, 80, 109, 7, 0, 511, 76, 3]],
    "ms-replace-video": [[958583672], [45, 69, 120, 131, 79, 100, 72], [38, 31, 125, 64, 88, 47, 28]],
    "ms-report": [[680863744], [35, 35, 125, 125, 80, 80, 100], [74, 55, 86, 86, 80, 71, 9, 0, 511, 76, 8], [74, 93, 86, 105, 80, 99, 3, 0, 511, 76, 8]],
    "ms-request-page": [[3405547054], [40, 31, 120, 129, 79, 83, 100], [64, 59, 96, 110, 80, 84, 27, 0, 511, 76, 3]],
    "ms-request-quote": [[3275650822], [40, 31, 120, 129, 79, 83, 100], [64, 64, 96, 115, 80, 90, 25, 0, 511, 76, 3]],
    "ms-rest-area": [[1808935444], [31, 31, 129, 131, 80, 65, 86], [35, 107, 67, 131, 51, 117, 7], [93, 107, 125, 131, 109, 117, 7]],
    "ms-resume": [[341978856], [69, 50, 120, 112, 87, 81, 72], [50, 50, 62, 112, 56, 81, 28]],
    "ms-reviews": [[1259156404], [31, 31, 129, 129, 78, 73, 100], [56, 46, 104, 92, 80, 71, 21, 0, 511, 76, 4]],
    "ms-right-panel-close": [[1303115676], [35, 35, 125, 126, 86, 80, 92], [57, 59, 79, 102, 65, 81, 8]],
    "ms-right-panel-open": [[1481334124], [35, 35, 125, 126, 86, 80, 92], [57, 59, 79, 102, 71, 81, 8]],
    "ms-ring-volume": [[862218190], [25, 79, 135, 125, 80, 101, 72], [35, 44, 61, 73, 48, 59, 10], [99, 44, 125, 73, 112, 59, 10], [74, 31, 86, 59, 80, 45, 8]],
    "ms-robot": [[2403532810], [35, 35, 125, 125, 80, 84, 100], [83, 59, 105, 81, 94, 70, 7, 0, 511, 76, 4], [55, 59, 77, 81, 66, 70, 7, 0, 511, 76, 4]],
    "ms-robot-2": [[1180034772], [40, 35, 120, 125, 80, 83, 100], [59, 55, 72, 67, 66, 61, 2, 0, 511, 76, 3], [88, 55, 101, 67, 94, 61, 2, 0, 511, 76, 3]],
    "ms-roofing": [[4062827064], [26, 35, 134, 88, 84, 61, 66], [64, 88, 96, 121, 80, 105, 34]],
    "ms-router": [[2955623654], [35, 31, 128, 125, 85, 88, 100], [83, 98, 96, 110, 90, 104, 3, 0, 511, 76, 3], [50, 98, 62, 110, 56, 104, 2, 0, 511, 76, 3], [67, 98, 79, 110, 73, 104, 2, 0, 511, 76, 3]],
    "ms-router-off": [[2779776318], [28, 31, 128, 132, 80, 85, 100], [50, 98, 62, 110, 56, 104, 2, 0, 511, 76, 3]],
    "ms-routine": [[2977961564], [45, 45, 115, 117, 78, 83, 64], [35, 34, 54, 56, 44, 45, 5], [106, 35, 126, 56, 116, 45, 5], [34, 106, 54, 127, 44, 117, 5], [106, 106, 125, 127, 116, 117, 5], [21, 74, 38, 88, 30, 81, 4], [122, 74, 139, 88, 131, 81, 4], [74, 21, 86, 40, 80, 31, 4], [74, 122, 86, 141, 80, 132, 4]],
    "ms-rule-folder": [[1020946676], [31, 40, 129, 120, 80, 83, 100], [45, 69, 115, 102, 84, 86, 25, 0, 511, 76, 3]],
    "ms-sad-tab": [[1026468404], [31, 40, 129, 120, 77, 81, 100], [57, 86, 103, 103, 80, 93, 9, 0, 511, 76, 5], [59, 67, 70, 81, 65, 74, 3, 0, 511, 76, 6], [90, 67, 101, 81, 96, 74, 3, 0, 511, 76, 6]],
    "ms-sailing": [[2315078898], [31, 93, 129, 117, 80, 103, 29], [81, 26, 125, 90, 101, 65, 29], [31, 117, 129, 136, 80, 127, 21], [35, 31, 77, 90, 62, 69, 21]],
    "ms-salinity": [[1838496376], [40, 87, 120, 131, 80, 106, 71], [40, 69, 53, 83, 46, 76, 3], [107, 69, 120, 83, 114, 76, 3], [51, 56, 64, 70, 57, 63, 3], [96, 56, 109, 70, 103, 63, 3], [62, 69, 74, 83, 68, 76, 3], [86, 69, 98, 83, 92, 76, 3], [74, 31, 86, 45, 80, 38, 3], [62, 43, 74, 57, 68, 50, 3], [86, 43, 98, 57, 92, 50, 3], [74, 55, 86, 69, 80, 62, 3]],
    "ms-sanitizer": [[2894880416], [40, 31, 129, 129, 80, 82, 100], [55, 79, 86, 110, 71, 95, 13, 0, 511, 76, 3]],
    "ms-sauna": [[3113359302], [31, 31, 129, 129, 78, 81, 100], [55, 45, 72, 62, 63, 54, 3, 0, 0, 0, 3]],
    "ms-save-as": [[1796795962], [35, 35, 129, 134, 78, 80, 100], [50, 50, 96, 72, 73, 61, 18, 0, 511, 76, 3]],
    "ms-savings": [[4289260540], [31, 31, 129, 125, 79, 80, 100], [59, 55, 86, 67, 73, 61, 7, 0, 511, 76, 3]],
    "ms-scan": [[798609006], [40, 31, 120, 78, 76, 56, 47], [40, 102, 120, 131, 80, 116, 32], [26, 83, 134, 98, 80, 91, 21]],
    "ms-scan-delete": [[4165094586], [40, 31, 120, 131, 72, 76, 87], [91, 91, 127, 129, 109, 110, 13]],
    "ms-scanner": [[3454073322], [35, 45, 125, 120, 80, 91, 100], [69, 93, 110, 105, 90, 99, 11, 0, 511, 76, 3], [50, 93, 62, 105, 56, 99, 2, 0, 511, 76, 3]],
    "ms-scatter-plot": [[1938315610], [35, 31, 96, 112, 66, 71, 67], [83, 83, 125, 126, 104, 105, 33]],
    "ms-scoreboard": [[3951557872], [31, 31, 129, 120, 80, 78, 100], [90, 64, 115, 96, 103, 80, 12, 0, 511, 76, 3], [45, 64, 70, 96, 57, 80, 12, 0, 511, 76, 3], [75, 67, 85, 77, 80, 72, 1, 0, 511, 76, 6], [75, 83, 85, 93, 80, 88, 1, 0, 511, 76, 6]],
    "ms-screen-search-desktop": [[2071554018], [26, 35, 134, 125, 80, 83, 100], [59, 52, 103, 96, 80, 73, 16, 0, 511, 76, 3]],
    "ms-screen-share": [[3852180462], [26, 35, 134, 125, 80, 84, 100], [59, 55, 101, 91, 78, 74, 13, 0, 511, 76, 8]],
    "ms-screenshot-monitor": [[1791622610], [31, 35, 129, 125, 80, 79, 100], [45, 50, 67, 72, 54, 59, 6, 0, 511, 76, 3]],
    "ms-screenshot-tablet": [[1607851800], [26, 40, 134, 121, 81, 81, 95], [55, 55, 77, 78, 64, 64, 5], [83, 83, 105, 105, 96, 96, 5, 0, 0, 0, 3]],
    "ms-script": [[3545152754], [31, 31, 129, 129, 80, 80, 100], [51, 50, 109, 110, 80, 81, 34, 0, 511, 76, 8]],
    "ms-sd": [[498731500], [31, 40, 129, 120, 80, 80, 100], [50, 64, 77, 96, 63, 80, 14, 0, 511, 76, 7], [83, 64, 110, 96, 96, 80, 14, 0, 511, 76, 7]],
    "ms-sd-card": [[1616483628], [40, 31, 120, 129, 82, 79, 100], [79, 55, 91, 77, 85, 66, 5, 0, 511, 76, 3], [93, 55, 105, 77, 99, 66, 5, 0, 511, 76, 3]],
    "ms-sd-card-alert": [[2267197734], [40, 31, 120, 129, 82, 82, 100], [74, 59, 86, 86, 80, 73, 7, 0, 511, 76, 8], [74, 93, 86, 105, 80, 99, 3, 0, 511, 76, 8]],
    "ms-sdk": [[1911052992], [35, 35, 125, 125, 80, 79, 100], [50, 69, 76, 106, 64, 88, 9, 0, 511, 76, 3]],
    "ms-seat-window": [[1121016486], [31, 35, 121, 136, 67, 92, 69], [79, 31, 129, 69, 104, 50, 31]],
    "ms-security-key": [[1201426968], [50, 26, 110, 134, 80, 78, 100], [64, 52, 96, 84, 80, 68, 18, 0, 511, 76, 3]],
    "ms-select-to-speak": [[1949471120], [35, 37, 134, 136, 86, 87, 80], [26, 26, 58, 59, 39, 38, 12], [88, 59, 103, 102, 94, 81, 9]],
    "ms-sell": [[2607636390], [31, 31, 129, 129, 75, 75, 100], [45, 45, 62, 62, 54, 54, 6, 0, 511, 76, 3]],
    "ms-sensor-door": [[719476444], [40, 31, 120, 129, 81, 81, 100], [88, 71, 105, 89, 97, 80, 6, 0, 511, 76, 3]],
    "ms-sensor-occupied": [[824176776], [25, 79, 135, 136, 80, 104, 57], [64, 45, 96, 78, 80, 62, 18], [97, 26, 135, 65, 116, 44, 12], [25, 26, 63, 65, 44, 44, 12]],
    "ms-sensors-krx": [[3129326136], [50, 50, 110, 112, 80, 81, 70], [31, 52, 50, 110, 40, 81, 15], [110, 52, 129, 110, 120, 81, 15]],
    "ms-sensors-krx-off": [[3770844710], [28, 34, 126, 134, 73, 82, 87], [110, 52, 129, 109, 121, 80, 13]],
    "ms-sentiment-calm": [[3147067378], [31, 31, 129, 129, 80, 81, 100], [62, 92, 98, 108, 80, 100, 8, 0, 511, 76, 3], [49, 65, 78, 81, 63, 73, 7, 0, 511, 76, 3], [82, 65, 111, 81, 97, 73, 7, 0, 511, 76, 3]],
    "ms-sentiment-content": [[1703216632], [31, 31, 129, 129, 80, 80, 100], [64, 88, 96, 98, 80, 93, 7, 0, 511, 76, 9]],
    "ms-sentiment-dissatisfied": [[23041052], [31, 31, 129, 129, 80, 81, 100], [88, 59, 105, 77, 97, 68, 5, 0, 511, 76, 4], [55, 59, 72, 77, 63, 68, 5, 0, 511, 76, 4]],
    "ms-sentiment-extremely-dissatisfied": [[3625003022], [31, 31, 129, 129, 80, 82, 100], [55, 59, 77, 81, 64, 71, 6, 0, 511, 76, 3], [83, 59, 105, 81, 96, 71, 6, 0, 511, 76, 3]],
    "ms-sentiment-neutral": [[3769680732], [31, 31, 129, 129, 80, 80, 100], [64, 88, 96, 98, 80, 93, 7, 0, 511, 76, 9], [88, 59, 105, 77, 97, 68, 6, 0, 511, 76, 4], [55, 59, 72, 77, 63, 68, 5, 0, 511, 76, 4]],
    "ms-sentiment-satisfied": [[2412689034], [31, 31, 129, 129, 80, 81, 100], [88, 59, 105, 77, 97, 68, 5, 0, 511, 76, 4], [55, 59, 72, 77, 63, 68, 5, 0, 511, 76, 4]],
    "ms-serif": [[3408141604], [31, 31, 129, 129, 81, 81, 100], [51, 50, 109, 110, 83, 84, 26, 0, 511, 76, 8]],
    "ms-server-person": [[4186497388], [40, 31, 120, 129, 80, 81, 100], [59, 79, 101, 96, 80, 88, 13, 0, 511, 76, 3], [69, 55, 91, 77, 80, 66, 8, 0, 511, 76, 3]],
    "ms-settings-account-box": [[1791204838], [30, 31, 130, 131, 72, 73, 68], [83, 83, 134, 136, 109, 109, 32]],
    "ms-settings-alert": [[3083523716], [30, 31, 130, 129, 80, 80, 100], [74, 59, 86, 86, 80, 73, 6, 0, 511, 76, 3], [74, 88, 86, 101, 80, 94, 2, 0, 511, 76, 3]],
    "ms-settings-applications": [[2114075228], [35, 35, 125, 125, 80, 80, 100], [55, 55, 105, 105, 80, 80, 28, 0, 511, 76, 8]],
    "ms-settings-cinematic-blur": [[3870610884], [30, 31, 130, 131, 73, 73, 72], [83, 88, 134, 131, 109, 111, 28]],
    "ms-settings-input-component": [[2595732280], [26, 26, 58, 136, 42, 81, 34], [102, 26, 134, 136, 118, 81, 34], [64, 26, 96, 136, 80, 81, 33]],
    "ms-settings-input-svideo": [[80058520], [31, 31, 129, 129, 80, 79, 100], [64, 50, 96, 67, 80, 59, 10, 0, 511, 76, 3], [50, 69, 67, 86, 58, 78, 5, 0, 511, 76, 3], [93, 69, 110, 86, 102, 78, 5, 0, 511, 76, 3]],
    "ms-settings-motion-mode": [[3908554764], [30, 31, 130, 131, 72, 72, 74], [102, 79, 113, 131, 107, 105, 8], [114, 82, 129, 128, 121, 105, 7], [90, 79, 101, 131, 96, 105, 7], [79, 85, 89, 124, 85, 105, 4]],
    "ms-settings-overscan": [[2895501552], [31, 40, 129, 120, 80, 80, 100], [45, 69, 58, 91, 53, 80, 4, 0, 511, 76, 3], [102, 69, 115, 91, 107, 80, 4, 0, 511, 76, 3], [69, 55, 91, 67, 80, 63, 3, 0, 511, 76, 3], [69, 93, 91, 105, 80, 98, 3, 0, 511, 76, 3]],
    "ms-settings-panorama": [[36938880], [30, 31, 130, 131, 74, 73, 75], [83, 93, 134, 131, 109, 112, 25]],
    "ms-settings-phone": [[2053806596], [35, 35, 125, 126, 77, 84, 90], [112, 64, 125, 78, 118, 71, 3], [74, 64, 86, 78, 80, 71, 3], [93, 64, 105, 78, 99, 71, 3]],
    "ms-settings-photo-camera": [[2753991866], [30, 31, 130, 131, 72, 73, 72], [83, 83, 134, 131, 109, 109, 28]],
    "ms-settings-screen": [[3745636060], [30, 31, 130, 131, 73, 73, 71], [83, 88, 134, 131, 109, 110, 29]],
    "ms-settings-seating": [[1803660592], [45, 35, 115, 112, 76, 76, 90], [55, 117, 67, 131, 61, 124, 3], [74, 117, 86, 131, 80, 124, 3], [93, 117, 105, 131, 99, 124, 3]],
    "ms-settings-timelapse": [[3301989668], [30, 31, 130, 131, 74, 73, 85], [83, 93, 134, 126, 105, 110, 15]],
    "ms-settings-video-camera": [[985873876], [30, 31, 130, 131, 73, 73, 72], [83, 88, 134, 131, 107, 110, 28]],
    "ms-settings-voice": [[3634410132], [45, 31, 115, 141, 80, 79, 93], [55, 126, 67, 141, 61, 134, 3], [93, 126, 105, 141, 99, 134, 3]],
    "ms-settop-component": [[1073595118], [31, 55, 129, 105, 79, 80, 100], [45, 74, 77, 86, 61, 80, 10, 0, 511, 76, 3], [83, 74, 96, 86, 90, 80, 3, 0, 511, 76, 3], [98, 74, 110, 86, 104, 80, 3, 0, 511, 76, 3]],
    "ms-shape-line": [[3549486806], [26, 26, 129, 131, 67, 67, 69], [88, 88, 134, 136, 111, 112, 31]],
    "ms-share-location": [[1979952160], [31, 31, 112, 131, 70, 76, 80], [83, 109, 112, 131, 97, 120, 7], [109, 83, 129, 113, 119, 97, 7], [109, 48, 129, 78, 119, 64, 7]],
    "ms-share-off": [[256823086], [26, 83, 77, 136, 51, 110, 44], [31, 31, 120, 84, 83, 57, 35], [81, 95, 120, 131, 102, 113, 20]],
    "ms-share-reviews": [[3479383538], [31, 31, 129, 129, 79, 72, 100], [52, 45, 103, 96, 82, 70, 27, 0, 511, 76, 3]],
    "ms-sheets": [[434034478], [40, 31, 120, 129, 80, 85, 100], [55, 79, 105, 115, 80, 97, 29, 0, 511, 76, 3]],
    "ms-shelf-auto-hide": [[394177076], [35, 35, 125, 125, 80, 81, 100], [55, 93, 67, 105, 61, 99, 2, 0, 511, 76, 8], [74, 93, 86, 105, 80, 99, 2, 0, 511, 76, 8], [93, 93, 105, 105, 99, 99, 2, 0, 511, 76, 8]],
    "ms-shield-card": [[4214011084], [40, 31, 120, 125, 75, 66, 63], [74, 83, 134, 131, 104, 106, 37]],
    "ms-shield-lock": [[965775682], [40, 31, 120, 129, 80, 79, 100], [64, 59, 96, 101, 80, 83, 26, 0, 511, 76, 3]],
    "ms-shield-locked": [[1957567580], [40, 31, 120, 131, 77, 75, 85], [98, 88, 129, 131, 114, 112, 15]],
    "ms-shield-question": [[4288271158], [40, 31, 120, 129, 80, 77, 100], [65, 55, 95, 90, 82, 69, 14, 0, 511, 76, 3], [74, 92, 86, 105, 80, 99, 3, 0, 511, 76, 3]],
    "ms-shield-toggle": [[906782256], [40, 31, 120, 129, 80, 78, 100], [59, 55, 101, 77, 79, 66, 16, 0, 511, 76, 3]],
    "ms-shift-lock": [[1378584132], [35, 31, 125, 112, 80, 77, 79], [40, 117, 120, 131, 80, 124, 21]],
    "ms-shop": [[3240998290], [31, 31, 129, 125, 80, 82, 100], [67, 64, 103, 110, 80, 87, 18, 0, 511, 76, 3]],
    "ms-shopping-bag-speed": [[1382133042], [40, 31, 129, 131, 91, 85, 88], [35, 79, 72, 93, 54, 86, 6], [26, 98, 57, 112, 42, 105, 5]],
    "ms-shopping-basket": [[3728832028], [26, 31, 134, 125, 80, 85, 100], [69, 83, 91, 105, 80, 94, 8, 0, 511, 76, 7]],
    "ms-shopping-cart": [[3014009864], [26, 31, 124, 129, 77, 77, 100], [45, 107, 67, 129, 56, 118, 9, 0, 0, 0, 3], [93, 107, 115, 129, 104, 118, 9, 0, 0, 0, 3]],
    "ms-shopping-cart-off": [[535956498], [24, 31, 129, 136, 80, 81, 100], [45, 107, 67, 129, 56, 118, 9, 0, 0, 0, 3]],
    "ms-shoppingmode": [[3910463874], [31, 31, 129, 129, 85, 75, 100], [98, 45, 115, 62, 106, 54, 6, 0, 511, 76, 3]],
    "ms-short-stay": [[1575032394], [35, 31, 129, 129, 77, 85, 100], [57, 45, 79, 67, 68, 56, 6, 0, 0, 0, 3]],
    "ms-shower": [[3323346880], [45, 35, 115, 93, 80, 71, 81], [55, 98, 67, 126, 61, 112, 6], [74, 98, 86, 126, 80, 112, 6], [93, 98, 105, 126, 99, 112, 6]],
    "ms-shutter-speed": [[831347832], [35, 26, 125, 129, 81, 80, 100], [64, 26, 96, 38, 80, 32, 7, 0, 0, 0, 3]],
    "ms-shutter-speed-add": [[3202338194], [35, 26, 134, 134, 82, 82, 100], [64, 26, 96, 38, 80, 32, 7, 0, 0, 0, 3]],
    "ms-shutter-speed-minus": [[1651141020], [35, 26, 125, 131, 77, 77, 92], [93, 107, 134, 121, 114, 114, 8], [64, 26, 96, 38, 80, 32, 8, 0, 0, 0, 3]],
    "ms-signal-cellular-nodata": [[1775527544], [31, 31, 129, 131, 87, 91, 79], [95, 91, 132, 129, 114, 110, 21]],
    "ms-signal-cellular-pause": [[3212262418], [31, 31, 129, 131, 88, 90, 80], [112, 93, 125, 131, 119, 112, 11], [93, 93, 105, 131, 99, 112, 10]],
    "ms-signal-wifi-bad": [[1631227354], [21, 40, 139, 126, 77, 73, 86], [95, 86, 132, 124, 114, 105, 14]],
    "ms-sim-card": [[934902328], [40, 31, 120, 129, 81, 85, 100], [55, 74, 67, 96, 61, 85, 5, 0, 511, 76, 3], [93, 74, 105, 96, 99, 85, 5, 0, 511, 76, 3], [74, 93, 86, 115, 80, 104, 5, 0, 511, 76, 3], [55, 102, 67, 115, 61, 109, 3, 0, 511, 76, 3], [93, 102, 105, 115, 99, 109, 3, 0, 511, 76, 3], [74, 74, 86, 86, 80, 80, 3, 0, 511, 76, 8]],
    "ms-sim-card-download": [[2056413418], [40, 31, 120, 129, 82, 83, 100], [59, 64, 101, 105, 80, 85, 19, 0, 511, 76, 3]],
    "ms-sim-card-lock": [[2729130516], [40, 31, 120, 129, 81, 82, 100], [64, 59, 96, 101, 80, 83, 23, 0, 511, 76, 3]],
    "ms-simulation": [[1055871060], [26, 40, 134, 122, 80, 78, 84], [59, 64, 101, 107, 80, 90, 16]],
    "ms-sip": [[876638320], [31, 40, 129, 120, 79, 80, 100], [45, 64, 72, 96, 58, 80, 14, 0, 511, 76, 3], [88, 64, 115, 96, 100, 77, 12, 0, 511, 76, 3], [74, 64, 86, 96, 80, 80, 6, 0, 511, 76, 3]],
    "ms-skillet-cooktop": [[2865873210], [31, 40, 136, 125, 80, 85, 100], [31, 98, 77, 125, 58, 108, 18, 0, 0, 0, 3], [83, 98, 129, 125, 102, 108, 18, 0, 0, 0, 3]],
    "ms-skip-next": [[2742181308], [47, 50, 93, 112, 63, 81, 68], [100, 50, 113, 112, 107, 81, 32]],
    "ms-skip-previous": [[1659827368], [67, 50, 113, 112, 97, 81, 68], [47, 50, 60, 112, 54, 81, 32]],
    "ms-skull-list": [[3517728820], [26, 45, 91, 112, 58, 78, 73], [93, 55, 129, 69, 111, 62, 9], [93, 74, 129, 88, 111, 81, 9], [93, 93, 129, 107, 111, 100, 9]],
    "ms-slab-serif": [[2018555628], [31, 31, 129, 129, 80, 82, 100], [49, 50, 111, 110, 80, 86, 32, 0, 511, 76, 7]],
    "ms-sleep": [[3171597016], [30, 31, 129, 131, 72, 89, 90], [88, 31, 129, 73, 109, 52, 10]],
    "ms-sleep-score": [[3745675732], [30, 31, 129, 131, 72, 89, 86], [88, 31, 129, 74, 108, 53, 14]],
    "ms-slides": [[1812248512], [40, 31, 120, 129, 80, 84, 100], [55, 79, 105, 115, 80, 97, 24, 0, 511, 76, 3]],
    "ms-slideshow": [[3883816056], [35, 35, 125, 125, 80, 80, 100], [67, 57, 103, 103, 80, 80, 19, 0, 511, 76, 9]],
    "ms-smart-card-reader": [[4275195258], [45, 31, 115, 100, 80, 66, 64], [31, 102, 129, 131, 80, 117, 36]],
    "ms-smart-display": [[2365855760], [31, 40, 129, 120, 80, 80, 100], [67, 57, 103, 103, 80, 80, 20, 0, 511, 76, 5]],
    "ms-smart-outlet": [[1975216032], [31, 31, 129, 129, 80, 80, 100], [55, 64, 67, 86, 61, 75, 6, 0, 511, 76, 6], [93, 64, 105, 86, 99, 75, 6, 0, 511, 76, 6], [74, 93, 86, 105, 80, 99, 3, 0, 511, 76, 8]],
    "ms-smart-toy": [[3848920184], [26, 31, 134, 125, 80, 82, 100], [59, 93, 101, 105, 80, 99, 9, 0, 511, 76, 7], [57, 69, 74, 86, 66, 78, 4, 0, 511, 76, 5], [86, 69, 103, 86, 94, 78, 4, 0, 511, 76, 5]],
    "ms-smb-share": [[1947682024], [26, 31, 134, 125, 78, 81, 100], [70, 59, 109, 86, 89, 74, 14, 0, 511, 76, 7]],
    "ms-sms": [[1954425832], [31, 31, 129, 129, 78, 73, 100], [74, 64, 86, 77, 80, 70, 3, 0, 511, 76, 8], [55, 64, 67, 77, 61, 70, 3, 0, 511, 76, 8], [93, 64, 105, 77, 99, 70, 3, 0, 511, 76, 8]],
    "ms-snippet-folder": [[2750359434], [31, 40, 129, 120, 82, 83, 100], [83, 64, 115, 105, 98, 86, 21, 0, 511, 76, 3]],
    "ms-snooze": [[3839162054], [28, 32, 132, 129, 80, 78, 100], [67, 67, 93, 99, 80, 83, 15, 0, 511, 76, 8]],
    "ms-solar-power": [[224455482], [31, 31, 129, 131, 80, 91, 94], [35, 31, 53, 45, 44, 38, 3], [107, 31, 125, 45, 116, 38, 3]],
    "ms-solo-dining": [[2441097422], [26, 31, 134, 129, 77, 93, 100], [52, 31, 84, 62, 68, 47, 18, 0, 0, 0, 3]],
    "ms-soundbar": [[137759532], [31, 50, 129, 115, 80, 79, 100], [45, 64, 67, 86, 56, 75, 9, 0, 511, 76, 3], [93, 64, 115, 86, 104, 75, 9, 0, 511, 76, 3], [74, 64, 86, 86, 80, 75, 5, 0, 511, 76, 3]],
    "ms-soup-kitchen": [[149403696], [35, 31, 127, 131, 81, 92, 77], [74, 55, 89, 90, 81, 72, 8], [58, 55, 73, 90, 66, 72, 8], [43, 55, 58, 90, 50, 72, 8]],
    "ms-source-notes": [[93689566], [35, 35, 134, 134, 80, 80, 100], [55, 55, 105, 67, 80, 61, 11, 0, 511, 76, 3]],
    "ms-spatial-audio-off": [[4292524278], [31, 26, 120, 126, 76, 89, 92], [117, 39, 134, 78, 125, 59, 8], [50, 45, 91, 86, 70, 66, 26, 0, 0, 0, 3]],
    "ms-speaker": [[2360633872], [45, 31, 115, 129, 80, 81, 100], [69, 45, 91, 67, 80, 56, 8, 0, 511, 76, 3]],
    "ms-speaker-group": [[1793762792], [40, 26, 125, 134, 82, 81, 100], [83, 43, 101, 60, 92, 51, 4, 0, 511, 76, 5]],
    "ms-speaker-notes": [[434225588], [31, 31, 129, 129, 79, 72, 100], [69, 64, 110, 77, 90, 71, 9, 0, 511, 76, 3], [69, 50, 110, 62, 90, 56, 9, 0, 511, 76, 3], [69, 79, 96, 91, 83, 85, 6, 0, 511, 76, 3], [50, 64, 62, 77, 56, 70, 2, 0, 511, 76, 3], [50, 50, 62, 62, 56, 56, 2, 0, 511, 76, 3], [50, 79, 62, 91, 56, 85, 2, 0, 511, 76, 3]],
    "ms-split-scene": [[2086786640], [74, 31, 125, 131, 98, 81, 63], [35, 40, 67, 121, 51, 81, 37]],
    "ms-split-scene-2": [[1966444142], [31, 35, 129, 88, 80, 63, 64], [40, 93, 120, 126, 80, 109, 36]],
    "ms-split-scene-down": [[2224512792], [31, 74, 129, 126, 80, 99, 63], [40, 35, 120, 69, 80, 52, 37]],
    "ms-split-scene-left": [[3240054142], [35, 31, 86, 131, 62, 81, 63], [93, 40, 125, 121, 109, 81, 37]],
    "ms-split-scene-right": [[4257390856], [74, 31, 125, 131, 98, 81, 63], [35, 40, 67, 121, 51, 81, 37]],
    "ms-split-scene-up": [[609486428], [31, 35, 129, 88, 80, 63, 64], [40, 93, 120, 126, 80, 109, 36]],
    "ms-splitscreen": [[1818950304], [35, 35, 125, 78, 80, 57, 50], [35, 83, 125, 126, 80, 105, 50]],
    "ms-splitscreen-landscape": [[2140309824], [31, 40, 129, 120, 80, 80, 100], [50, 59, 77, 101, 64, 80, 19, 0, 511, 76, 7], [83, 59, 110, 101, 97, 80, 19, 0, 511, 76, 7]],
    "ms-splitscreen-landscape-add": [[2345165144], [31, 31, 134, 120, 80, 79, 100], [50, 59, 77, 101, 64, 80, 19, 0, 511, 76, 7]],
    "ms-splitscreen-portrait": [[765723896], [40, 31, 120, 129, 80, 80, 100], [59, 50, 101, 77, 80, 64, 19, 0, 511, 76, 7], [59, 83, 101, 110, 80, 97, 19, 0, 511, 76, 7]],
    "ms-spo2": [[1061231678], [31, 31, 109, 131, 63, 78, 74], [102, 98, 127, 131, 114, 115, 14], [74, 88, 98, 121, 86, 104, 12]],
    "ms-spoke": [[2265782082], [83, 83, 125, 126, 104, 105, 33], [59, 35, 101, 78, 80, 57, 33], [35, 83, 77, 126, 56, 105, 33], [83, 83, 125, 125, 104, 104, 33, 0, 0, 0, 7]],
    "ms-sports-cricket": [[2944726520], [31, 40, 97, 109, 64, 74, 61], [93, 31, 129, 69, 111, 50, 29], [90, 99, 120, 131, 105, 115, 11]],
    "ms-sports-esports": [[2874059944], [31, 45, 129, 115, 79, 79, 100], [98, 74, 110, 86, 104, 80, 3, 0, 511, 76, 3]],
    "ms-square-circle": [[1784893460], [31, 31, 129, 129, 80, 80, 100], [57, 57, 103, 103, 80, 80, 33, 0, 511, 76, 4]],
    "ms-stack-star": [[2937516916], [31, 31, 129, 129, 81, 81, 100], [75, 76, 113, 113, 94, 96, 12, 0, 511, 76, 4]],
    "ms-stadium": [[353283460], [31, 35, 129, 130, 80, 89, 97], [74, 31, 96, 54, 82, 43, 3]],
    "ms-stairs": [[1027372388], [35, 35, 125, 125, 80, 80, 100], [50, 50, 110, 110, 80, 80, 25, 0, 511, 76, 3]],
    "ms-star-shine": [[1489495964], [31, 31, 129, 126, 80, 83, 78], [37, 32, 61, 58, 49, 45, 6], [99, 32, 123, 58, 111, 45, 6], [27, 90, 51, 115, 39, 103, 6], [109, 90, 133, 115, 121, 103, 6]],
    "ms-stars-2": [[2158084060], [31, 31, 129, 126, 80, 83, 89], [98, 26, 132, 59, 115, 44, 11]],
    "ms-sticker": [[2803005708], [35, 35, 125, 125, 80, 79, 100], [83, 55, 101, 69, 92, 62, 4, 0, 511, 76, 6], [55, 63, 72, 78, 63, 70, 4, 0, 511, 76, 4]],
    "ms-sticker-add": [[1019093580], [35, 35, 125, 126, 75, 82, 92], [102, 26, 134, 59, 118, 43, 8], [55, 63, 72, 78, 63, 70, 4, 0, 511, 76, 4]],
    "ms-sticky-note-2": [[2664825074], [35, 35, 125, 125, 79, 78, 100], [55, 59, 105, 72, 80, 66, 13, 0, 511, 76, 8], [55, 79, 81, 91, 68, 85, 6, 0, 511, 76, 8]],
    "ms-stock-media": [[2793088032], [31, 31, 129, 129, 78, 77, 100], [45, 64, 81, 81, 64, 75, 8, 0, 511, 76, 3]],
    "ms-stop-circle": [[2290833910], [31, 31, 129, 129, 80, 80, 100], [59, 59, 101, 101, 80, 80, 36, 0, 511, 76, 6]],
    "ms-store": [[3779279338], [35, 55, 125, 121, 79, 84, 82], [40, 40, 120, 54, 80, 47, 18]],
    "ms-stress-management": [[3755864284], [31, 69, 129, 131, 80, 99, 78], [59, 31, 101, 74, 80, 52, 22]],
    "ms-stroller": [[3558868952], [40, 35, 129, 129, 82, 77, 100], [88, 107, 110, 129, 99, 118, 10, 0, 0, 0, 3], [40, 107, 62, 129, 51, 118, 10, 0, 0, 0, 3]],
    "ms-style": [[2158599154], [49, 35, 129, 131, 87, 85, 96], [30, 83, 43, 120, 38, 104, 4]],
    "ms-stylus-brush": [[3043564236], [50, 26, 110, 102, 80, 69, 71], [40, 107, 120, 126, 80, 117, 29]],
    "ms-stylus-fountain-pen": [[2513859904], [47, 26, 113, 102, 80, 68, 73], [40, 107, 120, 126, 80, 117, 27]],
    "ms-stylus-highlighter": [[1304832154], [55, 35, 105, 102, 79, 72, 69], [40, 107, 120, 126, 80, 117, 31]],
    "ms-stylus-pen": [[1788405306], [50, 31, 110, 102, 80, 75, 67], [40, 107, 120, 126, 80, 117, 33]],
    "ms-stylus-pencil": [[400841900], [50, 35, 110, 102, 80, 76, 65], [40, 107, 120, 126, 80, 117, 35]],
    "ms-subheader": [[1005918770], [35, 35, 125, 125, 79, 77, 100], [50, 55, 96, 72, 73, 64, 17, 0, 511, 76, 3]],
    "ms-subscriptions": [[755332636], [31, 31, 129, 129, 80, 81, 100], [69, 74, 101, 115, 80, 95, 13, 0, 511, 76, 3], [55, 31, 105, 43, 80, 37, 10, 0, 0, 0, 3]],
    "ms-subtitles": [[2118040706], [31, 40, 129, 120, 80, 81, 100], [50, 88, 91, 101, 71, 95, 10, 0, 511, 76, 7], [69, 69, 110, 81, 90, 75, 9, 0, 511, 76, 8], [98, 88, 110, 101, 104, 95, 3, 0, 511, 76, 7], [50, 69, 62, 81, 56, 75, 2, 0, 511, 76, 8]],
    "ms-subtitles-gear": [[559757620], [31, 40, 129, 120, 79, 80, 100], [50, 69, 62, 81, 56, 75, 3, 0, 511, 76, 8]],
    "ms-subwoofer": [[279732870], [37, 31, 123, 129, 80, 82, 100], [45, 117, 72, 129, 59, 123, 6, 0, 0, 0, 3], [88, 117, 115, 129, 102, 123, 6, 0, 0, 0, 3], [74, 45, 86, 57, 80, 51, 2, 0, 511, 76, 3]],
    "ms-summarize": [[2697760348], [35, 35, 125, 125, 78, 80, 100], [55, 55, 67, 67, 61, 61, 2, 0, 511, 76, 8], [55, 74, 67, 86, 61, 80, 2, 0, 511, 76, 8], [55, 93, 67, 105, 61, 99, 2, 0, 511, 76, 8]],
    "ms-sunny-snowing": [[2671408710], [55, 58, 105, 92, 80, 77, 39], [26, 77, 48, 92, 37, 85, 8], [112, 77, 134, 92, 123, 85, 8], [38, 42, 61, 66, 50, 54, 8], [99, 42, 122, 66, 110, 54, 7], [74, 29, 86, 53, 80, 41, 7], [58, 119, 73, 136, 66, 128, 5], [87, 119, 102, 136, 94, 128, 5], [44, 100, 59, 117, 51, 108, 5], [101, 100, 116, 117, 109, 108, 5], [73, 100, 87, 117, 80, 108, 5]],
    "ms-surgical": [[2319597566], [26, 35, 125, 126, 77, 84, 83], [74, 112, 129, 126, 103, 119, 17]],
    "ms-swap-driving-apps": [[632357118], [35, 23, 125, 134, 80, 84, 100], [50, 93, 67, 110, 58, 102, 4, 0, 511, 76, 3], [93, 93, 110, 110, 102, 102, 4, 0, 511, 76, 3]],
    "ms-swap-driving-apps-wheel": [[3373355748], [31, 31, 129, 129, 80, 81, 100], [98, 64, 110, 77, 104, 70, 2, 0, 511, 76, 3], [64, 50, 77, 62, 70, 56, 2, 0, 511, 76, 3], [50, 64, 62, 77, 56, 70, 2, 0, 511, 76, 3]],
    "ms-swipe-down": [[2318836526], [57, 51, 134, 126, 97, 94, 80], [26, 31, 62, 97, 45, 69, 20]],
    "ms-swipe-up": [[1566788172], [57, 51, 134, 126, 97, 94, 80], [26, 26, 62, 93, 45, 54, 20]],
    "ms-switch-access": [[695595826], [55, 55, 105, 107, 80, 81, 70], [35, 55, 48, 69, 42, 62, 4], [112, 55, 125, 69, 119, 62, 4], [35, 93, 48, 107, 42, 100, 4], [112, 93, 125, 107, 119, 100, 4], [55, 35, 67, 50, 61, 43, 4], [93, 35, 105, 50, 99, 43, 4], [55, 112, 67, 126, 61, 119, 4], [93, 112, 105, 126, 99, 119, 4]],
    "ms-switch-access-2": [[1846029980], [26, 40, 125, 121, 66, 80, 88], [112, 40, 134, 64, 124, 50, 6], [112, 98, 134, 121, 124, 111, 6]],
    "ms-switch-access-3": [[3637208756], [31, 31, 134, 131, 97, 81, 87], [31, 45, 53, 69, 42, 57, 7], [31, 93, 53, 117, 42, 105, 7]],
    "ms-switch-camera": [[420353984], [31, 35, 129, 125, 80, 83, 100], [45, 64, 115, 105, 80, 85, 29, 0, 511, 76, 3]],
    "ms-sync-desktop": [[2691477216], [79, 83, 134, 131, 106, 108, 47], [40, 41, 72, 121, 56, 88, 33], [88, 40, 120, 78, 103, 57, 20], [83, 83, 129, 115, 106, 99, 29, 0, 0, 0, 3], [79, 117, 134, 129, 107, 123, 14, 0, 0, 0, 3]],
    "ms-sync-saved-locally": [[1478078628], [26, 35, 134, 125, 80, 84, 100], [57, 55, 103, 91, 80, 73, 12, 0, 511, 76, 8]],
    "ms-tab-close": [[2718711804], [31, 31, 129, 129, 79, 81, 100], [71, 52, 108, 89, 90, 71, 15, 0, 511, 76, 9]],
    "ms-tab-close-inactive": [[1147859996], [50, 31, 129, 112, 90, 71, 83], [31, 107, 53, 131, 41, 120, 4], [59, 117, 81, 131, 70, 124, 3], [88, 117, 110, 131, 99, 124, 3], [31, 50, 43, 74, 37, 62, 3], [31, 79, 43, 102, 37, 91, 3], [71, 52, 108, 89, 90, 71, 16, 0, 511, 76, 9]],
    "ms-tab-duplicate": [[1282399690], [50, 31, 129, 112, 90, 71, 85], [88, 117, 101, 131, 95, 124, 2], [31, 59, 43, 74, 37, 67, 2], [31, 79, 43, 93, 37, 86, 2], [31, 98, 43, 112, 37, 105, 2], [50, 117, 62, 131, 56, 124, 2], [69, 117, 81, 131, 75, 124, 2], [107, 117, 120, 131, 113, 123, 2], [31, 117, 43, 131, 38, 123, 1], [31, 40, 43, 54, 37, 48, 1]],
    "ms-tab-inactive": [[121167140], [31, 31, 129, 131, 88, 89, 90], [31, 31, 53, 54, 41, 41, 4], [59, 31, 81, 45, 70, 38, 3], [31, 59, 43, 83, 37, 71, 3]],
    "ms-table-chart-view": [[1876017120], [31, 35, 120, 126, 69, 60, 72], [50, 79, 134, 131, 92, 104, 28]],
    "ms-table-convert": [[18732748], [35, 35, 125, 126, 90, 74, 82], [35, 74, 67, 131, 50, 107, 18]],
    "ms-table-lamp": [[2704236076], [35, 35, 125, 125, 81, 74, 100], [83, 112, 125, 125, 104, 119, 19, 0, 0, 0, 3]],
    "ms-table-large": [[3503554910], [31, 59, 129, 102, 80, 81, 58], [64, 107, 96, 131, 80, 119, 7], [64, 31, 96, 54, 80, 43, 7], [31, 107, 62, 131, 46, 119, 7], [98, 107, 129, 131, 114, 119, 7], [31, 31, 62, 54, 46, 43, 7], [98, 31, 129, 54, 114, 43, 7]],
    "ms-table-sign": [[3224930162], [35, 31, 125, 129, 80, 75, 100], [55, 50, 105, 62, 80, 56, 11, 0, 511, 76, 8]],
    "ms-tablet-android": [[30138120], [35, 26, 125, 134, 80, 79, 100], [69, 112, 91, 120, 80, 116, 2, 0, 511, 76, 3]],
    "ms-tablet-camera": [[1350441280], [26, 40, 134, 121, 80, 76, 76], [57, 88, 103, 131, 80, 111, 24]],
    "ms-takeout-dining-2": [[595306144], [35, 31, 125, 129, 79, 81, 100], [76, 59, 101, 110, 88, 80, 15, 0, 511, 76, 6]],
    "ms-tamper-detection-on": [[4159949384], [31, 26, 129, 107, 88, 56, 60], [21, 55, 81, 121, 56, 93, 40]],
    "ms-tapas": [[3066045276], [28, 26, 84, 136, 56, 70, 53], [88, 26, 129, 136, 109, 73, 47]],
    "ms-task": [[3154266198], [40, 31, 120, 129, 80, 82, 100], [57, 73, 103, 110, 80, 92, 15, 0, 511, 76, 5]],
    "ms-taxi-alert": [[1626595484], [31, 31, 129, 129, 82, 80, 100], [45, 88, 62, 105, 54, 97, 4, 0, 511, 76, 3]],
    "ms-temp-preferences-eco": [[2135699738], [69, 68, 130, 130, 100, 98, 64], [31, 49, 67, 87, 49, 68, 23], [74, 29, 101, 58, 87, 44, 13]],
    "ms-text-ad": [[3058762654], [31, 40, 129, 120, 79, 81, 100], [45, 74, 115, 86, 80, 80, 14, 0, 511, 76, 3], [45, 93, 115, 105, 80, 99, 14, 0, 511, 76, 3], [45, 55, 96, 67, 71, 61, 10, 0, 511, 76, 3]],
    "ms-text-compare": [[1481999144], [35, 26, 125, 136, 73, 81, 94], [88, 55, 105, 69, 97, 62, 3], [88, 74, 105, 88, 97, 81, 3]],
    "ms-text-select-move-back-word": [[2369002022], [93, 35, 125, 126, 109, 81, 61], [35, 59, 86, 102, 59, 81, 21], [35, 35, 48, 50, 42, 43, 3], [35, 112, 48, 126, 42, 119, 3], [55, 35, 67, 50, 61, 43, 3], [74, 35, 86, 50, 80, 43, 3], [55, 112, 67, 126, 61, 119, 3], [74, 112, 86, 126, 80, 119, 3]],
    "ms-text-select-move-forward-word": [[337038340], [35, 35, 67, 126, 51, 81, 61], [74, 59, 125, 102, 101, 81, 21], [112, 35, 125, 50, 119, 43, 3], [112, 112, 125, 126, 119, 119, 3], [74, 35, 86, 50, 80, 43, 3], [93, 35, 105, 50, 99, 43, 3], [74, 112, 86, 126, 80, 119, 3], [93, 112, 105, 126, 99, 119, 3]],
    "ms-text-snippet": [[3259673856], [35, 35, 125, 125, 78, 82, 100], [55, 74, 105, 86, 80, 80, 11, 0, 511, 76, 6], [55, 93, 105, 105, 80, 99, 11, 0, 511, 76, 8], [55, 55, 91, 67, 73, 61, 8, 0, 511, 76, 4]],
    "ms-theater-comedy": [[2296497578], [26, 31, 134, 129, 80, 78, 100], [107, 47, 120, 60, 114, 54, 2, 0, 511, 76, 3], [40, 81, 53, 93, 46, 87, 2, 0, 511, 76, 3], [59, 81, 72, 93, 66, 87, 2, 0, 511, 76, 3]],
    "ms-thermometer-alert": [[745457184], [35, 35, 86, 126, 61, 86, 88], [102, 35, 115, 78, 109, 55, 12]],
    "ms-thermometer-gain": [[211314468], [35, 35, 86, 126, 61, 86, 79], [88, 35, 129, 78, 109, 57, 21]],
    "ms-thermometer-loss": [[773053648], [35, 35, 86, 126, 61, 86, 86], [88, 50, 129, 64, 109, 57, 14]],
    "ms-thumbs-up-down": [[3841624570], [79, 69, 139, 141, 112, 98, 50], [21, 21, 81, 93, 48, 64, 50]],
    "ms-tile-large": [[2962247798], [35, 35, 125, 88, 80, 62, 64], [35, 93, 77, 126, 56, 110, 18], [83, 93, 125, 126, 104, 110, 18]],
    "ms-tile-medium": [[1611440736], [35, 45, 125, 78, 80, 62, 52], [35, 83, 77, 117, 56, 100, 24], [83, 83, 125, 117, 104, 100, 24]],
    "ms-tile-small": [[893768044], [35, 83, 77, 117, 56, 100, 25], [83, 83, 125, 117, 104, 100, 25], [35, 45, 77, 78, 56, 62, 25], [83, 45, 125, 78, 104, 62, 25], [35, 83, 77, 115, 56, 99, 24, 0, 0, 0, 7]],
    "ms-tilt-arrow-down": [[4171837322], [40, 35, 120, 125, 80, 80, 100], [59, 59, 101, 101, 80, 81, 20, 0, 511, 76, 7]],
    "ms-time-auto": [[1360845618], [35, 26, 125, 129, 81, 80, 100], [64, 26, 96, 38, 80, 32, 8, 0, 0, 0, 3]],
    "ms-timer": [[225349716], [35, 26, 125, 129, 81, 78, 100], [64, 26, 96, 38, 80, 32, 9, 0, 0, 0, 3], [74, 59, 86, 91, 80, 75, 9, 0, 511, 76, 5, 26, 80, 77.5]],
    "ms-timer-10-alt-1": [[2343061428], [35, 26, 125, 129, 81, 80, 100], [64, 26, 96, 38, 80, 32, 7, 0, 0, 0, 3]],
    "ms-timer-3-alt-1": [[3744607944], [35, 26, 125, 129, 81, 80, 100], [64, 63, 96, 107, 81, 85, 24, 0, 511, 76, 4, 26, 80, 77.5], [64, 26, 96, 38, 80, 32, 8, 0, 0, 0, 3]],
    "ms-timer-5": [[1043596420], [35, 26, 125, 129, 81, 80, 100], [64, 63, 96, 107, 79, 85, 25, 0, 511, 76, 4, 26, 80, 77.5], [64, 26, 96, 38, 80, 32, 8, 0, 0, 0, 3]],
    "ms-timer-arrow-down": [[842182316], [26, 31, 134, 120, 78, 79, 100], [57, 62, 70, 89, 63, 75, 7, 0, 511, 76, 3], [50, 31, 77, 43, 64, 37, 7, 0, 0, 0, 3]],
    "ms-timer-arrow-up": [[3380244436], [26, 31, 134, 120, 78, 76, 100], [57, 62, 70, 89, 63, 75, 7, 0, 511, 76, 3], [50, 31, 77, 43, 64, 37, 7, 0, 0, 0, 3]],
    "ms-timer-off": [[3571349644], [28, 26, 125, 132, 80, 79, 100], [64, 26, 96, 38, 80, 32, 8, 0, 0, 0, 3]],
    "ms-timer-pause": [[75994758], [35, 26, 125, 129, 81, 80, 100], [64, 64, 77, 105, 71, 85, 11, 0, 511, 76, 5, 16, 80, 77.5], [83, 64, 96, 105, 90, 85, 11, 0, 511, 76, 5, 16, 80, 77.5], [64, 26, 96, 38, 80, 32, 8, 0, 0, 0, 3]],
    "ms-timer-play": [[36773090], [35, 26, 125, 129, 81, 79, 100], [64, 26, 96, 38, 80, 32, 8, 0, 0, 0, 3]],
    "ms-tips-and-updates": [[3385614144], [28, 21, 129, 131, 69, 72, 97], [117, 50, 139, 73, 128, 62, 3], [55, 117, 77, 129, 66, 122, 5, 0, 0, 0, 3]],
    "ms-toast": [[3196842526], [35, 35, 125, 125, 80, 84, 100], [50, 98, 110, 110, 80, 104, 15, 0, 511, 76, 3]],
    "ms-today": [[651934216], [35, 31, 125, 131, 80, 78, 90], [52, 76, 79, 105, 66, 90, 10]],
    "ms-tools-flat-head": [[3195120340], [55, 35, 105, 125, 80, 81, 100], [59, 112, 101, 125, 80, 119, 17, 0, 0, 0, 3]],
    "ms-tools-installation-kit": [[1143761662], [26, 40, 134, 120, 80, 80, 100], [69, 69, 91, 91, 80, 80, 8, 0, 511, 76, 3], [69, 55, 91, 67, 80, 61, 5, 0, 511, 76, 3], [93, 69, 105, 91, 99, 80, 5, 0, 511, 76, 3], [69, 93, 91, 105, 80, 99, 5, 0, 511, 76, 3], [55, 69, 67, 91, 61, 80, 5, 0, 511, 76, 3]],
    "ms-tools-phillips": [[3992264322], [55, 35, 105, 125, 80, 83, 100], [55, 112, 105, 125, 80, 119, 18, 0, 0, 0, 3]],
    "ms-tooltip-2": [[2928510368], [31, 31, 129, 129, 79, 72, 100], [50, 64, 110, 77, 80, 71, 13, 0, 511, 76, 3], [50, 50, 110, 62, 80, 56, 12, 0, 511, 76, 3], [50, 79, 91, 91, 71, 85, 8, 0, 511, 76, 3]],
    "ms-top-panel-close": [[795672854], [35, 35, 125, 126, 80, 74, 91], [59, 81, 101, 105, 80, 96, 9]],
    "ms-top-panel-open": [[1848142228], [35, 35, 125, 126, 80, 74, 91], [59, 81, 101, 105, 80, 90, 9]],
    "ms-topic": [[933981788], [31, 40, 129, 120, 78, 83, 100], [50, 69, 110, 81, 80, 75, 14, 0, 511, 76, 8], [50, 88, 91, 101, 71, 95, 11, 0, 511, 76, 7]],
    "ms-tour": [[4065454776], [45, 31, 125, 129, 78, 70, 100], [71, 55, 93, 77, 82, 66, 11, 0, 511, 76, 3]],
    "ms-traffic": [[617793556], [40, 35, 120, 125, 80, 79, 100], [71, 71, 89, 89, 80, 80, 5, 0, 511, 76, 5], [71, 50, 89, 67, 80, 58, 5, 0, 511, 76, 3], [71, 93, 89, 110, 80, 102, 5, 0, 511, 76, 3]],
    "ms-traffic-jam": [[65608286], [26, 26, 134, 129, 82, 78, 100], [40, 88, 58, 105, 49, 97, 3, 0, 511, 76, 3], [74, 88, 91, 105, 82, 97, 3, 0, 511, 76, 3]],
    "ms-trail-length": [[3475981024], [35, 55, 129, 107, 90, 80, 85], [31, 74, 62, 88, 47, 81, 9], [35, 93, 53, 107, 44, 100, 5]],
    "ms-trail-length-medium": [[1480146272], [45, 55, 125, 107, 88, 81, 94], [35, 93, 53, 107, 44, 100, 6]],
    "ms-tram": [[3502437916], [40, 26, 120, 134, 80, 79, 100], [71, 93, 89, 110, 80, 102, 4, 0, 511, 76, 3]],
    "ms-transcribe": [[2822114880], [26, 31, 118, 126, 73, 89, 91], [115, 46, 133, 87, 124, 66, 9], [45, 45, 86, 86, 66, 66, 25, 0, 0, 0, 3]],
    "ms-transit-ticket": [[231423124], [31, 40, 129, 120, 80, 80, 100], [59, 55, 101, 105, 80, 80, 29, 0, 511, 76, 3]],
    "ms-transition-push": [[3637216618], [59, 40, 134, 121, 102, 81, 84], [26, 59, 67, 102, 47, 81, 16]],
    "ms-transition-slide": [[1822178988], [64, 40, 134, 121, 99, 81, 70], [26, 40, 58, 121, 42, 81, 30]],
    "ms-translate-subtitles": [[377214878], [26, 26, 134, 134, 84, 75, 100], [86, 45, 117, 55, 102, 50, 6, 0, 511, 76, 5], [71, 45, 81, 55, 76, 50, 2, 0, 511, 76, 5], [107, 59, 117, 69, 112, 64, 2, 0, 511, 76, 5]],
    "ms-trolley": [[4130507678], [31, 35, 125, 129, 77, 85, 100], [88, 59, 120, 91, 104, 75, 22, 0, 0, 0, 3], [55, 59, 86, 91, 71, 75, 21, 0, 0, 0, 3], [40, 107, 62, 129, 51, 118, 8, 0, 0, 0, 3], [102, 107, 125, 129, 114, 118, 8, 0, 0, 0, 3]],
    "ms-tsunami": [[3807479476], [31, 35, 129, 105, 75, 75, 75], [31, 106, 129, 126, 80, 117, 25]],
    "ms-tsv": [[4291721128], [31, 40, 129, 120, 80, 80, 100], [45, 64, 115, 96, 80, 79, 29, 0, 511, 76, 3]],
    "ms-tty": [[2325612188], [35, 35, 129, 126, 82, 82, 87], [88, 40, 101, 54, 94, 47, 3], [74, 69, 86, 83, 80, 76, 3], [74, 40, 86, 54, 80, 47, 3], [102, 40, 115, 54, 109, 47, 3], [117, 40, 129, 54, 123, 47, 3], [83, 55, 96, 67, 90, 61, 3, 0, 0, 0, 3], [112, 55, 125, 67, 118, 61, 3, 0, 0, 0, 3], [98, 55, 110, 67, 104, 61, 3, 0, 0, 0, 3], [117, 69, 129, 81, 123, 75, 3, 0, 0, 0, 3]],
    "ms-tv-next": [[3992300152], [31, 35, 129, 126, 76, 75, 92], [107, 86, 139, 133, 121, 109, 8]],
    "ms-tv-options-input-settings": [[3920871938], [31, 40, 129, 120, 80, 80, 100], [55, 55, 105, 105, 80, 80, 28, 0, 511, 76, 3]],
    "ms-tv-remote": [[1130984682], [55, 26, 105, 136, 80, 81, 95], [71, 71, 89, 90, 80, 81, 5], [74, 40, 86, 53, 80, 46, 3, 0, 511, 76, 3]],
    "ms-tv-signin": [[1115881364], [31, 35, 129, 125, 80, 80, 100], [59, 79, 101, 96, 80, 88, 12, 0, 511, 76, 3], [69, 55, 91, 77, 80, 66, 7, 0, 511, 76, 3]],
    "ms-tv-with-assistant": [[3959143276], [31, 40, 129, 125, 80, 79, 100], [52, 71, 65, 84, 58, 78, 3, 0, 511, 76, 3], [95, 71, 108, 84, 102, 78, 3, 0, 511, 76, 3], [67, 71, 79, 84, 73, 78, 3, 0, 511, 76, 3], [81, 71, 93, 84, 87, 78, 3, 0, 511, 76, 3]],
    "ms-two-pager": [[1469417608], [31, 40, 129, 121, 73, 81, 86], [88, 59, 115, 102, 102, 80, 14], [45, 59, 72, 72, 59, 66, 5, 0, 511, 76, 3], [45, 88, 72, 101, 59, 95, 5, 0, 511, 76, 3], [45, 74, 72, 86, 59, 80, 5, 0, 511, 76, 3]],
    "ms-two-pager-store": [[691123620], [31, 40, 129, 121, 66, 74, 67], [84, 83, 134, 131, 109, 106, 28], [88, 59, 115, 74, 102, 67, 5], [45, 59, 72, 72, 59, 66, 5, 0, 511, 76, 3], [45, 88, 72, 101, 59, 95, 5, 0, 511, 76, 3], [45, 74, 72, 86, 59, 80, 5, 0, 511, 76, 3]],
    "ms-type-specimen": [[2592050900], [31, 31, 129, 129, 79, 81, 100], [68, 47, 111, 93, 90, 72, 16, 0, 511, 76, 5]],
    "ms-unarchive": [[2939703258], [35, 35, 125, 125, 80, 79, 100], [59, 69, 101, 110, 80, 89, 16, 0, 511, 76, 3]],
    "ms-unfloat-landscape": [[2046823284], [31, 40, 129, 121, 73, 76, 87], [102, 83, 129, 121, 116, 102, 13], [50, 59, 84, 93, 65, 74, 19, 0, 511, 76, 7]],
    "ms-unfloat-portrait": [[528650276], [40, 31, 120, 131, 75, 75, 87], [93, 93, 120, 131, 107, 112, 13]],
    "ms-universal-currency-alt": [[2795844846], [31, 45, 129, 115, 80, 80, 100], [40, 54, 120, 106, 80, 80, 29, 511, 511, 511, 7]],
    "ms-universal-local": [[271269148], [31, 40, 129, 120, 80, 79, 100], [59, 55, 101, 105, 80, 78, 29, 0, 511, 76, 3]],
    "ms-unpaved-road": [[3131202294], [35, 31, 125, 126, 80, 74, 93], [59, 119, 77, 131, 68, 125, 2], [40, 114, 58, 126, 49, 121, 2], [102, 114, 120, 126, 111, 121, 2], [50, 69, 67, 86, 58, 78, 4, 0, 511, 76, 3], [93, 69, 110, 86, 102, 78, 4, 0, 511, 76, 3]],
    "ms-upcoming": [[1010669258], [31, 79, 129, 126, 80, 104, 82], [35, 49, 61, 77, 48, 63, 6], [99, 49, 125, 77, 112, 63, 6], [74, 35, 86, 64, 80, 50, 6]],
    "ms-upload-2": [[3202892768], [45, 31, 115, 112, 80, 74, 74], [40, 117, 120, 131, 80, 124, 26]],
    "ms-upload-file": [[1202994264], [40, 31, 120, 129, 79, 82, 100], [59, 74, 101, 115, 80, 94, 17, 0, 511, 76, 3]],
    "ms-user-attributes": [[4066357164], [31, 59, 91, 121, 61, 97, 59], [88, 83, 129, 98, 109, 91, 14], [88, 45, 129, 59, 109, 52, 13], [88, 64, 129, 78, 109, 71, 13], [45, 59, 77, 91, 61, 75, 21, 0, 0, 0, 3]],
    "ms-vaccines": [[3995432404], [31, 31, 81, 133, 56, 75, 52], [83, 59, 125, 131, 104, 96, 48]],
    "ms-vacuum": [[3919969124], [31, 26, 134, 131, 76, 84, 86], [26, 98, 58, 131, 42, 114, 14]],
    "ms-valve": [[1358882200], [40, 35, 120, 125, 80, 86, 100], [55, 35, 105, 62, 80, 44, 20, 0, 0, 0, 3]],
    "ms-variable-insert": [[2987044892], [35, 55, 125, 107, 72, 78, 79], [98, 83, 134, 121, 114, 100, 21]],
    "ms-verified": [[3435930388], [26, 28, 134, 132, 80, 80, 100], [57, 62, 103, 98, 80, 80, 15, 0, 511, 76, 6]],
    "ms-vertical-split": [[899688898], [83, 45, 125, 117, 104, 81, 57], [35, 102, 77, 117, 56, 110, 11], [35, 83, 77, 98, 56, 90, 11], [35, 45, 77, 59, 56, 52, 10], [35, 64, 77, 78, 56, 71, 10]],
    "ms-video-call": [[3557555560], [31, 40, 129, 120, 79, 80, 100], [50, 59, 91, 101, 71, 80, 17, 0, 511, 76, 7]],
    "ms-video-camera-back": [[3903484942], [31, 40, 129, 120, 79, 82, 100], [45, 76, 96, 101, 71, 92, 15, 0, 511, 76, 3]],
    "ms-video-camera-back-add": [[340643956], [31, 40, 129, 121, 82, 85, 91], [31, 40, 62, 74, 47, 57, 9]],
    "ms-video-camera-front": [[4027340402], [31, 40, 129, 120, 78, 81, 100], [50, 83, 91, 101, 70, 93, 12, 0, 511, 76, 3], [59, 59, 81, 81, 70, 70, 7, 0, 511, 76, 3]],
    "ms-video-chat": [[2914130316], [31, 31, 129, 129, 78, 72, 100], [55, 50, 105, 91, 78, 70, 35, 0, 511, 76, 8]],
    "ms-video-file": [[2109776702], [40, 31, 120, 129, 79, 83, 100], [59, 79, 101, 110, 78, 94, 23, 0, 511, 76, 7]],
    "ms-video-library": [[1099803924], [31, 31, 129, 129, 79, 81, 100], [76, 47, 113, 93, 89, 70, 17, 0, 511, 76, 5]],
    "ms-video-template": [[54839962], [31, 50, 129, 112, 80, 81, 66], [35, 26, 125, 45, 80, 36, 17], [35, 117, 125, 136, 80, 126, 17], [69, 64, 96, 96, 79, 80, 8, 0, 511, 76, 3]],
    "ms-videogame-asset": [[2003580424], [31, 50, 129, 110, 79, 80, 100], [45, 64, 77, 96, 61, 80, 14, 0, 511, 76, 3]],
    "ms-view-apps": [[1067169244], [26, 40, 58, 121, 42, 81, 34], [102, 40, 134, 121, 118, 81, 34], [64, 45, 96, 117, 80, 81, 32]],
    "ms-view-array": [[2174507276], [55, 45, 105, 117, 80, 81, 61], [35, 45, 53, 117, 44, 81, 20], [107, 45, 125, 117, 116, 81, 20]],
    "ms-view-carousel": [[2192581034], [55, 45, 105, 117, 80, 81, 64], [31, 55, 53, 107, 42, 81, 18], [107, 55, 129, 107, 118, 81, 18]],
    "ms-view-column-2": [[3579241596], [83, 35, 125, 126, 104, 81, 50], [35, 35, 77, 126, 56, 81, 50]],
    "ms-view-comfy-alt": [[1220213698], [31, 31, 72, 74, 52, 53, 25], [88, 31, 129, 74, 109, 53, 25], [31, 88, 72, 131, 52, 110, 25], [88, 88, 129, 131, 109, 110, 25]],
    "ms-view-compact-alt": [[304404852], [31, 40, 129, 120, 80, 80, 100], [57, 57, 79, 79, 68, 68, 8, 0, 511, 76, 3], [81, 57, 103, 79, 92, 68, 8, 0, 511, 76, 3], [57, 81, 79, 103, 68, 92, 8, 0, 511, 76, 3], [81, 81, 103, 103, 92, 92, 8, 0, 511, 76, 3]],
    "ms-view-cozy": [[1772371590], [35, 35, 74, 76, 55, 56, 25], [86, 35, 125, 76, 105, 56, 25], [86, 86, 125, 126, 105, 106, 25], [35, 86, 74, 126, 55, 106, 25], [35, 35, 74, 74, 55, 55, 25, 0, 0, 0, 9]],
    "ms-view-day": [[3371195302], [35, 59, 125, 102, 80, 81, 62], [35, 40, 125, 54, 80, 47, 19], [35, 107, 125, 121, 80, 114, 19]],
    "ms-view-in-ar-off": [[3647433300], [24, 31, 129, 137, 79, 81, 98], [117, 102, 129, 117, 124, 108, 2]],
    "ms-view-kanban": [[3931012732], [35, 35, 125, 125, 80, 79, 100], [55, 55, 67, 105, 61, 80, 11, 0, 511, 76, 8], [93, 55, 105, 96, 99, 76, 9, 0, 511, 76, 8], [74, 55, 86, 81, 80, 68, 5, 0, 511, 76, 8]],
    "ms-view-object-track": [[3887859602], [31, 40, 120, 78, 75, 59, 50], [40, 83, 129, 121, 85, 102, 50]],
    "ms-view-timeline": [[813068904], [35, 35, 125, 125, 80, 80, 100], [64, 74, 96, 86, 80, 80, 7, 0, 511, 76, 8], [79, 55, 110, 67, 95, 61, 7, 0, 511, 76, 3], [50, 93, 81, 105, 66, 99, 7, 0, 511, 76, 3]],
    "ms-vignette-2": [[45726920], [35, 35, 125, 125, 80, 80, 100], [45, 45, 115, 115, 80, 80, 33, 511, 511, 511, 5]],
    "ms-visibility-lock": [[4107043374], [26, 40, 133, 117, 74, 75, 84], [98, 83, 129, 126, 114, 108, 16]],
    "ms-vo2-max": [[729751314], [26, 26, 108, 121, 65, 82, 87], [110, 98, 134, 131, 122, 114, 13]],
    "ms-voice-chat": [[1381764226], [31, 31, 129, 129, 78, 73, 100], [75, 45, 85, 96, 80, 71, 9, 0, 511, 76, 3], [62, 55, 72, 86, 67, 71, 5, 0, 511, 76, 3], [88, 55, 98, 86, 93, 71, 5, 0, 511, 76, 3], [50, 64, 60, 77, 55, 71, 2, 0, 511, 76, 3], [100, 64, 110, 77, 105, 71, 2, 0, 511, 76, 3]],
    "ms-voice-chat-off": [[3143372766], [24, 31, 129, 136, 79, 76, 100], [100, 64, 110, 77, 105, 71, 2, 0, 511, 76, 3]],
    "ms-voice-over-off": [[4274889362], [26, 31, 134, 135, 77, 90, 92], [94, 46, 112, 87, 103, 67, 8]],
    "ms-voicemail-2": [[1202267600], [31, 40, 129, 120, 80, 80, 100], [45, 64, 115, 96, 80, 81, 32, 0, 511, 76, 3]],
    "ms-volcano": [[1600326942], [31, 34, 129, 131, 84, 96, 96], [83, 26, 96, 50, 90, 38, 4], [98, 34, 122, 57, 110, 45, 7, 0, 0, 0, 3], [58, 34, 81, 57, 69, 45, 7, 0, 0, 0, 3]],
    "ms-volume-down": [[961059692], [45, 40, 91, 121, 72, 81, 84], [98, 59, 113, 102, 104, 81, 16]],
    "ms-volume-up": [[4233377260], [35, 37, 125, 125, 79, 81, 89], [88, 59, 103, 102, 94, 81, 11]],
    "ms-voting-chip": [[4121026258], [26, 45, 134, 115, 80, 80, 100], [50, 64, 81, 96, 66, 80, 12, 0, 511, 76, 3], [88, 64, 105, 96, 99, 78, 8, 0, 511, 76, 5]],
    "ms-vpn-key-alert": [[4289971330], [26, 50, 115, 112, 69, 82, 91], [122, 64, 134, 93, 128, 79, 6], [122, 98, 134, 112, 128, 105, 2]],
    "ms-vrpano": [[2629689866], [31, 40, 129, 120, 80, 82, 100], [48, 69, 112, 98, 81, 87, 21, 0, 511, 76, 3]],
    "ms-wall-art": [[1130311428], [31, 31, 129, 129, 81, 88, 100], [98, 69, 115, 86, 106, 78, 4, 0, 511, 76, 3]],
    "ms-wall-lamp": [[36332752], [50, 35, 120, 117, 83, 71, 91], [35, 93, 48, 126, 42, 110, 9]],
    "ms-wand-shine": [[2510111654], [31, 57, 103, 131, 68, 93, 65], [99, 37, 123, 63, 111, 50, 7], [46, 37, 70, 63, 59, 50, 7], [99, 90, 123, 115, 111, 102, 7], [110, 69, 134, 83, 122, 76, 7], [79, 26, 91, 51, 85, 39, 6]],
    "ms-wand-stars": [[3434365116], [35, 31, 129, 126, 85, 76, 87], [98, 103, 120, 126, 109, 114, 7], [35, 40, 57, 64, 46, 52, 7]],
    "ms-ward": [[4104077168], [55, 31, 120, 131, 88, 84, 82], [31, 31, 53, 131, 46, 77, 18], [76, 45, 98, 67, 87, 56, 6, 0, 0, 0, 3]],
    "ms-warehouse": [[140560734], [31, 35, 129, 126, 80, 80, 94], [64, 98, 96, 126, 80, 115, 6]],
    "ms-warning": [[1835219826], [26, 31, 134, 125, 80, 93, 100], [74, 98, 86, 110, 80, 104, 3, 0, 511, 76, 3]],
    "ms-wash": [[1409650248], [31, 44, 129, 131, 74, 95, 89], [93, 26, 120, 64, 106, 47, 11]],
    "ms-watch-alert": [[3821635732], [45, 31, 115, 131, 80, 81, 91], [74, 62, 86, 100, 80, 80, 9]],
    "ms-watch-button": [[4057854500], [36, 28, 81, 134, 60, 81, 79], [88, 59, 129, 102, 108, 81, 21]],
    "ms-watch-button-press": [[2490097556], [35, 31, 105, 131, 70, 81, 86], [112, 35, 125, 83, 119, 59, 14]],
    "ms-watch-screentime": [[2761437440], [45, 31, 115, 131, 80, 81, 89], [64, 69, 74, 93, 69, 81, 5], [75, 74, 85, 93, 80, 84, 4], [86, 79, 96, 93, 91, 86, 3]],
    "ms-watch-vibration": [[1426784478], [45, 31, 115, 131, 80, 81, 73], [116, 52, 134, 109, 126, 81, 13], [26, 52, 44, 109, 34, 81, 13]],
    "ms-watch-wake": [[3692067416], [35, 31, 105, 131, 70, 81, 85], [112, 54, 134, 69, 123, 62, 7], [112, 74, 129, 88, 121, 81, 5], [112, 93, 125, 107, 119, 100, 3]],
    "ms-water-damage": [[2987621742], [26, 35, 134, 120, 80, 83, 100], [69, 69, 91, 101, 80, 87, 12, 0, 511, 76, 6]],
    "ms-water-do": [[3638897630], [40, 31, 120, 129, 80, 85, 100], [67, 83, 79, 96, 73, 90, 3, 0, 511, 76, 3], [81, 83, 93, 96, 87, 90, 3, 0, 511, 76, 3], [74, 69, 86, 81, 80, 75, 2, 0, 511, 76, 3], [74, 98, 86, 110, 80, 104, 2, 0, 511, 76, 3]],
    "ms-water-lock": [[1963117496], [40, 26, 120, 131, 75, 83, 90], [100, 97, 127, 131, 114, 116, 10]],
    "ms-water-lux": [[591804956], [44, 35, 116, 83, 80, 54, 36], [31, 107, 129, 126, 80, 117, 28], [31, 88, 129, 107, 80, 98, 27], [35, 35, 53, 50, 44, 43, 5], [107, 35, 125, 50, 116, 43, 5], [74, 64, 86, 81, 80, 73, 4, 0, 0, 0, 3]],
    "ms-water-orp": [[848387352], [31, 31, 110, 121, 68, 72, 65], [79, 98, 105, 131, 92, 114, 12], [52, 98, 77, 131, 64, 114, 12], [107, 98, 134, 131, 119, 112, 11]],
    "ms-water-ph": [[1351144764], [31, 31, 110, 131, 66, 79, 78], [102, 98, 129, 131, 115, 114, 11], [74, 98, 101, 131, 86, 112, 11]],
    "ms-water-pump": [[2800819666], [26, 40, 134, 120, 80, 80, 100], [69, 64, 91, 96, 80, 82, 10, 0, 511, 76, 3]],
    "ms-water-voc": [[4046595914], [40, 31, 117, 131, 72, 79, 75], [117, 83, 132, 133, 124, 108, 8], [88, 83, 103, 133, 96, 108, 8], [102, 83, 117, 133, 110, 108, 8]],
    "ms-wb-incandescent": [[2902666530], [55, 35, 105, 107, 80, 73, 73], [43, 100, 63, 121, 53, 110, 6], [97, 100, 117, 121, 107, 110, 6], [31, 74, 48, 88, 40, 81, 5], [112, 74, 129, 88, 121, 81, 5], [74, 112, 86, 131, 80, 122, 5]],
    "ms-wb-sunny": [[2283062096], [50, 50, 110, 112, 80, 81, 67], [26, 74, 43, 88, 35, 81, 4], [117, 74, 134, 88, 126, 81, 4], [38, 38, 56, 58, 47, 48, 4], [104, 38, 122, 58, 113, 48, 4], [38, 104, 56, 124, 47, 114, 4], [104, 104, 122, 124, 113, 114, 4], [74, 26, 86, 45, 80, 36, 4], [74, 117, 86, 136, 80, 127, 4]],
    "ms-wb-twilight": [[922941788], [38, 52, 122, 102, 80, 82, 64], [31, 107, 129, 121, 80, 114, 31], [74, 40, 86, 59, 80, 50, 5]],
    "ms-wb-twilight-2": [[1865627144], [45, 64, 115, 102, 80, 86, 63], [31, 107, 129, 121, 80, 114, 37]],
    "ms-weather-hail": [[2068226136], [31, 31, 129, 136, 78, 75, 97], [88, 103, 105, 121, 97, 112, 3]],
    "ms-weather-mix": [[833897504], [31, 31, 129, 136, 78, 76, 97], [88, 103, 105, 121, 97, 112, 3]],
    "ms-weather-snowy": [[3806629550], [31, 26, 129, 98, 79, 66, 87], [46, 100, 61, 117, 54, 108, 3], [75, 100, 90, 117, 82, 108, 3], [104, 100, 119, 117, 111, 108, 3], [89, 114, 104, 131, 97, 123, 3], [61, 114, 75, 131, 68, 123, 3]],
    "ms-web-stories": [[930160728], [31, 31, 96, 131, 63, 81, 83], [102, 40, 115, 121, 108, 81, 11], [122, 50, 132, 112, 127, 81, 6]],
    "ms-widget-medium": [[3245166712], [31, 31, 96, 131, 64, 80, 68], [98, 31, 129, 131, 114, 81, 32], [64, 64, 96, 96, 80, 80, 11, 0, 0, 0, 3], [31, 64, 62, 96, 47, 80, 11, 0, 0, 0, 3], [64, 98, 96, 129, 80, 114, 11, 0, 0, 0, 3], [31, 98, 62, 129, 47, 114, 10, 0, 0, 0, 3]],
    "ms-widget-menu": [[1487013478], [35, 35, 125, 125, 80, 80, 100], [50, 50, 110, 77, 80, 63, 21, 0, 511, 76, 3], [50, 81, 79, 110, 65, 95, 10, 0, 511, 76, 3], [81, 81, 110, 110, 95, 95, 10, 0, 511, 76, 3]],
    "ms-widget-small": [[2692485434], [64, 31, 96, 131, 80, 81, 34], [31, 31, 62, 131, 47, 81, 33], [98, 31, 129, 131, 114, 81, 33], [64, 64, 96, 96, 80, 80, 12, 0, 0, 0, 3], [64, 31, 96, 62, 80, 47, 11, 0, 0, 0, 3], [64, 98, 96, 129, 80, 114, 11, 0, 0, 0, 3]],
    "ms-widget-width": [[3952326798], [31, 31, 129, 129, 80, 78, 100], [64, 64, 96, 96, 80, 80, 11, 0, 0, 0, 3], [31, 64, 62, 96, 47, 80, 11, 0, 0, 0, 3], [98, 64, 129, 96, 114, 80, 11, 0, 0, 0, 3], [64, 98, 96, 129, 80, 114, 11, 0, 0, 0, 3], [31, 98, 62, 129, 47, 114, 10, 0, 0, 0, 3], [98, 98, 129, 129, 114, 114, 10, 0, 0, 0, 3]],
    "ms-widgets": [[2473275518], [35, 29, 131, 126, 87, 73, 75], [35, 83, 77, 126, 56, 105, 25]],
    "ms-wifi-calling": [[2227387668], [35, 35, 125, 126, 77, 84, 71], [74, 35, 129, 76, 101, 52, 29]],
    "ms-wifi-calling-bar-1": [[1911770088], [35, 35, 125, 126, 77, 84, 96], [95, 64, 108, 78, 102, 71, 4]],
    "ms-wifi-calling-bar-2": [[2216491232], [35, 35, 125, 126, 79, 82, 97], [95, 64, 108, 78, 102, 71, 3]],
    "ms-wifi-calling-bar-3": [[2130615018], [35, 35, 130, 126, 83, 76, 97], [95, 64, 108, 78, 102, 71, 3]],
    "ms-wifi-home": [[2544559848], [26, 31, 134, 134, 84, 86, 100], [112, 83, 134, 134, 123, 104, 18, 0, 0, 0, 3]],
    "ms-wifi-lock": [[3715210750], [21, 40, 139, 126, 77, 73, 84], [98, 83, 129, 126, 114, 108, 16]],
    "ms-wifi-notification": [[2664542268], [40, 31, 134, 131, 81, 84, 97], [97, 83, 114, 97, 106, 89, 3], [69, 117, 91, 129, 80, 122, 6, 0, 0, 0, 3]],
    "ms-wifi-proxy": [[394685966], [21, 40, 139, 126, 77, 73, 83], [98, 88, 134, 126, 114, 109, 17]],
    "ms-wind-power": [[3542071358], [26, 28, 132, 136, 87, 88, 83], [40, 35, 72, 50, 56, 43, 7], [26, 55, 53, 69, 40, 62, 5], [35, 112, 62, 126, 49, 119, 5]],
    "ms-window-sensor": [[3584731134], [35, 35, 115, 126, 75, 80, 96], [122, 35, 134, 69, 128, 52, 4]],
    "ms-workspace-premium": [[2466610614], [40, 31, 120, 136, 80, 88, 87], [61, 51, 99, 91, 80, 73, 13]],
    "ms-workspaces": [[4205563432], [31, 83, 72, 126, 51, 105, 33], [88, 83, 129, 126, 109, 105, 33], [59, 35, 101, 78, 80, 57, 33]],
    "ms-youtube-activity-2": [[1495301170], [31, 45, 129, 117, 75, 78, 91], [102, 88, 134, 121, 118, 105, 9]],
    "ms-youtube-tv": [[204228240], [31, 40, 129, 120, 80, 79, 100], [50, 107, 110, 120, 80, 114, 16, 0, 0, 0, 3], [69, 55, 98, 91, 79, 73, 13, 0, 511, 76, 3]],
    "ms-youtube-video": [[1107862238], [31, 45, 129, 115, 80, 80, 100], [69, 64, 97, 96, 79, 80, 13, 0, 511, 76, 7]],
    "ph-airplane-in-flight": [[155606129], [25, 43, 135, 101, 78, 78, 85], [50, 114, 125, 126, 87, 120, 15]],
    "ph-airplane-landing": [[2655903695], [32, 35, 132, 112, 79, 75, 86], [64, 114, 139, 126, 102, 120, 14]],
    "ph-airplane-takeoff": [[273968917], [25, 43, 135, 112, 78, 76, 85], [28, 114, 103, 126, 66, 120, 15]],
    "ph-airplane-taxiing": [[970366990], [25, 43, 135, 101, 78, 78, 91], [107, 104, 125, 123, 116, 113, 5], [64, 104, 81, 123, 73, 113, 5]],
    "ph-align-bottom": [[4123669313], [43, 32, 78, 112, 60, 72, 48], [82, 50, 117, 112, 100, 81, 36], [35, 114, 125, 126, 80, 120, 16]],
    "ph-align-bottom-simple": [[3431279494], [57, 32, 103, 119, 80, 75, 85], [43, 122, 117, 133, 80, 128, 15]],
    "ph-align-left": [[2587063415], [50, 82, 128, 119, 89, 101, 49], [50, 43, 110, 80, 80, 61, 37], [35, 35, 46, 126, 41, 81, 14]],
    "ph-align-left-simple": [[1662218477], [46, 57, 132, 105, 89, 81, 87], [32, 43, 42, 119, 37, 81, 13]],
    "ph-align-right": [[2767187490], [32, 82, 110, 119, 71, 101, 49], [50, 43, 110, 80, 80, 61, 37], [114, 35, 125, 126, 120, 81, 14]],
    "ph-align-right-simple": [[1666232457], [28, 57, 114, 105, 71, 81, 87], [118, 43, 128, 119, 123, 81, 13]],
    "ph-align-top": [[1344985235], [43, 50, 78, 130, 60, 90, 48], [82, 50, 117, 112, 100, 81, 36], [35, 35, 125, 47, 80, 41, 16]],
    "ph-align-top-simple": [[4133589161], [57, 46, 103, 133, 80, 90, 84], [43, 32, 117, 44, 80, 38, 16]],
    "ph-app-window": [[3180585760], [32, 39, 128, 121, 78, 78, 100], [46, 53, 60, 67, 53, 60, 4, 0, 511, 51, 5], [64, 53, 78, 67, 71, 60, 4, 0, 511, 51, 5]],
    "ph-archive": [[3013825799], [28, 43, 132, 117, 80, 77, 100], [64, 79, 96, 89, 80, 84, 7, 0, 511, 51, 9]],
    "ph-arrow-circle-down": [[1818014187], [32, 32, 128, 128, 80, 81, 100], [61, 57, 99, 103, 80, 84, 22, 0, 511, 51, 6]],
    "ph-arrow-circle-down-left": [[175858956], [32, 32, 128, 128, 79, 81, 100], [61, 61, 99, 99, 77, 83, 23, 0, 511, 51, 9]],
    "ph-arrow-circle-down-right": [[3265291879], [32, 32, 128, 128, 81, 81, 100], [61, 61, 99, 99, 83, 83, 23, 0, 511, 51, 9]],
    "ph-arrow-circle-left": [[3434785255], [32, 32, 128, 128, 79, 80, 100], [57, 61, 103, 99, 76, 80, 22, 0, 511, 51, 6]],
    "ph-arrow-circle-right": [[2161280247], [32, 32, 128, 128, 81, 80, 100], [57, 61, 103, 99, 84, 80, 22, 0, 511, 51, 6]],
    "ph-arrow-circle-up": [[3141263743], [32, 32, 128, 128, 80, 79, 100], [61, 57, 99, 103, 80, 76, 22, 0, 511, 51, 6]],
    "ph-arrow-circle-up-left": [[2185253247], [32, 32, 128, 128, 79, 79, 100], [61, 61, 99, 99, 77, 77, 23, 0, 511, 51, 9]],
    "ph-arrow-circle-up-right": [[1244001075], [32, 32, 128, 128, 81, 79, 100], [61, 61, 99, 99, 83, 77, 23, 0, 511, 51, 9]],
    "ph-arrow-fat-line-down": [[1940515787], [32, 50, 128, 133, 80, 87, 90], [53, 35, 107, 47, 80, 41, 10]],
    "ph-arrow-fat-line-left": [[44497101], [28, 32, 110, 130, 73, 81, 91], [114, 53, 125, 108, 120, 81, 9]],
    "ph-arrow-fat-line-right": [[588982681], [50, 32, 132, 130, 87, 81, 91], [35, 53, 46, 108, 40, 81, 9]],
    "ph-arrow-fat-line-up": [[3930892150], [32, 28, 128, 112, 80, 75, 90], [53, 114, 107, 126, 80, 120, 10]],
    "ph-arrow-fat-lines-down": [[203414883], [32, 64, 128, 133, 80, 93, 79], [53, 35, 107, 47, 80, 41, 11], [53, 50, 107, 62, 80, 56, 11]],
    "ph-arrow-fat-lines-left": [[1084069628], [28, 32, 96, 130, 68, 81, 81], [114, 53, 125, 108, 120, 81, 10], [100, 53, 110, 108, 105, 81, 9]],
    "ph-arrow-fat-lines-right": [[37366251], [64, 32, 132, 130, 92, 81, 81], [35, 53, 46, 108, 40, 81, 10], [50, 53, 60, 108, 55, 81, 9]],
    "ph-arrow-fat-lines-up": [[3878222655], [32, 28, 128, 98, 80, 69, 79], [53, 100, 107, 112, 80, 106, 11], [53, 114, 107, 126, 80, 120, 11]],
    "ph-arrow-line-down": [[1188390114], [43, 32, 117, 112, 80, 80, 71], [35, 114, 125, 126, 80, 120, 29]],
    "ph-arrow-line-down-left": [[472297648], [50, 61, 110, 123, 75, 98, 70], [39, 39, 128, 51, 84, 45, 30]],
    "ph-arrow-line-down-right": [[601438833], [53, 57, 114, 119, 89, 94, 71], [35, 35, 125, 47, 80, 41, 29]],
    "ph-arrow-line-left": [[3619408012], [50, 43, 128, 119, 82, 81, 73], [35, 35, 46, 126, 41, 81, 27]],
    "ph-arrow-line-right": [[3317878641], [32, 43, 110, 119, 78, 81, 73], [114, 35, 125, 126, 120, 81, 27]],
    "ph-arrow-line-up": [[783715644], [43, 50, 117, 130, 80, 82, 72], [35, 35, 125, 47, 80, 41, 28]],
    "ph-arrow-line-up-left": [[2421614872], [50, 39, 110, 101, 74, 64, 70], [39, 111, 128, 123, 84, 117, 30]],
    "ph-arrow-line-up-right": [[1776415216], [53, 43, 114, 105, 89, 68, 71], [35, 114, 125, 126, 80, 120, 29]],
    "ph-arrow-square-down": [[129441105], [35, 35, 125, 125, 80, 81, 100], [61, 57, 99, 103, 80, 84, 18, 0, 511, 51, 9]],
    "ph-arrow-square-down-left": [[264247486], [35, 35, 125, 125, 79, 81, 100], [61, 61, 99, 99, 77, 83, 19, 0, 511, 51, 9]],
    "ph-arrow-square-down-right": [[3787339470], [35, 35, 125, 125, 81, 81, 100], [61, 61, 99, 99, 83, 83, 19, 0, 511, 51, 9]],
    "ph-arrow-square-left": [[2220883718], [35, 35, 125, 125, 79, 80, 100], [57, 61, 103, 99, 76, 80, 18, 0, 511, 51, 9]],
    "ph-arrow-square-right": [[2244506294], [35, 35, 125, 125, 81, 80, 100], [57, 61, 103, 99, 84, 80, 18, 0, 511, 51, 9]],
    "ph-arrow-square-up": [[3905127746], [35, 35, 125, 125, 80, 79, 100], [61, 57, 99, 103, 80, 76, 18, 0, 511, 51, 9]],
    "ph-arrow-square-up-left": [[233156175], [35, 35, 125, 125, 79, 79, 100], [61, 61, 99, 99, 77, 77, 19, 0, 511, 51, 9]],
    "ph-arrow-square-up-right": [[3009999630], [35, 35, 125, 125, 81, 79, 100], [61, 61, 99, 99, 83, 77, 19, 0, 511, 51, 9]],
    "ph-article": [[899495126], [32, 39, 128, 121, 80, 80, 100], [53, 75, 107, 85, 80, 80, 11, 0, 511, 51, 5], [53, 61, 107, 71, 80, 66, 11, 0, 511, 51, 5], [53, 89, 107, 99, 80, 94, 11, 0, 511, 51, 5]],
    "ph-asclepius": [[3849989301], [50, 28, 121, 133, 86, 80, 77], [32, 39, 71, 69, 51, 53, 23]],
    "ph-atom": [[1749406652], [35, 35, 125, 125, 80, 80, 100], [73, 73, 87, 87, 80, 80, 3, 0, 511, 51, 4]],
    "ph-baby": [[3293147283], [32, 32, 128, 128, 80, 79, 100], [57, 73, 71, 87, 64, 80, 4, 0, 511, 51, 7], [89, 73, 103, 87, 96, 80, 4, 0, 511, 51, 7]],
    "ph-baby-carriage": [[2544192349], [25, 35, 132, 112, 88, 78, 92], [53, 114, 71, 133, 62, 124, 4], [100, 114, 117, 133, 109, 124, 4]],
    "ph-backpack": [[4205031496], [39, 25, 121, 128, 80, 83, 100], [64, 53, 96, 71, 80, 62, 4, 0, 511, 51, 4]],
    "ph-backspace": [[1773202432], [25, 39, 128, 121, 82, 80, 100], [68, 64, 99, 96, 84, 80, 19, 0, 511, 51, 9]],
    "ph-bank": [[3642193909], [28, 32, 132, 108, 80, 75, 83], [25, 111, 135, 123, 80, 117, 17]],
    "ph-barn": [[2903588113], [25, 28, 135, 117, 80, 83, 100], [68, 57, 92, 67, 80, 62, 4, 0, 511, 0, 5]],
    "ph-basket": [[3790122745], [28, 28, 132, 121, 80, 81, 100], [51, 71, 64, 107, 58, 89, 7, 0, 511, 51, 5], [96, 71, 109, 107, 102, 89, 7, 0, 511, 51, 5], [75, 71, 85, 107, 80, 89, 7, 0, 511, 51, 5]],
    "ph-battery-charging": [[1987570917], [25, 46, 125, 115, 75, 81, 96], [129, 61, 139, 101, 134, 81, 4], [62, 61, 87, 99, 75, 80, 14, 0, 511, 51, 6]],
    "ph-battery-charging-vertical": [[1451787159], [46, 35, 114, 137, 80, 86, 95], [61, 21, 99, 33, 80, 27, 5], [68, 64, 92, 103, 80, 84, 14, 0, 511, 51, 9]],
    "ph-battery-full": [[1706626428], [25, 46, 125, 115, 75, 81, 96], [129, 61, 139, 101, 134, 81, 4]],
    "ph-battery-high": [[58508528], [25, 46, 125, 115, 75, 81, 96], [129, 61, 139, 101, 134, 81, 4]],
    "ph-battery-low": [[1122033926], [25, 46, 125, 115, 75, 81, 96], [129, 61, 139, 101, 134, 81, 4]],
    "ph-battery-medium": [[1990280371], [25, 46, 125, 115, 75, 81, 96], [129, 61, 139, 101, 134, 81, 4]],
    "ph-battery-plus": [[3572624992], [25, 46, 125, 115, 75, 81, 96], [129, 61, 139, 101, 134, 81, 4], [57, 62, 92, 98, 75, 80, 15, 0, 511, 51, 7]],
    "ph-battery-plus-vertical": [[18071453], [46, 35, 114, 137, 80, 86, 95], [61, 21, 99, 33, 80, 27, 5], [62, 68, 98, 103, 80, 85, 15, 0, 511, 51, 7]],
    "ph-battery-vertical-high": [[112950029], [46, 35, 114, 137, 80, 86, 95], [61, 21, 99, 33, 80, 27, 5]],
    "ph-battery-vertical-low": [[716081051], [46, 35, 114, 137, 80, 86, 95], [61, 21, 99, 33, 80, 27, 5]],
    "ph-battery-vertical-medium": [[3602664533], [46, 35, 114, 137, 80, 86, 95], [61, 21, 99, 33, 80, 27, 5]],
    "ph-battery-warning": [[4241194791], [25, 46, 125, 115, 75, 81, 96], [129, 61, 139, 101, 134, 81, 4]],
    "ph-battery-warning-vertical": [[1186380940], [46, 35, 114, 137, 80, 86, 95], [61, 21, 99, 33, 80, 27, 5], [75, 61, 85, 89, 80, 75, 7, 0, 511, 51, 5], [73, 93, 87, 107, 80, 100, 4, 0, 511, 51, 5]],
    "ph-beer-stein": [[3558284212], [39, 28, 132, 125, 83, 80, 100], [82, 64, 92, 110, 87, 87, 9, 0, 511, 51, 5], [61, 64, 71, 110, 66, 87, 9, 0, 511, 51, 5]],
    "ph-bell-simple": [[2912088140], [35, 32, 125, 115, 80, 78, 94], [61, 118, 99, 130, 80, 124, 6]],
    "ph-bell-simple-ringing": [[82554100], [33, 28, 126, 115, 80, 76, 94], [61, 118, 99, 130, 80, 124, 6]],
    "ph-bell-simple-slash": [[798491461], [35, 32, 125, 126, 80, 78, 94], [61, 118, 99, 130, 80, 124, 6]],
    "ph-bell-simple-z": [[2423706828], [35, 32, 125, 115, 80, 78, 94], [61, 118, 99, 130, 80, 124, 6], [68, 61, 92, 92, 80, 77, 16, 0, 511, 51, 9]],
    "ph-bell-z": [[1572647095], [35, 32, 125, 128, 80, 83, 100], [68, 61, 92, 92, 80, 77, 16, 0, 511, 51, 9]],
    "ph-bird": [[2287378990], [25, 28, 132, 125, 79, 83, 100], [89, 46, 103, 60, 96, 53, 4, 0, 511, 51, 3]],
    "ph-blueprint": [[3486495587], [28, 35, 132, 117, 78, 79, 100], [64, 61, 114, 99, 89, 80, 26, 0, 511, 51, 6]],
    "ph-bluetooth-connected": [[3507783202], [46, 32, 114, 130, 84, 81, 92], [107, 73, 121, 89, 114, 81, 4], [43, 73, 56, 89, 50, 81, 4]],
    "ph-bluetooth-x": [[2884330124], [39, 32, 107, 130, 75, 82, 81], [100, 43, 132, 76, 116, 59, 19]],
    "ph-bowl-steam": [[1978824586], [32, 71, 128, 130, 80, 97, 81], [71, 32, 89, 69, 80, 50, 7], [53, 32, 71, 69, 62, 50, 6], [89, 32, 107, 69, 98, 50, 6]],
    "ph-bowling-ball": [[2610097426], [32, 32, 128, 128, 82, 79, 100], [93, 75, 107, 89, 100, 82, 4, 0, 511, 51, 5]],
    "ph-box-arrow-down": [[2109386583], [35, 35, 125, 125, 80, 79, 100], [61, 64, 99, 110, 80, 91, 17, 0, 511, 51, 5]],
    "ph-box-arrow-up": [[3928235340], [35, 35, 125, 125, 80, 78, 100], [61, 64, 99, 110, 80, 83, 16, 0, 511, 51, 5]],
    "ph-boxing-glove": [[4052311517], [32, 28, 125, 128, 81, 83, 100], [64, 89, 103, 114, 84, 102, 18, 0, 511, 51, 5]],
    "ph-briefcase": [[1371004482], [32, 32, 128, 123, 80, 86, 96], [68, 68, 92, 80, 80, 74, 4]],
    "ph-broadcast": [[1440073301], [25, 40, 135, 122, 75, 81, 87], [99, 53, 117, 108, 109, 81, 13]],
    "ph-bug": [[576767501], [25, 32, 135, 130, 80, 87, 96], [61, 57, 74, 72, 67, 65, 2], [86, 57, 99, 72, 93, 65, 2]],
    "ph-bug-droid": [[4177652108], [39, 32, 121, 133, 80, 88, 95], [61, 57, 74, 72, 67, 65, 2], [86, 57, 99, 72, 93, 65, 2]],
    "ph-building-apartment": [[2902692042], [25, 35, 135, 125, 81, 85, 100], [71, 50, 89, 60, 80, 55, 3, 0, 511, 51, 5], [71, 79, 89, 89, 80, 84, 3, 0, 511, 51, 5], [46, 93, 63, 103, 55, 98, 3, 0, 511, 51, 5], [97, 93, 114, 103, 105, 98, 3, 0, 511, 51, 5], [97, 64, 114, 74, 105, 69, 3, 0, 511, 51, 5], [71, 64, 89, 74, 80, 69, 3, 0, 511, 51, 5], [46, 79, 63, 89, 55, 84, 3, 0, 511, 51, 5], [97, 79, 114, 89, 105, 84, 3, 0, 511, 51, 5]],
    "ph-building-office": [[3161856983], [28, 35, 139, 125, 82, 84, 100], [53, 53, 71, 63, 62, 58, 3, 0, 511, 51, 5], [53, 71, 71, 81, 62, 76, 3, 0, 511, 51, 5], [75, 53, 92, 63, 84, 58, 3, 0, 511, 51, 5], [75, 71, 92, 81, 84, 76, 3, 0, 511, 51, 5]],
    "ph-buildings": [[434469379], [25, 28, 135, 125, 78, 87, 100], [62, 66, 76, 87, 69, 76, 3, 0, 511, 51, 3], [62, 91, 76, 112, 69, 102, 3, 0, 511, 51, 3]],
    "ph-bus": [[3572020595], [39, 35, 121, 126, 80, 79, 96], [125, 53, 135, 76, 130, 65, 2], [25, 53, 35, 76, 30, 65, 2], [57, 82, 71, 96, 64, 89, 3, 0, 511, 0, 5], [89, 82, 103, 96, 96, 89, 3, 0, 511, 0, 5]],
    "ph-calculator": [[3021417373], [39, 32, 121, 128, 80, 78, 100], [53, 46, 107, 78, 80, 62, 25, 0, 511, 0, 5], [55, 82, 69, 96, 62, 89, 3, 0, 511, 0, 5], [73, 82, 87, 96, 80, 89, 3, 0, 511, 0, 5], [91, 82, 105, 96, 98, 89, 3, 0, 511, 0, 5], [55, 100, 69, 114, 62, 107, 3, 0, 511, 0, 5], [73, 100, 87, 114, 80, 107, 3, 0, 511, 0, 5], [91, 100, 105, 114, 98, 107, 3, 0, 511, 0, 5]],
    "ph-calendar": [[350782082], [35, 28, 125, 125, 80, 78, 100], [79, 71, 103, 110, 92, 92, 12, 0, 511, 0, 5], [57, 71, 74, 110, 68, 89, 8, 0, 511, 0, 5]],
    "ph-calendar-check": [[3874150440], [35, 28, 125, 125, 80, 77, 100], [59, 75, 101, 107, 80, 92, 11, 0, 511, 0, 8]],
    "ph-calendar-dot": [[436748855], [35, 28, 125, 125, 80, 76, 100], [71, 82, 89, 99, 80, 91, 5, 0, 511, 0, 9]],
    "ph-calendar-dots": [[3971118518], [35, 28, 125, 125, 81, 77, 100], [73, 75, 87, 89, 80, 82, 3, 0, 511, 0, 5], [53, 93, 67, 107, 60, 100, 3, 0, 511, 0, 7], [73, 93, 87, 107, 80, 100, 3, 0, 511, 0, 5], [93, 93, 107, 107, 100, 100, 3, 0, 511, 0, 5], [93, 75, 107, 89, 100, 82, 3, 0, 511, 0, 5]],
    "ph-calendar-heart": [[105500556], [35, 28, 125, 125, 80, 78, 100], [53, 61, 107, 107, 80, 81, 27, 0, 511, 0, 6]],
    "ph-calendar-minus": [[749938525], [35, 28, 125, 125, 80, 76, 100], [64, 86, 96, 96, 80, 91, 6, 0, 511, 0, 9]],
    "ph-calendar-plus": [[1547787942], [35, 28, 125, 125, 80, 76, 100], [64, 75, 96, 107, 80, 91, 10, 0, 511, 0, 8]],
    "ph-calendar-x": [[405716243], [35, 28, 125, 125, 80, 77, 100], [64, 75, 96, 107, 80, 91, 14, 0, 511, 0, 8]],
    "ph-call-bell": [[1493465684], [28, 32, 132, 108, 80, 79, 83], [28, 111, 132, 123, 80, 117, 17]],
    "ph-camera-plus": [[2447892495], [32, 35, 128, 121, 80, 81, 100], [61, 64, 99, 103, 80, 84, 17, 0, 511, 51, 9]],
    "ph-car-battery": [[1107411621], [28, 39, 132, 114, 81, 77, 100], [86, 71, 110, 96, 98, 84, 8, 0, 511, 51, 9], [50, 79, 74, 89, 62, 84, 5, 0, 511, 51, 9]],
    "ph-cards-three": [[1986252406], [35, 61, 125, 123, 80, 92, 80], [43, 46, 117, 58, 80, 52, 11], [50, 32, 110, 44, 80, 38, 9]],
    "ph-caret-circle-down": [[4081775745], [32, 32, 128, 128, 80, 80, 100], [57, 68, 103, 96, 80, 81, 18, 0, 511, 51, 8]],
    "ph-caret-circle-left": [[3717355551], [32, 32, 128, 128, 80, 80, 100], [64, 57, 92, 103, 79, 80, 17, 0, 511, 51, 8]],
    "ph-caret-circle-right": [[1611473697], [32, 32, 128, 128, 80, 80, 100], [68, 57, 96, 103, 81, 80, 17, 0, 511, 51, 8]],
    "ph-caret-circle-up": [[3884445785], [32, 32, 128, 128, 80, 80, 100], [57, 64, 103, 92, 80, 79, 17, 0, 511, 51, 8]],
    "ph-caret-line-down": [[3887303018], [39, 50, 121, 98, 80, 67, 75], [39, 104, 121, 115, 80, 110, 25]],
    "ph-caret-line-left": [[3890704986], [68, 39, 114, 123, 97, 81, 77], [50, 39, 60, 123, 55, 81, 23]],
    "ph-caret-line-right": [[4065610351], [46, 39, 92, 123, 63, 81, 77], [100, 39, 110, 123, 105, 81, 23]],
    "ph-caret-line-up": [[3340483796], [39, 68, 121, 115, 80, 98, 74], [39, 50, 121, 62, 80, 56, 26]],
    "ph-caret-up-down": [[1037109432], [53, 32, 107, 65, 80, 52, 51], [53, 97, 107, 130, 80, 109, 49]],
    "ph-cash-register": [[1715309738], [28, 32, 132, 117, 79, 80, 100], [71, 75, 89, 85, 80, 80, 3, 0, 511, 51, 5], [71, 61, 89, 71, 80, 66, 3, 0, 511, 51, 5], [50, 61, 67, 71, 59, 66, 3, 0, 511, 51, 3], [93, 61, 110, 71, 102, 66, 3, 0, 511, 51, 3], [50, 75, 67, 85, 59, 80, 3, 0, 511, 51, 5], [93, 75, 110, 85, 102, 80, 3, 0, 511, 51, 5]],
    "ph-cat": [[76492980], [32, 35, 128, 128, 80, 78, 100], [53, 79, 67, 92, 60, 85, 3, 0, 511, 51, 6], [93, 79, 107, 92, 100, 85, 3, 0, 511, 51, 6]],
    "ph-champagne": [[1884590637], [53, 25, 99, 137, 76, 77, 89], [114, 39, 128, 54, 121, 47, 4], [104, 25, 117, 40, 111, 32, 4], [104, 61, 117, 76, 111, 68, 4]],
    "ph-charging-station": [[1489906841], [32, 35, 135, 125, 86, 82, 100], [61, 57, 85, 103, 73, 80, 13, 0, 511, 51, 9]],
    "ph-chat-centered-dots": [[3267416949], [32, 39, 128, 128, 80, 79, 100], [73, 70, 87, 83, 80, 76, 4, 0, 511, 51, 7], [53, 70, 67, 83, 60, 76, 4, 0, 511, 51, 7], [93, 70, 107, 83, 100, 76, 4, 0, 511, 51, 7]],
    "ph-chat-centered-text": [[3168755410], [32, 39, 128, 128, 80, 79, 100], [61, 64, 99, 74, 80, 69, 9, 0, 511, 51, 6], [61, 79, 99, 89, 80, 84, 9, 0, 511, 51, 6]],
    "ph-chat-circle-dots": [[1358526517], [32, 32, 128, 128, 77, 83, 100], [53, 73, 67, 87, 60, 80, 4, 0, 511, 51, 7], [73, 73, 87, 87, 80, 80, 4, 0, 511, 51, 7], [93, 73, 107, 87, 100, 80, 4, 0, 511, 51, 7]],
    "ph-chat-circle-text": [[2092845591], [32, 32, 128, 128, 78, 82, 100], [61, 68, 99, 78, 80, 73, 9, 0, 511, 51, 5], [61, 82, 99, 92, 80, 87, 9, 0, 511, 51, 5]],
    "ph-chat-dots": [[1024429424], [32, 43, 128, 132, 78, 83, 100], [53, 73, 67, 87, 60, 80, 4, 0, 511, 51, 7], [73, 73, 87, 87, 80, 80, 4, 0, 511, 51, 7], [93, 73, 107, 87, 100, 80, 4, 0, 511, 51, 7]],
    "ph-chat-teardrop-dots": [[4032124342], [35, 32, 128, 125, 79, 81, 100], [75, 73, 89, 87, 82, 80, 4, 0, 511, 51, 7], [55, 73, 69, 87, 62, 80, 4, 0, 511, 51, 7], [95, 73, 108, 87, 102, 80, 4, 0, 511, 51, 7]],
    "ph-chat-teardrop-text": [[3810518663], [35, 32, 128, 125, 79, 81, 100], [61, 68, 101, 78, 81, 73, 10, 0, 511, 51, 5], [61, 82, 101, 92, 81, 87, 10, 0, 511, 51, 5]],
    "ph-chat-text": [[481854746], [32, 43, 128, 132, 78, 83, 100], [61, 68, 99, 78, 80, 73, 9, 0, 511, 51, 5], [61, 82, 99, 92, 80, 87, 9, 0, 511, 51, 5]],
    "ph-check-circle": [[2652250287], [32, 32, 128, 128, 80, 81, 100], [57, 64, 103, 99, 80, 83, 18, 0, 511, 51, 6]],
    "ph-check-square": [[1115953081], [35, 35, 125, 125, 80, 80, 100], [57, 64, 103, 99, 80, 83, 15, 0, 511, 51, 9]],
    "ph-cheers": [[3309586816], [35, 28, 125, 135, 80, 80, 89], [35, 28, 53, 44, 44, 36, 3], [104, 32, 121, 47, 112, 39, 3], [28, 46, 46, 58, 37, 52, 3], [111, 50, 128, 62, 120, 56, 3]],
    "ph-cigarette": [[686922233], [28, 79, 132, 112, 76, 96, 74], [107, 28, 125, 76, 116, 52, 13], [89, 28, 107, 76, 98, 52, 13]],
    "ph-cigarette-slash": [[43794984], [28, 35, 132, 126, 74, 90, 78], [107, 28, 125, 76, 116, 52, 11], [89, 28, 107, 76, 98, 52, 11]],
    "ph-circle-wavy-check": [[2036078619], [28, 28, 132, 132, 80, 81, 100], [55, 64, 105, 99, 80, 83, 17, 0, 511, 51, 6]],
    "ph-circle-wavy-question": [[3790774639], [28, 28, 132, 132, 80, 79, 100], [62, 53, 98, 92, 82, 70, 18, 0, 511, 51, 5], [73, 97, 87, 110, 80, 103, 4, 0, 511, 51, 4]],
    "ph-circle-wavy-warning": [[1263992951], [28, 28, 132, 132, 80, 80, 100], [75, 53, 85, 89, 80, 71, 9, 0, 511, 51, 5], [73, 93, 87, 107, 80, 100, 4, 0, 511, 51, 5]],
    "ph-circles-four": [[3985087140], [39, 82, 78, 123, 58, 102, 25], [82, 82, 121, 123, 102, 102, 25], [39, 39, 78, 80, 58, 59, 25], [82, 39, 121, 80, 102, 59, 25], [39, 82, 78, 121, 58, 102, 25, 0, 0, 0, 5]],
    "ph-circles-three": [[1393161736], [59, 35, 101, 80, 80, 57, 33], [86, 79, 128, 123, 107, 101, 33], [32, 79, 74, 123, 53, 101, 33]],
    "ph-circles-three-plus": [[2519718234], [39, 82, 78, 123, 58, 102, 29], [39, 39, 78, 80, 58, 59, 29], [82, 39, 121, 80, 102, 59, 29], [82, 82, 121, 123, 102, 102, 14], [39, 82, 78, 121, 58, 102, 27, 0, 0, 0, 5]],
    "ph-city": [[2832057110], [25, 35, 135, 125, 77, 88, 100], [46, 50, 56, 67, 51, 58, 3, 0, 511, 51, 5], [46, 93, 56, 110, 51, 102, 3, 0, 511, 51, 5], [104, 93, 114, 110, 109, 102, 3, 0, 511, 51, 5], [46, 71, 56, 89, 51, 80, 3, 0, 511, 51, 5], [104, 71, 114, 89, 109, 80, 3, 0, 511, 51, 5], [75, 93, 85, 110, 80, 102, 3, 0, 511, 0, 5]],
    "ph-clipboard-text": [[1157115106], [39, 28, 121, 128, 80, 77, 100], [61, 86, 99, 96, 80, 91, 8, 0, 511, 51, 6], [61, 71, 99, 81, 80, 76, 8, 0, 511, 51, 6]],
    "ph-closed-captioning": [[1433470116], [28, 43, 132, 117, 80, 80, 100], [46, 61, 78, 99, 61, 80, 15, 0, 511, 51, 5], [82, 61, 114, 99, 97, 80, 15, 0, 511, 51, 5]],
    "ph-cloud-check": [[3920680254], [25, 39, 135, 121, 82, 83, 100], [71, 68, 114, 99, 93, 84, 15, 0, 511, 51, 3]],
    "ph-cloud-fog": [[2422417156], [32, 32, 128, 105, 82, 72, 87], [64, 122, 99, 133, 82, 128, 5], [50, 107, 81, 119, 66, 113, 5], [89, 107, 110, 119, 100, 113, 3]],
    "ph-cloud-snow": [[1706376398], [32, 28, 128, 101, 82, 68, 89], [89, 104, 103, 119, 96, 111, 2], [46, 122, 60, 137, 53, 129, 2], [86, 122, 99, 137, 93, 129, 2], [50, 104, 63, 119, 57, 111, 2], [68, 111, 81, 126, 75, 119, 2]],
    "ph-cloud-warning": [[2998561960], [25, 39, 135, 121, 82, 83, 100], [89, 57, 99, 85, 94, 71, 7, 0, 511, 51, 5], [88, 89, 101, 103, 94, 96, 4, 0, 511, 51, 5]],
    "ph-cloud-x": [[2707508949], [25, 39, 135, 121, 83, 83, 100], [79, 68, 110, 99, 94, 84, 18, 0, 511, 51, 5]],
    "ph-coffee": [[3461258818], [32, 57, 135, 126, 80, 90, 92], [57, 28, 67, 54, 62, 41, 3], [86, 28, 96, 54, 91, 41, 3], [71, 28, 81, 54, 76, 41, 3]],
    "ph-columns": [[1624477592], [43, 35, 78, 126, 60, 81, 50], [82, 35, 117, 126, 100, 81, 50]],
    "ph-columns-plus-left": [[1986658735], [93, 35, 121, 126, 107, 81, 46], [61, 35, 89, 126, 75, 81, 45], [25, 64, 56, 98, 40, 81, 9]],
    "ph-columns-plus-right": [[3747785219], [39, 35, 67, 126, 53, 81, 46], [71, 35, 99, 126, 85, 81, 45], [104, 64, 135, 98, 120, 81, 9]],
    "ph-confetti": [[643923321], [35, 28, 125, 126, 78, 83, 88], [114, 50, 135, 65, 125, 58, 4], [114, 68, 132, 87, 123, 77, 4], [82, 25, 92, 47, 87, 36, 4]],
    "ph-cookie": [[2907660768], [32, 32, 128, 128, 77, 83, 100], [53, 64, 67, 78, 60, 71, 4, 0, 511, 51, 5], [57, 89, 71, 103, 64, 96, 4, 0, 511, 51, 5], [75, 71, 89, 85, 82, 78, 4, 0, 511, 51, 7], [86, 93, 99, 107, 93, 100, 4, 0, 511, 51, 4]],
    "ph-cooking-pot": [[3554242632], [21, 53, 139, 123, 80, 87, 92], [75, 25, 85, 51, 80, 38, 3], [61, 25, 71, 51, 66, 38, 3], [89, 25, 99, 51, 94, 38, 3]],
    "ph-cow": [[2224923470], [25, 28, 135, 128, 80, 81, 100], [61, 71, 74, 85, 67, 78, 3, 0, 511, 0, 5], [86, 71, 99, 85, 93, 78, 3, 0, 511, 0, 5]],
    "ph-credit-card": [[1962329811], [28, 43, 132, 117, 81, 79, 100], [93, 93, 117, 103, 105, 98, 5, 0, 511, 51, 5], [71, 93, 89, 103, 80, 98, 3, 0, 511, 51, 5]],
    "ph-cricket": [[907384088], [35, 32, 135, 133, 88, 80, 89], [35, 35, 63, 65, 49, 50, 11]],
    "ph-crosshair": [[2790051867], [28, 28, 132, 133, 80, 81, 71], [61, 61, 99, 101, 80, 81, 29]],
    "ph-cursor-click": [[2460584774], [35, 25, 125, 126, 79, 79, 93], [25, 75, 42, 90, 33, 83, 3], [75, 25, 89, 44, 82, 34, 3], [25, 61, 38, 72, 32, 67, 2], [61, 25, 71, 38, 66, 32, 3, 0, 0, 0, 3]],
    "ph-desktop-tower": [[4241756253], [25, 35, 135, 125, 87, 82, 100], [102, 97, 116, 110, 109, 103, 3, 0, 511, 51, 5]],
    "ph-device-mobile-camera": [[3797623778], [46, 28, 114, 132, 80, 79, 100], [73, 43, 87, 56, 80, 50, 4, 0, 511, 51, 6]],
    "ph-device-mobile-speaker": [[3864204881], [46, 28, 114, 132, 80, 77, 100], [61, 43, 99, 53, 80, 48, 11, 0, 511, 51, 5]],
    "ph-device-tablet-camera": [[624951811], [39, 32, 121, 128, 80, 79, 100], [73, 46, 87, 60, 80, 53, 4, 0, 511, 51, 5]],
    "ph-device-tablet-speaker": [[4246060496], [39, 32, 121, 128, 80, 77, 100], [61, 46, 99, 56, 80, 51, 10, 0, 511, 51, 5]],
    "ph-devices": [[4027242605], [28, 39, 135, 123, 76, 76, 94], [57, 111, 85, 123, 71, 117, 4], [104, 68, 121, 80, 112, 74, 2]],
    "ph-dice-five": [[3028009580], [35, 35, 125, 125, 80, 80, 100], [57, 89, 71, 103, 64, 96, 4, 0, 511, 51, 5], [89, 57, 103, 71, 96, 64, 4, 0, 511, 51, 5], [89, 89, 103, 103, 96, 96, 4, 0, 511, 51, 5], [57, 57, 71, 71, 64, 64, 3, 0, 511, 51, 5], [73, 73, 87, 87, 80, 80, 3, 0, 511, 51, 5]],
    "ph-dice-four": [[1345145645], [35, 35, 125, 125, 80, 80, 100], [61, 61, 74, 74, 68, 68, 4, 0, 511, 51, 9], [86, 61, 99, 74, 93, 68, 4, 0, 511, 51, 9], [61, 86, 74, 99, 68, 93, 4, 0, 511, 51, 9], [86, 86, 99, 99, 93, 93, 4, 0, 511, 51, 9]],
    "ph-dice-one": [[1399268513], [35, 35, 125, 125, 80, 80, 100], [73, 73, 87, 87, 80, 80, 4, 0, 511, 51, 9]],
    "ph-dice-six": [[553253526], [35, 35, 125, 125, 80, 80, 100], [57, 73, 71, 87, 64, 80, 3, 0, 511, 51, 7], [89, 73, 103, 87, 96, 80, 3, 0, 511, 51, 7], [57, 53, 71, 67, 64, 60, 3, 0, 511, 51, 7], [89, 53, 103, 67, 96, 60, 3, 0, 511, 51, 7], [57, 93, 71, 107, 64, 100, 3, 0, 511, 51, 7], [89, 93, 103, 107, 96, 100, 3, 0, 511, 51, 7]],
    "ph-dice-three": [[1978146963], [35, 35, 125, 125, 80, 80, 100], [89, 89, 103, 103, 96, 96, 4, 0, 511, 51, 5], [57, 57, 71, 71, 64, 64, 4, 0, 511, 51, 5], [73, 73, 87, 87, 80, 80, 4, 0, 511, 51, 5]],
    "ph-dice-two": [[3922241210], [35, 35, 125, 125, 80, 80, 100], [64, 64, 78, 78, 71, 71, 4, 0, 511, 51, 7], [82, 82, 96, 96, 89, 89, 4, 0, 511, 51, 7]],
    "ph-disco-ball": [[3265026625], [32, 25, 121, 133, 77, 85, 94], [114, 50, 139, 76, 127, 63, 6]],
    "ph-dog": [[1153996452], [28, 32, 132, 125, 80, 77, 100], [57, 79, 71, 92, 64, 85, 3, 0, 0, 51, 5], [89, 79, 103, 92, 96, 85, 3, 0, 0, 51, 5]],
    "ph-door": [[2698989679], [28, 32, 132, 128, 81, 84, 100], [82, 71, 103, 93, 93, 82, 4, 0, 511, 51, 5]],
    "ph-door-open": [[1239987979], [28, 32, 132, 130, 86, 84, 96], [75, 75, 92, 90, 84, 82, 4]],
    "ph-dots-six": [[327054924], [43, 57, 117, 103, 80, 80, 100], [70, 86, 90, 106, 80, 96, 17, 0, 511, 51, 9], [39, 53, 60, 75, 49, 64, 16, 0, 511, 51, 7], [100, 53, 121, 75, 111, 64, 16, 0, 511, 51, 7], [39, 85, 60, 107, 49, 96, 16, 0, 511, 51, 7], [100, 85, 121, 107, 111, 96, 16, 0, 511, 51, 7]],
    "ph-dots-six-vertical": [[1600443140], [57, 43, 103, 117, 80, 80, 100], [86, 70, 106, 90, 96, 80, 17, 0, 511, 51, 9], [53, 39, 75, 60, 64, 49, 16, 0, 511, 51, 7], [85, 39, 107, 60, 96, 49, 16, 0, 511, 51, 7], [53, 100, 75, 121, 64, 111, 16, 0, 511, 51, 7], [85, 100, 107, 121, 96, 111, 16, 0, 511, 51, 7]],
    "ph-dots-three": [[581544203], [43, 73, 117, 87, 80, 80, 100], [43, 73, 56, 87, 50, 80, 33, 0, 511, 51, 9], [104, 73, 117, 87, 111, 80, 33, 0, 511, 51, 9]],
    "ph-dots-three-circle": [[3765027416], [32, 32, 128, 128, 80, 80, 100], [53, 73, 67, 87, 60, 80, 4, 0, 511, 51, 7], [73, 73, 87, 87, 80, 80, 4, 0, 511, 51, 7], [93, 73, 107, 87, 100, 80, 4, 0, 511, 51, 7]],
    "ph-dots-three-circle-vertical": [[2581562440], [32, 32, 128, 128, 80, 80, 100], [73, 53, 87, 67, 80, 60, 4, 0, 511, 51, 7], [73, 73, 87, 87, 80, 80, 4, 0, 511, 51, 7], [73, 93, 87, 107, 80, 100, 4, 0, 511, 51, 7]],
    "ph-dots-three-outline": [[1821682913], [28, 64, 60, 96, 44, 80, 33], [100, 64, 132, 96, 116, 80, 33], [64, 64, 96, 96, 80, 80, 33]],
    "ph-dots-three-outline-vertical": [[808846758], [64, 28, 96, 60, 80, 44, 33], [64, 100, 96, 132, 80, 116, 33], [64, 64, 96, 96, 80, 80, 33]],
    "ph-dots-three-vertical": [[146953660], [73, 43, 87, 117, 80, 80, 100], [73, 43, 87, 56, 80, 50, 33, 0, 511, 51, 9], [73, 104, 87, 117, 80, 111, 33, 0, 511, 51, 9]],
    "ph-download": [[521025956], [28, 28, 132, 121, 81, 88, 100], [100, 91, 114, 105, 107, 98, 4, 0, 511, 51, 7]],
    "ph-dresser": [[1488047156], [39, 32, 121, 128, 80, 80, 100], [71, 75, 89, 85, 80, 80, 3, 0, 511, 51, 5]],
    "ph-eject": [[1147004157], [35, 32, 125, 87, 80, 66, 58], [35, 89, 125, 117, 80, 103, 42]],
    "ph-eject-simple": [[1730683421], [32, 32, 128, 98, 80, 73, 81], [32, 107, 128, 119, 80, 113, 19]],
    "ph-equalizer": [[1901918802], [28, 46, 132, 114, 83, 86, 100], [64, 75, 96, 85, 80, 80, 8, 0, 0, 51, 5]],
    "ph-escalator-down": [[1914891257], [28, 39, 132, 123, 80, 81, 89], [97, 39, 128, 76, 112, 60, 11]],
    "ph-escalator-up": [[3648869998], [28, 39, 132, 123, 80, 81, 89], [97, 86, 128, 123, 112, 102, 11]],
    "ph-face-mask": [[1468152299], [21, 35, 139, 121, 80, 77, 100], [57, 79, 103, 89, 80, 84, 10, 0, 511, 51, 6], [57, 64, 103, 74, 80, 69, 10, 0, 511, 51, 6]],
    "ph-factory": [[1143781238], [28, 28, 132, 125, 83, 87, 100], [53, 97, 76, 107, 65, 102, 4, 0, 511, 51, 8], [84, 97, 107, 107, 95, 102, 4, 0, 511, 51, 8]],
    "ph-file-arrow-down": [[1049722114], [39, 32, 121, 128, 80, 82, 100], [64, 71, 96, 110, 80, 94, 16, 0, 511, 0, 5]],
    "ph-file-arrow-up": [[2973377477], [39, 32, 121, 128, 80, 81, 100], [64, 71, 96, 110, 80, 88, 16, 0, 511, 0, 5]],
    "ph-file-audio": [[1888532400], [39, 32, 121, 130, 78, 79, 91], [75, 86, 92, 123, 84, 104, 9]],
    "ph-file-c": [[1648028544], [39, 32, 121, 130, 85, 77, 91], [35, 86, 63, 123, 49, 104, 9]],
    "ph-file-c-sharp": [[2297631896], [39, 32, 121, 130, 81, 63, 71], [68, 82, 107, 123, 87, 102, 19], [35, 86, 63, 123, 49, 104, 11]],
    "ph-file-code": [[3915473504], [39, 32, 121, 128, 80, 82, 100], [53, 75, 74, 107, 65, 91, 9, 0, 511, 0, 5], [86, 75, 107, 107, 95, 91, 9, 0, 511, 0, 5]],
    "ph-file-cpp": [[955888825], [39, 32, 121, 80, 77, 58, 71], [35, 86, 63, 123, 49, 104, 12], [97, 89, 125, 119, 111, 104, 8], [66, 89, 94, 119, 80, 104, 8]],
    "ph-file-css": [[2670936026], [39, 32, 121, 80, 77, 58, 65], [95, 86, 121, 123, 108, 104, 12], [66, 86, 92, 123, 79, 104, 12], [35, 86, 64, 123, 49, 104, 11]],
    "ph-file-csv": [[3465492057], [39, 32, 121, 80, 77, 58, 66], [66, 86, 92, 123, 79, 104, 12], [35, 86, 63, 123, 49, 104, 11], [93, 86, 121, 123, 107, 102, 10]],
    "ph-file-dashed": [[1781966715], [71, 32, 121, 90, 100, 56, 44], [39, 32, 63, 58, 49, 42, 13], [39, 100, 60, 130, 47, 118, 13], [104, 97, 121, 130, 114, 115, 12], [68, 118, 96, 130, 82, 124, 10], [39, 64, 49, 94, 44, 79, 9]],
    "ph-file-doc": [[3589434708], [39, 32, 121, 80, 77, 58, 63], [34, 86, 125, 123, 77, 104, 37]],
    "ph-file-dotted": [[2510759166], [71, 32, 121, 90, 100, 56, 45], [39, 32, 63, 58, 49, 42, 12], [39, 100, 60, 130, 47, 118, 12], [104, 97, 121, 130, 114, 115, 12], [68, 118, 96, 130, 82, 124, 10], [39, 64, 49, 94, 44, 79, 9]],
    "ph-file-html": [[1745117118], [39, 32, 121, 83, 77, 59, 63], [28, 89, 112, 123, 70, 105, 30], [114, 89, 137, 123, 123, 109, 7]],
    "ph-file-image": [[297085487], [39, 32, 121, 130, 87, 64, 54], [28, 86, 96, 130, 62, 113, 46]],
    "ph-file-ini": [[217478884], [39, 32, 121, 130, 81, 63, 74], [53, 86, 81, 123, 67, 104, 14], [35, 86, 46, 123, 40, 104, 6], [89, 86, 99, 123, 94, 104, 5]],
    "ph-file-jpg": [[560354156], [39, 32, 121, 80, 77, 58, 66], [93, 86, 121, 123, 107, 105, 13], [64, 86, 90, 123, 75, 102, 12], [34, 86, 60, 123, 49, 108, 9]],
    "ph-file-js": [[332695659], [39, 32, 121, 130, 85, 69, 81], [64, 86, 90, 123, 77, 104, 11], [34, 86, 60, 123, 49, 108, 8]],
    "ph-file-jsx": [[1061572324], [39, 32, 121, 80, 77, 58, 66], [64, 86, 90, 123, 77, 104, 13], [93, 86, 121, 123, 107, 104, 12], [34, 86, 60, 123, 49, 108, 9]],
    "ph-file-lock": [[3169429668], [39, 32, 121, 130, 88, 68, 62], [39, 86, 81, 130, 60, 111, 38]],
    "ph-file-magnifying-glass": [[1911386678], [39, 32, 121, 128, 80, 82, 100], [61, 71, 99, 110, 80, 91, 22, 0, 511, 0, 5]],
    "ph-file-md": [[3293840215], [39, 32, 121, 130, 81, 63, 70], [35, 86, 71, 123, 53, 104, 16], [75, 86, 105, 123, 89, 104, 14]],
    "ph-file-minus": [[744682601], [39, 32, 121, 128, 80, 80, 100], [64, 86, 96, 96, 80, 91, 8, 0, 511, 0, 9]],
    "ph-file-pdf": [[153987790], [39, 32, 121, 80, 77, 58, 65], [68, 86, 98, 123, 81, 104, 14], [39, 86, 65, 123, 50, 102, 12], [100, 86, 125, 123, 110, 101, 10]],
    "ph-file-plus": [[2909123633], [39, 32, 121, 128, 80, 81, 100], [64, 75, 96, 107, 80, 91, 13, 0, 511, 0, 9]],
    "ph-file-png": [[1771594080], [39, 32, 121, 80, 77, 58, 63], [66, 86, 94, 123, 80, 104, 13], [96, 86, 125, 123, 111, 105, 12], [37, 86, 63, 123, 49, 102, 11]],
    "ph-file-ppt": [[1983154133], [39, 32, 121, 80, 77, 58, 67], [39, 86, 65, 123, 50, 102, 12], [70, 86, 96, 123, 81, 102, 12], [96, 86, 125, 123, 111, 100, 9]],
    "ph-file-py": [[3421023072], [39, 32, 121, 130, 84, 68, 80], [39, 86, 65, 123, 50, 102, 11], [66, 86, 94, 123, 80, 101, 9]],
    "ph-file-rs": [[3480372139], [39, 32, 121, 130, 84, 68, 77], [39, 86, 65, 123, 52, 104, 12], [68, 86, 94, 123, 81, 104, 11]],
    "ph-file-search": [[3361308294], [39, 32, 121, 128, 80, 82, 100], [61, 71, 99, 110, 80, 91, 22, 0, 511, 0, 5]],
    "ph-file-sql": [[4168875442], [39, 32, 121, 80, 77, 58, 65], [68, 86, 99, 123, 84, 105, 15], [39, 86, 65, 123, 52, 104, 12], [104, 86, 126, 123, 112, 108, 8]],
    "ph-file-svg": [[315896735], [39, 32, 121, 80, 77, 58, 65], [93, 86, 121, 123, 107, 105, 13], [37, 86, 64, 123, 50, 104, 12], [64, 86, 92, 123, 78, 102, 10]],
    "ph-file-text": [[3076035713], [39, 32, 121, 128, 80, 82, 100], [61, 93, 99, 103, 80, 98, 9, 0, 511, 0, 5], [61, 79, 99, 89, 80, 84, 9, 0, 511, 0, 5]],
    "ph-file-ts": [[3126471706], [39, 32, 121, 130, 85, 69, 80], [64, 86, 90, 123, 77, 104, 11], [35, 86, 63, 123, 49, 100, 8]],
    "ph-file-tsx": [[2499020449], [39, 32, 121, 80, 77, 58, 66], [64, 86, 90, 123, 77, 104, 12], [93, 86, 121, 123, 107, 104, 12], [35, 86, 63, 123, 49, 100, 9]],
    "ph-file-txt": [[1841272095], [39, 32, 121, 80, 77, 58, 69], [66, 86, 94, 123, 80, 104, 13], [37, 86, 65, 123, 51, 99, 9], [95, 86, 123, 123, 109, 99, 9]],
    "ph-file-vue": [[666382816], [39, 32, 121, 80, 77, 58, 65], [96, 86, 121, 123, 107, 104, 13], [66, 86, 92, 123, 79, 105, 11], [35, 86, 63, 123, 49, 102, 10]],
    "ph-file-x": [[1160851975], [39, 32, 121, 128, 80, 81, 100], [64, 75, 96, 107, 80, 91, 17, 0, 511, 0, 9]],
    "ph-file-xls": [[588325697], [39, 32, 121, 80, 77, 58, 67], [39, 86, 67, 123, 53, 104, 13], [95, 86, 121, 123, 108, 104, 13], [71, 86, 94, 123, 79, 108, 8]],
    "ph-file-zip": [[1823132296], [39, 32, 121, 80, 77, 58, 70], [93, 86, 119, 123, 104, 102, 12], [43, 86, 67, 123, 55, 104, 12], [75, 86, 85, 123, 80, 104, 6]],
    "ph-files": [[2159599539], [39, 32, 121, 128, 81, 81, 100], [57, 100, 89, 110, 73, 105, 6, 0, 511, 0, 5], [57, 86, 89, 96, 73, 91, 6, 0, 511, 0, 5]],
    "ph-finn-the-human": [[2690628222], [28, 39, 132, 126, 80, 83, 96], [57, 82, 71, 98, 64, 90, 2], [89, 82, 103, 98, 96, 90, 2]],
    "ph-first-aid-kit": [[2381763379], [32, 32, 128, 121, 80, 78, 100], [64, 68, 96, 99, 80, 84, 12, 0, 511, 51, 9]],
    "ph-fish": [[2774497115], [21, 32, 128, 141, 76, 85, 97], [86, 50, 99, 65, 93, 58, 3]],
    "ph-fish-simple": [[3772065e3], [25, 32, 128, 137, 79, 82, 97], [86, 50, 99, 65, 93, 58, 3]],
    "ph-flashlight": [[350260210], [46, 28, 114, 132, 80, 73, 100], [75, 71, 85, 96, 80, 84, 6, 0, 511, 51, 9]],
    "ph-flip-horizontal": [[2483965073], [32, 32, 78, 123, 60, 86, 60], [82, 32, 128, 123, 100, 84, 40]],
    "ph-flip-vertical": [[3753268511], [39, 82, 128, 130, 76, 101, 59], [39, 32, 128, 80, 79, 62, 41]],
    "ph-floppy-disk": [[1874695101], [35, 35, 125, 125, 79, 83, 100], [61, 50, 96, 60, 78, 55, 7, 0, 0, 51, 5]],
    "ph-flying-saucer": [[3819600050], [25, 35, 135, 101, 80, 74, 89], [75, 104, 85, 130, 80, 117, 4], [53, 104, 67, 126, 60, 115, 4], [93, 104, 107, 126, 100, 115, 4]],
    "ph-folder-dashed": [[237745490], [32, 39, 85, 65, 56, 53, 41], [93, 53, 128, 80, 114, 62, 16], [107, 86, 128, 123, 120, 108, 14], [32, 104, 67, 123, 48, 116, 14], [75, 111, 99, 123, 87, 117, 8], [32, 71, 42, 98, 37, 84, 7]],
    "ph-folder-dotted": [[3947228105], [32, 39, 85, 65, 56, 53, 41], [93, 53, 128, 80, 114, 62, 16], [107, 86, 128, 123, 120, 108, 14], [32, 104, 67, 123, 48, 116, 14], [75, 111, 99, 123, 87, 117, 8], [32, 71, 42, 98, 37, 84, 7]],
    "ph-folder-lock": [[2494062280], [32, 39, 128, 123, 64, 72, 63], [86, 79, 128, 123, 107, 104, 37]],
    "ph-folder-minus": [[2450129828], [32, 39, 128, 121, 76, 81, 100], [64, 82, 96, 92, 80, 87, 8, 0, 511, 0, 9]],
    "ph-folder-notch-minus": [[93059491], [32, 43, 128, 121, 77, 83, 100], [64, 86, 96, 96, 80, 91, 8, 0, 511, 0, 9]],
    "ph-folder-plus": [[163069392], [32, 39, 128, 121, 76, 81, 100], [64, 71, 96, 103, 80, 87, 13, 0, 511, 0, 9]],
    "ph-folder-simple-lock": [[2131225655], [32, 43, 128, 123, 66, 76, 58], [86, 79, 128, 123, 107, 104, 42]],
    "ph-folder-simple-minus": [[3688397401], [32, 43, 128, 121, 79, 84, 100], [64, 82, 96, 92, 80, 87, 9, 0, 511, 51, 9]],
    "ph-folder-simple-plus": [[1483576899], [32, 43, 128, 121, 79, 85, 100], [64, 71, 96, 103, 80, 87, 14, 0, 511, 51, 9]],
    "ph-folder-simple-user": [[4101006661], [32, 43, 128, 123, 68, 77, 62], [89, 86, 128, 130, 109, 110, 38]],
    "ph-folder-user": [[2523260739], [32, 39, 128, 123, 66, 73, 66], [89, 86, 128, 130, 109, 110, 34]],
    "ph-football": [[3896270472], [32, 32, 128, 128, 80, 80, 100], [61, 61, 99, 99, 80, 80, 17, 0, 511, 51, 3]],
    "ph-footprints": [[3845918982], [82, 39, 125, 101, 103, 73, 36], [35, 28, 78, 90, 57, 62, 36], [39, 93, 74, 123, 57, 107, 14], [86, 104, 121, 133, 103, 117, 14], [82, 39, 125, 99, 103, 72, 33, 0, 0, 0, 5]],
    "ph-fork-knife": [[4020063904], [86, 35, 121, 130, 107, 79, 52], [35, 35, 81, 130, 58, 71, 48]],
    "ph-funnel-x": [[3660799094], [32, 39, 128, 130, 80, 71, 88], [104, 93, 135, 126, 120, 110, 12]],
    "ph-game-controller": [[1012561098], [25, 39, 135, 121, 82, 80, 100], [50, 57, 74, 81, 62, 69, 8, 0, 511, 0, 3], [86, 64, 107, 74, 96, 69, 4, 0, 511, 0, 7]],
    "ph-gas-can": [[2369809394], [39, 32, 121, 128, 80, 81, 100], [79, 46, 107, 56, 93, 51, 5, 0, 511, 51, 3]],
    "ph-ghost": [[3555987304], [35, 32, 125, 125, 80, 84, 100], [61, 68, 74, 81, 67, 75, 4, 0, 511, 51, 9], [86, 68, 99, 81, 93, 75, 4, 0, 511, 51, 9]],
    "ph-gif": [[591701636], [32, 50, 132, 110, 77, 78, 100], [79, 50, 89, 110, 84, 80, 19, 0, 511, 51, 5]],
    "ph-git-diff": [[1447470280], [82, 39, 128, 126, 106, 82, 50], [32, 35, 78, 123, 54, 79, 50]],
    "ph-git-pull-request": [[3576166442], [82, 39, 128, 126, 106, 82, 51], [39, 35, 71, 126, 55, 79, 49]],
    "ph-golf": [[2245592705], [39, 25, 121, 108, 80, 66, 90], [57, 107, 103, 141, 80, 119, 10], [75, 75, 89, 89, 82, 82, 4, 0, 511, 51, 3], [89, 61, 103, 74, 96, 67, 4, 0, 511, 51, 3]],
    "ph-hamburger": [[3405594824], [35, 32, 125, 72, 80, 54, 43], [28, 89, 132, 126, 80, 108, 41], [28, 75, 132, 87, 80, 81, 16]],
    "ph-hands-clapping": [[1684640241], [30, 27, 126, 141, 80, 78, 95], [117, 43, 134, 57, 125, 50, 3], [93, 21, 103, 40, 98, 31, 2]],
    "ph-hard-drive": [[645255175], [28, 50, 132, 110, 81, 80, 100], [100, 73, 114, 87, 107, 80, 5, 0, 511, 51, 9]],
    "ph-hard-drives": [[4104923735], [35, 39, 125, 80, 80, 59, 50], [35, 82, 125, 123, 80, 102, 50], [96, 52, 110, 65, 103, 58, 3, 0, 511, 51, 4]],
    "ph-headlights": [[1094499632], [25, 43, 89, 119, 60, 81, 73], [93, 68, 135, 80, 114, 74, 7], [93, 82, 135, 94, 114, 88, 7], [93, 53, 135, 65, 114, 59, 7], [93, 97, 135, 108, 114, 102, 6]],
    "ph-hockey": [[1124984280], [28, 39, 132, 123, 76, 98, 86], [88, 39, 128, 87, 108, 63, 14]],
    "ph-hospital": [[3146340280], [32, 35, 139, 125, 80, 87, 100], [53, 50, 85, 81, 69, 66, 10, 0, 511, 51, 5]],
    "ph-identification-card": [[34256082], [32, 39, 128, 121, 79, 80, 100], [86, 68, 114, 78, 100, 73, 5, 0, 511, 51, 5], [86, 82, 114, 92, 100, 87, 5, 0, 511, 51, 3]],
    "ph-image": [[2824016543], [32, 39, 128, 121, 81, 82, 100], [86, 61, 99, 74, 93, 68, 3, 0, 511, 51, 6]],
    "ph-info": [[4059802042], [32, 32, 128, 128, 80, 80, 100], [71, 71, 89, 107, 80, 89, 11, 0, 511, 51, 5], [71, 53, 85, 67, 78, 60, 4, 0, 511, 51, 5]],
    "ph-island": [[4010588871], [28, 32, 132, 130, 89, 88, 88], [32, 71, 60, 101, 46, 86, 12]],
    "ph-jeep": [[1062734444], [25, 35, 135, 121, 80, 78, 100], [46, 75, 60, 89, 53, 82, 3, 0, 511, 0, 5], [100, 75, 114, 89, 107, 82, 3, 0, 511, 0, 5]],
    "ph-joystick": [[1781591099], [35, 28, 125, 126, 80, 91, 96], [93, 71, 117, 83, 105, 77, 4]],
    "ph-key-return": [[1696465597], [32, 39, 128, 121, 80, 80, 100], [53, 64, 107, 99, 80, 82, 23, 0, 511, 51, 9]],
    "ph-keyboard": [[1374246631], [28, 43, 132, 117, 80, 80, 100], [61, 89, 99, 99, 80, 94, 7, 0, 511, 51, 5]],
    "ph-keyhole": [[3202718517], [32, 32, 128, 128, 80, 81, 100], [61, 53, 99, 107, 80, 82, 33, 0, 511, 0, 4]],
    "ph-lego-smiley": [[66840423], [39, 28, 121, 132, 80, 83, 100], [62, 86, 98, 99, 80, 93, 8, 0, 511, 51, 7], [61, 66, 74, 80, 67, 73, 3, 0, 511, 51, 7], [86, 66, 99, 80, 93, 73, 3, 0, 511, 51, 7]],
    "ph-letter-circle-h": [[3405728403], [32, 32, 128, 128, 80, 80, 100], [61, 57, 99, 103, 80, 80, 27, 0, 511, 51, 6]],
    "ph-letter-circle-p": [[1557577126], [32, 32, 128, 128, 80, 79, 100], [64, 57, 101, 103, 80, 77, 27, 0, 511, 51, 5]],
    "ph-letter-circle-v": [[796427172], [32, 32, 128, 128, 80, 80, 100], [61, 61, 99, 107, 80, 82, 23, 0, 511, 51, 4]],
    "ph-lightbulb": [[2405573099], [39, 28, 121, 119, 80, 73, 93], [57, 122, 103, 133, 80, 128, 7]],
    "ph-lightbulb-filament": [[502545250], [39, 28, 121, 119, 80, 73, 93], [57, 122, 103, 133, 80, 128, 7]],
    "ph-list-magnifying-glass": [[1672470045], [86, 68, 132, 115, 107, 90, 43], [35, 46, 125, 58, 80, 52, 29], [35, 104, 85, 115, 60, 110, 14], [35, 75, 78, 87, 57, 81, 13]],
    "ph-lock": [[1543884161], [35, 25, 125, 125, 80, 81, 100], [73, 84, 87, 98, 80, 91, 4, 0, 511, 51, 9]],
    "ph-lock-open": [[2007537473], [35, 25, 125, 125, 79, 82, 100], [73, 84, 87, 98, 80, 91, 4, 0, 511, 51, 9]],
    "ph-log": [[1887376691], [25, 32, 135, 117, 81, 80, 100], [105, 77, 119, 90, 112, 84, 3, 0, 0, 51, 5]],
    "ph-magic-wand": [[694116061], [35, 35, 135, 126, 81, 80, 93], [86, 100, 110, 126, 98, 113, 7]],
    "ph-magnifying-glass-minus": [[3019649719], [32, 32, 128, 128, 77, 77, 100], [53, 68, 92, 78, 73, 73, 12, 0, 511, 51, 9]],
    "ph-magnifying-glass-plus": [[1479582812], [32, 32, 128, 128, 77, 77, 100], [53, 53, 92, 92, 73, 73, 19, 0, 511, 51, 3]],
    "ph-mailbox": [[2135589583], [28, 28, 132, 130, 88, 79, 95], [43, 86, 71, 98, 57, 92, 5]],
    "ph-map-pin-plus": [[2124204764], [39, 28, 121, 132, 80, 75, 100], [61, 50, 99, 89, 80, 69, 19, 0, 511, 51, 3]],
    "ph-mask-happy": [[665766248], [35, 35, 125, 132, 80, 80, 100], [82, 71, 110, 85, 96, 78, 7, 0, 511, 51, 3], [50, 71, 78, 85, 64, 78, 7, 0, 511, 51, 3]],
    "ph-mask-sad": [[1801950663], [35, 35, 125, 132, 80, 80, 100], [64, 97, 96, 110, 80, 103, 8, 0, 511, 51, 4], [82, 71, 110, 85, 96, 78, 7, 0, 511, 51, 3], [50, 71, 78, 85, 64, 78, 7, 0, 511, 51, 3]],
    "ph-meteor": [[4223578574], [32, 28, 125, 130, 74, 85, 96], [111, 46, 128, 65, 120, 56, 4]],
    "ph-microphone-slash": [[706120741], [39, 28, 121, 137, 78, 77, 96], [104, 75, 117, 101, 111, 88, 4]],
    "ph-microscope": [[2486830320], [32, 28, 128, 126, 79, 78, 92], [50, 97, 89, 108, 69, 102, 8]],
    "ph-minus-circle": [[1482986020], [32, 32, 128, 128, 80, 80, 100], [57, 75, 103, 85, 80, 80, 13, 0, 511, 51, 9]],
    "ph-minus-square": [[3028710849], [35, 35, 125, 125, 80, 80, 100], [57, 75, 103, 85, 80, 80, 11, 0, 511, 51, 9]],
    "ph-money": [[2428620884], [25, 46, 135, 115, 80, 80, 76], [61, 61, 99, 101, 80, 81, 24]],
    "ph-monitor": [[1763122067], [32, 39, 128, 115, 80, 77, 95], [61, 118, 99, 130, 80, 124, 5]],
    "ph-monitor-arrow-up": [[828176165], [32, 39, 128, 115, 80, 77, 95], [61, 118, 99, 130, 80, 124, 5], [64, 57, 96, 96, 80, 74, 16, 0, 511, 51, 9]],
    "ph-monitor-play": [[1867352682], [32, 39, 128, 115, 80, 77, 95], [61, 118, 99, 130, 80, 124, 5]],
    "ph-moon-stars": [[1558383554], [35, 38, 122, 126, 71, 90, 84], [100, 50, 132, 83, 116, 66, 9], [82, 32, 107, 58, 94, 45, 7]],
    "ph-mountains": [[1433802221], [21, 50, 139, 119, 79, 95, 90], [82, 32, 110, 60, 96, 46, 10]],
    "ph-mouse-scroll": [[3679465670], [43, 28, 117, 132, 80, 80, 100], [64, 46, 96, 114, 80, 80, 30, 0, 511, 51, 4]],
    "ph-mouse-simple": [[414300165], [43, 28, 117, 132, 80, 78, 100], [75, 46, 85, 78, 80, 62, 9, 0, 511, 51, 8]],
    "ph-music-notes-minus": [[2009243901], [28, 36, 121, 130, 76, 85, 92], [97, 39, 128, 51, 112, 45, 8]],
    "ph-music-notes-plus": [[3227238223], [28, 28, 128, 130, 69, 76, 72], [86, 67, 121, 115, 105, 94, 28]],
    "ph-network-x": [[4287581897], [28, 32, 132, 126, 71, 79, 83], [93, 93, 125, 126, 109, 110, 17]],
    "ph-newspaper": [[3287689466], [25, 43, 128, 117, 76, 81, 100], [61, 68, 107, 78, 84, 73, 10, 0, 511, 51, 5], [61, 82, 107, 92, 84, 87, 10, 0, 511, 51, 5]],
    "ph-newspaper-clipping": [[2204630750], [32, 39, 128, 125, 78, 82, 100], [82, 68, 114, 78, 98, 73, 6, 0, 511, 51, 5], [82, 82, 114, 92, 98, 87, 6, 0, 511, 51, 5]],
    "ph-note": [[480668874], [35, 35, 125, 125, 79, 79, 100], [61, 75, 99, 85, 80, 80, 8, 0, 511, 0, 5], [61, 61, 99, 71, 80, 66, 8, 0, 511, 0, 5], [61, 89, 85, 99, 73, 94, 5, 0, 511, 0, 5]],
    "ph-notebook": [[3935295900], [35, 35, 125, 125, 78, 80, 100], [68, 68, 107, 78, 87, 73, 7, 0, 511, 0, 5], [68, 82, 107, 92, 87, 87, 7, 0, 511, 0, 5]],
    "ph-notepad": [[2370725211], [39, 28, 121, 128, 80, 77, 100], [61, 75, 99, 85, 80, 80, 9, 0, 511, 51, 5], [61, 89, 99, 99, 80, 94, 8, 0, 511, 51, 5]],
    "ph-notification": [[1081110728], [35, 39, 121, 126, 70, 91, 70], [93, 32, 128, 69, 111, 50, 30]],
    "ph-number-circle-eight": [[879625783], [32, 32, 128, 128, 80, 80, 100], [62, 52, 98, 108, 80, 80, 33, 0, 511, 51, 4]],
    "ph-number-circle-five": [[1038783514], [32, 32, 128, 128, 80, 80, 100], [64, 53, 96, 107, 80, 79, 28, 0, 511, 51, 5]],
    "ph-number-circle-nine": [[3578363664], [32, 32, 128, 128, 80, 79, 100], [62, 53, 98, 107, 80, 76, 27, 0, 511, 51, 5]],
    "ph-number-circle-one": [[1353918890], [32, 32, 128, 128, 80, 79, 100], [66, 53, 87, 107, 80, 77, 18, 0, 511, 51, 6]],
    "ph-number-circle-seven": [[3568905557], [32, 32, 128, 128, 80, 79, 100], [64, 57, 96, 107, 81, 76, 20, 0, 511, 51, 5]],
    "ph-number-circle-six": [[1674152190], [32, 32, 128, 128, 80, 81, 100], [62, 53, 98, 107, 80, 84, 27, 0, 511, 51, 5]],
    "ph-number-circle-three": [[896190393], [32, 32, 128, 128, 81, 80, 100], [64, 55, 96, 108, 82, 80, 26, 0, 511, 51, 5]],
    "ph-number-circle-two": [[1186607167], [32, 32, 128, 128, 80, 80, 100], [64, 53, 96, 107, 81, 81, 26, 0, 511, 51, 5]],
    "ph-number-circle-zero": [[1633020396], [32, 32, 128, 128, 80, 80, 100], [59, 53, 101, 107, 80, 80, 31, 0, 511, 51, 3]],
    "ph-number-square-eight": [[4128244452], [35, 35, 125, 125, 80, 80, 100], [62, 52, 98, 108, 80, 80, 28, 0, 511, 51, 7]],
    "ph-number-square-five": [[2699890063], [35, 35, 125, 125, 80, 80, 100], [64, 53, 96, 107, 80, 79, 24, 0, 511, 51, 8]],
    "ph-number-square-four": [[109741693], [35, 35, 125, 125, 80, 80, 100], [57, 53, 99, 107, 80, 82, 24, 0, 511, 51, 8]],
    "ph-number-square-nine": [[1655180512], [35, 35, 125, 125, 80, 79, 100], [62, 53, 98, 107, 80, 76, 23, 0, 511, 51, 8]],
    "ph-number-square-one": [[98380596], [35, 35, 125, 125, 80, 80, 100], [66, 53, 87, 107, 80, 77, 15, 0, 511, 51, 8]],
    "ph-number-square-seven": [[3992290569], [35, 35, 125, 125, 80, 79, 100], [64, 57, 96, 107, 81, 76, 17, 0, 511, 51, 8]],
    "ph-number-square-six": [[96241268], [35, 35, 125, 125, 80, 81, 100], [62, 53, 98, 107, 80, 84, 23, 0, 511, 51, 8]],
    "ph-number-square-three": [[4020416783], [35, 35, 125, 125, 80, 80, 100], [64, 53, 96, 107, 82, 78, 22, 0, 511, 51, 8]],
    "ph-number-square-two": [[1584311445], [35, 35, 125, 125, 80, 80, 100], [64, 53, 96, 107, 81, 81, 22, 0, 511, 51, 8]],
    "ph-number-square-zero": [[783044846], [35, 35, 125, 125, 80, 80, 100], [59, 53, 101, 107, 80, 80, 27, 0, 511, 51, 8]],
    "ph-oven": [[3921088567], [35, 35, 125, 125, 80, 81, 100], [50, 68, 110, 110, 80, 89, 30, 0, 511, 0, 5]],
    "ph-palette": [[55193863], [32, 32, 128, 125, 78, 76, 100], [73, 50, 87, 63, 80, 57, 4, 0, 511, 51, 6], [53, 61, 67, 74, 60, 67, 4, 0, 511, 51, 4], [93, 61, 107, 74, 100, 67, 4, 0, 511, 51, 4], [53, 86, 67, 99, 60, 93, 4, 0, 511, 51, 4]],
    "ph-panorama": [[249224671], [25, 43, 135, 117, 81, 81, 100], [107, 64, 121, 78, 114, 71, 3, 0, 511, 51, 3]],
    "ph-park": [[39001264], [28, 32, 132, 119, 87, 91, 87], [61, 39, 89, 69, 75, 54, 13]],
    "ph-pause": [[3642977593], [39, 35, 74, 126, 57, 81, 50], [86, 35, 121, 126, 103, 81, 50]],
    "ph-pause-circle": [[2966494086], [32, 32, 128, 128, 80, 80, 100], [64, 61, 74, 99, 69, 80, 10, 0, 511, 51, 9], [86, 61, 96, 99, 91, 80, 10, 0, 511, 51, 9]],
    "ph-pencil-ruler": [[4242974826], [86, 35, 125, 126, 105, 81, 56], [35, 32, 74, 126, 54, 83, 44]],
    "ph-person-simple": [[2989639852], [32, 64, 128, 130, 80, 91, 72], [64, 28, 96, 62, 80, 45, 28]],
    "ph-person-simple-bike": [[4012518194], [28, 32, 114, 123, 70, 82, 71], [93, 82, 132, 123, 112, 102, 29]],
    "ph-person-simple-hike": [[2336694899], [37, 52, 114, 133, 76, 91, 77], [75, 28, 107, 62, 91, 45, 23]],
    "ph-person-simple-tai-chi": [[704464541], [35, 64, 125, 126, 79, 87, 72], [64, 28, 96, 62, 80, 45, 28]],
    "ph-person-simple-throw": [[2618802056], [43, 32, 125, 133, 82, 80, 92], [43, 57, 60, 76, 51, 66, 8]],
    "ph-person-simple-walk": [[2714085265], [39, 61, 121, 133, 77, 91, 71], [75, 28, 107, 62, 91, 45, 29]],
    "ph-phone-incoming": [[779181484], [32, 35, 125, 130, 72, 90, 87], [86, 43, 117, 76, 100, 61, 13]],
    "ph-phone-list": [[2069011648], [32, 35, 125, 130, 72, 90, 85], [82, 46, 121, 58, 102, 52, 7], [82, 64, 121, 76, 102, 70, 7]],
    "ph-phone-outgoing": [[638157564], [32, 35, 125, 130, 72, 90, 87], [86, 43, 117, 76, 103, 57, 13]],
    "ph-phone-pause": [[1439311178], [32, 35, 125, 130, 72, 90, 88], [89, 39, 99, 76, 94, 58, 6], [107, 39, 117, 76, 112, 58, 6]],
    "ph-phone-plus": [[1588988052], [32, 35, 125, 130, 72, 90, 87], [82, 39, 121, 80, 102, 59, 13]],
    "ph-phone-transfer": [[361438086], [32, 35, 125, 130, 72, 90, 85], [82, 35, 125, 76, 106, 56, 15]],
    "ph-phone-x": [[892708586], [32, 35, 125, 130, 72, 90, 87], [86, 43, 117, 76, 102, 59, 13]],
    "ph-piggy-bank": [[4145341804], [21, 35, 135, 125, 83, 77, 100], [96, 68, 110, 81, 103, 75, 4, 0, 511, 51, 6]],
    "ph-play-pause": [[3630855121], [32, 46, 89, 115, 54, 81, 68], [96, 46, 107, 115, 102, 81, 17], [118, 46, 128, 115, 123, 81, 15]],
    "ph-plug-charging": [[171297150], [32, 25, 128, 135, 80, 75, 100], [68, 61, 92, 99, 80, 80, 14, 0, 511, 51, 6]],
    "ph-plus-circle": [[1622619555], [32, 32, 128, 128, 80, 80, 100], [57, 57, 103, 103, 80, 80, 22, 0, 511, 51, 5]],
    "ph-plus-square": [[551636914], [35, 35, 125, 125, 80, 80, 100], [57, 57, 103, 103, 80, 80, 18, 0, 511, 51, 9]],
    "ph-police-car": [[3206591810], [25, 43, 135, 123, 80, 82, 96], [64, 28, 96, 40, 80, 34, 4]],
    "ph-presentation-chart": [[2628704144], [32, 28, 128, 128, 80, 79, 100], [89, 57, 99, 92, 94, 75, 8, 0, 511, 51, 5], [75, 64, 85, 92, 80, 78, 6, 0, 511, 51, 5], [61, 71, 71, 92, 66, 82, 4, 0, 511, 51, 5]],
    "ph-printer": [[1765103138], [28, 35, 132, 125, 81, 80, 100], [100, 68, 114, 81, 107, 75, 3, 0, 511, 51, 5]],
    "ph-prohibit-inset": [[2681062439], [32, 32, 128, 128, 80, 80, 100], [61, 61, 99, 99, 80, 80, 14, 0, 511, 51, 9]],
    "ph-projector-screen-chart": [[4235389612], [32, 35, 128, 139, 80, 76, 100], [89, 68, 99, 92, 94, 80, 4, 0, 511, 51, 5], [75, 71, 85, 92, 80, 82, 4, 0, 511, 51, 5], [61, 75, 71, 92, 66, 84, 3, 0, 511, 51, 5]],
    "ph-qr-code": [[1475625929], [39, 82, 121, 123, 71, 103, 39], [39, 39, 78, 80, 58, 59, 27], [82, 39, 121, 80, 102, 59, 27], [82, 82, 92, 108, 87, 95, 4], [111, 104, 121, 123, 116, 113, 2], [39, 82, 78, 121, 59, 102, 26, 0, 0, 0, 5]],
    "ph-question": [[2133912048], [32, 32, 128, 128, 80, 79, 100], [61, 53, 99, 92, 82, 70, 21, 0, 511, 51, 4], [73, 97, 87, 110, 80, 103, 4, 0, 511, 51, 6]],
    "ph-quotes": [[4016537527], [32, 46, 76, 119, 55, 75, 50], [84, 46, 128, 119, 107, 75, 50]],
    "ph-rabbit": [[2902795158], [39, 25, 121, 132, 80, 79, 100], [61, 89, 74, 103, 67, 96, 3, 0, 511, 51, 4], [86, 89, 99, 103, 93, 96, 3, 0, 511, 51, 4]],
    "ph-radio-button": [[2220796908], [32, 32, 128, 130, 80, 81, 54], [53, 53, 107, 108, 80, 81, 46]],
    "ph-radioactive": [[3514692192], [32, 39, 128, 87, 80, 66, 65], [55, 88, 105, 130, 80, 111, 32], [73, 73, 87, 89, 80, 81, 3]],
    "ph-ranking": [[2844942173], [25, 39, 135, 121, 78, 87, 100], [71, 61, 87, 89, 81, 73, 7, 0, 511, 0, 5]],
    "ph-receipt": [[4231803517], [32, 39, 128, 121, 80, 80, 100], [53, 64, 107, 74, 80, 69, 12, 0, 511, 51, 6], [53, 79, 107, 89, 80, 84, 12, 0, 511, 51, 6]],
    "ph-receipt-x": [[4085099927], [32, 39, 128, 121, 80, 80, 100], [64, 61, 96, 92, 80, 76, 17, 0, 511, 51, 9]],
    "ph-repeat-once": [[3143049289], [32, 35, 128, 125, 80, 80, 100], [71, 64, 89, 96, 82, 78, 11, 0, 0, 51, 8]],
    "ph-resize": [[665443460], [39, 71, 89, 123, 64, 97, 66], [97, 100, 121, 123, 111, 114, 8], [39, 39, 60, 65, 48, 50, 8], [100, 39, 121, 62, 112, 48, 7], [68, 39, 92, 51, 80, 45, 6], [111, 68, 121, 94, 116, 81, 5]],
    "ph-road-horizon": [[1100678908], [28, 46, 132, 114, 80, 72, 100], [74, 70, 86, 90, 80, 80, 5, 0, 511, 51, 4]],
    "ph-robot": [[3154572262], [32, 25, 128, 125, 80, 85, 100], [53, 64, 67, 78, 60, 71, 3, 0, 511, 51, 5], [93, 64, 107, 78, 100, 71, 3, 0, 511, 51, 5]],
    "ph-rocket": [[892444491], [35, 25, 125, 126, 80, 82, 96], [68, 118, 92, 130, 80, 124, 4], [73, 61, 87, 74, 80, 67, 4, 0, 511, 0, 8]],
    "ph-rows": [[469851185], [35, 82, 125, 119, 80, 101, 50], [35, 43, 125, 80, 80, 61, 50]],
    "ph-rows-plus-bottom": [[1772921509], [35, 39, 125, 69, 80, 54, 46], [35, 71, 125, 101, 80, 86, 46], [64, 104, 96, 137, 80, 120, 8]],
    "ph-rows-plus-top": [[1954201478], [35, 93, 125, 123, 80, 108, 46], [35, 61, 125, 90, 80, 76, 45], [64, 25, 96, 58, 80, 41, 9]],
    "ph-scroll": [[1028233368], [25, 35, 128, 125, 80, 80, 100], [64, 64, 103, 74, 84, 69, 8, 0, 511, 51, 5], [64, 79, 103, 89, 84, 84, 8, 0, 511, 51, 5]],
    "ph-seal-check": [[665677626], [28, 28, 132, 132, 80, 81, 100], [57, 64, 103, 99, 80, 83, 16, 0, 511, 51, 8]],
    "ph-seal-question": [[1263045694], [28, 28, 132, 132, 80, 79, 100], [61, 53, 99, 92, 82, 70, 19, 0, 511, 51, 4], [73, 97, 87, 110, 80, 103, 3, 0, 511, 51, 4]],
    "ph-seal-warning": [[2461380877], [28, 28, 132, 132, 80, 80, 100], [75, 53, 85, 89, 80, 71, 9, 0, 511, 51, 5], [73, 93, 87, 107, 80, 100, 4, 0, 511, 51, 5]],
    "ph-seat": [[1539115886], [39, 28, 125, 119, 77, 81, 89], [68, 122, 125, 133, 96, 128, 11]],
    "ph-selection-all": [[2692674246], [35, 35, 125, 126, 80, 81, 83], [68, 35, 92, 47, 80, 41, 4], [68, 114, 92, 126, 80, 120, 4], [35, 68, 46, 94, 40, 81, 4], [114, 68, 125, 94, 120, 81, 4]],
    "ph-selection-inverse": [[2480587028], [35, 35, 125, 126, 92, 69, 86], [35, 100, 60, 126, 45, 116, 6], [68, 114, 92, 126, 80, 120, 4], [35, 68, 46, 94, 40, 81, 4]],
    "ph-shapes": [[1402191336], [28, 32, 117, 112, 73, 72, 69], [79, 86, 128, 123, 103, 104, 31]],
    "ph-shield-check": [[2541457513], [35, 39, 125, 132, 80, 79, 100], [57, 64, 103, 99, 80, 83, 17, 0, 511, 51, 4]],
    "ph-shield-plus": [[1787585605], [35, 39, 125, 132, 80, 78, 100], [61, 61, 99, 99, 80, 80, 18, 0, 511, 51, 6]],
    "ph-shield-warning": [[285562218], [35, 39, 125, 132, 80, 79, 100], [75, 61, 85, 89, 80, 75, 8, 0, 511, 51, 5], [73, 93, 87, 107, 80, 100, 4, 0, 511, 51, 5]],
    "ph-shooting-star": [[780548809], [28, 28, 132, 133, 85, 74, 90], [68, 97, 102, 133, 85, 115, 10]],
    "ph-shopping-bag": [[1552841396], [32, 39, 128, 121, 80, 79, 100], [57, 57, 103, 85, 80, 72, 17, 0, 511, 51, 9]],
    "ph-shopping-bag-open": [[2370586477], [32, 39, 128, 121, 80, 77, 100], [57, 68, 103, 96, 80, 83, 14, 0, 511, 0, 6]],
    "ph-shopping-cart-simple": [[1827922987], [25, 32, 132, 108, 83, 75, 91], [53, 111, 71, 130, 62, 120, 4], [100, 111, 117, 130, 109, 120, 4]],
    "ph-shower": [[106277653], [39, 35, 139, 123, 84, 77, 87], [53, 107, 67, 123, 60, 115, 3], [39, 93, 53, 108, 46, 101, 3], [39, 122, 53, 137, 46, 129, 3], [25, 107, 38, 123, 32, 115, 3]],
    "ph-shrimp": [[1896926028], [28, 28, 132, 130, 74, 83, 97], [82, 68, 96, 83, 89, 75, 3]],
    "ph-siren": [[3942330131], [32, 39, 128, 123, 80, 84, 94], [39, 32, 53, 47, 46, 40, 2], [107, 32, 121, 47, 114, 40, 2], [75, 21, 85, 36, 80, 29, 2]],
    "ph-sliders": [[4271659519], [64, 35, 96, 126, 80, 73, 33], [96, 35, 128, 126, 112, 88, 33], [32, 35, 64, 126, 48, 82, 33]],
    "ph-sliders-horizontal": [[2966055944], [35, 43, 125, 74, 77, 59, 51], [35, 86, 125, 117, 86, 102, 49]],
    "ph-slideshow": [[1402216649], [43, 43, 117, 119, 80, 81, 82], [28, 43, 38, 119, 33, 81, 9], [122, 43, 132, 119, 127, 81, 9]],
    "ph-smiley": [[2221457926], [32, 32, 128, 128, 80, 82, 100], [57, 64, 71, 78, 64, 71, 4, 0, 511, 51, 8], [89, 64, 103, 78, 96, 71, 4, 0, 511, 51, 8]],
    "ph-smiley-angry": [[3982947135], [32, 32, 128, 128, 80, 80, 100], [64, 97, 96, 110, 80, 103, 8, 0, 511, 51, 4]],
    "ph-smiley-blank": [[1675483044], [32, 32, 128, 128, 80, 79, 100], [57, 64, 71, 78, 64, 71, 5, 0, 511, 51, 8], [89, 64, 103, 78, 96, 71, 5, 0, 511, 51, 8]],
    "ph-smiley-meh": [[1973988078], [32, 32, 128, 128, 80, 81, 100], [57, 89, 103, 99, 80, 94, 12, 0, 511, 51, 6], [57, 64, 71, 78, 64, 71, 4, 0, 511, 51, 8], [89, 64, 103, 78, 96, 71, 4, 0, 511, 51, 8]],
    "ph-smiley-melting": [[953408480], [32, 32, 128, 135, 79, 82, 100], [68, 57, 81, 71, 75, 64, 4, 0, 511, 51, 5], [89, 79, 103, 92, 96, 85, 4, 0, 511, 51, 5]],
    "ph-smiley-nervous": [[2659296178], [32, 32, 128, 128, 80, 82, 100], [57, 64, 71, 78, 64, 71, 4, 0, 511, 51, 8], [89, 64, 103, 78, 96, 71, 4, 0, 511, 51, 8]],
    "ph-smiley-sad": [[2581249045], [32, 32, 128, 128, 80, 82, 100], [57, 64, 71, 78, 64, 71, 4, 0, 511, 51, 8], [89, 64, 103, 78, 96, 71, 4, 0, 511, 51, 8]],
    "ph-smiley-sticker": [[3147095143], [32, 32, 128, 128, 80, 81, 100], [57, 64, 71, 78, 64, 71, 4, 0, 511, 51, 8], [89, 64, 103, 78, 96, 71, 4, 0, 511, 51, 8]],
    "ph-smiley-wink": [[3604451053], [32, 32, 128, 128, 80, 82, 100], [83, 63, 110, 79, 96, 71, 5, 0, 511, 51, 3], [57, 64, 71, 78, 64, 71, 4, 0, 511, 51, 8]],
    "ph-smiley-x-eyes": [[2611146357], [32, 32, 128, 128, 80, 79, 100], [73, 97, 87, 110, 80, 103, 4, 0, 511, 51, 6]],
    "ph-sneaker-move": [[43385364], [32, 28, 132, 123, 81, 81, 90], [39, 111, 74, 123, 56, 117, 6], [32, 97, 59, 108, 46, 103, 4]],
    "ph-solar-panel": [[2883264274], [28, 46, 132, 126, 80, 99, 86], [35, 64, 53, 76, 44, 70, 3], [107, 64, 125, 76, 116, 70, 3], [47, 36, 62, 53, 55, 45, 3], [98, 36, 113, 53, 105, 45, 3], [75, 25, 85, 44, 80, 34, 3]],
    "ph-sparkle": [[2959749792], [28, 43, 117, 133, 73, 88, 82], [86, 25, 117, 58, 102, 41, 11], [111, 50, 135, 76, 123, 63, 7]],
    "ph-speaker-hifi": [[1746820965], [43, 32, 117, 128, 80, 82, 100], [69, 46, 91, 67, 80, 57, 3, 0, 511, 51, 5]],
    "ph-speaker-high": [[536747911], [28, 32, 96, 130, 68, 81, 85], [117, 53, 135, 108, 127, 81, 10], [104, 65, 117, 96, 110, 81, 5]],
    "ph-speaker-low": [[1816611997], [28, 32, 96, 130, 68, 81, 94], [104, 65, 117, 96, 110, 81, 6]],
    "ph-speaker-simple-low": [[1260953070], [32, 32, 99, 130, 71, 81, 94], [107, 64, 117, 98, 112, 81, 6]],
    "ph-speaker-simple-slash": [[2331987840], [32, 32, 125, 130, 73, 82, 88], [122, 57, 132, 105, 127, 81, 7], [107, 64, 117, 98, 112, 81, 5]],
    "ph-speaker-simple-x": [[58995544], [32, 32, 99, 130, 71, 81, 86], [107, 64, 139, 98, 123, 81, 14]],
    "ph-speaker-slash": [[3712477107], [28, 32, 121, 130, 69, 82, 86], [117, 53, 135, 108, 127, 81, 9], [104, 65, 117, 96, 110, 81, 5]],
    "ph-speaker-x": [[1690645424], [28, 32, 96, 130, 68, 81, 87], [104, 64, 135, 98, 120, 81, 13]],
    "ph-split-horizontal": [[1652757595], [86, 39, 132, 123, 103, 81, 50], [28, 39, 74, 123, 57, 81, 50]],
    "ph-squares-four": [[3319069573], [39, 82, 78, 123, 59, 102, 25], [82, 82, 121, 123, 102, 102, 25], [39, 39, 78, 80, 58, 59, 25], [82, 39, 121, 80, 102, 59, 25], [39, 82, 78, 121, 59, 102, 25, 0, 0, 0, 5]],
    "ph-stack-minus": [[2207702715], [32, 28, 128, 133, 78, 74, 95], [100, 107, 132, 119, 116, 113, 5]],
    "ph-stamp": [[1237864137], [35, 28, 125, 115, 80, 82, 84], [35, 118, 125, 130, 80, 124, 16]],
    "ph-star-and-crescent": [[3421917142], [28, 35, 96, 126, 60, 81, 73], [89, 53, 139, 108, 112, 81, 27]],
    "ph-strategy": [[1039569206], [79, 35, 110, 98, 95, 62, 33], [39, 89, 74, 125, 57, 107, 30], [39, 50, 67, 80, 53, 65, 19], [100, 93, 128, 123, 114, 108, 18]],
    "ph-subtitles": [[3322177029], [28, 43, 132, 117, 80, 83, 100], [43, 93, 96, 103, 69, 98, 11, 0, 511, 51, 5], [64, 79, 117, 89, 91, 84, 11, 0, 511, 51, 5], [100, 93, 117, 103, 109, 98, 3, 0, 511, 51, 5], [43, 79, 60, 89, 51, 84, 3, 0, 511, 51, 5]],
    "ph-subtitles-slash": [[2225631127], [28, 35, 132, 125, 78, 82, 100], [43, 79, 60, 89, 51, 84, 3, 0, 511, 51, 5]],
    "ph-sun": [[3133678363], [50, 50, 110, 112, 80, 81, 68], [25, 75, 46, 87, 35, 81, 4], [114, 75, 135, 87, 125, 81, 4], [104, 39, 121, 58, 112, 49, 4], [39, 39, 56, 58, 48, 49, 4], [39, 104, 56, 123, 48, 113, 4], [104, 104, 121, 123, 112, 113, 4], [75, 114, 85, 137, 80, 126, 4], [75, 25, 85, 47, 80, 36, 4]],
    "ph-sun-dim": [[1017439084], [50, 50, 110, 112, 80, 81, 77], [43, 104, 56, 119, 50, 112, 3], [104, 104, 117, 119, 111, 112, 3], [104, 43, 117, 58, 111, 50, 3], [43, 43, 56, 58, 49, 50, 3], [32, 75, 46, 87, 39, 81, 3], [114, 75, 128, 87, 121, 81, 3], [75, 114, 85, 130, 80, 122, 3], [75, 32, 85, 47, 80, 40, 3]],
    "ph-sun-horizon": [[1891600414], [25, 53, 135, 101, 80, 82, 68], [39, 107, 121, 119, 80, 113, 18], [114, 61, 132, 76, 123, 68, 3], [28, 61, 46, 76, 37, 68, 3], [53, 35, 67, 54, 60, 45, 3], [93, 35, 107, 54, 100, 45, 3]],
    "ph-swimming-pool": [[1953872138], [32, 93, 128, 130, 80, 111, 57], [57, 32, 103, 94, 80, 63, 43]],
    "ph-tag": [[1197552685], [35, 35, 135, 135, 79, 79, 100], [53, 53, 67, 67, 60, 60, 4, 0, 511, 51, 8]],
    "ph-television": [[2174536849], [32, 28, 128, 123, 74, 82, 96], [100, 89, 114, 105, 107, 97, 2], [100, 68, 114, 83, 107, 76, 2]],
    "ph-terminal-window": [[1782845090], [32, 39, 128, 121, 79, 81, 100], [79, 89, 107, 99, 93, 94, 6, 0, 511, 51, 3]],
    "ph-textbox": [[4207349074], [25, 39, 135, 121, 76, 80, 100], [39, 68, 63, 92, 51, 77, 9, 0, 511, 51, 5]],
    "ph-thermometer": [[3001355829], [46, 25, 107, 137, 76, 85, 90], [104, 46, 132, 76, 118, 61, 10]],
    "ph-thermometer-cold": [[2032519223], [46, 25, 107, 137, 76, 85, 86], [101, 39, 138, 77, 120, 59, 14]],
    "ph-thermometer-hot": [[1633901375], [46, 25, 107, 137, 76, 85, 87], [100, 50, 135, 80, 118, 65, 13]],
    "ph-three-d": [[2435103279], [32, 39, 128, 121, 81, 80, 100], [43, 53, 74, 107, 61, 78, 24, 0, 511, 51, 5]],
    "ph-timer": [[117999262], [35, 39, 125, 130, 80, 84, 96], [64, 25, 96, 36, 80, 31, 4]],
    "ph-tip-jar": [[1603047808], [39, 28, 121, 132, 80, 79, 100], [64, 61, 96, 114, 80, 87, 21, 0, 511, 51, 8]],
    "ph-tire": [[365672009], [35, 32, 132, 130, 75, 83, 87], [86, 57, 110, 103, 98, 80, 13]],
    "ph-toilet-paper": [[2804674325], [28, 35, 132, 126, 73, 79, 97], [89, 71, 107, 83, 98, 77, 3], [44, 70, 58, 83, 51, 76, 3, 0, 511, 51, 5]],
    "ph-train": [[3435534463], [39, 32, 121, 135, 80, 79, 100], [53, 93, 67, 107, 60, 100, 3, 0, 511, 0, 3], [93, 93, 107, 107, 100, 100, 3, 0, 511, 0, 3]],
    "ph-train-regional": [[2098990726], [35, 32, 125, 137, 80, 87, 93], [61, 57, 99, 69, 80, 63, 7]],
    "ph-train-simple": [[3708303196], [39, 32, 121, 137, 80, 74, 96], [53, 93, 67, 108, 60, 101, 2], [93, 93, 107, 108, 100, 101, 2]],
    "ph-tram": [[449079e3], [39, 25, 121, 137, 80, 75, 95], [53, 93, 67, 108, 60, 101, 2], [93, 93, 107, 108, 100, 101, 2]],
    "ph-trash": [[2257813612], [35, 28, 125, 125, 80, 77, 100], [64, 64, 74, 103, 69, 84, 9, 0, 511, 51, 9], [86, 64, 96, 103, 91, 84, 9, 0, 511, 51, 9]],
    "ph-trash-simple": [[2999906923], [35, 43, 125, 126, 80, 84, 93], [57, 28, 103, 40, 80, 34, 7]],
    "ph-trolley": [[4270325255], [28, 39, 135, 112, 84, 81, 93], [111, 114, 128, 133, 120, 124, 3], [46, 114, 63, 133, 55, 124, 3]],
    "ph-trolley-suitcase": [[2406687345], [28, 32, 135, 112, 84, 76, 93], [111, 114, 128, 133, 120, 124, 4], [46, 114, 63, 133, 55, 124, 4]],
    "ph-upload": [[2104446584], [28, 28, 132, 121, 81, 85, 100], [100, 91, 114, 105, 107, 98, 4, 0, 511, 51, 7]],
    "ph-user-check": [[10779817], [28, 35, 114, 119, 71, 81, 93], [107, 75, 139, 101, 123, 88, 7]],
    "ph-user-focus": [[3785593212], [35, 53, 125, 126, 80, 92, 78], [98, 35, 125, 63, 114, 46, 11], [35, 35, 62, 63, 45, 46, 11]],
    "ph-user-gear": [[2631439552], [28, 35, 114, 119, 71, 81, 87], [107, 66, 139, 103, 123, 84, 13]],
    "ph-user-list": [[1857236214], [25, 46, 92, 115, 58, 85, 71], [89, 53, 139, 65, 114, 59, 11], [89, 75, 139, 87, 114, 81, 11], [100, 97, 139, 108, 120, 102, 8]],
    "ph-user-minus": [[1823615473], [28, 35, 114, 119, 71, 81, 95], [107, 79, 139, 90, 123, 85, 5]],
    "ph-user-plus": [[3480663514], [28, 35, 114, 119, 71, 81, 92], [107, 68, 139, 101, 123, 84, 8]],
    "ph-user-sound": [[3189542228], [28, 39, 114, 123, 71, 85, 85], [120, 43, 135, 101, 128, 72, 9], [107, 48, 121, 95, 114, 72, 7]],
    "ph-vibrate": [[2679091088], [53, 35, 107, 126, 80, 81, 79], [39, 57, 49, 105, 44, 81, 6], [111, 57, 121, 105, 116, 81, 6], [25, 64, 35, 98, 30, 81, 4], [125, 64, 135, 98, 130, 81, 4]],
    "ph-video": [[1512900632], [32, 39, 128, 108, 80, 74, 87], [32, 111, 128, 123, 80, 117, 13]],
    "ph-video-conference": [[37302583], [32, 39, 128, 123, 75, 81, 96], [102, 55, 116, 71, 109, 63, 2], [102, 91, 116, 107, 109, 99, 2]],
    "ph-virtual-reality": [[927715775], [21, 43, 139, 117, 81, 80, 100], [82, 61, 110, 99, 95, 79, 19, 0, 511, 51, 3], [48, 61, 80, 99, 64, 78, 15, 0, 511, 51, 3]],
    "ph-virus": [[2616099185], [25, 25, 135, 135, 80, 80, 100], [93, 71, 110, 89, 102, 80, 5, 0, 511, 51, 3], [71, 93, 89, 110, 80, 102, 5, 0, 511, 51, 3]],
    "ph-visor": [[833550674], [21, 46, 139, 114, 80, 78, 100], [53, 61, 107, 71, 80, 66, 14, 0, 511, 51, 5]],
    "ph-wallet": [[212303250], [35, 35, 128, 117, 80, 73, 100], [97, 75, 110, 89, 103, 82, 4, 0, 511, 51, 9]],
    "ph-warning": [[1419768973], [28, 32, 132, 125, 80, 90, 100], [75, 64, 85, 92, 80, 78, 7, 0, 511, 51, 6], [73, 97, 87, 110, 80, 103, 4, 0, 511, 51, 5]],
    "ph-warning-circle": [[834010172], [32, 32, 128, 128, 80, 80, 100], [75, 53, 85, 89, 80, 71, 10, 0, 511, 51, 5], [73, 93, 87, 107, 80, 100, 4, 0, 511, 51, 5]],
    "ph-warning-diamond": [[3159343791], [28, 28, 132, 132, 80, 80, 100], [75, 53, 85, 89, 80, 71, 10, 0, 511, 51, 5], [73, 93, 87, 107, 80, 100, 4, 0, 511, 51, 4]],
    "ph-warning-octagon": [[1057465555], [32, 32, 128, 128, 80, 80, 100], [75, 53, 85, 89, 80, 71, 10, 0, 511, 51, 5], [73, 93, 87, 107, 80, 100, 4, 0, 511, 51, 5]],
    "ph-wind": [[4006116949], [32, 53, 132, 87, 93, 75, 40], [35, 89, 107, 123, 79, 102, 32], [28, 39, 92, 72, 68, 59, 29]],
    "ph-x-circle": [[3478653531], [32, 32, 128, 128, 80, 80, 100], [61, 61, 99, 99, 80, 80, 23, 0, 511, 51, 9]],
    "ph-x-square": [[1068005463], [35, 35, 125, 125, 80, 80, 100], [61, 61, 99, 99, 80, 80, 19, 0, 511, 51, 9]],
    "ph-yin-yang": [[1179300522], [32, 32, 128, 130, 85, 86, 98], [73, 52, 87, 67, 80, 59, 2], [73, 95, 87, 108, 80, 102, 3, 0, 511, 51, 5]],
    "tb-ad": [[638580738], [31, 40, 129, 120, 80, 81, 100], [50, 59, 81, 101, 66, 80, 19, 0, 511, 76, 3], [83, 59, 110, 101, 99, 83, 14, 0, 511, 76, 3]],
    "tb-ad-circle": [[1067041076], [26, 26, 134, 134, 80, 80, 100], [83, 59, 110, 101, 96, 80, 17, 0, 511, 76, 4], [50, 59, 77, 101, 63, 80, 17, 0, 511, 76, 4]],
    "tb-alarm-minus": [[2761726026], [37, 35, 123, 125, 80, 78, 100], [64, 79, 96, 91, 80, 85, 9, 0, 511, 76, 8]],
    "tb-alarm-plus": [[309400008], [37, 35, 123, 125, 80, 79, 100], [64, 69, 96, 101, 80, 85, 14, 0, 511, 76, 4]],
    "tb-alarm-snooze": [[2846384852], [37, 35, 123, 125, 80, 79, 100], [64, 69, 96, 101, 80, 85, 20, 0, 511, 76, 4]],
    "tb-alert-circle": [[3446674860], [31, 31, 129, 129, 80, 80, 100], [74, 55, 86, 86, 80, 71, 9, 0, 511, 76, 8], [74, 93, 86, 105, 80, 99, 3, 0, 511, 76, 8]],
    "tb-alert-hexagon": [[4255485332], [31, 26, 129, 134, 80, 79, 100], [74, 55, 86, 86, 80, 71, 8, 0, 511, 76, 8], [74, 93, 86, 105, 80, 99, 3, 0, 511, 76, 8]],
    "tb-alert-octagon": [[2827947248], [31, 31, 129, 129, 80, 80, 100], [74, 55, 86, 86, 80, 71, 8, 0, 511, 76, 8], [74, 93, 86, 105, 80, 99, 3, 0, 511, 76, 8]],
    "tb-alert-square": [[3865696636], [31, 31, 129, 129, 80, 80, 100], [74, 55, 86, 86, 80, 71, 8, 0, 511, 76, 8], [74, 93, 86, 105, 80, 99, 2, 0, 511, 76, 8]],
    "tb-alert-square-rounded": [[1395781404], [31, 31, 129, 129, 80, 80, 100], [74, 55, 86, 86, 80, 71, 8, 0, 511, 76, 8], [74, 93, 86, 105, 80, 99, 3, 0, 511, 76, 8]],
    "tb-alert-triangle": [[1324414966], [26, 29, 134, 125, 80, 87, 100], [74, 59, 86, 91, 80, 75, 8, 0, 511, 76, 3], [74, 93, 86, 105, 80, 99, 3, 0, 511, 76, 3]],
    "tb-alien": [[1083108966], [35, 31, 125, 129, 80, 80, 100], [55, 69, 77, 91, 66, 80, 7, 0, 511, 76, 3], [83, 69, 105, 91, 94, 80, 7, 0, 511, 76, 3]],
    "tb-align-box-center-middle": [[1364611944], [31, 31, 129, 129, 80, 80, 100], [59, 74, 101, 86, 80, 80, 9, 0, 511, 76, 3], [64, 59, 96, 72, 80, 66, 7, 0, 511, 76, 3], [69, 88, 91, 101, 80, 94, 5, 0, 511, 76, 3]],
    "tb-analyze": [[3643019994], [35, 35, 125, 126, 80, 81, 69], [59, 59, 101, 102, 80, 81, 31]],
    "tb-apps": [[1479949840], [35, 83, 77, 126, 56, 105, 29], [83, 83, 125, 126, 104, 105, 29], [35, 35, 77, 78, 56, 57, 29], [83, 35, 125, 78, 104, 57, 13], [35, 83, 77, 125, 56, 104, 28, 0, 0, 0, 7]],
    "tb-archive": [[3712088410], [31, 35, 129, 125, 80, 75, 100], [64, 74, 96, 86, 80, 80, 7, 0, 511, 76, 8]],
    "tb-arrow-autofit-content": [[4194051712], [35, 83, 125, 126, 80, 105, 65], [83, 35, 129, 78, 109, 57, 17], [31, 35, 77, 78, 51, 57, 17]],
    "tb-arrow-big-down-line": [[1809540704], [37, 31, 123, 127, 80, 77, 100], [59, 31, 101, 43, 80, 37, 13, 0, 0, 0, 3]],
    "tb-arrow-big-down-lines": [[1836969864], [37, 31, 123, 127, 80, 77, 100], [59, 31, 101, 43, 80, 37, 13, 0, 0, 0, 3]],
    "tb-arrow-big-left-line": [[3513612012], [33, 37, 115, 124, 75, 81, 91], [117, 59, 129, 102, 123, 81, 9]],
    "tb-arrow-big-left-lines": [[64165428], [33, 37, 101, 124, 70, 81, 81], [102, 59, 115, 102, 109, 81, 10], [117, 59, 129, 102, 123, 81, 9]],
    "tb-arrow-big-right-line": [[336210674], [45, 37, 127, 124, 85, 81, 91], [31, 59, 43, 102, 37, 81, 9]],
    "tb-arrow-big-right-lines": [[4174555820], [59, 37, 127, 124, 90, 81, 81], [45, 59, 58, 102, 51, 81, 10], [31, 59, 43, 102, 37, 81, 9]],
    "tb-arrow-big-up-line": [[4178525868], [37, 33, 123, 129, 80, 83, 100], [59, 117, 101, 129, 80, 123, 13, 0, 0, 0, 3]],
    "tb-arrow-big-up-lines": [[3355086830], [37, 33, 123, 129, 80, 83, 100], [59, 117, 101, 129, 80, 123, 13, 0, 0, 0, 3]],
    "tb-arrow-move-down": [[296208232], [59, 69, 101, 131, 80, 106, 58], [64, 31, 96, 64, 80, 47, 42]],
    "tb-arrow-move-left": [[590699770], [31, 59, 91, 102, 56, 81, 59], [98, 64, 129, 98, 114, 81, 41]],
    "tb-arrow-move-right": [[675784392], [69, 59, 129, 102, 104, 81, 59], [31, 64, 62, 98, 47, 81, 41]],
    "tb-arrow-move-up": [[1079304130], [59, 31, 101, 93, 80, 56, 57], [64, 98, 96, 131, 80, 114, 43]],
    "tb-artboard": [[2109724798], [55, 55, 105, 107, 80, 81, 65], [31, 55, 48, 69, 39, 62, 5], [112, 55, 129, 69, 121, 62, 5], [31, 93, 48, 107, 39, 100, 5], [112, 93, 129, 107, 121, 100, 5], [55, 112, 67, 131, 61, 122, 4], [93, 112, 105, 131, 99, 122, 4], [55, 31, 67, 50, 61, 40, 4], [93, 31, 105, 50, 99, 40, 4]],
    "tb-article": [[233223582], [31, 35, 129, 125, 80, 80, 100], [50, 55, 110, 67, 80, 61, 11, 0, 511, 76, 7], [50, 74, 110, 86, 80, 80, 11, 0, 511, 76, 8], [50, 93, 110, 105, 80, 99, 11, 0, 511, 76, 7]],
    "tb-atom-2": [[2178211714], [31, 59, 129, 127, 80, 93, 69], [46, 30, 113, 54, 80, 42, 23], [74, 117, 86, 131, 80, 124, 3], [31, 59, 43, 74, 37, 66, 3], [117, 59, 129, 74, 123, 66, 3]],
    "tb-automatic-gearbox": [[1274896354], [31, 31, 91, 121, 59, 74, 60], [98, 55, 125, 93, 109, 71, 20], [98, 98, 125, 131, 110, 114, 20]],
    "tb-backspace": [[1604784746], [34, 45, 129, 115, 87, 80, 100], [74, 64, 105, 96, 90, 80, 20, 0, 511, 76, 7]],
    "tb-badge-3d": [[475134416], [31, 40, 129, 120, 80, 80, 100], [83, 59, 110, 101, 96, 80, 18, 0, 511, 76, 6], [50, 59, 77, 101, 64, 80, 16, 0, 511, 76, 6]],
    "tb-badge-4k": [[2972555008], [31, 40, 129, 120, 81, 80, 100], [83, 59, 110, 101, 95, 80, 17, 0, 511, 76, 6], [50, 59, 77, 101, 65, 78, 15, 0, 511, 76, 6]],
    "tb-badge-8k": [[1381333424], [31, 40, 129, 120, 80, 80, 100], [50, 59, 77, 101, 63, 80, 18, 0, 511, 76, 6], [83, 59, 110, 101, 95, 80, 17, 0, 511, 76, 6]],
    "tb-badge-ad": [[1815501494], [31, 40, 129, 120, 80, 80, 100], [83, 59, 110, 101, 96, 80, 17, 0, 511, 76, 6], [50, 59, 77, 101, 63, 80, 17, 0, 511, 76, 6]],
    "tb-badge-ar": [[3695005986], [31, 40, 129, 120, 80, 80, 100], [83, 59, 110, 101, 96, 80, 18, 0, 511, 76, 6], [50, 59, 77, 101, 63, 80, 17, 0, 511, 76, 6]],
    "tb-badge-cc": [[3223739062], [31, 40, 129, 120, 80, 80, 100], [83, 59, 110, 101, 96, 80, 16, 0, 511, 76, 6], [50, 59, 77, 101, 63, 80, 16, 0, 511, 76, 6]],
    "tb-badge-hd": [[2242526032], [31, 40, 129, 120, 80, 80, 100], [83, 59, 110, 101, 96, 80, 17, 0, 511, 76, 6], [50, 59, 77, 101, 64, 80, 17, 0, 511, 76, 6]],
    "tb-badge-sd": [[3275515044], [31, 40, 129, 120, 80, 80, 100], [83, 59, 110, 101, 96, 80, 18, 0, 511, 76, 6], [50, 59, 77, 101, 63, 80, 17, 0, 511, 76, 6]],
    "tb-badge-tm": [[3154383238], [31, 40, 129, 120, 80, 79, 100], [79, 59, 110, 101, 94, 79, 20, 0, 511, 76, 3], [45, 59, 77, 101, 61, 75, 13, 0, 511, 76, 3]],
    "tb-badge-vo": [[3885183958], [31, 40, 129, 120, 81, 80, 100], [83, 59, 110, 101, 97, 80, 17, 0, 511, 76, 3], [50, 59, 81, 101, 66, 78, 15, 0, 511, 76, 3]],
    "tb-badge-vr": [[3400041770], [31, 40, 129, 120, 81, 80, 100], [83, 59, 110, 101, 96, 80, 18, 0, 511, 76, 3], [50, 59, 81, 101, 66, 78, 15, 0, 511, 76, 3]],
    "tb-badge-wc": [[3508493820], [31, 40, 129, 120, 79, 80, 100], [47, 59, 110, 101, 78, 80, 36, 0, 511, 76, 4]],
    "tb-ball-bowling": [[2987020972], [31, 31, 129, 129, 81, 79, 100], [69, 59, 81, 72, 75, 66, 3, 0, 511, 76, 4], [83, 74, 96, 86, 90, 80, 3, 0, 511, 76, 4], [88, 55, 101, 67, 94, 61, 3, 0, 511, 76, 4]],
    "tb-battery-2": [[2731665124], [35, 50, 125, 110, 76, 80, 100], [64, 64, 77, 96, 70, 80, 10, 0, 511, 76, 3]],
    "tb-battery-3": [[210524872], [35, 50, 125, 110, 77, 80, 100], [64, 64, 77, 96, 70, 80, 9, 0, 511, 76, 3], [79, 64, 91, 96, 85, 80, 9, 0, 511, 76, 3]],
    "tb-battery-4": [[1394715780], [35, 50, 125, 110, 78, 80, 100], [64, 64, 77, 96, 70, 80, 9, 0, 511, 76, 3], [79, 64, 91, 96, 85, 80, 8, 0, 511, 76, 3]],
    "tb-battery-automotive": [[1371456900], [31, 31, 129, 120, 81, 78, 100], [86, 67, 113, 93, 99, 80, 9, 0, 511, 76, 5], [47, 74, 74, 86, 61, 80, 6, 0, 511, 76, 5]],
    "tb-battery-vertical-2": [[3149981984], [50, 35, 110, 125, 80, 84, 100], [64, 83, 96, 96, 80, 90, 10, 0, 511, 76, 3]],
    "tb-battery-vertical-3": [[2214535374], [50, 35, 110, 125, 80, 83, 100], [64, 83, 96, 96, 80, 90, 9, 0, 511, 76, 3], [64, 69, 96, 81, 80, 75, 9, 0, 511, 76, 3]],
    "tb-battery-vertical-4": [[3265313560], [50, 35, 110, 125, 80, 82, 100], [64, 83, 96, 96, 80, 90, 9, 0, 511, 76, 3], [64, 69, 96, 81, 80, 75, 8, 0, 511, 76, 3]],
    "tb-bed-flat": [[2420757672], [31, 55, 129, 105, 81, 82, 100], [31, 59, 62, 91, 46, 75, 21, 0, 0, 0, 3]],
    "tb-bike": [[667626834], [26, 31, 120, 131, 73, 85, 72], [93, 88, 134, 131, 114, 110, 28]],
    "tb-bounce-left": [[2017591364], [59, 74, 125, 126, 87, 100, 60], [35, 40, 67, 74, 51, 57, 40]],
    "tb-bounce-right": [[3537844260], [35, 74, 101, 126, 73, 100, 60], [93, 40, 125, 74, 109, 57, 40]],
    "tb-bowl-spoon": [[1260683736], [31, 69, 129, 131, 80, 97, 76], [40, 31, 125, 64, 75, 47, 24]],
    "tb-box-align-bottom": [[2158738278], [35, 83, 125, 126, 80, 104, 84], [35, 35, 48, 50, 42, 43, 3], [59, 35, 72, 50, 66, 43, 3], [88, 35, 101, 50, 94, 43, 3], [112, 35, 125, 50, 118, 43, 3], [35, 59, 48, 74, 42, 67, 3], [112, 59, 125, 74, 118, 67, 3]],
    "tb-box-align-bottom-left": [[689707212], [35, 79, 81, 126, 58, 102, 66], [35, 35, 48, 50, 42, 43, 4], [59, 35, 72, 50, 66, 43, 4], [88, 35, 101, 50, 94, 43, 4], [112, 35, 125, 50, 118, 43, 4], [35, 59, 48, 74, 42, 67, 4], [112, 59, 125, 74, 118, 67, 4], [88, 112, 101, 126, 94, 119, 4], [112, 88, 125, 102, 118, 95, 4], [112, 112, 125, 126, 118, 119, 4]],
    "tb-box-align-bottom-right": [[3951561324], [79, 79, 125, 126, 102, 102, 66], [35, 35, 48, 50, 42, 43, 4], [59, 35, 72, 50, 66, 43, 4], [88, 35, 101, 50, 94, 43, 4], [112, 35, 125, 50, 118, 43, 4], [35, 59, 48, 74, 42, 67, 4], [112, 59, 125, 74, 118, 67, 4], [35, 88, 48, 102, 42, 95, 4], [59, 112, 72, 126, 66, 119, 4], [35, 112, 48, 126, 42, 119, 4]],
    "tb-box-align-left": [[1483393630], [35, 35, 77, 126, 56, 81, 84], [88, 35, 101, 50, 94, 43, 3], [112, 35, 125, 50, 118, 43, 3], [112, 59, 125, 74, 118, 66, 3], [88, 112, 101, 126, 94, 119, 3], [112, 88, 125, 102, 118, 95, 3], [112, 112, 125, 126, 118, 119, 3]],
    "tb-box-align-right": [[2662456748], [83, 35, 125, 126, 104, 81, 84], [35, 35, 48, 50, 42, 43, 3], [59, 35, 72, 50, 66, 43, 3], [35, 59, 48, 74, 42, 66, 3], [35, 112, 48, 126, 42, 119, 3], [59, 112, 72, 126, 66, 119, 3], [35, 88, 48, 102, 42, 95, 3]],
    "tb-box-align-top": [[4241127480], [35, 35, 125, 78, 80, 57, 84], [59, 112, 72, 126, 66, 119, 3], [112, 112, 125, 126, 118, 119, 3], [35, 88, 48, 102, 42, 95, 3], [112, 88, 125, 102, 118, 95, 3], [35, 112, 48, 126, 42, 119, 3], [88, 112, 101, 126, 94, 119, 3]],
    "tb-box-align-top-left": [[3459626356], [35, 35, 81, 83, 58, 59, 66], [88, 35, 101, 50, 94, 43, 4], [112, 35, 125, 50, 118, 43, 4], [112, 59, 125, 74, 118, 66, 4], [35, 88, 48, 102, 42, 95, 4], [59, 112, 72, 126, 66, 119, 4], [112, 112, 125, 126, 118, 119, 4], [112, 88, 125, 102, 118, 95, 4], [35, 112, 48, 126, 42, 119, 4], [88, 112, 101, 126, 94, 119, 4]],
    "tb-box-align-top-right": [[1056815054], [79, 35, 125, 83, 102, 59, 66], [35, 35, 48, 50, 42, 43, 4], [59, 35, 72, 50, 66, 43, 4], [35, 59, 48, 74, 42, 67, 4], [35, 88, 48, 102, 42, 95, 4], [59, 112, 72, 126, 66, 119, 4], [88, 112, 101, 126, 94, 119, 4], [112, 88, 125, 102, 118, 95, 4], [35, 112, 48, 126, 42, 119, 4], [112, 112, 125, 126, 118, 119, 4]],
    "tb-brightness-down": [[1609831406], [59, 59, 101, 102, 80, 81, 60], [40, 74, 53, 88, 46, 81, 5], [107, 74, 120, 88, 114, 81, 5], [50, 50, 62, 64, 56, 57, 5], [98, 50, 110, 64, 104, 57, 5], [74, 40, 86, 54, 80, 47, 5], [50, 98, 62, 112, 56, 105, 5], [98, 98, 110, 112, 104, 105, 5], [74, 107, 86, 122, 80, 114, 5]],
    "tb-brightness-up": [[2498095020], [59, 59, 101, 102, 80, 81, 43], [35, 74, 58, 88, 46, 81, 7], [43, 98, 62, 119, 53, 108, 7], [98, 98, 117, 119, 107, 108, 7], [43, 43, 62, 64, 53, 54, 7], [98, 43, 117, 64, 107, 54, 7], [107, 74, 129, 88, 118, 81, 7], [74, 107, 86, 131, 80, 119, 7], [74, 31, 86, 54, 80, 43, 7]],
    "tb-bubble-text": [[2824556580], [30, 31, 134, 129, 80, 78, 100], [50, 64, 110, 77, 80, 70, 15, 0, 511, 76, 3]],
    "tb-bulb": [[3382933582], [43, 31, 117, 131, 80, 82, 92], [31, 74, 48, 88, 39, 81, 4], [112, 74, 129, 88, 121, 81, 4], [74, 31, 86, 48, 80, 39, 5, 0, 0, 0, 3]],
    "tb-calculator": [[933390558], [35, 31, 125, 129, 80, 78, 100], [55, 83, 67, 96, 61, 90, 2, 0, 511, 76, 3], [74, 83, 86, 96, 80, 90, 2, 0, 511, 76, 3], [93, 83, 105, 96, 99, 90, 2, 0, 511, 76, 3]],
    "tb-calendar-event": [[3246167920], [35, 31, 125, 131, 80, 78, 93], [55, 88, 77, 112, 66, 100, 7]],
    "tb-candle": [[2317368642], [59, 26, 101, 129, 80, 82, 100], [64, 26, 96, 62, 80, 45, 29, 0, 0, 0, 3]],
    "tb-caret-left-right": [[42733908], [83, 45, 125, 117, 99, 81, 50], [35, 45, 77, 117, 61, 81, 50]],
    "tb-caret-up-down": [[3458223204], [45, 83, 115, 126, 80, 99, 50], [45, 35, 115, 78, 80, 62, 50]],
    "tb-carousel-horizontal": [[516326894], [50, 40, 110, 121, 80, 81, 73], [26, 50, 48, 112, 39, 81, 13], [112, 50, 134, 112, 121, 81, 13]],
    "tb-carousel-vertical": [[3710851644], [40, 26, 120, 134, 80, 80, 100], [50, 112, 110, 134, 80, 121, 20, 0, 0, 0, 3], [50, 26, 110, 48, 80, 39, 20, 0, 0, 0, 3]],
    "tb-cash-banknote": [[1860678310], [31, 45, 129, 115, 80, 80, 100], [103, 74, 115, 86, 109, 80, 2, 0, 511, 76, 3]],
    "tb-category": [[2803783452], [35, 35, 77, 78, 56, 57, 26], [83, 35, 125, 78, 104, 57, 26], [35, 83, 77, 126, 56, 105, 26], [83, 83, 125, 126, 104, 105, 21]],
    "tb-charging-pile": [[3659359968], [31, 35, 125, 125, 77, 81, 100], [52, 71, 79, 108, 66, 90, 11, 0, 511, 76, 5]],
    "tb-chart-area": [[784375070], [35, 45, 125, 102, 85, 80, 76], [35, 107, 125, 121, 80, 114, 24]],
    "tb-chart-bubble": [[2360130084], [64, 31, 120, 88, 92, 59, 54], [31, 79, 72, 121, 51, 100, 29], [83, 98, 115, 131, 99, 114, 17]],
    "tb-chart-donut": [[1159020304], [31, 32, 128, 131, 73, 88, 83], [88, 33, 127, 74, 105, 56, 17]],
    "tb-chart-pie": [[629101996], [31, 32, 128, 131, 73, 88, 84], [88, 33, 127, 74, 105, 57, 16]],
    "tb-circle-arrow-down-left": [[1682449336], [31, 31, 129, 129, 79, 81, 100], [59, 59, 101, 101, 78, 82, 28, 0, 511, 76, 6]],
    "tb-circle-arrow-down-right": [[1889028478], [31, 31, 129, 129, 81, 81, 100], [59, 59, 101, 101, 82, 82, 28, 0, 511, 76, 6]],
    "tb-circle-arrow-up-left": [[1372066512], [31, 31, 129, 129, 79, 79, 100], [59, 59, 101, 101, 78, 78, 28, 0, 511, 76, 6]],
    "tb-circle-arrow-up-right": [[2601435668], [31, 31, 129, 129, 81, 79, 100], [59, 59, 101, 101, 82, 78, 28, 0, 511, 76, 6]],
    "tb-circle-check": [[3170250458], [31, 31, 129, 129, 80, 80, 100], [59, 64, 101, 96, 80, 81, 15, 0, 511, 76, 8]],
    "tb-circle-chevron-down": [[820200946], [31, 31, 129, 129, 80, 80, 100], [59, 69, 101, 96, 80, 81, 16, 0, 511, 76, 8]],
    "tb-circle-chevron-left": [[1422162036], [31, 31, 129, 129, 80, 80, 100], [64, 59, 91, 101, 79, 80, 16, 0, 511, 76, 8]],
    "tb-circle-chevron-right": [[209784768], [31, 31, 129, 129, 80, 80, 100], [69, 59, 96, 101, 81, 80, 16, 0, 511, 76, 8]],
    "tb-circle-chevron-up": [[1716000074], [31, 31, 129, 129, 80, 80, 100], [59, 64, 101, 91, 80, 79, 16, 0, 511, 76, 8]],
    "tb-circle-chevrons-down": [[3498565416], [31, 31, 129, 129, 80, 80, 100], [59, 59, 101, 105, 80, 81, 26, 0, 511, 76, 4]],
    "tb-circle-chevrons-left": [[1993215430], [31, 31, 129, 129, 80, 80, 100], [55, 59, 101, 101, 79, 80, 26, 0, 511, 76, 4]],
    "tb-circle-chevrons-up": [[910237794], [31, 31, 129, 129, 80, 80, 100], [59, 55, 101, 101, 80, 79, 26, 0, 511, 76, 4]],
    "tb-circle-dot": [[371495358], [31, 31, 129, 129, 80, 80, 100], [69, 69, 91, 91, 80, 80, 10, 0, 511, 76, 9]],
    "tb-circle-letter-a": [[1423400708], [31, 31, 129, 129, 80, 80, 100], [64, 55, 96, 105, 80, 80, 28, 0, 511, 76, 6]],
    "tb-circle-letter-b": [[563970944], [31, 31, 129, 129, 80, 80, 100], [64, 55, 96, 105, 79, 80, 29, 0, 511, 76, 6]],
    "tb-circle-letter-c": [[3308422128], [31, 31, 129, 129, 80, 80, 100], [64, 55, 96, 105, 79, 80, 25, 0, 511, 76, 6]],
    "tb-circle-letter-d": [[4069965040], [31, 31, 129, 129, 80, 80, 100], [64, 55, 96, 105, 79, 80, 28, 0, 511, 76, 6]],
    "tb-circle-letter-e": [[1766765584], [31, 31, 129, 129, 79, 80, 100], [64, 55, 96, 105, 77, 80, 26, 0, 511, 76, 6]],
    "tb-circle-letter-f": [[3971434744], [31, 31, 129, 129, 79, 79, 100], [64, 55, 96, 105, 76, 76, 22, 0, 511, 76, 6]],
    "tb-circle-letter-g": [[179890614], [31, 31, 129, 129, 80, 80, 100], [64, 55, 96, 105, 80, 81, 27, 0, 511, 76, 6]],
    "tb-circle-letter-h": [[1781907610], [31, 31, 129, 129, 80, 80, 100], [64, 55, 96, 105, 80, 80, 28, 0, 511, 76, 6]],
    "tb-circle-letter-i": [[2114386130], [31, 31, 129, 129, 80, 80, 100], [74, 55, 86, 105, 80, 80, 14, 0, 511, 76, 9]],
    "tb-circle-letter-j": [[1771202416], [31, 31, 129, 129, 81, 80, 100], [64, 55, 96, 105, 82, 79, 24, 0, 511, 76, 6]],
    "tb-circle-letter-k": [[138376306], [31, 31, 129, 129, 79, 80, 100], [64, 55, 96, 105, 78, 80, 27, 0, 511, 76, 6]],
    "tb-circle-letter-l": [[3297931532], [31, 31, 129, 129, 79, 81, 100], [64, 55, 96, 105, 74, 85, 20, 0, 511, 76, 6]],
    "tb-circle-letter-m": [[1941539084], [31, 31, 129, 129, 80, 80, 100], [59, 55, 101, 105, 80, 79, 33, 0, 511, 76, 4]],
    "tb-circle-letter-n": [[2305072902], [31, 31, 129, 129, 80, 80, 100], [64, 55, 96, 105, 80, 80, 30, 0, 511, 76, 6]],
    "tb-circle-letter-o": [[1271958836], [31, 31, 129, 129, 80, 80, 100], [64, 55, 96, 105, 80, 80, 27, 0, 511, 76, 6]],
    "tb-circle-letter-p": [[2087144682], [31, 31, 129, 129, 79, 79, 100], [64, 55, 96, 105, 77, 76, 24, 0, 511, 76, 6]],
    "tb-circle-letter-q": [[2121223886], [31, 31, 129, 129, 80, 80, 100], [64, 55, 96, 105, 80, 81, 28, 0, 511, 76, 6]],
    "tb-circle-letter-r": [[1121992038], [31, 31, 129, 129, 80, 80, 100], [64, 55, 96, 105, 79, 79, 28, 0, 511, 76, 6]],
    "tb-circle-letter-s": [[1083870906], [31, 31, 129, 129, 80, 80, 100], [64, 55, 96, 105, 80, 80, 27, 0, 511, 76, 6]],
    "tb-circle-letter-t": [[3820754310], [31, 31, 129, 129, 80, 79, 100], [64, 55, 96, 105, 80, 75, 19, 0, 511, 76, 6]],
    "tb-circle-letter-u": [[1074268036], [31, 31, 129, 129, 80, 80, 100], [64, 55, 96, 105, 80, 80, 27, 0, 511, 76, 6]],
    "tb-circle-letter-v": [[3493844824], [31, 31, 129, 129, 80, 79, 100], [64, 55, 96, 105, 80, 77, 23, 0, 511, 76, 6]],
    "tb-circle-letter-w": [[3734934308], [31, 31, 129, 129, 80, 80, 100], [59, 55, 101, 105, 80, 81, 31, 0, 511, 76, 4]],
    "tb-circle-letter-x": [[1153717140], [31, 31, 129, 129, 80, 80, 100], [64, 55, 96, 105, 80, 80, 25, 0, 511, 76, 6]],
    "tb-circle-letter-y": [[1663820068], [31, 31, 129, 129, 80, 79, 100], [64, 55, 96, 105, 80, 76, 21, 0, 511, 76, 6]],
    "tb-circle-letter-z": [[3903897354], [31, 31, 129, 129, 80, 80, 100], [64, 55, 96, 105, 80, 80, 24, 0, 511, 76, 6]],
    "tb-circle-number-0": [[794693692], [31, 31, 129, 129, 80, 80, 100], [64, 55, 96, 105, 80, 80, 27, 0, 511, 76, 6]],
    "tb-circle-number-1": [[360314084], [31, 31, 129, 129, 80, 80, 100], [64, 55, 86, 105, 78, 78, 17, 0, 511, 76, 6]],
    "tb-circle-number-2": [[226884398], [31, 31, 129, 129, 80, 80, 100], [64, 55, 96, 105, 80, 80, 26, 0, 511, 76, 6]],
    "tb-circle-number-3": [[3414741628], [31, 31, 129, 129, 80, 80, 100], [64, 55, 96, 105, 82, 80, 27, 0, 511, 76, 6]],
    "tb-circle-number-4": [[740178824], [31, 31, 129, 129, 81, 79, 100], [64, 55, 96, 105, 82, 77, 24, 0, 511, 76, 6]],
    "tb-circle-number-5": [[1375205894], [31, 31, 129, 129, 80, 80, 100], [64, 55, 96, 105, 79, 80, 27, 0, 511, 76, 6]],
    "tb-circle-number-6": [[1961988268], [31, 31, 129, 129, 80, 80, 100], [64, 55, 96, 105, 79, 80, 29, 0, 511, 76, 6]],
    "tb-circle-number-7": [[2833075186], [31, 31, 129, 129, 80, 79, 100], [64, 55, 96, 105, 82, 75, 19, 0, 511, 76, 6]],
    "tb-circle-number-8": [[2600444952], [31, 31, 129, 129, 80, 80, 100], [64, 55, 96, 105, 80, 80, 30, 0, 511, 76, 6]],
    "tb-circle-number-9": [[1268898890], [31, 31, 129, 129, 80, 80, 100], [64, 55, 96, 105, 81, 80, 29, 0, 511, 76, 6]],
    "tb-circle-percentage": [[3610381484], [31, 31, 129, 129, 80, 80, 100], [59, 60, 72, 72, 66, 66, 3, 0, 511, 76, 4], [88, 89, 101, 101, 94, 95, 2, 0, 511, 76, 5]],
    "tb-circle-plus": [[2624974246], [31, 31, 129, 129, 80, 80, 100], [59, 59, 101, 101, 80, 80, 18, 0, 511, 76, 6]],
    "tb-circle-x": [[2541681176], [31, 31, 129, 129, 80, 80, 100], [64, 64, 96, 96, 80, 80, 18, 0, 511, 76, 9]],
    "tb-click": [[2780252480], [74, 74, 129, 131, 98, 99, 53], [43, 94, 66, 119, 55, 106, 10], [43, 43, 66, 68, 55, 55, 10], [94, 43, 117, 68, 105, 55, 10], [31, 74, 58, 88, 44, 81, 9], [74, 31, 86, 59, 80, 45, 8]],
    "tb-clipboard-check": [[3478320210], [40, 31, 120, 129, 80, 81, 100], [59, 74, 101, 105, 80, 90, 14, 0, 511, 76, 7]],
    "tb-clipboard-data": [[169541958], [40, 31, 120, 129, 80, 82, 100], [59, 79, 72, 110, 66, 94, 8, 0, 511, 76, 3], [88, 88, 101, 110, 94, 99, 5, 0, 511, 76, 3], [74, 93, 86, 110, 80, 102, 3, 0, 511, 76, 3]],
    "tb-clipboard-list": [[4038514360], [40, 31, 120, 129, 80, 81, 100], [79, 93, 101, 105, 90, 99, 5, 0, 511, 76, 7], [79, 74, 101, 86, 90, 80, 5, 0, 511, 76, 7], [59, 93, 72, 105, 66, 99, 2, 0, 511, 76, 7], [59, 74, 72, 86, 66, 80, 2, 0, 511, 76, 7]],
    "tb-clipboard-plus": [[747342784], [40, 31, 120, 129, 80, 81, 100], [64, 74, 96, 105, 80, 90, 12, 0, 511, 76, 9]],
    "tb-clipboard-smile": [[2161551740], [40, 31, 120, 129, 80, 81, 100], [64, 93, 96, 108, 80, 101, 8, 0, 511, 76, 3], [64, 79, 77, 91, 71, 85, 2, 0, 511, 76, 3], [83, 79, 96, 91, 90, 85, 2, 0, 511, 76, 3]],
    "tb-clipboard-text": [[3404283120], [40, 31, 120, 129, 80, 81, 100], [59, 93, 101, 105, 80, 99, 9, 0, 511, 76, 7], [59, 74, 101, 86, 80, 80, 9, 0, 511, 76, 7]],
    "tb-clipboard-typography": [[4152352304], [40, 31, 120, 129, 80, 81, 100], [59, 69, 101, 110, 80, 85, 20, 0, 511, 76, 6]],
    "tb-clipboard-x": [[156744308], [40, 31, 120, 129, 80, 81, 100], [64, 74, 96, 105, 80, 90, 17, 0, 511, 76, 9]],
    "tb-clock-hour-1": [[1975177364], [31, 31, 129, 129, 80, 78, 100], [74, 50, 96, 86, 83, 68, 14, 0, 511, 76, 3, 26, 80, 80]],
    "tb-clock-hour-11": [[2353487638], [31, 31, 129, 129, 80, 78, 100], [64, 50, 86, 86, 77, 68, 14, 0, 511, 76, 3, 26, 80, 80]],
    "tb-clock-hour-12": [[2418265364], [31, 31, 129, 129, 80, 79, 100], [74, 50, 86, 86, 80, 68, 10, 0, 511, 76, 6, 26, 80, 80]],
    "tb-clock-hour-5": [[2593115772], [31, 31, 129, 129, 80, 79, 100], [74, 50, 96, 101, 83, 76, 15, 0, 511, 76, 3, 26, 80, 80]],
    "tb-clock-hour-6": [[849307596], [31, 31, 129, 129, 80, 79, 100], [74, 50, 86, 103, 80, 77, 15, 0, 511, 76, 6, 26, 80, 80]],
    "tb-clock-hour-7": [[905624534], [31, 31, 129, 129, 80, 79, 100], [64, 50, 86, 101, 77, 76, 15, 0, 511, 76, 3, 26, 80, 80]],
    "tb-code-circle": [[715443172], [31, 31, 129, 129, 80, 80, 100], [55, 64, 77, 96, 67, 80, 10, 0, 511, 76, 6], [83, 64, 105, 96, 93, 80, 10, 0, 511, 76, 6]],
    "tb-confetti": [[3111893920], [31, 64, 96, 131, 61, 100, 60], [102, 102, 125, 126, 114, 114, 8], [102, 35, 125, 59, 114, 47, 8], [35, 35, 58, 59, 46, 47, 8], [102, 76, 125, 93, 114, 84, 6], [69, 35, 84, 59, 76, 47, 6], [83, 59, 101, 78, 92, 69, 5]],
    "tb-container": [[299014252], [55, 35, 105, 126, 80, 81, 79], [35, 35, 48, 50, 42, 43, 2], [112, 35, 125, 50, 118, 43, 2], [35, 55, 48, 69, 42, 62, 2], [112, 55, 125, 69, 118, 62, 2], [35, 74, 48, 88, 42, 81, 2], [112, 74, 125, 88, 118, 81, 2], [35, 93, 48, 107, 42, 100, 2], [112, 93, 125, 107, 118, 100, 2], [35, 112, 48, 126, 42, 119, 2], [112, 112, 125, 126, 118, 119, 2]],
    "tb-copy-check": [[1007389510], [31, 31, 129, 129, 79, 79, 100], [69, 74, 110, 105, 89, 90, 12, 0, 511, 76, 7]],
    "tb-copy-minus": [[2864034608], [31, 31, 129, 129, 78, 79, 100], [69, 83, 110, 96, 90, 90, 9, 0, 511, 76, 8]],
    "tb-copy-plus": [[1917082516], [31, 31, 129, 129, 79, 79, 100], [69, 69, 110, 110, 90, 90, 15, 0, 511, 76, 5]],
    "tb-copy-x": [[2090364580], [31, 31, 129, 129, 79, 79, 100], [71, 71, 108, 108, 89, 90, 17, 0, 511, 76, 7]],
    "tb-copyleft": [[2885578044], [31, 31, 129, 129, 81, 80, 100], [64, 59, 101, 101, 83, 80, 22, 0, 511, 76, 6]],
    "tb-credit-card": [[2083362140], [31, 40, 129, 120, 79, 79, 100], [69, 88, 91, 101, 80, 94, 5, 0, 511, 76, 7], [50, 88, 62, 101, 56, 94, 2, 0, 511, 76, 5]],
    "tb-current-location": [[2341531258], [26, 26, 134, 136, 80, 81, 72], [59, 59, 101, 102, 80, 81, 28]],
    "tb-device-cctv": [[893673774], [31, 31, 129, 131, 80, 74, 98], [74, 83, 86, 98, 80, 90, 2]],
    "tb-device-gamepad": [[74520566], [26, 45, 134, 115, 79, 80, 100], [45, 64, 77, 96, 61, 80, 12, 0, 511, 76, 6]],
    "tb-device-heart-monitor": [[752926430], [35, 35, 125, 125, 81, 80, 100], [83, 98, 96, 110, 90, 104, 2, 0, 511, 76, 3]],
    "tb-device-mobile": [[2311415728], [45, 31, 115, 129, 80, 80, 100], [74, 98, 86, 110, 80, 104, 3, 0, 511, 76, 8]],
    "tb-device-speaker": [[398417370], [40, 31, 120, 129, 80, 82, 100], [74, 50, 86, 62, 80, 56, 2, 0, 511, 76, 8]],
    "tb-device-tablet": [[1617554142], [40, 31, 120, 129, 80, 82, 100], [69, 93, 91, 115, 80, 104, 9, 0, 511, 76, 3]],
    "tb-device-tv-old": [[192386136], [31, 31, 129, 126, 76, 84, 97], [102, 74, 115, 102, 109, 88, 3]],
    "tb-device-unknown": [[112251928], [40, 31, 120, 129, 80, 80, 100], [67, 59, 96, 91, 83, 74, 14, 0, 511, 76, 3], [74, 93, 86, 105, 80, 99, 2, 0, 511, 76, 3]],
    "tb-dialpad": [[459229098], [64, 31, 96, 131, 80, 81, 43], [31, 31, 62, 98, 46, 64, 28], [98, 31, 129, 98, 114, 64, 28], [64, 31, 96, 62, 80, 46, 14, 0, 0, 0, 3], [64, 98, 96, 129, 80, 114, 14, 0, 0, 0, 3]],
    "tb-dice": [[1874961952], [31, 31, 129, 129, 80, 80, 100], [55, 88, 72, 105, 63, 97, 4, 0, 511, 76, 9], [88, 88, 105, 105, 97, 97, 4, 0, 511, 76, 9], [55, 55, 72, 72, 63, 63, 4, 0, 511, 76, 9], [88, 55, 105, 72, 97, 63, 4, 0, 511, 76, 9]],
    "tb-dice-1": [[2680672162], [31, 31, 129, 129, 80, 80, 100], [71, 71, 89, 89, 80, 80, 5, 0, 511, 76, 9]],
    "tb-dice-2": [[2069952458], [31, 31, 129, 129, 80, 80, 100], [83, 83, 101, 101, 92, 92, 5, 0, 511, 76, 9], [59, 59, 77, 77, 68, 68, 5, 0, 511, 76, 9]],
    "tb-dice-6": [[3713310128], [31, 31, 129, 129, 80, 80, 100], [55, 50, 72, 67, 63, 58, 4, 0, 511, 76, 5], [88, 50, 105, 67, 97, 58, 4, 0, 511, 76, 5], [55, 93, 72, 110, 63, 102, 4, 0, 511, 76, 5], [88, 93, 105, 110, 97, 102, 4, 0, 511, 76, 5], [55, 71, 72, 89, 63, 80, 4, 0, 511, 76, 5], [88, 71, 105, 89, 97, 80, 4, 0, 511, 76, 5]],
    "tb-direction-arrows": [[2887238700], [31, 31, 129, 129, 80, 80, 100], [69, 50, 91, 67, 80, 59, 6, 0, 511, 76, 4], [50, 69, 67, 91, 59, 80, 6, 0, 511, 76, 4], [93, 69, 110, 91, 101, 80, 6, 0, 511, 76, 4], [69, 93, 91, 110, 80, 101, 6, 0, 511, 76, 4]],
    "tb-discount": [[2169782632], [31, 31, 129, 129, 80, 80, 100], [59, 59, 101, 101, 80, 80, 24, 0, 511, 76, 6]],
    "tb-droplets": [[658148420], [31, 79, 129, 131, 80, 107, 67], [59, 31, 101, 83, 80, 59, 33]],
    "tb-ease-in-control-point": [[3265594084], [31, 31, 129, 121, 83, 86, 67], [88, 98, 129, 131, 111, 114, 33]],
    "tb-ease-in-out-control-points": [[2468729800], [31, 35, 129, 126, 80, 81, 54], [31, 26, 72, 59, 49, 43, 23], [88, 102, 129, 136, 111, 119, 23]],
    "tb-ease-out-control-point": [[211007684], [31, 40, 129, 131, 77, 76, 67], [31, 31, 72, 64, 49, 47, 33]],
    "tb-elevator": [[2013897916], [40, 35, 120, 125, 80, 80, 100], [64, 55, 96, 77, 80, 67, 10, 0, 511, 76, 7], [64, 83, 96, 105, 80, 93, 10, 0, 511, 76, 7]],
    "tb-exclamation-circle": [[968195032], [31, 31, 129, 129, 80, 80, 100], [74, 59, 86, 91, 80, 75, 9, 0, 511, 76, 3], [74, 93, 86, 105, 80, 99, 3, 0, 511, 76, 3]],
    "tb-explicit": [[133737292], [35, 35, 125, 125, 80, 80, 100], [64, 55, 96, 105, 78, 80, 25, 0, 511, 76, 8]],
    "tb-exposure": [[3380155472], [31, 31, 129, 129, 79, 79, 100], [83, 93, 115, 105, 99, 99, 5, 0, 511, 76, 3]],
    "tb-eye-table": [[3056280540], [35, 31, 125, 129, 80, 80, 100], [64, 50, 96, 81, 80, 62, 11, 0, 511, 76, 8]],
    "tb-face-mask": [[1191954740], [26, 41, 134, 119, 80, 80, 100], [59, 64, 101, 77, 80, 71, 10, 0, 511, 76, 5], [59, 83, 101, 96, 80, 90, 10, 0, 511, 76, 5]],
    "tb-favicon": [[3118023020], [26, 40, 134, 120, 80, 80, 100], [83, 64, 115, 96, 99, 80, 14, 0, 511, 76, 3]],
    "tb-fidget-spinner": [[363481176], [26, 21, 134, 125, 80, 81, 100], [74, 40, 86, 53, 80, 47, 2, 0, 511, 76, 3], [45, 93, 58, 105, 51, 99, 2, 0, 511, 76, 3], [102, 93, 115, 105, 109, 99, 2, 0, 511, 76, 3]],
    "tb-file-check": [[940911550], [40, 31, 120, 129, 80, 81, 100], [59, 79, 101, 110, 80, 95, 14, 0, 511, 76, 6]],
    "tb-file-code-2": [[2695766914], [40, 31, 120, 129, 80, 82, 100], [59, 74, 77, 110, 67, 92, 10, 0, 511, 76, 6], [83, 74, 101, 110, 93, 92, 10, 0, 511, 76, 6]],
    "tb-file-cv": [[2458855348], [40, 31, 120, 129, 80, 82, 100], [55, 69, 105, 110, 79, 88, 29, 0, 511, 76, 3]],
    "tb-file-delta": [[2391653554], [40, 31, 120, 129, 80, 83, 100], [59, 69, 101, 110, 80, 94, 22, 0, 511, 76, 3]],
    "tb-file-description": [[4100594e3], [40, 31, 120, 129, 80, 82, 100], [59, 79, 101, 91, 80, 85, 9, 0, 511, 76, 7], [59, 98, 101, 110, 80, 104, 9, 0, 511, 76, 6]],
    "tb-file-digit": [[2151599478], [40, 31, 120, 129, 80, 82, 100], [59, 74, 86, 110, 73, 92, 16, 0, 511, 76, 3], [88, 74, 101, 110, 94, 92, 8, 0, 511, 76, 3]],
    "tb-file-download": [[4238148578], [40, 31, 120, 129, 80, 81, 100], [62, 69, 98, 110, 80, 92, 17, 0, 511, 76, 3]],
    "tb-file-lambda": [[1764143778], [40, 31, 120, 129, 80, 82, 100], [64, 69, 101, 110, 80, 92, 18, 0, 511, 76, 3]],
    "tb-file-minus": [[2457293078], [40, 31, 120, 129, 80, 80, 100], [59, 83, 101, 96, 80, 90, 11, 0, 511, 76, 7]],
    "tb-file-neutral": [[255069866], [40, 31, 120, 129, 80, 82, 100], [64, 98, 96, 110, 80, 104, 7, 0, 511, 76, 3]],
    "tb-file-percent": [[3649681596], [40, 31, 120, 129, 80, 82, 100], [64, 79, 96, 110, 80, 94, 15, 0, 511, 76, 8]],
    "tb-file-rss": [[589182948], [40, 31, 120, 129, 80, 82, 100], [59, 69, 101, 110, 79, 91, 23, 0, 511, 76, 3]],
    "tb-file-sad": [[1550372986], [40, 31, 120, 129, 80, 82, 100], [64, 99, 96, 115, 80, 107, 8, 0, 511, 76, 3]],
    "tb-file-smile": [[2937666544], [40, 31, 120, 129, 80, 82, 100], [64, 98, 96, 113, 80, 105, 8, 0, 511, 76, 3]],
    "tb-file-text": [[31107354], [40, 31, 120, 129, 79, 82, 100], [59, 79, 101, 91, 80, 85, 9, 0, 511, 76, 7], [59, 98, 101, 110, 80, 104, 9, 0, 511, 76, 6], [59, 59, 77, 72, 68, 66, 3, 0, 511, 76, 7]],
    "tb-file-x": [[560584768], [40, 31, 120, 129, 80, 81, 100], [64, 74, 96, 105, 80, 90, 17, 0, 511, 76, 8]],
    "tb-forbid": [[1696364880], [31, 31, 129, 129, 80, 80, 100], [59, 59, 101, 101, 80, 80, 15, 0, 511, 76, 6]],
    "tb-forbid-2": [[800193016], [31, 31, 129, 129, 80, 80, 100], [59, 59, 101, 101, 80, 80, 15, 0, 511, 76, 6]],
    "tb-function": [[1777718644], [35, 35, 125, 125, 80, 80, 100], [59, 50, 101, 110, 80, 80, 27, 0, 511, 76, 3]],
    "tb-ghost": [[1250707296], [40, 35, 120, 125, 80, 84, 100], [64, 83, 96, 99, 80, 91, 9, 0, 511, 76, 7], [64, 64, 77, 77, 70, 70, 3, 0, 511, 76, 6], [83, 64, 96, 77, 90, 70, 3, 0, 511, 76, 6]],
    "tb-ghost-2": [[1799823612], [26, 31, 134, 129, 83, 84, 100], [69, 79, 91, 96, 80, 88, 7, 0, 511, 76, 8], [83, 59, 96, 72, 90, 66, 2, 0, 511, 76, 6], [64, 59, 77, 72, 70, 66, 2, 0, 511, 76, 6]],
    "tb-ghost-3": [[256647390], [40, 35, 120, 125, 80, 83, 100], [64, 64, 77, 77, 70, 70, 3, 0, 511, 76, 6], [83, 64, 96, 77, 90, 70, 3, 0, 511, 76, 6]],
    "tb-graph": [[1035567500], [35, 35, 125, 125, 80, 80, 100], [50, 64, 110, 96, 80, 80, 20, 0, 511, 76, 3]],
    "tb-grid-pattern": [[2135415884], [35, 35, 125, 125, 80, 80, 100], [55, 55, 105, 105, 80, 80, 33, 0, 511, 76, 7]],
    "tb-helicopter-landing": [[309194428], [31, 31, 129, 129, 80, 80, 100], [59, 55, 101, 105, 80, 80, 27, 0, 511, 76, 9]],
    "tb-help": [[3777848390], [31, 31, 129, 129, 81, 78, 100], [74, 98, 86, 110, 80, 104, 2, 0, 511, 76, 6]],
    "tb-help-circle": [[1011336656], [31, 31, 129, 129, 80, 80, 100], [67, 59, 96, 91, 83, 74, 14, 0, 511, 76, 3], [74, 93, 86, 105, 80, 99, 3, 0, 511, 76, 3]],
    "tb-help-hexagon": [[1485516552], [31, 26, 129, 134, 80, 79, 100], [67, 59, 96, 91, 83, 74, 14, 0, 511, 76, 3], [74, 93, 86, 105, 80, 99, 2, 0, 511, 76, 3]],
    "tb-help-octagon": [[4010659352], [31, 31, 129, 129, 80, 80, 100], [67, 59, 96, 91, 83, 74, 14, 0, 511, 76, 3], [74, 93, 86, 105, 80, 99, 3, 0, 511, 76, 3]],
    "tb-help-square": [[4044970336], [31, 31, 129, 129, 80, 80, 100], [67, 59, 96, 91, 83, 74, 13, 0, 511, 76, 3], [74, 93, 86, 105, 80, 99, 2, 0, 511, 76, 3]],
    "tb-help-square-rounded": [[1656587504], [31, 31, 129, 129, 80, 80, 100], [67, 59, 96, 91, 83, 74, 14, 0, 511, 76, 3], [74, 93, 86, 105, 80, 99, 2, 0, 511, 76, 3]],
    "tb-help-triangle": [[1945862580], [26, 29, 134, 125, 80, 86, 100], [74, 93, 86, 105, 80, 99, 2, 0, 511, 76, 3]],
    "tb-hexagon-letter-a": [[1195978564], [31, 26, 129, 134, 80, 80, 100], [64, 55, 96, 105, 80, 80, 27, 0, 511, 76, 5]],
    "tb-hexagon-letter-b": [[2969015650], [31, 26, 129, 134, 80, 80, 100], [64, 55, 96, 105, 79, 80, 28, 0, 511, 76, 5]],
    "tb-hexagon-letter-c": [[1030583742], [31, 26, 129, 134, 80, 80, 100], [64, 55, 96, 105, 79, 80, 24, 0, 511, 76, 5]],
    "tb-hexagon-letter-d": [[1375732504], [31, 26, 129, 134, 80, 80, 100], [64, 55, 96, 105, 79, 80, 27, 0, 511, 76, 5]],
    "tb-hexagon-letter-e": [[3743236174], [31, 26, 129, 134, 79, 80, 100], [64, 55, 96, 105, 77, 80, 25, 0, 511, 76, 5]],
    "tb-hexagon-letter-f": [[2195977700], [31, 26, 129, 134, 79, 79, 100], [64, 55, 96, 105, 76, 76, 21, 0, 511, 76, 5]],
    "tb-hexagon-letter-g": [[3848914232], [31, 26, 129, 134, 80, 80, 100], [64, 55, 96, 105, 80, 81, 26, 0, 511, 76, 5]],
    "tb-hexagon-letter-h": [[2219919264], [31, 26, 129, 134, 80, 80, 100], [64, 55, 96, 105, 80, 80, 27, 0, 511, 76, 5]],
    "tb-hexagon-letter-i": [[4137871022], [31, 26, 129, 134, 80, 80, 100], [74, 55, 86, 105, 80, 80, 13, 0, 511, 76, 9]],
    "tb-hexagon-letter-j": [[3295307072], [31, 26, 129, 134, 81, 80, 100], [64, 55, 96, 105, 82, 79, 23, 0, 511, 76, 5]],
    "tb-hexagon-letter-k": [[3502709040], [31, 26, 129, 134, 80, 80, 100], [64, 55, 96, 105, 78, 80, 26, 0, 511, 76, 5]],
    "tb-hexagon-letter-l": [[3763747256], [31, 26, 129, 134, 79, 81, 100], [64, 55, 96, 105, 74, 85, 19, 0, 511, 76, 5]],
    "tb-hexagon-letter-m": [[2678786856], [31, 26, 129, 134, 80, 80, 100], [59, 55, 101, 105, 80, 79, 31, 0, 511, 76, 3]],
    "tb-hexagon-letter-n": [[2850509084], [31, 26, 129, 134, 80, 80, 100], [64, 55, 96, 105, 80, 80, 29, 0, 511, 76, 5]],
    "tb-hexagon-letter-o": [[152105458], [31, 26, 129, 134, 80, 80, 100], [64, 55, 96, 105, 80, 80, 26, 0, 511, 76, 5]],
    "tb-hexagon-letter-p": [[1001029940], [31, 26, 129, 134, 79, 79, 100], [64, 55, 96, 105, 77, 76, 23, 0, 511, 76, 5]],
    "tb-hexagon-letter-q": [[1652834244], [31, 26, 129, 134, 80, 80, 100], [64, 55, 96, 105, 80, 81, 27, 0, 511, 76, 5]],
    "tb-hexagon-letter-r": [[3196593864], [31, 26, 129, 134, 80, 80, 100], [64, 55, 96, 105, 79, 79, 27, 0, 511, 76, 5]],
    "tb-hexagon-letter-s": [[4169905202], [31, 26, 129, 134, 80, 80, 100], [64, 55, 96, 105, 80, 80, 26, 0, 511, 76, 5]],
    "tb-hexagon-letter-t": [[3960597234], [31, 26, 129, 134, 80, 79, 100], [64, 55, 96, 105, 80, 75, 18, 0, 511, 76, 5]],
    "tb-hexagon-letter-u": [[666126456], [31, 26, 129, 134, 80, 80, 100], [64, 55, 96, 105, 80, 80, 25, 0, 511, 76, 5]],
    "tb-hexagon-letter-v": [[1866352132], [31, 26, 129, 134, 80, 79, 100], [64, 55, 96, 105, 80, 77, 22, 0, 511, 76, 5]],
    "tb-hexagon-letter-w": [[2924714876], [31, 26, 129, 134, 80, 80, 100], [59, 55, 101, 105, 80, 81, 30, 0, 511, 76, 3]],
    "tb-hexagon-letter-x": [[2274837192], [31, 26, 129, 134, 80, 80, 100], [64, 55, 96, 105, 80, 80, 24, 0, 511, 76, 5]],
    "tb-hexagon-letter-y": [[688428680], [31, 26, 129, 134, 80, 79, 100], [64, 55, 96, 105, 80, 76, 20, 0, 511, 76, 5]],
    "tb-hexagon-letter-z": [[753050038], [31, 26, 129, 134, 80, 80, 100], [64, 55, 96, 105, 80, 80, 23, 0, 511, 76, 5]],
    "tb-hexagon-minus": [[1165667310], [31, 26, 129, 134, 80, 80, 100], [59, 74, 101, 86, 80, 80, 11, 0, 511, 76, 9]],
    "tb-hexagon-number-0": [[2972377904], [31, 26, 129, 134, 80, 80, 100], [64, 55, 96, 105, 80, 80, 26, 0, 511, 76, 5]],
    "tb-hexagon-number-1": [[4122485234], [31, 26, 129, 134, 80, 79, 100], [64, 55, 86, 105, 78, 78, 16, 0, 511, 76, 5]],
    "tb-hexagon-number-2": [[3555104696], [31, 26, 129, 134, 80, 80, 100], [64, 55, 96, 105, 80, 80, 25, 0, 511, 76, 5]],
    "tb-hexagon-number-3": [[2011236516], [31, 26, 129, 134, 80, 80, 100], [64, 55, 96, 105, 82, 80, 26, 0, 511, 76, 5]],
    "tb-hexagon-number-4": [[2875946416], [31, 26, 129, 134, 81, 79, 100], [64, 55, 96, 105, 82, 77, 23, 0, 511, 76, 5]],
    "tb-hexagon-number-5": [[951622716], [31, 26, 129, 134, 80, 80, 100], [64, 55, 96, 105, 79, 80, 26, 0, 511, 76, 5]],
    "tb-hexagon-number-6": [[2705244312], [31, 26, 129, 134, 80, 80, 100], [64, 55, 96, 105, 79, 80, 27, 0, 511, 76, 5]],
    "tb-hexagon-number-8": [[3293384934], [31, 26, 129, 134, 80, 80, 100], [64, 55, 96, 105, 80, 80, 29, 0, 511, 76, 5]],
    "tb-hexagon-number-9": [[184082364], [31, 26, 129, 134, 80, 80, 100], [64, 55, 96, 105, 81, 80, 27, 0, 511, 76, 5]],
    "tb-hexagon-plus": [[3488093968], [31, 26, 129, 134, 80, 80, 100], [59, 59, 101, 101, 80, 80, 17, 0, 511, 76, 6]],
    "tb-icons": [[1880469468], [83, 83, 129, 131, 106, 107, 32], [31, 31, 77, 78, 54, 54, 26], [28, 83, 79, 131, 54, 113, 23], [83, 31, 129, 78, 106, 54, 19]],
    "tb-id": [[760685042], [31, 35, 129, 125, 80, 80, 100], [50, 93, 110, 105, 80, 99, 12, 0, 511, 76, 5], [88, 74, 110, 86, 99, 80, 4, 0, 511, 76, 8], [88, 55, 110, 67, 99, 61, 4, 0, 511, 76, 5]],
    "tb-info-hexagon": [[2815361904], [31, 26, 129, 134, 80, 80, 100], [69, 74, 91, 105, 80, 89, 11, 0, 511, 76, 3], [74, 59, 86, 72, 80, 66, 3, 0, 511, 76, 3]],
    "tb-info-octagon": [[1885213538], [31, 31, 129, 129, 80, 81, 100], [69, 74, 91, 105, 80, 89, 11, 0, 511, 76, 3], [74, 59, 86, 72, 80, 66, 3, 0, 511, 76, 3]],
    "tb-info-square": [[440411824], [31, 31, 129, 129, 80, 81, 100], [69, 74, 91, 105, 80, 89, 10, 0, 511, 76, 3], [74, 59, 86, 72, 80, 66, 2, 0, 511, 76, 3]],
    "tb-info-square-rounded": [[4191887738], [31, 31, 129, 129, 80, 81, 100], [69, 74, 91, 105, 80, 89, 10, 0, 511, 76, 3], [74, 59, 86, 72, 80, 66, 2, 0, 511, 76, 3]],
    "tb-info-triangle": [[2536559026], [26, 29, 134, 125, 80, 88, 100], [69, 74, 91, 105, 80, 89, 10, 0, 511, 76, 3], [74, 59, 86, 72, 80, 66, 2, 0, 511, 76, 3]],
    "tb-ironing-steam": [[1923962286], [31, 35, 129, 129, 84, 81, 100], [50, 107, 67, 129, 58, 118, 6, 0, 0, 0, 3], [93, 107, 110, 129, 102, 118, 6, 0, 0, 0, 3], [74, 107, 86, 129, 80, 118, 5, 0, 0, 0, 3]],
    "tb-jetpack": [[667808986], [35, 31, 125, 129, 80, 77, 100], [40, 93, 72, 129, 56, 110, 15, 0, 0, 0, 3], [88, 93, 120, 129, 104, 110, 15, 0, 0, 0, 3]],
    "tb-keyboard": [[709909380], [26, 45, 134, 115, 80, 80, 100], [64, 83, 96, 96, 80, 90, 8, 0, 511, 76, 7], [64, 64, 77, 77, 70, 70, 2, 0, 511, 76, 7], [83, 64, 96, 77, 90, 70, 2, 0, 511, 76, 7], [45, 83, 58, 96, 51, 90, 2, 0, 511, 76, 6], [102, 83, 115, 96, 109, 90, 2, 0, 511, 76, 6], [45, 64, 58, 77, 51, 70, 2, 0, 511, 76, 6], [102, 64, 115, 77, 109, 70, 2, 0, 511, 76, 6]],
    "tb-keyframe-align-center": [[3948629020], [55, 26, 105, 136, 80, 81, 84], [31, 74, 53, 88, 42, 81, 8], [107, 74, 129, 88, 118, 81, 8], [74, 26, 86, 48, 80, 37, 9, 0, 0, 0, 3], [74, 112, 86, 134, 80, 123, 9, 0, 0, 0, 3]],
    "tb-keyframe-align-horizontal": [[1847500116], [55, 50, 105, 112, 80, 81, 82], [31, 74, 53, 88, 42, 81, 9], [107, 74, 129, 88, 118, 81, 9]],
    "tb-keyframe-align-vertical": [[1029146446], [55, 26, 105, 134, 80, 80, 100], [74, 26, 86, 48, 80, 37, 11, 0, 0, 0, 3], [74, 112, 86, 134, 80, 123, 11, 0, 0, 0, 3]],
    "tb-laurel-wreath-1": [[1868015692], [26, 31, 134, 131, 80, 83, 92], [69, 55, 86, 98, 79, 75, 8]],
    "tb-layout": [[1522676402], [83, 35, 125, 126, 104, 81, 54], [35, 79, 77, 126, 56, 102, 26], [35, 35, 77, 74, 56, 54, 20]],
    "tb-layout-2": [[413442028], [83, 35, 125, 83, 104, 59, 28], [35, 79, 77, 126, 56, 102, 28], [35, 35, 77, 74, 56, 54, 22], [83, 88, 125, 126, 104, 107, 22]],
    "tb-layout-align-bottom": [[827411498], [59, 35, 101, 107, 80, 71, 72], [35, 112, 125, 126, 80, 119, 28]],
    "tb-layout-align-left": [[25887780], [55, 59, 125, 102, 90, 81, 73], [35, 35, 48, 126, 42, 81, 27]],
    "tb-layout-align-right": [[890190020], [35, 59, 105, 102, 70, 81, 73], [112, 35, 125, 126, 118, 81, 27]],
    "tb-layout-align-top": [[2303599736], [59, 55, 101, 126, 80, 90, 70], [35, 35, 125, 50, 80, 43, 30]],
    "tb-layout-bottombar-collapse": [[3279259060], [35, 35, 125, 126, 80, 87, 90], [64, 55, 96, 83, 80, 68, 10]],
    "tb-layout-bottombar-expand": [[2474477614], [35, 35, 125, 126, 80, 87, 90], [64, 55, 96, 83, 80, 70, 10]],
    "tb-layout-cards": [[1152125288], [35, 35, 77, 126, 56, 81, 60], [83, 35, 125, 98, 104, 66, 40]],
    "tb-layout-dashboard": [[2235714862], [35, 35, 77, 88, 56, 62, 31], [83, 74, 125, 126, 104, 100, 31], [83, 35, 125, 69, 104, 52, 19], [35, 93, 77, 126, 56, 110, 19]],
    "tb-layout-distribute-horizontal": [[720875636], [45, 59, 115, 102, 80, 81, 55], [35, 35, 125, 50, 80, 43, 23], [35, 112, 125, 126, 80, 119, 22]],
    "tb-layout-distribute-vertical": [[2158988380], [59, 45, 101, 117, 80, 81, 58], [35, 35, 48, 126, 42, 81, 21], [112, 35, 125, 126, 118, 81, 21]],
    "tb-layout-grid": [[3878170554], [35, 83, 77, 126, 56, 105, 25], [83, 83, 125, 126, 104, 105, 25], [35, 35, 77, 78, 56, 57, 25], [83, 35, 125, 78, 104, 57, 25], [35, 83, 77, 125, 56, 104, 25, 0, 0, 0, 7]],
    "tb-layout-kanban": [[468046872], [35, 55, 77, 126, 56, 90, 52], [83, 55, 125, 98, 104, 76, 29], [35, 35, 77, 50, 56, 43, 10], [83, 35, 125, 50, 104, 43, 10]],
    "tb-layout-list": [[754543944], [35, 83, 125, 126, 80, 105, 50], [35, 35, 125, 78, 80, 57, 50]],
    "tb-layout-navbar-collapse": [[3467534068], [35, 35, 125, 126, 80, 74, 90], [64, 79, 96, 105, 80, 93, 10]],
    "tb-layout-navbar-expand": [[1346535788], [35, 35, 125, 126, 80, 74, 90], [64, 79, 96, 105, 80, 91, 10]],
    "tb-layout-sidebar-left-collapse": [[3570126388], [35, 35, 125, 126, 74, 80, 92], [79, 64, 101, 98, 91, 81, 8]],
    "tb-layout-sidebar-left-expand": [[2618815830], [35, 35, 125, 126, 74, 80, 90], [79, 64, 105, 98, 90, 80, 10]],
    "tb-layout-sidebar-right-collapse": [[588078918], [35, 35, 125, 126, 86, 80, 92], [59, 64, 81, 98, 69, 81, 8]],
    "tb-layout-sidebar-right-expand": [[1679392748], [35, 35, 125, 126, 86, 80, 90], [55, 64, 81, 98, 70, 80, 10]],
    "tb-lego": [[1375725528], [35, 31, 125, 129, 80, 82, 100], [62, 88, 98, 106, 80, 97, 10, 0, 511, 76, 7], [62, 69, 74, 81, 68, 75, 2, 0, 511, 76, 8], [86, 69, 98, 81, 92, 75, 2, 0, 511, 76, 8]],
    "tb-library": [[517459954], [31, 31, 129, 129, 79, 80, 100], [69, 64, 110, 77, 90, 70, 8, 0, 511, 76, 3], [69, 50, 105, 62, 87, 56, 7, 0, 511, 76, 3], [69, 79, 96, 91, 82, 85, 5, 0, 511, 76, 3]],
    "tb-library-plus": [[2394923368], [31, 31, 129, 129, 79, 81, 100], [69, 50, 110, 91, 90, 70, 15, 0, 511, 76, 5]],
    "tb-list": [[22633648], [59, 102, 125, 117, 93, 109, 24], [59, 45, 125, 59, 92, 52, 22], [59, 74, 125, 88, 93, 81, 22], [35, 40, 58, 64, 46, 52, 11], [35, 69, 58, 93, 46, 81, 11], [35, 98, 58, 122, 46, 110, 11]],
    "tb-list-details": [[641013290], [31, 35, 72, 78, 51, 57, 31], [31, 83, 72, 126, 51, 105, 31], [79, 40, 129, 54, 104, 47, 11], [79, 88, 129, 102, 104, 95, 11], [79, 59, 115, 74, 97, 66, 8], [79, 107, 115, 121, 97, 114, 8], [31, 35, 72, 77, 51, 56, 28, 0, 0, 0, 7]],
    "tb-live-photo": [[1035604472], [50, 50, 110, 112, 80, 81, 65], [92, 113, 105, 127, 99, 120, 3], [55, 113, 68, 127, 61, 120, 3], [55, 35, 68, 49, 61, 42, 3], [92, 35, 105, 49, 99, 42, 3], [107, 47, 120, 61, 114, 54, 3], [74, 117, 86, 131, 80, 124, 3], [40, 47, 53, 61, 46, 54, 2], [40, 101, 53, 115, 46, 108, 2], [107, 101, 120, 115, 114, 108, 2], [74, 31, 86, 45, 80, 38, 2], [32, 64, 44, 78, 38, 71, 2], [116, 64, 128, 78, 122, 71, 2], [32, 83, 44, 98, 38, 90, 2], [116, 83, 128, 98, 122, 90, 2]],
    "tb-live-view": [[3158250064], [35, 35, 125, 125, 80, 80, 100], [74, 69, 86, 82, 80, 75, 3, 0, 511, 76, 3]],
    "tb-lock": [[1558380164], [40, 31, 120, 129, 80, 86, 100], [69, 88, 91, 110, 80, 99, 9, 0, 511, 76, 8]],
    "tb-lock-square-rounded": [[2304917978], [31, 31, 129, 129, 80, 80, 100], [55, 50, 105, 105, 80, 80, 34, 0, 511, 76, 3]],
    "tb-message": [[1277238368], [31, 35, 129, 129, 79, 77, 100], [55, 59, 105, 72, 80, 66, 13, 0, 511, 76, 8], [55, 79, 96, 91, 75, 85, 9, 0, 511, 76, 8]],
    "tb-message-2": [[1480596058], [31, 35, 129, 129, 80, 77, 100], [55, 59, 105, 72, 80, 66, 13, 0, 511, 76, 8], [55, 79, 96, 91, 75, 85, 9, 0, 511, 76, 8]],
    "tb-message-chatbot": [[495743244], [31, 35, 129, 129, 79, 78, 100], [62, 79, 98, 96, 80, 87, 10, 0, 511, 76, 7], [62, 59, 74, 72, 68, 66, 2, 0, 511, 76, 8], [86, 59, 98, 72, 92, 66, 2, 0, 511, 76, 8]],
    "tb-message-report": [[2177010796], [31, 35, 129, 129, 79, 77, 100], [74, 55, 86, 81, 80, 68, 7, 0, 511, 76, 3], [74, 83, 86, 96, 80, 90, 3, 0, 511, 76, 3]],
    "tb-microwave": [[2860039312], [31, 45, 129, 117, 87, 81, 84], [47, 64, 84, 98, 66, 81, 16], [103, 74, 115, 86, 109, 80, 2, 0, 511, 76, 3]],
    "tb-military-rank": [[4100877670], [45, 31, 115, 129, 80, 84, 100], [64, 93, 96, 110, 80, 102, 9, 0, 511, 76, 3], [64, 74, 96, 91, 80, 83, 9, 0, 511, 76, 3]],
    "tb-milk": [[2803775070], [45, 31, 115, 129, 80, 82, 100], [64, 83, 96, 115, 80, 99, 16, 0, 511, 76, 3], [64, 64, 96, 77, 80, 70, 8, 0, 511, 76, 3]],
    "tb-mood-angry": [[4079376416], [31, 31, 129, 129, 80, 80, 100], [62, 88, 98, 106, 80, 97, 10, 0, 511, 76, 4], [55, 59, 77, 77, 66, 68, 6, 0, 511, 76, 4], [83, 59, 105, 77, 94, 68, 6, 0, 511, 76, 4]],
    "tb-mood-confused": [[234564784], [31, 31, 129, 129, 80, 81, 100], [62, 86, 103, 105, 82, 94, 12, 0, 511, 76, 3], [88, 64, 101, 77, 94, 70, 3, 0, 511, 76, 8], [59, 64, 72, 77, 66, 70, 3, 0, 511, 76, 8]],
    "tb-mood-crazy-happy": [[1854812460], [31, 31, 129, 129, 80, 79, 100], [62, 88, 98, 106, 80, 97, 9, 0, 511, 76, 4]],
    "tb-mood-empty": [[3192521932], [31, 31, 129, 129, 80, 81, 100], [59, 88, 101, 101, 80, 94, 12, 0, 511, 76, 6], [88, 64, 101, 77, 94, 70, 3, 0, 511, 76, 8], [59, 64, 72, 77, 66, 70, 3, 0, 511, 76, 8]],
    "tb-mood-happy": [[3019878482], [31, 31, 129, 129, 80, 82, 100], [59, 59, 72, 72, 66, 66, 2, 0, 511, 76, 6], [88, 59, 101, 72, 94, 66, 2, 0, 511, 76, 6]],
    "tb-mood-kid": [[2086557326], [31, 31, 129, 129, 80, 79, 100], [62, 88, 98, 106, 80, 97, 10, 0, 511, 76, 4], [88, 64, 101, 77, 94, 70, 3, 0, 511, 76, 4], [59, 64, 72, 77, 66, 70, 3, 0, 511, 76, 3]],
    "tb-mood-neutral": [[4137637396], [31, 31, 129, 129, 80, 79, 100], [88, 64, 101, 77, 94, 70, 3, 0, 511, 76, 8], [59, 64, 72, 77, 66, 70, 3, 0, 511, 76, 8]],
    "tb-mood-sad": [[3950499798], [31, 31, 129, 129, 80, 81, 100], [62, 84, 98, 102, 80, 93, 11, 0, 511, 76, 7], [88, 64, 101, 77, 94, 70, 3, 0, 511, 76, 8], [59, 64, 72, 77, 66, 70, 3, 0, 511, 76, 8]],
    "tb-mood-smile": [[3829073548], [31, 31, 129, 129, 80, 81, 100], [62, 88, 98, 106, 80, 97, 11, 0, 511, 76, 4], [88, 64, 101, 77, 94, 70, 3, 0, 511, 76, 8], [59, 64, 72, 77, 66, 70, 3, 0, 511, 76, 8]],
    "tb-mood-wrrr": [[583748750], [31, 31, 129, 129, 80, 81, 100], [57, 57, 77, 84, 66, 70, 7, 0, 511, 76, 4], [83, 57, 103, 84, 94, 70, 7, 0, 511, 76, 4]],
    "tb-mouse": [[3289820760], [45, 31, 115, 129, 80, 79, 100], [74, 50, 86, 81, 80, 66, 9, 0, 511, 76, 7]],
    "tb-nurse": [[1456326516], [31, 40, 129, 120, 80, 82, 100], [64, 64, 96, 96, 80, 80, 14, 0, 511, 76, 7]],
    "tb-octagon-minus": [[2707514628], [31, 31, 129, 129, 80, 80, 100], [59, 74, 101, 86, 80, 80, 11, 0, 511, 76, 9]],
    "tb-octagon-plus": [[336267520], [31, 31, 129, 129, 80, 80, 100], [59, 59, 101, 101, 80, 80, 18, 0, 511, 76, 6]],
    "tb-parking-circle": [[1114118084], [31, 31, 129, 129, 80, 79, 100], [64, 55, 101, 105, 79, 75, 26, 0, 511, 76, 4]],
    "tb-phone-call": [[2504349174], [31, 31, 129, 131, 79, 82, 95], [88, 50, 110, 74, 100, 61, 5]],
    "tb-phone-calling": [[3725433854], [31, 35, 125, 131, 75, 86, 94], [88, 50, 101, 64, 94, 57, 2], [102, 50, 115, 64, 109, 57, 2], [117, 50, 129, 64, 123, 57, 2]],
    "tb-phone-check": [[3640680418], [31, 35, 125, 131, 75, 86, 89], [88, 35, 129, 69, 109, 53, 11]],
    "tb-phone-x": [[1765067184], [31, 35, 125, 131, 75, 86, 87], [93, 35, 125, 69, 109, 52, 13]],
    "tb-photo": [[685895762], [31, 31, 129, 129, 81, 81, 100], [88, 55, 101, 67, 94, 61, 2, 0, 511, 76, 7]],
    "tb-picture-in-picture": [[1746418906], [31, 40, 129, 120, 82, 81, 100], [83, 83, 129, 120, 106, 102, 33, 0, 0, 0, 3]],
    "tb-picture-in-picture-top": [[2019039142], [31, 40, 129, 121, 70, 90, 62], [83, 40, 129, 78, 106, 59, 38]],
    "tb-pig": [[21625512], [31, 31, 129, 125, 80, 82, 100], [88, 69, 101, 82, 94, 75, 3, 0, 511, 76, 3]],
    "tb-pizza": [[1378136354], [33, 31, 127, 132, 80, 93, 100], [69, 83, 81, 96, 75, 90, 3, 0, 511, 76, 3]],
    "tb-plane-arrival": [[1804015214], [31, 32, 132, 112, 79, 77, 79], [31, 117, 129, 131, 80, 124, 21]],
    "tb-plane-departure": [[3415169966], [24, 38, 134, 110, 77, 77, 79], [31, 117, 129, 131, 80, 124, 21]],
    "tb-play-card-1": [[1943682158], [40, 31, 120, 129, 80, 80, 100], [74, 59, 86, 101, 80, 80, 10, 0, 511, 76, 8]],
    "tb-play-card-2": [[835439984], [40, 31, 120, 129, 80, 80, 100], [64, 59, 96, 101, 80, 80, 22, 0, 511, 76, 3]],
    "tb-play-card-3": [[2790011490], [40, 31, 120, 129, 80, 80, 100], [64, 59, 96, 101, 81, 80, 21, 0, 511, 76, 3]],
    "tb-play-card-4": [[1400315814], [40, 31, 120, 129, 80, 80, 100], [64, 59, 96, 101, 82, 78, 18, 0, 511, 76, 3]],
    "tb-play-card-5": [[2344349986], [40, 31, 120, 129, 80, 80, 100], [64, 59, 96, 101, 80, 80, 23, 0, 511, 76, 3]],
    "tb-play-card-6": [[919813510], [40, 31, 120, 129, 80, 80, 100], [64, 59, 96, 101, 79, 80, 23, 0, 511, 76, 3]],
    "tb-play-card-7": [[95557408], [40, 31, 120, 129, 80, 79, 100], [64, 59, 96, 101, 82, 75, 16, 0, 511, 76, 3]],
    "tb-play-card-8": [[107135304], [40, 31, 120, 129, 80, 80, 100], [64, 59, 96, 101, 80, 80, 24, 0, 511, 76, 3]],
    "tb-play-card-9": [[4254809602], [40, 31, 120, 129, 80, 80, 100], [64, 59, 96, 101, 81, 80, 23, 0, 511, 76, 3]],
    "tb-play-card-a": [[2241586726], [40, 31, 120, 129, 80, 80, 100], [64, 59, 96, 101, 80, 80, 22, 0, 511, 76, 3]],
    "tb-play-card-j": [[1609979142], [40, 31, 120, 129, 80, 80, 100], [64, 59, 96, 101, 81, 79, 20, 0, 511, 76, 3]],
    "tb-play-card-k": [[3219598184], [40, 31, 120, 129, 80, 80, 100], [64, 59, 96, 101, 78, 80, 21, 0, 511, 76, 3]],
    "tb-player-eject": [[203427086], [40, 35, 120, 88, 80, 69, 51], [40, 93, 120, 126, 80, 110, 49]],
    "tb-player-pause": [[131623022], [45, 40, 77, 121, 61, 81, 50], [83, 40, 115, 121, 99, 81, 50]],
    "tb-player-skip-back": [[769192192], [55, 40, 125, 121, 99, 81, 79], [35, 40, 48, 121, 42, 81, 21]],
    "tb-player-skip-forward": [[2428826956], [35, 40, 105, 121, 61, 81, 79], [112, 40, 125, 121, 118, 81, 21]],
    "tb-player-track-next": [[2613196912], [83, 40, 134, 121, 102, 81, 51], [31, 40, 81, 121, 50, 81, 49]],
    "tb-player-track-prev": [[3715445508], [26, 40, 77, 121, 58, 81, 51], [79, 40, 129, 121, 110, 81, 49]],
    "tb-playlist": [[1391566942], [69, 35, 129, 126, 97, 87, 53], [31, 59, 91, 74, 61, 66, 19], [31, 40, 91, 54, 61, 47, 17], [31, 79, 72, 93, 51, 86, 11]],
    "tb-poo": [[2679231554], [35, 35, 125, 125, 80, 88, 100], [64, 93, 96, 108, 80, 101, 10, 0, 511, 76, 5]],
    "tb-presentation": [[721731598], [31, 35, 129, 125, 80, 74, 100], [55, 55, 105, 86, 80, 70, 16, 0, 511, 76, 7]],
    "tb-presentation-analytics": [[1631748964], [31, 35, 129, 125, 80, 75, 100], [59, 55, 72, 86, 66, 70, 8, 0, 511, 76, 3], [88, 64, 101, 86, 94, 75, 5, 0, 511, 76, 3], [74, 69, 86, 86, 80, 78, 3, 0, 511, 76, 3]],
    "tb-quote": [[1207253358], [40, 45, 77, 117, 60, 75, 50], [83, 45, 120, 117, 103, 75, 50]],
    "tb-receipt": [[3044811548], [40, 31, 120, 129, 80, 80, 100], [59, 69, 101, 81, 80, 75, 9, 0, 511, 76, 7], [59, 50, 101, 62, 80, 56, 9, 0, 511, 76, 6], [79, 88, 101, 101, 90, 94, 5, 0, 511, 76, 7]],
    "tb-receipt-dollar": [[2429245220], [40, 31, 120, 129, 80, 80, 100], [59, 45, 101, 105, 80, 75, 31, 0, 511, 76, 3]],
    "tb-receipt-euro": [[3290741076], [40, 31, 120, 129, 80, 81, 100], [59, 50, 101, 101, 81, 75, 24, 0, 511, 76, 6]],
    "tb-receipt-pound": [[468266336], [40, 31, 120, 129, 80, 82, 100], [59, 50, 101, 101, 80, 78, 26, 0, 511, 76, 6]],
    "tb-receipt-rupee": [[1210024114], [40, 31, 120, 129, 80, 80, 100], [59, 50, 101, 105, 78, 72, 28, 0, 511, 76, 3]],
    "tb-receipt-yen": [[2661864370], [40, 31, 120, 129, 80, 81, 100], [59, 50, 101, 105, 80, 77, 29, 0, 511, 76, 3]],
    "tb-receipt-yuan": [[3470213476], [40, 31, 120, 129, 80, 81, 100], [59, 50, 101, 105, 80, 74, 25, 0, 511, 76, 3]],
    "tb-registered": [[3919763060], [31, 31, 129, 129, 80, 80, 100], [64, 59, 96, 101, 79, 80, 25, 0, 511, 76, 8]],
    "tb-relation-many-to-many": [[2440731316], [31, 40, 129, 120, 80, 80, 100], [45, 64, 72, 96, 59, 80, 14, 0, 511, 76, 3], [88, 64, 115, 96, 101, 80, 14, 0, 511, 76, 3], [74, 67, 86, 79, 80, 73, 2, 0, 511, 76, 3], [74, 81, 86, 93, 80, 87, 2, 0, 511, 76, 3]],
    "tb-relation-one-to-many": [[2483611420], [31, 40, 129, 120, 81, 80, 100], [83, 64, 110, 96, 97, 80, 16, 0, 511, 76, 3], [50, 64, 67, 96, 60, 79, 8, 0, 511, 76, 3], [69, 67, 81, 79, 75, 73, 2, 0, 511, 76, 3], [69, 81, 81, 93, 75, 87, 2, 0, 511, 76, 3]],
    "tb-relation-one-to-one": [[3246125462], [31, 40, 129, 120, 80, 80, 100], [55, 64, 72, 96, 65, 79, 9, 0, 511, 76, 3], [88, 64, 105, 96, 98, 79, 8, 0, 511, 76, 3], [74, 67, 86, 79, 80, 73, 2, 0, 511, 76, 3], [74, 81, 86, 93, 80, 87, 2, 0, 511, 76, 3]],
    "tb-replace": [[3366817716], [88, 88, 129, 131, 109, 110, 28], [31, 31, 72, 74, 51, 52, 28], [31, 79, 81, 131, 56, 106, 22], [79, 31, 129, 83, 105, 56, 21], [88, 88, 129, 129, 108, 108, 26, 0, 0, 0, 8]],
    "tb-report-analytics": [[1220996140], [40, 31, 120, 129, 80, 82, 100], [59, 74, 72, 110, 66, 92, 9, 0, 511, 76, 3], [88, 83, 101, 110, 94, 97, 6, 0, 511, 76, 3], [74, 93, 86, 110, 80, 102, 3, 0, 511, 76, 3]],
    "tb-rosette-discount": [[2964114824], [31, 31, 129, 129, 80, 80, 100], [59, 59, 101, 101, 80, 80, 23, 0, 511, 76, 6]],
    "tb-rosette-discount-check": [[2872029116], [31, 31, 129, 129, 80, 80, 100], [59, 64, 101, 96, 80, 81, 15, 0, 511, 76, 7]],
    "tb-section": [[3903244950], [33, 55, 125, 107, 79, 81, 79], [90, 35, 105, 50, 98, 42, 2], [71, 35, 86, 50, 78, 42, 2], [53, 35, 67, 50, 60, 42, 2], [34, 35, 48, 50, 41, 42, 2], [111, 35, 125, 50, 118, 42, 2], [92, 112, 105, 126, 98, 119, 2], [73, 112, 86, 126, 79, 119, 2], [54, 112, 67, 126, 60, 119, 2], [35, 112, 48, 126, 42, 119, 2], [112, 112, 125, 126, 118, 119, 2]],
    "tb-shield-lock": [[1319199626], [31, 31, 129, 129, 80, 78, 100], [69, 64, 91, 98, 80, 79, 13, 0, 511, 76, 9]],
    "tb-sort-ascending-2": [[1283768542], [40, 40, 77, 78, 58, 59, 34], [40, 83, 77, 121, 58, 102, 34], [83, 45, 125, 117, 104, 74, 32], [40, 40, 77, 77, 58, 58, 33, 0, 0, 0, 7]],
    "tb-sort-ascending-shapes": [[2452751010], [83, 35, 125, 78, 104, 57, 40], [81, 83, 127, 126, 104, 110, 31], [35, 45, 77, 117, 56, 88, 29]],
    "tb-sort-descending-2": [[2589204568], [40, 40, 77, 78, 58, 59, 34], [40, 83, 77, 121, 58, 102, 34], [83, 45, 125, 117, 104, 88, 32], [40, 40, 77, 77, 58, 58, 33, 0, 0, 0, 7]],
    "tb-sort-descending-shapes": [[3173720692], [83, 83, 125, 126, 104, 105, 40], [81, 35, 127, 78, 104, 62, 30], [35, 45, 77, 117, 56, 88, 29]],
    "tb-soup": [[721113410], [31, 35, 129, 129, 79, 83, 100], [69, 35, 86, 67, 78, 51, 10, 0, 0, 0, 3], [50, 35, 67, 67, 59, 51, 10, 0, 0, 0, 3]],
    "tb-sparkles": [[30283658], [31, 45, 101, 117, 66, 81, 63], [93, 35, 125, 69, 109, 52, 18], [93, 93, 125, 126, 109, 110, 18]],
    "tb-square-arrow-down": [[2655513084], [31, 31, 129, 129, 80, 81, 100], [55, 55, 105, 105, 80, 83, 23, 0, 511, 76, 9]],
    "tb-square-arrow-left": [[3671603190], [31, 31, 129, 129, 79, 80, 100], [55, 55, 105, 105, 77, 80, 23, 0, 511, 76, 9]],
    "tb-square-arrow-right": [[3050156416], [31, 31, 129, 129, 81, 80, 100], [55, 55, 105, 105, 83, 80, 23, 0, 511, 76, 9]],
    "tb-square-arrow-up": [[689895734], [31, 31, 129, 129, 80, 79, 100], [55, 55, 105, 105, 80, 77, 23, 0, 511, 76, 9]],
    "tb-square-asterisk": [[2176815580], [31, 31, 129, 129, 80, 80, 100], [59, 57, 101, 103, 80, 80, 24, 0, 511, 76, 9]],
    "tb-square-check": [[3211191052], [31, 31, 129, 129, 80, 80, 100], [59, 64, 101, 96, 80, 81, 14, 0, 511, 76, 9]],
    "tb-square-chevron-down": [[3480397132], [31, 31, 129, 129, 80, 80, 100], [59, 69, 101, 96, 80, 81, 14, 0, 511, 76, 9]],
    "tb-square-chevron-left": [[3175379352], [31, 31, 129, 129, 80, 80, 100], [64, 59, 91, 101, 79, 80, 14, 0, 511, 76, 9]],
    "tb-square-chevron-right": [[1718332674], [31, 31, 129, 129, 80, 80, 100], [69, 59, 96, 101, 81, 80, 14, 0, 511, 76, 9]],
    "tb-square-chevron-up": [[1455042204], [31, 31, 129, 129, 80, 80, 100], [59, 64, 101, 91, 80, 79, 14, 0, 511, 76, 9]],
    "tb-square-dot": [[73593122], [31, 31, 129, 129, 80, 80, 100], [69, 69, 91, 91, 80, 80, 9, 0, 511, 76, 9]],
    "tb-square-f0": [[1372651932], [31, 31, 129, 129, 80, 80, 100], [79, 59, 105, 101, 92, 80, 16, 0, 511, 76, 3], [55, 59, 77, 101, 64, 77, 12, 0, 511, 76, 3]],
    "tb-square-f1": [[1769119840], [31, 31, 129, 129, 79, 80, 100], [55, 59, 77, 101, 64, 77, 13, 0, 511, 76, 3], [79, 59, 101, 101, 93, 79, 12, 0, 511, 76, 3]],
    "tb-square-f2": [[1919430960], [31, 31, 129, 129, 80, 80, 100], [79, 59, 105, 101, 92, 80, 16, 0, 511, 76, 3], [55, 59, 77, 101, 64, 77, 12, 0, 511, 76, 3]],
    "tb-square-f3": [[2447923212], [31, 31, 129, 129, 80, 80, 100], [79, 59, 105, 101, 93, 80, 16, 0, 511, 76, 3], [55, 59, 77, 101, 64, 77, 12, 0, 511, 76, 3]],
    "tb-square-f4": [[3579161426], [31, 31, 129, 129, 80, 79, 100], [79, 59, 105, 101, 94, 77, 14, 0, 511, 76, 3], [55, 59, 77, 101, 64, 77, 13, 0, 511, 76, 3]],
    "tb-square-f5": [[2091102334], [31, 31, 129, 129, 80, 80, 100], [79, 59, 105, 101, 92, 80, 17, 0, 511, 76, 3], [55, 59, 77, 101, 64, 77, 12, 0, 511, 76, 3]],
    "tb-square-f6": [[4284441170], [31, 31, 129, 129, 80, 80, 100], [79, 59, 105, 101, 92, 80, 17, 0, 511, 76, 3], [55, 59, 77, 101, 64, 77, 12, 0, 511, 76, 3]],
    "tb-square-f7": [[2187171760], [31, 31, 129, 129, 80, 79, 100], [55, 59, 77, 101, 64, 77, 13, 0, 511, 76, 3], [79, 59, 105, 101, 93, 76, 12, 0, 511, 76, 3]],
    "tb-square-f8": [[4200989936], [31, 31, 129, 129, 80, 80, 100], [79, 59, 105, 101, 92, 80, 18, 0, 511, 76, 3], [55, 59, 77, 101, 64, 77, 12, 0, 511, 76, 3]],
    "tb-square-f9": [[1621100664], [31, 31, 129, 129, 80, 80, 100], [79, 59, 105, 101, 92, 80, 18, 0, 511, 76, 3], [55, 59, 77, 101, 64, 77, 12, 0, 511, 76, 3]],
    "tb-square-letter-a": [[595057250], [31, 31, 129, 129, 80, 80, 100], [64, 55, 96, 105, 80, 80, 25, 0, 511, 76, 9]],
    "tb-square-letter-b": [[2268544788], [31, 31, 129, 129, 80, 80, 100], [64, 55, 96, 105, 79, 80, 26, 0, 511, 76, 9]],
    "tb-square-letter-c": [[2305289438], [31, 31, 129, 129, 80, 80, 100], [64, 55, 96, 105, 79, 80, 22, 0, 511, 76, 9]],
    "tb-square-letter-d": [[2147363444], [31, 31, 129, 129, 80, 80, 100], [64, 55, 96, 105, 79, 80, 25, 0, 511, 76, 9]],
    "tb-square-letter-e": [[3746595760], [31, 31, 129, 129, 79, 80, 100], [64, 55, 96, 105, 77, 80, 23, 0, 511, 76, 9]],
    "tb-square-letter-f": [[1880518120], [31, 31, 129, 129, 79, 79, 100], [64, 55, 96, 105, 76, 76, 20, 0, 511, 76, 9]],
    "tb-square-letter-g": [[205511474], [31, 31, 129, 129, 80, 80, 100], [64, 55, 96, 105, 80, 81, 24, 0, 511, 76, 9]],
    "tb-square-letter-h": [[421737012], [31, 31, 129, 129, 80, 80, 100], [64, 55, 96, 105, 80, 80, 25, 0, 511, 76, 9]],
    "tb-square-letter-i": [[763564176], [31, 31, 129, 129, 80, 80, 100], [74, 55, 86, 105, 80, 80, 12, 0, 511, 76, 9]],
    "tb-square-letter-j": [[648388654], [31, 31, 129, 129, 81, 80, 100], [64, 55, 96, 105, 82, 79, 22, 0, 511, 76, 9]],
    "tb-square-letter-k": [[3637842268], [31, 31, 129, 129, 80, 80, 100], [64, 55, 96, 105, 78, 80, 24, 0, 511, 76, 9]],
    "tb-square-letter-l": [[2853780148], [31, 31, 129, 129, 79, 81, 100], [64, 55, 96, 105, 74, 85, 17, 0, 511, 76, 9]],
    "tb-square-letter-m": [[2965522934], [31, 31, 129, 129, 80, 80, 100], [59, 55, 101, 105, 80, 79, 29, 0, 511, 76, 9]],
    "tb-square-letter-n": [[1360085250], [31, 31, 129, 129, 80, 80, 100], [64, 55, 96, 105, 80, 80, 27, 0, 511, 76, 9]],
    "tb-square-letter-o": [[1847603304], [31, 31, 129, 129, 80, 80, 100], [64, 55, 96, 105, 80, 80, 24, 0, 511, 76, 9]],
    "tb-square-letter-p": [[3652135708], [31, 31, 129, 129, 79, 79, 100], [64, 55, 96, 105, 77, 76, 22, 0, 511, 76, 9]],
    "tb-square-letter-q": [[2938211316], [31, 31, 129, 129, 80, 80, 100], [64, 55, 96, 105, 80, 81, 25, 0, 511, 76, 9]],
    "tb-square-letter-r": [[2551925250], [31, 31, 129, 129, 80, 80, 100], [64, 55, 96, 105, 79, 79, 26, 0, 511, 76, 9]],
    "tb-square-letter-s": [[3868479484], [31, 31, 129, 129, 80, 80, 100], [64, 55, 96, 105, 80, 80, 24, 0, 511, 76, 9]],
    "tb-square-letter-t": [[3484197190], [31, 31, 129, 129, 80, 79, 100], [64, 55, 96, 105, 80, 75, 16, 0, 511, 76, 9]],
    "tb-square-letter-u": [[1581438076], [31, 31, 129, 129, 80, 80, 100], [64, 55, 96, 105, 80, 80, 24, 0, 511, 76, 9]],
    "tb-square-letter-w": [[600871172], [31, 31, 129, 129, 80, 80, 100], [59, 55, 101, 105, 80, 81, 28, 0, 511, 76, 9]],
    "tb-square-letter-x": [[366055998], [31, 31, 129, 129, 80, 80, 100], [64, 55, 96, 105, 80, 80, 22, 0, 511, 76, 9]],
    "tb-square-letter-y": [[4113153284], [31, 31, 129, 129, 80, 79, 100], [64, 55, 96, 105, 80, 76, 18, 0, 511, 76, 9]],
    "tb-square-letter-z": [[1415421326], [31, 31, 129, 129, 80, 80, 100], [64, 55, 96, 105, 80, 80, 21, 0, 511, 76, 9]],
    "tb-square-minus": [[172183600], [31, 31, 129, 129, 80, 80, 100], [59, 74, 101, 86, 80, 80, 10, 0, 511, 76, 9]],
    "tb-square-number-0": [[257737906], [31, 31, 129, 129, 80, 80, 100], [64, 55, 96, 105, 80, 80, 24, 0, 511, 76, 9]],
    "tb-square-number-1": [[509578012], [31, 31, 129, 129, 80, 80, 100], [64, 55, 86, 105, 78, 78, 15, 0, 511, 76, 9]],
    "tb-square-number-2": [[2435543964], [31, 31, 129, 129, 80, 80, 100], [64, 55, 96, 105, 80, 80, 23, 0, 511, 76, 9]],
    "tb-square-number-3": [[2555653410], [31, 31, 129, 129, 80, 80, 100], [64, 55, 96, 105, 82, 80, 24, 0, 511, 76, 9]],
    "tb-square-number-4": [[1234139018], [31, 31, 129, 129, 81, 79, 100], [64, 55, 96, 105, 82, 77, 21, 0, 511, 76, 9]],
    "tb-square-number-5": [[2131487376], [31, 31, 129, 129, 80, 80, 100], [64, 55, 96, 105, 79, 80, 24, 0, 511, 76, 9]],
    "tb-square-number-6": [[3461205920], [31, 31, 129, 129, 80, 80, 100], [64, 55, 96, 105, 79, 80, 26, 0, 511, 76, 9]],
    "tb-square-number-7": [[3978917190], [31, 31, 129, 129, 80, 79, 100], [64, 55, 96, 105, 82, 75, 17, 0, 511, 76, 9]],
    "tb-square-number-8": [[1993707564], [31, 31, 129, 129, 80, 80, 100], [64, 55, 96, 105, 80, 80, 27, 0, 511, 76, 9]],
    "tb-square-number-9": [[3491365208], [31, 31, 129, 129, 80, 80, 100], [64, 55, 96, 105, 81, 80, 26, 0, 511, 76, 9]],
    "tb-square-rounded-arrow-down": [[1449207340], [31, 31, 129, 129, 80, 81, 100], [55, 55, 105, 105, 80, 83, 24, 0, 511, 76, 6]],
    "tb-square-rounded-arrow-left": [[3276306174], [31, 31, 129, 129, 79, 80, 100], [55, 55, 105, 105, 77, 80, 24, 0, 511, 76, 6]],
    "tb-square-rounded-arrow-right": [[3939060752], [31, 31, 129, 129, 81, 80, 100], [55, 55, 105, 105, 83, 80, 24, 0, 511, 76, 6]],
    "tb-square-rounded-arrow-up": [[4175223918], [31, 31, 129, 129, 80, 79, 100], [55, 55, 105, 105, 80, 77, 24, 0, 511, 76, 6]],
    "tb-square-rounded-check": [[927918580], [31, 31, 129, 129, 80, 80, 100], [59, 64, 101, 96, 80, 81, 15, 0, 511, 76, 9]],
    "tb-square-rounded-chevron-down": [[1361743586], [31, 31, 129, 129, 80, 80, 100], [59, 69, 101, 96, 80, 81, 15, 0, 511, 76, 9]],
    "tb-square-rounded-chevron-left": [[3813159738], [31, 31, 129, 129, 80, 80, 100], [64, 59, 91, 101, 79, 80, 15, 0, 511, 76, 9]],
    "tb-square-rounded-chevron-right": [[3834316366], [31, 31, 129, 129, 80, 80, 100], [69, 59, 96, 101, 81, 80, 15, 0, 511, 76, 9]],
    "tb-square-rounded-chevron-up": [[4122078740], [31, 31, 129, 129, 80, 80, 100], [59, 64, 101, 91, 80, 79, 15, 0, 511, 76, 9]],
    "tb-square-rounded-chevrons-down": [[2096586428], [31, 31, 129, 129, 80, 80, 100], [59, 59, 101, 105, 80, 81, 25, 0, 511, 76, 7]],
    "tb-square-rounded-chevrons-left": [[1032917080], [31, 31, 129, 129, 80, 80, 100], [55, 59, 101, 101, 79, 80, 25, 0, 511, 76, 7]],
    "tb-square-rounded-chevrons-right": [[1413112598], [31, 31, 129, 129, 80, 80, 100], [59, 59, 105, 101, 81, 80, 25, 0, 511, 76, 7]],
    "tb-square-rounded-chevrons-up": [[72374690], [31, 31, 129, 129, 80, 80, 100], [59, 55, 101, 101, 80, 79, 25, 0, 511, 76, 7]],
    "tb-square-rounded-letter-a": [[1523516878], [31, 31, 129, 129, 80, 80, 100], [64, 55, 96, 105, 80, 80, 27, 0, 511, 76, 9]],
    "tb-square-rounded-letter-b": [[3149101256], [31, 31, 129, 129, 80, 80, 100], [64, 55, 96, 105, 79, 80, 28, 0, 511, 76, 9]],
    "tb-square-rounded-letter-c": [[2217623842], [31, 31, 129, 129, 80, 80, 100], [64, 55, 96, 105, 79, 80, 23, 0, 511, 76, 9]],
    "tb-square-rounded-letter-d": [[890760968], [31, 31, 129, 129, 80, 80, 100], [64, 55, 96, 105, 79, 80, 27, 0, 511, 76, 9]],
    "tb-square-rounded-letter-e": [[3224884844], [31, 31, 129, 129, 79, 80, 100], [64, 55, 96, 105, 77, 80, 24, 0, 511, 76, 9]],
    "tb-square-rounded-letter-f": [[3656020166], [31, 31, 129, 129, 79, 79, 100], [64, 55, 96, 105, 76, 76, 21, 0, 511, 76, 9]],
    "tb-square-rounded-letter-g": [[3109045450], [31, 31, 129, 129, 80, 80, 100], [64, 55, 96, 105, 80, 81, 26, 0, 511, 76, 9]],
    "tb-square-rounded-letter-h": [[57092804], [31, 31, 129, 129, 80, 80, 100], [64, 55, 96, 105, 80, 80, 26, 0, 511, 76, 9]],
    "tb-square-rounded-letter-i": [[4044676014], [31, 31, 129, 129, 80, 80, 100], [74, 55, 86, 105, 80, 80, 13, 0, 511, 76, 9]],
    "tb-square-rounded-letter-j": [[2845529906], [31, 31, 129, 129, 81, 80, 100], [64, 55, 96, 105, 82, 79, 23, 0, 511, 76, 9]],
    "tb-square-rounded-letter-k": [[90652272], [31, 31, 129, 129, 80, 80, 100], [64, 55, 96, 105, 78, 80, 26, 0, 511, 76, 9]],
    "tb-square-rounded-letter-l": [[3412481108], [31, 31, 129, 129, 79, 81, 100], [64, 55, 96, 105, 74, 85, 19, 0, 511, 76, 9]],
    "tb-square-rounded-letter-m": [[3029754066], [31, 31, 129, 129, 80, 80, 100], [59, 55, 101, 105, 80, 79, 31, 0, 511, 76, 7]],
    "tb-square-rounded-letter-n": [[4006942402], [31, 31, 129, 129, 80, 80, 100], [64, 55, 96, 105, 80, 80, 28, 0, 511, 76, 9]],
    "tb-square-rounded-letter-o": [[3339915060], [31, 31, 129, 129, 80, 80, 100], [64, 55, 96, 105, 80, 80, 26, 0, 511, 76, 9]],
    "tb-square-rounded-letter-p": [[109969144], [31, 31, 129, 129, 79, 79, 100], [64, 55, 96, 105, 77, 76, 23, 0, 511, 76, 9]],
    "tb-square-rounded-letter-q": [[719136204], [31, 31, 129, 129, 80, 80, 100], [64, 55, 96, 105, 80, 81, 26, 0, 511, 76, 9]],
    "tb-square-rounded-letter-r": [[633634438], [31, 31, 129, 129, 80, 80, 100], [64, 55, 96, 105, 79, 79, 27, 0, 511, 76, 9]],
    "tb-square-rounded-letter-s": [[4115030760], [31, 31, 129, 129, 80, 80, 100], [64, 55, 96, 105, 80, 80, 26, 0, 511, 76, 9]],
    "tb-square-rounded-letter-t": [[4012806728], [31, 31, 129, 129, 80, 79, 100], [64, 55, 96, 105, 80, 75, 18, 0, 511, 76, 9]],
    "tb-square-rounded-letter-u": [[2257523800], [31, 31, 129, 129, 80, 80, 100], [64, 55, 96, 105, 80, 80, 25, 0, 511, 76, 9]],
    "tb-square-rounded-letter-v": [[1274949506], [31, 31, 129, 129, 80, 79, 100], [64, 55, 96, 105, 80, 77, 22, 0, 511, 76, 9]],
    "tb-square-rounded-letter-w": [[2929739376], [31, 31, 129, 129, 80, 80, 100], [59, 55, 101, 105, 80, 81, 30, 0, 511, 76, 7]],
    "tb-square-rounded-letter-x": [[2751712264], [31, 31, 129, 129, 80, 80, 100], [64, 55, 96, 105, 80, 80, 24, 0, 511, 76, 9]],
    "tb-square-rounded-letter-y": [[4273528328], [31, 31, 129, 129, 80, 79, 100], [64, 55, 96, 105, 80, 76, 19, 0, 511, 76, 9]],
    "tb-square-rounded-letter-z": [[722990578], [31, 31, 129, 129, 80, 80, 100], [64, 55, 96, 105, 80, 80, 23, 0, 511, 76, 9]],
    "tb-square-rounded-minus": [[1766194754], [31, 31, 129, 129, 80, 80, 100], [59, 74, 101, 86, 80, 80, 11, 0, 511, 76, 9]],
    "tb-square-rounded-number-0": [[3590485134], [31, 31, 129, 129, 80, 80, 100], [64, 55, 96, 105, 80, 80, 26, 0, 511, 76, 9]],
    "tb-square-rounded-number-1": [[3537027620], [31, 31, 129, 129, 80, 80, 100], [64, 55, 86, 105, 78, 78, 16, 0, 511, 76, 9]],
    "tb-square-rounded-number-2": [[3331472422], [31, 31, 129, 129, 80, 80, 100], [64, 55, 96, 105, 80, 80, 25, 0, 511, 76, 9]],
    "tb-square-rounded-number-3": [[2899614832], [31, 31, 129, 129, 80, 80, 100], [64, 55, 96, 105, 82, 80, 25, 0, 511, 76, 9]],
    "tb-square-rounded-number-4": [[2527344304], [31, 31, 129, 129, 81, 79, 100], [64, 55, 96, 105, 82, 77, 22, 0, 511, 76, 9]],
    "tb-square-rounded-number-5": [[3236148370], [31, 31, 129, 129, 80, 80, 100], [64, 55, 96, 105, 79, 80, 26, 0, 511, 76, 9]],
    "tb-square-rounded-number-6": [[1950695318], [31, 31, 129, 129, 80, 80, 100], [64, 55, 96, 105, 79, 80, 27, 0, 511, 76, 9]],
    "tb-square-rounded-number-7": [[614852616], [31, 31, 129, 129, 80, 79, 100], [64, 55, 96, 105, 82, 75, 18, 0, 511, 76, 9]],
    "tb-square-rounded-number-8": [[1475325442], [31, 31, 129, 129, 80, 80, 100], [64, 55, 96, 105, 80, 80, 28, 0, 511, 76, 9]],
    "tb-square-rounded-number-9": [[2184248788], [31, 31, 129, 129, 80, 80, 100], [64, 55, 96, 105, 81, 80, 27, 0, 511, 76, 9]],
    "tb-square-rounded-plus": [[3805566132], [31, 31, 129, 129, 80, 80, 100], [59, 59, 101, 101, 80, 80, 17, 0, 511, 76, 9]],
    "tb-square-rounded-x": [[3127200920], [31, 31, 129, 129, 80, 80, 100], [64, 64, 96, 96, 80, 80, 18, 0, 511, 76, 9]],
    "tb-square-x": [[1050323660], [31, 31, 129, 129, 80, 80, 100], [59, 59, 101, 101, 80, 80, 22, 0, 511, 76, 9]],
    "tb-sun": [[2045564080], [55, 55, 105, 107, 80, 81, 60], [43, 101, 59, 119, 51, 110, 5], [101, 101, 117, 119, 109, 110, 5], [43, 43, 59, 61, 51, 52, 5], [101, 43, 117, 61, 109, 52, 5], [31, 74, 48, 88, 39, 81, 5], [112, 74, 129, 88, 121, 81, 5], [74, 112, 86, 131, 80, 122, 5], [74, 31, 86, 50, 80, 40, 5]],
    "tb-sun-high": [[3112276836], [55, 54, 106, 107, 80, 81, 53], [40, 101, 59, 122, 50, 111, 6], [101, 40, 120, 61, 111, 50, 6], [40, 40, 59, 61, 49, 50, 6], [26, 74, 48, 88, 37, 81, 6], [112, 74, 134, 88, 123, 81, 6], [101, 101, 120, 122, 110, 111, 6], [74, 112, 86, 136, 80, 124, 5], [74, 26, 86, 50, 80, 38, 5]],
    "tb-sun-low": [[65592050], [55, 55, 105, 107, 80, 81, 69], [101, 46, 114, 61, 107, 54, 4], [46, 46, 59, 61, 53, 54, 4], [112, 74, 125, 88, 118, 81, 4], [46, 101, 59, 115, 53, 108, 4], [101, 101, 114, 115, 107, 108, 4], [35, 74, 48, 88, 42, 81, 4], [74, 112, 86, 126, 80, 119, 4], [74, 35, 86, 50, 80, 43, 4]],
    "tb-sunrise": [[4042894754], [31, 79, 129, 131, 80, 110, 64], [59, 31, 101, 74, 80, 50, 20], [101, 67, 117, 85, 109, 76, 4], [43, 67, 59, 85, 51, 76, 4], [31, 98, 48, 112, 39, 105, 4], [112, 98, 129, 112, 121, 105, 4]],
    "tb-sunset": [[712167240], [31, 79, 129, 131, 80, 110, 64], [59, 31, 101, 74, 80, 54, 20], [101, 67, 117, 85, 109, 76, 4], [43, 67, 59, 85, 51, 76, 4], [31, 98, 48, 112, 39, 105, 4], [112, 98, 129, 112, 121, 105, 4]],
    "tb-sunset-2": [[853509054], [31, 59, 129, 126, 80, 96, 80], [43, 48, 59, 65, 51, 57, 4], [101, 48, 117, 65, 109, 57, 4], [31, 79, 48, 93, 39, 86, 4], [112, 79, 129, 93, 121, 86, 4], [74, 35, 86, 54, 80, 45, 4], [50, 112, 86, 125, 68, 118, 12, 0, 0, 0, 3], [93, 112, 110, 125, 102, 118, 5, 0, 0, 0, 3]],
    "tb-tags": [[139809974], [31, 45, 129, 125, 80, 82, 100], [50, 64, 62, 77, 56, 70, 3, 0, 511, 76, 6]],
    "tb-temperature-minus": [[1451338508], [45, 31, 96, 131, 70, 87, 87], [93, 59, 134, 74, 114, 67, 13]],
    "tb-temperature-plus": [[2977146060], [45, 31, 96, 131, 70, 87, 81], [93, 45, 134, 88, 114, 66, 19]],
    "tb-template": [[4199191588], [35, 35, 125, 69, 80, 52, 45], [35, 74, 77, 126, 56, 100, 32], [83, 74, 125, 88, 104, 81, 8], [83, 112, 125, 126, 104, 119, 8], [83, 93, 125, 107, 104, 100, 8]],
    "tb-ticket": [[2698875162], [31, 40, 129, 120, 81, 80, 100], [88, 69, 101, 91, 94, 80, 5, 0, 511, 76, 7]],
    "tb-tilt-shift": [[575343556], [64, 64, 96, 98, 80, 81, 23], [90, 104, 117, 128, 104, 116, 10], [43, 34, 70, 58, 56, 45, 10], [57, 114, 86, 131, 72, 123, 10], [74, 31, 103, 48, 88, 39, 10], [34, 90, 56, 118, 45, 105, 10], [104, 43, 126, 71, 115, 57, 9], [31, 57, 46, 88, 38, 72, 9], [114, 74, 129, 104, 122, 89, 9]],
    "tb-toggle-left": [[2906065440], [26, 45, 134, 117, 80, 81, 80], [45, 64, 77, 98, 61, 81, 20]],
    "tb-toggle-right": [[358106552], [26, 45, 134, 117, 80, 81, 80], [83, 64, 115, 98, 99, 81, 20]],
    "tb-tools-kitchen-2": [[2337652510], [83, 31, 120, 131, 105, 80, 58], [40, 35, 81, 131, 61, 71, 42]],
    "tb-train": [[3131166670], [31, 45, 129, 102, 77, 76, 79], [31, 107, 129, 121, 80, 114, 21]],
    "tb-transform": [[204089500], [88, 88, 129, 131, 109, 110, 26], [31, 31, 72, 74, 51, 52, 26], [31, 79, 81, 131, 56, 106, 24], [79, 31, 129, 83, 105, 56, 23], [88, 88, 129, 129, 109, 109, 24, 0, 0, 0, 8]],
    "tb-trash": [[3481165324], [35, 31, 125, 129, 80, 81, 100], [64, 69, 77, 110, 70, 90, 10, 0, 511, 76, 6], [83, 69, 96, 110, 90, 90, 10, 0, 511, 76, 6]],
    "tb-trash-x": [[2448938520], [35, 31, 125, 129, 80, 80, 100], [64, 74, 96, 105, 80, 90, 17, 0, 511, 76, 8]],
    "tb-triangle-square-circle": [[2180129844], [35, 83, 77, 126, 56, 105, 36], [55, 31, 105, 78, 80, 60, 33], [83, 83, 125, 126, 104, 105, 30], [35, 83, 77, 125, 56, 104, 35, 0, 0, 0, 7]],
    "tb-user": [[4068799798], [45, 88, 115, 131, 80, 111, 56], [55, 31, 105, 83, 80, 57, 44]],
    "tb-versions": [[821590020], [64, 40, 125, 121, 94, 81, 80], [50, 50, 62, 112, 56, 81, 10], [35, 55, 48, 107, 42, 81, 9]],
    "tb-video-minus": [[1123651336], [31, 45, 129, 115, 79, 80, 100], [50, 74, 81, 86, 66, 80, 8, 0, 511, 76, 8]],
    "tb-video-plus": [[1562751568], [31, 45, 129, 115, 79, 80, 100], [50, 64, 81, 96, 66, 80, 13, 0, 511, 76, 6]],
    "tb-xbox-a": [[2788830584], [31, 31, 129, 129, 80, 81, 100], [58, 54, 102, 106, 80, 83, 26, 0, 511, 76, 3]],
    "tb-xbox-b": [[1423933384], [31, 31, 129, 129, 80, 80, 100], [64, 55, 101, 105, 81, 80, 32, 0, 511, 76, 4]],
    "tb-xbox-x": [[1637141202], [31, 31, 129, 129, 80, 80, 100], [59, 55, 101, 105, 80, 80, 28, 0, 511, 76, 4]],
    "tb-xbox-y": [[2953908706], [31, 31, 129, 129, 80, 79, 100], [59, 55, 101, 105, 80, 75, 21, 0, 511, 76, 4]],
    "tb-yin-yang": [[3851906162], [31, 31, 129, 131, 84, 77, 96], [71, 91, 89, 110, 80, 100, 4]],
    "tb-zoom-cancel": [[221514448], [31, 31, 129, 129, 76, 76, 100], [55, 55, 86, 86, 71, 71, 19, 0, 511, 76, 4]],
    "tb-zoom-exclamation": [[1275070148], [31, 31, 129, 129, 76, 76, 100], [64, 50, 77, 77, 70, 63, 8, 0, 511, 76, 3], [64, 79, 77, 91, 70, 85, 3, 0, 511, 76, 3]],
    "tb-zoom-in-area": [[2562717912], [64, 64, 134, 136, 97, 98, 67], [88, 31, 115, 59, 103, 43, 9], [31, 88, 58, 117, 42, 105, 9], [31, 31, 58, 59, 42, 43, 8], [64, 31, 81, 45, 73, 38, 4], [31, 64, 43, 83, 37, 74, 3]],
    "tb-zoom-out": [[1444386712], [31, 31, 129, 129, 76, 76, 100], [50, 64, 91, 77, 70, 70, 13, 0, 511, 76, 5]],
    "tb-zoom-out-area": [[2122318136], [64, 64, 134, 136, 97, 98, 67], [88, 31, 115, 59, 103, 43, 9], [31, 88, 58, 117, 42, 105, 9], [31, 31, 58, 59, 42, 43, 8], [64, 31, 81, 45, 73, 38, 4], [31, 64, 43, 83, 37, 74, 3]],
    "tb-zoom-pan": [[910581170], [59, 59, 110, 112, 83, 84, 47], [64, 112, 96, 136, 80, 123, 13], [64, 26, 96, 50, 80, 39, 13], [26, 64, 48, 98, 38, 81, 13], [112, 64, 134, 97, 122, 81, 13]],
    "tb-zoom-question": [[3488789350], [31, 31, 129, 129, 76, 75, 100], [59, 50, 84, 77, 72, 63, 13, 0, 511, 76, 3], [64, 79, 77, 91, 70, 85, 3, 0, 511, 76, 3]]
};
// packages/core/src/structural-motion.ts
var table = structural_layouts_generated_default;
var unit = 128 / structuralGrid;
var ink3 = "#393d40";
var number = (n) => Number(n.toFixed(3));
var reference = (id, attrs = "") => '<use href="#' + id + '" xlink:href="#' + id + '"' + attrs + "/>";
var original = reference("fi-glyph");
function box(row) {
    const [l, t, r, b, x2, y, weight] = row;
    return {
        left: l * unit,
        top: t * unit,
        right: r * unit,
        bottom: b * unit,
        x: x2 * unit,
        y: y * unit,
        width: (r - l) * unit,
        height: (b - t) * unit,
        weight
    };
}
function direction(icon) {
    const name = "-" + icon.slug + "-";
    if (icon.motion === "transfer")
        return { x: 0, y: /download|import|input|arrow-down/.test(name) ? 1 : -1 };
    const x2 = /-(left|west|back|previous|rewind)-/.test(name) ? -1 : /-(right|east|forward|next)-/.test(name) ? 1 : 0;
    const y = /-(up|top|north|upward)-/.test(name) ? -1 : /-(down|bottom|south|downward)-/.test(name) ? 1 : 0;
    const both = x2 && y ? Math.SQRT1_2 : 1;
    if (x2 || y)
        return { x: x2 * both, y: y * both };
    if (icon.motion === "launch")
        return { x: /-rocket-$/.test(name) ? 0 : 0.6, y: -0.8 };
    if (icon.motion === "glide")
        return { x: 0.87, y: /land|arrival/.test(name) ? 0.5 : -0.5 };
    if (icon.motion === "roll" || icon.motion === "point")
        return { x: 1, y: 0 };
    return { x: 0, y: -1 };
}
function partRole(icon, p, body) {
    const s = icon.slug;
    const side = Math.abs(p.x - body.x), high = body.y - p.y;
    const round6 = p.width / p.height > 0.62 && p.width / p.height < 1.57;
    if (/-(?:bar-chart|chart-bar|bar-graph|histogram|equalizer)(?:-|$)/.test(s))
        return "bar";
    if (/-(?:palette|paint-tray)(?:-|$)/.test(s) && round6)
        return "dot";
    if (icon.motion === "transfer" && round6 && p.weight <= 6)
        return "pulse";
    if ((icon.motion === "roll" || /-(cart|trolley|stroller|wheelbarrow)(-|$)/.test(s)) && round6 && p.y > body.y + body.height * 0.14)
        return "wheel";
    if (/-(bell|ringer|doorbell)(-|$)/.test(s))
        return p.y > body.y + body.height * 0.24 ? "clapper" : "wave";
    if (icon.motion === "turn" && round6 && p.weight <= 5 && /-(setting|settings|panel|web|control)(-|$)/.test(s))
        return "pulse";
    if (/-(check|checkmark|done|success|verified)(-|$)/.test(s) && p.weight < 28)
        return "confirm";
    if (/-(gear|cog|settings)(-|$)/.test(s) && round6 && p.weight < 35)
        return "rotor";
    if (/-(face|emoji|smiley|smile|eyes?|person)(-|$)/.test(s) && round6 && p.weight < 12 && p.y <= body.y + body.height * 0.05)
        return "blink";
    if (icon.motion === "shutter" && round6 && side < body.width * 0.32)
        return "lens";
    if (/-(cookie|pizza|donut|waffle|dice)(-|$)/.test(s) && round6 && p.weight < 13)
        return "pulse";
    if (/-(bag|backpack|briefcase)(-|$)/.test(s) && high > body.height * 0.19)
        return "latch";
    if (/leaf|flower|tree|plant|sprout|umbrella|feather/.test(s))
        return p.height > p.width * 1.5 ? "stem" : "leaf";
    if (/cloud|weather|sunrise|sunset|lightbulb|sun-shine/.test(s)) {
        if (p.y > body.y + 3)
            return /rain|snow|hail|drop/.test(s) ? "drop" : "carry";
        return side > 4 || high > 4 ? "spark" : "satellite";
    }
    switch (icon.motion) {
        case "roll":
            return round6 && p.y >= body.y ? "wheel" : "carry";
        case "turn":
        case "spin":
            return round6 ? "rotor" : "hand";
        case "orbit":
            return "satellite";
        case "tick":
            return /-(clock|timer|gauge|watch)(-|$)/.test(s) || p.width > 1.55 * p.height || p.height > 1.55 * p.width ? "hand" : "pulse";
        case "ring":
            return "wave";
        case "launch":
        case "glide":
            return p.y > body.y || p.x < body.x ? "plume" : "arrow";
        case "transfer":
        case "point":
            return "arrow";
        case "rhythm":
        case "signal":
            return p.height > p.width * 1.28 ? "bar" : round6 ? "pulse" : "wave";
        case "typing":
            return "dot";
        case "flash":
        case "twinkle":
        case "shutter":
            return "spark";
        case "heartbeat":
        case "breathe":
            return "pulse";
        case "latch":
            return "latch";
        case "hinge":
        case "flip":
        case "pour":
            return "hinge";
        case "sway":
        case "float":
            return p.height > p.width * 1.5 ? "stem" : "leaf";
        case "draw":
        case "scan":
            return "stroke";
        case "stretch":
            return p.width > p.height ? "stroke" : "bar";
        case "land":
        case "bounce":
            return "drop";
        case "press":
        case "nod":
            return "press";
        case "rock":
            return "hinge";
        case "lift":
        case "stack":
            return "carry";
    }
}
function random(seed) {
    let s = seed >>> 0;
    return () => {
        s ^= s << 13;
        s ^= s >>> 17;
        s ^= s << 5;
        return (s >>> 0) / 4294967296;
    };
}
var plans = /* @__PURE__ */ new WeakMap();
function getPlan(icon) {
    if (plans.has(icon))
        return plans.get(icon);
    const rows = table[icon.slug];
    if (!rows || rows[0][0] !== structuralFingerprint(icon)) {
        plans.set(icon, null);
        return null;
    }
    const rng = random(rows[0][0] ^ Array.from(icon.slug).reduce((n, c) => Math.imul(n, 31) + c.charCodeAt(0), 3));
    const body = box(rows[1]);
    const directionVector = direction(icon);
    const tiltedLeft = /counter-?clockwise|anti-?clockwise|ccw|rotate-left|undo/.test(icon.slug);
    const sorted = rows.slice(2).map((row) => ({ row, bounds: box(row) }));
    const range = (axis2) => Math.max(...sorted.map((p) => p.bounds[axis2])) - Math.min(...sorted.map((p) => p.bounds[axis2]));
    const axis = range("x") >= range("y") ? "x" : "y";
    sorted.sort((a, b) => a.bounds[axis] - b.bounds[axis] || a.bounds.x - b.bounds.x);
    const phaseStart = 0.019 + rng() * 0.011;
    const spread = Math.min((sorted.length - 1) * 0.041, 0.116 + rng() * 9e-3);
    const parts = sorted.map(({ row, bounds: p }, index) => {
        const dx = p.x - body.x, dy = p.y - body.y;
        const radius = Math.hypot(dx, dy);
        const outwardX = radius > 1 ? dx / radius : 0, outwardY = radius > 1 ? dy / radius : -1;
        const role = partRole(icon, p, body);
        let pivotX = p.x, pivotY = p.y;
        if (["hinge", "latch", "stroke", "hand"].includes(role)) {
            if (Math.abs(dx) > Math.abs(dy))
                pivotX = dx < 0 ? p.right : p.left;
            else
                pivotY = dy < 0 ? p.bottom : p.top;
        }
        if (role === "clapper")
            pivotY = p.top;
        if (["stem", "bar", "press", "drop"].includes(role))
            pivotY = p.bottom;
        if (role === "hand" && icon.motion === "tick" && body.width / body.height > 0.82 && body.width / body.height < 1.2 && Math.hypot(dx, dy) < body.width * 0.38) {
            pivotX = (body.left + body.right) / 2;
            pivotY = (body.top + body.bottom) / 2;
        }
        if (role === "satellite") {
            pivotX = body.x;
            pivotY = body.y;
        }
        if (role === "hand" && row[11]) {
            pivotX = row[12] * unit;
            pivotY = row[13] * unit;
        }
        let turn = dx < -1 ? -1 : dx > 1 ? 1 : rng() > 0.5 ? -1 : 1;
        if (role === "wheel")
            turn = directionVector.x < 0 ? -1 : 1;
        if (role === "rotor" || role === "hand" || role === "satellite")
            turn = tiltedLeft ? -1 : index % 2 === 1 && role === "rotor" ? -1 : 1;
        return {
            ...p,
            role,
            pivotX,
            pivotY,
            outwardX,
            outwardY,
            turn,
            gain: (0.91 + rng() * 0.25) * (1.04 - Math.min(0.2, p.weight / 180)),
            lag: phaseStart + spread * index / Math.max(1, sorted.length - 1),
            guide: row.slice(7, 10),
            clearance: row.length > 7 ? (Math.max(3, row[10] || 3) - 0.65) * unit : Infinity,
            safeArc: role === "hand" ? row[11] || 0 : 0
        };
    });
    const plan = {
        body,
        parts,
        axisX: directionVector.x,
        axisY: directionVector.y,
        signed: parts.some((p) => p.guide.length > 0),
        motion: icon.motion,
        bodyRole: /-(?:bar-chart|chart-bar|bar-graph|histogram|equalizer)(?:-|$)/.test(icon.slug) && body.height > body.width && body.width < 38 ? "column" : void 0
    };
    plans.set(icon, plan);
    return plan;
}
function hill(t, start, peak, end) {
    if (t <= start || t >= end)
        return 0;
    const v = t < peak ? (t - start) / (peak - start) : (end - t) / (end - peak);
    return v * v * (3 - 2 * v);
}
var still = () => ({ x: 0, y: 0, angle: 0, sx: 1, sy: 1 });
function primary(plan, t) {
    const action = hill(t, 0.015, 0.27, 0.66), settle = hill(t, 0.43, 0.62, 0.89);
    const v = still();
    if (plan.bodyRole === "column") {
        v.sy += 0.17 * action - 0.035 * settle;
        v.sx -= 0.02 * action;
        return v;
    }
    if (plan.bodyRole === "tray") {
        const contact = hill(t, 0.24, 0.47, 0.79);
        v.sy -= 0.045 * contact;
        return v;
    }
    if (["point", "transfer", "roll", "launch", "glide"].includes(plan.motion)) {
        v.x = plan.axisX * (1.75 * action - 0.4 * settle);
        v.y = plan.axisY * (1.75 * action - 0.4 * settle);
    }
    else if (["ring", "turn", "spin", "hinge", "pour", "rock", "tick", "orbit"].includes(plan.motion)) {
        v.angle = -2.9 * action + 0.9 * settle;
    }
    else if ([
        "breathe",
        "heartbeat",
        "typing",
        "rhythm",
        "signal",
        "flash",
        "twinkle"
    ].includes(plan.motion)) {
        v.sx = 1 + 0.021 * action;
        v.sy = 1 + 0.03 * action - 9e-3 * settle;
    }
    else {
        v.y = -1.6 * action + 0.35 * settle;
        v.sy = 1 + 0.012 * action - 0.012 * settle;
    }
    return v;
}
function movement(p, plan, time) {
    const t = time - p.lag;
    const a = hill(t, 0.035, 0.34, 0.72) * p.gain;
    const back = hill(t, 0.47, 0.65, 0.84) * p.gain;
    const travel = a - 0.29 * back;
    const v = still();
    switch (p.role) {
        case "wheel":
            v.angle = p.turn * (35 * a - 5.8 * back);
            v.y = -0.95 * a + 0.35 * back;
            v.sx += 0.045 * a;
            v.sy -= 0.085 * a;
            break;
        case "rotor":
            v.angle = p.turn * (29 * a - 5 * back);
            v.sx -= 0.055 * a;
            v.sy += 0.04 * a;
            break;
        case "satellite":
            v.angle = p.turn * (13 * a - 2.4 * back);
            v.sx += 0.055 * a;
            v.sy += 0.055 * a;
            break;
        case "hand":
            v.angle = p.turn * (23 * a - 4 * back);
            if (p.safeArc) {
                v.angle = Math.max(-p.safeArc, Math.min(p.safeArc, v.angle));
                break;
            }
            v.sx += 0.055 * a;
            break;
        case "clapper":
            v.angle = p.turn * (27 * a - 16 * back);
            v.x = p.turn * (1.8 * a - 0.7 * back);
            break;
        case "wave":
            v.x = p.outwardX * 5.4 * travel;
            v.y = p.outwardY * 4.4 * travel - 1.3 * a;
            v.sx += 0.105 * a;
            v.sy += 0.09 * a;
            break;
        case "arrow":
            v.x = plan.axisX * 5.9 * travel;
            v.y = plan.axisY * 5.9 * travel;
            v.sx += (Math.abs(plan.axisX) * 0.08 - 0.027) * a;
            v.sy += (Math.abs(plan.axisY) * 0.08 - 0.027) * a;
            break;
        case "plume":
            v.x = -plan.axisX * 4.9 * a;
            v.y = -plan.axisY * 4.9 * a;
            v.sx += 0.14 * a;
            v.sy -= 0.09 * a;
            v.angle = p.turn * 5.5 * travel;
            break;
        case "bar":
            v.sy += 0.31 * a - 0.105 * back;
            v.sx -= 0.065 * a;
            break;
        case "dot":
            v.y = -5.2 * a + 0.85 * back;
            v.sx += 0.075 * back;
            v.sy += 0.14 * a - 0.09 * back;
            break;
        case "pulse":
            v.sx += 0.19 * a - 0.045 * back;
            v.sy += 0.22 * a - 0.045 * back;
            v.y = -1.05 * a;
            break;
        case "confirm":
            v.sx += 0.18 * a - 0.045 * back;
            v.sy += 0.15 * a;
            v.y = -2.4 * travel;
            v.angle = -7 * travel;
            break;
        case "blink":
            v.sy -= 0.58 * a - 0.055 * back;
            v.sx += 0.085 * a;
            break;
        case "lens":
            v.angle = 17 * travel;
            v.sx -= 0.25 * a - 0.06 * back;
            v.sy -= 0.25 * a - 0.06 * back;
            break;
        case "spark":
            v.angle = p.turn * 17 * travel;
            v.sx += 0.21 * a - 0.08 * back;
            v.sy += 0.25 * a - 0.04 * back;
            v.x = 1.8 * p.outwardX * a;
            v.y = 1.8 * p.outwardY * a;
            break;
        case "hinge":
            v.angle = p.turn * 11.5 * travel;
            if (p.pivotX !== p.x)
                v.sx -= 0.2 * a;
            else
                v.sy -= 0.21 * a;
            break;
        case "latch":
            v.y = -3.6 * travel;
            v.angle = p.turn * 11 * travel;
            v.sy += 0.065 * a;
            break;
        case "stem":
            v.angle = p.turn * 13 * travel;
            v.sy += 0.05 * a;
            break;
        case "leaf":
            v.x = p.outwardX * 2.2 * a;
            v.y = -3.65 * travel;
            v.angle = p.turn * 12.5 * travel;
            break;
        case "stroke":
            if (p.width >= p.height) {
                v.sx += 0.23 * a - 0.05 * back;
                v.y = -1.4 * a;
            }
            else {
                v.sy += 0.24 * a - 0.05 * back;
                v.x = p.turn * 1.4 * a;
            }
            v.angle = p.turn * 4 * travel;
            break;
        case "carry":
            v.y = -4.75 * a + 0.65 * back;
            v.angle = p.turn * 5.5 * travel;
            break;
        case "press":
            v.sy -= 0.23 * a - 0.065 * back;
            v.sx += 0.115 * a - 0.035 * back;
            v.y = 1.1 * a;
            break;
        case "drop":
            v.y = 4.7 * a - 1.7 * back;
            v.sy -= 0.12 * a - 0.085 * back;
            v.sx += 0.07 * a;
            break;
    }
    return v;
}
function values(pose, ox, oy) {
    const angle = pose.angle * Math.PI / 180, c = Math.cos(angle), s = Math.sin(angle);
    const a = c * pose.sx, b = s * pose.sx, k = -s * pose.sy, d = c * pose.sy;
    return [
        a,
        b,
        k,
        d,
        ox + pose.x - a * ox - k * oy,
        oy + pose.y - b * ox - d * oy
    ];
}
function transform(pose, x2, y, piece) {
    let m = values(pose, x2, y);
    if (piece && !piece.safeArc && Number.isFinite(piece.clearance)) {
        let change = 0;
        for (const cx of [piece.left, piece.right])
            for (const cy of [piece.top, piece.bottom]) {
                change = Math.max(change, Math.abs(m[0] * cx + m[2] * cy + m[4] - cx), Math.abs(m[1] * cx + m[3] * cy + m[5] - cy));
            }
        if (change > piece.clearance) {
            const q = piece.clearance / change;
            m = values({
                x: pose.x * q,
                y: pose.y * q,
                angle: pose.angle * q,
                sx: 1 + (pose.sx - 1) * q,
                sy: 1 + (pose.sy - 1) * q
            }, x2, y);
        }
    }
    return ' transform="matrix(' + m.map(number).join(" ") + ')"';
}
var rectangle = (p) => 'x="' + number(p.left) + '" y="' + number(p.top) + '" width="' + number(p.width) + '" height="' + number(p.height) + '"';
var mask = (id, body, size = 'x="0" y="0" width="128" height="128"', alpha = false) => '<mask id="' + id + '" maskUnits="userSpaceOnUse" ' + size + ' style="mask-type:' + (alpha ? "alpha" : "luminance") + '">' + body + "</mask>";
var canvas = '<rect width="128" height="128" fill="white"/>';
function foregrounds(plan, glyph) {
    let definitions = '<g id="fi-glyph">' + glyph + "</g>";
    definitions += mask("fi-struct-body-mask", canvas + plan.parts.map((p) => "<rect " + rectangle(p) + ' fill="black"/>').join(""));
    definitions += '<g id="fi-struct-body" mask="url(#fi-struct-body-mask)">' + original + "</g>";
    plan.parts.forEach((p, i2) => {
        definitions += '<clipPath id="fi-clip-' + i2 + '"><rect ' + rectangle(p) + '/></clipPath><g id="fi-' + p.role + "-" + i2 + '" clip-path="url(#fi-clip-' + i2 + ')">' + original + "</g>";
    });
    return scene(plan, definitions, (at) => reference("fi-struct-body") + plan.parts.map((p, i2) => reference("fi-" + p.role + "-" + i2, transform(movement(p, plan, at), p.pivotX, p.pivotY, p))).join(""));
}
function scene(plan, definitions, paint) {
    const first = Math.min(...plan.parts.map((p) => p.lag)) + 0.035;
    const last = Math.max(...plan.parts.map((p) => p.lag)) + 0.84;
    return {
        definitions: "<defs>" + definitions + "</defs>",
        hasMovingParts: true,
        frame(index) {
            if (index <= 0 || index >= PREVIEW_FRAME_COUNT - 1)
                return original;
            const time = index / (PREVIEW_FRAME_COUNT - 1);
            const parts = time <= first || time >= last ? original : paint(time, index);
            const pivotY = plan.bodyRole ? plan.body.bottom : plan.body.y;
            return "<g" + transform(primary(plan, time), plan.body.x, pivotY) + ">" + parts + "</g>";
        }
    };
}
function stencil(id, p, slope, intercept, curve) {
    const size = rectangle(p);
    const lut = curve ? '<feComponentTransfer><feFuncA type="table" tableValues="' + Array.from({ length: 65 }, (_, n) => number(curve(n / 64))).join(" ") + '"/></feComponentTransfer>' : "";
    return '<filter id="' + id + '-filter" filterUnits="userSpaceOnUse" ' + size + ' color-interpolation-filters="sRGB"><feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 ' + number(slope) + " " + number(intercept) + '"/>' + lut + "</filter>" + mask(id, reference("fi-struct-source", ' filter="url(#' + id + '-filter)"'), size, true);
}
function markedSurface(plan, style, glyph) {
    const glass = style === "glass";
    const channel2 = style === "outline" ? 0 : style === "duotone" ? 2 : 1;
    const modes = plan.parts.map((p) => p.guide[channel2] || 0);
    if (!glass && modes.every((value) => value === 0))
        return foregrounds(plan, glyph);
    const paintStart = '<g mask="url(#fi-glass-mask)">';
    const glassPaint = glass && glyph.includes('id="fi-glass-shape"') ? glyph.lastIndexOf(paintStart) : -1;
    if (glass && glassPaint < 0)
        return null;
    const color = glass ? "white" : glyph.match(/<g color="([^"]+)"/)?.[1] || ink3;
    let defs = '<g id="fi-glyph">' + glyph + '</g><g id="fi-struct-source">' + (glass ? reference("fi-glass-shape", ' color="white"') : original) + "</g>";
    if (glass) {
        defs += '<g id="fi-struct-material">' + glyph.slice(glassPaint + paintStart.length, glyph.lastIndexOf("</g>")) + "</g>";
    }
    let clear = "", remove = "", repairs = "";
    const positives = [], negatives = [];
    plan.parts.forEach((p, i2) => {
        const mode = modes[i2], negative = mode >= 256, background = (mode & 255) / 255;
        const size = rectangle(p);
        const markId = "fi-" + p.role + "-" + i2;
        if (mode === 0) {
            clear += "<rect " + size + ' fill="black"/>';
            defs += '<clipPath id="fi-local-' + i2 + '"><rect ' + size + '/></clipPath><g id="' + markId + '" clip-path="url(#fi-local-' + i2 + ')">' + reference("fi-struct-source") + "</g>";
            positives.push(i2);
            return;
        }
        const contrastId = "fi-contrast-" + i2;
        const slope = negative ? -1 / background : 1 / (1 - background);
        const bias = negative ? 1 : -background / (1 - background);
        defs += stencil(contrastId, p, slope, bias);
        defs += '<g id="' + markId + '"><rect ' + size + ' fill="' + (negative ? "black" : color) + '" mask="url(#' + contrastId + ')"/></g>';
        if (negative) {
            negatives.push(i2);
            if (background === 1) {
                repairs += "<rect " + size + ' fill="' + color + '"/>';
            }
            else {
                const fix = "fi-fill-" + i2;
                defs += stencil(fix, p, 1, 0, (a) => a < background ? (background - a) / (1 - a) : 0);
                repairs += "<rect " + size + ' fill="' + color + '" mask="url(#' + fix + ')"/>';
            }
        }
        else {
            positives.push(i2);
            const fix = "fi-remove-" + i2;
            defs += stencil(fix, p, 1, 0, (a) => a > background ? 1 - background / a : 0);
            remove += "<rect " + size + ' fill="black" mask="url(#' + fix + ')"/>';
        }
    });
    if (clear || remove)
        defs += mask("fi-repair-mask", canvas + clear + remove);
    defs += '<g id="fi-struct-body"><g' + (clear || remove ? ' mask="url(#fi-repair-mask)"' : "") + ">" + reference("fi-struct-source") + "</g>" + repairs + "</g>";
    return scene(plan, defs, (time, index) => {
        const item = (i2) => {
            const p = plan.parts[i2];
            return reference("fi-" + p.role + "-" + i2, transform(movement(p, plan, time), p.pivotX, p.pivotY, p));
        };
        let shape = reference("fi-struct-body") + positives.map(item).join("");
        let frameDefs = "";
        if (negatives.length) {
            const cut = "fi-cut-" + index;
            frameDefs = mask(cut, canvas + negatives.map(item).join(""));
            shape = '<g mask="url(#' + cut + ')">' + shape + "</g>";
        }
        if (glass) {
            const matter = "fi-matter-" + index;
            frameDefs += mask(matter, shape, void 0, true);
            shape = '<g transform="translate(0 1.35)"><rect width="128" height="128" fill="#465258" mask="url(#' + matter + ')"/></g><g mask="url(#' + matter + ')">' + reference("fi-struct-material") + "</g>";
        }
        return (frameDefs ? "<defs>" + frameDefs + "</defs>" : "") + shape;
    });
}
function transferScene(plan, icon, style, glyph) {
    const layers = transferGlyphs(icon, style);
    if (!layers)
        return null;
    const indicator = plan.parts.filter((p) => p.x > 76 && p.y > 70).map((p) => ({ ...p, role: "pulse", lag: 0.135 }));
    if (!indicator.length)
        return null;
    const trayPlan = { ...plan, bodyRole: "tray", parts: indicator };
    const tray = markedSurface(trayPlan, style, layers.tray);
    if (!tray)
        return null;
    const scopeTray = (source) => scopedTransferLayer(source, "fi-tray-");
    return {
        definitions: '<defs><g id="fi-glyph">' + glyph + '</g><g id="fi-transfer-arrow">' + scopedTransferLayer(layers.arrow, "fi-head-") + "</g></defs>" + scopeTray(tray.definitions),
        hasMovingParts: true,
        frame(index) {
            if (index <= 0 || index >= PREVIEW_FRAME_COUNT - 1)
                return original;
            const t = index / (PREVIEW_FRAME_COUNT - 1);
            const drive = hill(t, 0.09, 0.45, 0.86), windup = hill(t, 5e-3, 0.11, 0.26), rebound = hill(t, 0.57, 0.72, 0.92);
            const direction2 = layers.down ? 1 : -1;
            const v = still();
            v.y = direction2 * (6.5 * drive - 1.2 * windup - 0.65 * rebound);
            v.sx -= 0.035 * drive;
            v.sy += 0.055 * drive - 0.025 * rebound;
            return scopeTray(tray.frame(index)) + reference("fi-transfer-arrow", transform(v, 64, 52));
        }
    };
}
function createStructuralScene(icon, style, glyph) {
    const plan = getPlan(icon);
    if (!plan)
        return null;
    if (icon.slug === "ph-download" || icon.slug === "ph-upload") {
        const transfer = transferScene(plan, icon, style, glyph);
        if (transfer)
            return transfer;
    }
    return plan.signed ? markedSurface(plan, style, glyph) : foregrounds(plan, glyph);
}
// node_modules/fflate/esm/browser.js
var u8 = Uint8Array;
var u16 = Uint16Array;
var i32 = Int32Array;
var fleb = new u8([
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    1,
    1,
    1,
    1,
    2,
    2,
    2,
    2,
    3,
    3,
    3,
    3,
    4,
    4,
    4,
    4,
    5,
    5,
    5,
    5,
    0,
    /* unused */
    0,
    0,
    /* impossible */
    0
]);
var fdeb = new u8([
    0,
    0,
    0,
    0,
    1,
    1,
    2,
    2,
    3,
    3,
    4,
    4,
    5,
    5,
    6,
    6,
    7,
    7,
    8,
    8,
    9,
    9,
    10,
    10,
    11,
    11,
    12,
    12,
    13,
    13,
    /* unused */
    0,
    0
]);
var clim = new u8([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]);
var freb = function (eb, start) {
    var b = new u16(31);
    for (var i2 = 0; i2 < 31; ++i2) {
        b[i2] = start += 1 << eb[i2 - 1];
    }
    var r = new i32(b[30]);
    for (var i2 = 1; i2 < 30; ++i2) {
        for (var j = b[i2]; j < b[i2 + 1]; ++j) {
            r[j] = j - b[i2] << 5 | i2;
        }
    }
    return { b, r };
};
var _a = freb(fleb, 2);
var fl = _a.b;
var revfl = _a.r;
fl[28] = 258, revfl[258] = 28;
var _b = freb(fdeb, 0);
var fd = _b.b;
var revfd = _b.r;
var rev = new u16(32768);
for (i = 0; i < 32768; ++i) {
    x = (i & 43690) >> 1 | (i & 21845) << 1;
    x = (x & 52428) >> 2 | (x & 13107) << 2;
    x = (x & 61680) >> 4 | (x & 3855) << 4;
    rev[i] = ((x & 65280) >> 8 | (x & 255) << 8) >> 1;
}
var x;
var i;
var hMap = (function (cd, mb, r) {
    var s = cd.length;
    var i2 = 0;
    var l = new u16(mb);
    for (; i2 < s; ++i2) {
        if (cd[i2])
            ++l[cd[i2] - 1];
    }
    var le = new u16(mb);
    for (i2 = 1; i2 < mb; ++i2) {
        le[i2] = le[i2 - 1] + l[i2 - 1] << 1;
    }
    var co;
    if (r) {
        co = new u16(1 << mb);
        var rvb = 15 - mb;
        for (i2 = 0; i2 < s; ++i2) {
            if (cd[i2]) {
                var sv = i2 << 4 | cd[i2];
                var r_1 = mb - cd[i2];
                var v = le[cd[i2] - 1]++ << r_1;
                for (var m = v | (1 << r_1) - 1; v <= m; ++v) {
                    co[rev[v] >> rvb] = sv;
                }
            }
        }
    }
    else {
        co = new u16(s);
        for (i2 = 0; i2 < s; ++i2) {
            if (cd[i2]) {
                co[i2] = rev[le[cd[i2] - 1]++] >> 15 - cd[i2];
            }
        }
    }
    return co;
});
var flt = new u8(288);
for (i = 0; i < 144; ++i)
    flt[i] = 8;
var i;
for (i = 144; i < 256; ++i)
    flt[i] = 9;
var i;
for (i = 256; i < 280; ++i)
    flt[i] = 7;
var i;
for (i = 280; i < 288; ++i)
    flt[i] = 8;
var i;
var fdt = new u8(32);
for (i = 0; i < 32; ++i)
    fdt[i] = 5;
var i;
var flm = /* @__PURE__ */ hMap(flt, 9, 0);
var fdm = /* @__PURE__ */ hMap(fdt, 5, 0);
var shft = function (p) {
    return (p + 7) / 8 | 0;
};
var slc = function (v, s, e) {
    if (s == null || s < 0)
        s = 0;
    if (e == null || e > v.length)
        e = v.length;
    return new u8(v.subarray(s, e));
};
var wbits = function (d, p, v) {
    v <<= p & 7;
    var o = p / 8 | 0;
    d[o] |= v;
    d[o + 1] |= v >> 8;
};
var wbits16 = function (d, p, v) {
    v <<= p & 7;
    var o = p / 8 | 0;
    d[o] |= v;
    d[o + 1] |= v >> 8;
    d[o + 2] |= v >> 16;
};
var hTree = function (d, mb) {
    var t = [];
    for (var i2 = 0; i2 < d.length; ++i2) {
        if (d[i2])
            t.push({ s: i2, f: d[i2] });
    }
    var s = t.length;
    var t2 = t.slice();
    if (!s)
        return { t: et, l: 0 };
    if (s == 1) {
        var v = new u8(t[0].s + 1);
        v[t[0].s] = 1;
        return { t: v, l: 1 };
    }
    t.sort(function (a, b) {
        return a.f - b.f;
    });
    t.push({ s: -1, f: 25001 });
    var l = t[0], r = t[1], i0 = 0, i1 = 1, i22 = 2;
    t[0] = { s: -1, f: l.f + r.f, l, r };
    while (i1 != s - 1) {
        l = t[t[i0].f < t[i22].f ? i0++ : i22++];
        r = t[i0 != i1 && t[i0].f < t[i22].f ? i0++ : i22++];
        t[i1++] = { s: -1, f: l.f + r.f, l, r };
    }
    var maxSym = t2[0].s;
    for (var i2 = 1; i2 < s; ++i2) {
        if (t2[i2].s > maxSym)
            maxSym = t2[i2].s;
    }
    var tr = new u16(maxSym + 1);
    var mbt = ln(t[i1 - 1], tr, 0);
    if (mbt > mb) {
        var i2 = 0, dt = 0;
        var lft = mbt - mb, cst = 1 << lft;
        t2.sort(function (a, b) {
            return tr[b.s] - tr[a.s] || a.f - b.f;
        });
        for (; i2 < s; ++i2) {
            var i2_1 = t2[i2].s;
            if (tr[i2_1] > mb) {
                dt += cst - (1 << mbt - tr[i2_1]);
                tr[i2_1] = mb;
            }
            else
                break;
        }
        dt >>= lft;
        while (dt > 0) {
            var i2_2 = t2[i2].s;
            if (tr[i2_2] < mb)
                dt -= 1 << mb - tr[i2_2]++ - 1;
            else
                ++i2;
        }
        for (; i2 >= 0 && dt; --i2) {
            var i2_3 = t2[i2].s;
            if (tr[i2_3] == mb) {
                --tr[i2_3];
                ++dt;
            }
        }
        mbt = mb;
    }
    return { t: new u8(tr), l: mbt };
};
var ln = function (n, l, d) {
    return n.s == -1 ? Math.max(ln(n.l, l, d + 1), ln(n.r, l, d + 1)) : l[n.s] = d;
};
var lc = function (c) {
    var s = c.length;
    while (s && !c[--s])
        ;
    var cl = new u16(++s);
    var cli = 0, cln = c[0], cls = 1;
    var w = function (v) {
        cl[cli++] = v;
    };
    for (var i2 = 1; i2 <= s; ++i2) {
        if (c[i2] == cln && i2 != s)
            ++cls;
        else {
            if (!cln && cls > 2) {
                for (; cls > 138; cls -= 138)
                    w(32754);
                if (cls > 2) {
                    w(cls > 10 ? cls - 11 << 5 | 28690 : cls - 3 << 5 | 12305);
                    cls = 0;
                }
            }
            else if (cls > 3) {
                w(cln), --cls;
                for (; cls > 6; cls -= 6)
                    w(8304);
                if (cls > 2)
                    w(cls - 3 << 5 | 8208), cls = 0;
            }
            while (cls--)
                w(cln);
            cls = 1;
            cln = c[i2];
        }
    }
    return { c: cl.subarray(0, cli), n: s };
};
var clen = function (cf, cl) {
    var l = 0;
    for (var i2 = 0; i2 < cl.length; ++i2)
        l += cf[i2] * cl[i2];
    return l;
};
var wfblk = function (out, pos, dat) {
    var s = dat.length;
    var o = shft(pos + 2);
    out[o] = s & 255;
    out[o + 1] = s >> 8;
    out[o + 2] = out[o] ^ 255;
    out[o + 3] = out[o + 1] ^ 255;
    for (var i2 = 0; i2 < s; ++i2)
        out[o + i2 + 4] = dat[i2];
    return (o + 4 + s) * 8;
};
var wblk = function (dat, out, final, syms, lf, df, eb, li, bs, bl, p) {
    wbits(out, p++, final);
    ++lf[256];
    var _a2 = hTree(lf, 15), dlt = _a2.t, mlb = _a2.l;
    var _b2 = hTree(df, 15), ddt = _b2.t, mdb = _b2.l;
    var _c = lc(dlt), lclt = _c.c, nlc = _c.n;
    var _d = lc(ddt), lcdt = _d.c, ndc = _d.n;
    var lcfreq = new u16(19);
    for (var i2 = 0; i2 < lclt.length; ++i2)
        ++lcfreq[lclt[i2] & 31];
    for (var i2 = 0; i2 < lcdt.length; ++i2)
        ++lcfreq[lcdt[i2] & 31];
    var _e = hTree(lcfreq, 7), lct = _e.t, mlcb = _e.l;
    var nlcc = 19;
    for (; nlcc > 4 && !lct[clim[nlcc - 1]]; --nlcc)
        ;
    var flen = bl + 5 << 3;
    var ftlen = clen(lf, flt) + clen(df, fdt) + eb;
    var dtlen = clen(lf, dlt) + clen(df, ddt) + eb + 14 + 3 * nlcc + clen(lcfreq, lct) + 2 * lcfreq[16] + 3 * lcfreq[17] + 7 * lcfreq[18];
    if (bs >= 0 && flen <= ftlen && flen <= dtlen)
        return wfblk(out, p, dat.subarray(bs, bs + bl));
    var lm, ll, dm, dl;
    wbits(out, p, 1 + (dtlen < ftlen)), p += 2;
    if (dtlen < ftlen) {
        lm = hMap(dlt, mlb, 0), ll = dlt, dm = hMap(ddt, mdb, 0), dl = ddt;
        var llm = hMap(lct, mlcb, 0);
        wbits(out, p, nlc - 257);
        wbits(out, p + 5, ndc - 1);
        wbits(out, p + 10, nlcc - 4);
        p += 14;
        for (var i2 = 0; i2 < nlcc; ++i2)
            wbits(out, p + 3 * i2, lct[clim[i2]]);
        p += 3 * nlcc;
        var lcts = [lclt, lcdt];
        for (var it = 0; it < 2; ++it) {
            var clct = lcts[it];
            for (var i2 = 0; i2 < clct.length; ++i2) {
                var len = clct[i2] & 31;
                wbits(out, p, llm[len]), p += lct[len];
                if (len > 15)
                    wbits(out, p, clct[i2] >> 5 & 127), p += clct[i2] >> 12;
            }
        }
    }
    else {
        lm = flm, ll = flt, dm = fdm, dl = fdt;
    }
    for (var i2 = 0; i2 < li; ++i2) {
        var sym = syms[i2];
        if (sym > 255) {
            var len = sym >> 18 & 31;
            wbits16(out, p, lm[len + 257]), p += ll[len + 257];
            if (len > 7)
                wbits(out, p, sym >> 23 & 31), p += fleb[len];
            var dst = sym & 31;
            wbits16(out, p, dm[dst]), p += dl[dst];
            if (dst > 3)
                wbits16(out, p, sym >> 5 & 8191), p += fdeb[dst];
        }
        else {
            wbits16(out, p, lm[sym]), p += ll[sym];
        }
    }
    wbits16(out, p, lm[256]);
    return p + ll[256];
};
var deo = /* @__PURE__ */ new i32([65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632]);
var et = /* @__PURE__ */ new u8(0);
var dflt = function (dat, lvl, plvl, pre, post, st) {
    var s = st.z || dat.length;
    var o = new u8(pre + s + 5 * (1 + Math.ceil(s / 7e3)) + post);
    var w = o.subarray(pre, o.length - post);
    var lst = st.l;
    var pos = (st.r || 0) & 7;
    if (lvl) {
        if (pos)
            w[0] = st.r >> 3;
        var opt = deo[lvl - 1];
        var n = opt >> 13, c = opt & 8191;
        var msk_1 = (1 << plvl) - 1;
        var prev = st.p || new u16(32768), head = st.h || new u16(msk_1 + 1);
        var bs1_1 = Math.ceil(plvl / 3), bs2_1 = 2 * bs1_1;
        var hsh = function (i3) {
            return (dat[i3] ^ dat[i3 + 1] << bs1_1 ^ dat[i3 + 2] << bs2_1) & msk_1;
        };
        var syms = new i32(25e3);
        var lf = new u16(288), df = new u16(32);
        var lc_1 = 0, eb = 0, i2 = st.i || 0, li = 0, wi = st.w || 0, bs = 0;
        for (; i2 + 2 < s; ++i2) {
            var hv = hsh(i2);
            var imod = i2 & 32767, pimod = head[hv];
            prev[imod] = pimod;
            head[hv] = imod;
            if (wi <= i2) {
                var rem = s - i2;
                if ((lc_1 > 7e3 || li > 24576) && (rem > 423 || !lst)) {
                    pos = wblk(dat, w, 0, syms, lf, df, eb, li, bs, i2 - bs, pos);
                    li = lc_1 = eb = 0, bs = i2;
                    for (var j = 0; j < 286; ++j)
                        lf[j] = 0;
                    for (var j = 0; j < 30; ++j)
                        df[j] = 0;
                }
                var l = 2, d = 0, ch_1 = c, dif = imod - pimod & 32767;
                if (rem > 2 && hv == hsh(i2 - dif)) {
                    var maxn = Math.min(n, rem) - 1;
                    var maxd = Math.min(32767, i2);
                    var ml = Math.min(258, rem);
                    while (dif <= maxd && --ch_1 && imod != pimod) {
                        if (dat[i2 + l] == dat[i2 + l - dif]) {
                            var nl = 0;
                            for (; nl < ml && dat[i2 + nl] == dat[i2 + nl - dif]; ++nl)
                                ;
                            if (nl > l) {
                                l = nl, d = dif;
                                if (nl > maxn)
                                    break;
                                var mmd = Math.min(dif, nl - 2);
                                var md = 0;
                                for (var j = 0; j < mmd; ++j) {
                                    var ti = i2 - dif + j & 32767;
                                    var pti = prev[ti];
                                    var cd = ti - pti & 32767;
                                    if (cd > md)
                                        md = cd, pimod = ti;
                                }
                            }
                        }
                        imod = pimod, pimod = prev[imod];
                        dif += imod - pimod & 32767;
                    }
                }
                if (d) {
                    syms[li++] = 268435456 | revfl[l] << 18 | revfd[d];
                    var lin = revfl[l] & 31, din = revfd[d] & 31;
                    eb += fleb[lin] + fdeb[din];
                    ++lf[257 + lin];
                    ++df[din];
                    wi = i2 + l;
                    ++lc_1;
                }
                else {
                    syms[li++] = dat[i2];
                    ++lf[dat[i2]];
                }
            }
        }
        for (i2 = Math.max(i2, wi); i2 < s; ++i2) {
            syms[li++] = dat[i2];
            ++lf[dat[i2]];
        }
        pos = wblk(dat, w, lst, syms, lf, df, eb, li, bs, i2 - bs, pos);
        if (!lst) {
            st.r = pos & 7 | w[pos / 8 | 0] << 3;
            pos -= 7;
            st.h = head, st.p = prev, st.i = i2, st.w = wi;
        }
    }
    else {
        for (var i2 = st.w || 0; i2 < s + lst; i2 += 65535) {
            var e = i2 + 65535;
            if (e >= s) {
                w[pos / 8 | 0] = lst;
                e = s;
            }
            pos = wfblk(w, pos + 1, dat.subarray(i2, e));
        }
        st.i = s;
    }
    return slc(o, 0, pre + shft(pos) + post);
};
var adler = function () {
    var a = 1, b = 0;
    return {
        p: function (d) {
            var n = a, m = b;
            var l = d.length | 0;
            for (var i2 = 0; i2 != l;) {
                var e = Math.min(i2 + 2655, l);
                for (; i2 < e; ++i2)
                    m += n += d[i2];
                n = (n & 65535) + 15 * (n >> 16), m = (m & 65535) + 15 * (m >> 16);
            }
            a = n, b = m;
        },
        d: function () {
            a %= 65521, b %= 65521;
            return (a & 255) << 24 | (a & 65280) << 8 | (b & 255) << 8 | b >> 8;
        }
    };
};
var dopt = function (dat, opt, pre, post, st) {
    if (!st) {
        st = { l: 1 };
        if (opt.dictionary) {
            var dict = opt.dictionary.subarray(-32768);
            var newDat = new u8(dict.length + dat.length);
            newDat.set(dict);
            newDat.set(dat, dict.length);
            dat = newDat;
            st.w = dict.length;
        }
    }
    return dflt(dat, opt.level == null ? 6 : opt.level, opt.mem == null ? st.l ? Math.ceil(Math.max(8, Math.min(13, Math.log(dat.length))) * 1.5) : 20 : 12 + opt.mem, pre, post, st);
};
var wbytes = function (d, b, v) {
    for (; v; ++b)
        d[b] = v, v >>>= 8;
};
var zlh = function (c, o) {
    var lv = o.level, fl2 = lv == 0 ? 0 : lv < 6 ? 1 : lv == 9 ? 3 : 2;
    c[0] = 120, c[1] = fl2 << 6 | (o.dictionary && 32);
    c[1] |= 31 - (c[0] << 8 | c[1]) % 31;
    if (o.dictionary) {
        var h = adler();
        h.p(o.dictionary);
        wbytes(c, 2, h.d());
    }
};
function zlibSync(data, opts) {
    if (!opts)
        opts = {};
    var a = adler();
    a.p(data);
    var d = dopt(data, opts, opts.dictionary ? 6 : 2, 4);
    return zlh(d, opts), wbytes(d, d.length - 4, a.d()), d;
}
var td = typeof TextDecoder != "undefined" && /* @__PURE__ */ new TextDecoder();
var tds = 0;
try {
    td.decode(et, { stream: true });
    tds = 1;
}
catch (e) {
}
// packages/core/src/contour-motion.ts
function unit2(x2, y) {
    const length = Math.hypot(x2, y);
    return [x2 / length, y / length];
}
function nameDirection(name) {
    const words = name.replace(/(north|south)(east|west)/g, "$1-$2").split("-");
    const has = (pattern) => words.some((word) => pattern.test(word));
    const left = has(/^(left|west|back|previous|backward|rewind)$/);
    const right = has(/^(right|east|forward|next)$/);
    const up = has(/^(up|upward|upwards|top|north|upload|outgoing|ascending)$/);
    const down = has(/^(down|downward|downwards|bottom|south|download|incoming|descending)$/);
    return {
        x: Number(right) - Number(left),
        y: Number(down) - Number(up),
        oppositeX: left && right,
        oppositeY: up && down
    };
}
function gesture(icon) {
    let hash = 2166136261;
    for (const char of icon.slug)
        hash = Math.imul(hash ^ char.charCodeAt(0), 16777619);
    const fraction = (bits) => (hash >>> bits & 255) / 255;
    const name = icon.slug.slice(icon.slug.indexOf("-") + 1);
    const hand = hash & 1 ? 1 : -1;
    const direction2 = nameDirection(name);
    const aimed = direction2.x || direction2.y ? unit2(direction2.x, direction2.y) : void 0;
    let mode;
    let axis;
    const sheet = /(?:^|-)(?:book|paper|page|file|sheet|card|scroll|folder|wallet|calendar|ticket|envelope)(?:-|$)/.test(name);
    const rooted = /(?:^|-)(?:leaf|plant|grass|feather|feathers|flower|wheat|sprout|flame|flag|candle)(?:-|$)/.test(name);
    const round6 = /(?:^|-)(?:gear|cog|wheel|dial|knob|fan|spiral|rotor|tire)(?:-|$)/.test(name);
    const writing = /(?:^|-)(?:pen|pencil|nib|brush|eyedropper|pipette|quill)(?:-|$)/.test(name);
    if (direction2.oppositeX || direction2.oppositeY || icon.motion === "stretch") {
        mode = "span";
        axis = direction2.oppositeY ? [0, -1] : aimed || (/vertical|height/.test(name) ? [0, -1] : [1, 0]);
    }
    else if (["point", "transfer", "glide", "launch"].includes(icon.motion)) {
        mode = "shaft";
        axis = aimed || (icon.motion === "transfer" ? [0, -1] : icon.motion === "point" ? [1, 0] : unit2(1, -1));
    }
    else if (sheet || ["flip", "stack", "hinge"].includes(icon.motion)) {
        mode = "sheet";
        axis = aimed || (/calendar|clipboard|notepad/.test(name) ? [0, 1] : [1, 0]);
    }
    else if (rooted || writing || ["sway", "float", "draw", "rock", "ring", "pour", "nod"].includes(icon.motion)) {
        mode = "bend";
        axis = aimed || (writing ? unit2(-1, 1) : icon.motion === "ring" ? [0, 1] : rooted ? unit2(0.22 * hand, -1) : [0, -1]);
    }
    else if (round6 || ["spin", "turn", "roll", "orbit", "tick"].includes(icon.motion)) {
        mode = "twist";
        axis = aimed || [1, 0];
    }
    else if (["breathe", "heartbeat", "twinkle", "rhythm", "signal", "flash", "scan"].includes(icon.motion)) {
        mode = "pressure";
        axis = aimed || unit2(hand * (0.25 + fraction(8) * 0.6), -1);
    }
    else {
        mode = "impact";
        axis = aimed || [0, -1];
    }
    const normal = [-axis[1], axis[0]];
    const follow = mode === "span" || mode === "impact" || mode === "shaft" ? axis : normal;
    const slower = mode === "sheet" || mode === "bend";
    return {
        mode,
        axis,
        follow,
        hand,
        reach: 7.8 + 2.5 * fraction(16),
        peak: (slower ? 0.25 : 0.17) + 0.08 * fraction(8),
        delay: 0.095 + fraction(0) * 0.055,
        center: [64 + (fraction(0) - 0.5) * 6, 64 + (fraction(24) - 0.5) * 5]
    };
}
function smooth2(x2) {
    const t = Math.max(0, Math.min(1, x2));
    return t * t * (3 - 2 * t);
}
function displacement(mode, u, v, hand) {
    const tip = smooth2((u + 0.8) / 1.65);
    const side = smooth2((v * hand + 0.8) / 1.65);
    const middle = 4 * tip * (1 - tip);
    switch (mode) {
        case "shaft": {
            const head = smooth2((u + 0.66) / 0.9);
            return [0.9 * head, -0.52 * v * head * (1 - head), 0.49 * (1 - head) ** 2];
        }
        case "span":
            return [
                Math.sign(u) * smooth2(Math.abs(u)) * 0.82,
                -0.26 * v * middle,
                -0.35 * (1 - tip) ** 2
            ];
        case "sheet": {
            const curl = tip * tip * (0.3 + 0.7 * side);
            return [-0.76 * curl, 0.86 * hand * curl, -0.57 * hand * tip * (0.5 + 0.5 * side)];
        }
        case "bend":
            return [-0.22 * tip * tip, hand * (0.84 * tip * tip - 0.21 * middle), 0.48 * hand * tip ** 3];
        case "twist": {
            const twist = hand * (1.4 * Math.exp(-1.85 * (u * u + v * v)) - 0.23);
            return [-v * twist, u * twist, 0.38 * hand * u * smooth2(Math.hypot(u, v))];
        }
        case "pressure": {
            const r = Math.hypot(u, v);
            const bulge = 1.36 * Math.exp(-1.05 * r * r);
            return [u * bulge, v * bulge, 0.35 * v * smooth2((r - 0.36) / 0.72)];
        }
        case "impact":
            return [-0.8 * tip * (0.86 + 0.14 * middle), 0.62 * v * middle, -0.35 * tip ** 3];
    }
}
var grid = 16;
var crcTable = new Uint32Array(256);
for (let value = 0; value < crcTable.length; value++) {
    let checksum = value;
    for (let bit = 0; bit < 8; bit++)
        checksum = checksum & 1 ? 3988292384 ^ checksum >>> 1 : checksum >>> 1;
    crcTable[value] = checksum >>> 0;
}
var channel = (v) => Math.round(128 - 127 * Math.max(-1, Math.min(1, v)));
function crc32(bytes) {
    let checksum = 4294967295;
    for (const byte of bytes)
        checksum = crcTable[(checksum ^ byte) & 255] ^ checksum >>> 8;
    return (checksum ^ 4294967295) >>> 0;
}
function writeUint32BE(bytes, offset, value) {
    bytes[offset] = value >>> 24 & 255;
    bytes[offset + 1] = value >>> 16 & 255;
    bytes[offset + 2] = value >>> 8 & 255;
    bytes[offset + 3] = value & 255;
}
function pngChunk(name, data) {
    const bytes = new Uint8Array(data.length + 12);
    writeUint32BE(bytes, 0, data.length);
    for (let index = 0; index < 4; index++)
        bytes[4 + index] = name.charCodeAt(index);
    bytes.set(data, 8);
    writeUint32BE(bytes, bytes.length - 4, crc32(bytes.subarray(4, bytes.length - 4)));
    return bytes;
}
function fieldDataUrl(g) {
    const [ax, ay] = g.axis;
    const pixels = new Uint8Array(grid * (1 + 3 * grid));
    for (let row = 0; row < grid; row++) {
        const start = row * (1 + 3 * grid);
        pixels[start] = 1;
        let previous = [0, 0, 0];
        for (let col = 0; col < grid; col++) {
            const x2 = ((col + 0.5) * 128 / grid - g.center[0]) / 39;
            const y = ((row + 0.5) * 128 / grid - g.center[1]) / 39;
            const [along, across, follow] = displacement(g.mode, x2 * ax + y * ay, -x2 * ay + y * ax, g.hand);
            const rgb = [
                channel(ax * along - ay * across),
                channel(ay * along + ax * across),
                channel(follow)
            ];
            for (let c = 0; c < 3; c++)
                pixels[start + col * 3 + c + 1] = rgb[c] - previous[c];
            previous = rgb;
        }
    }
    const header = new Uint8Array(13);
    writeUint32BE(header, 0, grid);
    writeUint32BE(header, 4, grid);
    header[8] = 8;
    header[9] = 2;
    const chunks = [
        new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10]),
        pngChunk("IHDR", header),
        pngChunk("IDAT", zlibSync(pixels, { level: 3 })),
        pngChunk("IEND", new Uint8Array(0))
    ];
    const image = new Uint8Array(chunks.reduce((size, chunk) => size + chunk.length, 0));
    let offset = 0;
    for (const chunk of chunks) {
        image.set(chunk, offset);
        offset += chunk.length;
    }
    let binary = "";
    for (let start = 0; start < image.length; start += 32768) {
        binary += String.fromCharCode(...image.subarray(start, start + 32768));
    }
    return `data:image/png;base64,${btoa(binary)}`;
}
function pulse2(t, start, peak, end) {
    if (t <= start || t >= end)
        return 0;
    return t < peak ? smooth2((t - start) / (peak - start)) : smooth2((end - t) / (end - peak));
}
function impulse(t, peak) {
    return pulse2(t, 0, peak, peak + 0.31) - 0.25 * pulse2(t, peak + 0.28, peak + 0.42, peak + 0.63);
}
var round4 = (n) => Number(n.toFixed(4));
var original2 = '<use xlink:href="#fi-glyph"/>';
var fields = /* @__PURE__ */ new WeakMap();
function createContourScene(icon, _style, glyph) {
    let entry = fields.get(icon);
    if (!entry) {
        const motion = gesture(icon);
        entry = { gesture: motion, field: fieldDataUrl(motion) };
        fields.set(icon, entry);
    }
    const { gesture: g, field } = entry;
    return {
        definitions: `<defs><g id="fi-glyph">${glyph}</g></defs>`,
        hasMovingParts: true,
        frame(index) {
            if (index <= 0 || index >= PREVIEW_FRAME_COUNT - 1)
                return original2;
            const t = index / (PREVIEW_FRAME_COUNT - 1);
            const primary2 = round4(impulse(t, g.peak));
            const lag = impulse((t - g.delay) / (1 - g.delay), g.peak * 0.88);
            if (!primary2 && Math.abs(lag) < 5e-4)
                return original2;
            const x2 = round4(g.follow[0] * lag);
            const y = round4(g.follow[1] * lag);
            const offset = (weight) => round4(0.5 - 128 / 255 * (primary2 + weight));
            const mix = `${primary2} 0 ${x2} 0 ${offset(x2)} 0 ${primary2} ${y} 0 ${offset(y)} 0 0 0 0 0 0 0 0 0 1`;
            const id = `fi-w${index}`;
            return `<defs><filter id="${id}" x="0" y="0" width="128" height="128" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB"><feImage xlink:href="${field}" x="0" y="0" width="128" height="128" preserveAspectRatio="none"/><feColorMatrix values="${mix}" result="f"/><feDisplacementMap in="SourceGraphic" in2="f" xChannelSelector="R" yChannelSelector="G" scale="${round4(2 * g.reach)}"/></filter></defs><use xlink:href="#fi-glyph" filter="url(#${id})"/>`;
        }
    };
}
// packages/core/src/artwork-motion.ts
var use3 = '<use href="#fi-glyph" xlink:href="#fi-glyph"/>';
var ink4 = "#393d40";
var round5 = (value) => Number(value.toFixed(3));
var wave = (at, start, end) => at > start && at < end ? Math.sin(Math.PI * (at - start) / (end - start)) ** 2 : 0;
function shutterClosure(at, peak) {
    const start = peak - 0.2;
    const end = peak + 0.2;
    if (at <= start || at >= end)
        return 0;
    const t = at <= peak ? (at - start) / (peak - start) : (end - at) / (end - peak);
    return t * t * (3 - 2 * t);
}
function cutParts(parts) {
    const clips = parts.map((p) => `<clipPath id="fi-part-${p.name}"><path d="${p.path}"/></clipPath>`);
    const holes = parts.map((p) => `<path d="${p.path}" fill="black"/>`).join("");
    return clips.join("") + `<mask id="fi-fixed" maskUnits="userSpaceOnUse" x="0" y="0" width="128" height="128" style="mask-type:luminance"><rect width="128" height="128" fill="white"/>${holes}</mask>`;
}
var fixed = `<g mask="url(#fi-fixed)">${use3}</g>`;
var part = (name, transform2, opacity = 1) => `<g transform="${transform2}" opacity="${round5(opacity)}"><g clip-path="url(#fi-part-${name})">${use3}</g></g>`;
function circlePoint(x2, y, radius, angle) {
    return `${round5(x2 + radius * Math.cos(angle))} ${round5(y + radius * Math.sin(angle))}`;
}
function iris(closed, x2, y, radius, style) {
    if (!closed)
        return "";
    const inner = radius * (1 - 0.96 * closed);
    const tilt = 0.69 * closed;
    const colors = style === "glass" ? ["#4c5960", "#8e9b9f", "#5d6a70", "#a4afb2", "#647076", "#7b898e"] : ["#42474a", "#697072", "#454b4e", "#697072", "#404548", "#5b6366"];
    let blades = "";
    for (let i2 = 0; i2 < 6; i2++) {
        const a = i2 * Math.PI / 3 - Math.PI / 2;
        const b = a + Math.PI / 3;
        const path2 = `M${circlePoint(x2, y, radius, a)}A${radius} ${radius} 0 0 1 ${circlePoint(x2, y, radius, b)}L${circlePoint(x2, y, inner, b + tilt)}L${circlePoint(x2, y, inner, a + tilt)}Z`;
        blades += `<path d="${path2}" fill="${colors[i2]}"/>`;
    }
    return `<g opacity="${round5(Math.min(1, closed * 8))}">${blades}</g>`;
}
function chatDots(at, frame, style) {
    const positions = [48.1875, 64, 79.8125];
    let circles = "";
    let holes = "";
    let moving = false;
    for (const [i2, x2] of positions.entries()) {
        const beat = [0.25, 0.41, 0.58][i2];
        const jump = wave(at, beat - 0.175, beat + 0.175);
        moving || (moving = jump > 0);
        const y = round5(64 - 8.5 * jump);
        const radius = round5(4.3125 + 0.33 * jump);
        circles += `<circle cx="${x2}" cy="${y}" r="${radius}" fill="${ink4}"/>`;
        holes += `M${round5(x2 - radius)} ${y}a${radius} ${radius} 0 1 0 ${2 * radius} 0a${radius} ${radius} 0 1 0 ${-2 * radius} 0Z`;
    }
    if (!moving)
        return use3;
    const patch = '<rect x="42" y="52" width="44" height="20"';
    if (style === "outline" || style === "duotone") {
        const tint = style === "duotone" ? `${patch} fill="${ink4}" opacity=".2"/>` : "";
        return fixed + tint + circles;
    }
    const material = style === "glass" ? "url(#fi-glass-material)" : ink4;
    return `<defs><clipPath id="fi-typing-${frame}"><path clip-rule="evenodd" d="M0 0H128V128H0Z${holes}"/></clipPath></defs><g clip-path="url(#fi-typing-${frame})">${use3}${patch} fill="${material}"/></g>`;
}
function withContactMark(scene2, slug) {
    if (slug !== "ph-map-pin" && slug !== "ph-cursor-click")
        return scene2;
    return {
        ...scene2,
        frame(index) {
            const body = scene2.frame(index);
            const at = index / PREVIEW_FRAME_COUNT;
            if (index <= 0 || index >= PREVIEW_FRAME_COUNT - 1)
                return body;
            if (slug === "ph-map-pin") {
                const land = wave(at, 0.42, 0.93);
                if (!land)
                    return body;
                const radius = round5(3 + (at - 0.42) * 28);
                return '<ellipse cx="64" cy="104" rx="' + radius + '" ry="' + round5(radius * 0.2) + '" fill="none" stroke="' + ink4 + '" stroke-width="1.6" opacity="' + round5(0.75 * land) + '"/>' + body;
            }
            const contact = wave(at, 0.15, 0.73);
            if (!contact)
                return body;
            const r = round5(4 + (at - 0.15) * 28);
            return body + '<path d="M' + round5(33 - r) + " 34a" + r + " " + r + " 0 0 1 " + r + " -" + r + '" fill="none" stroke="' + ink4 + '" stroke-width="2" stroke-linecap="round" opacity="' + round5(contact) + '"/>';
        }
    };
}
function createArtworkScene(icon, style, glyph) {
    const specialist = createCardiacScene(icon, style, glyph) ?? createClockScene(icon, style, glyph) ?? createHingeScene(icon, glyph);
    if (specialist)
        return specialist;
    let extras = "";
    let paint;
    switch (icon.slug) {
        case "ph-camera": {
            const radius = style === "outline" || style === "duotone" ? 10.5 : 13.2;
            paint = (at) => use3 + iris(shutterClosure(at, 0.29), 64, 65.4375, radius, style);
            break;
        }
        case "ph-aperture":
            paint = (at, frame) => {
                const open = wave(at, 0.14, 0.82);
                if (!open)
                    return use3;
                const closed = shutterClosure(at, 0.46);
                const radius = round5((0.6 + 10.1 * (1 - closed)) * open);
                const cut = `<path d="M64 ${64 - radius}l${round5(0.866 * radius)} ${round5(0.5 * radius)}v${radius}l-${round5(0.866 * radius)} ${round5(0.5 * radius)}l-${round5(0.866 * radius)} -${round5(0.5 * radius)}v-${radius}Z"/>`;
                return `<defs><mask id="fi-opening-${frame}" maskUnits="userSpaceOnUse" x="0" y="0" width="128" height="128" style="mask-type:luminance"><rect width="128" height="128" fill="white"/>${cut}</mask></defs><g mask="url(#fi-opening-${frame})">${use3}${iris(closed, 64, 64, 12.2, style)}</g>`;
            };
            break;
        case "ph-rocket-launch":
            extras = cutParts([{ name: "plume", path: "M17 71H57V110H17Z" }]);
            paint = (at) => {
                const thrust = wave(at, 0.12, 0.8);
                if (!thrust)
                    return use3;
                const flicker = 0.72 + 0.28 * Math.cos(8 * Math.PI * at);
                const stretch = 1 + 0.55 * thrust * flicker;
                const exhaust = part("plume", `translate(49 76) rotate(135) scale(${round5(stretch)} ${round5(1 - 0.18 * thrust)}) rotate(-135) translate(-49 -76)`);
                const tail = `<path d="M28 98l-5 5m12-1-3 4" fill="none" stroke="${ink4}" stroke-width="1.8" stroke-linecap="round" opacity="${round5(thrust * 0.7)}"/>`;
                return fixed + exhaust + tail;
            };
            break;
        case "ph-bell-ringing":
            extras = cutParts([
                { name: "left", path: "M22 20H49V29L41 36.5L35 46H22Z" },
                { name: "right", path: "M106 20H79V29L87 36.5L93 46H106Z" },
                { name: "clapper", path: "M48 89.95H80V105H48Z" }
            ]);
            paint = (at) => {
                const ring = wave(at, 0.06, 0.86);
                if (!ring)
                    return use3;
                const swing = Math.sin((at - 0.06) * Math.PI * 8) * ring;
                const left = ring * (0.5 + 0.5 * Math.sin(at * 8 * Math.PI));
                const right = ring * (0.5 - 0.5 * Math.sin(at * 8 * Math.PI));
                return fixed + part("left", `translate(${round5(-5 * left)} ${round5(-3 * left)})`, 1 - 0.55 * left) + part("right", `translate(${round5(5 * right)} ${round5(-3 * right)})`, 1 - 0.55 * right) + part("clapper", `rotate(${round5(17 * swing)} 64 83) translate(${round5(2.6 * swing)} 0)`);
            };
            break;
        case "ph-chat-circle-dots":
            extras = cutParts([{ name: "dot-row", path: "M42 52H86V72H42Z" }]);
            paint = (at, frame) => chatDots(at, frame, style);
            break;
        case "ph-coffee":
            extras = cutParts([{ name: "steam", path: "M43 17H80V44H43Z" }]);
            paint = (at) => {
                const drift = wave(at, 0.05, 0.92);
                if (!drift)
                    return use3;
                const wisps = [49.625, 61.125, 72.625].map((x2, i2) => {
                    const bend = Math.cos(at * 2 * Math.PI + i2 * 1.7) * 5.2 * drift;
                    return `<path d="M${x2} 38.1c${round5(-bend)} -4 ${round5(bend)} -8 ${round5(bend * 0.4)} ${round5(-11.5 - 5 * drift)}" fill="none" stroke="${style === "glass" ? "#79898e" : ink4}" stroke-width="5.7" stroke-linecap="round"/>`;
                });
                return fixed + wisps.join("");
            };
            break;
        case "ph-lock-key":
            extras = cutParts([{ name: "shackle", path: "M44 16H85V46.73H44Z" }]);
            paint = (at) => {
                const opened = wave(at, 0.16, 0.79);
                if (!opened)
                    return use3;
                return fixed + part("shackle", `translate(0 ${round5(-3.9 * opened)}) rotate(${round5(-13 * opened)} 48 46)`);
            };
            break;
    }
    if (!paint) {
        const body = createStructuralScene(icon, style, glyph) ?? createContourScene(icon, style, glyph);
        return withContactMark(body, icon.slug);
    }
    const draw = paint;
    return {
        definitions: `<defs><g id="fi-glyph">${glyph}</g>${extras}</defs>`,
        hasMovingParts: true,
        frame(index) {
            return index <= 0 || index >= PREVIEW_FRAME_COUNT - 1 ? use3 : draw(index / PREVIEW_FRAME_COUNT, index);
        }
    };
}
// packages/core/src/svg-assets.ts
var canvas2 = 128;
function xml(value) {
    return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}
function scopeReferences(markup, prefix) {
    return markup.replace(/\bid="([^"]+)"/g, (_, id) => `id="${prefix}-${id}"`).replace(/\b(href|xlink:href)="#([^"]+)"/g, (_, attr, id) => `${attr}="#${prefix}-${id}"`).replace(/url\(#([^)]+)\)/g, (_, id) => `url(#${prefix}-${id})`);
}
function makeAnimatedSvg(icon, style, notice = "") {
    const scene2 = createArtworkScene(icon, style, artwork(icon, style));
    const { duration } = resolveMotion(icon);
    const prefix = `fi-${icon.slug}-${style}`;
    const scoped = (markup) => scopeReferences(markup, prefix);
    const steps = scene2.hasMovingParts ? Array.from({ length: PREVIEW_FRAME_COUNT }, (_, index) => {
        const delay = (index * duration / PREVIEW_FRAME_COUNT).toFixed(4);
        return `<g class="fi-step ${prefix}-step" visibility="${index === 0 ? "visible" : "hidden"}" style="animation-delay:${delay}ms">${scene2.frame(index)}</g>`;
    }).join("\n") : scene2.frame(0);
    const exposure = scene2.hasMovingParts ? `@keyframes ${prefix}-expose { 0% { visibility: visible; } ${100 / PREVIEW_FRAME_COUNT}%, 100% { visibility: hidden; } }
.${prefix}-step { animation: ${prefix}-expose ${duration}ms steps(1,end) infinite; }` : "";
    return svgRoot(`<title>${xml(icon.name)}</title>
${notice ? `<metadata>${xml(notice)}</metadata>` : ""}
${scoped(scene2.definitions)}
<style>
${motionKeyframes(icon)}
.${prefix}-art { transform-box: view-box; transform-origin: 50% 50%; animation: ${motionAnimation(icon)}; }
${exposure}
@media (prefers-reduced-motion: reduce) { .${prefix}-art, .${prefix}-step { animation: none; } }
</style>
<g class="fi-art ${prefix}-art">${scoped(steps)}</g>`);
}
function staticTransform(pose) {
    const center = canvas2 / 2;
    const x2 = center + canvas2 * pose.x / 100;
    const y = center + canvas2 * pose.y / 100;
    return `translate(${x2.toFixed(4)} ${y.toFixed(4)}) rotate(${pose.angle.toFixed(4)}) scale(${pose.scaleX.toFixed(5)} ${pose.scaleY.toFixed(5)}) translate(${-center} ${-center})`;
}
function makeStillSvg(icon, style) {
    const prefix = `fi-${icon.slug}-${style}`;
    const glyph = scopeReferences(artwork(icon, style), prefix);
    const transform2 = staticTransform(poseAt(icon, 0));
    return svgRoot(`<title>${xml(icon.name)}</title>
<g transform="${transform2}">${glyph}</g>`);
}
// packages/core/src/npm-runtime.ts
function createNpmIconDefinition(icon) {
    const still2 = Object.fromEntries(iconStyles.map((style) => [style, makeStillSvg(icon, style)]));
    const { duration } = resolveMotion(icon);
    return {
        slug: icon.slug,
        name: icon.name,
        duration,
        still: still2,
        async loadMotion(variant) {
            if (!isStyle(variant))
                throw new RangeError("Unknown Flufficons variant");
            return makeAnimatedSvg(icon, variant);
        },
        async loadSound() {
            return createFoleyRecipe(icon);
        }
    };
}
