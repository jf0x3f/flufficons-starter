import type { FluffIconDefinition, FluffIconComponent } from "./api.js";
export type { FoleyRecipe, MotionVariant, FluffIconProps, FluffIconDefinition, FluffIconComponent, } from "./api.js";
export declare function enableMotionSound(): Promise<boolean>;
export declare function muteMotionSound(): void;
export declare function createFluffIcon(definition: FluffIconDefinition): FluffIconComponent;
