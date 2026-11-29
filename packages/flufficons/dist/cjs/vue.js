"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FluffIcon = void 0;
const vue_1 = require("vue");
const web_js_1 = require("./web.js");
exports.FluffIcon = (0, vue_1.defineComponent)({
    name: "FluffIcon",
    props: {
        name: { type: String, required: true },
        variant: String,
        size: [Number, String],
        label: String,
        animate: { type: Boolean, default: true },
        sound: Boolean,
    },
    setup(props) {
        (0, vue_1.onMounted)(web_js_1.defineFluffIcons);
        return () => (0, vue_1.h)("fluff-icon", { ...props, animate: String(props.animate), sound: props.sound ? "" : undefined });
    },
});
exports.default = exports.FluffIcon;
