/** iOS focus-zoom floor for editable text on a coarse primary pointer. */
export declare const TOUCH_EDITABLE_FONT = "max(16px, 1rem)";
export interface CoarseSize {
    px: number;
    py: number;
    fs: number;
}
export interface CoarseLineSize extends CoarseSize {
    lineHeight: number;
}
export interface CoarseTokens {
    /** Current knob position (0…1) and resolved device flags — useful for
     *  consumers deciding typography floors without re-reading device.ts. */
    scale: number;
    coarse: boolean;
    compact: boolean;
    /** Text inputs (md = dialog/form body, sm = compact chrome). */
    input: {
        md: CoarseLineSize;
        sm: CoarseLineSize;
    };
    /** Buttons (variants + icon-only/minimal shapes). */
    button: {
        subtle: CoarseSize;
        primary: CoarseSize;
        tab: CoarseSize;
        minimal: CoarseLineSize;
        gap: number;
        iconOnly: number;
    };
    /** Editor-chrome / inspector toolbar family. */
    toolbar: {
        toggle: number;
        controlHeight: number;
        controlPx: number;
        controlFs: number;
        inputPx: number;
        inputFs: number;
        numW: number;
        numH: number;
        numFs: number;
        dividerH: number;
        dividerMargin: number;
        pickerHeight: number;
        pickerPx: number;
        pickerFs: number;
        pickerGap: number;
        /** Icon-button toolbar variant horizontal padding (legacy TB_BTN_ICON). */
        btnIconPx: number;
        rowLabelFs: number;
        rowLabelW: number;
        sectionHeaderFs: number;
        icon: number;
        glyph: number;
        btnGap: number;
        btnIconGap: number;
    };
    /** Segmented control (track + chrome variants). */
    seg: {
        trackHeight: number;
        trackDenseHeight: number;
        trackSegmentHeight: number;
        trackDenseSegmentHeight: number;
        trackPaddingX: number;
        trackFs: number;
        trackGap: number;
        chromeHeight: number;
        chromeDenseHeight: number;
    };
    /** Modal footer buttons. */
    modalFooter: CoarseSize;
    /** Menu rows/groups/icons — the canonical catalogue for menu & Glide
     *  integration (see menuDensity.tsx). Values match DropdownMenu's current
     *  useItemSize at both endpoints. */
    menu: {
        row: CoarseLineSize;
        /** Accordion child-row indent added after the row's left padding. */
        indent: number;
        group: {
            px: number;
            pyTop: number;
            pyBottom: number;
            fs: number;
            lineHeight: number;
        };
        /** Compact menu search input (getDropdownClasses.input legacy recipe). */
        input: CoarseLineSize;
        /** Item-manager header (its own recipe, one step above the group label). */
        header: {
            px: number;
            pyTop: number;
            pyBottom: number;
            fs: number;
            lineHeight: number;
        };
        icon: {
            box: number;
            glyph: number;
        };
        /** Inline row action buttons (item manager rename/duplicate/delete). */
        actionButton: {
            box: number;
            glyph: number;
        };
        /** Record-edit lane overlaid on a searchable row. */
        editLane: {
            box: number;
            glyph: number;
        };
        /** Painted Glide lane hit target / menu tap-target floor. */
        touchTarget: number;
        /** Menu card padding (drives sticky back/header offsets). */
        pad: number;
        /** Breathing room for revealed/pinned menu rows. */
        scrollMargin: number;
    };
    /** PickerField chip trigger (closed face). */
    pickerField: {
        chip: {
            px: number;
            py: number;
            fs: number;
        };
        badge: {
            px: number;
            py: number;
            fs: number;
        };
    };
    /** Field/row icon buttons (clear, submit, formula browser). */
    iconButton: {
        box: number;
        icon: number;
    };
    /** Checkbox, Checklist, RadioList and selection footer/check. */
    check: {
        checkboxBox: number;
        mark: number;
        labelFs: number;
        pillPadX: number;
        pillPadY: number;
        gap: number;
        checklistPadX: number;
        checklistPadY: number;
        checklistFs: number;
        checkDim: number;
        radioPadX: number;
        radioPadY: number;
        radioFs: number;
        radioCircle: number;
        selectionCheck: number;
        selectionFooterPadX: number;
        selectionFooterPadY: number;
        selectionFooterFs: number;
        listHeaderFs: number;
        toggleAllFs: number;
        emptyFs: number;
        radioDot: number;
    };
    /** DatePicker cells, nav and chips. */
    datePicker: {
        navPad: number;
        navIcon: number;
        dayHeaderFs: number;
        dayHeaderPy: number;
        cellFs: number;
        cellPy: number;
        monthCellFs: number;
        monthCellPy: number;
        chipFs: number;
        chipPx: number;
        chipPy: number;
        yearW: number;
        headerPadX: number;
        headerPadY: number;
        footerFs: number;
        dot: number;
    };
    /** CardSection header/toggle. */
    cardSection: {
        headPx: number;
        headPy: number;
        headFs: number;
        chevron: number;
        countFs: number;
        gap: number;
        bodyPad: number;
        bodyGap: number;
        countPadX: number;
    };
    /** NumberInput steppers and box floor. */
    numberInput: {
        stepperW: number;
        bareStepperW: number;
        chevron: number;
        bareChevron: number;
        minHeight: number;
        stepOverhang: number;
    };
    /** Modal chrome (header/flat/footer/reset) — replaces hand-written pairs. */
    modal: {
        headerPx: number;
        headerPy: number;
        headerFs: number;
        flatPx: number;
        flatPy: number;
        flatFs: number;
        flatGap: number;
        footerPx: number;
        footerPy: number;
        resetPx: number;
        resetPy: number;
        resetFs: number;
        resetGlyph: number;
    };
    /** Confirm/prompt/alert dialog body rhythm. */
    dialog: {
        gap: number;
        descFs: number;
    };
    /** Tooltip bubble chrome. */
    tooltip: {
        px: number;
        py: number;
        fs: number;
    };
    /** Meta text (counts, details, empty states, chips) + small gaps. */
    meta: {
        fs: number;
        xsFs: number;
        mdFs: number;
        lineHeight: number;
        gap: number;
    };
    /** Floating editor chrome panel (.ui-chrome). */
    chrome: {
        pad: number;
        radius: number;
    };
    /** Rich-text editor surface padding. */
    editor: {
        padX: number;
        padY: number;
        tokenPadX: number;
        suggestionW: number;
        suggestionH: number;
    };
    /** FormulaBrowser rows/categories. */
    formulaBrowser: {
        rowHeight: number;
        categoryHeight: number;
        simpleRowPadX: number;
        simpleRowPadY: number;
        rowFs: number;
        categoryFs: number;
        labelFs: number;
        titleFs: number;
        metaFs: number;
        detailFs: number;
        railWidth: number;
        detailsWidth: number;
        panePad: number;
        previewMaxHeight: number;
    };
    /** Glide grid vertical track + painted chrome (at scale 0 = desktop). */
    glide: {
        rowHeight: number;
        headerHeight: number;
        fontSize: number;
        headerFontSize: number;
        cellPadX: number;
        cellPadY: number;
        glyph: number;
        metaFs: number;
        smallFs: number;
        annotationLane: number;
        annotationIcon: number;
        sectionPad: number;
        sectionGap: number;
    };
    /** Format toolbar color swatch + its glyph. */
    formatSwatch: number;
    formatSwatchGlyph: number;
    /** DragGrip handle. */
    dragGrip: {
        pad: number;
        icon: number;
    };
}
export interface CoarseTokenOptions {
    /** Request compact menu/input/button density. Honoured only on fine
     *  pointers; coarse pointers always keep the coarse tokens. */
    compact?: boolean;
}
/** The resolved CSS variable map for a scale/device (pure; unit-testable). */
export declare function coarseTokenCssVars(scale?: number, options?: {
    coarse?: boolean;
    compact?: boolean;
}): Record<string, string>;
/** Canonical CSS variable name for a token path (`'menu.row.px'` →
 *  `'--ui-menu-row-px'`). */
export declare function coarseCssVar(path: string): string;
/** Publish the resolved tokens + touch-floor flag to the document root. Safe
 *  to call repeatedly (setCoarseScale triggers it automatically). */
export declare function syncCoarseCssVars(): void;
/** Pure token resolver — the same interpolation `coarsePx` applies, with an
 *  explicit coarse flag so Node tests can pin every endpoint/stop. */
export declare function resolveCoarseTokens(scale: number, options?: {
    coarse?: boolean;
    compact?: boolean;
}): CoarseTokens;
/** Reactive canonical coarse tokens for the current component tree. Derived
 *  from `useCoarseScale` + `coarsePx`, so a live `setCoarseScale()` change
 *  re-renders with the interpolated values. */
export declare function useCoarseTokens(options?: CoarseTokenOptions): CoarseTokens;
