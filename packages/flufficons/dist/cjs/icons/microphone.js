"use client";
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Microphone = void 0;
const runtime_js_1 = require("../runtime.js");
const microphone_definition_js_1 = __importDefault(require("./microphone.definition.js"));
exports.Microphone = (0, runtime_js_1.createFluffIcon)(microphone_definition_js_1.default);
exports.default = exports.Microphone;
