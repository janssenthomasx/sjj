/**
 * Module: module_711282
 * Original ID: 711282
 */

(e, n, t) => {

    var r = t(791914),
    a = t(170452),
    o = t(718532),
    i = t(343792),
    l = t(896384),
    c = i("IE_PROTO"),
    s = Object,
    u = s.prototype;
    e.exports = l ? s.getPrototypeOf : function(e) {

        var n = o(e);
        if (r(n, c)) return n[c];
        var t = n.constructor;
        return a(t)  &&  n instanceof t ? t.prototype : n instanceof s ? u : null
    }
}
