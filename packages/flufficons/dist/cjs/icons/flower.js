"use client";
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Flower = void 0;
const runtime_js_1 = require("../runtime.js");
const flower_definition_js_1 = __importDefault(require("./flower.definition.js"));
exports.Flower = (0, runtime_js_1.createFluffIcon)(flower_definition_js_1.default);
exports.default = exports.Flower;
