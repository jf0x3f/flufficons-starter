"use client";
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Lightning = void 0;
const runtime_js_1 = require("../runtime.js");
const lightning_definition_js_1 = __importDefault(require("./lightning.definition.js"));
exports.Lightning = (0, runtime_js_1.createFluffIcon)(lightning_definition_js_1.default);
exports.default = exports.Lightning;
