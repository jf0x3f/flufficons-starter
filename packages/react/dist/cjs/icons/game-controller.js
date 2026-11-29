"use client";
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.GameController = void 0;
const runtime_js_1 = require("../runtime.js");
const game_controller_definition_js_1 = __importDefault(require("./game-controller.definition.js"));
exports.GameController = (0, runtime_js_1.createFluffIcon)(game_controller_definition_js_1.default);
exports.default = exports.GameController;
