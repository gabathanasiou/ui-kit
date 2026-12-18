import React from 'react';
import { type FormulaCatalogEntry } from './formulaEditing';
export interface FormulaBrowserDialogProps {
    open: boolean;
    onClose(): void;
    /** Host catalog entries (functions, globals, references, units, …). */
    entries: readonly FormulaCatalogEntry[];
    /** Called when an entry is chosen; defaults to closing after insertion. */
    onInsert(entry: FormulaCatalogEntry): void;
    closeOnInsert?: boolean;
    title?: string;
    searchPlaceholder?: string;
    emptyLabel?: string;
    categoryLabels?: Readonly<Record<string, string>>;
    categoryOrder?: readonly string[];
    width?: string;
}
/**
 * Generic formula/function browser (host supplies the catalog). Lists entries
 * grouped by category with detail/example text, filters with
 * `searchFormulaCatalog` and calls `onInsert(entry)` — the field/caret logic
 * and evaluation stay with the host.
 */
export declare function FormulaBrowserDialog({ open, onClose, entries, onInsert, closeOnInsert, title, searchPlaceholder, emptyLabel, categoryLabels, categoryOrder, width, }: FormulaBrowserDialogProps): React.JSX.Element | null;
