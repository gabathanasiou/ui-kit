"use client";

import React, { type CSSProperties, type ReactNode, type RefObject } from 'react';
import { BookOpen } from 'lucide-react';
import TouchButton from './TouchButton';
import { FormulaDecorationMirror } from './FormulaDecorationMirror';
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
  icon: { box: number; icon: number };
  showBookButton: boolean;
  readOnly: boolean;
  onBookClick: () => void;
}

/** Presentational field chrome: leading slot, decoration mirror, the
 *  input/textarea core and the trailing book button. State stays in FormulaInput. */
export function FormulaFieldCore({
  anchorRef,
  fieldBoxRef,
  leading,
  useTextarea,
  bare,
  fieldChrome,
  inputClassName,
  fieldInlineStyle,
  mirror,
  input,
  setInputNode,
  icon,
  showBookButton,
  readOnly,
  onBookClick,
}: FormulaFieldCoreProps) {
  const sharedFieldProps = {
    role: 'combobox' as const,
    'aria-label': input.ariaLabel,
    'aria-expanded': input.suggestionsOpen,
    'aria-autocomplete': 'list' as const,
    'aria-invalid': input.previewError ? true : undefined,
    'aria-describedby': input.previewDescribesError ? input.errorId : undefined,
    value: input.value,
    readOnly: input.readOnly,
    placeholder: input.placeholder,
    spellCheck: false,
    autoComplete: 'off' as const,
    onChange: input.onChange,
    onKeyDown: input.onKeyDown,
    onKeyUp: input.onKeyUp,
    onClick: input.onClick,
    onSelect: input.onSelect,
    onScroll: input.onScroll,
    onCompositionStart: input.onCompositionStart,
    onCompositionEnd: input.onCompositionEnd,
    onFocus: input.onFocus,
    onBlur: input.onBlur,
  };
  return (
    <div ref={anchorRef} className="relative inline-flex w-full items-center gap-1">
      {leading}
      <div ref={fieldBoxRef} className={`relative min-w-0 ${leading ? 'flex-1' : 'w-full'}`}>
        {mirror && (
          <FormulaDecorationMirror
            segments={mirror.segments}
            boxRef={mirror.boxRef}
            innerRef={mirror.innerRef}
            boxClassName={mirror.boxClassName}
            boxStyle={mirror.boxStyle}
            innerStyle={mirror.innerStyle}
          />
        )}
        {useTextarea ? (
          <textarea
            {...sharedFieldProps}
            ref={setInputNode}
            rows={1}
            wrap="soft"
            data-formula-inline={bare ? '' : undefined}
            className={`${fieldChrome} relative z-[1] block w-full resize-none overflow-hidden ${inputClassName}`}
            style={fieldInlineStyle}
          />
        ) : (
          <input
            {...sharedFieldProps}
            ref={setInputNode}
            type="text"
            data-formula-inline={bare ? '' : undefined}
            className={`${fieldChrome} relative z-[1] w-full ${inputClassName}`}
            style={fieldInlineStyle}
          />
        )}
        {showBookButton && (
          <TouchButton
            disabled={readOnly}
            aria-label="Formula browser"
            title="Formula browser (F1)"
            aria-keyshortcuts="F1"
            data-formula-book
            onMouseDown={event => {
              if (readOnly) return;
              event.preventDefault();
              event.stopPropagation();
            }}
            onClick={event => {
              if (readOnly) return;
              event.preventDefault();
              event.stopPropagation();
              onBookClick();
            }}
            className="absolute right-1.5 z-10 inline-flex items-center justify-center rounded text-[color:var(--ui-text-faint)] hover:text-[color:var(--ui-text-strong)] hover:bg-[var(--ui-item-hover-bg)] disabled:opacity-40 disabled:pointer-events-none"
            style={{ width: icon.box, height: icon.box }}
          >
            <BookOpen size={icon.icon} strokeWidth={2} aria-hidden="true" />
          </TouchButton>
        )}
      </div>
    </div>
  );
}
