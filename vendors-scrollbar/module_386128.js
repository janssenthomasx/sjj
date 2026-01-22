/**
 * Module: module_386128
 * Original ID: 386128
 */

e => {

    "use strict";
    e.exports = function() {

        return {

            handlers: ["click-rail",
                "drag-scrollbar",
                "keyboard",
                "wheel",
                "touch"],
            maxScrollbarLength: null,
            minScrollbarLength: null,
            scrollXMarginOffset: 0,
            scrollYMarginOffset: 0,
            suppressScrollX: !1,
            suppressScrollY: !1,
            swipePropagation: !0,
            swipeEasing: !0,
            useBothWheelAxes: !1,
            wheelPropagation: !1,
            wheelSpeed: 1,
            theme: "default"
        }
}
}
