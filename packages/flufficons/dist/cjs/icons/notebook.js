"use client";
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Notebook = void 0;
const runtime_js_1 = require("../runtime.js");
const notebook_definition_js_1 = __importDefault(require("./notebook.definition.js"));
exports.Notebook = (0, runtime_js_1.createFluffIcon)(notebook_definition_js_1.default);
exports.default = exports.Notebook;
