/**
 * Module: module_9428
 * Original ID: 9428
 */

(e, t, i) => {

    var n = i(1739),
    s = i(1859),
    o = i(5464),
    r = i(7262),
    a = /^\[object .+?Constructor\]$/,
    l = Function.prototype,
    c = Object.prototype,
    h = l.toString,
    d = c.hasOwnProperty,
    u = RegExp("^" + h.call(d).replace(/[\\^$.*+?()[\]{
        }|]/g, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$");
e.exports = function(e) {

    return !(!o(e)  ||  s(e))  &&  (n(e) ? u : a).test(r(e))
}
}
