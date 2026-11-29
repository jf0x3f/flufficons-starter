"use client";
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CursorClick = void 0;
const runtime_js_1 = require("../runtime.js");
const cursor_click_definition_js_1 = __importDefault(require("./cursor-click.definition.js"));
exports.CursorClick = (0, runtime_js_1.createFluffIcon)(cursor_click_definition_js_1.default);
exports.default = exports.CursorClick;
