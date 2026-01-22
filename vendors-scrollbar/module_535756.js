/**
 * Module: module_535756
 * Original ID: 535756
 */

(e, t) => {

    "use strict";

    function n(e) {

        return Math.sqrt(e.slice(0, 3).reduce((function(e, t, n) {

            return e + t * t
        }), 0))
}

function r(e, t) {

    return e.slice(0, 3).map((function(e, n) {

        return e - t[n]
    }))
}
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.cross = function(e, t) {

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
t.length = n,
t.dot = function(e, t) {

    return e.reduce((function(e, n, r) {

        return e + n * t[r]
    }), 0)
},
t.normalize = function(e) {

    var t = n(e);
    return e.slice(0, 3).map((function(e) {

        return e / t
    }))
},
t.add = function(e, t) {

    return e.slice(0, 3).map((function(e, n) {

        return e + t[n]
    }))
},
t.subtract = r;
t.sub = r
}
