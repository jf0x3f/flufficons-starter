"use client";
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MusicNotes = void 0;
const runtime_js_1 = require("../runtime.js");
const music_notes_definition_js_1 = __importDefault(require("./music-notes.definition.js"));
exports.MusicNotes = (0, runtime_js_1.createFluffIcon)(music_notes_definition_js_1.default);
exports.default = exports.MusicNotes;
