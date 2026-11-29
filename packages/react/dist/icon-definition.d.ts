import type { FoleyRecipe } from "./foley-types.js";
export type MotionVariant = "outline" | "solid" | "duotone" | "glass";
export interface FluffIconDefinition {
    slug: string;
    name: string;
    duration: number;
    still: Readonly<Record<MotionVariant, string>>;
    loadMotion(variant: MotionVariant): Promise<string>;
    loadSound(): Promise<FoleyRecipe>;
}
