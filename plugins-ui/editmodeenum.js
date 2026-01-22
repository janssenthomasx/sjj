/**
 * Module: EditModeEnum
 * Original ID: 101165
 * Exports: FaceMeshHandler, EditModeEnum
 */

(e, t, n) => {

    "use strict";
    var i = n(283673),
    o = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.FaceMeshHandler = t.EditModeEnum = void 0;
var a = i(n(416996)),
r = i(n(684190)),
s = i(n(999944)),
l = n(602883),
c = n(66039),
u = n(635589),
d = g(n(336612)),
p = i(n(873185)),
h = i(n(561995)),
f = g(n(815362));

function g(e, t) {

    if ("function"  ==  typeof WeakMap) var n = new WeakMap,
    i = new WeakMap;
    return (g = function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var a, r, s = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  o(e)  &&  "function"  !=  typeof e) return s;
    if (a = t ? i : n) {

        if (a.has(e)) return a.get(e);
        a.set(e, s)
    }
for (var l in e) "default"  ! ==   l  &&  {
}.hasOwnProperty.call(e, l)  &&  ((r = (a = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, l))  &&  (r.get  ||  r.set) ? a(s, l, r) : s[l] = e[l]);
return s
})(e, t)
}

function m(e, t) {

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
o = function() {
};
return {

    s: o,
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
f: o
}
}
throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
}
var a,
r = !0,
s = !1;
return {

    s: function() {

        n = n.call(e)
    },
n: function() {

    var e = n.next();
    return r = e.done,
    e
},
e: function(e) {

    s = !0,
    a = e
},
f: function() {

    try {

        r  ||  null  ==  n.return  ||  n.return()
    } finally {

    if (s) throw a
}
}
}
}

function v(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var n = 0, i = Array(t); n < t; n++) i[n] = e[n];
    return i
}
var y = t.EditModeEnum = function(e) {

    return e[e.editFace = 1] = "editFace",
    e[e.editSameFace = 2] = "editSameFace",
    e
}({
});
t.FaceMeshHandler = function() {

    return (0, s.default)((function e() {

        var t = this;
        (0, r.default)(this, e), this.app = void 0, this.isMaterialReplaceByDragging = !0, this.materialIsLoading = !1, this.highlightChildEntities = new Map, this.meshValidateNormalMap = new Map, this.cachedMaterialMap = void 0, this.canvas = void 0, this.entity = void 0, this.entity3d = void 0, this.editMode = y.editFace, this.signalSelectedMaterialChanged = void 0, this._toolbarPlugin = void 0, this._catalogPlugin = void 0, this._3dUtil = void 0, this._tmpMeshNames = void 0, this.MaterialBrushUtil = void 0, this.CustomizedModelUtil = void 0, this.MixPaintUtil = void 0, this.replaceSameMaterialData = new Map, this._getMeshNamesByMeshIds = function(e, n) {

            var i = [];
            if (!e.length) return i;
            var o = n  &&  t.app.getActive3DView().displayList[n.id]  ||  t.entity3d;
            return e.forEach((function(e) {

                var n = o.meshMap.get(e);
                n  &&  i.push(t._3dUtil.getMeshName(n))
            })), t.getChild3Ds(void 0, o).forEach((function(n) {

            n.meshMap ? e.forEach((function(e) {

                var o, a = null   == =  (o = n.meshMap)  ||  void 0   == =  o ? void 0 : o.get(e);
                a  &&  i.push(t._3dUtil.getMeshName(a))
            })) : n.allMeshes  &&  e.forEach((function(e) {

            var o, a = null   == =  (o = n.allMeshes)  ||  void 0   == =  o ? void 0 : o.find((function(t) {

                return t.getRuntimeID()   == =  e
            }));
        a  &&  i.push(t._3dUtil.getMeshName(a))
    }))
})), Array.from(new Set(i))
}, this._onMaterialReplace = function(e) {

e  &&  e.data  &&  (t.isMaterialReplaceByDragging = !e.data.isShowIndependent)
}, this._getHighlightedMeshIds = function(e) {

var n, i, o = null   == =  (n = (e  &&  t.canvas.displayList[null  ==  e ? void 0 : e.id]  ||  t.entity3d).highlightedMeshIds)  ||  void 0   == =  n ? void 0 : n.slice();
return (null   == =  (i = o)  ||  void 0   == =  i ? void 0 : i.length) > 0  ||  (o = t.entity3d.selectedMeshIds.slice(), t.highlightChildEntities.forEach((function(e) {

    var n = t.canvas.displayList[e.id];
    n  &&  (n.highlightedMeshIds ? n.highlightedMeshIds.forEach((function(e) {

        return o.push(e)
    })) : (e instanceof u.HSCore.Model.CustomizedModelMolding  ||  e instanceof u.HSCore.Model.NCustomizedModelMolding)  &&  n.allMeshes.forEach((function(e) {

    return o.push(e.getRuntimeID())
})))
}))), o
}, this._getSelectedMeshIds = function(e) {

var n = e  &&  t.app.getActive3DView().displayList[e.id]  ||  t.entity3d;
if (!n) return [];
var i = n.selectedMeshIds.slice();
return t.getChild3Ds(void 0, n).forEach((function(e) {

    var t, n = e.entity,
    o = e.selectedMeshNames,
    a = void 0   == =  o ? [] : o,
    r = e.allMeshes,
    s = void 0   == =  r ? [] : r;
    n instanceof u.HSCore.Model.CustomizedModelLightSlot  ||  n instanceof u.HSCore.Model.NCustomizedModelLightSlot ? null  ==  e  ||  null   == =  (t = e.selectedMeshIds)  ||  void 0   == =  t  ||  t.forEach((function(e) {

        return i.push(e)
    })) : (n instanceof u.HSCore.Model.CustomizedModelMolding  ||  n instanceof u.HSCore.Model.NCustomizedModelMolding)  &&  null  !=  a  &&  a.length  &&  s.forEach((function(e) {

    return i.push(e.getRuntimeID())
}))
})), i
}, this._getSelectedMeshId = function() {

return t._getSelectedMeshIds()[0]
}, this._onCommandStarted = function(e) {

var n = e.data.cmd;
n  &&  (n.type   == =  HSFPConstants.CommandType.MaterialBrush  &&  (t._tmpMeshNames = t.entity3d.getSelectedMeshNames(), t._tmpMeshNames.length > 1 ? t.entity3d.selectMeshs() : t.entity3d.selectMesh()), t.removeMultiMaterialsOrder())
}, this._onCommandTerminated = function(e) {

var n = e.data.cmd;
n  &&  (n.type   == =  HSFPConstants.CommandType.MaterialBrush  &&  t._tmpMeshNames ? t.entity3d.restoreMeshSelection(t._tmpMeshNames) : n.type   == =  HSFPConstants.CommandType.MixPaint.CmdDisConnectFaces  &&  t.entity3d.selectMesh())
}, this.app = HSApp.App.getApp(), this.signalSelectedMaterialChanged = new u.HSCore.Util.Signal(this), this._toolbarPlugin = this.app.pluginManager.getPlugin(HSFPConstants.PluginType.Toolbar), this._catalogPlugin = this.app.pluginManager.getPlugin(HSFPConstants.PluginType.Catalog), this._3dUtil = HSApp.View.T3d.Util
}), [{

    key: "init",
    value: function(e) {

        this.entity = e, this.canvas = this.app.getActive3DView(), this.entity3d = this.canvas.displayList[this.entity.id], this.entity3d  &&  (this.entity3d.isEditing = !0, this.app.cmdManager.signalCommandStarted.listen(this._onCommandStarted), this.app.cmdManager.signalCommandTerminated.listen(this._onCommandTerminated), this._catalogPlugin.signalIndependentPanelShow.listen(this._onMaterialReplace), this.MaterialBrushUtil = HSApp.PaintPluginHelper.Util.MaterialBrushUtil, this.CustomizedModelUtil = HSApp.PaintPluginHelper.Util.CustomizedModelUtil, this.MixPaintUtil = HSApp.PaintPluginHelper.Util.MixPaintUtil)
    }
}, {

key: "dispose",
value: function() {

    this.app.cmdManager.signalCommandStarted.unlisten(this._onCommandStarted), this.app.cmdManager.signalCommandTerminated.unlisten(this._onCommandTerminated), this._catalogPlugin.signalIndependentPanelShow.unlisten(this._onMaterialReplace), this.entity3d = void 0, this.entity = void 0, this.canvas = void 0
}
}, {

key: "selectedChildEntities",
get: function() {

    var e = [];
    return this.getChild3Ds().forEach((function(t) {

        var n = t.entity;
        n instanceof u.HSCore.Model.CustomizedModelLightSlot ? t.selectedMeshIds.length  &&  e.push(n) : n instanceof u.HSCore.Model.CustomizedModelMolding  &&  t.selectedMeshNames.length  &&  e.push(n)
    })), e
}
}, {

key: "isSingleGroupSelected",
get: function() {

    if (this.isSelectedContainsGroup  ||  this.isSelectedContainsLightSlot) {

        var e = this._getSelectedMeshIds();
        if (e.length > 1) {

            var t = this.entity3d.getGroupMeshIds(e[0]);
            this.getChild3Ds().forEach((function(n) {

                return n.getGroupMeshIds  &&  t.xPushCollection(n.getGroupMeshIds(e[0]))
            }));
        var n = e.every((function(e) {

            return t.includes(e)
        }));
    if (e.length   == =  t.length  &&  n) return !0
}
}
return !1
}
}, {

key: "isSelectedContainsLightSlot",
get: function() {

    var e = this;
    return this.getSelectedMeshNames().some((function(t) {

        return e.entity3d.isLightSlotMeshByName(t)
    }))
}
}, {

key: "isSelectedContainsGroup",
get: function() {

    var e = this;
    return this.getSelectedMeshNames().some((function(t) {

        return e.entity3d.isGroupMeshByName(t)
    }))
}
}, {

key: "isSelectedContainsMolding",
value: function(e) {

    var t = this;
    return (e  ||  this.getSelectedMeshNames()).some((function(e) {

        return t.entity3d.isMoldingMeshByName(e)
    }))
}
}, {

key: "isSelectedContainsFace",
get: function() {

    var e = this;
    return this.getSelectedMeshNames().some((function(t) {

        return e.entity3d.isFaceMeshByName(t)
    }))
}
}, {

key: "isCmdActive",
get: function() {

    return this.app.cmdManager.current instanceof l.CmdAddMaterial  ||  this.app.cmdManager.current instanceof c.CmdAddDIYMaterial
}
}, {

key: "onCleanup",
value: function() {

    var e, t;
    this.entity3d  &&  (null   == =  (e = (t = this.entity3d).highlightMeshs)  ||  void 0   == =  e  ||  e.call(t, []), this.entity3d.selectMesh(), this.entity3d.isEditing = !1);
    this.unSelectChilds(), this.clearHighlightChildEntities()
}
}, {

key: "onESC",
value: function() {

    this.removeMultiMaterialsOrder(), this.entity3d.onESC()  &&  this.dispatchSelectedMaterialChanged()
}
}, {

key: "unselectMeshes",
value: function() {

    var e;
    null   == =  (e = this.entity3d)  ||  void 0   == =  e  ||  e.selectMesh(), this.unSelectChilds()
}
}, {

key: "unSelectChilds",
value: function() {

    var e = this;
    this.selectedChildEntities.forEach((function(t) {

        var n = e.canvas.displayList[t.id];
        t instanceof u.HSCore.Model.CustomizedModelLightSlot ? n.selectMesh() : t instanceof u.HSCore.Model.CustomizedModelMolding  &&  n.updateSelectOutlineMesh(!1, !1)
    }))
}
}, {

key: "_getFaceIdsNeedPattern",
value: function(e, t) {

    var n = null  ==  t ? void 0 : t.autoGroupLightSlotId;
    return n  &&  e.includes(n) ? [n] : e
}
}, {

key: "onCatalogItemClicked",
value: function(e, t) {

    var n, i, o = this,
    r = arguments.length > 3 ? arguments[3] : void 0,
    s = arguments.length > 4 ? arguments[4] : void 0;
    if (arguments.length > 2  &&  void 0  ! ==   arguments[2]  &&  arguments[2]  &&  this.replaceSameMaterialData.size > 0) this.replaceSameMaterial(e, t);
    else {

        var l, c = [];
        if ((t instanceof u.HSCore.Model.NCustomizedParametricCeiling  ||  t instanceof u.HSCore.Model.NCustomizedParametricBackgroundWall)  &&  (this.entity = t, c = t.getAllFaceMeshKeys()), (null   == =  (n = t)  ||  void 0   == =  n ? void 0 : n.parent) instanceof u.HSCore.Model.NCustomizedParametricCeiling  ||  (null   == =  (i = t)  ||  void 0   == =  i ? void 0 : i.parent) instanceof u.HSCore.Model.NCustomizedParametricBackgroundWall) this.entity = null   == =  (l = t)  ||  void 0   == =  l ? void 0 : l.parent;
        this.entity3d = this.canvas.displayList[this.entity.id];
        var h = this.entity;
        if (!!HSApp.Util.NCustomizedFeatureModel.isNCustomizedEnv()  &&  HSApp.App.getApp().activeEnvironment.getEditViewModel()   == =  HSFPConstants.EditViewModels.EDIT_VIEW_MODEL_ELEVATION  ||  !this.app.is2DViewActive()  ||  !t  ||  t instanceof u.HSCore.Model.NCustomizedModelMolding  ||  t instanceof u.HSCore.Model.NCustomizedModelLightSlot  ||  t instanceof u.HSCore.Model.NCustomizedModelLightBand) {

            var g = this.isMaterialReplaceByDragging ? this._getHighlightedMeshIds(t) : this._getSelectedMeshIds();
            c = this._getMeshNamesByMeshIds(g)
        } else h.getBottomFaceMeshKey  &&  c.push(h.getBottomFaceMeshKey(t.id)), t = this.entity;
    if (!(c.length  <=  0))
    if (t instanceof u.HSCore.Model.NCustomizedParametricBackgroundWall) {

        if (this.app.is2DViewActive()  &&  r) {

            var m = HSApp.App.getApp().activeEnvironment.face,
            v = HSApp.App.getApp().activeEnvironment.face.customizedFeatureModel.sketch.convert3dMatrix.toArray(),
            y = (new f.Matrix4).fromArray(v),
            b = new f.Vector3(r[0], r[1], 2.1).transformed(y),
            _ = HSApp.View.T3d.Util.ModelSpaceToViewSpace(b),
            C = new d.Vector3(_.x, _.y, _.z),
            k = m.getOuterLoopPolygon().map((function(e) {

                return new d.Vector3(e.x, e.y, e.z)
            })),
        x = GeLib.PolygonUtils.getPolygonNormal(k),
        S = new f.Vector3(x.x, x.z, -x.y).reversed(),
        w = HSApp.App.getApp().getActive3DView().selector.pickByRay(C, S, !0, !0).find((function(e) {

            return e.viewObject.entity instanceof u.HSCore.Model.NCustomizedParametricBackgroundWall
        }));
    w  &&  (c = [w.meshName])
}
var T = this.app.transManager.createRequest(HSFPConstants.RequestType.ApplyNCustomizedParametricBackgroundWall, [t, c, e]);
this.app.transManager.commit(T)
} else if (e.contentType.isTypeOf(u.HSCatalog.ContentTypeEnum.ext_all_seamfiller  &&  !(t instanceof u.HSCore.Model.NCustomizedFeatureModel  ||  t instanceof u.HSCore.Model.NCustomizedModelLightSlot  ||  t instanceof u.HSCore.Model.NCustomizedModelMolding)))
if (h.hasFaceMaterial(c[0])) {

    var M = h.getFaceMaterial(c[0]).mixpaint.mixPave.getUniqueRegion();
    if (!M) return;
    var P = {

        material: HSApp.PaintPluginHelper.Pave.MixPaintPluginHelper.getSeamMaterialArgs(e)
    },
E = {

    entity: h,
    faceIds: c
},
A = this.app.transManager.createRequest(HSFPConstants.RequestType.ChangePolygonSeam, [M, P, E]);
this.app.transManager.commit(A)
} else HSApp.PaintPluginHelper.Pave.MixPaintPluginHelper.getSeamDataAsync(h, c, {

color: e.color
}).then((function(e) {

o.app.transManager.commit(HSApp.PaintPluginHelper.Pave.MixPaintPluginHelper.getCustomizedModelRequest(h, e)), o.app.signalContextualtoolRefresh.dispatch({

    forceUpdate: !0
})
}));
else {

    if (c.every((function(e) {

        var n, i, o;
        return (null   == =  (n = t)  ||  void 0   == =  n  ||  null   == =  (i = n.isFaceSupportPaintMaterialByMeshKey)  ||  void 0   == =  i ? void 0 : i.call(n, e))  ||  (null   == =  (o = h.isFaceSupportPaintMaterial)  ||  void 0   == =  o ? void 0 : o.call(h, e))
    }))) {

    var H = this._getFaceIdsNeedPattern(c, s);
    return HSApp.PaintPluginHelper.Pave.MixPaintPluginHelper.getPatternDataAsync(t  ||  h, H, e).then((function(e) {

        var n, i = new Map,
        a = !1;
        if (e.forEach((function(e, t) {

            if (e instanceof u.HSCore.Material.Material) {

                var n = e.mixpaint;
                i.set(t, n)
            } else i.set(t, e)
    })), t instanceof u.HSCore.Model.NCustomizedFeatureModel  ||  t instanceof u.HSCore.Model.NCustomizedModelLightSlot) {

    a = !0, HSApp.Util.LoggerUtil.actionTrackStart("start.ApplyNCustomizedModelMaterial", "换材质（非曲面）开始", !1);
    var r = o.app.transManager.startSession();
    if (n = o.app.transManager.createRequest(HSFPConstants.RequestType.ApplyNCustomizedModelMaterial, [t, i]), o.app.transManager.commit(n), null  !=  s  &&  s.autoGroupLightSlotId) {

        var l = null  ==  s ? void 0 : s.autoGroupLightSlotId,
        c = o.app.transManager.createRequest(HSFPConstants.RequestType.ApplyNCustomizedAutoGroupLightSlot, [{

                entity: t,
                faceType: l
            }]);
    o.app.transManager.commit(c)
}
r.commit()
} else n = HSApp.PaintPluginHelper.Pave.MixPaintPluginHelper.getCustomizedModelRequest(h, e), o.app.transManager.commit(n);
a  &&  HSApp.Util.LoggerUtil.actionTrackEnd("end.ApplyNCustomizedModelMaterial", "换材质（非曲面）结束", !1), o.app.signalContextualtoolRefresh.dispatch({

    forceUpdate: !0
}), h instanceof u.HSCore.Model.NCustomizedFeatureModel  &&  o.dispatchSelectedMaterialChanged(!0)
})), void this._replaceAfterHandle()
}
var I = p.default.cloneDeep(e),
R = u.HSCore.Material.Util.getMaterialDataObjectFromCatalogMeta(I),
D = new Map;
if (c.forEach((function(t) {

    var n = R.clone();
    if (e.contentType.isTypeOf(u.HSCatalog.ContentTypeEnum.Wallwrap)) {

        var i = h.getFacePaths(t),
        o = h.getFaceProjectionPlane(t);
        if (o  &&  i  &&  i.length) {

            var r = u.HSCore.Util.Math.getPlaneProjectionMatrix(o, o.projectPoint(new d.Vector3)),
            s = u.HSCore.Util.Math.getBounds(i[0].map((function(e) {

                return new d.Vector3(e.x, e.y, e.z).applyMatrix4(r)
            }))),
        l = (0, a.default)(s, 4),
        c = l[2],
        p = l[3];
        n.tileSize_x = c, n.tileSize_y = p
    }
}
D.set(t, n)
})), t instanceof u.HSCore.Model.NCustomizedModelMolding) {

var z, F = (null   == =  (z = D.values())  ||  void 0   == =  z  ||  null   == =  (z = z.next())  ||  void 0   == =  z ? void 0 : z.value)  ||  {
};
HSApp.Util.LoggerUtil.actionTrackStart("start.ApplyNCustomizedModelMoldingMaterial", "线条换材质开始", !1);
var O = this.app.transManager.createRequest(HSFPConstants.RequestType.ApplyNCustomizedModelMoldingMaterial, [
    [t], F
]);
return this.app.transManager.commit(O), HSApp.Util.LoggerUtil.actionTrackEnd("end.ApplyNCustomizedModelMoldingMaterial", "线条换材质结束", !1), void this.dispatchSelectedMaterialChanged(!0)
}
if (t instanceof u.HSCore.Model.NCustomizedFeatureModel  ||  t instanceof u.HSCore.Model.NCustomizedModelLightSlot) {

    HSApp.Util.LoggerUtil.actionTrackStart("start.ApplyNCustomizedModelMaterial", "换材质（曲面）开始", !1);
    var L = this.app.transManager.createRequest(HSFPConstants.RequestType.ApplyNCustomizedModelMaterial, [t, D]);
    this.app.transManager.commit(L), HSApp.Util.LoggerUtil.actionTrackEnd("end.ApplyNCustomizedModelMaterial", "换材质（曲面）结束", !1)
} else this.app.transManager.commit(HSApp.PaintPluginHelper.Pave.MixPaintPluginHelper.getCustomizedModelRequest(h, D));
this._replaceAfterHandle(), this.dispatchSelectedMaterialChanged(!0)
}
}
}
}, {

key: "_replaceAfterHandle",
value: function() {

    !this.isMaterialReplaceByDragging  &&  HSApp.Util.NCustomizedFeatureModel.isNCustomizedEnv()  &&  (this.app.pluginManager.getPlugin(HSFPConstants.PluginType.Catalog).closeIndependent(), this.app.activeEnvironment.clearSelectedData(), this.app.signalPropertyBarRefresh.dispatch())
}
}, {

key: "replaceSameMaterial",
value: function(e, t) {

    var n = this,
    i = [],
    o = [];
    if (t instanceof u.HSCore.Model.NCustomizedModelMolding) {

        var r = p.default.cloneDeep(e),
        s = u.HSCore.Material.Util.getMaterialDataObjectFromCatalogMeta(r),
        l = new Map,
        c = this.app.transManager.startSession();
        return this.replaceSameMaterialData.forEach((function(i) {

            var o;
            i.faceIds.forEach((function(n) {

                var i = s.clone();
                if (e.contentType.isTypeOf(u.HSCatalog.ContentTypeEnum.Wallwrap)) {

                    var o = t.parent,
                    r = o.getFacePaths(n),
                    c = o.getFaceProjectionPlane(n);
                    if (c  &&  r  &&  r.length) {

                        var p = u.HSCore.Util.Math.getPlaneProjectionMatrix(c, c.projectPoint(new d.Vector3)),
                        h = u.HSCore.Util.Math.getBounds(r[0].map((function(e) {

                            return new d.Vector3(e.x, e.y, e.z).applyMatrix4(p)
                        }))),
                    f = (0, a.default)(h, 4),
                    g = f[2],
                    m = f[3];
                    i.tileSize_x = g, i.tileSize_y = m
                }
        }
    l.set(n, i)
}));
var r = (null   == =  (o = l.values())  ||  void 0   == =  o  ||  null   == =  (o = o.next())  ||  void 0   == =  o ? void 0 : o.value)  ||  {
},
c = n.app.transManager.createRequest(HSFPConstants.RequestType.ApplyNCustomizedModelMoldingMaterial, [
    [i.entity], r
]);
n.app.transManager.commit(c)
})), c.commit({

mergeRequest: !0
}), void this.dispatchSelectedMaterialChanged(!0)
}
var h = HSApp.PaintPluginHelper.Pave.MixPaintPluginHelper;
this.replaceSameMaterialData.forEach((function(t) {

    o.push(t.entity), i.push(h.getPatternDataAsync(t.entity, t.faceIds, e))
})), Promise.all(i).then((function(e) {

var t, i = [],
a = m(e);
try {

    var r = function() {

        var e = t.value,
        n = new Map;
        e.forEach((function(e, t) {

            var i = e.mixpaint;
            i  &&  n.set(t, i)
        })), i.push(n)
};
for (a.s(); !(t = a.n()).done;) r()
} catch (e) {

a.e(e)
} finally {

a.f()
}
var s = n.app.transManager.createRequest(HSFPConstants.RequestType.ReplaceSameMaterialNCustomized, [o, i]);
n.app.transManager.commit(s), n.dispatchSelectedMaterialChanged(!0)
}))
}
}, {

key: "clearHighlightChildEntities",
value: function() {

    this.highlightChildEntities.clear()
}
}, {

key: "getSelectedMeshNames",
value: function(e) {

    return this._getMeshNamesByMeshIds(this._getSelectedMeshIds(e), e)
}
}, {

key: "dispatchSelectedMaterialChanged",
value: function(e) {

    this.signalSelectedMaterialChanged.dispatch({

        faceMaterial: this.getSelectedMaterialData(),
        selectedMaterialDatas: this.getAllSelectedMaterialDatas(),
        refresh: e
    })
}
}, {

key: "unGroup",
value: function() {

    var e = this._getSelectedMeshId();
    if (e) {

        var t = this.getChild3Ds().find((function(t) {

            return t.entity instanceof u.HSCore.Model.CustomizedModelLightSlot  &&  !!t.meshMap.get(e)
        }));
    t ? (this.entity3d.onDoubleClickMesh(e, t), t.onDoubleClickMesh(e)) : this.entity3d.onDoubleClickMesh(e), this.dispatchSelectedMaterialChanged()
}
}
}, {

key: "selectSameMaterialByMeshName",
value: function(e) {

    var t = this.MaterialBrushUtil.getSameMaterialFaceIds(this.entity, e),
    n = this.entity3d.getMeshIdsByMeshNames(t);
    this.entity3d.selectMeshIds(n, void 0, !0)
}
}, {

key: "selectSameMaterialByMeshId",
value: function(e) {

    var t = this._getMeshNamesByMeshIds([e])[0];
    this.selectSameMaterialByMeshName(t)
}
}, {

key: "highlightAllFeatureModelSameMaterial",
value: function(e, t) {

    var n = this,
    i = this.app.getActive3DView().displayList;
    this.replaceSameMaterialData.clear();
    var o = h.default.getCanReplaceSameMaterialModels(e, t);
    e instanceof u.HSCore.Model.NCustomizedModelMolding ? o.forEach((function(e) {

        var t = i[e.id];
        e.setFlagOn(u.HSCore.Model.EntityFlagEnum.selected, !0), t.updateSelectOutlineMesh(!0), n.replaceSameMaterialData.set(e.id, {

            entity: e,
            isMolding: !0,
            faceIds: t.allMeshes.map((function(e) {

                return e.getName()
            }))
    })
})) : o.forEach((function(o) {

var a, r, s = h.default.getSameMaterialFaceIds(o, e, t),
l = i[o.id],
c = null   == =  (a = l.getMeshIdsByMeshNames)  ||  void 0   == =  a ? void 0 : a.call(l, s);
null   == =  (r = l.selectMeshIds)  ||  void 0   == =  r  ||  r.call(l, c, !1, !0), n.replaceSameMaterialData.set(o.id, {

    entity: o,
    faceIds: s
})
}))
}
}, {

key: "highLightSameMaterialByMeshName",
value: function(e) {

    var t = this,
    n = this.MaterialBrushUtil.getSameMaterialFaceIds(this.entity, e),
    i = this.entity3d.getMeshIdsByMeshNames(n);
    this.entity3d.highlightMeshIds(i), this.getChild3Ds().forEach((function(e) {

        if (e.meshMap) Array.from(e.meshMap.keys()).filter((function(e) {

            return i.includes(e)
        })).length  &&  t.highlightChildEntities.set(e.entity.id, e.entity);
    else if (e.allMeshes) {

        e.allMeshes.map((function(e) {

            return e.getRuntimeID()
        })).filter((function(e) {

        return i.includes(e)
    })).length  &&  t.highlightChildEntities.set(e.entity.id, e.entity)
}
}))
}
}, {

key: "highlightFaceGroupByMeshId",
value: function(e, t) {

    var n = this,
    i = e;
    (u.HSCore.Util.NCustomizedFaceGroup.isFaceGroup(t, i) ? u.HSCore.Util.NCustomizedFaceGroup.getFaceItems(t, i) : [{

            entity: t,
            faceType: i
        }]).forEach((function(e) {

    var t = n.app.getActive3DView().displayList[e.entity.id],
    i = t.getMeshIdsByMeshNames([e.faceType]);
    i.length > 0  &&  t.highlightMeshs(i, !0)
}))
}
}, {

key: "highLightSameMaterialByMeshId",
value: function(e) {

    var t = this._getMeshNamesByMeshIds([e])[0];
    this.highLightSameMaterialByMeshName(t)
}
}, {

key: "removeMultiMaterialsOrder",
value: function() {

    this.editMode   == =  y.editSameFace  &&  (this._toolbarPlugin.setToolbarItemisPressed({

        type: HSFPConstants.CommandType.ChooseMutiMaterials,
        isPressed: !1
    }), this.editMode = y.editFace)
}
}, {

key: "getSelectedMaterialData",
value: function(e) {

    var t = e  ||  this._getSelectedMeshId();
    if (t) {

        var n = this._getMeshNamesByMeshIds([t])[0];
        if (n) return this.entity.getFaceMaterialData(n)
    }
}
}, {

key: "getChild3Ds",
value: function(e, t) {

    return t = t  ||  this.entity3d, Array.from(t.childItems).filter((function(t) {

        return !(e  &&  !e.includes(t.entity))
    }))
}
}, {

key: "clearMaterial",
value: function() {

    var e = this.selectOnFaceCanDoMixpaint();
    e  &&  (this.app.transManager.commit(this.app.transManager.createRequest(HSFPConstants.RequestType.ClearCustomizedModelMaterial, [e.entity, e.faceId])), this.dispatchSelectedMaterialChanged(!0))
}
}, {

key: "doMixpaint",
value: function() {

    var e = this.selectOnFaceCanDoMixpaint();
    e  &&  (this.app.suspendActiveEnvironment(), this.app.cmdManager.executeCommand(HSFPConstants.CommandType.MixPaint.Start, [{

            entity: e.entity,
            faceType: e.faceId,
            isDIYFace: !0
        }]))
}
}, {

key: "canGroupFaces",
value: function(e) {

    if (!((e = e  ||  this.entity) instanceof u.HSCore.Model.CustomizedModel  ||  e instanceof u.HSCore.Model.NCustomizedFeatureModel)) return !1;
    var t = this.getSelectedMeshNames(e)  ||  [];
    return t.length  >=  2  &&  !u.HSCore.Util.Paints.isSameModelFaceGroup(e, t)
}
}, {

key: "canUnGroupFaces",
value: function(e) {

    if (!((e = e  ||  this.entity) instanceof u.HSCore.Model.CustomizedModel  ||  e instanceof u.HSCore.Model.NCustomizedFeatureModel)) return !1;
    var t = this.getGroupFaces(e)  ||  [];
    return t.length  >=  2  &&  u.HSCore.Util.Paints.isSameModelFaceGroup(e, t)
}
}, {

key: "getGroupFaces",
value: function(e) {

    e = e  ||  this.entity;
    var t = this.getSelectedMeshNames(e)  ||  [];
    if (!t.length  ||  t.length > 1  &&  !u.HSCore.Util.Paints.isSameModelFaceGroup(e, t)) return t;
    var n = e.getFaceMaterial(t[0]);
    return n  &&  n.mixpaint  &&  n.mixpaint.getFaceIds()  ||  t
}
}, {

key: "hasFaceSelected",
value: function() {

    return !!(this.getSelectedMeshNames()  ||  []).length
}
}, {

key: "groupMixpaint",
value: function(e, t) {

    e = e  ||  this.entity;
    var n = this.app.cmdManager,
    i = (t = t  ||  this.getSelectedMeshNames(e)).map((function() {

        return e
    })),
o = n.createCommand(HSFPConstants.CommandType.MixPaint.CmdConnectFaces, [i, t]);
n.execute(o), n.complete(o)
}
}, {

key: "unGroupMixpaint",
value: function(e, t) {

    e = e  ||  this.entity;
    var n = this.app.cmdManager,
    i = (t = t  ||  this.getGroupFaces(e)).map((function() {

        return e
    })),
o = n.createCommand(HSFPConstants.CommandType.MixPaint.CmdDisConnectFaces, [i, t]);
n.execute(o), n.complete(o)
}
}, {

key: "setEditMode",
value: function(e) {

    this.editMode = e;
    var t = e   == =  y.editSameFace,
    n = this.getSelectedMeshNames()[0];
    t  &&  n  ||  this._toolbarPlugin.setToolbarItemisPressed({

        type: HSFPConstants.CommandType.ChooseMutiMaterials,
        isPressed: t
    }), t  &&  n  &&  this.selectSameMaterialByMeshName(n)
}
}, {

key: "applySelectedToAllMoldings",
value: function() {

    var e = this,
    t = this.getSelectedMeshNames();
    if (1   == =  t.length) {

        var n = t[0],
        i = new Map,
        o = this.entity.getFaceMaterialData(n);
        this.entity.faceIds.filter((function(t) {

            return e.entity3d.isMoldingMeshByName(t)
        })).forEach((function(e) {

        return i.set(e, o)
    })), this.app.transManager.commit(HSApp.PaintPluginHelper.Pave.MixPaintPluginHelper.getCustomizedModelRequest(this.entity, i)), this.app.signalContextualtoolRefresh.dispatch({

    forceUpdate: !0
})
}
}
}, {

key: "applySelectedToAll",
value: function() {

    var e = this,
    t = this.getSelectedMeshNames();
    if (1   == =  t.length) {

        var n, i = t[0],
        o = new Map,
        a = this.entity.faceIds;
        if (this.entity.hasFaceMaterial(i)) {

            var r = this.entity.getFaceMaterial(i);
            a.forEach((function(t) {

                e.entity.isFaceSupportPaintMaterial(t)  &&  o.set(t, r.clone())
            })), n = {

            refreshAll: !0
        }
} else {

var s = this.entity.getFaceMaterialData(i).clone();
s.customizedTextureURI = void 0, a.forEach((function(e) {

    o.set(e, s)
}))
}
this.app.transManager.commit(HSApp.PaintPluginHelper.Pave.MixPaintPluginHelper.getCustomizedModelRequest(this.entity, o, n)), this.app.signalContextualtoolRefresh.dispatch({

    forceUpdate: !0
})
}
}
}, {

key: "selectOnFaceCanDoMixpaint",
value: function() {

    var e = this,
    t = this.getSelectedMeshNames();
    if (t.every((function(t) {

        return e.entity.isFaceSupportPaintMaterial(t)
    }))) return {

    entity: this.entity,
    faceId: t[0]
}
}
}, {

key: "getAllSelectedMaterialDatas",
value: function() {

    var e = this,
    t = this.getSelectedMeshNames();
    return t.length ? t.map((function(t) {

        return e.entity.getFaceMaterialData(t)
    })).filter((function(e) {

    return !!e
})) : []
}
}, {

key: "clearHighlightSameMaterialEntities",
value: function() {

    var e = this;
    this.replaceSameMaterialData.forEach((function(t) {

        var n, i = e.app.getActive3DView().displayList[t.entity.id];
        t.isMolding ? (t.entity.setFlagOff(u.HSCore.Model.EntityFlagEnum.selected, !0), null  ==  i  ||  i.updateSelectOutlineMesh(!1)) : null  ==  i  ||  null   == =  (n = i.selectMeshs)  ||  void 0   == =  n  ||  n.call(i)
    })), this.replaceSameMaterialData.clear()
}
}])
}()
}
