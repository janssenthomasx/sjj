/**
 * Module: CustomizedMoldingEntity
 * Original ID: 339525
 * Exports: CustomizedMoldingEntity
 */

(e, t, a) => {

    "use strict";
    var n = a(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CustomizedMoldingEntity = void 0;
var r = n(a(684190)),
o = n(a(999944)),
i = n(a(126007)),
l = n(a(474653)),
c = n(a(690294)),
s = a(306931),
u = a(321465),
d = a(635589),
p = a(116057);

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
t.CustomizedMoldingEntity = function(e) {

    function t() {

        return (0, r.default)(this, t),
        f(this, t, arguments)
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
    a = e.path;
    a  ||  (console.error("CustomizedMoldingEntity path 为空: ", e), a = []);
    var n = (0, p.getPathLength)(a, !1),
    r = e instanceof d.HSCore.Model.Molding ? e.getMaterialData() : void 0,
    o = (0, p.getEntityLayer)(e),
    i = o  &&  o.id;
    return t.addParameter(new u.Parameter("layerId", i, u.DataType.String), new u.Parameter("roomId", this.getRoomId(e), u.DataType.String), new u.Parameter("parentId", e.parent  &&  e.parent.id, u.DataType.String), new u.Parameter("path", a, u.DataType.Object), new u.Parameter("size", [n, e.XSize, e.YSize], u.DataType.ArrayPoint3D), new u.Parameter("material", r ? {

        category: {

            seekId: r.seekId,
            aliModelId: r.aliModelId,
            categoryType: "",
            displayName: r.name,
            textureUrl: r.textureURI
        }
} : {
}, u.DataType.Object), new u.Parameter("length", n, u.DataType.Number)), t
}
}, {

key: "getRoomId",
value: function(e) {

    if (e.parent  &&  e.parent instanceof d.HSCore.Model.CustomizedModel) {

        var t = d.HSCore.Util.Room.getRoomContentIn(e.parent);
        return t  &&  t.id
    }
}
}])
}(s.AcceptEntity)
}
