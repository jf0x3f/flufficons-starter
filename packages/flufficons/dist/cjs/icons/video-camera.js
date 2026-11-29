"use client";
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.VideoCamera = void 0;
const runtime_js_1 = require("../runtime.js");
const video_camera_definition_js_1 = __importDefault(require("./video-camera.definition.js"));
exports.VideoCamera = (0, runtime_js_1.createFluffIcon)(video_camera_definition_js_1.default);
exports.default = exports.VideoCamera;
