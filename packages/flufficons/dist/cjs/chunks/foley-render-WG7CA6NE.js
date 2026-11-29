"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.renderFoley = renderFoley;
require("./chunk-ZA47FP7C.js");
// packages/core/src/foley-render.ts
var rate = 22050;
var tau = 2 * Math.PI;
function randomFrom(seed) {
    let state = seed >>> 0 || 1034125751;
    return () => {
        state ^= state << 13;
        state ^= state >>> 17;
        state ^= state << 5;
        return (state >>> 0) / 4294967296;
    };
}
function noiseBand(random, lowHz, highHz) {
    const slow = 1 - Math.exp(-tau * lowHz / rate);
    const fast = 1 - Math.exp(-tau * highHz / rate);
    let low = 0, high = 0;
    return () => {
        const white = random() * 2 - 1;
        low += slow * (white - low);
        high += fast * (white - high);
        return high - low;
    };
}
var bodies = {
    brass: { hz: 595, decay: 155, ratios: [1, 1.012, 1.51, 2.39, 2.95, 4.12], grit: 0.14 },
    glass: { hz: 1160, decay: 126, ratios: [1, 2.32, 4.24, 6.48], grit: 0.075 },
    ceramic: { hz: 725, decay: 48, ratios: [1, 1.63, 2.78, 3.91], grit: 0.31 },
    wood: { hz: 335, decay: 23, ratios: [1, 1.44, 2.69, 4.06], grit: 0.48 },
    stone: { hz: 565, decay: 12, ratios: [1, 1.31, 1.89, 2.87], grit: 0.72 },
    steel: { hz: 835, decay: 85, ratios: [1, 1.59, 2.72, 4.04], grit: 0.34 },
    plastic: { hz: 380, decay: 16, ratios: [1, 1.84, 3.27], grit: 0.58 },
    shutter: { hz: 465, decay: 11, ratios: [1, 2.16, 3.3, 5.11], grit: 0.94 },
    keys: { hz: 1120, decay: 31, ratios: [1, 1.68, 2.28, 4.65], grit: 0.62 },
    keycap: { hz: 285, decay: 19, ratios: [1, 1.89, 3.18, 4.94], grit: 0.56 },
    switch: { hz: 630, decay: 8, ratios: [1, 1.67, 2.92], grit: 0.79 },
    ratchet: { hz: 610, decay: 13, ratios: [1, 1.42, 3.69], grit: 0.84 },
    bearing: { hz: 430, decay: 11, ratios: [1, 2.37, 3.83], grit: 0.56 }
};
var surfaces = {
    paper: { band: [610, 7400], grains: 104, grainMs: 2.8, floor: 0.24 },
    leaf: { band: [1270, 8100], grains: 68, grainMs: 1.7, floor: 0.13 },
    cloth: { band: [145, 2580], grains: 188, grainMs: 4.7, floor: 0.54 },
    leather: { band: [110, 1530], grains: 59, grainMs: 5.4, floor: 0.29 },
    graphite: { band: [1030, 6070], grains: 162, grainMs: 1.7, floor: 0.31 },
    air: { band: [100, 3100], grains: 18, grainMs: 19, floor: 0.7 },
    engine: { band: [57, 1550], grains: 46, grainMs: 8, floor: 0.42 }
};
function resonance(out, start, limit, peakHz, decayMs, level) {
    if (peakHz >= rate * 0.46 || limit <= start)
        return;
    const radians = tau * peakHz / rate;
    const damping = Math.exp(-1e3 / (rate * decayMs));
    const repeat = 2 * damping * Math.cos(radians);
    const previous = damping * damping;
    const end = Math.min(limit, start + Math.ceil(decayMs * rate * 6e-3));
    let current = level * Math.sin(radians), last = 0;
    for (let i = start; i < end; i++) {
        out[i] += current;
        const next = current * repeat - last * previous;
        last = current;
        current = next;
    }
}
function impact(out, start, end, body, object, force, random) {
    if (start >= end)
        return;
    const hz = body.hz * object.tune * (0.97 + random() * 0.06);
    for (const [i, ratio] of body.ratios.entries()) {
        const detune = i === 0 ? 1 : 0.99 + random() * 0.019;
        const amplitude = force * (0.81 + 0.3 * random()) / (1 + i * 0.85);
        resonance(out, start, end, hz * ratio * detune, body.decay * object.damping / (1 + i * 0.35), amplitude);
    }
    const noise = noiseBand(random, 650 / object.size, 6200 * object.roughness);
    const tickMs = (0.68 + random() * 2.1) * object.size * object.timeScale;
    const drop = Math.exp(-1e3 / (tickMs * rate));
    const last = Math.min(end, start + Math.ceil(rate * tickMs * 6e-3));
    let envelope = body.grit * force * 2;
    for (let i = start; i < last; i++) {
        out[i] += envelope * noise();
        envelope *= drop;
    }
}
function hardContact(out, material, event, object, random) {
    const start = Math.round(event.at * rate / 1e3);
    const end = Math.min(out.length, Math.round((event.at + event.length) * rate / 1e3));
    const tap = (offsetMs, weight) => impact(out, start + Math.round(offsetMs * rate / 1e3), end, bodies[material], object, event.force * weight, random);
    tap(0, 1);
    switch (material) {
        case "shutter":
            tap((4 + random() * 4) * object.timeScale, 0.46);
            tap((18 + random() * 10) * object.size * object.timeScale, 0.82);
            tap((35 + random() * 11) * object.timeScale, 0.26);
            break;
        case "keys": {
            const gap = (9 + random() * 10) * object.timeScale;
            tap(gap, 0.68);
            tap(gap * 1.61 + random() * 6 * object.timeScale, 0.36);
            break;
        }
        case "switch":
        case "keycap":
            tap(((material === "switch" ? 4 : 13) * object.size + random() * 4) * object.timeScale, event.type === "release" ? 0.18 : 0.38);
            break;
        case "ratchet":
        case "bearing": {
            const teeth = 3 + Math.floor(4 * random());
            const sweep = event.type === "brush" ? event.length * 0.91 : Math.min(event.length * 0.72, (material === "ratchet" ? 89 : 134) * object.size * object.timeScale);
            for (let j = 1; j < teeth; j++) {
                const position = j / teeth;
                tap(sweep * Math.pow(position, 1.32), (1 - position) * 0.64);
            }
            break;
        }
    }
}
function friction(out, material, event, object, random) {
    const surface = surfaces[material];
    const start = Math.round(event.at * rate / 1e3);
    const length = Math.min(out.length - start, Math.round(event.length * rate / 1e3));
    const noise = noiseBand(random, surface.band[0] * object.tune, surface.band[1] * object.roughness);
    const turbulence = noiseBand(random, 25, material === "engine" ? 185 : 580);
    const grainDrop = Math.exp(-1e3 / (rate * surface.grainMs * object.damping));
    const grainSpacing = rate * object.timeScale / (surface.grains * object.roughness);
    const rotorSpeed = 34 * object.tune;
    let nextGrain = 0, grain = 0, rotor = 0;
    for (let i = 0; i < length; i++) {
        const u = i / length;
        const pressure = Math.sin(Math.PI * u);
        if (i >= nextGrain) {
            grain += 0.27 + random() * 0.95;
            nextGrain = i + Math.max(1, Math.round(grainSpacing * (0.38 + 1.23 * random()) / (0.55 + pressure)));
        }
        let sound = noise() * (surface.floor + grain);
        if (material === "engine") {
            rotor += rotorSpeed * (1 + 0.8 * u) / rate;
            sound = sound * (0.66 + 0.34 * Math.cos(tau * rotor)) + 3.8 * turbulence();
        }
        else if (material === "air") {
            sound += turbulence() * 1.4;
        }
        else if (material === "leather") {
            sound += turbulence() * grain * 2;
        }
        const envelope = event.type === "release" ? pressure * (1 - 0.5 * u) : pressure * pressure;
        out[start + i] += sound * envelope * event.force;
        grain *= grainDrop;
    }
    if (material === "paper" && event.type === "brush" && length > rate * 0.04) {
        const snap = start + Math.floor(length * (0.74 + 0.12 * random()));
        const stop = Math.min(start + length, snap + Math.round(rate * 0.016 * object.size));
        for (let i = snap; i < stop; i++) {
            const u = (i - snap) / (stop - snap);
            out[i] += noise() * Math.sin(Math.PI * u) * Math.exp(-3.8 * u) * event.force;
        }
    }
}
function membrane(out, material, event, object, random) {
    const start = Math.round(event.at * rate / 1e3);
    const length = Math.min(out.length - start, Math.round(event.length * rate / 1e3));
    const heartbeat = material === "heartbeat";
    const base = (heartbeat ? 62 : material === "bass" ? 86 : 142) * object.tune;
    const decay = (heartbeat ? 32 : material === "bass" ? 45 : 23) * object.damping;
    const damp = Math.exp(-1e3 / (decay * rate));
    const tensionDrop = Math.exp(-1e3 / (rate * (heartbeat ? 23 : 14)));
    const noise = noiseBand(random, heartbeat ? 34 : 97, heartbeat ? 220 : 1100);
    let envelope = 1, tension = 1, phase = 0;
    for (let i = 0; i < length; i++) {
        phase += tau * base * (1 + tension * (heartbeat ? 0.43 : 0.86)) / rate;
        const onset = Math.min(1, i / (rate * (heartbeat ? 7e-3 : 2e-3)));
        const skin = Math.sin(phase) + 0.23 * Math.sin(phase * 1.51) + noise() * 0.94 * tension;
        out[start + i] += skin * onset * envelope * event.force;
        envelope *= damp;
        tension *= tensionDrop;
    }
}
function drops(out, event, object, random) {
    const first = Math.round(event.at * rate / 1e3);
    const end = Math.min(out.length, Math.round((event.at + event.length) * rate / 1e3));
    const count = 2 + Math.floor(random() * 4);
    for (let j = 0; j < count; j++) {
        const start = first + Math.round((end - first) * j / count * (0.6 + 0.22 * random()));
        const size = object.size * (0.65 + 0.68 * random());
        const length = Math.min(end - start, Math.round(rate * 0.059 * size * object.timeScale));
        const hz = (510 + 630 * random()) / size;
        const noise = noiseBand(random, 530, 5100);
        let phase = 0;
        for (let i = 0; i < length; i++) {
            const u = i / length;
            phase += tau * hz * (0.78 + 0.92 * u) / rate;
            const bubble = Math.sin(phase) * 0.7 + noise() * (1 - u) * 0.44;
            out[start + i] += event.force * bubble * Math.sin(Math.PI * u) * Math.exp(-3.4 * u) / (1 + j * 0.18);
        }
    }
}
function crackle(out, event, object, random) {
    const first = Math.round(event.at * rate / 1e3);
    const end = Math.min(out.length, Math.round((event.at + event.length) * rate / 1e3));
    const noise = noiseBand(random, 1550 * object.tune, 8700);
    const sparks = 4 + Math.floor(5 * random());
    for (let j = 0; j < sparks; j++) {
        const start = first + Math.floor((end - first) * 0.74 * j / sparks * (0.8 + 0.3 * random()));
        const length = Math.min(end - start, Math.round((14e-4 + random() * 5e-3) * rate * object.timeScale));
        for (let i = 0; i < length; i++)
            out[start + i] += noise() * event.force * Math.exp(-5 * i / length) / (1 + j * 0.18);
    }
}
function pluck(out, event, object, random) {
    const start = Math.round(event.at * rate / 1e3);
    const end = Math.min(out.length, Math.round((event.at + event.length) * rate / 1e3));
    const period = Math.round(rate / (275 * object.tune * (0.93 + random() * 0.22)));
    const string = Float32Array.from({ length: period }, () => random() * 2 - 1);
    let pointer = 0;
    const loss = (0.963 + 0.019 * random()) ** (1 / object.timeScale);
    for (let i = start; i < end; i++) {
        const next = (pointer + 1) % period;
        const sample = string[pointer];
        out[i] += sample * event.force;
        string[pointer] = loss * (sample + string[next]) * 0.5;
        pointer = next;
    }
}
function renderContact(out, material, event, object, random) {
    if (Object.hasOwn(bodies, material))
        return hardContact(out, material, event, object, random);
    if (Object.hasOwn(surfaces, material))
        return friction(out, material, event, object, random);
    if (material === "water")
        return drops(out, event, object, random);
    if (material === "spark")
        return crackle(out, event, object, random);
    if (material === "string")
        return pluck(out, event, object, random);
    membrane(out, material, event, object, random);
}
function filterForDownsampling(samples, targetRate) {
    const angle = tau * 0.43 * targetRate / rate, cosine = Math.cos(angle);
    const a0 = 1 + Math.sin(angle) / Math.SQRT2;
    const b0 = (1 - cosine) / (2 * a0), b1 = 2 * b0, a1 = -2 * cosine / a0, a2 = (2 - a0) / a0;
    let z1 = 0, z2 = 0;
    for (let i = 0; i < samples.length; i++) {
        const x = samples[i], y = b0 * x + z1;
        z1 = b1 * x - a1 * y + z2;
        z2 = b0 * x - a2 * y;
        samples[i] = y;
    }
}
function renderFoley(recipe, sampleRate = rate) {
    if (!Number.isInteger(sampleRate) || sampleRate < 8e3 || sampleRate > 192e3)
        throw new RangeError("Foley sample rate must be between 8,000 and 192,000 Hz.");
    if (!Number.isFinite(recipe.duration) || recipe.duration <= 0 || recipe.duration > 1e4)
        throw new RangeError("Invalid foley duration.");
    const mono = new Float32Array(Math.max(1, Math.round(recipe.duration * rate / 1e3)));
    const random = randomFrom(recipe.seed);
    const scale = recipe.timeScale ?? 1;
    if (!Number.isFinite(scale) || scale <= 0)
        throw new RangeError("Invalid foley time scale.");
    const timeScale = Math.max(0.2, Math.min(2, scale));
    const object = {
        tune: 0.79 + 0.47 * random(),
        damping: (0.66 + 0.79 * random()) * timeScale,
        roughness: 0.71 + 0.62 * random(),
        size: 0.73 + 0.59 * random(),
        timeScale
    };
    for (const event of recipe.events) {
        if (event.at < 0 || event.at >= recipe.duration || event.length <= 0)
            continue;
        const start = Math.round(event.at * rate / 1e3);
        const count2 = Math.min(mono.length - start, Math.round(event.length * rate / 1e3));
        if (count2 < 2)
            continue;
        const voice = new Float32Array(count2);
        renderContact(voice, recipe.material, { ...event, at: 0 }, object, random);
        for (let i = 0; i < count2; i++) {
            const fade = Math.max(0, Math.min(1, i / (rate * 7e-4), (count2 - 1 - i) / (rate * 8e-3)));
            mono[start + i] += voice[i] * fade * fade * (3 - 2 * fade);
        }
    }
    if (sampleRate < rate)
        filterForDownsampling(mono, sampleRate);
    let peak = 0, squareSum = 0;
    for (const sample of mono) {
        peak = Math.max(peak, Math.abs(sample));
        squareSum += sample * sample;
    }
    const soft = ["cloth", "leaf", "leather", "air", "heartbeat"].includes(recipe.material);
    const headroom = (soft ? 0.089 : 0.125) * (0.92 + 0.11 * random());
    const gain = Math.min(headroom / Math.max(peak, 1e-6), 0.026 / Math.max(Math.sqrt(squareSum / mono.length), 1e-6));
    const count = Math.max(1, Math.round(recipe.duration * sampleRate / 1e3));
    const left = new Float32Array(count), right = new Float32Array(count);
    const panPoints = Math.max(0, recipe.pan.length - 1);
    for (let i = 0; i < count; i++) {
        const pos = i * rate / sampleRate;
        const a = Math.min(mono.length - 1, Math.floor(pos));
        const b = Math.min(mono.length - 1, a + 1);
        const value = mono[a] + (mono[b] - mono[a]) * (pos - a);
        const t = count > 1 ? i * panPoints / (count - 1) : 0;
        const p = Math.floor(t);
        const start = recipe.pan[p] ?? 0;
        const pan = start + ((recipe.pan[p + 1] ?? start) - start) * (t - p);
        const fade = Math.max(0, Math.min(1, i / (sampleRate * 3e-3), (count - 1 - i) / (sampleRate * 0.012)));
        const sample = value * gain * fade * fade * (3 - 2 * fade);
        if (pan === 0)
            left[i] = right[i] = sample * Math.SQRT1_2;
        else {
            const angle = (Math.max(-1, Math.min(1, pan)) + 1) * Math.PI / 4;
            left[i] = sample * Math.cos(angle);
            right[i] = sample * Math.sin(angle);
        }
    }
    return { left, right, sampleRate };
}
