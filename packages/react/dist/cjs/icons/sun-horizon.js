"use client";
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SunHorizon = void 0;
const runtime_js_1 = require("../runtime.js");
const sun_horizon_definition_js_1 = __importDefault(require("./sun-horizon.definition.js"));
exports.SunHorizon = (0, runtime_js_1.createFluffIcon)(sun_horizon_definition_js_1.default);
exports.default = exports.SunHorizon;
