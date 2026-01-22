/**
 * Module: module_573609
 * Original ID: 573609
 */

(e, n) => {

    "use strict";
    Object.defineProperty(n, "__esModule", {

        value: !0
    }),
n.isStyleSupport = n.isFlexSupported = void 0;
var t = n.isStyleSupport = function(e) {

    if ("undefined"  !=  typeof window  &&  window.document  &&  window.document.documentElement) {

        var n = Array.isArray(e) ? e : [e],
        t = window.document.documentElement;
        return n.some((function(e) {

            return e in t.style
        }))
}
return !1
};
n.isFlexSupported = t(["flex", "webkitFlex", "Flex", "msFlex"])
}
