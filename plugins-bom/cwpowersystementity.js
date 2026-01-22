/**
 * Module: CWPowerSystemEntity
 * Original ID: 947319
 * Exports: CWPowerSystemEntity
 */

(e, t, a) => {

    "use strict";
    var n = a(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CWPowerSystemEntity = void 0;
var r = n(a(684190)),
o = n(a(999944)),
i = n(a(126007)),
l = n(a(474653)),
c = n(a(690294)),
s = a(242448),
u = a(321465),
d = a(306931),
p = a(525084);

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
t.CWPowerSystemEntity = function(e) {

    function t() {

        return (0, r.default)(this, t),
        f(this, t, arguments)
    }
return (0, c.default)(t, e),
(0, o.default)(t, [{

        key: "buildChildren",
        value: function(e) {

            var t = this;
            e.circuits.forEach((function(e) {

                t.addChild((new p.CWCircuitEntity).accept(e))
            }))
    }
}, {

key: "buildEntityData",
value: function(e) {

    this.setInstanceData(this.getInstanceData(e)), this.setType({

        classType: e.classType
    })
}
}, {

key: "getInstanceData",
value: function(e) {

    var t = new u.InstanceData(e.id);
    return t.addParameter(new u.Parameter(s.ParameterNames.parentId, e.parentId, u.DataType.String)), t
}
}])
}(d.AcceptEntity)
}
