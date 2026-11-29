"use client";
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Gear = void 0;
const runtime_js_1 = require("../runtime.js");
const gear_definition_js_1 = __importDefault(require("./gear.definition.js"));
exports.Gear = (0, runtime_js_1.createFluffIcon)(gear_definition_js_1.default);
exports.default = exports.Gear;
