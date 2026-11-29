"use client";
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ShareNetwork = void 0;
const runtime_js_1 = require("../runtime.js");
const share_network_definition_js_1 = __importDefault(require("./share-network.definition.js"));
exports.ShareNetwork = (0, runtime_js_1.createFluffIcon)(share_network_definition_js_1.default);
exports.default = exports.ShareNetwork;
