"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const chat_bubble_js_1 = __importDefault(require("./designs/chat-bubble.js"));
const npm_runtime_js_1 = require("../npm-runtime.js");
exports.default = (0, npm_runtime_js_1.createNpmIconDefinition)(chat_bubble_js_1.default);
