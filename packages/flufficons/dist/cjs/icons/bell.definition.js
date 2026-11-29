"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const bell_js_1 = __importDefault(require("./designs/bell.js"));
const npm_runtime_js_1 = require("../npm-runtime.js");
exports.default = (0, npm_runtime_js_1.createNpmIconDefinition)(bell_js_1.default);
