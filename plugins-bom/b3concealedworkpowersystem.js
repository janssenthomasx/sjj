/**
 * Module: B3ConcealedWorkPowerSystem
 * Original ID: 453698
 * Exports: B3ConcealedWorkPowerSystem
 */

(e, t, a) => {

    "use strict";
    var n = a(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.B3ConcealedWorkPowerSystem = void 0;
var r = n(a(684190)),
o = n(a(999944)),
i = n(a(126007)),
l = n(a(474653)),
c = n(a(690294)),
s = a(44e4),
u = a(263151),
d = a(61929);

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
t.B3ConcealedWorkPowerSystem = function(e) {

    function t() {

        return (0, r.default)(this, t),
        p(this, t, arguments)
    }
return (0, c.default)(t, e),
(0, o.default)(t, [{

        key: "buildBom3Data",
        value: function(e) {

            var t = this,
            a = {
            };
        a.entity = (0, u.turnEntityToBom3Entity)(e);
        var n = e.getChildren();
        return a.circuits = n.map((function(e) {

            return new d.B3ConcealedWorkCircuit(t.context).buildBom3Data(e)
        })), a
}
}])
}(s.B3Entity)
}
