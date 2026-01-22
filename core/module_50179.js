/**
 * Module: module_50179
 * Original ID: 50179
 */

(e, t, o) => {

    var i,
    n = o(77064),
    r = o(27252),
    a = o(22352),
    s = o(92826),
    l = o(32264),
    c = o(50312),
    d = o(55570),
    h = "prototype",
    u = "script",
    g = d("IE_PROTO"),
    p = function () {

    },
f = function (e) {

    return "<" + u + ">" + e + "</" + u + ">"
},
m = function (e) {

    e.write(f("")),
    e.close();
    var t = e.parentWindow.Object;
    return e = null,
    t
},
y = function () {

    try {

        i = new ActiveXObject("htmlfile")
    } catch (e) {

}
var e,
t,
o;
y = "undefined"  !=  typeof document ? document.domain  &&  i ? m(i) : (t = c("iframe"), o = "java" + u + ":", t.style.display = "none", l.appendChild(t), t.src = String(o), (e = t.contentWindow.document).open(), e.write(f("document.F=Object")), e.close(), e.F) : m(i);
for (var n = a.length; n--;) delete y[h][a[n]];
return y()
};
s[g] = !0,
e.exports = Object.create  ||  function (e, t) {

    var o;
    return null  ! ==   e ? (p[h] = n(e), o = new p, p[h] = null, o[g] = e) : o = y(),
    void 0   == =  t ? o : r.f(o, t)
}
}
