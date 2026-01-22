/**
 * Module: NCustomizedMoldingEntity
 * Original ID: 451635
 * Exports: NCustomizedMoldingEntity
 */

(e, t, a) => {

    "use strict";
    var n = a(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.NCustomizedMoldingEntity = void 0;
var r = n(a(684190)),
o = n(a(999944)),
i = n(a(126007)),
l = n(a(474653)),
c = n(a(690294)),
s = a(306931),
u = a(321465),
d = a(635589),
p = a(116057),
f = a(919367);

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
t.NCustomizedMoldingEntity = function(e) {

    function t() {

        return (0, r.default)(this, t),
        m(this, t, arguments)
    }
return (0, c.default)(t, e),
(0, o.default)(t, [{

        key: "buildChildren",
        value: function() {
        }
}, {

key: "buildEntityData",
value: function(e) {

    this.setInstanceData(this.getInstanceData(e)), this.setType((0, p.genEntityTypeFromContent)(e)), this.setCategory((0, p.genCategoryDataFromContent)(e))
}
}, {

key: "getInstanceData",
value: function(e) {

    var t = new u.InstanceData(e.id),
    a = e.getSweepPath3D();
    a  ||  (console.error("CustomizedMoldingEntity path 为空: ", e), a = []);
    var n = f.Utils.formatNumberPoints(this.getPathLength(a)),
    r = e.profileWidth,
    o = e.profileHeight,
    i = e instanceof d.HSCore.Model.NCustomizedModelMolding ? e.getMaterialData() : void 0,
    l = (0, p.getEntityLayer)(e),
    c = l  &&  l.id;
    return t.addParameter(new u.Parameter("layerId", c, u.DataType.String), new u.Parameter("roomId", this.getRoomId(e), u.DataType.String), new u.Parameter("parentId", e.parent  &&  e.parent.id, u.DataType.String), new u.Parameter("path", a, u.DataType.Object), new u.Parameter("size", [n, r, o], u.DataType.ArrayPoint3D), new u.Parameter("material", i ? {

        category: {

            seekId: i.seekId,
            aliModelId: i.aliModelId,
            categoryType: "",
            displayName: i.name,
            textureUrl: i.textureURI
        }
} : {
}, u.DataType.Object), new u.Parameter("length", n, u.DataType.Number)), t
}
}, {

key: "getPathLength",
value: function(e) {

    return e.reduce((function(e, t) {

        return e + t.getLength()
    }), 0)
}
}, {

key: "getRoomId",
value: function(e) {

    if (e.parent  &&  e.parent instanceof d.HSCore.Model.NCustomizedFeatureModel) {

        var t = d.HSCore.Util.Room.getRoomContentIn(e.parent);
        return t  &&  t.id
    }
}
}])
}(s.AcceptEntity)
}
