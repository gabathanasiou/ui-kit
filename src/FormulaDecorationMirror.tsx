"use client";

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
export function FormulaDecorationMirror({
  segments,
  boxRef,
  innerRef,
  boxClassName,
  boxStyle,
  innerStyle,
}: FormulaDecorationMirrorProps) {
  return (
    <div
      ref={boxRef}
      aria-hidden="true"
      data-formula-decorations
      className={boxClassName}
      style={boxStyle}
    >
      <div ref={innerRef} style={innerStyle}>
        {segments.map(segment => (
          segment.kind === 'reference' && segment.decoration ? (
            <span
              key={`${segment.start}:${segment.end}`}
              data-formula-reference={segment.decoration.id ?? ''}
              className={segment.decoration.className}
              title={segment.decoration.title}
              style={{
                ...(segment.decoration.color ? { color: segment.decoration.color } : {}),
                ...(segment.decoration.backgroundColor ? { backgroundColor: segment.decoration.backgroundColor } : {}),
                borderRadius: 2,
                boxDecorationBreak: 'clone',
                WebkitBoxDecorationBreak: 'clone',
              }}
            >
              {segment.text}
            </span>
          ) : (
            <span key={`${segment.start}:${segment.end}`}>{segment.text}</span>
          )
        ))}
      </div>
    </div>
  );
}
