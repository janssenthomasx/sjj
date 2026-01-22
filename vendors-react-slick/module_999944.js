/**
 * Module: module_999944
 * Original ID: 999944
 */

(e, t, r) => {

    var a = r(318807);

    function n(e, t) {

        for (var r = 0; r < t.length; r++) {

            var n = t[r];
            n.enumerable = n.enumerable  ||  !1,
            n.configurable = !0,
            "value" in n  &&  (n.writable = !0),
            Object.defineProperty(e, a(n.key), n)
        }
}
e.exports = function(e, t, r) {

    return t  &&  n(e.prototype, t),
    r  &&  n(e, r),
    Object.defineProperty(e, "prototype", {

        writable: !1
    }),
e
},
e.exports.__esModule = !0,
e.exports.default = e.exports
}
