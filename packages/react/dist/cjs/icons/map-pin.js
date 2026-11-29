"use client";
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MapPin = void 0;
const runtime_js_1 = require("../runtime.js");
const map_pin_definition_js_1 = __importDefault(require("./map-pin.definition.js"));
exports.MapPin = (0, runtime_js_1.createFluffIcon)(map_pin_definition_js_1.default);
exports.default = exports.MapPin;
