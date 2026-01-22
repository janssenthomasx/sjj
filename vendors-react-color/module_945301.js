/**
 * Module: module_945301
 * Original ID: 945301
 */

(e, t, n) => {

    var r = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var a = r(n(336441)),
o = r(n(948284)),
i = n(124994);
t.default = function(e) {

    var t = e.searchPlaceholder,
    n = e.treeCheckStrictly,
    r = e.treeCheckable,
    l = e.labelInValue,
    u = e.value,
    c = e.multiple;
    (0, o.default)(!t, "`searchPlaceholder` has been removed."),
    n  &&  !1   == =  l  &&  (0, o.default)(!1, "`treeCheckStrictly` will force set `labelInValue` to `true`."),
    (l  ||  n)  &&  (0, o.default)((0, i.toArray)(u).every((function(e) {

        return e  &&  "object"   == =  (0, a.default)(e)  &&  "value" in e
    })), "Invalid prop `value` supplied to `TreeSelect`. You should use {

    label: string, value: string | number
} or [{

    label: string, value: string | number
}] instead."),
n  ||  c  ||  r ? (0, o.default)(!u  ||  Array.isArray(u), "`value` should be an array when `TreeSelect` is checkable or multiple.") : (0, o.default)(!Array.isArray(u), "`value` should not be array when `TreeSelect` is single mode.")
}
}
