"use client";
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Headphones = void 0;
const runtime_js_1 = require("../runtime.js");
const headphones_definition_js_1 = __importDefault(require("./headphones.definition.js"));
exports.Headphones = (0, runtime_js_1.createFluffIcon)(headphones_definition_js_1.default);
exports.default = exports.Headphones;
