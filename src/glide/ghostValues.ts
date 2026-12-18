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
export function ghostValue<T>(input: GhostValueInput<T>): GhostValue<T> {
  const raw = input.rawOverride?.trim();
  const explanation = input.explanation?.trim();
  const origin = input.origin;
  const canReset = input.canReset ?? (origin === 'explicit' || origin === 'relative');
  return {
    value: input.value,
    origin,
    ...(raw ? { rawOverride: raw } : {}),
    ...(explanation ? { explanation } : {}),
    canReset,
    ...(input.resetLabel ? { resetLabel: input.resetLabel } : {}),
    ...(input.sourceKey ? { sourceKey: input.sourceKey } : {}),
  };
}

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
export function ghostValueFromLayer<T>(layer: GhostLayer<T>): GhostValue<T> {
  const origin: GhostOrigin = layer.origin
    ?? (layer.relative
      ? 'relative'
      : layer.overridden
        ? 'explicit'
        : layer.inherited
          ? 'inherited'
          : 'computed');
  const isOverride = origin === 'explicit' || origin === 'relative';
  const canReset = layer.canReset
    ?? (layer.overridden !== undefined || layer.relative !== undefined
      ? layer.overridden === true || layer.relative === true
      : isOverride);
  return ghostValue({
    value: layer.value,
    origin,
    ...(layer.rawOverride !== undefined ? { rawOverride: layer.rawOverride } : {}),
    ...(layer.explanation !== undefined ? { explanation: layer.explanation } : {}),
    canReset,
    ...(layer.resetLabel !== undefined ? { resetLabel: layer.resetLabel } : {}),
    ...(layer.sourceKey !== undefined ? { sourceKey: layer.sourceKey } : {}),
  });
}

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

const ORIGIN_LABELS: Record<GhostOrigin, string> = {
  computed: 'Computed',
  inherited: 'Inherited',
  default: 'Default',
  explicit: 'Explicit value',
  relative: 'Relative override',
};

export function ghostOriginLabel(origin: GhostOrigin): string {
  return ORIGIN_LABELS[origin];
}

/** Pure presentation classification consumed by `GhostValueText` (unit-tested). */
export function ghostPresentation(ghost: GhostValue): GhostPresentation {
  const muted = ghost.origin === 'computed' || ghost.origin === 'inherited' || ghost.origin === 'default';
  const relative = ghost.origin === 'relative';
  const originLabel = ORIGIN_LABELS[ghost.origin];
  const explanation = ghost.explanation?.trim();
  const raw = ghost.rawOverride?.trim();
  let sourceText = explanation || originLabel;
  if (raw) {
    const rawLabel = relative ? 'expression' : 'override';
    if (!sourceText.includes(raw)) sourceText = `${sourceText} · ${rawLabel}: ${raw}`;
  }
  return {
    tone: muted ? 'muted' : 'normal',
    showExpression: relative,
    originLabel,
    sourceText,
  };
}

export function ghostCanReset(ghost: GhostValue): boolean {
  return ghost.canReset === true;
}

/** Default accessible reset label when the host did not set one. */
export function ghostResetLabel(ghost: GhostValue): string {
  return ghost.resetLabel?.trim() || 'Reset to calculated';
}
