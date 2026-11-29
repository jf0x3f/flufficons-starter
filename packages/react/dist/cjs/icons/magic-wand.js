"use client";
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MagicWand = void 0;
const runtime_js_1 = require("../runtime.js");
const magic_wand_definition_js_1 = __importDefault(require("./magic-wand.definition.js"));
exports.MagicWand = (0, runtime_js_1.createFluffIcon)(magic_wand_definition_js_1.default);
exports.default = exports.MagicWand;
