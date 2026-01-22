/**
 * Module: module_210566
 * Original ID: 210566
 */

(e, n, t) => {

    "use strict";
    var r = t(283673);
    Object.defineProperty(n, "__esModule", {

        value: !0
    }),
n.getSuccessPercent = function(e) {

    var n = e.success,
    t = e.successPercent;
    n  &&  "progress" in n  &&  ((0, a.default)(!1, "Progress", "`success.progress` is deprecated. Please use `success.percent` instead."), t = n.progress);
    n  &&  "percent" in n  &&  (t = n.percent);
    return t
},
n.validProgress = function(e) {

    if (!e  ||  e < 0) return 0;
    if (e > 100) return 100;
    return e
};
var a = r(t(420020))
}
