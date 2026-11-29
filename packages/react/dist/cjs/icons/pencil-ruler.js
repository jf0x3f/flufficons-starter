"use client";
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PencilRuler = void 0;
const runtime_js_1 = require("../runtime.js");
const pencil_ruler_definition_js_1 = __importDefault(require("./pencil-ruler.definition.js"));
exports.PencilRuler = (0, runtime_js_1.createFluffIcon)(pencil_ruler_definition_js_1.default);
exports.default = exports.PencilRuler;
