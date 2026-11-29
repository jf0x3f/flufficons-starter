"use client";
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Trash = void 0;
const runtime_js_1 = require("../runtime.js");
const trash_definition_js_1 = __importDefault(require("./trash.definition.js"));
exports.Trash = (0, runtime_js_1.createFluffIcon)(trash_definition_js_1.default);
exports.default = exports.Trash;
