/**
 * Module: CWEntity
 * Original ID: 788801
 * Exports: CWEntity
 */

(e, t, a) => {

    "use strict";
    var n = a(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CWEntity = void 0;
var r = n(a(684190)),
o = n(a(999944)),
i = n(a(126007)),
l = n(a(474653)),
c = n(a(690294)),
s = a(242448),
u = a(321465),
d = a(306931),
p = a(947319),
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
t.CWEntity = function(e) {

    function t() {

        return (0, r.default)(this, t),
        m(this, t, arguments)
    }
return (0, c.default)(t, e),
(0, o.default)(t, [{

        key: "buildChildren",
        value: function(e) {

            var t, a = this;
            null   == =  (t = e.strongElec)  ||  void 0   == =  t  ||  t.powerSystems.forEach((function(e) {

                a.addChild((new p.CWPowerSystemEntity).accept(e))
            })), e.weakElec.terminals.forEach((function(e) {

            e.routes.forEach((function(e) {

                a.addChild((new f.CWTubeTreeEntity).accept(e))
            }))
    })), e.coldWater.routes.forEach((function(e) {

    a.addChild((new f.CWTubeTreeEntity).accept(e))
})), e.hotWater.routes.forEach((function(e) {

a.addChild((new f.CWTubeTreeEntity).accept(e))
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
    if (e.strongElec) {

        var a = e.strongElec,
        n = a.houseHoldCableType,
        r = a.totalBreakerType,
        o = a.powerSystems,
        i = a.parts,
        l = {

            houseHoldCableType: n,
            totalBreakerType: r,
            powerSystems: o.map((function(e) {

                return e.id
            })),
        parts: i
    };
t.addParameter(new u.Parameter("strongElec", l, u.DataType.Object))
}
var c = {

    terminals: e.weakElec.terminals.map((function(e) {

        return {

            routes: e.routes.map((function(e) {

                return e.id
            })),
        category: e.category
    }
}))
},
d = {

    routes: e.coldWater.routes.map((function(e) {

        return e.id
    })),
parts: e.coldWater.parts
},
p = {

    routes: e.hotWater.routes.map((function(e) {

        return e.id
    })),
parts: e.hotWater.parts
};
return t.addParameter(new u.Parameter(s.ParameterNames.parentId, e.parentId, u.DataType.String), new u.Parameter(s.ParameterNames.layerId, e.parentId, u.DataType.String), new u.Parameter("weakElec", c, u.DataType.Object), new u.Parameter("coldWater", d, u.DataType.Object), new u.Parameter("hotWater", p, u.DataType.Object)), t
}
}])
}(d.AcceptEntity)
}
