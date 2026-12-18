import React from 'react';
export interface ModalProps {
    open: boolean;
    onClose: () => void;
    title: string;
    icon?: React.ReactNode;
    width?: string;
    footer?: React.ReactNode;
    children: React.ReactNode;
    onReset?: () => void;
    /** Stack/zoom/size transitions on this instance (default true). */
    morph?: boolean;
    /** Surface mode (roadmap 302). Defaults to the ambient ThemeScope's mode,
       then to `dark` — the app's overlay language. `light` renders a white
       shell; every child that reads kit tokens follows. */
    theme?: 'light' | 'dark';
    /** Header-band treatment: `neutral` (default) keeps the standard light/dark
       modal and SUPPRESSES the accent inside (the normal checkbox/menu/date
       states go neutral); `accent` uses the project surface ladder — strong
       accent-950 header (the app-header look), pale accent body, accent-100
       wells/footer — and keeps selection/hover/checked on the accent. */
    surface?: 'neutral' | 'accent';
    /** Project identity for the accent ladder + interaction accent. Defaults to
       the ambient ThemeScope's accent; otherwise the neutral zinc seed. A
       neutral surface maps this to zinc for its whole subtree, except a nested
       accent-only ThemeProvider/ThemeScope (a manual Lego override). */
    accent?: 'zinc' | 'blue' | 'emerald';
    /** Lock the modal open (default true): Esc/backdrop/overlay-touch/X are
       no-ops and the X button is hidden — the caller decides when it closes
       (e.g. the Project Manager when no project is open). */
    closable?: boolean;
    /** Block BACKDROP dismissal only (default true) — a click/tap outside the
       modal is a no-op, while Esc, the X and the caller's buttons still work.
       Dialogs use it so every type "needs attention": pick an explicit action,
       the backdrop never dismisses. */
    dismissOnBackdrop?: boolean;
    /** Flat "dialog" chrome: no header bar or footer bar (no borders/bands) —
       the title row and the footer row sit on the same surface as the body.
       The Dialog (confirm/prompt/alert) renders through this mode. Same
       animations, drag and Enter-confirm as the regular chrome. */
    flat?: boolean;
    /** Fit the card inside the shared visible frame (roadmap 452): clamp height
       to `readFrame().usable` even while the iOS keyboard is up, keep the body
       scrollable with a reachable footer, and let the whole card scroll when
       header + footer alone cannot fit. Defaults to legacy behaviour. */
    fit?: 'visible-if-needed';
}
export default function Modal({ open, onClose, title, icon, width, footer, children, onReset, morph, flat, fit, closable, dismissOnBackdrop, theme: themeProp, surface: surfaceProp, accent: accentProp, }: ModalProps): React.JSX.Element;
export declare function ModalFooter({ children }: {
    children: React.ReactNode;
}): React.JSX.Element;
