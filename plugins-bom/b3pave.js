/**
 * Module: B3Pave
 * Original ID: 648125
 * Exports: B3Pave
 */

(e, t, a) => {

    "use strict";
    var n = a(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.B3Pave = void 0;
var r = n(a(684190)),
o = n(a(999944)),
i = n(a(126007)),
l = n(a(474653)),
c = n(a(690294)),
s = a(44e4),
u = a(511711),
d = a(263151);

function p(e, t, a) {

    return t = (0, l.default)(t),
    (0, i.default)(e, f() ? Reflect.construct(t, a  ||  [], (0, l.default)(e).constructor) : t.apply(e, a))
}

function f() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (f = function() {

    return !!e
})()
}
t.B3Pave = function(e) {

    function t(e) {

        return (0, r.default)(this, t),
        p(this, t, [e])
    }
return (0, c.default)(t, e),
(0, o.default)(t, [{

        key: "buildBom3Data",
        value: function(e) {

            var t = e.getChildren(),
            a = new u.B3Region(this.context);
            return (0, d.turnPaveEntityToBom3Data)(t, a)
        }
}])
}(s.B3Entity)
}
