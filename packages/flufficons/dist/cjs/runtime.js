"use client";
"use client";
"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.createFluffIcon = createFluffIcon;
exports.enableMotionSound = enableMotionSound2;
exports.muteMotionSound = muteMotionSound2;
// packages/react/src/runtime.tsx
const react_1 = require("react");
// packages/core/src/hover-audio.ts
var engine;
var muted = false;
var current;
var buffers = /* @__PURE__ */ new Map();
async function unlock() {
    if (typeof window === "undefined" || muted)
        return false;
    try {
        const Audio = window.AudioContext || window.webkitAudioContext;
        if (!Audio)
            return false;
        if (!engine || engine.state === "closed")
            engine = new Audio({ latencyHint: "interactive" });
        if (engine.state !== "running")
            await engine.resume();
        if (engine.state !== "running" || muted)
            return false;
        current?.warm();
        return true;
    }
    catch {
        return false;
    }
}
function enableMotionSound() {
    muted = false;
    return unlock();
}
function muteMotionSound() {
    muted = true;
    current?.stop();
}
var listeners = 0;
function gesture(event) {
    if (event.isTrusted && !muted && engine?.state !== "running")
        void unlock();
}
function armMotionSound() {
    if (typeof document === "undefined")
        return () => {
        };
    if (++listeners === 1) {
        document.addEventListener("pointerdown", gesture, true);
        document.addEventListener("keydown", gesture, true);
        document.addEventListener("click", gesture, true);
    }
    return () => {
        if (--listeners === 0) {
            document.removeEventListener("pointerdown", gesture, true);
            document.removeEventListener("keydown", gesture, true);
            document.removeEventListener("click", gesture, true);
        }
    };
}
async function bufferFromRecipe(context, recipe, signal) {
    const { renderFoley } = await Promise.resolve().then(() => __importStar(require("./chunks/foley-render-LEDBQBMR.js")));
    signal.throwIfAborted();
    const { left, right, sampleRate } = renderFoley(recipe);
    const buffer = context.createBuffer(2, left.length, sampleRate);
    buffer.getChannelData(0).set(left);
    buffer.getChannelData(1).set(right);
    return buffer;
}
function prepareSpatialCue({ key, duration, element, load }) {
    current?.stop();
    const abort = new AbortController();
    let preparing = false;
    let visualStart;
    let audio;
    let source;
    let envelope;
    function playWhenReady() {
        if (!engine || engine.state !== "running" || muted || abort.signal.aborted || source || !audio || visualStart === void 0)
            return;
        const elapsed = Math.max(0, (performance.now() - visualStart) / 1e3);
        if (elapsed >= Math.min(duration / 1e3, audio.duration))
            return;
        const ctx = engine;
        const player = ctx.createBufferSource();
        const gain = ctx.createGain();
        const pan = typeof ctx.createStereoPanner === "function" ? ctx.createStereoPanner() : null;
        if (pan) {
            const rect = element.getBoundingClientRect();
            const position = 2 * (rect.left + rect.width / 2) / Math.max(1, window.innerWidth) - 1;
            pan.pan.value = Math.max(-1, Math.min(1, position)) * 0.32;
            player.connect(pan);
            pan.connect(gain);
        }
        else
            player.connect(gain);
        gain.connect(ctx.destination);
        player.buffer = audio;
        const now = ctx.currentTime;
        gain.gain.setValueAtTime(0, now);
        gain.gain.linearRampToValueAtTime(1, now + 5e-3);
        player.onended = () => {
            player.disconnect();
            pan?.disconnect();
            gain.disconnect();
        };
        source = player;
        envelope = gain;
        player.start(now, elapsed);
    }
    async function warm() {
        if (preparing || audio || !engine || engine.state !== "running" || muted || abort.signal.aborted)
            return;
        preparing = true;
        try {
            const entry = buffers.get(key) || await load(engine, abort.signal);
            if (abort.signal.aborted || muted)
                return;
            audio = entry;
            buffers.delete(key);
            buffers.set(key, entry);
            if (buffers.size > 16)
                buffers.delete(buffers.keys().next().value);
            playWhenReady();
        }
        catch {
        }
        finally {
            preparing = false;
        }
    }
    function stop() {
        if (abort.signal.aborted)
            return;
        abort.abort();
        if (current?.stop === stop)
            current = void 0;
        if (source && envelope && engine) {
            const now = engine.currentTime;
            envelope.gain.cancelScheduledValues(now);
            envelope.gain.setValueAtTime(envelope.gain.value, now);
            envelope.gain.linearRampToValueAtTime(0, now + 0.012);
            try {
                source.stop(now + 0.014);
            }
            catch {
            }
        }
    }
    current = { warm, stop };
    if (engine?.state === "running")
        void warm();
    else if (typeof navigator !== "undefined" && navigator.userActivation?.hasBeenActive && !muted)
        void unlock();
    return {
        startAt(time) {
            visualStart = time;
            playWhenReady();
        },
        stop
    };
}
// packages/core/src/use-hover-preview.ts
const react_2 = require("react");
// packages/core/src/hover-intent.ts
var active;
var preference;
function beginIconHover(element, ready, released) {
    const media = preference ?? (preference = matchMedia("(any-hover: hover) and (prefers-reduced-motion: no-preference)"));
    if (!media.matches || document.hidden)
        return;
    active?.();
    const stopIfHidden = () => {
        if (document.hidden)
            stop();
    };
    const stopIfOutside = () => {
        if (!element.matches(":hover"))
            stop();
    };
    const stopIfReduced = () => {
        if (!media.matches)
            stop();
    };
    const timer = window.setTimeout(() => {
        if (element.isConnected && element.matches(":hover") && !document.hidden)
            ready();
        else
            stop();
    }, 90);
    function stop() {
        if (active !== stop)
            return;
        active = void 0;
        window.clearTimeout(timer);
        window.removeEventListener("blur", stop);
        window.removeEventListener("scroll", stopIfOutside, true);
        document.removeEventListener("visibilitychange", stopIfHidden);
        media.removeEventListener("change", stopIfReduced);
        released();
    }
    active = stop;
    window.addEventListener("blur", stop);
    window.addEventListener("scroll", stopIfOutside, { passive: true, capture: true });
    document.addEventListener("visibilitychange", stopIfHidden);
    media.addEventListener("change", stopIfReduced);
    return stop;
}
// packages/core/src/use-hover-preview.ts
function useHoverPreview(suspended = false) {
    const [active2, setActive] = (0, react_2.useState)(null);
    const target = (0, react_2.useRef)(null);
    const release = (0, react_2.useRef)(void 0);
    const stop = (0, react_2.useCallback)(() => {
        release.current?.();
        setActive(null);
    }, []);
    (0, react_2.useEffect)(() => {
        if (suspended)
            stop();
        return () => release.current?.();
    }, [suspended, stop]);
    function enter(event, slug) {
        const element = event.currentTarget;
        if (suspended || target.current === element || event.buttons || event.pointerType !== "mouse" && event.pointerType !== "pen")
            return;
        const cancel = beginIconHover(element, () => setActive(slug), () => {
            target.current = null;
            release.current = void 0;
            setActive(null);
        });
        if (cancel) {
            release.current = cancel;
            target.current = element;
        }
    }
    return { active: suspended ? null : active2, enter, stop };
}
// packages/react/src/runtime.tsx
const jsx_runtime_1 = require("react/jsx-runtime");
function enableMotionSound2() {
    return enableMotionSound();
}
function muteMotionSound2() {
    muteMotionSound();
}
function vectorUri(svg) {
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}
var layer = { display: "block", width: "100%", height: "100%", pointerEvents: "none" };
function createFluffIcon(definition) {
    const stills = /* @__PURE__ */ new Map();
    const Component = (0, react_1.forwardRef)(function FluffIcon({ variant = "outline", animate = true, sound = false, size = 32, style, title, onPointerEnter, onPointerMove, onPointerLeave, onPointerDown, onPointerCancel, ...props }, forwardedRef) {
        const hover = useHoverPreview(!animate);
        const element = (0, react_1.useRef)(null);
        const attach = (0, react_1.useCallback)((node) => {
            element.current = node;
            if (typeof forwardedRef === "function")
                return forwardedRef(node);
            if (forwardedRef)
                forwardedRef.current = node;
        }, [forwardedRef]);
        const [movie, setMovie] = (0, react_1.useState)(null);
        const [visible, setVisible] = (0, react_1.useState)(false);
        const [finished, setFinished] = (0, react_1.useState)(false);
        const started = (0, react_1.useRef)(void 0);
        const voice = (0, react_1.useRef)(void 0);
        const timer = (0, react_1.useRef)(void 0);
        const playing = hover.active === definition.slug;
        (0, react_1.useEffect)(() => sound && animate ? armMotionSound() : void 0, [sound, animate]);
        (0, react_1.useEffect)(() => {
            let disposed = false;
            let url;
            started.current = void 0;
            setMovie(null);
            setVisible(false);
            setFinished(false);
            if (playing)
                void definition.loadMotion(variant).then((svg) => {
                    if (disposed)
                        return;
                    url = URL.createObjectURL(new Blob([svg], { type: "image/svg+xml" }));
                    setMovie({ url, variant });
                }).catch(() => {
                });
            return () => {
                disposed = true;
                clearTimeout(timer.current);
                if (url)
                    URL.revokeObjectURL(url);
            };
        }, [playing, variant]);
        (0, react_1.useEffect)(() => {
            if (!sound || !playing || finished || !element.current)
                return;
            const session = prepareSpatialCue({
                key: definition.slug + ":" + definition.duration,
                duration: definition.duration,
                element: element.current,
                async load(context, signal) {
                    const recipe = await definition.loadSound();
                    return bufferFromRecipe(context, recipe, signal);
                }
            });
            voice.current = session;
            if (started.current !== void 0)
                session.startAt(started.current);
            return () => {
                session.stop();
                voice.current = void 0;
            };
        }, [sound, playing, finished, variant]);
        const stillVariant = Object.hasOwn(definition.still, variant) ? variant : "outline";
        let still = stills.get(stillVariant);
        if (!still) {
            still = vectorUri(definition.still[stillVariant]);
            stills.set(stillVariant, still);
        }
        const named = !!(title || props["aria-label"] || props["aria-labelledby"]);
        const show = playing && movie?.variant === variant && !finished;
        return /* @__PURE__ */ (0, jsx_runtime_1.jsxs)("span", {
            ...props,
            ref: attach,
            title,
            "data-flufficon": definition.slug,
            role: props.role ?? (named ? "img" : void 0),
            "aria-label": props["aria-label"] ?? (props["aria-labelledby"] ? void 0 : title),
            "aria-hidden": props["aria-hidden"] ?? (!named || void 0),
            style: {
                position: "relative",
                display: "inline-block",
                verticalAlign: "middle",
                width: size,
                height: size,
                flexShrink: 0,
                ...style
            },
            onPointerEnter: (e) => {
                onPointerEnter?.(e);
                if (!e.defaultPrevented)
                    hover.enter(e, definition.slug);
            },
            onPointerMove: (e) => {
                onPointerMove?.(e);
                if (!e.defaultPrevented)
                    hover.enter(e, definition.slug);
            },
            onPointerLeave: (e) => {
                hover.stop();
                onPointerLeave?.(e);
            },
            onPointerCancel: (e) => {
                hover.stop();
                onPointerCancel?.(e);
            },
            onPointerDown: (e) => {
                hover.stop();
                onPointerDown?.(e);
            },
            children: [
                /* @__PURE__ */ (0, jsx_runtime_1.jsx)("img", {
                    alt: "",
                    draggable: false,
                    src: still,
                    style: { ...layer, visibility: show && visible ? "hidden" : "visible" }
                }),
                show && movie && /* @__PURE__ */ (0, jsx_runtime_1.jsx)("img", {
                    alt: "",
                    draggable: false,
                    src: movie.url,
                    style: {
                        ...layer,
                        position: "absolute",
                        inset: 0,
                        visibility: visible ? "visible" : "hidden"
                    },
                    onLoad: () => {
                        if (!element.current?.matches(":hover"))
                            return;
                        const now = performance.now();
                        started.current = now;
                        setVisible(true);
                        voice.current?.startAt(now);
                        clearTimeout(timer.current);
                        timer.current = setTimeout(() => {
                            voice.current?.stop();
                            setFinished(true);
                        }, definition.duration);
                    },
                    onError: () => {
                        voice.current?.stop();
                        setFinished(true);
                    }
                })
            ]
        });
    });
    Component.displayName = definition.name;
    return Component;
}
