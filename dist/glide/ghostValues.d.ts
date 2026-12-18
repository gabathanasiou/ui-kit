/**
 * Ghost values (roadmap 471): an effective value presented separately from its
 * origin, raw override, explanation and optional reset action.
 *
 * Ghosts are REAL values, never empty placeholders. The kit owns the data
 * shape + presentation rules (muted computed/inherited/default, normal
 * explicit/relative, optional relative expression indicator, source exposed on
 * focus/hover); hosts own domain resolution and reset rules. Call Times maps
 * `computeElementCallChain` results and Budget maps `budgetQtyState` results
 * onto these helpers — the kit never re-derives either domain.
 */
export type GhostOrigin = 'explicit' | 'computed' | 'inherited' | 'relative' | 'default';
export interface GhostValue<T = unknown> {
    /** Effective value shown at rest (always a real value). */
    value: T;
    origin: GhostOrigin;
    /** Raw stored override/expression to edit (never the effective value). */
    rawOverride?: string;
    /** Plain-words explanation of where the value came from. */
    explanation?: string;
    /** Whether a host reset action can clear the override. */
    canReset?: boolean;
    /** Accessible label/title for the reset action. */
    resetLabel?: string;
    /** Optional domain source identity (e.g. stage key). */
    sourceKey?: string;
}
export interface GhostValueInput<T = unknown> {
    value: T;
    origin: GhostOrigin;
    rawOverride?: string;
    explanation?: string;
    canReset?: boolean;
    resetLabel?: string;
    sourceKey?: string;
}
/** Build a normalized ghost value. Explicit/relative origins default `canReset` true. */
export declare function ghostValue<T>(input: GhostValueInput<T>): GhostValue<T>;
export interface GhostLayer<T = unknown> {
    value: T;
    /** Direct origin; derived from the flags below when omitted. */
    origin?: GhostOrigin;
    /** A stored override produced this effective value. */
    overridden?: boolean;
    /** That override is a relative expression anchored elsewhere. */
    relative?: boolean;
    /** The value is inherited from a linked/upstream source. */
    inherited?: boolean;
    rawOverride?: string;
    explanation?: string;
    canReset?: boolean;
    resetLabel?: string;
    sourceKey?: string;
}
/**
 * Adapt one layer resolved by a host domain (Call Times stage resolution,
 * Budget qty state) into a ghost value. Domains keep their resolvers; this
 * only classifies provenance:
 * relative → `relative`, overridden → `explicit`, inherited → `inherited`,
 * otherwise `computed`.
 */
export declare function ghostValueFromLayer<T>(layer: GhostLayer<T>): GhostValue<T>;
export interface GhostPresentation {
    /** Muted computed/inherited/default vs normal explicit/relative text. */
    tone: 'muted' | 'normal';
    /** Show the optional relative-expression indicator. */
    showExpression: boolean;
    /** Human origin label ("Computed", "Explicit value", …). */
    originLabel: string;
    /** Source text exposed on hover/focus (never hidden as colour-only). */
    sourceText: string;
}
export declare function ghostOriginLabel(origin: GhostOrigin): string;
/** Pure presentation classification consumed by `GhostValueText` (unit-tested). */
export declare function ghostPresentation(ghost: GhostValue): GhostPresentation;
export declare function ghostCanReset(ghost: GhostValue): boolean;
/** Default accessible reset label when the host did not set one. */
export declare function ghostResetLabel(ghost: GhostValue): string;
