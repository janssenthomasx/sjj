/**
 * Module: module_237854
 * Original ID: 237854
 */

(e, t, n) => {

    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = function(e, t, n, o, i) {

    var l,
    u,
    c,
    s = i.tabs,
    f = i.tabPosition,
    d = i.rtl;
    ["top",
        "bottom"].includes(f) ? (l = "width", u = d ? "right" : "left", c = Math.abs(t.left)) : (l = "height", u = "top", c = -t.top);
    var p = t[l],
    v = n[l],
    h = o[l],
    y = p;
    v + h > p  &&  (y = p - h);
    return (0, r.useMemo)((function() {

        if (!s.length) return [0, 0];
        for (var t = s.length, n = t, r = 0; r < t; r  +=  1) {

            var o = e.get(s[r].key)  ||  a;
            if (o[u] + o[l] > c + y) {

                n = r - 1;
                break
            }
    }
for (var i = 0, f = t - 1; f  >=  0; f  -=  1) {

    if ((e.get(s[f].key)  ||  a)[u] < c) {

        i = f + 1;
        break
    }
}
return [i, n]
}), [e, c, y, f, s.map((function(e) {

    return e.key
})).join("_"), d])
};
var r = n(304883),
a = {

    width: 0,
    height: 0,
    left: 0,
    top: 0,
    right: 0
}
}
