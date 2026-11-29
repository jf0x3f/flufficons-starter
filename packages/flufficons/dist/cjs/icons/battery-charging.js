"use client";
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.BatteryCharging = void 0;
const runtime_js_1 = require("../runtime.js");
const battery_charging_definition_js_1 = __importDefault(require("./battery-charging.definition.js"));
exports.BatteryCharging = (0, runtime_js_1.createFluffIcon)(battery_charging_definition_js_1.default);
exports.default = exports.BatteryCharging;
