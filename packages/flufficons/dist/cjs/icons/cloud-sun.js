"use client";
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CloudSun = void 0;
const runtime_js_1 = require("../runtime.js");
const cloud_sun_definition_js_1 = __importDefault(require("./cloud-sun.definition.js"));
exports.CloudSun = (0, runtime_js_1.createFluffIcon)(cloud_sun_definition_js_1.default);
exports.default = exports.CloudSun;
