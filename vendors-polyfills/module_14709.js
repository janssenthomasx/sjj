/**
 * Module: module_14709
 * Original ID: 14709
 */

(e, n, t) => {

    var r = t(194243),
    a = t(339192),
    o = t(55264).f,
    i = t(716176),
    l = t(116605),
    c = t(130470),
    s = t(41001),
    u = t(338001);
    e.exports = function(e, n) {

        var t,
        d,
        f,
        p,
        m,
        h = e.target,
        b = e.global,
        g = e.stat;
        if (t = b ? a : g ? a[h]  ||  c(h, {
        }) : (a[h]  ||  {
    }).prototype)
for (d in n) {

    if (p = n[d], f = e.dontCallGetSet ? (m = o(t, d))  &&  m.value : t[d], !u(b ? d : h + (g ? "." : "#") + d, e.forced)  &&  void 0  ! ==   f) {

        if (r(p)  ==  r(f)) continue;
        s(p, f)
    }(e.sham  ||  f  &&  f.sham)  &&  i(p, "sham", !0),
l(t, d, p, e)
}
}
}
