'use strict';

/** @import * as CSS from "./csstype.index.d.ts" */

const __HTMLJS_IMPL = (() => {
    const EVENT_PROPS = new Set(/** @type {const} */ ([
        "onAbort",
        "onAnimationCancel",
        "onAnimationEnd",
        "onAnimationIteration",
        "onAnimationStart",
        "onAuxClick",
        "onBeforeInput",
        "onBeforeMatch",
        "onBeforeToggle",
        "onBlur",
        "onCancel",
        "onCanPlay",
        "onCanPlayThrough",
        "onChange",
        "onClick",
        "onClose",
        "onCommand",
        "onCompositionEnd",
        "onCompositionStart",
        "onCompositionUpdate",
        "onContentVisibilityAutoStateChange",
        "onContextLost",
        "onContextMenu",
        "onContextRestored",
        "onCopy",
        "onCueChange",
        "onCut",
        "onDblClick",
        "onDrag",
        "onDragEnd",
        "onDragEnter",
        "onDragLeave",
        "onDragOver",
        "onDragStart",
        "onDrop",
        "onDurationChange",
        "onEmptied",
        "onEncrypted",
        "onEnded",
        "onError",
        "onFocus",
        "onFocusIn",
        "onFocusOut",
        "onFormData",
        "onFullscreenChange",
        "onFullscreenError",
        "onGotPointerCapture",
        "onInput",
        "onInvalid",
        "onKeydown",
        "onKeypress",
        "onKeyup",
        "onLoad",
        "onLoadedData",
        "onLoadedMetadata",
        "onLoadStart",
        "onLostPointerCapture",
        "onMouseDown",
        "onMouseEnter",
        "onMouseLeave",
        "onMouseMove",
        "onMouseOut",
        "onMouseOver",
        "onMouseUp",
        "onPaste",
        "onPause",
        "onPlay",
        "onPlaying",
        "onPointerCancel",
        "onPointerDown",
        "onPointerEnter",
        "onPointerLeave",
        "onPointerMove",
        "onPointerOut",
        "onPointerOver",
        "onPointerRawUpdate",
        "onPointerUp",
        "onProgress",
        "onRateChange",
        "onReset",
        "onResize",
        "onScroll",
        "onScrollEnd",
        "onSecurityPolicyViolation",
        "onSeeked",
        "onSeeking",
        "onSelect",
        "onSelectionChange",
        "onSelectStart",
        "onSlotChange",
        "onStalled",
        "onSubmit",
        "onSuspend",
        "onTimeUpdate",
        "onToggle",
        "onTouchCancel",
        "onTouchEnd",
        "onTouchMove",
        "onTouchStart",
        "onTransitionCancel",
        "onTransitionEnd",
        "onTransitionRun",
        "onTransitionStart",
        "onVolumeChange",
        "onWaiting",
        "onWebkitAnimationEnd",
        "onWebkitAnimationIteration",
        "onWebkitAnimationStart",
        "onWebkitTransitionEnd",
        "onWheel"
    ]));
    const EVENT_PROPS_LOWERCASE = new Set([...EVENT_PROPS].map(eventProp => eventProp.toLowerCase()));

    const PROP_REMAPPING = new Map([
        ["ondoubleclick", "ondblclick"],
        ["for", "htmlFor"],
        ["class", "className"]
    ]);

    const EASY_PROPS = new Set([
        "id",
        "name",
        "value",
        "disabled",
        "title",
        "tabIndex",
        "type",
        "checked",
        "action",
        "target",
        "method",
        "src",
        "controls",
        "enctype",
        "multiple",
        "href",
        "download",
        "selected",
        "for",
        "htmlFor",
        "class",
        "className",
        "maxLength",
        "width",
        "height"
    ]);

    const Fragment = Symbol.for("react.fragment");
    const jsx = (type, props) => {
        let element = domCreateElement({type, props});
        if (!(element instanceof Array)) {
            element = [element];
        }

        if (element.length === 1) {
            return element[0];
        } else {
            return element;
        }

    }
    const jsxDEV = jsx;
    const jsxs = (type, props) => {
        const element = domCreateElement({type, props});
        if (!(element instanceof Array)) {
            return [element];
        } else {
            return element;
        }
    }

    let unusedIDCount = 1;
    function unusedID() {
        let id = "__u-";
        let idNumber = ++unusedIDCount;
        while (idNumber > 0) {
            id += ALPHABET[idNumber % ALPHABET.length];
            idNumber = Math.floor(idNumber / ALPHABET.length);
        }

        return id;
    }

    /** @type {Map<Node, () => (() => void) | undefined} */
    const OnAddEvents = new Map();
    /** @type {Map<Node, () => void} */
    const OnRemoveEvents = new Map();
    window.addEventListener("load", () => {
        const observationFunction = () => {
            for (const [onAddNode, onAdd] of OnAddEvents) {
                if (document.contains(onAddNode) !== null) {
                    // Remove event before calling as onAdd could mutate document and cause another observation
                    OnAddEvents.delete(onAddNode);
                    const onRemove = onAdd();
                    if (typeof onRemove === "function") {
                        OnRemoveEvents.set(onAddNode, onRemove);
                    }
                }
            }
            for (const [onRemoveNode, onRemove] of OnRemoveEvents) {
                if (document.contains(onRemoveNode) === null) {
                    // Remove event before calling as onRemove could mutate document and cause another observation
                    OnRemoveEvents.delete(onRemoveNode);
                    onRemove();
                }
            }
        }

        const observer = new MutationObserver(observationFunction);
        observer.observe(document.body, {childList: true, subtree: true});
        observationFunction();
    })

    const stringNumbers = new Set(["flex", "flexGrow", "zIndex", "opacity", "fontWeight"]);

    /**
     * @param {string} key 
     * @param {number | string} value 
     */
    const styleKeyValueMapper = (key, value) => {
        if (typeof value === "number") {
            if (stringNumbers.has(key)) {
                return value.toString();
            } else {
                return `${value}px`;
            }
        } else {
            return value;
        }
    }

    /**
     * @param {any} item 
     */
    const domProcessSingle = (item) => {
        item.props ??= {};

        const element = document.createElement(item.type);
        for (let prop in item.props) {
            const value = item.props[prop];
            prop = PROP_REMAPPING.get(prop.toLowerCase()) ?? prop;

            if (EASY_PROPS.has(prop)) {
                element[prop] = value;
                continue;
            } else if (prop.startsWith("data-")) {
                element.setAttribute(prop, value);
                continue;
            }

            const eventProp = prop.toLowerCase();
            if (EVENT_PROPS_LOWERCASE.has(eventProp)) {
                element.addEventListener(eventProp.slice(2), value);
            }
        }

        if (item.props.style !== undefined) {
            for (const styleProp in item.props.style) {
                element.style[styleProp] = styleKeyValueMapper(styleProp, item.props.style[styleProp]);
            }
        }

        for (const child of domCreateElement(item.props?.children ?? [])) {
            element.appendChild(child);
        }

        if (item.props.onAdd !== undefined) {
            OnAddEvents.set(element, item.props.onAdd);
        }

        return element;
    }

    /**
     * @param {any[]} items 
     */
    const domProcessMultiple = (items) => {
        items ??= [];

        /** @type {HTMLElement[]} */
        const elements = [];

        for (const item of items) {
            if (item instanceof Array) {
                for (const element of domProcessMultiple(item)) {
                    elements.push(element);
                }
            } else {
                for (const element of domCreateElement(item)) {
                    elements.push(element);
                }
            }
        }

        return elements;
    }

    /**
     * @param {any} item
     */
    const domCreateElement = (item) => {
        item ??= "";
        if (item instanceof Array) {
            return domProcessMultiple(item);
        } else if (typeof item === "string" || typeof item === "number" || typeof item === "bigint" || typeof item === "boolean") {
            return [document.createTextNode(item)];
        } else if (item instanceof Node) {
            return [item];
        } else if (item.type !== undefined) {
            if (item.type === Fragment) {
                let children = item.props?.children ?? [];
                if (!(children instanceof Array)) {
                    children = [children];
                }
                return domProcessMultiple(children);
            } else if (typeof item.type === "function") {
                return domCreateElement(item.type(item.props));
            } else {
                return [domProcessSingle(item)];
            }
        } else {
            console.error(item);
            throw new Error(`Item passed to domCreateElement was not a valid item ^`);
        }
    }

    return {
        Fragment,
        jsx,
        jsxDEV,
        jsxs,

        domCreateElement,
        EVENT_PROPS,
    };
})();

/**
 * @param {string} type 
 * @param {{
 *     onAbort?: (ev: Event) => void
 *     onAnimationCancel?: (ev: AnimationEvent) => void
 *     onAnimationEnd?: (ev: AnimationEvent) => void
 *     onAnimationIteration?: (ev: AnimationEvent) => void
 *     onAnimationStart?: (ev: AnimationEvent) => void
 *     onAuxClick?: (ev: PointerEvent) => void
 *     onBeforeInput?: (ev: InputEvent) => void
 *     onBeforeMatch?: (ev: Event) => void
 *     onBeforeToggle?: (ev: ToggleEvent) => void
 *     onBlur?: (ev: FocusEvent) => void
 *     onCancel?: (ev: Event) => void
 *     onCanPlay?: (ev: Event) => void
 *     onCanPlayThrough?: (ev: Event) => void
 *     onChange?: (ev: Event) => void
 *     onClick?: (ev: PointerEvent) => void
 *     onClose?: (ev: Event) => void
 *     onCommand?: (ev: CommandEvent) => void
 *     onCompositionEnd?: (ev: CompositionEvent) => void
 *     onCompositionStart?: (ev: CompositionEvent) => void
 *     onCompositionUpdate?: (ev: CompositionEvent) => void
 *     onContentVisibilityAutoStateChange?: (ev: ContentVisibilityAutoStateChangeEvent) => void 
 *     onContextLost?: (ev: Event) => void
 *     onContextMenu?: (ev: PointerEvent) => void
 *     onContextRestored?: (ev: Event) => void
 *     onCopy?: (ev: ClipboardEvent) => void
 *     onCueChange?: (ev: Event) => void
 *     onCut?: (ev: ClipboardEvent) => void
 *     onDblClick?: (ev: MouseEvent) => void
 *     onDrag?: (ev: DragEvent) => void
 *     onDragEnd?: (ev: DragEvent) => void
 *     onDragEnter?: (ev: DragEvent) => void
 *     onDragLeave?: (ev: DragEvent) => void
 *     onDragOver?: (ev: DragEvent) => void
 *     onDragStart?: (ev: DragEvent) => void
 *     onDrop?: (ev: DragEvent) => void
 *     onDurationChange?: (ev: Event) => void
 *     onEmptied?: (ev: Event) => void
 *     onEncrypted?: (ev: MediaEncryptedEvent) => void
 *     onEnded?: (ev: Event) => void
 *     onError?: (ev: Event) => void
 *     onFocus?: (ev: FocusEvent) => void
 *     onFocusIn?: (ev: FocusEvent) => void
 *     onFocusOut?: (ev: FocusEvent) => void
 *     onFormData?: (ev: FormDataEvent) => void
 *     onFullscreenChange?: (ev: Event) => void
 *     onFullscreenError?: (ev: Event) => void
 *     onGotPointerCapture?: (ev: PointerEvent) => void
 *     onInput?: (ev: InputEvent) => void
 *     onInvalid?: (ev: Event) => void
 *     onKeydown?: (ev: KeyboardEvent) => void
 *     onKeypress?: (ev: KeyboardEvent) => void
 *     onKeyup?: (ev: KeyboardEvent) => void
 *     onLoad?: (ev: Event) => void
 *     onLoadedData?: (ev: Event) => void
 *     onLoadedMetadata?: (ev: Event) => void
 *     onLoadStart?: (ev: Event) => void
 *     onLostPointerCapture?: (ev: PointerEvent) => void
 *     onMouseDown?: (ev: MouseEvent) => void
 *     onMouseEnter?: (ev: MouseEvent) => void
 *     onMouseLeave?: (ev: MouseEvent) => void
 *     onMouseMove?: (ev: MouseEvent) => void
 *     onMouseOut?: (ev: MouseEvent) => void
 *     onMouseOver?: (ev: MouseEvent) => void
 *     onMouseUp?: (ev: MouseEvent) => void
 *     onPaste?: (ev: ClipboardEvent) => void
 *     onPause?: (ev: Event) => void
 *     onPlay?: (ev: Event) => void
 *     onPlaying?: (ev: Event) => void
 *     onPointerCancel?: (ev: PointerEvent) => void
 *     onPointerDown?: (ev: PointerEvent) => void
 *     onPointerEnter?: (ev: PointerEvent) => void
 *     onPointerLeave?: (ev: PointerEvent) => void
 *     onPointerMove?: (ev: PointerEvent) => void
 *     onPointerOut?: (ev: PointerEvent) => void
 *     onPointerOver?: (ev: PointerEvent) => void
 *     onPointerRawUpdate?: (ev: PointerEvent) => void
 *     onPointerUp?: (ev: PointerEvent) => void
 *     onProgress?: (ev: Event) => void
 *     onRateChange?: (ev: Event) => void
 *     onReset?: (ev: Event) => void
 *     onResize?: (ev: Event) => void
 *     onScroll?: (ev: Event) => void
 *     onScrollEnd?: (ev: Event) => void
 *     onSecurityPolicyViolation?: (ev: SecurityPolicyViolationEvent) => void
 *     onSeeked?: (ev: Event) => void
 *     onSeeking?: (ev: Event) => void
 *     onSelect?: (ev: Event) => void
 *     onSelectionChange?: (ev: Event) => void
 *     onSelectStart?: (ev: Event) => void
 *     onSlotChange?: (ev: Event) => void
 *     onStalled?: (ev: Event) => void
 *     onSubmit?: (ev: SubmitEvent) => void
 *     onSuspend?: (ev: Event) => void
 *     onTimeUpdate?: (ev: Event) => void
 *     onToggle?: (ev: ToggleEvent) => void
 *     onTouchCancel?: (ev: TouchEvent) => void
 *     onTouchEnd?: (ev: TouchEvent) => void
 *     onTouchMove?: (ev: TouchEvent) => void
 *     onTouchStart?: (ev: TouchEvent) => void
 *     onTransitionCancel?: (ev: TransitionEvent) => void
 *     onTransitionEnd?: (ev: TransitionEvent) => void
 *     onTransitionRun?: (ev: TransitionEvent) => void
 *     onTransitionStart?: (ev: TransitionEvent) => void
 *     onVolumeChange?: (ev: Event) => void
 *     onWaiting?: (ev: Event) => void
 *     onWheel?: (ev: WheelEvent) => void
 * } & {
 *     style?: CSS.Properties
 * } & {
 *     id?: string
 *     name?: string
 *     value?: string
 *     disabled?: boolean
 *     title?: string
 *     tabIndex?: number
 *     type?: string
 *     checked?: boolean
 *     action?: string
 *     target?: "_blank" | "_self" | "_parent" | "_top"
 *     method?: "GET" | "POST" | "PUT" | "DELETE"
 *     src?: string
 *     controls?: boolean
 *     enctype?: string
 *     multiple?: boolean
 *     href?: string
 *     download?: string
 *     selected?: boolean
 *     for?: string
 *     htmlFor?: string
 *     class?: string
 *     className?: string
 *     maxLength?: number
 *     width?: number
 *     height?: number
 * }} props 
 * @returns {HTMLElement}
 */
function htmljs(type, props) {
    return __HTMLJS_IMPL.domCreateElement({type, props})[0];
}

/*
// UNCOMMENT TO MAKE INTO MODULE
export const jsx = __HTMLJS_IMPL.jsx;
export const jsxDEV = __HTMLJS_IMPL.jsxDEV;
export const jsxs = __HTMLJS_IMPL.jsxs;
export const Fragment = __HTMLJS_IMPL.Fragment;
*/