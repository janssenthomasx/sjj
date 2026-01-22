/**
 * Module: B3ConcealedWork
 * Original ID: 587368
 * Exports: B3ConcealedWork
 */

(e, t, a) => {

    "use strict";
    var n = a(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.B3ConcealedWork = void 0;
var r = n(a(684190)),
o = n(a(999944)),
i = n(a(126007)),
l = n(a(474653)),
c = n(a(690294)),
s = a(44e4),
u = a(263151),
d = a(1910),
p = a(453698);

function f(e, t, a) {

    return t = (0, l.default)(t),
    (0, i.default)(e, m() ? Reflect.construct(t, a  ||  [], (0, l.default)(e).constructor) : t.apply(e, a))
}

function m() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (m = function() {

    return !!e
})()
}
t.B3ConcealedWork = function(e) {

    function t() {

        return (0, r.default)(this, t),
        f(this, t, arguments)
    }
return (0, c.default)(t, e),
(0, o.default)(t, [{

        key: "buildBom3Data",
        value: function(e) {

            var t = this,
            a = {
            };
        a.entity = (0, u.turnEntityToBom3Entity)(e);
        var n = e.getParameterValue("strongElec");
        n  &&  (n.powerSystems = n.powerSystems.map((function(a) {

            var n = e.children.find((function(e) {

                return e.getInstanceId()   == =  a
            }));
        return n  &&  new p.B3ConcealedWorkPowerSystem(t.context).buildBom3Data(n)
    })), a.strongElec = n);
var r = e.getParameterValue("weakElec");
r.terminals.forEach((function(a) {

    a.routes = a.routes.map((function(a) {

        return t._buildRoute(e, a)
    }))
})), a.weakElec = r;
var o = e.getParameterValue("coldWater");
o.routes = o.routes.map((function(a) {

    return t._buildRoute(e, a)
})), a.coldWater = o;
var i = e.getParameterValue("hotWater");
return i.routes = i.routes.map((function(a) {

    return t._buildRoute(e, a)
})), a.hotWater = i, a
}
}, {

key: "_buildRoute",
value: function(e, t) {

    var a = e.children.find((function(e) {

        return e.getInstanceId()   == =  t
    }));
return a  &&  new d.B3ConcealedWorkTubeTree(this.context).buildBom3Data(a)
}
}])
}(s.B3Entity)
}
