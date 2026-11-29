"use client";
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.BookOpen = void 0;
const runtime_js_1 = require("../runtime.js");
const book_open_definition_js_1 = __importDefault(require("./book-open.definition.js"));
exports.BookOpen = (0, runtime_js_1.createFluffIcon)(book_open_definition_js_1.default);
exports.default = exports.BookOpen;
