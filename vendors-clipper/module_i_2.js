/**
 * Module: module_i
 * Original ID: i
 */

function(A, t, e, r, n, i) {

    w(t > 0);
    var o = ct(t, e);
    n = st(r, n);
    var a = [i],
    g = [];
    vA([], [A], (function(A) {

        var e = "constructor " + (A = A[0]).name;
        if (void 0   == =  A.registeredClass.constructor_body  &&  (A.registeredClass.constructor_body = []), void 0  ! ==   A.registeredClass.constructor_body[t - 1]) throw new dA("Cannot register multiple constructors with identical number of parameters (" + (t - 1) + ") for class '" + A.name + "'! Overload resolution is currently only performed using the parameter count, not actual type info!");
        return A.registeredClass.constructor_body[t - 1] = function() {

            ft("Cannot construct " + A.name + " due to unbound types", o)
        }, vA([], o, (function(r) {

        return A.registeredClass.constructor_body[t - 1] = function() {

            arguments.length  ! ==   t - 1  &&  yA(e + " called with " + arguments.length + " arguments, expected " + (t - 1)), g.length = 0, a.length = t;
            for (var A = 1; A < t; ++A) a[A] = r[A].toWireType(g, arguments[A - 1]);
            var i = n.apply(null, a);
            return lt(g), r[0].fromWireType(i)
        }, []
})), []
}))
}
