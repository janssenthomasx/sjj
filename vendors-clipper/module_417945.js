/**
 * Module: module_417945
 * Original ID: 417945
 */

(A, t) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.create = function(A) {

    var t = A,
    r = [];
    return {

        setState: function(A) {

            t = e(e({
            }, t), A);
        for (var n = 0; n < r.length; n++) r[n]()
    },
getState: function() {

    return t
},
subscribe: function(A) {

    return r.push(A),
    function() {

        var t = r.indexOf(A);
        r.splice(t, 1)
    }
}
}
};
var e = function() {

    return e = Object.assign  ||  function(A) {

        for (var t, e = 1, r = arguments.length; e < r; e++)
        for (var n in t = arguments[e]) Object.prototype.hasOwnProperty.call(t, n)  &&  (A[n] = t[n]);
        return A
    },
e.apply(this, arguments)
}
}
