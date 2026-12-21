import React from 'react';
import { type FormulaBrowserEntryAction, type FormulaCatalogEntry } from './formulaEditing';
export interface FormulaBrowserDialogProps {
    open: boolean;
    onClose(): void;
    /** Host catalog entries (functions, globals, references, units, …). */
    entries: readonly FormulaCatalogEntry[];
    /** Called when an entry is chosen; returning `false` keeps the dialog open. */
    onInsert(entry: FormulaCatalogEntry): boolean | void;
    closeOnInsert?: boolean;
    title?: string;
    /** Optional header glyph. */
    icon?: React.ReactNode;
    searchPlaceholder?: string;
    emptyLabel?: string;
    categoryLabels?: Readonly<Record<string, string>>;
    categoryOrder?: readonly string[];
    width?: string;
    /** `'simple'` (default) is the flat searchable grouped list. `'book'` is the
     *  three-pane reference browser: category rail/tabs with counts, scan rows,
     *  details pane with example, keyboard navigation and a footer hero action. */
    variant?: 'simple' | 'book';
    /** Book mode: label of the All category (default `'All'`). */
    allCategoryLabel?: string;
    /** Book mode: show Insert (default true); false swaps insert/reference rows
     *  to the Copy syntax action (reference-only hosts). */
    showInsert?: boolean;
    /** Book mode: line-reference hosts — `reference-line` entries show `Insert @`. */
    onReferenceLine?: () => void;
    /** Book mode: copy handler (defaults to `navigator.clipboard.writeText`). */
    onCopy?: (text: string, entry: FormulaCatalogEntry) => void;
    /** Book mode: override an entry's primary action. */
    entryAction?: (entry: FormulaCatalogEntry) => FormulaBrowserEntryAction;
    /** Book mode: disable insert/reference actions (copy still works). */
    readOnly?: boolean;
}
/**
 * Generic formula/function browser (host supplies the catalog). The simple
 * variant lists entries grouped by category with detail/example text, filters
 * with `searchFormulaCatalog` and calls `onInsert(entry)`. The book variant is
 * the three-pane reference browser (category rail/tabs, compact rows, details
 * pane, host actions: insert / reference-line / copy). Field/caret logic and
 * evaluation stay with the host.
 */
export declare function FormulaBrowserDialog({ open, onClose, entries, onInsert, closeOnInsert, title, icon, searchPlaceholder, emptyLabel, categoryLabels, categoryOrder, width, variant, allCategoryLabel, showInsert, onReferenceLine, onCopy, entryAction, readOnly, }: FormulaBrowserDialogProps): React.JSX.Element | null;
