import type { CSSProperties, ForwardRefExoticComponent, HTMLAttributes, RefAttributes } from "react";
import type { MotionVariant } from "./icon-definition.js";
export type { FoleyRecipe } from "./foley-types.js";
export type { FluffIconDefinition, MotionVariant } from "./icon-definition.js";
export interface FluffIconProps extends Omit<HTMLAttributes<HTMLSpanElement>, "children" | "dangerouslySetInnerHTML"> {
    variant?: MotionVariant;
    animate?: boolean;
    sound?: boolean;
    size?: CSSProperties["width"];
}
export type FluffIconComponent = ForwardRefExoticComponent<FluffIconProps & RefAttributes<HTMLSpanElement>>;
