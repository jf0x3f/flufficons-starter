"use client";
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ShoppingBag = void 0;
const runtime_js_1 = require("../runtime.js");
const shopping_bag_definition_js_1 = __importDefault(require("./shopping-bag.definition.js"));
exports.ShoppingBag = (0, runtime_js_1.createFluffIcon)(shopping_bag_definition_js_1.default);
exports.default = exports.ShoppingBag;
