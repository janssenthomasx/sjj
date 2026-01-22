/**
 * Module: module_657347
 * Original ID: 657347
 */

(e, t) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.getNavOffset = function(e, t, n) {

    if (!t  ||  !n) return 0;
    var a = n.children[0];
    if (!a) return 0;
    var o = a.clientWidth + parseInt(window.getComputedStyle(a).marginRight),
    i = t.scrollWidth - t.clientWidth,
    r = e * o + .5 * o - .5 * t.clientWidth;
    if (0   == =  i) return .5 * (t.clientWidth - n.clientWidth);
    if (r < 0) return 0;
    if (r > i) return -i;
    return -r
}
}
