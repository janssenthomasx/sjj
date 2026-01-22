/**
 * Module: NormalMoldingEntity
 * Original ID: 504340
 * Exports: NormalMoldingEntity
 */

(e, t, a) => {

    "use strict";
    var n = a(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.NormalMoldingEntity = void 0;
var r = n(a(684190)),
o = n(a(999944)),
i = n(a(126007)),
l = n(a(474653)),
c = n(a(690294)),
s = a(306931),
u = a(321465),
d = a(116057),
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
t.NormalMoldingEntity = function(e) {

    function t(e) {

        var a;
        return (0, r.default)(this, t),
        (a = m(this, t)).roomId = void 0,
        a.roomId = e  ||  "",
        a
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
    a = (0, d.getEntityLayer)(e),
    n = f.Utils.getMoldingPath(e),
    r = (0, p.getPathLength)(n, !1),
    o = e.material;
    return !o.aliModelId  &&  o.seekId  &&  "local"  ! ==   o.seekId  &&  (o = HSApp.App.getApp().catalogManager.getBuildingProductMeta(o.seekId)), t.addParameter(new u.Parameter("roomId", this.roomId, u.DataType.String), new u.Parameter("layerId", a  &&  a.id, u.DataType.String), new u.Parameter("path", n, u.DataType.Object), new u.Parameter("size", f.Utils.formatNumberPoints([r, e.XSize, e.YSize]), u.DataType.ArrayPoint3D), new u.Parameter("material", (0, p.genMaterialInfoFromMeta)(o)), new u.Parameter("parentId", e.parent  &&  e.parent.id, u.DataType.String), new u.Parameter("length", r, u.DataType.Number)), t
}
}])
}(s.AcceptEntity)
}
