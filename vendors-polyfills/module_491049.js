/**
 * Module: module_491049
 * Original ID: 491049
 */

(e, n, t) => {

    "use strict";
    var r = t(954596),
    a = t(922570),
    o = t(684964),
    i = t(801286),
    l = t(656378).f,
    c = t(906457),
    s = t(905416),
    u = t(700846),
    d = t(907253),
    f = "Array Iterator",
    p = i.set,
    m = i.getterFor(f);
    e.exports = c(Array, "Array", (function(e, n) {

        p(this, {

            type: f,
            target: r(e),
            index: 0,
            kind: n
        })
}), (function() {

var e = m(this),
n = e.target,
t = e.kind,
r = e.index++;
return !n  ||  r  >=  n.length ? (e.target = void 0, s(void 0, !0)) : s("keys"  ==  t ? r : "values"  ==  t ? n[r] : [r, n[r]], !1)
}), "values");
var h = o.Arguments = o.Array;
if (a("keys"), a("values"), a("entries"), !u  &&  d  &&  "values"  ! ==   h.name) try {

    l(h, "name", {

        value: "values"
    })
} catch (e) {
}
}
