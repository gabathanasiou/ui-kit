declare const PopoutWindowContextBase: import("react").Context<Window | null>;
export declare const PopoutWindowContext: import("react").Context<Window | null> & {
    Provider: typeof PopoutWindowContextBase.Provider;
};
export declare function usePopoutWindow(): Window | null;
export declare function usePortalTarget(): HTMLElement | null;
export declare function useCurrentDocument(): Document | null;
export declare function useCurrentWindow(): Window | null;
export {};
