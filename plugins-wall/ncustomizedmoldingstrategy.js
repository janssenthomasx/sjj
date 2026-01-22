/**
 * Module: NCustomizedMoldingStrategy
 * Original ID: 393293
 * Exports: NCustomizedMoldingStrategy
 */

(e, t, n) => {

    "use strict";
    var i = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.NCustomizedMoldingStrategy = void 0;
var o = i(n(684190)),
r = i(n(999944)),
l = i(n(126007)),
s = i(n(474653)),
c = i(n(713688)),
u = i(n(690294)),
d = n(635589),
p = n(518193),
g = i(n(967169)),
h = m(n(815362)),
f = m(n(819043));

function m(e, t) {

    if ("function"  ==  typeof WeakMap) var n = new WeakMap,
    i = new WeakMap;
    return (m = function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var o, r, l = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  a(e)  &&  "function"  !=  typeof e) return l;
    if (o = t ? i : n) {

        if (o.has(e)) return o.get(e);
        o.set(e, l)
    }
for (var s in e) "default"  ! ==   s  &&  {
}.hasOwnProperty.call(e, s)  &&  ((r = (o = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, s))  &&  (r.get  ||  r.set) ? o(l, s, r) : l[s] = e[s]);
return l
})(e, t)
}

function v(e, t) {

    var n = "undefined"  !=  typeof Symbol  &&  e[Symbol.iterator]  ||  e["@@iterator"];
    if (!n) {

        if (Array.isArray(e)  ||  (n = function(e, t) {

            if (e) {

                if ("string"  ==  typeof e) return y(e, t);
                var n = {
                }.toString.call(e).slice(8, -1);
            return "Object"   == =  n  &&  e.constructor  &&  (n = e.constructor.name), "Map"   == =  n  ||  "Set"   == =  n ? Array.from(e) : "Arguments"   == =  n  ||  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? y(e, t) : void 0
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
var o,
r = !0,
l = !1;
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

    l = !0,
    o = e
},
f: function() {

    try {

        r  ||  null  ==  n.return  ||  n.return()
    } finally {

    if (l) throw o
}
}
}
}

function y(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var n = 0, i = Array(t); n < t; n++) i[n] = e[n];
    return i
}

function A(e, t, n) {

    return t = (0, s.default)(t),
    (0, l.default)(e, C() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
}

function C() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (C = function() {

    return !!e
})()
}

function S(e, t, n, i) {

    var a = (0, c.default)((0, s.default)(1 & i ? e.prototype : e), t, n);
    return 2 & i  &&  "function"  ==  typeof a ? function(e) {

        return a.apply(n, e)
    } : a
}
t.NCustomizedMoldingStrategy = function(e) {

    function t() {

        var e;
        return (0, o.default)(this, t),
        (e = A(this, t)).data = void 0,
        e.CURSORSTYLES = void 0,
        e._lastHoveredEntity = void 0,
        e._lastAddMolding = void 0,
        e._isLineSelecting = void 0,
        e._ctrlPressed = void 0,
        e._lastPickResults = void 0,
        e._highlightCustomizedModel3d = void 0,
        e._appliedMoldingMeshes = void 0,
        e._graphicsDatasMap = void 0,
        e._customizedEntities = void 0,
        e._entity3dMap = void 0,
        e.backgroundNormal = void 0,
        e.previewMoldingRequest = void 0,
        e.isStrategyInit = void 0,
        e.preview = void 0,
        e._updateGraphicsDatasMap = function() {

            e._graphicsDatasMap.clear()
        },
    e._isLineSelecting = !1,
    e._ctrlPressed = !1,
    e._lastPickResults = void 0,
    e._highlightCustomizedModel3d = void 0,
    e._appliedMoldingMeshes = [],
    e._graphicsDatasMap = new Map,
    e._customizedEntities = [],
    e._entity3dMap = new Map,
    e.backgroundNormal = void 0,
    e.CURSORSTYLES = {

        LINE_CURSOR: "cursor: url(".concat(d.HSConstants.Resources.svgs.line_select_cursor, ") 3 10, auto;
        "),
        FACE_CURSOR: "cursor: url(".concat(d.HSConstants.Resources.svgs.face_select_cursor, ") 6 5, auto;
        ")
    },
e.isStrategyInit = !1,
e.preview = _.debounce(e._previewNCustomizedModelMolding, 100),
e
}
return (0, u.default)(t, e),
(0, r.default)(t, [{

        key: "init",
        value: function(e, n, i) {

            var a = this;
            S(t, "init", this, 3)([e, n, i]), this._updateViewCursor();
            var o = [];
            if (this.app.floorplan.forEachContent((function(e) {

                (e instanceof d.HSCore.Model.NCustomizedFeatureModel  ||  e instanceof d.HSCore.Model.NCustomizedModelLightSlot)  &&  !e.isFlagOn(d.HSCore.Model.EntityFlagEnum.freezed)  &&  o.push(e)
            })), 0  ! ==   o.length) {

            var r = this.app.getActive3DView();
            o.forEach((function(e) {

                var t = r.displayList[e.id];
                t  &&  a._customizedEntities.push(t)
            }));
        var l = r.selector.picker;
        l  &&  (l.sortTolerance = .012)
    }
n   == =  d.HSCore.Model.MoldingTypeEnum.Mitre  &&  (this._isLineSelecting = !0, this._updateViewCursor()), this._startPreviewMolding(), this._setBackgroundNormal(), this.app.transManager.signalUndoRedoStateChanged.listen(this._updateGraphicsDatasMap), this.isStrategyInit = !0
}
}, {

key: "onCleanup",
value: function() {

    if (this._lastAddMolding  &&  this.app.selectionManager.select(this._lastAddMolding), this._lastHoveredEntity instanceof d.HSCore.Model.NCustomizedParametricBackgroundWall) {

        var e = p.HSApp.App.getApp().getActive3DView().displayList[this._lastHoveredEntity.id];
        e  &&  e.enableAllMesh  &&  (e.enableAllMesh = !1)
    }
this._updateViewCursor(p.HSApp.View.CursorEnum.default), this._removeHighlight(), this._abortPreviewMolding(), this._highlightCustomizedModel3d = void 0, this._appliedMoldingMeshes = [], this._graphicsDatasMap.clear(), this._entity3dMap.clear(), this._customizedEntities = [], this.isStrategyInit = !1, this._isLineSelecting = !1, this.backgroundNormal = void 0, this.app.transManager.signalUndoRedoStateChanged.unlisten(this._updateGraphicsDatasMap)
}
}, {

key: "_startPreviewMolding",
value: function() {

    if (!this.previewMoldingRequest) {

        var e = this.app.transManager;
        this.previewMoldingRequest = e.createRequest(HSFPConstants.RequestType.PreviewNCustomizedMoldingRequest)
    }
}
}, {

key: "strategyIsCando",
value: function() {

    return !!this.app.is3DViewActive()
}
}, {

key: "_highlightMeshes",
value: function() {

    var e = arguments.length > 0  &&  void 0  ! ==   arguments[0] ? arguments[0] : void 0,
    t = arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : void 0,
    n = arguments.length > 2  &&  void 0  ! ==   arguments[2]  &&  arguments[2],
    i = p.HSApp.View.T3d.Constants.CUSTOMIZEDMODEL_SELECTION_YELLOW_HIGHLIGHT_COLOR;
    if (this._highlightCustomizedModel3d  &&  t  ! ==   this._highlightCustomizedModel3d  &&  this._highlightCustomizedModel3d.highlightMeshs(this._appliedMoldingMeshes, !1, i), t) {

        n  &&  (this._appliedMoldingMeshes = this._appliedMoldingMeshes.concat(e));
        var a = this._appliedMoldingMeshes;
        this._highlightCustomizedModel3d = t, t.highlightMeshs(a, !1, i), n  ||  t.highlightMeshs(e, !0)
    }
}
}, {

key: "_removeHighlight",
value: function() {

    this._appliedMoldingMeshes = [], this._entity3dMap.forEach((function(e) {

        e.highlightMesh()
    }))
}
}, {

key: "stringFace",
value: function(e, t) {

    return t  &&  (t instanceof d.HSCore.Model.NCustomizedFeatureModel  ||  t instanceof d.HSCore.Model.NCustomizedModelMolding  ||  t instanceof d.HSCore.Model.NCustomizedModelLightSlot) ? this._isLineSelecting ? this.moldingType   == =  d.HSCore.Model.MoldingTypeEnum.Mitre ? ResourceManager.getString("plugin_ceilingstyle_face_ctrl_press_hint_for_mitre") : ResourceManager.getString("plugin_ceilingstyle_face_ctrl_press_hint_for_cornice") : ResourceManager.getString("plugin_ceilingstyle_ctrl_press_hint_for_cornice") : ResourceManager.getString("plugin_ceilingstyle_select_entity_line_for_cornice")
}
}, {

key: "onReceive",
value: function(e, n) {

    switch (e) {

        case "mousemove":
        if (!n  ||  !n.entity) return !1;
        var i = n.entity;
        if (this.data = n, this._ctrlPressed = n.event  &&  (p.HSApp.Util.UserAgent.isMAC() ? n.event.ctrlKey  ||  n.event.metaKey : n.event.ctrlKey), this._updateViewCursor(), this._isCurrentEditNCustomizedModel(i)) {

            if (!this._lastHoveredEntity  ||  i  &&  i  ! ==   this._lastHoveredEntity) {

                if (this._lastHoveredEntity instanceof d.HSCore.Model.NCustomizedParametricBackgroundWall) {

                    var a = p.HSApp.App.getApp().getActive3DView().displayList[this._lastHoveredEntity.id];
                    a  &&  a.enableAllMesh  &&  (a.enableAllMesh = !1)
                }
            if (i instanceof d.HSCore.Model.NCustomizedParametricBackgroundWall) {

                var o = p.HSApp.App.getApp().getActive3DView().displayList[i.id];
                o  &&  !o.enableAllMesh  &&  (o.enableAllMesh = !0)
            }
        this._lastHoveredEntity = i
    }
this._recordEntityInfo(i, n), this.preview(n)
} else i instanceof d.HSCore.Model.NCustomizedModelMolding  ||  (this._removePreviewMolding(), this._highlightMeshes());
break;
case "click":
if (!n) return !1;
var r = n.event,
l = n.entity;
if (0   == =  r.button  &&  this._lastHoveredEntity) {

    var s;
    if (this._isCurrentEditNCustomizedModel(l))(s = this._isLineSelecting ? this._createMoldingByEdge(n) : this._createMoldingByFace(n))  &&  (this._lastAddMolding = s);
    return !0
}
break;
case "keydown":
this._ctrlPressed = this._isCtrl(n.keyCode);
break;
case "keyup":
var c = this._isCtrl(n.keyCode);
if (this._ctrlPressed  &&  c) return this._ctrlPressed = !1, this._isNCustomizedEnv()  &&  this.moldingType  ! ==   d.HSCore.Model.MoldingTypeEnum.Mitre  &&  (this._removeHighlight(), this._isLineSelecting = !this._isLineSelecting, this._updateViewCursor()), this.onReceive("mousemove", this.data), !0;
break;
default:
return S(t, "onReceive", this, 3)([e, n])
}
return !1
}
}, {

key: "_isCtrl",
value: function(e) {

    return p.HSApp.Util.UserAgent.isMAC() ? e   == =  p.HSApp.Util.Keyboard.KeyCodes.CTRL  ||  e   == =  p.HSApp.Util.Keyboard.KeyCodes.MAC_WK_CMD_LEFT  ||  e   == =  p.HSApp.Util.Keyboard.KeyCodes.MAC_WK_CMD_RIGHT : e   == =  p.HSApp.Util.Keyboard.KeyCodes.CTRL
}
}, {

key: "_isNCustomizedEnv",
value: function() {

    var e = this.app.activeEnvironmentId;
    return [HSFPConstants.Environment.NCustomizedCeilingModel, HSFPConstants.Environment.NCustomizedPlatform, HSFPConstants.Environment.NCustomizedBackgroundWall].includes(e)
}
}, {

key: "_updateViewCursor",
value: function() {

    var e = arguments.length > 0  &&  void 0  ! ==   arguments[0] ? arguments[0] : void 0,
    t = this.app.getActive3DView();
    e  ||  (e = this._isLineSelecting ? this.CURSORSTYLES.LINE_CURSOR : this.CURSORSTYLES.FACE_CURSOR), t  &&  t.context.cursorStatus.setCurrentStatus(e)
}
}, {

key: "_isEntityNCustomizedModel",
value: function(e) {

    return e  &&  (e instanceof d.HSCore.Model.NCustomizedFeatureModel  ||  e instanceof d.HSCore.Model.NCustomizedModelLightSlot)
}
}, {

key: "_isCurrentEditNCustomizedModel",
value: function(e) {

    if (!this._isEntityNCustomizedModel(e)) return !1;
    var t = p.HSApp.App.getApp().activeEnvironment.face,
    n = e instanceof d.HSCore.Model.NCustomizedModelLightSlot ? null  ==  e ? void 0 : e.getUniqueParent() : e,
    i = d.HSCore.Util.Content.getHostedFace(n);
    return !(!i  ||  !t  ||  i.id  ! ==   t.id)
}
}, {

key: "_recordEntityInfo",
value: function(e, t) {

    var n = e  &&  this._graphicsDatasMap.get(e.id);
    n  ||  (n = e.getGraphicsData(), this._graphicsDatasMap.set(e.id, n));
    var i = t  &&  t.mouseOver  &&  t.mouseOver.length > 0 ? t.mouseOver[0] : void 0;
    i  &&  i.viewObject  &&  this._entity3dMap.set(e.id, i.viewObject)
}
}, {

key: "_previewNCustomizedModelMolding",
value: function(e) {

    var t = p.HSApp.App.getApp().cmdManager.current,
    n = [HSFPConstants.CommandType.AddCatalogMolding, HSFPConstants.CommandType.CmdCopyMolding];
    if (t  &&  n.includes(t.type)) {

        var i = e.pickResults;
        this._lastPickResults  ! ==   i  &&  (this._lastPickResults = i);
        var a = i ? i[0] : void 0;
        if (this._isLineSelecting) {

            if (a  &&  this._isEntityNCustomizedModel(this._lastHoveredEntity)) {

                var o = a.viewObject;
                if (!o) return !1;
                this._previewMoldingByEdge(e);
                var r = o.entity,
                l = r  &&  this._graphicsDatasMap.get(r.id),
                s = l  &&  l.faces;
                if (o  &&  o.isFaceMeshByName  &&  o.isFaceMeshByName(a.meshName, s)) return;
                if (o.isFaceMeshById  &&  o.isFaceMeshByName(a.meshName, s)) this._highlightMeshes();
                else o.getPathsByMeshId  &&  o.getPathsByMeshId(a.meshId, void 0, l)  &&  this._highlightMeshes([a.meshId], o)
            } else this._removePreviewMolding();
        return !0
    }
var c = a.viewObject;
if (!c) return !1;
var u = c.entity,
d = u  &&  this._graphicsDatasMap.get(u.id),
g = d  &&  d.faces;
if (c  &&  c.isFaceMeshById  &&  !c.isFaceMeshByName(a.meshName, g)  &&  (a = this._getPickedFaceData(i)), a) {

    var h;
    if (c = a.viewObject, !d) g = null   == =  (h = d = c  &&  c.entity  &&  this._graphicsDatasMap.get(c.entity.id))  ||  void 0   == =  h ? void 0 : h.faces;
    var f = c  &&  c.getPathsByMeshId  &&  c.getPathsByMeshId(a.meshId, a.point, d);
    if (f  &&  this._isEntityNCustomizedModel(this._lastHoveredEntity)) {

        var m = c.getFaceEdgesMeshesByPath(f.paths, a.meshId);
        return m.push(a.meshId), this._highlightMeshes(m, c), this._previewMoldingByFace(e), !0
    }
}
return !1
}
}
}, {

key: "_getMoldingByFaceInfo",
value: function(e) {

    var t = e.pickResults,
    n = this._lastHoveredEntity,
    i = n  &&  this._graphicsDatasMap.get(n.id),
    a = i  &&  i.faces,
    o = t ? t[0] : void 0;
    if (o) {

        var r = o.viewObject;
        if (r  &&  r.isFaceMeshById  &&  !r.isFaceMeshByName(o.meshName, a)  &&  (r = (o = this._getPickedFaceData(t))  &&  o.viewObject), o) {

            i  ||  (a = (i = r  &&  r.entity  &&  this._graphicsDatasMap.get(r.entity.id))  &&  i.faces);
            var l = this._getPickedFaceMeshInfo(t, a);
            if (l.meshName) {

                var s = n.getFaceTagByMeshKey(l.meshName),
                c = n.breps.filter((function(e) {

                    return e.getFaceByTag(s)
                }));
            if (0  ! ==   c.length) {

                var u = c[0].getFaceByTag(s),
                g = n instanceof d.HSCore.Model.NCustomizedModelLightSlot ? n.getUniqueParent() : n,
                f = this._getWorldToEntityMatrix(g),
                m = e.position,
                y = new THREE.Vector3(m[0], m[1], m[2]).applyMatrix4(f),
                A = new h.Vector3(y),
                C = this._getClosestWire(u, A).getCoedge3ds();
                if (C.length > 1) {

                    var S, w = v(C);
                    try {

                        for (w.s(); !(S = w.n()).done;) {

                            var _ = S.value,
                            M = _.getCurve();
                            if (M  &&  M instanceof HSMath.Arc3d  &&  M.getStartPt().equals(M.getEndPt())) {

                                if (C = [_], u  &&  u.getSurface().getType()   == =  HSMath.EN_GEO_ELEMENT_TYPE.EN_SWEEP_SURFACE) {

                                    u = void 0;
                                    break
                                }
                            u = void 0
                        }
                }
        } catch (e) {

        w.e(e)
    } finally {

    w.f()
}
}
var b = p.HSApp.Util.NCustomizedFeatureModel.getCoedgesPosition(C, n),
P = p.HSApp.Util.NCustomizedFeatureModel.isCoedgeOverlapBackground(C, n),
x = {
};
if ("baseboard"   == =  this.moldingType) x.flip = !0, x.flipHorizontal = !0, x.flipVertical = !0;
else {

    if (this.moldingType   == =  d.HSCore.Model.MoldingTypeEnum.Mitre) return;
    3  ! ==   b  ||  P  ||  (C = C.map((function(e) {

        return p.HSApp.Util.NCustomizedFeatureModel.getRelatedCoedge(e)
    })).reverse(), u = void 0, x.flip = !0, x.flipHorizontal = !1, x.flipVertical = !0, x.offsetX = this.productMeta.profile.profileSizeY)
}
return {

    parent: n,
    brepFace: u,
    pathCoedge3dsTags: C.map((function(e) {

        return e.tag
    })),
entity3d: r,
params: x
}
}
}
}
}
}
}, {

key: "_getMoldingByEdgeInfo",
value: function(e) {

    var t = arguments.length > 1  &&  void 0  ! ==   arguments[1]  &&  arguments[1],
    n = e.pickResults,
    i = this._lastHoveredEntity,
    a = n ? n[0] : void 0;
    if (a) {

        var o = a.viewObject;
        if (o) {

            var r = i  &&  this._graphicsDatasMap.get(i.id),
            l = r  &&  r.faces;
            if (!(o  &&  o.isFaceMeshByName  &&  o.isFaceMeshByName(a.meshName, l)))
            if (o.getPathsByMeshId  &&  o.getPathsByMeshId(a.meshId, void 0, r)) {

                var s = this._getPickedFaceMeshInfoForLineSelect(n, l).meshName;
                if (!s) {

                    var c = a.meshName,
                    u = null  ==  c ? void 0 : c.split("_");
                    s = u  &&  u.length > 1  &&  u[u.length - 2]
                }
            if (s) {

                var g = i.getFaceTagByMeshKey(s),
                f = i.breps.filter((function(e) {

                    return e.getFaceByTag(g)
                }));
            if (0  ! ==   f.length) {

                var m = f[0].getFaceByTag(g);
                if (m) {

                    var v = i instanceof d.HSCore.Model.NCustomizedModelLightSlot ? i.getUniqueParent() : i,
                    y = this._getWorldToEntityMatrix(v),
                    A = e.position,
                    C = new THREE.Vector3(A[0], A[1], A[2]).applyMatrix4(y),
                    S = new h.Vector3(C),
                    w = this._getClosestCoedge(m, S);
                    if (w) {

                        var _ = [w.tag],
                        M = this._isBrepFacePerpendicularBackground(m),
                        b = {
                        };
                    if ("baseboard"   == =  this.moldingType) b.flip = !0, b.flipHorizontal = !0, b.flipVertical = !0;
                    else if (this.moldingType   == =  d.HSCore.Model.MoldingTypeEnum.Mitre) {

                        if (!p.HSApp.Util.NCustomizedFeatureModel.isExternalCoedges([w], i.getHost(), i)) return void(t  ||  LiveHint.show(ResourceManager.getString("plugin_ceilingstyle_metre_error_position_hint"), void 0, void 0, {

                            canclose: !0
                        }));
                    if (M) {

                        var P = this._getRelatedCoedge(w);
                        if (!P) return;
                        _ = [P.tag]
                    }
                b.flip = !1, b.flipHorizontal = !1, b.flipVertical = !1
            } else if (M) {

            if (this._isInternalCorner(w)) {

                var x = this._getRelatedCoedge(w);
                x  &&  (_ = [x.tag]), b.flipHorizontal = !1, b.flipVertical = !1
            } else b.flip = !0, b.flipHorizontal = !1, b.flipVertical = !0, b.offsetX = this.productMeta.profile.profileSizeY
    } else b.flipHorizontal = !1, b.flipVertical = !1;
return {

    parent: i,
    pathCoedge3dsTags: _,
    entity3d: o,
    params: b
}
}
}
}
}
}
}
}
}
}, {

key: "_getMoldingParams",
value: function(e) {

    if (this.productMeta.profile  &&  (this.productMeta.material  ||  this.productMeta.profile.userFreeData  &&  this.productMeta.profile.userFreeData.materialMeta)  &&  e) {

        var t = e.parent,
        n = e.brepFace,
        i = e.pathCoedge3dsTags;
        if (i.length) {

            var a, o = this.productMeta.profile.seekId,
            r = this.productMeta.profile.profileHigh  ||  this.productMeta.profile.profile,
            l = this.productMeta.profile.profile,
            s = this.productMeta.profile.profileSizeX ? this.productMeta.profile.profileSizeX : this.productMeta.profile.profileWidth,
            c = this.productMeta.profile.profileSizeY ? this.productMeta.profile.profileSizeY : this.productMeta.profile.profileHeight;
            a = this.duplicateMolding ? this.productMeta.material : d.HSCore.Material.Util.getMaterialData(this.productMeta.material);
            var u = this.productMeta.profile.normalTexture,
            p = this.productMeta.profile.normalTextureHigh,
            g = e.params.flip  ||  !1,
            h = e.params.flipHorizontal  ||  !1,
            f = e.params.flipVertical  ||  !1,
            m = e.params.offsetX  ||  0,
            v = e.params.offsetY  ||  0,
            y = this.productMeta.profile.iconSmallURI,
            A = this.productMeta.profile.contentType.getTypeString()  ||  this.moldingType;
            return {

                seekId: o,
                relyerId: t.id,
                profile: r,
                previewProfile: l,
                profileHeight: c,
                profileWidth: s,
                flipHorizontal: h,
                flipVertical: f,
                flip: g,
                offsetX: m,
                offsetY: v,
                pathCoedge3dsTags: i,
                faceTag: n  &&  n.tag,
                materialData: a,
                texture: "",
                normalTexture: u,
                normalTextureHigh: p,
                iconSmall: y,
                contentType: A
            }
    }
}
}
}, {

key: "_previewMoldingByFace",
value: function(e) {

    var t = this._getMoldingByFaceInfo(e);
    if (t) return this._updatePreviewMolding(t);
    this._removePreviewMolding()
}
}, {

key: "_previewMoldingByEdge",
value: function(e) {

    var t = this._getMoldingByEdgeInfo(e, !0);
    if (t) return this._updatePreviewMolding(t);
    this._removePreviewMolding()
}
}, {

key: "_updatePreviewMolding",
value: function(e) {

    if (e  &&  this.previewMoldingRequest) {

        var t = this._getMoldingParams(e);
        t  &&  this.previewMoldingRequest.updatePreviewMolding(e, t, this.productMeta, this.moldingType)
    }
}
}, {

key: "_removePreviewMolding",
value: function() {

    this.previewMoldingRequest  &&  this.previewMoldingRequest.removePreviewMolding()
}
}, {

key: "_abortPreviewMolding",
value: function() {

    this.previewMoldingRequest  &&  (this.app.transManager.abort(this.previewMoldingRequest), this.previewMoldingRequest = void 0)
}
}, {

key: "_createMoldingByFace",
value: function(e) {

    var t = this._getMoldingByFaceInfo(e);
    if (t) return this._addMoldingToNCustomizedModel(t)
}
}, {

key: "_createMoldingByEdge",
value: function(e) {

    var t = this._getMoldingByEdgeInfo(e, !1);
    if (t) return this._addMoldingToNCustomizedModel(t)
}
}, {

key: "_addMoldingToNCustomizedModel",
value: function(e) {

    if (e) {

        this._abortPreviewMolding();
        var t = e.parent,
        n = this._getMoldingParams(e);
        if (n) {

            var i = this.app.transManager;
            p.HSApp.Util.LoggerUtil.actionTrackStart("start.AddNCustomizedMolding", "添加线条开始", !1);
            var a = i.createRequest(HSFPConstants.RequestType.AddNCustomizedMolding, [t, this.productMeta, n]);
            return i.commit(a), p.HSApp.Util.LoggerUtil.actionTrackEnd("end.AddNCustomizedMolding", "添加线条结束", !1), this._startPreviewMolding(), a.moldingEntity
        }
}
}
}, {

key: "_getPickedFaceData",
value: function(e) {

    var t, n = v(e);
    try {

        for (n.s(); !(t = n.n()).done;) {

            var i = t.value,
            a = i.viewObject,
            o = a  &&  a.entity;
            if (o  &&  (o.instanceOf(d.HSConstants.ModelClass.NCustomizedFeatureModel)  ||  o.instanceOf(d.HSConstants.ModelClass.NCustomizedModelLightSlot))) {

                var r = this._graphicsDatasMap.get(o.id);
                r  ||  (r = o.getGraphicsData(), this._graphicsDatasMap.set(o.id, r));
                var l = r.faces;
                if (a  &&  a.isFaceMeshById  &&  a.getPathsByMeshId  &&  a.isFaceMeshById(i.meshId, l)) return i
            }
    }
} catch (e) {

n.e(e)
} finally {

n.f()
}
}
}, {

key: "_isBrepFacePerpendicularBackground",
value: function(e) {

    if (!this.backgroundNormal) return !1;
    var t = e.getCenterNorm();
    return !!t  &&  t.isPerpendicular(this.backgroundNormal)
}
}, {

key: "_isInternalCorner",
value: function(e) {

    if (!e) return !1;
    var t = this._getRelatedCoedge(e);
    if (!t) return !0;
    var n = e.getFace();
    if (!n) return !1;
    var i = t.getFace(),
    a = null  ==  i ? void 0 : i.getCenterNorm();
    if (!a) return !1;
    var o = e.getCurve().getStartPt().clone();
    o.translate(a.multiplied(.1));
    var r = !1;
    return f.alg.BrepPositionJudge.isPtInFace(o, n)  &&  (r = !0), r
}
}, {

key: "_getRelatedCoedge",
value: function(e) {

    var t;
    if (e) return null   == =  (t = e.getEdge())  ||  void 0   == =  t ? void 0 : t.getCoedge3ds().find((function(t) {

        return e.tag  ! ==   t.tag
    }))
}
}, {

key: "_setBackgroundNormal",
value: function() {

    var e = this.app.activeEnvironmentId;
    if (!this.backgroundNormal)
    if (e   == =  HSFPConstants.Environment.NCustomizedCeilingModel) {

        var t = new h.Vector3(0, 0, -1);
        this.backgroundNormal = t
    } else if (e   == =  HSFPConstants.Environment.NCustomizedPlatform) {

    var n = new h.Vector3(0, 0, 1);
    this.backgroundNormal = n
} else if (e   == =  HSFPConstants.Environment.NCustomizedBackgroundWall) {

var i = this.app.activeEnvironment.face.getOuterLoopPolygon().map((function(e) {

    return new THREE.Vector3(e.x, e.y, e.z)
})),
a = GeLib.PolygonUtils.getPolygonNormal(i);
this.backgroundNormal = a
}
}
}, {

key: "_getPickedLine",
value: function(e) {

    var t, n = v(e);
    try {

        for (n.s(); !(t = n.n()).done;) {

            var i = t.value,
            a = i.viewObject,
            o = a  &&  a.entity;
            if (o  &&  (o.instanceOf(d.HSConstants.ModelClass.NCustomizedFeatureModel)  ||  o.instanceOf(d.HSConstants.ModelClass.NCustomizedModelLightSlot))) {

                var r = this._graphicsDatasMap.get(o.id);
                r  ||  (r = o.getGraphicsData(), this._graphicsDatasMap.set(o.id, r));
                var l = r.faces;
                if (a.isFaceMeshById  &&  a.getPathsByMeshId  &&  !a.isFaceMeshById(i.meshId, l)) return i
            }
    }
} catch (e) {

n.e(e)
} finally {

n.f()
}
}
}, {

key: "_getPickedFaceMeshInfo",
value: function(e, t) {

    var n, i = {
    },
a = v(e);
try {

    for (a.s(); !(n = a.n()).done;) {

        var o = n.value,
        r = o.viewObject;
        if (r  &&  r.isFaceMeshById  &&  r.isFaceMeshByName(o.meshName, t)) {

            i.meshName = o.meshName, i.meshId = o.meshId;
            break
        }
}
} catch (e) {

a.e(e)
} finally {

a.f()
}
return i
}
}, {

key: "_getPickedFaceMeshInfoForLineSelect",
value: function(e, t) {

    var n, i = {
    },
a = v(e);
try {

    for (a.s(); !(n = a.n()).done;) {

        var o = n.value,
        r = o.viewObject;
        if (r  &&  r.isFaceMeshById  &&  r.isFaceMeshByName(o.meshName, t)) {

            i.meshName = o.meshName, i.meshId = o.meshId, i.faceMeshNormal = o.normal;
            break
        }
}
} catch (e) {

a.e(e)
} finally {

a.f()
}
return i
}
}, {

key: "_getClosestCoedge",
value: function(e, t) {

    for (var n, i = e.getWires(), a = Number.MAX_VALUE, o = 0; o < i.length; o++) {

        i[o].getCoedge3ds().forEach((function(e) {

            var i = e.getCurve(),
            o = h.MathAlg.CalculateDistance.pointToCurve3d(t, i)  ||  Number.MAX_VALUE;
            o  &&  o < a  &&  (a = o, n = e)
        }))
}
return n
}
}, {

key: "_getClosestWire",
value: function(e, t) {

    for (var n = function(e, t) {

        var n = Number.MAX_VALUE;
        return e.getCoedge3ds().forEach((function(e) {

            var i = e.getCurve(),
            a = h.MathAlg.CalculateDistance.pointToCurve3d(t, i)  ||  Number.MAX_VALUE;
            a  &&  a < n  &&  (n = a)
        })), n
}, i = e.getWires(), a = i[0], o = n(a, t), r = 1; r < i.length; r++) {

var l = i[r],
s = n(l, t);
s < o  &&  (o = s, a = l)
}
return a
}
}, {

key: "_getWorldToEntityMatrix",
value: function(e) {

    var t, n;
    return t = d.HSCore.Util.Matrix3DHandler.getMatrix4(e), n = d.HSCore.Util.Layer.getEntityBaseHeight(e), t.premultiply((new THREE.Matrix4).makeTranslation(0, 0, n)), (new THREE.Matrix4).getInverse(t)
}
}])
}(g.default)
}
