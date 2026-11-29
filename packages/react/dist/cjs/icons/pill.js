"use client";
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Pill = void 0;
const runtime_js_1 = require("../runtime.js");
const pill_definition_js_1 = __importDefault(require("./pill.definition.js"));
exports.Pill = (0, runtime_js_1.createFluffIcon)(pill_definition_js_1.default);
exports.default = exports.Pill;
