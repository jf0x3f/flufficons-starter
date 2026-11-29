"use client";
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PaintBrush = void 0;
const runtime_js_1 = require("../runtime.js");
const paint_brush_definition_js_1 = __importDefault(require("./paint-brush.definition.js"));
exports.PaintBrush = (0, runtime_js_1.createFluffIcon)(paint_brush_definition_js_1.default);
exports.default = exports.PaintBrush;
