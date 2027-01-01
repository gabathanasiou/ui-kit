/* fork: native change flash on data updates (RM-550) -------------------------
   DataEditor observes the cells its own render path asks for, compares their
   displayed value signatures against the last visible baseline, and stamps
   `lastUpdated` in staggered waves using the existing renderer timing.
   Direct user edits are excluded; explicit host `lastUpdated` stamps win.
 --------------------------------------------------------------------------- */

export const GLIDE_FLASH_STAGGER_MS = 60;
export const GLIDE_FLASH_MAX_STAGGER_STEPS = 14;
export const GLIDE_FLASH_STAGGER_DECAY = 0.78;
export const GLIDE_FLASH_TTL_MS = 1150;
export const GLIDE_FLASH_CLEAR_PAD_MS = 60;
export const GLIDE_FLASH_DIRECT_TTL_MS = 500;
export const GLIDE_FLASH_DEFAULT_DURATION_MS = 640;
export const GLIDE_FLASH_MAX_ANCHORS = 4;

const FLASH_TRANSIENT_KEYS = new Set([
    "actionFocus",
    "lastUpdated",
    "flashDuration",
    "action",
    "hoverBg",
    "tone",
    "themeOverride",
    "cursor",
    "hovered",
    "focused",
    "selected",
    "highlighted",
    "isHovered",
    "isSelected",
    "isFocused",
    "isActive",
    "active",
    "isPressed",
    "press",
    "pressed",
]);

const MAX_TRACKED_KEYS = 2000;
const MAX_FALLBACK_FIELDS = 6;
const MAX_FALLBACK_VISITS = 12;
const MAX_FALLBACK_STRING = 120;

export function flashDurationForCount(count) {
    return Math.min(1050, GLIDE_FLASH_DEFAULT_DURATION_MS + Math.max(0, Math.min(count, 14) - 1) * 30);
}

export function flashKeyFor(rowKey, colKey) {
    return `${String(rowKey)}\u0000${String(colKey)}`;
}

/** Column identity: explicit id wins; otherwise the stable index. Titles are
    display text (duplicate/translated titles are not identities). */
export function flashColumnKey(columns, col) {
    const column = columns && columns[col];
    if (column && typeof column.id === "string" && column.id.length > 0)
        return column.id;
    return String(col);
}

function primitiveToken(value) {
    const type = typeof value;
    if (type === "string")
        return `s:${value}`;
    if (type === "number")
        return `n:${Number.isFinite(value) ? value : String(value)}`;
    if (type === "boolean")
        return `b:${value}`;
    if (type === "bigint")
        return `i:${value}`;
    return null;
}

function boundedPrimitiveToken(value) {
    const type = typeof value;
    if (type === "string") {
        if (value.length <= MAX_FALLBACK_STRING)
            return `s:${value}`;
        return `s:${value.length}:${value.slice(0, MAX_FALLBACK_STRING)}`;
    }
    if (type === "number")
        return `n:${Number.isFinite(value) ? value : String(value)}`;
    if (type === "boolean")
        return `b:${value}`;
    if (type === "bigint")
        return `i:${value}`;
    return null;
}

/** Read an own data property without invoking accessors. */
function ownDataValue(object, key) {
    if (!object || typeof object !== "object")
        return undefined;
    try {
        const desc = Object.getOwnPropertyDescriptor(object, key);
        return desc && "value" in desc ? desc.value : undefined;
    }
    catch {
        return undefined;
    }
}

/** Conservative bounded projection of unknown custom payloads: top-level
    primitive fields only, capped, no recursion, accessors skipped. */
function boundedFallback(data) {
    if (data === null || data === undefined)
        return "none";
    if (typeof data !== "object") {
        const token = boundedPrimitiveToken(data);
        return token === null ? "none" : `p:${token}`;
    }
    if (Array.isArray(data))
        return `array:${data.length}`;
    const parts = [];
    let visits = 0;
    try {
        for (const key in data) {
            if (!Object.prototype.hasOwnProperty.call(data, key))
                continue;
            if (++visits > MAX_FALLBACK_VISITS)
                break;
            if (key === "kind" || key === "value" || key === "displayValue" || FLASH_TRANSIENT_KEYS.has(key))
                continue;
            const token = boundedPrimitiveToken(ownDataValue(data, key));
            if (token === null)
                continue;
            parts.push(`${key}:${token}`);
            if (parts.length >= MAX_FALLBACK_FIELDS)
                break;
        }
    }
    catch {
        return "none";
    }
    if (parts.length === 0)
        return "none";
    parts.sort();
    return parts.join("\u0001");
}

function customFlashValueKey(cell) {
    const data = cell.data;
    if (data === null || data === undefined) {
        const copy = boundedPrimitiveToken(cell.copyData);
        return `c:x:${copy ?? "none"}`;
    }
    if (typeof data !== "object" || Array.isArray(data)) {
        if (Array.isArray(data)) {
            const copy = primitiveToken(cell.copyData);
            return `c:array:${data.length}:${copy ?? "none"}`;
        }
        const token = primitiveToken(data);
        return `c:${token ?? "none"}`;
    }
    const kind = ownDataValue(data, "kind");
    const kindToken = typeof kind === "string" ? `k:${kind}\u0000` : "";
    const displayToken = primitiveToken(ownDataValue(data, "displayValue"));
    if (displayToken !== null)
        return `c:${kindToken}d:${displayToken}`;
    const valueToken = primitiveToken(ownDataValue(data, "value"));
    if (valueToken !== null)
        return `c:${kindToken}v:${valueToken}`;
    const copyToken = primitiveToken(cell.copyData);
    if (copyToken !== null)
        return `c:${kindToken}x:${copyToken}`;
    return `c:${kindToken}f:${boundedFallback(data)}`;
}

/** Visible-value signature: ignores flash/action/focus transient props and
    never recursively walks arbitrary custom payloads. */
export function flashCellValueKey(cell) {
    if (!cell || typeof cell !== "object")
        return null;
    if (cell.glideRole === "action")
        return null;
    const kind = cell.kind;
    if (kind === "loading" || kind === "new-row" || kind === "marker")
        return null;
    if (kind === "text" || kind === "number") {
        const shown = cell.displayData !== undefined ? cell.displayData : cell.data;
        const token = primitiveToken(shown);
        return `s:${kind}:${token ?? boundedFallback(shown)}`;
    }
    if (kind === "markdown" || kind === "uri" || kind === "boolean") {
        const token = primitiveToken(cell.data);
        return `s:${kind}:${token ?? boundedFallback(cell.data)}`;
    }
    if (kind === "custom")
        return customFlashValueKey(cell);
    if (kind === "bubble" || kind === "row-id")
        return `s:${kind}:${boundedFallback(cell.data)}`;
    if (kind === "protected" || kind === "drilldown") {
        const copy = primitiveToken(cell.copyData);
        return `s:${kind}:${copy ?? boundedFallback(cell.copyData ?? cell.data)}`;
    }
    const token = primitiveToken(cell.data);
    if (token !== null)
        return `s:${kind}:${token}`;
    const copy = primitiveToken(cell.copyData);
    return `s:${kind}:${copy ?? boundedFallback(cell.data)}`;
}

export function flashPrefersReducedMotion() {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function")
        return true;
    try {
        return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    }
    catch {
        return true;
    }
}

/**
 * Pick at most a constant number of direct-edit anchors for ordering visible
 * derived changes (bounding-box corners + first/last). A large paste never
 * grows the anchor set or turns ordering into an O(changed * pasted) scan.
 */
export function pickFlashAnchors(cells, limit = GLIDE_FLASH_MAX_ANCHORS) {
    const max = Math.max(0, Math.floor(limit));
    if (max === 0 || !Array.isArray(cells) || cells.length === 0)
        return [];
    const out = [];
    const seen = new Set();
    const add = (cell) => {
        if (!cell || out.length >= max)
            return;
        if (!Number.isFinite(cell.row) || !Number.isFinite(cell.col))
            return;
        const key = `${cell.row}:${cell.col}`;
        if (seen.has(key))
            return;
        seen.add(key);
        out.push({ row: cell.row, col: cell.col });
    };
    if (max <= 2) {
        add(cells[0]);
        if (max > 1)
            add(cells[cells.length - 1]);
        return out;
    }
    const signs = [[1, 1], [1, -1], [-1, 1], [-1, -1]];
    const best = [null, null, null, null];
    const bestScore = [Number.POSITIVE_INFINITY, Number.POSITIVE_INFINITY, Number.POSITIVE_INFINITY, Number.POSITIVE_INFINITY];
    for (const cell of cells) {
        if (!cell || !Number.isFinite(cell.row) || !Number.isFinite(cell.col))
            continue;
        for (let i = 0; i < signs.length; i++) {
            const score = cell.row * signs[i][0] + cell.col * signs[i][1];
            if (score < bestScore[i]) {
                bestScore[i] = score;
                best[i] = cell;
            }
        }
    }
    for (const cell of best)
        add(cell);
    if (out.length < max)
        add(cells[0]);
    if (out.length < max)
        add(cells[cells.length - 1]);
    return out;
}

function orderChanges(entries, anchors) {
    if (entries.length <= 1)
        return [...entries];
    const anchorPositions = anchors.length > 0 ? anchors : [];
    const distance = (entry) => {
        let min = Number.POSITIVE_INFINITY;
        for (const anchor of anchorPositions) {
            const d = Math.abs(entry.row - anchor.row) + Math.abs(entry.col - anchor.col);
            if (d < min)
                min = d;
        }
        return min;
    };
    return entries
        .map((entry, index) => ({ entry, index, distance: anchorPositions.length > 0 ? distance(entry) : 0 }))
        .sort((a, b) => {
            if (a.distance !== b.distance)
                return a.distance - b.distance;
            if (a.entry.row !== b.entry.row)
                return a.entry.row - b.entry.row;
            if (a.entry.col !== b.entry.col)
                return a.entry.col - b.entry.col;
            return a.index - b.index;
        })
        .map(item => item.entry);
}

/** Pure cadence plan mirroring Lemon's glideFlash stagger (60ms, decay 0.78,
   14 steps; reduced-motion = one immediate wave). */
export function planFlashOnChangeWaves(entries, opts = {}) {
    if (entries.length === 0)
        return [];
    const reducedMotion = opts.reducedMotion !== undefined
        ? !!opts.reducedMotion
        : flashPrefersReducedMotion();
    const ordered = orderChanges(entries, opts.anchors ?? []);
    const staggerMs = Math.max(0, opts.staggerMs ?? GLIDE_FLASH_STAGGER_MS);
    const maxSteps = Math.max(0, Math.floor(opts.maxSteps ?? GLIDE_FLASH_MAX_STAGGER_STEPS));
    if (reducedMotion || staggerMs === 0)
        return [{ delay: 0, entries: ordered }];
    const delays = [0];
    let elapsed = 0;
    for (let step = 1; step <= maxSteps; step++) {
        elapsed += staggerMs * Math.pow(GLIDE_FLASH_STAGGER_DECAY, step - 1);
        delays.push(Math.round(elapsed));
    }
    const byDelay = new Map();
    ordered.forEach((entry, index) => {
        const delay = delays[Math.min(index, maxSteps)];
        let bucket = byDelay.get(delay);
        if (bucket === undefined) {
            bucket = [];
            byDelay.set(delay, bucket);
        }
        bucket.push(entry);
    });
    return [...byDelay.entries()]
        .sort((a, b) => a[0] - b[0])
        .map(([delay, bucket]) => ({ delay, entries: bucket }));
}

/**
 * Stateful controller used by DataEditor. Call `observe` once per cell the
 * render path asks for; it never calls getCellContent itself.
 */
export function createFlashOnChangeController(options = {}) {
    const {
        onWave = () => {},
        now = () => (typeof performance !== "undefined" ? performance.now() : Date.now()),
        setTimer = (fn, ms) => setTimeout(fn, ms),
        clearTimer = id => clearTimeout(id),
        scheduleMicrotask = (fn) => {
            if (typeof queueMicrotask === "function")
                queueMicrotask(fn);
            else
                Promise.resolve().then(fn);
        },
        reducedMotion,
        directTtlMs = GLIDE_FLASH_DIRECT_TTL_MS,
    } = options;

    const prev = new Map();
    const active = new Map();
    const direct = new Map();
    const locations = new Map();
    const pending = new Map();
    const versions = new Map();
    const timers = new Set();
    let anchors = [];
    let anchorsUntil = 0;
    let pendingScheduled = false;
    let disposed = false;
    let viewEpoch = 0;
    let versionCounter = 0;
    let directToken = 0;

    const resolveReducedMotion = () => {
        if (typeof reducedMotion === "function")
            return !!reducedMotion();
        if (typeof reducedMotion === "boolean")
            return reducedMotion;
        return flashPrefersReducedMotion();
    };

    const trimOldest = (map, limit) => {
        while (map.size > limit) {
            const oldest = map.keys().next().value;
            if (oldest === undefined)
                break;
            map.delete(oldest);
        }
    };

    const bumpVersion = (key) => {
        const next = ++versionCounter;
        versions.set(key, next);
        trimOldest(versions, MAX_TRACKED_KEYS);
        return next;
    };

    const decorate = (key, cell, at) => {
        if (cell.lastUpdated !== undefined) {
            active.delete(key);
            return cell;
        }
        const flash = active.get(key);
        if (flash === undefined)
            return cell;
        if (at >= flash.until) {
            active.delete(key);
            return cell;
        }
        return { ...cell, lastUpdated: flash.stamp, flashDuration: flash.duration };
    };

    const applyWave = (entries, duration, epoch) => {
        if (disposed || epoch !== viewEpoch)
            return;
        const at = now();
        const live = [];
        for (const entry of entries) {
            if (versions.get(entry.key) !== entry.version)
                continue;
            const location = locations.get(entry.key) ?? { row: entry.row, col: entry.col };
            active.set(entry.key, {
                stamp: at,
                duration,
                until: at + GLIDE_FLASH_TTL_MS + GLIDE_FLASH_CLEAR_PAD_MS,
            });
            live.push({
                key: entry.key,
                row: location.row,
                col: location.col,
                version: entry.version,
                stamp: at,
            });
        }
        if (live.length === 0)
            return;
        const cleanupId = setTimer(() => {
            timers.delete(cleanupId);
            for (const item of live) {
                const flash = active.get(item.key);
                if (flash !== undefined && flash.stamp === item.stamp && versions.get(item.key) === item.version)
                    active.delete(item.key);
            }
        }, GLIDE_FLASH_TTL_MS + GLIDE_FLASH_CLEAR_PAD_MS);
        timers.add(cleanupId);
        onWave(live.map(item => ({ row: item.row, col: item.col })));
    };

    const flush = () => {
        if (disposed) {
            pendingScheduled = false;
            return;
        }
        pendingScheduled = false;
        if (pending.size === 0)
            return;
        const entries = [...pending.values()];
        pending.clear();
        const at = now();
        const anchorList = at < anchorsUntil ? anchors : [];
        anchors = [];
        anchorsUntil = 0;
        const steps = planFlashOnChangeWaves(entries, {
            anchors: anchorList,
            reducedMotion: resolveReducedMotion(),
        });
        const duration = flashDurationForCount(entries.length);
        const epoch = viewEpoch;
        for (const step of steps) {
            if (step.delay <= 0) {
                applyWave(step.entries, duration, epoch);
                continue;
            }
            const timer = setTimer(() => {
                timers.delete(timer);
                if (disposed || epoch !== viewEpoch)
                    return;
                const live = step.entries.filter(entry => versions.get(entry.key) === entry.version);
                if (live.length > 0)
                    applyWave(live, duration, epoch);
            }, step.delay);
            timers.add(timer);
        }
    };

    const scheduleFlush = () => {
        if (pendingScheduled)
            return;
        pendingScheduled = true;
        const epoch = viewEpoch;
        scheduleMicrotask(() => {
            if (disposed || epoch !== viewEpoch || !pendingScheduled)
                return;
            flush();
        });
    };

    const observe = ({ row, col, rowKey, colKey, cell }) => {
        if (disposed || !cell || typeof cell !== "object" || rowKey === undefined || colKey === undefined)
            return cell;
        const key = flashKeyFor(rowKey, colKey);
        const signature = flashCellValueKey(cell);
        if (signature === null)
            return cell;
        const at = now();
        if (!locations.has(key) && locations.size >= MAX_TRACKED_KEYS)
            trimOldest(locations, MAX_TRACKED_KEYS - 1);
        locations.set(key, { row, col });
        trimOldest(prev, MAX_TRACKED_KEYS);
        const hadPrev = prev.has(key);
        const previous = prev.get(key);
        prev.set(key, signature);

        if (cell.lastUpdated !== undefined) {
            active.delete(key);
            pending.delete(key);
            direct.delete(key);
            bumpVersion(key);
            return cell;
        }

        if (hadPrev && previous !== signature) {
            const directEntry = direct.get(key);
            if (directEntry !== undefined) {
                if (directEntry.until > at) {
                    direct.delete(key);
                    active.delete(key);
                    pending.delete(key);
                    bumpVersion(key);
                    return cell;
                }
                direct.delete(key);
            }
            active.delete(key);
            const version = bumpVersion(key);
            pending.set(key, { key, row, col, version });
            scheduleFlush();
            return cell;
        }

        return decorate(key, cell, at);
    };

    const markDirectBatch = (cells) => {
        if (disposed || !Array.isArray(cells) || cells.length === 0)
            return;
        const at = now();
        const until = at + directTtlMs;
        const token = ++directToken;
        const keys = [];
        const anchorCandidates = [];
        for (const cell of cells) {
            if (!cell || cell.rowKey === undefined || cell.colKey === undefined)
                continue;
            const key = flashKeyFor(cell.rowKey, cell.colKey);
            keys.push(key);
            direct.set(key, { until, token });
            active.delete(key);
            pending.delete(key);
            bumpVersion(key);
            if (Number.isFinite(cell.row) && Number.isFinite(cell.col))
                anchorCandidates.push(cell);
        }
        if (keys.length === 0)
            return;
        if (anchorCandidates.length > 0) {
            anchors = pickFlashAnchors(anchorCandidates);
            anchorsUntil = until;
        }
        const cleanupId = setTimer(() => {
            timers.delete(cleanupId);
            for (const key of keys) {
                const entry = direct.get(key);
                if (entry !== undefined && entry.token === token)
                    direct.delete(key);
            }
        }, directTtlMs);
        timers.add(cleanupId);
    };

    const markDirect = (cell) => {
        markDirectBatch([cell]);
    };

    const resetState = () => {
        viewEpoch++;
        pendingScheduled = false;
        prev.clear();
        active.clear();
        direct.clear();
        locations.clear();
        pending.clear();
        versions.clear();
        anchors = [];
        anchorsUntil = 0;
        for (const timer of timers)
            clearTimer(timer);
        timers.clear();
    };

    const clearViewport = () => {
        if (disposed)
            return;
        resetState();
    };

    const dispose = () => {
        if (disposed)
            return;
        disposed = true;
        resetState();
    };

    return {
        observe,
        markDirect,
        markDirectBatch,
        clearViewport,
        dispose,
        /** Test/manual flush hook; normal operation flushes in a microtask. */
        flushPending() {
            if (!disposed && pendingScheduled) {
                if (pending.size > 0)
                    flush();
                else
                    pendingScheduled = false;
            }
        },
    };
}
