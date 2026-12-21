import React, { type CSSProperties, type RefObject } from 'react';
import type { FormulaDecorationSegment } from './formulaEditing';
export interface FormulaDecorationMirrorProps {
    segments: readonly FormulaDecorationSegment[];
    boxRef: RefObject<HTMLDivElement | null>;
    innerRef: RefObject<HTMLDivElement | null>;
    boxClassName: string;
    boxStyle: CSSProperties;
    innerStyle: CSSProperties;
}
/** Non-interactive mirror layer that paints host reference decorations under
 *  the transparent-text input/textarea. */
export declare function FormulaDecorationMirror({ segments, boxRef, innerRef, boxClassName, boxStyle, innerStyle, }: FormulaDecorationMirrorProps): React.JSX.Element;
