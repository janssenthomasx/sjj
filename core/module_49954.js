/**
 * Module: module_49954
 * Original ID: 49954
 */

(e, t, o) => {

    "use strict";
    var i = o(63855),
    n = o(86761),
    r = TypeError,
    a = Object.getOwnPropertyDescriptor,
    s = i  &&  ! function () {

        if (void 0  ! ==   this) return !0;
        try {

            Object.defineProperty([], "length", {

                writable: !1
            }).length = 1
    } catch (e) {

    return e instanceof TypeError
}
}();
e.exports = s ? function (e, t) {

    if (n(e)  &&  !a(e, "length").writable) throw r("Cannot set read only .length");
    return e.length = t
} : function (e, t) {

return e.length = t
}
}
