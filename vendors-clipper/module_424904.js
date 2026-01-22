/**
 * Module: module_424904
 * Original ID: 424904
 */

(A, t, e) => {

    var r = e(865735),
    n = e(901159),
    i = e(877916),
    o = e(635090),
    a = /^\[object .+?Constructor\]$/,
    g = Function.prototype,
    I = Object.prototype,
    s = g.toString,
    u = I.hasOwnProperty,
    C = RegExp("^" + s.call(u).replace(/[\\^$.*+?()[\]{
        }|]/g, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$");
A.exports = function(A) {

    return !(!i(A)  ||  n(A))  &&  (r(A) ? C : a).test(o(A))
}
}
