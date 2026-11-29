"use client";
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PauseCircle = void 0;
const runtime_js_1 = require("../runtime.js");
const pause_circle_definition_js_1 = __importDefault(require("./pause-circle.definition.js"));
exports.PauseCircle = (0, runtime_js_1.createFluffIcon)(pause_circle_definition_js_1.default);
exports.default = exports.PauseCircle;
