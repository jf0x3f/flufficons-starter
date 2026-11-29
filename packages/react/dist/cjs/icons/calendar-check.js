"use client";
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CalendarCheck = void 0;
const runtime_js_1 = require("../runtime.js");
const calendar_check_definition_js_1 = __importDefault(require("./calendar-check.definition.js"));
exports.CalendarCheck = (0, runtime_js_1.createFluffIcon)(calendar_check_definition_js_1.default);
exports.default = exports.CalendarCheck;
