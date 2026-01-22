/**
 * Module: CWTubeEntity
 * Original ID: 837235
 * Exports: CWTubeEntity
 */

(e, t, a) => {

    "use strict";
    var n = a(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CWTubeEntity = void 0;
var r = n(a(684190)),
o = n(a(999944)),
i = n(a(126007)),
l = n(a(474653)),
c = n(a(690294)),
s = a(242448),
u = a(321465),
d = a(306931);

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
t.CWTubeEntity = function(e) {

    function t() {

        return (0, r.default)(this, t),
        p(this, t, arguments)
    }
return (0, c.default)(t, e),
(0, o.default)(t, [{

        key: "buildChildren",
        value: function(e) {
        }
}, {

key: "buildEntityData",
value: function(e) {

    this.setInstanceData(this.getInstanceData(e)), this.setType({

        classType: e.classType,
        subType: e.subType
    })
}
}, {

key: "getInstanceData",
value: function(e) {

    var t = new u.InstanceData(e.id);
    return t.addParameter(new u.Parameter(s.ParameterNames.parentId, e.parentId, u.DataType.String), new u.Parameter("size", e.size, u.DataType.ArrayPoint3D)), t
}
}])
}(d.AcceptEntity)
}
