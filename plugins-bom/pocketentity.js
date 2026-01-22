/**
 * Module: PocketEntity
 * Original ID: 450800
 * Exports: PocketEntity
 */

(e, t, a) => {

    "use strict";
    var n = a(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.PocketEntity = void 0;
var r = n(a(684190)),
o = n(a(999944)),
i = n(a(126007)),
l = n(a(474653)),
c = n(a(690294)),
s = a(306931),
u = a(321465),
d = a(116057),
p = a(919367);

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
t.PocketEntity = function(e) {

    function t() {

        return (0, r.default)(this, t),
        f(this, t, arguments)
    }
return (0, c.default)(t, e),
(0, o.default)(t, [{

        key: "buildEntityData",
        value: function(e) {

            this.setInstanceData(this.getInstanceData(e)), this.setType((0, d.genEntityTypeFromContent)(e)), this.setCategory((0, d.genCategoryDataFromContent)(e))
        }
}, {

key: "buildChildren",
value: function() {
}
}, {

key: "getInstanceData",
value: function(e) {

    var t, a = new u.InstanceData(e.id),
    n = p.Utils.getMoldingPath(e),
    r = p.Utils.getPathLength(n, !1);
    a.addParameter(new u.Parameter("parentId", e.parent  &&  e.parent.id, u.DataType.String), new u.Parameter("path", n, u.DataType.Object), new u.Parameter("size", [r, e.XSize, e.YSize], u.DataType.ArrayPoint3D), new u.Parameter("length", r, u.DataType.Number), new u.Parameter("thickness", e.YSize, u.DataType.Number), new u.Parameter("width", e.XSize, u.DataType.Number), new u.Parameter("side", e.side, u.DataType.String));
    var o = null;
    if (e.material) o = e.material.metadata ? e.material.metadata : e.material;
    else if (null  !=  e  &&  null  ! ==   (t = e.parameters)  &&  void 0  ! ==   t  &&  t.materialData) {

        var i, l, c;
        if (null  !=  e  &&  null  ! ==   (i = e.parameters)  &&  void 0  ! ==   i  &&  i.materialData.metadata) o = null  ==  e  ||  null   == =  (l = e.parameters)  ||  void 0   == =  l ? void 0 : l.materialData.metadata;
        else o = null  ==  e  ||  null   == =  (c = e.parameters)  ||  void 0   == =  c ? void 0 : c.materialData
    }
return !o.aliModelId  &&  o.seekId  &&  "local"  ! ==   o.seekId  &&  (o = HSApp.App.getApp().catalogManager.getBuildingProductMeta(o.seekId)), a.addParameter(new u.Parameter("material", (0, d.genMaterialInfoFromMeta)(o), u.DataType.Object)), a
}
}])
}(s.AcceptEntity)
}
