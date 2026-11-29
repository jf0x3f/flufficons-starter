"use client";
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PlayCircle = void 0;
const runtime_js_1 = require("../runtime.js");
const play_circle_definition_js_1 = __importDefault(require("./play-circle.definition.js"));
exports.PlayCircle = (0, runtime_js_1.createFluffIcon)(play_circle_definition_js_1.default);
exports.default = exports.PlayCircle;
