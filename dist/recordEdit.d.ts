/**
 * Opt-in record editing from a picker row (roadmap 449, kit P1).
 *
 * A picker row still assigns/toggles. When the record has a dedicated editor
 * (a shared definition, an element view, …) the host may supply a descriptor
 * that opens it without selecting or closing the picker. The kit owns the
 * lane, gestures, focus and suspension contract; the app owns identity,
 * permissions, the real editor, consequences and undo.
 *
 * One durable definition + one meaningful editor + safe return — not
 * "anything with an id". Never use this for create/action rows, commands or
 * trash.
 */
export type RecordEditOutcome = 'saved' | 'cancelled' | 'unavailable';
export interface RecordEditAction {
    /** Full accessible command, e.g. "Edit shared fringe: Health". */
    label: string;
    /** Opens the host's editor. Must resolve on every exit (saved, cancelled,
     *  unavailable, including unmount); reject/throw is treated as unavailable. */
    open: () => Promise<RecordEditOutcome>;
}
export type RecordEdit<T> = (record: T) => RecordEditAction | undefined;
/** Structural eligibility: real, enabled record rows only — never a create
 *  row, action row or disabled hit. Hosts still return `undefined` for
 *  records without an editor, locked contexts or missing permissions. */
export declare function canEditRecordItem(item: {
    disabled?: boolean;
    tone?: string;
    checkable?: boolean;
}): boolean;
/** Resolve a safe descriptor, filtering malformed records/actions. */
export declare function resolveRecordEdit<T>(record: T, editRecord?: RecordEdit<T>): RecordEditAction | undefined;
/** Rebuild the multi-select field text after a record edit: labels come from
 *  the latest items (so a rename keeps the same key), while an unmatched live
 *  query segment is preserved as the user left it. `baseText` is the display
 *  text of the committed draft keys (with the trailing ", " when !skipComma). */
export declare function composeEditedMultiText(baseText: string, liveQuery: string, skipComma?: boolean): string;
