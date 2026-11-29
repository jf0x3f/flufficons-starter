"use client";
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.RocketLaunch = void 0;
const runtime_js_1 = require("../runtime.js");
const rocket_launch_definition_js_1 = __importDefault(require("./rocket-launch.definition.js"));
exports.RocketLaunch = (0, runtime_js_1.createFluffIcon)(rocket_launch_definition_js_1.default);
exports.default = exports.RocketLaunch;
