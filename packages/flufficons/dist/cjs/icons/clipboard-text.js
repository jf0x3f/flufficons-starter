"use client";
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ClipboardText = void 0;
const runtime_js_1 = require("../runtime.js");
const clipboard_text_definition_js_1 = __importDefault(require("./clipboard-text.definition.js"));
exports.ClipboardText = (0, runtime_js_1.createFluffIcon)(clipboard_text_definition_js_1.default);
exports.default = exports.ClipboardText;
