/**
 * Module: module_getOwnPropertyDescriptor
 * Original ID: getOwnPropertyDescriptor
 */

function(A, t) {

    var e = B(A),
    r = Reflect.getOwnPropertyDescriptor(e, t);
    return r ? {

        writable: !0,
        configurable: 1  ! ==   A.t  ||  "length"  ! ==   t,
        enumerable: r.enumerable,
        value: e[t]
    } : r
}
