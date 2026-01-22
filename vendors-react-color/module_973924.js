/**
 * Module: module_973924
 * Original ID: 973924
 */

(e, t, n) => {

    var r = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var a = r(n(336441)),
o = r(n(948284));
t.default = function(e, t) {

    var n = arguments.length > 2  &&  void 0  ! ==   arguments[2]  &&  arguments[2],
    r = new Set;
    return function e(t, i) {

        var l = arguments.length > 2  &&  void 0  ! ==   arguments[2] ? arguments[2] : 1,
        u = r.has(t);
        if ((0, o.default)(!u, "Warning: There may be circular references"), u) return !1;
        if (t   == =  i) return !0;
        if (n  &&  l > 1) return !1;
        r.add(t);
        var c = l + 1;
        if (Array.isArray(t)) {

            if (!Array.isArray(i)  ||  t.length  ! ==   i.length) return !1;
            for (var s = 0; s < t.length; s++)
            if (!e(t[s], i[s], c)) return !1;
            return !0
        }
    if (t  &&  i  &&  "object"   == =  (0, a.default)(t)  &&  "object"   == =  (0, a.default)(i)) {

        var f = Object.keys(t);
        return f.length   == =  Object.keys(i).length  &&  f.every((function(n) {

            return e(t[n], i[n], c)
        }))
}
return !1
}(e, t)
}
}
