/**
 * Module: module_4155
 * Original ID: 4155
 * Dependencies: keys, values, entries
 */

(e, t, o) => {

    "use strict";
    var i = o(2918),
    n = o(7380),
    r = o(70598),
    a = o(86812),
    s = o(66484).f,
    l = o(73343),
    c = o(1190),
    d = o(28808),
    h = o(63855),
    u = "Array Iterator",
    g = a.set,
    p = a.getterFor(u);
    e.exports = l(Array, "Array", (function (e, t) {

        g(this, {

            type: u,
            target: i(e),
            index: 0,
            kind: t
        })
}), (function () {

var e = p(this),
t = e.target,
o = e.kind,
i = e.index++;
return !t  ||  i  >=  t.length ? (e.target = void 0, c(void 0, !0)) : c("keys"  ==  o ? i : "values"  ==  o ? t[i] : [i, t[i]], !1)
}), "values");
var f = r.Arguments = r.Array;
if (n("keys"), n("values"), n("entries"), !d  &&  h  &&  "values"  ! ==   f.name) try {

    s(f, "name", {

        value: "values"
    })
} catch (e) {

}
}
