/**
 * Module: B3ConcealedWorkCircuit
 * Original ID: 61929
 * Exports: B3ConcealedWorkCircuit
 */

(e, t, a) => {

    "use strict";
    var n = a(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.B3ConcealedWorkCircuit = void 0;
var r = n(a(684190)),
o = n(a(999944)),
i = n(a(126007)),
l = n(a(474653)),
c = n(a(690294)),
s = a(44e4),
u = a(263151),
d = a(1910),
p = a(443098);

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
t.B3ConcealedWorkCircuit = function(e) {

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
        a.entity = (0, u.turnEntityToBom3Entity)(e), a.displayName = e.getParameterValue("displayName"), a.circuitType = e.getParameterValue("circuitType"), a.circuitTypeNumber = e.getParameterValue("circuitTypeNumber"), a.breakerType = e.getParameterValue("breakerType"), a.tubeType = e.getParameterValue("tubeType"), a.wireType = e.getParameterValue("wireType"), a.roomRange = e.getParameterValue("roomRange");
        var n = e.getParameterValue("routes");
        a.routes = n.map((function(a) {

            return t._buildRoute(e, a)
        }));
    var r = e.getParameterValue("lightControl");
    return r  &&  (r.logics.forEach((function(a) {

        a.relations.forEach((function(a) {

            a.tubes = a.tubes.map((function(a) {

                return t._buildTube(e, a)
            }))
    }))
})), r.otherRelations.forEach((function(a) {

a.tubes = a.tubes.map((function(a) {

    return t._buildTube(e, a)
}))
})), a.lightControl = r), a
}
}, {

key: "_buildRoute",
value: function(e, t) {

    var a = e.children.find((function(e) {

        return e.getInstanceId()   == =  t
    }));
return a  &&  new d.B3ConcealedWorkTubeTree(this.context).buildBom3Data(a)
}
}, {

key: "_buildTube",
value: function(e, t) {

    var a = e.children.find((function(e) {

        return e.getInstanceId()   == =  t
    }));
return a  &&  new p.B3ConcealedWorkTube(this.context).buildBom3Data(a)
}
}])
}(s.B3Entity)
}
