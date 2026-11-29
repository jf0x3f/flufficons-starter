"use client";
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Keyboard = void 0;
const runtime_js_1 = require("../runtime.js");
const keyboard_definition_js_1 = __importDefault(require("./keyboard.definition.js"));
exports.Keyboard = (0, runtime_js_1.createFluffIcon)(keyboard_definition_js_1.default);
exports.default = exports.Keyboard;
