"use client";
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.FilmStrip = void 0;
const runtime_js_1 = require("../runtime.js");
const film_strip_definition_js_1 = __importDefault(require("./film-strip.definition.js"));
exports.FilmStrip = (0, runtime_js_1.createFluffIcon)(film_strip_definition_js_1.default);
exports.default = exports.FilmStrip;
