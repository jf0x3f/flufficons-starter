"use client";
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Compass = void 0;
const runtime_js_1 = require("../runtime.js");
const compass_definition_js_1 = __importDefault(require("./compass.definition.js"));
exports.Compass = (0, runtime_js_1.createFluffIcon)(compass_definition_js_1.default);
exports.default = exports.Compass;
