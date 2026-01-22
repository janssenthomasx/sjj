/**
 * Module: module_664245
 * Original ID: 664245
 */

(e, t, r) => {

    "use strict";
    r.r(t),
    r.d(t, {

        default: () => u
    });
var a = r(388795);

function n() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (n = function() {

    return !!e
})()
}
var o = r(566813);

function u(e) {

    var t = n();
    return function() {

        var r,
        n = (0, a.default)(e);
        if (t) {

            var u = (0, a.default)(this).constructor;
            r = Reflect.construct(n, arguments, u)
        } else r = n.apply(this, arguments);
    return (0, o.default)(this, r)
}
}
}
