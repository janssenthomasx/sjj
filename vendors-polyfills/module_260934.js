/**
 * Module: module_260934
 * Original ID: 260934
 */

(e, n, t) => {

    var r = t(188153),
    a = t(742706),
    o = t(23601);
    e.exports = Object.setPrototypeOf  ||  ("__proto__" in {
    } ? function() {

    var e, n = !1,
    t = {
    };
try {

    (e = r(Object.prototype, "__proto__", "set"))(t, []), n = t instanceof Array
} catch (e) {
}
return function(t, r) {

    return a(t), o(r), n ? e(t, r) : t.__proto__ = r, t
}
}() : void 0)
}
