"use client";
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CheckCircle = void 0;
const runtime_js_1 = require("../runtime.js");
const check_circle_definition_js_1 = __importDefault(require("./check-circle.definition.js"));
exports.CheckCircle = (0, runtime_js_1.createFluffIcon)(check_circle_definition_js_1.default);
exports.default = exports.CheckCircle;
