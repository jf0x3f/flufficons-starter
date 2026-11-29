"use client";
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Storefront = void 0;
const runtime_js_1 = require("../runtime.js");
const storefront_definition_js_1 = __importDefault(require("./storefront.definition.js"));
exports.Storefront = (0, runtime_js_1.createFluffIcon)(storefront_definition_js_1.default);
exports.default = exports.Storefront;
