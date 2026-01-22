/**
 * Module: module_1244
 * Original ID: 1244
 */

(e, t, r) => {

    "use strict";
    r.r(t),
    r.d(t, {

        default: () => o
    });
var a = r(446170);

function n(e, t) {

    var r = Object.keys(e);
    if (Object.getOwnPropertySymbols) {

        var a = Object.getOwnPropertySymbols(e);
        t  &&  (a = a.filter((function(t) {

            return Object.getOwnPropertyDescriptor(e, t).enumerable
        }))),
    r.push.apply(r, a)
}
return r
}

function o(e) {

    for (var t = 1; t < arguments.length; t++) {

        var r = null  !=  arguments[t] ? arguments[t] : {
        };
    t % 2 ? n(Object(r), !0).forEach((function(t) {

        (0, a.default)(e, t, r[t])
    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : n(Object(r)).forEach((function(t) {

    Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(r, t))
}))
}
return e
}
}
