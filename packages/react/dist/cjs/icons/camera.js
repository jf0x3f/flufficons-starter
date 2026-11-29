"use client";
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Camera = void 0;
const runtime_js_1 = require("../runtime.js");
const camera_definition_js_1 = __importDefault(require("./camera.definition.js"));
exports.Camera = (0, runtime_js_1.createFluffIcon)(camera_definition_js_1.default);
exports.default = exports.Camera;
