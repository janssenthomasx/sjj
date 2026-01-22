/**
 * Module: module_946203
 * Original ID: 946203
 */

(e, t, n) => {

    "use strict";
    var i = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var r = i(n(796219)),
o = i(n(751224)),
s = i(n(684190)),
l = i(n(999944)),
u = i(n(126007)),
c = i(n(474653)),
d = i(n(690294)),
p = i(n(85093)),
f = n(635589),
h = function(e, t) {

    if ("function"  ==  typeof WeakMap) var n = new WeakMap,
    i = new WeakMap;
    return function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var r,
        o,
        s = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  a(e)  &&  "function"  !=  typeof e) return s;
    if (r = t ? i : n) {

        if (r.has(e)) return r.get(e);
        r.set(e, s)
    }
for (var l in e) "default"  ! ==   l  &&  {
}.hasOwnProperty.call(e, l)  &&  ((o = (r = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, l))  &&  (o.get  ||  o.set) ? r(s, l, o) : s[l] = e[l]);
return s
}(e, t)
}(n(815362)),
g = n(518193);

function y(e, t) {

    var n = "undefined"  !=  typeof Symbol  &&  e[Symbol.iterator]  ||  e["@@iterator"];
    if (!n) {

        if (Array.isArray(e)  ||  (n = function(e, t) {

            if (e) {

                if ("string"  ==  typeof e) return v(e, t);
                var n = {
                }.toString.call(e).slice(8, -1);
            return "Object"   == =  n  &&  e.constructor  &&  (n = e.constructor.name), "Map"   == =  n  ||  "Set"   == =  n ? Array.from(e) : "Arguments"   == =  n  ||  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? v(e, t) : void 0
        }
}(e))  ||  t  &&  e  &&  "number"  ==  typeof e.length) {

n  &&  (e = n);
var i = 0,
a = function() {
};
return {

    s: a,
    n: function() {

        return i  >=  e.length ? {

            done: !0
        } : {

        done: !1,
        value: e[i++]
    }
},
e: function(e) {

    throw e
},
f: a
}
}
throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
}
var r,
o = !0,
s = !1;
return {

    s: function() {

        n = n.call(e)
    },
n: function() {

    var e = n.next();
    return o = e.done,
    e
},
e: function(e) {

    s = !0,
    r = e
},
f: function() {

    try {

        o  ||  null  ==  n.return  ||  n.return()
    } finally {

    if (s) throw r
}
}
}
}

function v(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var n = 0, i = Array(t); n < t; n++) i[n] = e[n];
    return i
}

function m(e, t, n) {

    return t = (0, c.default)(t),
    (0, u.default)(e, S() ? Reflect.construct(t, n  ||  [], (0, c.default)(e).constructor) : t.apply(e, n))
}

function S() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (S = function() {

    return !!e
})()
}
t.default = function(e) {

    function t() {

        var e;
        (0, s.default)(this, t);
        for (var n = arguments.length, i = new Array(n), a = 0; a < n; a++) i[a] = arguments[a];
        return (e = m(this, t, [].concat(i))).type = "NCustomizedModelStrategy",
        e.failedInfo = void 0,
        e
    }
return (0, d.default)(t, e),
(0, l.default)(t, [{

        key: "isSuckable",
        value: function(e) {

            var t = g.HSApp.App.getApp().is3DViewActive();
            if (e.entity instanceof f.HSCore.Model.NCustomizedFeatureModel  ||  e.entity instanceof f.HSCore.Model.ParametricModelArray) {

                var n = this._getWebglEntity(e.entity);
                return !n  ||  !n.isChildContentMesh(e.meshId)
            }
        return !(!t  ||  !(e.entity instanceof f.HSCore.Model.NCustomizedModelMolding  ||  e.entity instanceof f.HSCore.Model.NCustomizedModelLightSlot))
    }
}, {

key: "getPatternOrMaterial",
value: function(e, t, n) {

    if (!t.mixpaint) return {

        materialData: t.getMaterialData(),
        isParamPaint: !1
    };
var i, a = e.pickResults[0].viewObject.entity;
if (a instanceof f.HSCore.Model.NCustomizedModelLightSlot ? i = f.HSCore.Paint.PaintsUtil.getCustomizedModelFacePaintInfo(a.getUniqueParent(), n) : (a instanceof f.HSCore.Model.NCustomizedFeatureModel  ||  a instanceof f.HSCore.Model.ParametricModelArray)  &&  (i = f.HSCore.Paint.PaintsUtil.getCustomizedModelFacePaintInfo(a, n)), i) {

    var r, o = e.pickResults[0].point,
    s = new THREE.Vector3(o.x, -o.z, o.y).applyMatrix4(i.worldProjectMatrix),
    l = g.HSApp.PaintPluginHelper.Pave.MixPaintPluginHelper.getMaterialByPoint(t.mixpaint, s);
    return l  &&  l.materialData ? {

        materialData: l.materialData,
        paint: l,
        isParamPaint: !0
    } : t.mixpaint ? {

    materialData: f.HSCore.Material.MaterialData.fromMaterialObj(null   == =  (r = t.mixpaint)  ||  void 0   == =  r  ||  null   == =  (r = r.mixPave)  ||  void 0   == =  r  ||  null   == =  (r = r.regions)  ||  void 0   == =  r  ||  null   == =  (r = r[0])  ||  void 0   == =  r  ||  null   == =  (r = r.pattern)  ||  void 0   == =  r ? void 0 : r.material)
} : void 0
}
}
}, {

key: "suck",
value: function(e) {

    if ("2d"   == =  e.viewType) return this.suck2DMaterial(e);
    var t = e.entity,
    n = e.meshId;
    if (t instanceof f.HSCore.Model.NCustomizedFeatureModel  ||  t instanceof f.HSCore.Model.ParametricModelArray) {

        var i = this._getWebglEntity(t),
        a = this._getMeshName(i, n);
        if (!a) return;
        var r = t.getFaceMaterial(a);
        return r ? this.getPatternOrMaterial(e, r, a) : {

            materialData: _.cloneDeep(t.getFaceMaterialData(a))
        }
}
if (t instanceof f.HSCore.Model.NCustomizedModelMolding) return {

    materialData: t.getMaterialData()
};
if (t instanceof f.HSCore.Model.NCustomizedModelLightSlot) {

    var o, s = this._getWebglEntity(t),
    l = this._getMeshName(s, n);
    if (!l) return;
    var u = null   == =  (o = t.getFaceMaterial(l))  ||  void 0   == =  o  ||  null   == =  (o = o.mixpaint)  ||  void 0   == =  o ? void 0 : o.mixPave.getUniqueRegion().pattern.material;
    return u ? {

        materialData: f.HSCore.Material.MaterialData.create(u)
    } : {

    materialData: _.cloneDeep(t.getFaceMaterialData(l))
}
}
}
}, {

key: "isAppliable",
value: function(e, t) {

    if (!t) return !1;
    var n = t.materialData.seekId,
    i = n.includes(f.HSCore.Material.MaterialIdEnum.generated)  ||  n.includes(f.HSCore.Material.MaterialIdEnum.local);
    if (e.entity instanceof f.HSCore.Model.NCustomizedModelMolding  ||  e.entity instanceof f.HSCore.Model.NCustomizedModelLightSlot) return !(e.entity instanceof f.HSCore.Model.NCustomizedModelLightSlot  &&  i);
    if (this._isParametricBackgroundWall(e.entity)  &&  this._isFromEnterpriseParametricBackgroundWall(e.entity)) {

        if (!adskUser.isEnterprise) return !1;
        if (this.failedInfo) {

            var a, r = g.HSApp.Util.ParametricBackgroundWallHelper.getInstance(),
            o = this.getTopParentModel(e.entity);
            if (a = e.entity instanceof f.HSCore.Model.ParametricModelContent ? r.getVariableNameByNCPBackgroundwallContent(o, e.entity, e.meshName) : f.HSCore.Util.NCustomizedFeatureModel.getVariableNameByMeshName(o, e.meshName), this.failedInfo.parentModel   == =  o  &&  this.failedInfo.variableName   == =  a) return !1;
            this.failedInfo = void 0
        }
    return !0
}
if (e.entity instanceof f.HSCore.Model.NCustomizedFeatureModel) {

    if (e.entity instanceof f.HSCore.Model.NCustomizedParametricBackgroundWall  &&  (i  ||  n.includes(f.HSCore.Material.MaterialIdEnum.modelMaterial))) return !1;
    if (e.entity instanceof f.HSCore.Model.NCustomizedSketchModel  &&  i) return !1;
    var s = this._getWebglEntity(e.entity);
    return !s  ||  !s.isChildContentMesh(e.meshId)
}
return !1
}
}, {

key: "apply",
value: (a = (0, o.default)(r.default.mark((function e(t, n) {

    var i, a, o, s;
    return r.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            if (i = t.entity, a = t.sameFaceIds, !(i instanceof f.HSCore.Model.NCustomizedParametricCeiling)  ||  t.sameFaceIds) {

                e.next = 2;
                break
            }
        return o = i.getAllFaceMeshKeys(), e.next = 1, this.setMaterialByFaceIds(i, o, n);
        case 1:
        e.next = 5;
        break;
        case 2:
        if (!(i instanceof f.HSCore.Model.NCustomizedModelLightSlot  ||  i instanceof f.HSCore.Model.NCustomizedFeatureModel)) {

            e.next = 4;
            break
        }
    return e.next = 3, this.setMaterialByFaceIds(i, a, n);
    case 3:
    e.next = 5;
    break;
    case 4:
    i instanceof f.HSCore.Model.NCustomizedModelMolding  &&  (s = this._getMaterialDataFromSuckInfo(n), i.materialData = s, i.dirtyGeometry());
    case 5:
    case "end":
    return e.stop()
}
}), e, this)
}))), function(e, t) {

return a.apply(this, arguments)
})
}, {

key: "setMaterialByFaceIds",
value: (i = (0, o.default)(r.default.mark((function e(t, n, i) {

    var a, o, s, l, u, c, d, p, h, v;
    return r.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            if (Array.isArray(n)  &&  n.length > 0) {

                e.next = 1;
                break
            }
        return e.abrupt("return");
        case 1:
        a = i.materialData.metadata ? i.materialData.metadata : i.materialData.meta, o = new Map, s = g.HSApp.PaintPluginHelper.Util.MixPaintUtil.extractCustomizedModelFaceGroupIds(t, n)  ||  [], l = new Map, u = y(n), e.prev = 2, u.s();
        case 3:
        if ((c = u.n()).done) {

            e.next = 7;
            break
        }
    if (d = c.value, !t.isFaceSupportPaintMaterialByMeshKey(d)) {

        e.next = 5;
        break
    }
return e.next = 4, g.HSApp.PaintPluginHelper.Pave.MixPaintPluginHelper.getPatternDataAsync(t, [d], a);
case 4:
e.sent.forEach((function(e, n) {

    if (e instanceof f.HSCore.Material.Material) return e.mixpaint  &&  e.mixpaint.mixPave  &&  e.mixpaint.mixPave.regions.length > 0  &&  g.HSApp.PaintPluginHelper.Pave.MixPaintPluginHelper.applyMaterialData(e.mixpaint, i.paint ? i.paint : i), t.setFaceMaterial(n, e), void l.set(n, e)
})), e.next = 6;
break;
case 5:
p = f.HSCore.Material.Util.getMaterialDataObjectFromCatalogMeta(a), (h = p.clone()).blendColor = i.materialData.blendColor, h.colorMode = i.materialData.colorMode, o.set(d, h);
case 6:
e.next = 3;
break;
case 7:
e.next = 9;
break;
case 8:
e.prev = 8, v = e.catch(2), u.e(v);
case 9:
return e.prev = 9, u.f(), e.finish(9);
case 10:
l.size > 0  &&  s.forEach((function(e) {

    var i = e.split(";")  ||  [],
    a = f.HSCore.Util.CustomizedFeatureModel.getNCustomizedModelAutoGroupData(t, i),
    r = [],
    o = n.find((function(e) {

        return i.includes(e)
    }));
if (o) {

    var s = l.get(o);
    s  &&  (a[1].forEach((function(e) {

        if (!n.includes(e.faceMeshKey)) {

            var t = s.mixpaint,
            i = s.clone();
            i.mixpaint = t, e.entity.setFaceMaterial(e.faceMeshKey, i)
        }
    r.push(e.entity)
})), f.HSCore.Util.Paints.updateNCusomizedModelMixPaintWithGroupBackground(r, a[0], s))
}
})), o.size > 0  &&  o.forEach((function(e, n) {

var i = t.getFaceTagByMeshKey(n);
t.setMaterialData(i, e)
})), t.dirtyGeometry();
case 11:
case "end":
return e.stop()
}
}), e, null, [
[2, 8, 9, 10]
])
}))), function(e, t, n) {

return i.apply(this, arguments)
})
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

    var n = e.entity;
    this._undoRedoHandle(n, t)
}
}, {

key: "redo",
value: function(e, t) {

    var n = e.entity;
    this._undoRedoHandle(n, t)
}
}, {

key: "_undoRedoHandle",
value: function(e, t) {

    if (e instanceof f.HSCore.Model.NCustomizedModelMolding) e.materialData = t, e.dirtyGeometry();
    else if (e instanceof f.HSCore.Model.NCustomizedFeatureModel  ||  e instanceof f.HSCore.Model.NCustomizedModelLightSlot) {

        if (!Array.isArray(t)  ||  0   == =  t.length) return;
        var n = new Map;
        t.forEach((function(t) {

            var i = t.faceId,
            a = t.material,
            r = t.isSupportPaintMaterial,
            o = e.getFaceTagByMeshKey(i),
            s = g.HSApp.PaintPluginHelper.Util.MixPaintUtil.extractCustomizedModelFaceGroupIds(e, [i])  ||  [],
            l = new Map;
            e.facematerialmap.delete(o), e.defaultmaterialmap.delete(o), r ? a  &&  (e.setFaceMaterial(i, a), l.set(i, a)) : a  &&  n.set(o, a), l.size > 0  &&  s.forEach((function(t) {

                var n = t.split(";")  ||  [],
                r = f.HSCore.Util.CustomizedFeatureModel.getNCustomizedModelAutoGroupData(e, n),
                o = [];
                r[1].forEach((function(e) {

                    if (!i   == =  e.faceMeshKey) {

                        var t = a.mixpaint,
                        n = a.clone();
                        n.mixpaint = t, e.entity.setFaceMaterial(e.faceMeshKey, n)
                    }
                o.push(e.entity)
            })), f.HSCore.Util.Paints.updateNCusomizedModelMixPaintWithGroupBackground(o, r[0], a)
    }))
})), n.size > 0  &&  n.forEach((function(t, n) {

e.setMaterialData(n, t)
})), e.dirtyGeometry()
}
}
}, {

key: "_getFaceIds",
value: function(e) {

    var t = this,
    n = e.entity,
    i = e.meshId,
    a = g.HSApp.App.getApp().getActive3DView(),
    r = a.displayList[n.ID],
    o = n instanceof f.HSCore.Model.NCustomizedModelLightSlot,
    s = n instanceof f.HSCore.Model.NCustomizedFeatureModel;
    if (o  ||  s  ||  n instanceof f.HSCore.Model.ParametricModelArray) {

        var l = this._pick(a, e.event);
        l  &&  (i = l.meshId);
        var u = this._getMeshName(r, i);
        if (u) {

            var c;
            if (o) {

                c = [];
                var d = r.getGroupMeshIds(i);
                d  &&  d.forEach((function(e) {

                    var n = t._getMeshName(r, e);
                    n  &&  c.push(n)
                }))
        } else c = [u];
    return c
}
}
}
}, {

key: "_getUndoRedoData",
value: function(e) {

    var t, n = e.entity,
    i = e.sameFaceIds;
    if (n instanceof f.HSCore.Model.NCustomizedParametricCeiling  &&  !i  &&  (i = n.getAllFaceMeshKeys()), n instanceof f.HSCore.Model.NCustomizedFeatureModel  ||  n instanceof f.HSCore.Model.NCustomizedModelLightSlot) {

        var a = [];
        Array.isArray(i)  &&  i.length > 0  &&  i.forEach((function(e) {

            var t, i, r, o, s, l, u = n.getFaceTagByMeshKey(e);
            null  ! ==   (t = n.facematerialmap.get(u))  &&  void 0  ! ==   t  &&  t.material ? (r = n.facematerialmap.get(u) ? null   == =  (s = n.facematerialmap.get(u))  ||  void 0   == =  s ? void 0 : s.material : void 0, o = !0) : (r = n.defaultmaterialmap.get(u) ? null   == =  (l = n.defaultmaterialmap.get(u))  ||  void 0   == =  l ? void 0 : l.material : void 0, o = !1);
            a.push({

                faceId: e,
                material: null   == =  (i = r)  ||  void 0   == =  i ? void 0 : i.clone(),
                isSupportPaintMaterial: o
            })
    })), t = a
} else n instanceof f.HSCore.Model.NCustomizedModelMolding  &&  (t = n.getMaterialData());
return t
}
}, {

key: "_getMeshName",
value: function(e, t) {

    var n;
    if (e  &&  (e.meshMap ? n = e.meshMap.get(t) : e.allMeshes  &&  (n = e.allMeshes.find((function(e) {

        return e.getRuntimeID()   == =  t
    }))), n)) return g.HSApp.View.T3d.Util.getMeshName(n)
}
}, {

key: "_getWebglEntity",
value: function(e) {

    return g.HSApp.App.getApp().getActive3DView().displayList[e.ID]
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
}, {

key: "commitRequest",
value: function(e, t) {

    var n = f.HSCore.Doc.getDocManager().transManager,
    i = e.entity;
    if (this._isParametricBackgroundWall(i)) {

        var a;
        if ("2d"   == =  e.viewType) {

            var r = e.position,
            o = g.HSApp.App.getApp().activeEnvironment.face,
            s = g.HSApp.App.getApp().activeEnvironment.face.customizedFeatureModel.sketch.convert3dMatrix.toArray(),
            l = (new h.Matrix4).fromArray(s),
            u = new h.Vector3(r[0], r[1], 2.1).transformed(l),
            c = g.HSApp.View.T3d.Util.ModelSpaceToViewSpace(u),
            d = new THREE.Vector3(c.x, c.y, c.z),
            p = o.getOuterLoopPolygon().map((function(e) {

                return new THREE.Vector3(e.x, e.y, e.z)
            })),
        y = GeLib.PolygonUtils.getPolygonNormal(p),
        v = new h.Vector3(y.x, y.z, -y.y).reversed();
        a = [g.HSApp.App.getApp().getActive3DView().selector.pickByRay(d, v, !0, !0).find((function(e) {

                return e.viewObject.entity instanceof f.HSCore.Model.NCustomizedParametricBackgroundWall
            })).meshName]
} else a = this._getFaceIds(e);
if (this._isFromEnterpriseParametricBackgroundWall(i)) return void this.commitEnterpriseParametricBackgroundWall(e, t, a);
var m = t.materialData.metadata,
S = this.getTopParentModel(i),
C = n.createRequest(HSFPConstants.RequestType.ApplyNCustomizedParametricBackgroundWall, [S, a, m, i]);
n.commitAsync(C)
} else {

var _ = this._getFaceIds(e);
if (null  !=  _  &&  _.length  &&  this._isSupportedPaintMaterial(i, _)) this._handleNCustomizedWithAutoGroup(i, t, e, _);
else {

    var M = n.createRequest(HSFPConstants.RequestType.MaterialBrush, [this.type, {

            entity: i,
            sameFaceIds: _
        }, t]);
n.commitAsync(M)
}
}
}
}, {

key: "suck2DMaterial",
value: function(e) {

    var t = e.entity,
    n = e.position;
    if ((t instanceof f.HSCore.Model.NCustomizedParametricCeiling  ||  t instanceof f.HSCore.Model.NCustomizedParametricBackgroundWall)  &&  n  &&  2   == =  n.length) {

        var i, a = g.HSApp.App.getApp().activeEnvironmentId,
        r = g.HSApp.App.getApp().activeEnvironment.face,
        o = f.HSCore.Util.Layer.getEntityLayer(r),
        s = null  !=  o  &&  o.height ? null  ==  o ? void 0 : o.height : 2.8,
        l = g.HSApp.App.getApp().activeEnvironment.face.customizedFeatureModel.sketch.convert3dMatrix.toArray(),
        u = (new h.Matrix4).fromArray(l);
        i = r instanceof f.HSCore.Model.Ceiling ? -s : r instanceof f.HSCore.Model.Floor ? s : 2.1;
        var c, d = new h.Vector3(n[0], n[1], i).transformed(u),
        p = g.HSApp.View.T3d.Util.ModelSpaceToViewSpace(d),
        y = new THREE.Vector3(p.x, p.y, p.z),
        v = r.getOuterLoopPolygon().map((function(e) {

            return new THREE.Vector3(e.x, e.y, e.z)
        })),
    m = GeLib.PolygonUtils.getPolygonNormal(v),
    S = new h.Vector3(m.x, m.z, -m.y).reversed(),
    C = g.HSApp.App.getApp().getActive3DView().selector.pickByRay(y, S, !0, !0);
    if (a   == =  HSFPConstants.Environment.NCustomizedCeilingModel ? c = C.find((function(e) {

        return e.viewObject.entity instanceof f.HSCore.Model.NCustomizedParametricCeiling
    })) : a   == =  HSFPConstants.Environment.NCustomizedBackgroundWall  &&  (c = C.find((function(e) {

    return e.viewObject.entity instanceof f.HSCore.Model.NCustomizedParametricBackgroundWall
}))), c) {

var _ = {

    entity: t,
    meshId: c.meshId,
    pickResults: [c],
    viewType: "3d"
};
return this.suck(_)
}
}
}
}, {

key: "commitEnterpriseParametricBackgroundWall",
value: function(e, t, n) {

    var i = this;
    if (adskUser.isEnterprise) {

        var a = e.entity,
        r = g.HSApp.Util.ParametricBackgroundWallHelper.getInstance(),
        o = this.getTopParentModel(a);
        if (o) {

            var s;
            a instanceof f.HSCore.Model.ParametricModelContent ? (s = r.getVariableNameByNCPBackgroundwallContent(o, a, e.meshName), n = [e.meshName]) : s = f.HSCore.Util.NCustomizedFeatureModel.getVariableNameByMeshName(o, e.meshName);
            var l = g.HSApp.Util.ParametricModelHelper.getInstance().getNodeByName(o.parameters.propertytree, s),
            u = function() {

                var n = ResourceManager.getString("plugin_material_brush_replace_failed"),
                a = {

                    status: LiveHint.statusEnum.warning,
                    canclose: !0
                };
            LiveHint.show(n, 2e3, void 0, a), i.failedInfo = {

                parentModel: o,
                materialData: t,
                variableName: s
            }, g.HSApp.App.getApp().cmdManager.receive("mousemove", e)
    };
if (l) {

    var c = l.eId,
    d = o.seekId,
    p = t.materialData.seekId;
    NWTK.mtop.CustomPMWall.checkMaterial({

        data: {

            domain: "ihomeXmerchant",
            parentModelId: d,
            targetId: c,
            checkMaterialId: p
        }
}).then((function(e) {

var i = e.data;
if (!e  ||  !e.ret[0].includes("SUCCESS")  ||  !i) return u(), Promise.reject(i);
if (i.result) {

    var r = t.materialData.metadata,
    s = f.HSCore.Doc.getDocManager().transManager,
    l = s.createRequest(HSFPConstants.RequestType.ApplyNCustomizedParametricBackgroundWall, [o, n, r, a]);
    s.commitAsync(l)
} else u();
return i.result
})).catch((function(e) {

return u(), Promise.reject(e)
}))
} else u()
}
}
}
}, {

key: "_isParametricBackgroundWall",
value: function(e) {

    return e instanceof f.HSCore.Model.ParametricModelArray  ||  e instanceof f.HSCore.Model.NCPBackgroundWallBase  ||  e instanceof f.HSCore.Model.ParametricContentBase  ||  e instanceof f.HSCore.Model.ParametricModelContent
}
}, {

key: "getTopParentModel",
value: function(e) {

    return g.HSApp.View.Util.getTopEntityByEntityType(e, [HSConstants.ModelClass.NCustomizedParametricBackgroundWall, HSConstants.ModelClass.NCPBackgroundWallUnit, HSConstants.ModelClass.ParametricCurtain, HSConstants.ModelClass.ParametricBathroomCabinet])
}
}, {

key: "_isFromEnterpriseParametricBackgroundWall",
value: function(e) {

    var t, n = this.getTopParentModel(e);
    return n  &&  (null   == =  (t = n.metadata)  ||  void 0   == =  t ? void 0 : t.isFromEnterprise)
}
}, {

key: "_isSupportedPaintMaterial",
value: function(e, t) {

    var n = e instanceof f.HSCore.Model.NCustomizedCeilingModel  ||  e instanceof f.HSCore.Model.NCustomizedParametricCeiling  ||  e instanceof f.HSCore.Model.NCustomizedBackgroundWall  ||  e instanceof f.HSCore.Model.NCustomizedPlatform  ||  e instanceof f.HSCore.Model.NCustomizedModelLightSlot;
    return !!n  &&  !!(n = t.every((function(t) {

        return e.isFaceSupportPaintMaterialByMeshKey(t)
    })))
}
}, {

key: "_handleNCustomizedWithAutoGroup",
value: (n = (0, o.default)(r.default.mark((function e(t, n, i, a) {

    var o, s, l, u, c, d, p, h, y, v, m, S, C, _, M, P;
    return r.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            return s = void 0, l = i.meshName, u = i.event, l  &&  (c = g.HSApp.PaintPluginHelper.Pave.MixPaintPluginHelper.canDoLightSlotAutoFaceGroup({

                entity: t,
                faceType: l
            }), d = g.HSApp.Util.UserAgent.isMAC() ? u.metaKey : u.ctrlKey, s = (c = c  &&  !d) ? {

            autoGroupLightSlotId: l
        } : void 0, c  ||  (a = [l])), p = n.materialData.metadata ? n.materialData.metadata : n.materialData.meta, h = this._getFaceIdsNeedPattern(a, s), e.next = 1, g.HSApp.PaintPluginHelper.Pave.MixPaintPluginHelper.getPatternDataAsync(t, h, p);
    case 1:
    if (y = e.sent) {

        e.next = 2;
        break
    }
return e.abrupt("return");
case 2:
v = new Map, y.forEach((function(e, t) {

    if (e instanceof f.HSCore.Material.Material) {

        var n = e.mixpaint;
        v.set(t, n)
    } else v.set(t, e)
})), m = g.HSApp.App.getApp(), S = m.transManager.startSession(), C = m.transManager.createRequest(HSFPConstants.RequestType.ApplyNCustomizedModelMaterial, [t, v]), m.transManager.commit(C), null  ! ==   (o = s)  &&  void 0  ! ==   o  &&  o.autoGroupLightSlotId  &&  (M = null   == =  (_ = s)  ||  void 0   == =  _ ? void 0 : _.autoGroupLightSlotId, P = m.transManager.createRequest(HSFPConstants.RequestType.ApplyNCustomizedAutoGroupLightSlot, [{

    entity: t,
    faceType: M
}]), m.transManager.commit(P)), S.commit();
case 3:
case "end":
return e.stop()
}
}), e, this)
}))), function(e, t, i, a) {

return n.apply(this, arguments)
})
}, {

key: "_getFaceIdsNeedPattern",
value: function(e, t) {

    var n = null  ==  t ? void 0 : t.autoGroupLightSlotId;
    return n  &&  e.includes(n) ? [n] : e
}
}]);
var n,
i,
a
}(p.default)
}
