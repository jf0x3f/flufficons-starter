"use client";
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreditCard = void 0;
const runtime_js_1 = require("../runtime.js");
const credit_card_definition_js_1 = __importDefault(require("./credit-card.definition.js"));
exports.CreditCard = (0, runtime_js_1.createFluffIcon)(credit_card_definition_js_1.default);
exports.default = exports.CreditCard;
