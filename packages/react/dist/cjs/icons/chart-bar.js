"use client";
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ChartBar = void 0;
const runtime_js_1 = require("../runtime.js");
const chart_bar_definition_js_1 = __importDefault(require("./chart-bar.definition.js"));
exports.ChartBar = (0, runtime_js_1.createFluffIcon)(chart_bar_definition_js_1.default);
exports.default = exports.ChartBar;
