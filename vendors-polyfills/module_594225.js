/**
 * Module: module_594225
 * Original ID: 594225
 */

(e, n, t) => {

    var r,
    a = t(742706),
    o = t(592966),
    i = t(668050),
    l = t(624508),
    c = t(154010),
    s = t(957118),
    u = t(343792),
    d = "prototype",
    f = "script",
    p = u("IE_PROTO"),
    m = function() {
    },
h = function(e) {

    return "<" + f + ">" + e + "</" + f + ">"
},
b = function(e) {

    e.write(h("")),
    e.close();
    var n = e.parentWindow.Object;
    return e = null,
    n
},
g = function() {

    try {

        r = new ActiveXObject("htmlfile")
    } catch (e) {
}
var e,
n,
t;
g = "undefined"  !=  typeof document ? document.domain  &&  r ? b(r) : (n = s("iframe"), t = "java" + f + ":", n.style.display = "none", c.appendChild(n), n.src = String(t), (e = n.contentWindow.document).open(), e.write(h("document.F=Object")), e.close(), e.F) : b(r);
for (var a = i.length; a--;) delete g[d][i[a]];
return g()
};
l[p] = !0,
e.exports = Object.create  ||  function(e, n) {

    var t;
    return null  ! ==   e ? (m[d] = a(e), t = new m, m[d] = null, t[p] = e) : t = g(),
    void 0   == =  n ? t : o.f(t, n)
}
}
