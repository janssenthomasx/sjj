/**
 * Module: module_356033
 * Original ID: 356033
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var a = i(n(684190)),
r = i(n(999944)),
o = i(n(126007)),
s = i(n(474653)),
l = i(n(690294)),
u = i(n(85093));

function c(e, t, n) {

    return t = (0, s.default)(t),
    (0, o.default)(e, d() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
}

function d() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (d = function() {

    return !!e
})()
}
t.default = function(e) {

    function t() {

        var e;
        return (0, a.default)(this, t),
        (e = c(this, t)).MaterialBrushUtil = HSApp.PaintPluginHelper.Util.MaterialBrushUtil,
        e.PaintService = HSApp.PaintPluginHelper.Util.PaintService,
        e.MixPaintUtil = HSApp.PaintPluginHelper.Util.MixPaintUtil,
        e.type = "DIYStrategy",
        e
    }
return (0, l.default)(t, e),
(0, r.default)(t, [{

        key: "isSuckable",
        value: function(e) {

            if (e.entity instanceof HSCore.Model.CustomizedModel) {

                var t = this._getWebglEntity(e.entity);
                return !t  ||  !t.isChildContentMesh(e.meshId)
            }
        return e.entity instanceof HSCore.Model.CustomizedModelMolding  ||  e.entity instanceof HSCore.Model.CustomizedModelLightSlot
    }
}, {

key: "getPath",
value: function(e) {

    for (var t = [], n = 0; n < e.length; ++n) t.push({

        x: e[n].x,
        y: e[n].y
    });
return t
}
}, {

key: "calcArea",
value: function(e) {

    if (e.length < 3) return 0;
    for (var t = 0, n = e[1].x - e[0].x, i = e[1].y - e[0].y, a = e[0].x, r = e[0].y, o = 0, s = 0, l = 2; l < e.length; ++l) o = e[l].x - a, t  +=  n * (s = e[l].y - r) - i * o, n = o, i = s;
    return .5 * t
}
}, {

key: "findMaterialInRegion",
value: function(e, t, n, i) {

    var a = this;
    if (!(t instanceof HSCore.Model.Region)) return {

        ret: void 0,
        retFlag: !1
    };
for (var r = void 0, o = {

    innerPath: [{

            x: 0,
            y: 0
        }, {

        x: 1,
        y: 0
    }, {

    x: 1,
    y: 1
}, {

x: 0,
y: 1
}],
leftTop: {

    x: 0,
    y: -0
},
path: [{

        x: 0,
        y: 0
    }, {

    x: 1,
    y: 0
}, {

x: 1,
y: 1
}, {

x: 0,
y: 1
}],
material: t.material
}, s = t.points ? [this.getPath(t.points)] : t.geomPolygons.map((function(e) {

return e.outer
})), l = function() {

var l = s[u],
c = a.calcArea(l),
d = GeLib.PolygonUtils.pointInPolygon(e, l);
if (c < n.minArea  &&  1  ==  d) {

    var p = i.find((function(e) {

        return HSCore.Util.Math.isSamePolygon(e.path, l)  ||  e.innerPath  &&  HSCore.Util.Math.isSamePolygon(e.innerPath, l)
    }));
p  &&  (o.grid = p.grid), t.pattern ? (n.minArea = c, r = {

    paint: {

        material: o.material,
        pattern: t.pattern,
        pavingOption: t.pavingOption
    },
isParamPaint: !0,
materialData: t.material
}) : r = {

materialData: t.material
}
}
if (1  ==  d) return 1
}, u = 0; u < s.length  &&  !l(); ++u);
if (!t.grid  ||  !t.grid.freePatternBlocks) return {

    ret: r,
    retFlag: !1
};
for (var c = t.grid.freePatternBlocks, d = 0; d < c.length; ++d) {

    var p = c[d].points;
    if (1   == =  GeLib.PolygonUtils.pointInPolygon(e, p)) return {

        ret: {

            materialData: c[d].originalMaterial.clone()
        },
    retFlag: !0
}
}
for (var f = t.grid.patternBlocks, h = 0; h < f.length; ++h) {

    var g = f[h].points;
    if (1   == =  GeLib.PolygonUtils.pointInPolygon(e, g)) return {

        ret: {

            materialData: f[h].originalMaterial.clone(),
            isParamPaint: !0,
            paint: r.paint
        },
    retFlag: !0
}
}
return {

    ret: r,
    retFlag: !1
}
}
}, {

key: "getPatternOrMaterial",
value: function(e, t, n) {

    if (!t.mixpaint) return {

        materialData: t.getMaterialData(),
        isParamPaint: !1
    };
var i, a = e.pickResults[0].viewObject.entity;
if (a instanceof HSCore.Model.CustomizedModelLightSlot ? i = HSCore.Paint.PaintsUtil.getCustomizedModelFacePaintInfo(a.getUniqueParent(), n) : a instanceof HSCore.Model.CustomizedModel  &&  (i = HSCore.Paint.PaintsUtil.getCustomizedModelFacePaintInfo(a, n)), i) {

    var r = e.pickResults[0].point,
    o = new THREE.Vector3(r.x, -r.z, r.y).applyMatrix4(i.worldProjectMatrix),
    s = HSApp.PaintPluginHelper.Pave.MixPaintPluginHelper.getMaterialByPoint(t.mixpaint, o);
    if (s  &&  s.materialData) return {

        materialData: s.materialData,
        paint: s,
        isParamPaint: !0
    }
}
}
}, {

key: "suck",
value: function(e) {

    var t = e.entity,
    n = e.meshId;
    if (t instanceof HSCore.Model.CustomizedModel) {

        var i = this._getWebglEntity(t),
        a = this._getMeshName(i, n);
        if (!a) return;
        var r = t.getFaceMaterial(a);
        return r ? this.getPatternOrMaterial(e, r, a) : {

            materialData: t.getFaceMaterialData(a)
        }
}
if (t instanceof HSCore.Model.CustomizedModelMolding) return {

    materialData: t.getMaterialData()
};
if (t instanceof HSCore.Model.CustomizedModelLightSlot) {

    var o = t.getUniqueParent();
    if (!o) return;
    var s = this._getWebglEntity(t),
    l = this._getMeshName(s, n);
    if (!l) return;
    var u = o.getFaceMaterial(l);
    return u ? this.getPatternOrMaterial(e, u, l) : {

        materialData: o.getFaceMaterialData(l)
    }
}
}
}, {

key: "isAppliable",
value: function(e, t) {

    if (!t) return !1;
    if (e.entity instanceof HSCore.Model.CustomizedModelMolding  ||  e.entity instanceof HSCore.Model.CustomizedModelLightSlot) return !0;
    if (e.entity instanceof HSCore.Model.CustomizedModel) {

        var n = this._getWebglEntity(e.entity);
        return !n  ||  !n.isChildContentMesh(e.meshId)
    }
return !1
}
}, {

key: "apply",
value: function(e, t) {

    var n = this,
    i = e.entity,
    a = e.meshId,
    r = HSApp.App.getApp().getActive3DView(),
    o = r.displayList[i.ID],
    s = i instanceof HSCore.Model.CustomizedModelLightSlot,
    l = i instanceof HSCore.Model.CustomizedModel,
    u = i instanceof HSCore.Model.CustomizedModelMolding;
    if (s  ||  l  ||  u) {

        var c = e.event  &&  e.event.ctrlKey,
        d = !1;
        if (o.groupMesh) {

            d = !0, o.groupMesh = !1, o.createModelMesh();
            var p = this._pick(r, e.event);
            p  &&  (a = p.meshId)
        }
    var f = i,
    h = o;
    (s  ||  u)  &&  (f = i.getUniqueParent(), h = r.displayList[f.ID]);
    var g = this._getMeshName(o, a);
    if ((s  ||  l)  &&  f.isFaceSupportPaintMaterial(g)) {

        var y;
        if (c) y = this.MaterialBrushUtil.getSameMaterialFaceIds(f, g);
        else if (s) {

            y = [];
            var v = o.getGroupMeshIds(a);
            v  &&  v.forEach((function(e) {

                var t = n._getMeshName(o, e);
                t  &&  y.push(t)
            }))
    } else y = [g];
var m = this.MixPaintUtil.extractCustomizedModelFaceGroupIds(i, y);
y.forEach((function(e) {

    if (0   == =  m.length  ||  !m.find((function(t) {

        return t.includes(e)
    }))) {

    f.removeFaceMaterial  &&  f.removeFaceMaterial(e);
    var n = new Map;
    n.set(e, f.getDefaultMaterialData()), f.setMaterialData(n)
}
var i = f.hasFaceMaterial(e) ? f.getFaceMaterial(e).clone() : f.createFaceMaterial(e);
if (!i.mixpaint  ||  !i.mixpaint.mixPave) {

    var a = HSCore.Util.BackgroundPath.getCurvePath(f, e);
    i.createUniquePolygon(a, f, e)
}
var r = i.mixpaint;
HSApp.PaintPluginHelper.Pave.MixPaintPluginHelper.applyMaterialData(r, t.paint ? t.paint : {

    materialData: t.materialData
}), f.setFaceMaterial(e, i)
})), HSCore.Util.Paints.updateMixPaintWithGroupBackground(f, m), m.forEach((function(e) {

return y = y.concat(e.split(";"))
})), f.refreshFaceMaterial(y, {

updateGeometry: !0
})
} else {

var S = this._getMaterialDataFromSuckInfo(t),
C = [g];
u  &&  c  &&  (C = this.MaterialBrushUtil.getSameMaterialFaceIds(f, g));
var _ = new Map;
C.forEach((function(e) {

    return _.set(e, S)
})), f.setMaterialData(_)
}
d  &&  (o.groupMesh = !0), f  &&  f.contentType.isTypeOf(HSCatalog.ContentTypeEnum.SmartCustomizedCeiling)  &&  f.materialManager.updateMaterialData(f), c  &&  h.selectMeshs(), f.dirtyMaterial(), f.forEachChild((function(e) {

    return e.dirtyMaterial()
}))
}
}
}, {

key: "getUndoData",
value: function(e) {

    return this._getUndoRedoData(e)
}
}, {

key: "getRedoData",
value: function(e) {

    return this._getUndoRedoData(e)
}
}, {

key: "undo",
value: function(e, t) {

    var n = e.entity,
    i = n instanceof HSCore.Model.CustomizedModelLightSlot ? n.getUniqueParent() : n;
    if (i instanceof HSCore.Model.CustomizedModel) this.MaterialBrushUtil.setDiyFaceMaterialDump(i, t);
    else {

        var a = n;
        n instanceof HSCore.Model.CustomizedModelMolding  &&  (a = n.getUniqueParent()), a.setMaterialData(t), a.forEachChild((function(e) {

            e.dirtyMaterial()
        }))
}
}
}, {

key: "redo",
value: function(e, t) {

    var n = e.entity,
    i = n instanceof HSCore.Model.CustomizedModelLightSlot ? n.getUniqueParent() : n;
    if (i instanceof HSCore.Model.CustomizedModel) this.MaterialBrushUtil.setDiyFaceMaterialDump(i, t);
    else {

        var a = n;
        n instanceof HSCore.Model.CustomizedModelMolding  &&  (a = n.getUniqueParent()), a.setMaterialData(t), a.forEachChild((function(e) {

            e.dirtyMaterial()
        }))
}
}
}, {

key: "_getUndoRedoData",
value: function(e) {

    var t = e.entity,
    n = t instanceof HSCore.Model.CustomizedModelLightSlot ? t.getUniqueParent() : t;
    if (n instanceof HSCore.Model.CustomizedModel) return this.MaterialBrushUtil.getDiyFaceMaterialDump(n);
    var i = new Map;
    if (t instanceof HSCore.Model.CustomizedModelMolding) {

        var a = t.getUniqueParent().getMaterialData();
        a  &&  (i = a)
    }
return i
}
}, {

key: "_getMeshName",
value: function(e, t) {

    var n;
    if (e  &&  (e.meshMap ? n = e.meshMap.get(t) : e.allMeshes  &&  (n = e.allMeshes.find((function(e) {

        return e.getRuntimeID()   == =  t
    }))), n)) return HSApp.View.T3d.Util.getMeshName(n)
}
}, {

key: "_getWebglEntity",
value: function(e) {

    return HSApp.App.getApp().getActive3DView().displayList[e.ID]
}
}, {

key: "_pick",
value: function(e, t) {

    var n = e.selector.picker,
    i = {

        x: t.clientX,
        y: t.clientY
    },
a = n.screenToCanvas(i.x, i.y),
r = e.selector.getSelectableLayers(),
o = n.pick(a.x, a.y, r, !1);
if (o  &&  o.length > 0) return {

    meshId: o[0].meshId
}
}
}])
}(u.default)
}
