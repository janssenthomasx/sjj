/**
 * Module: module_260703
 * Original ID: 260703
 */

(e, t) => {

    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = function() {

    for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
    return function(e, n) {

        return t.reduce((function(e, t) {

            return t(e, n)
        }), e)
}
},
e.exports = t.default
}
