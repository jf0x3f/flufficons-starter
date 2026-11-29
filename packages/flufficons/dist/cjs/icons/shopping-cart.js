"use client";
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ShoppingCart = void 0;
const runtime_js_1 = require("../runtime.js");
const shopping_cart_definition_js_1 = __importDefault(require("./shopping-cart.definition.js"));
exports.ShoppingCart = (0, runtime_js_1.createFluffIcon)(shopping_cart_definition_js_1.default);
exports.default = exports.ShoppingCart;
