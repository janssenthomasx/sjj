/**
 * Module: module_28670
 * Original ID: 28670
 */

(e, t) => {

    "use strict";

    function o(e) {

        return Math.sqrt(e.slice(0, 3).reduce((function (e, t, o) {

            return e + t * t
        }), 0))
}

function i(e, t) {

    return e.slice(0, 3).map((function (e, o) {

        return e - t[o]
    }))
}
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.cross = function (e, t) {

    return e = 2   == =  e.length ? [e[0],
        e[1],
        0] : e,
    t = 2   == =  t.length ? [t[0],
        t[1],
        0] : t,
    [e[1] * t[2] - e[2] * t[1],
        e[2] * t[0] - e[0] * t[2],
        e[0] * t[1] - e[1] * t[0]]
},
t.length = o,
t.dot = function (e, t) {

    return e.reduce((function (e, o, i) {

        return e + o * t[i]
    }), 0)
},
t.normalize = function (e) {

    var t = o(e);
    return e.slice(0, 3).map((function (e) {

        return e / t
    }))
},
t.add = function (e, t) {

    return e.slice(0, 3).map((function (e, o) {

        return e + t[o]
    }))
},
t.subtract = i,
t.sub = i
}
