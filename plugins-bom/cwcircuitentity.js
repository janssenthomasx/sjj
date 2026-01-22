/**
 * Module: CWCircuitEntity
 * Original ID: 525084
 * Exports: CWCircuitEntity
 */

(e, t, a) => {

    "use strict";
    var n = a(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CWCircuitEntity = void 0;
var r = n(a(684190)),
o = n(a(999944)),
i = n(a(126007)),
l = n(a(474653)),
c = n(a(690294)),
s = a(242448),
u = a(321465),
d = a(306931),
p = a(837235),
f = a(976259);

function m(e, t, a) {

    return t = (0, l.default)(t),
    (0, i.default)(e, g() ? Reflect.construct(t, a  ||  [], (0, l.default)(e).constructor) : t.apply(e, a))
}

function g() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (g = function() {

    return !!e
})()
}
t.CWCircuitEntity = function(e) {

    function t() {

        return (0, r.default)(this, t),
        m(this, t, arguments)
    }
return (0, c.default)(t, e),
(0, o.default)(t, [{

        key: "buildChildren",
        value: function(e) {

            var t = this;
            e.routes.forEach((function(e) {

                t.addChild((new f.CWTubeTreeEntity).accept(e))
            })), e.lightControl  &&  (e.lightControl.logics.forEach((function(e) {

            e.relations.forEach((function(e) {

                e.tubes.forEach((function(e) {

                    t.addChild((new p.CWTubeEntity).accept(e))
                }))
        }))
})), e.lightControl.otherRelations.forEach((function(e) {

e.tubes.forEach((function(e) {

    t.addChild((new p.CWTubeEntity).accept(e))
}))
})))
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
    if (t.addParameter(new u.Parameter(s.ParameterNames.parentId, e.parentId, u.DataType.String), new u.Parameter("displayName", e.displayName, u.DataType.String), new u.Parameter("circuitType", e.circuitType, u.DataType.String), new u.Parameter("circuitTypeNumber", e.circuitTypeNumber, u.DataType.Number), new u.Parameter("breakerType", e.breakerType, u.DataType.String), new u.Parameter("tubeType", e.tubeType, u.DataType.String), new u.Parameter("wireType", e.wireType, u.DataType.String), new u.Parameter("roomRange", e.roomRange, u.DataType.StringArray), new u.Parameter("routes", e.routes.map((function(e) {

        return e.id
    })), u.DataType.StringArray)), e.lightControl) {

    var a = {

        logics: e.lightControl.logics.map((function(e) {

            return {

                displayName: e.displayName,
                logicType: e.logicType,
                relations: e.relations.map((function(e) {

                    return {

                        tubes: e.tubes.map((function(e) {

                            return e.id
                        })),
                    nodesType: e.nodesType,
                    nodeIds: e.nodeIds
                }
        }))
}
})),
otherRelations: e.lightControl.otherRelations.map((function(e) {

    return {

        tubes: e.tubes.map((function(e) {

            return e.id
        })),
    nodesType: e.nodesType,
    nodeIds: e.nodeIds
}
}))
};
t.addParameter(new u.Parameter("lightControl", a, u.DataType.Object))
}
return t
}
}])
}(d.AcceptEntity)
}
