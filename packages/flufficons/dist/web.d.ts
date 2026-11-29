import type { FluffIconDefinition, MotionVariant } from "./icon-definition.js";
export declare function enableMotionSound(): Promise<boolean>;
export declare function muteMotionSound(): void;
export type { FluffIconDefinition, MotionVariant } from "./icon-definition.js";
export interface WebIconOptions {
    variant?: MotionVariant;
    size?: number | string;
    label?: string;
    animate?: boolean;
    sound?: boolean;
}
export declare function registerIcon(name: string, load: () => Promise<FluffIconDefinition>): void;
/** Register once in a browser entry point. Importing the module is safe during SSR. */
export declare function defineFluffIcons(): void;
export declare function createIcon(name: string, options?: WebIconOptions): HTMLElement;
