"use client";
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Car = void 0;
const runtime_js_1 = require("../runtime.js");
const car_definition_js_1 = __importDefault(require("./car.definition.js"));
exports.Car = (0, runtime_js_1.createFluffIcon)(car_definition_js_1.default);
exports.default = exports.Car;
