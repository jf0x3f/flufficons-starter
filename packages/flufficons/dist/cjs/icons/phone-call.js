"use client";
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PhoneCall = void 0;
const runtime_js_1 = require("../runtime.js");
const phone_call_definition_js_1 = __importDefault(require("./phone-call.definition.js"));
exports.PhoneCall = (0, runtime_js_1.createFluffIcon)(phone_call_definition_js_1.default);
exports.default = exports.PhoneCall;
