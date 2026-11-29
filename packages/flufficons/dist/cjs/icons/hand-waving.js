"use client";
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.HandWaving = void 0;
const runtime_js_1 = require("../runtime.js");
const hand_waving_definition_js_1 = __importDefault(require("./hand-waving.definition.js"));
exports.HandWaving = (0, runtime_js_1.createFluffIcon)(hand_waving_definition_js_1.default);
exports.default = exports.HandWaving;
