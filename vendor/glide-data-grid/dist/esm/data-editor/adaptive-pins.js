/* fork: adaptive sticky columns and rows (native pins).
   Freeze preferences are honoured at their requested counts only while the measured
   grid viewport can actually show them alongside usable unpinned space. Every value
   is derived per render from the measured grid body (clientWidth/clientHeight) and
   the current actual column widths / row heights, never from a device breakpoint or
   from the host's stored preference, so resizing larger restores the requested pins
   automatically and column/row preferences stay untouched.

   Columns: the row-marker gutter is never dropped. When the data viewport overflows
   horizontally, the pinned data prefix is progressively reduced while keeping room to
   navigate the first unfrozen column (at least that column's width, or half the data
   viewport for wider columns). A grid whose columns all fit keeps the requested pins,
   including every column when requested and fitting.

   Rows: trailing frozen rows keep the bottom-most suffix (the earliest pinned row is
   dropped first). The last sticky add-row participates only while at least one
   trailing row remains pinned. At least one actual body row height is reserved for
   scrolling the body; remaining space is shared with sticky ancestor rows under the
   existing half-body cap. When height is too small for that reserve, both sticky
   ancestors and trailing freezes drop out. */

const positive = value => {
    const n = Number(value);
    return Number.isFinite(n) && n > 0 ? n : 0;
};
const countOf = value => {
    const n = Math.trunc(Number(value));
    return Number.isFinite(n) && n > 0 ? n : 0;
};

export function resolveAdaptiveFreezeColumns({
    requestedFreezeColumns = 0,
    columnWidths = [],
    rowMarkerWidth = 0,
    clientWidth = 0,
    rightWidth = 0,
} = {}) {
    const widths = Array.isArray(columnWidths) ? columnWidths.map(positive) : [];
    const columnCount = widths.length;
    const requested = Math.min(columnCount, countOf(requestedFreezeColumns));
    const marker = positive(rowMarkerWidth);
    const right = positive(rightWidth);
    const prefix = [0];
    for (const width of widths)
        prefix.push(prefix[prefix.length - 1] + width);
    const totalWidth = prefix[columnCount];
    const measuredWidth = Number(clientWidth);
    const measured = Number.isFinite(measuredWidth) && measuredWidth > 0;
    if (!measured || columnCount === 0) {
        return {
            freezeColumns: columnCount === 0 ? 0 : requested,
            pinnedWidth: columnCount === 0 ? 0 : prefix[requested],
            unfrozenWidth: 0,
            dataViewportWidth: 0,
            adapted: false,
        };
    }
    const dataViewportWidth = Math.max(0, measuredWidth - right - marker);
    const finish = (freezeColumns, adapted) => {
        const pinnedWidth = prefix[freezeColumns];
        return {
            freezeColumns,
            pinnedWidth,
            unfrozenWidth: Math.max(0, dataViewportWidth - pinnedWidth),
            dataViewportWidth,
            adapted,
        };
    };
    if (requested === 0)
        return finish(0, false);
    if (totalWidth <= dataViewportWidth)
        return finish(requested, false);
    let effective = requested === columnCount ? columnCount - 1 : requested;
    const navigationRoomCap = Math.floor(dataViewportWidth / 2);
    while (effective > 0) {
        const nextWidth = widths[effective] ?? 0;
        const requiredRoom = Math.min(nextWidth > 0 ? nextWidth : navigationRoomCap, navigationRoomCap);
        if (prefix[effective] <= dataViewportWidth && prefix[effective] + requiredRoom <= dataViewportWidth)
            break;
        effective--;
    }
    return finish(effective, effective !== requested);
}

export function resolveAdaptiveStickyRows({
    stickyAncestors = [],
    trailingRowHeights = [],
    clientHeight = 0,
    headerHeight = 0,
    minBodyRowHeight = 0,
} = {}) {
    const ancestors = Array.isArray(stickyAncestors) ? stickyAncestors : [];
    const trailing = Array.isArray(trailingRowHeights) ? trailingRowHeights.map(positive) : [];
    const requestedTrailing = trailing.length;
    const requestedStickyHeight = ancestors.reduce((sum, ancestor) => sum + positive(ancestor?.height), 0);
    const requestedTrailingHeight = trailing.reduce((sum, height) => sum + height, 0);
    const measuredHeight = Number(clientHeight);
    const measured = Number.isFinite(measuredHeight) && measuredHeight > 0;
    if (!measured) {
        return {
            stickyAncestors: ancestors.slice(),
            freezeTrailingRows: requestedTrailing,
            stickyHeight: requestedStickyHeight,
            trailingHeight: requestedTrailingHeight,
            bodyHeight: 0,
            adapted: false,
        };
    }
    const header = Math.max(0, Number(headerHeight) || 0);
    const bodyHeight = Math.max(0, measuredHeight - header);
    const minBody = Math.max(0, Number(minBodyRowHeight) || 0);
    const pinBudget = Math.max(0, bodyHeight - minBody);
    let trailingCount = requestedTrailing;
    let trailingHeight = requestedTrailingHeight;
    while (trailingCount > 0 && trailingHeight > pinBudget) {
        trailingHeight -= trailing[requestedTrailing - trailingCount];
        if (trailingHeight < 0)
            trailingHeight = 0;
        trailingCount--;
    }
    const stickyBudget = Math.min(Math.max(0, Math.floor(bodyHeight * 0.5)), Math.max(0, pinBudget - trailingHeight));
    const keptAncestors = [];
    let stickyHeight = 0;
    for (const ancestor of ancestors) {
        const height = positive(ancestor?.height);
        if (height <= 0)
            continue;
        if (stickyHeight + height > stickyBudget)
            break;
        keptAncestors.push(ancestor);
        stickyHeight += height;
    }
    return {
        stickyAncestors: keptAncestors,
        freezeTrailingRows: trailingCount,
        stickyHeight,
        trailingHeight,
        bodyHeight,
        adapted: trailingCount !== requestedTrailing || keptAncestors.length !== ancestors.length,
    };
}
