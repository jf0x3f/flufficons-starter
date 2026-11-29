"use client";
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.BookmarkSimple = void 0;
const runtime_js_1 = require("../runtime.js");
const bookmark_simple_definition_js_1 = __importDefault(require("./bookmark-simple.definition.js"));
exports.BookmarkSimple = (0, runtime_js_1.createFluffIcon)(bookmark_simple_definition_js_1.default);
exports.default = exports.BookmarkSimple;
