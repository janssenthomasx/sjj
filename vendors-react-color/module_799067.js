/**
 * Module: module_799067
 * Original ID: 799067
 */

(e, t, n) => {

    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var r = n(304883);
t.default = function(e, t, n) {

    return (0, r.useMemo)((function() {

        for (var r = [], a = [], o = 0, i = 0, l = 0; l < t; l  +=  1)
        if ("rtl"   == =  n) {

            a[l] = i, i  +=  e[l]  ||  0;
            var u = t - l - 1;
            r[u] = o, o  +=  e[u]  ||  0
        } else {

        r[l] = o, o  +=  e[l]  ||  0;
        var c = t - l - 1;
        a[c] = i, i  +=  e[c]  ||  0
    }
return {

    left: r,
    right: a
}
}), [e, t, n])
}
}
