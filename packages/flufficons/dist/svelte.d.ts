import type { Component } from "svelte";
import type { WebIconOptions } from "./web.js";

declare const FluffIcon: Component<WebIconOptions & { name: string; class?: string }>;
export default FluffIcon;
