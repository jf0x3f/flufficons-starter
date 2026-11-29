"use client";
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Pizza = void 0;
const runtime_js_1 = require("../runtime.js");
const pizza_definition_js_1 = __importDefault(require("./pizza.definition.js"));
exports.Pizza = (0, runtime_js_1.createFluffIcon)(pizza_definition_js_1.default);
exports.default = exports.Pizza;
