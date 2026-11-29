"use client";
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.LockKey = void 0;
const runtime_js_1 = require("../runtime.js");
const lock_key_definition_js_1 = __importDefault(require("./lock-key.definition.js"));
exports.LockKey = (0, runtime_js_1.createFluffIcon)(lock_key_definition_js_1.default);
exports.default = exports.LockKey;
