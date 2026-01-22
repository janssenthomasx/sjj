/**
 * Module: module_421921
 * Original ID: 421921
 */

(e, t, n) => {

    var r = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = function(e, t, n) {

    return (0, o.useMemo)((function() {

        for (var n, r = new Map, o = t.get(null   == =  (n = e[0])  ||  void 0   == =  n ? void 0 : n.key)  ||  i, l = o.left + o.width, u = 0; u < e.length; u  +=  1) {

            var c, s = e[u].key,
            f = t.get(s);
            if (!f) f = t.get(null   == =  (c = e[u - 1])  ||  void 0   == =  c ? void 0 : c.key)  ||  i;
            var d = r.get(s)  ||  (0, a.default)({
            }, f);
        d.right = l - d.left - d.width, r.set(s, d)
    }
return r
}), [e.map((function(e) {

    return e.key
})).join("_"), t, n])
};
var a = r(n(1244)),
o = n(304883),
i = {

    width: 0,
    height: 0,
    left: 0,
    top: 0
}
}
