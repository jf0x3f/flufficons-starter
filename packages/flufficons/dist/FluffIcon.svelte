<script>
  import { onMount } from "svelte";
  import { defineFluffIcons } from "./web.js";

  export let name;
  export let variant = "outline";
  export let size = 32;
  export let label = "";
  export let animate = true;
  export let sound = false;

  onMount(defineFluffIcons);
</script>

<fluff-icon {...$$restProps} {name} {variant} {size} {label} animate={String(animate)} sound={sound ? "" : undefined}></fluff-icon>
