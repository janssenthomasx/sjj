/**
 * Module: module_535913
 * Original ID: 535913
 */

(e, t) => {

    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
t.default = function(e) {

    if (!e) return !1;
    if (e instanceof Element) {

        if (e.offsetParent) return !0;
        if (e.getBBox) {

            var t = e.getBBox(),
            n = t.width,
            r = t.height;
            if (n  ||  r) return !0
        }
    if (e.getBoundingClientRect) {

        var a = e.getBoundingClientRect(),
        o = a.width,
        i = a.height;
        if (o  ||  i) return !0
    }
}
return !1
}
}
