/**
 * Module: module_762770
 * Original ID: 762770
 */

(e, n, t) => {

    "use strict";
    var r = t(283673);
    n.__esModule = !0,
    n.default = void 0;
    var a,
    o = r(t(845873)),
    i = "clearTimeout",
    l = function(e) {

        var n = (new Date).getTime(),
        t = Math.max(0, 16 - (n - s)),
        r = setTimeout(e, t);
        return s = n,
        r
    },
c = function(e, n) {

    return e + (e ? n[0].toUpperCase() + n.substr(1) : n) + "AnimationFrame"
};
o.default  &&  ["",
    "webkit",
    "moz",
    "o",
    "ms"].some((function(e) {

    var n = c(e, "request");
    if (n in window) return i = c(e, "cancel"), l = function(e) {

        return window[n](e)
    }
}));
var s = (new Date).getTime();
(a = function(e) {

    return l(e)
}).cancel = function(e) {

window[i]  &&  "function"  ==  typeof window[i]  &&  window[i](e)
};
var u = a;
n.default = u,
e.exports = n.default
}
