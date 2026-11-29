"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const magic_wand_js_1 = __importDefault(require("./designs/magic-wand.js"));
const npm_runtime_js_1 = require("../npm-runtime.js");
exports.default = (0, npm_runtime_js_1.createNpmIconDefinition)(magic_wand_js_1.default);
