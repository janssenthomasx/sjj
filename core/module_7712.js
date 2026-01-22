/**
 * Module: module_7712
 * Original ID: 7712
 */

(e, t, o) => {

    var i = o(12551),
    n = o(77064),
    r = o(899);
    e.exports = Object.setPrototypeOf  ||  ("__proto__" in {
    } ? function () {

    var e, t = !1,
    o = {
    };
try {

    (e = i(Object.prototype, "__proto__", "set"))(o, []), t = o instanceof Array
} catch (e) {

}
return function (o, i) {

    return n(o), r(i), t ? e(o, i) : o.__proto__ = i, o
}
}() : void 0)
}
