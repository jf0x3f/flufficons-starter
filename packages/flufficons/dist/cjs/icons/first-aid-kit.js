"use client";
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.FirstAidKit = void 0;
const runtime_js_1 = require("../runtime.js");
const first_aid_kit_definition_js_1 = __importDefault(require("./first-aid-kit.definition.js"));
exports.FirstAidKit = (0, runtime_js_1.createFluffIcon)(first_aid_kit_definition_js_1.default);
exports.default = exports.FirstAidKit;
