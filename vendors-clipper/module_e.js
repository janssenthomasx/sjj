/**
 * Module: module_e
 * Original ID: e
 */

function(A, t, e, r, n, i, o, a, g, I) {

    t = CA(t),
    n = st(r, n),
    vA([], [A], (function(A) {

        var r = (A = A[0]).name + "." + t,
        s = {

            get: function() {

                ft("Cannot access " + r + " due to unbound types", [e, o])
            },
        enumerable: !0,
        configurable: !0
    };
return s.set = g ? function() {

    ft("Cannot access " + r + " due to unbound types", [e, o])
} : function(A) {

yA(r + " is a read-only property")
}, Object.defineProperty(A.registeredClass.instancePrototype, t, s), vA([], g ? [e, o] : [e], (function(e) {

var o = e[0],
s = {

    get: function() {

        var t = Qt(this, A, r + " getter");
        return o.fromWireType(n(i, t))
    },
enumerable: !0
};
if (g) {

    g = st(a, g);
    var u = e[1];
    s.set = function(t) {

        var e = Qt(this, A, r + " setter"),
        n = [];
        g(I, e, u.toWireType(n, t)), lt(n)
    }
}
return Object.defineProperty(A.registeredClass.instancePrototype, t, s), []
})), []
}))
}
