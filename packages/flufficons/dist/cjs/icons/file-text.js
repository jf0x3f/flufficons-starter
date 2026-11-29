"use client";
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.FileText = void 0;
const runtime_js_1 = require("../runtime.js");
const file_text_definition_js_1 = __importDefault(require("./file-text.definition.js"));
exports.FileText = (0, runtime_js_1.createFluffIcon)(file_text_definition_js_1.default);
exports.default = exports.FileText;
