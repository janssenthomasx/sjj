/**
 * Module: module_8458
 * Original ID: 8458
 */

function(e, t, n) {

    var r = n(3560),
    i = n(5346),
    o = n(3218),
    a = n(346),
    u = /^\[object .+?Constructor\]$/,
    s = Function.prototype,
    l = Object.prototype,
    c = s.toString,
    f = l.hasOwnProperty,
    d = RegExp("^" + c.call(f).replace(/[\\^$.*+?()[\]{
        }|]/g, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$");
e.exports = function(e) {

    return !(!o(e)  ||  i(e))  &&  (r(e) ? d : u).test(a(e))
}
}
