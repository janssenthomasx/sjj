/**
 * Module: module_556071
 * Original ID: 556071
 */

(e, t, r) => {

    "use strict";

    function a(e, t) {

        return a = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(e, t) {

            return e.__proto__ = t,
            e
        },
    a(e, t)
}

function n(e, t) {

    if ("function"  !=  typeof t  &&  null  ! ==   t) throw new TypeError("Super expression must either be null or a function");
    e.prototype = Object.create(t  &&  t.prototype, {

        constructor: {

            value: e,
            writable: !0,
            configurable: !0
        }
}),
Object.defineProperty(e, "prototype", {

    writable: !1
}),
t  &&  a(e, t)
}
r.r(t),
r.d(t, {

    default: () => n
})
}
