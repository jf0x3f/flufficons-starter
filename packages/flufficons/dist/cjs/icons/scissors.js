"use client";
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Scissors = void 0;
const runtime_js_1 = require("../runtime.js");
const scissors_definition_js_1 = __importDefault(require("./scissors.definition.js"));
exports.Scissors = (0, runtime_js_1.createFluffIcon)(scissors_definition_js_1.default);
exports.default = exports.Scissors;
