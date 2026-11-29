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
exports.createIcon = createIcon;
exports.defineFluffIcons = defineFluffIcons;
exports.enableMotionSound = enableMotionSound2;
exports.muteMotionSound = muteMotionSound2;
exports.registerIcon = registerIcon;
const chunk_ZA47FP7C_js_1 = require("./chunks/chunk-ZA47FP7C.js");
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
    const { renderFoley } = await Promise.resolve().then(() => __importStar(require("./chunks/foley-render-WG7CA6NE.js")));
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
// packages/flufficons/src/web.ts
const web_catalog_js_1 = require("./web-catalog.js");
function enableMotionSound2() {
    return enableMotionSound();
}
function muteMotionSound2() {
    muteMotionSound();
}
var licensed = /* @__PURE__ */ new Map();
function registerIcon(name, load) {
    licensed.set(name, load);
}
function defineFluffIcons() {
    if (typeof customElements === "undefined" || customElements.get("fluff-icon"))
        return;
    class FluffIconElement extends HTMLElement {
        constructor() {
            super();
            (0, chunk_ZA47FP7C_js_1.__publicField)(this, "poster", new Image());
            (0, chunk_ZA47FP7C_js_1.__publicField)(this, "film");
            (0, chunk_ZA47FP7C_js_1.__publicField)(this, "movieUrl");
            (0, chunk_ZA47FP7C_js_1.__publicField)(this, "definition");
            (0, chunk_ZA47FP7C_js_1.__publicField)(this, "revision", 0);
            (0, chunk_ZA47FP7C_js_1.__publicField)(this, "release");
            (0, chunk_ZA47FP7C_js_1.__publicField)(this, "disarm");
            (0, chunk_ZA47FP7C_js_1.__publicField)(this, "voice");
            (0, chunk_ZA47FP7C_js_1.__publicField)(this, "timer");
            (0, chunk_ZA47FP7C_js_1.__publicField)(this, "enter", (event) => {
                if (!this.isAnimated() || this.release || !this.definition || event.buttons || !["mouse", "pen"].includes(event.pointerType))
                    return;
                this.release = beginIconHover(this, () => {
                    void this.play();
                }, () => {
                    this.release = void 0;
                    this.resetFilm();
                });
            });
            (0, chunk_ZA47FP7C_js_1.__publicField)(this, "stop", () => {
                this.release?.();
            });
            const root = this.attachShadow({ mode: "open" });
            const styles = document.createElement("style");
            styles.textContent = ":host{display:inline-block;position:relative;vertical-align:middle;width:var(--fluff-size,32px);height:var(--fluff-size,32px);flex:none}:host([hidden]),img:not([src]){display:none}img{display:block;width:100%;height:100%;pointer-events:none}img+img{position:absolute;inset:0}";
            this.poster.alt = "";
            this.poster.draggable = false;
            root.append(styles, this.poster);
        }
        connectedCallback() {
            this.addEventListener("pointerenter", this.enter);
            this.addEventListener("pointermove", this.enter);
            this.addEventListener("pointerleave", this.stop);
            this.addEventListener("pointercancel", this.stop);
            this.addEventListener("pointerdown", this.stop);
            this.refresh();
        }
        disconnectedCallback() {
            this.removeEventListener("pointerenter", this.enter);
            this.removeEventListener("pointermove", this.enter);
            this.removeEventListener("pointerleave", this.stop);
            this.removeEventListener("pointercancel", this.stop);
            this.removeEventListener("pointerdown", this.stop);
            this.disarm?.();
            this.disarm = void 0;
            this.stop();
            this.definition = void 0;
        }
        attributeChangedCallback(name, previous, value) {
            if (this.isConnected && value !== previous)
                this.refresh(name);
        }
        refresh(attribute) {
            if (!attribute || attribute === "label")
                this.poster.alt = this.getAttribute("label") || "";
            if (!attribute || attribute === "size") {
                const size = this.getAttribute("size") || "32";
                const length = /^\d+(\.\d+)?$/.test(size) ? size + "px" : size;
                this.style.setProperty("--fluff-size", CSS.supports("width", length) ? length : "32px");
            }
            if (!attribute || attribute === "sound" || attribute === "animate") {
                this.disarm?.();
                this.disarm = this.hasAttribute("sound") && this.isAnimated() ? armMotionSound() : void 0;
                this.voice?.stop();
            }
            if (attribute === "animate") {
                if (!this.isAnimated()) {
                    this.stop();
                    this.resetFilm();
                }
                return;
            }
            if (attribute && attribute !== "name" && attribute !== "variant")
                return;
            this.stop();
            this.poster.removeAttribute("src");
            const name = this.getAttribute("name") || "";
            this.definition = (licensed.get(name) ?? (0, web_catalog_js_1.findStarter)(name))?.();
            const pending = this.definition;
            if (pending)
                void pending.then((icon) => {
                    if (this.definition === pending && this.isConnected)
                        this.poster.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(icon.still[this.readVariant(icon)]);
                }).catch(() => {
                });
        }
        readVariant(icon) {
            const value = this.getAttribute("variant");
            return Object.hasOwn(icon.still, value) ? value : "outline";
        }
        isAnimated() {
            return this.getAttribute("animate")?.toLowerCase() !== "false";
        }
        resetFilm() {
            this.revision++;
            clearTimeout(this.timer);
            this.voice?.stop();
            this.voice = void 0;
            this.film?.remove();
            this.film = void 0;
            this.poster.style.opacity = "";
            if (this.movieUrl)
                URL.revokeObjectURL(this.movieUrl);
            this.movieUrl = void 0;
        }
        async play() {
            if (!this.isAnimated())
                return;
            const current2 = this.revision;
            try {
                const icon = await this.definition;
                if (!icon || current2 !== this.revision || !this.isAnimated())
                    return;
                const svg = await icon.loadMotion(this.readVariant(icon));
                if (current2 !== this.revision || !this.isAnimated())
                    return;
                if (this.hasAttribute("sound")) {
                    this.voice = prepareSpatialCue({
                        key: icon.slug + ":" + icon.duration,
                        duration: icon.duration,
                        element: this,
                        load: async (context, signal) => bufferFromRecipe(context, await icon.loadSound(), signal)
                    });
                }
                const film = new Image();
                film.alt = "";
                film.draggable = false;
                this.film = film;
                film.onload = () => {
                    if (current2 !== this.revision || !this.matches(":hover"))
                        return;
                    this.poster.style.opacity = "0";
                    this.shadowRoot.append(film);
                    this.voice?.startAt(performance.now());
                    this.timer = setTimeout(() => this.resetFilm(), icon.duration);
                };
                film.onerror = () => {
                    if (current2 === this.revision)
                        this.resetFilm();
                };
                this.movieUrl = URL.createObjectURL(new Blob([svg], { type: "image/svg+xml" }));
                film.src = this.movieUrl;
            }
            catch {
                if (current2 === this.revision)
                    this.resetFilm();
            }
        }
    }
    (0, chunk_ZA47FP7C_js_1.__publicField)(FluffIconElement, "observedAttributes", ["name", "variant", "size", "label", "animate", "sound"]);
    customElements.define("fluff-icon", FluffIconElement);
}
function createIcon(name, options = {}) {
    defineFluffIcons();
    const icon = document.createElement("fluff-icon");
    icon.setAttribute("name", name);
    for (const key of ["variant", "size", "label"]) {
        if (options[key] !== void 0)
            icon.setAttribute(key, String(options[key]));
    }
    if (options.animate === false)
        icon.setAttribute("animate", "false");
    icon.toggleAttribute("sound", options.sound === true);
    return icon;
}
