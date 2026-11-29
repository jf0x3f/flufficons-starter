"use client";
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ThumbsUp = void 0;
const runtime_js_1 = require("../runtime.js");
const thumbs_up_definition_js_1 = __importDefault(require("./thumbs-up.definition.js"));
exports.ThumbsUp = (0, runtime_js_1.createFluffIcon)(thumbs_up_definition_js_1.default);
exports.default = exports.ThumbsUp;
