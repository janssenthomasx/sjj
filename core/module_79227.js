/**
 * Module: module_79227
 * Original ID: 79227
 */

(e, t, o) => {

    var i = o(81482),
    n = o(1726).f,
    r = o(71154),
    a = o(13327),
    s = o(58588),
    l = o(22451),
    c = o(32111);
    e.exports = function (e, t) {

        var o,
        d,
        h,
        u,
        g,
        p = e.target,
        f = e.global,
        m = e.stat;
        if (o = f ? i : m ? i[p]  ||  s(p, {
        }) : (i[p]  ||  {
    }).prototype)
for (d in t) {

    if (u = t[d], h = e.dontCallGetSet ? (g = n(o, d))  &&  g.value : o[d], !c(f ? d : p + (m ? "." : "#") + d, e.forced)  &&  void 0  ! ==   h) {

        if (typeof u  ==  typeof h) continue;
        l(u, h)
    } (e.sham  ||  h  &&  h.sham)  &&  r(u, "sham", !0),
a(o, d, u, e)
}
}
}
