import * as React from "react";
import { createPortal } from "react-dom";
import ClickOutsideContainer from "../click-outside-container/click-outside-container.js";
import { makeCSSStyle, ThemeContext } from "../../common/styles.js";
import { isEditableGridCell, isInnerOnlyCell, isObjectEditorCallbackResult, } from "../data-grid/data-grid-types.js";
import { DataGridOverlayEditorStyle } from "./data-grid-overlay-editor-style.js";
import { useStayOnScreen } from "./use-stay-on-screen.js";
import { localOverlayPosition, portalOverlayOrigin } from "./overlay-position.js";
const DataGridOverlayEditor = p => {
    const { target, content, onFinishEditing: onFinishEditingIn, forceEditMode, initialValue, imageEditorOverride, markdownDivCreateNode, highlight, className, theme, id, cell, bloom, portalElementRef, overlayBridge, getOverlayTarget, validateCell, getCellRenderer, provideEditor, isOutsideClick, customEventTarget, activation, pickerInputMode = "search", } = p;
    const portalElement = portalElementRef?.current ?? (typeof document === "undefined" ? null : document.getElementById("portal"));
    /* fork: portal-local overlay geometry — floating-engine overlay coordinator
       bridge: hosts that supply the shared floating-engine bridge delegate
       placement + keyboard page reveal to the coordinator (one gap, live cell
       follow, settle scroll, residual clamp). Portals without a bridge keep the
       legacy padding-box origin placement below. */
    const bridged = overlayBridge !== undefined && overlayBridge !== null;
    const targetRef = React.useRef(target);
    targetRef.current = target;
    const cellRef = React.useRef(cell);
    cellRef.current = cell;
    const getLiveTarget = React.useCallback(() => {
        const resolver = getOverlayTarget;
        if (resolver !== undefined) {
            try {
                const live = resolver(cellRef.current);
                if (live !== null && live !== undefined && live.width > 0 && live.height > 0)
                    return live;
            }
            catch {
                // Keep the snapshot target if the grid is mid-teardown.
            }
        }
        return targetRef.current;
    }, [getOverlayTarget]);
    const [bridgeState, setBridgeState] = React.useState(null);
    React.useLayoutEffect(() => {
        if (!bridged)
            return undefined;
        let cancelled = false;
        let raf;
        const update = () => {
            raf = undefined;
            if (cancelled)
                return;
            /* The bridge is the sole coordinator: it follows the cell during a
               keyboard burst, scrolls only the page by the minimal shortfall at
               settle, remeasures the live cell before the residual clamp and
               returns the final layer-local placement with ONE gap. */
            const placement = overlayBridge.coordinate(getLiveTarget);
            if (placement === null || placement === undefined)
                return;
            const live = placement.client;
            const local = placement.local;
            const next = { x: local.x, y: local.y, width: local.width, height: local.height, clientX: live.x, clientY: live.y, clientWidth: live.width, clientHeight: live.height };
            setBridgeState(prev => (prev !== null
                && Math.abs(prev.x - next.x) < 0.01
                && Math.abs(prev.y - next.y) < 0.01
                && Math.abs(prev.width - next.width) < 0.01
                && Math.abs(prev.height - next.height) < 0.01
                && Math.abs(prev.clientX - next.clientX) < 0.01
                && Math.abs(prev.clientY - next.clientY) < 0.01
                && Math.abs(prev.clientWidth - next.clientWidth) < 0.01
                && Math.abs(prev.clientHeight - next.clientHeight) < 0.01) ? prev : next);
        };
        const schedule = () => {
            if (cancelled || raf !== undefined)
                return;
            raf = requestAnimationFrame(update);
        };
        update();
        const stop = overlayBridge.observe(schedule);
        return () => {
            cancelled = true;
            if (raf !== undefined)
                cancelAnimationFrame(raf);
            stop();
        };
    }, [bridged, overlayBridge, getLiveTarget, cell === undefined ? -1 : cell[0], cell === undefined ? -1 : cell[1]]);
    const [portalOrigin, setPortalOrigin] = React.useState(() => portalOverlayOrigin(portalElement));
    React.useLayoutEffect(() => {
        if (bridged)
            return undefined;
        const update = () => {
            const next = portalOverlayOrigin(portalElement);
            setPortalOrigin(prev => prev?.x === next?.x && prev?.y === next?.y ? prev : next);
        };
        update();
        const win = portalElement?.ownerDocument?.defaultView ?? null;
        if (win === null)
            return undefined;
        const vv = win.visualViewport;
        win.addEventListener("resize", update);
        vv?.addEventListener("scroll", update);
        vv?.addEventListener("resize", update);
        return () => {
            win.removeEventListener("resize", update);
            vv?.removeEventListener("scroll", update);
            vv?.removeEventListener("resize", update);
        };
    }, [portalElement, bridged]);
    const usingBridge = bridged && bridgeState !== null;
    const renderTarget = usingBridge
        ? { x: bridgeState.clientX, y: bridgeState.clientY, width: bridgeState.clientWidth, height: bridgeState.clientHeight }
        : target;
    const localTarget = usingBridge
        ? { x: bridgeState.x, y: bridgeState.y }
        : localOverlayPosition(target, portalOrigin ?? { x: 0, y: 0 });
    const [tempValue, setTempValueRaw] = React.useState(forceEditMode ? content : undefined);
    /* fork: a forceEditMode open seeds tempValue with content. Track where the
       live value came from instead of guessing from it:
       - "seed": the opening seed — a typed opening key for a text editor, or
         the trailing blank row's content;
       - "baseline": the editor restored the stored value via onBaselineChange
         without reporting an edit (type-to-open pickers);
       - "edited": the editor called onChange (a pick, typed edit or clear).
       Dismissing untouched commits nothing only for a seed that is not a
       value: a blank-row open (no initialValue) or a restored baseline. A
       typed key on a text editor (still "seed") commits as before. Explicit
       onFinishedEditing values that differ from content always pass through. */
    const seedStateRef = React.useRef("seed");
    const skipSeededCommit = () => forceEditMode && seedStateRef.current !== "edited"
        && (initialValue === undefined || seedStateRef.current === "baseline");
    const lastValueRef = React.useRef(tempValue ?? content);
    lastValueRef.current = tempValue ?? content;
    const [isValid, setIsValid] = React.useState(() => {
        if (validateCell === undefined)
            return true;
        return !(isEditableGridCell(content) && validateCell?.(cell, content, lastValueRef.current) === false);
    });
    const onFinishEditing = React.useCallback((newCell, movement) => {
        onFinishEditingIn(isValid ? newCell : undefined, movement);
    }, [isValid, onFinishEditingIn]);
    const setTempValue = React.useCallback((newVal) => {
        seedStateRef.current = "edited";
        if (validateCell !== undefined && newVal !== undefined && isEditableGridCell(newVal)) {
            const validResult = validateCell(cell, newVal, lastValueRef.current);
            if (validResult === false) {
                setIsValid(false);
            }
            else if (typeof validResult === "object") {
                newVal = validResult;
                setIsValid(true);
            }
            else {
                setIsValid(true);
            }
        }
        setTempValueRaw(newVal);
    }, [cell, validateCell]);
    /* Editors call onBaselineChange to restore a stored/display value without
       reporting an edit (the opening key stayed only a search query). It is
       honoured before any real onChange; after onChange it is ignored so a
       late baseline can never clobber a user edit or controlled clear. */
    const setBaselineValue = React.useCallback((newVal) => {
        if (seedStateRef.current === "edited")
            return;
        seedStateRef.current = "baseline";
        setTempValueRaw(newVal);
    }, []);
    const finished = React.useRef(false);
    const customMotion = React.useRef(undefined);
    const onClickOutside = React.useCallback(() => {
        onFinishEditing(skipSeededCommit() ? undefined : tempValue, [0, 0]);
        finished.current = true;
    }, [tempValue, onFinishEditing, forceEditMode, initialValue]);
    const onEditorFinished = React.useCallback((newValue, movement) => {
        /* An explicit finish keeps its payload even without onChange (custom
           commit cells, direct clears). Only the unchanged opening content is
           suppressed while the opening seed is not an edit; a different value
           (including an empty cleared cell) always commits. */
        const value = newValue !== undefined && skipSeededCommit() && newValue === content
            ? undefined
            : newValue;
        onFinishEditing(value, movement ?? customMotion.current ?? [0, 0]);
        finished.current = true;
    }, [onFinishEditing, content, forceEditMode, initialValue]);
    const onKeyDown = React.useCallback(async (event) => {
        let save = false;
        if (event.key === "Escape") {
            event.stopPropagation();
            event.preventDefault();
            customMotion.current = [0, 0];
        }
        else if (event.key === "Enter" &&
            // The shift key is reserved for multi-line editing
            // to allow inserting new lines without closing the editor.
            !event.shiftKey) {
            event.stopPropagation();
            event.preventDefault();
            customMotion.current = [0, 1];
            save = true;
        }
        else if (event.key === "Tab") {
            event.stopPropagation();
            event.preventDefault();
            customMotion.current = [event.shiftKey ? -1 : 1, 0];
            save = true;
        }
        window.setTimeout(() => {
            if (!finished.current && customMotion.current !== undefined) {
                onFinishEditing(save && !skipSeededCommit() ? tempValue : undefined, customMotion.current);
                finished.current = true;
            }
        }, 0);
    }, [onFinishEditing, tempValue, forceEditMode, initialValue]);
    const targetValue = tempValue ?? content;
    const [editorProvider, useLabel] = React.useMemo(() => {
        if (isInnerOnlyCell(content))
            return [];
        const cellWithLocation = { ...content, location: cell, activation };
        const external = provideEditor?.(cellWithLocation);
        if (external !== undefined)
            return [external, false];
        return [getCellRenderer(content)?.provideEditor?.(cellWithLocation), false];
    }, [cell, content, getCellRenderer, provideEditor, activation]);
    const { ref, style: stayOnScreenStyle } = useStayOnScreen();
    let pad = true;
    let editor;
    let style = true;
    let styleOverride;
    if (editorProvider !== undefined) {
        pad = editorProvider.disablePadding !== true;
        style = editorProvider.disableStyling !== true;
        const isObjectEditor = isObjectEditorCallbackResult(editorProvider);
        if (isObjectEditor) {
            styleOverride = editorProvider.styleOverride;
        }
        const CustomEditor = isObjectEditor ? editorProvider.editor : editorProvider;
        editor = (React.createElement(CustomEditor, { portalElementRef: portalElementRef, isHighlighted: highlight, activation: activation, onChange: setTempValue, onBaselineChange: setBaselineValue, value: targetValue, initialValue: initialValue, onFinishedEditing: onEditorFinished, validatedSelection: isEditableGridCell(targetValue) ? targetValue.selectionRange : undefined, forceEditMode: forceEditMode, target: renderTarget, imageEditorOverride: imageEditorOverride, markdownDivCreateNode: markdownDivCreateNode, isValid: isValid, theme: theme, pickerInputMode: pickerInputMode }));
    }
    styleOverride = { ...styleOverride, ...(usingBridge ? null : stayOnScreenStyle) };
    /* fork: exact vertical centring. The theme's line rhythm is known here, so
       the pad top that centres the text in the CELL (the box is bloom px
       taller) is computed per cell instead of a hardcoded 28px guess. */
    {
        const _fontPx = parseFloat(theme.editorFontSize) || 12;
        const _linePx = _fontPx * (typeof theme.lineHeight === "number" ? theme.lineHeight : 1.4);
        const _padTop = Math.max(0, (renderTarget.height - _linePx) / 2);
        /* fork: coarse-pointer editor typography vars. The native input keeps
           its 16px computed font before focus (no WebKit focus zoom); coarse
           CSS transform-scales ONLY the native input/textarea by this scale,
           with inverse width/height compensation, so its glyphs/caret visually
           match the canvas font while layout and hit box stay the cell. Large
           user font sizes stay at scale 1. */
        const _nativeFontPx = Math.max(16, _fontPx);
        const _fontScale = _fontPx / _nativeFontPx;
        const _fontScaleInverse = 1 / _fontScale;
        // The box IS the cell: same rect, same height.
        styleOverride = {
            ...styleOverride,
            "--fork-editor-top": `${_padTop}px`,
            "--fork-editor-native-font-size": `${_nativeFontPx}px`,
            "--fork-editor-font-scale": `${_fontScale}`,
            "--fork-editor-font-scale-inverse": `${_fontScaleInverse}`,
            height: `${renderTarget.height}px`,
        };
    }
    // Consider imperatively creating and adding the element to the dom?
    if (portalElement === null) {
        // eslint-disable-next-line no-console
        console.error('Cannot open Data Grid overlay editor, because portal not found. Please, either provide a portalElementRef or add `<div id="portal" />` as the last child of your `<body>`.');
        return null;
    }
    let classWrap = style ? "gdg-style" : "gdg-unstyle";
    if (!isValid) {
        classWrap += " gdg-invalid";
    }
    if (pad) {
        classWrap += " gdg-pad";
    }
    const bloomX = bloom?.[0] ?? 1;
    const bloomY = bloom?.[1] ?? 1;
    return createPortal(React.createElement(ThemeContext.Provider, { value: theme },
        React.createElement(ClickOutsideContainer, { style: makeCSSStyle(theme), className: className, onClickOutside: onClickOutside, isOutsideClick: isOutsideClick, customEventTarget: customEventTarget },
            React.createElement(DataGridOverlayEditorStyle, { ref: ref, id: id, "data-glide-overlay": "", className: classWrap, style: styleOverride, as: useLabel === true ? "label" : undefined, /* fork: exactly the cell rect — no bloom offset; localTarget is relative to the portal containing block or measured floating space */ targetX: localTarget.x, targetY: localTarget.y, targetWidth: renderTarget.width, targetHeight: renderTarget.height },
                React.createElement("div", { className: "gdg-clip-region", onKeyDown: onKeyDown }, editor)))), portalElement);
};
export default DataGridOverlayEditor;
