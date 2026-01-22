/**
 * Module: module_M
 * Original ID: M
 */

function(e, t, r, n, i, o) {

    var a = Ke(t, r);
    i = Ye(n, i),
    de([], [e], (function(e) {

        var r = "constructor " + (e = e[0]).name;
        if (void 0   == =  e.registeredClass.constructor_body  &&  (e.registeredClass.constructor_body = []), void 0  ! ==   e.registeredClass.constructor_body[t - 1]) throw new ce("Cannot register multiple constructors with identical number of parameters (" + (t - 1) + ") for class '" + e.name + "'! Overload resolution is currently only performed using the parameter count, not actual type info!");
        return e.registeredClass.constructor_body[t - 1] = function() {

            Je("Cannot construct " + e.name + " due to unbound types", a)
        }, de([], a, (function(n) {

        return e.registeredClass.constructor_body[t - 1] = function() {

            arguments.length  ! ==   t - 1  &&  le(r + " called with " + arguments.length + " arguments, expected " + (t - 1));
            var e = [],
            a = new Array(t);
            a[0] = o;
            for (var s = 1; s < t; ++s) a[s] = n[s].toWireType(e, arguments[s - 1]);
            var u = i.apply(null, a);
            return et(e), n[0].fromWireType(u)
        }, []
})), []
}))
}
