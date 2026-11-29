import { defineComponent, h, onMounted } from "vue";
import { defineFluffIcons } from "./web.js";

export const FluffIcon = defineComponent({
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
    onMounted(defineFluffIcons);
    return () => h("fluff-icon", { ...props, animate: String(props.animate), sound: props.sound ? "" : undefined });
  },
});

export default FluffIcon;
