import React, { type CSSProperties, type ReactNode, type RefObject } from 'react';
import type { FormulaDecorationSegment } from './formulaEditing';
export interface FormulaFieldInputProps {
    value: string;
    readOnly: boolean;
    ariaLabel?: string;
    placeholder?: string;
    suggestionsOpen: boolean;
    previewError?: string;
    previewDescribesError: boolean;
    errorId: string;
    onChange: React.ChangeEventHandler<HTMLInputElement | HTMLTextAreaElement>;
    onKeyDown: React.KeyboardEventHandler<HTMLInputElement | HTMLTextAreaElement>;
    onKeyUp: () => void;
    onClick: () => void;
    onSelect: () => void;
    onScroll: () => void;
    onCompositionStart: () => void;
    onCompositionEnd: () => void;
    onFocus: () => void;
    onBlur: () => void;
}
export interface FormulaFieldCoreProps {
    anchorRef: RefObject<HTMLDivElement | null>;
    fieldBoxRef: RefObject<HTMLDivElement | null>;
    leading?: ReactNode;
    useTextarea: boolean;
    bare: boolean;
    fieldChrome: string;
    inputClassName: string;
    fieldInlineStyle: CSSProperties;
    mirror: {
        segments: readonly FormulaDecorationSegment[];
        boxRef: RefObject<HTMLDivElement | null>;
        innerRef: RefObject<HTMLDivElement | null>;
        boxClassName: string;
        boxStyle: CSSProperties;
        innerStyle: CSSProperties;
    } | null;
    input: FormulaFieldInputProps;
    setInputNode: (node: HTMLInputElement | HTMLTextAreaElement | null) => void;
    icon: {
        box: number;
        icon: number;
    };
    showBookButton: boolean;
    readOnly: boolean;
    onBookClick: () => void;
}
/** Presentational field chrome: leading slot, decoration mirror, the
 *  input/textarea core and the trailing book button. State stays in FormulaInput. */
export declare function FormulaFieldCore({ anchorRef, fieldBoxRef, leading, useTextarea, bare, fieldChrome, inputClassName, fieldInlineStyle, mirror, input, setInputNode, icon, showBookButton, readOnly, onBookClick, }: FormulaFieldCoreProps): React.JSX.Element;
