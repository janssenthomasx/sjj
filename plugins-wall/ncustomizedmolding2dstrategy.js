/**
 * Module: NCustomizedMolding2DStrategy
 * Original ID: 880007
 * Exports: NCustomizedMolding2DStrategy
 */

(e, t, n) => {

    "use strict";
    var i = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.NCustomizedMolding2DStrategy = void 0;
var o = i(n(684190)),
r = i(n(999944)),
l = i(n(126007)),
s = i(n(474653)),
c = i(n(713688)),
u = i(n(690294)),
d = n(635589),
p = i(n(967169)),
g = f(n(815362)),
h = f(n(819043));

function f(e, t) {

    if ("function"  ==  typeof WeakMap) var n = new WeakMap,
    i = new WeakMap;
    return (f = function(e, t) {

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

function v(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var n = 0, i = Array(t); n < t; n++) i[n] = e[n];
    return i
}

function y(e, t, n) {

    return t = (0, s.default)(t),
    (0, l.default)(e, A() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
}

function A() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (A = function() {

    return !!e
})()
}

function C(e, t, n, i) {

    var a = (0, c.default)((0, s.default)(1 & i ? e.prototype : e), t, n);
    return 2 & i  &&  "function"  ==  typeof a ? function(e) {

        return a.apply(n, e)
    } : a
}
t.NCustomizedMolding2DStrategy = function(e) {

    function t() {

        var e;
        return (0, o.default)(this, t),
        (e = y(this, t)).data = void 0,
        e.CURSORSTYLES = void 0,
        e._lastHoveredEntity = void 0,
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
        e._lastAddMolding = void 0,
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
            C(t, "init", this, 3)([e, n, i]), this._updateViewCursor();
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

    if (this._lastAddMolding) {

        var e = this._lastAddMolding.getUniqueParent();
        e  &&  e.forEachChild((function(t) {

            t instanceof d.HSCore.Model.NCustomizedModelMolding  &&  t.previewMode  &&  e.removeChild(t)
        })), this.app.selectionManager.select(this._lastAddMolding)
}
this._updateViewCursor(HSApp.View.CursorEnum.default), this._removeHighlight(), this._abortPreviewMolding(), this._highlightCustomizedModel3d = void 0, this._appliedMoldingMeshes = [], this._graphicsDatasMap.clear(), this._entity3dMap.clear(), this._customizedEntities = [], this._isLineSelecting = !1, this.isStrategyInit = !1, this.backgroundNormal = void 0, this.app.transManager.signalUndoRedoStateChanged.unlisten(this._updateGraphicsDatasMap)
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

    return !!this.app.is2DViewActive()
}
}, {

key: "_highlightMeshes",
value: function() {

    var e = arguments.length > 0  &&  void 0  ! ==   arguments[0] ? arguments[0] : void 0,
    t = arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : void 0,
    n = arguments.length > 2  &&  void 0  ! ==   arguments[2]  &&  arguments[2],
    i = HSApp.View.T3d.Constants.CUSTOMIZEDMODEL_SELECTION_YELLOW_HIGHLIGHT_COLOR;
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

    return t  &&  (t instanceof d.HSCore.Model.NCustomizedFeatureModel  ||  t instanceof d.HSCore.Model.NCustomizedModelMolding  ||  t instanceof d.HSCore.Model.NCustomizedModelLightSlot  ||  t instanceof d.HSCore.Model.Face2d  ||  t instanceof d.HSCore.Model.CircleArc2d  ||  t instanceof d.HSCore.Model.Circle2d  ||  t instanceof d.HSCore.Model.Line2d) ? this._isLineSelecting ? this.moldingType   == =  d.HSCore.Model.MoldingTypeEnum.Mitre ? ResourceManager.getString("plugin_ceilingstyle_face_ctrl_press_hint_for_mitre") : ResourceManager.getString("plugin_ceilingstyle_face_ctrl_press_hint_for_cornice") : ResourceManager.getString("plugin_ceilingstyle_ctrl_press_hint_for_cornice") : ResourceManager.getString("plugin_ceilingstyle_select_entity_line_for_cornice")
}
}, {

key: "onReceive",
value: function(e, n) {

    switch (e) {

        case "mousemove":
        if (!n) return !1;
        var i = n.position,
        a = n.entity,
        o = this._get3DPickResults(i, a),
        r = o  &&  o[0]  &&  o[0].viewObject.entity;
        if (!n  ||  !r) return !1;
        this.data = n, this._ctrlPressed = n.event  &&  (HSApp.Util.UserAgent.isMAC() ? n.event.ctrlKey  ||  n.event.metaKey : n.event.ctrlKey), this._updateViewCursor(), this._isCurrentEditNCustomizedModel(r) ? ((!this._lastHoveredEntity  ||  r  &&  r  ! ==   this._lastHoveredEntity)  &&  (this._lastHoveredEntity = r), this._recordEntityInfo(r, n), this.preview(n)) : r instanceof d.HSCore.Model.NCustomizedModelMolding  ||  (this._removePreviewMolding(), this._highlightMeshes());
        break;
        case "click":
        if (!n) return !1;
        var l = n.event,
        s = n.position,
        c = n.pickEntity,
        u = this._get3DPickResults(s, c),
        p = u  &&  u[0]  &&  u[0].viewObject.entity;
        if (0   == =  l.button  &&  this._lastHoveredEntity) {

            var g;
            if (this._isCurrentEditNCustomizedModel(p))(g = this._isLineSelecting ? this._createMoldingByEdge(n) : this._createMoldingByFace(n))  &&  (this._lastAddMolding = g);
            return !0
        }
    break;
    case "keydown":
    this._ctrlPressed = this._isCtrl(n.keyCode);
    break;
    case "keyup":
    var h = this._isCtrl(n.keyCode);
    if (this._ctrlPressed  &&  h) return this._ctrlPressed = !1, this._isNCustomizedEnv()  &&  this.moldingType  ! ==   d.HSCore.Model.MoldingTypeEnum.Mitre  &&  (this._removeHighlight(), this._isLineSelecting = !this._isLineSelecting, this._updateViewCursor()), this.onReceive("mousemove", this.data), !0;
    break;
    default:
    return C(t, "onReceive", this, 3)([e, n])
}
return !1
}
}, {

key: "_isCtrl",
value: function(e) {

    return HSApp.Util.UserAgent.isMAC() ? e   == =  HSApp.Util.Keyboard.KeyCodes.CTRL  ||  e   == =  HSApp.Util.Keyboard.KeyCodes.MAC_WK_CMD_LEFT  ||  e   == =  HSApp.Util.Keyboard.KeyCodes.MAC_WK_CMD_RIGHT : e   == =  HSApp.Util.Keyboard.KeyCodes.CTRL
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
    t = this.app.getActive2DView();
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
    var t = HSApp.App.getApp().activeEnvironment.face,
    n = e instanceof d.HSCore.Model.NCustomizedModelLightSlot ? null  ==  e ? void 0 : e.getUniqueParent() : e,
    i = d.HSCore.Util.Content.getHostedFace(n);
    return !(!i  ||  !t  ||  i.id  ! ==   t.id)
}
}, {

key: "_recordEntityInfo",
value: function(e, t) {

    var n = e  &&  this._graphicsDatasMap.get(e.id);
    n  ||  (n = e.getGraphicsData(), this._graphicsDatasMap.set(e.id, n));
    var i = t.position,
    a = t.entity,
    o = this._get3DPickResults(i, a);
    if (o  &&  o[0]) {

        var r = o[0];
        r  &&  r.viewObject  &&  this._entity3dMap.set(e.id, r.viewObject)
    }
}
}, {

key: "isCeilingPlatformHide",
value: function(e) {

    var t = HSApp.App.getApp().getActive3DView().displayMode   == =  HSApp.App.DisplayModeEnum.SingleLayer,
    n = HSApp.App.getApp().floorplan.active_camera;
    return HSApp.Util.Layer.getLayerSlabHideStatus(e, {

        singleLayerMode: t,
        camera: n
    })
}
}, {

key: "isBackgroundWallHide",
value: function(e) {

    var t = HSApp.App.getApp().floorplan.active_camera;
    return HSApp.Util.Wall.isInHalfWallMode(e, t)
}
}, {

key: "_get3DPickResults",
value: function(e, t) {

    if (!e) return [];
    var n = HSApp.App.getApp().activeEnvironment.face,
    i = d.HSCore.Util.Layer.getEntityLayer(n);
    if (!i) return [];
    var a = HSApp.App.getApp().activeEnvironmentId,
    o = HSApp.App.getApp().getActive3DView(),
    r = !1;
    if (a   == =  HSFPConstants.Environment.NCustomizedCeilingModel) r = this.isCeilingPlatformHide(i).isHideCeiling;
    else if (a   == =  HSFPConstants.Environment.NCustomizedPlatform) r = this.isCeilingPlatformHide(i).isHideFloor;
    else if (a   == =  HSFPConstants.Environment.NCustomizedBackgroundWall) {

        var l = n.getMaster();
        r = this.isBackgroundWallHide(l)
    }
r  &&  o.fit(void 0, n);
var s, c = HSApp.App.getApp().activeEnvironment.face.customizedFeatureModel.sketch.convert3dMatrix.toArray(),
u = (new g.Matrix4).fromArray(c),
p = null  !=  i  &&  i.height ? null  ==  i ? void 0 : i.height : 2.8,
h = d.HSCore.Util.Layer.getEntityBaseHeight(n);
if (n instanceof d.HSCore.Model.Ceiling) s = -p;
else if (n instanceof d.HSCore.Model.Floor) s = p;
else {

    if (t  &&  t instanceof d.HSCore.Model.Face2d) s = t.getUniqueParent().getExtrusionValue(t.id) + .1;
    else s = 2.1
}
var f = new g.Vector3(e[0], e[1], s).transformed(u);
f = new g.Vector3(f.x, f.y, f.z + h);
var m, v = HSApp.View.T3d.Util.ModelSpaceToViewSpace(f),
y = new THREE.Vector3(v.x, v.y, v.z),
A = n.getOuterLoopPolygon().map((function(e) {

    return new THREE.Vector3(e.x, e.y, e.z)
})),
C = GeLib.PolygonUtils.getPolygonNormal(A);
m = a   == =  HSFPConstants.Environment.NCustomizedCeilingModel ? new g.Vector3(C.x, C.z, -C.y) : new g.Vector3(C.x, C.z, -C.y).reversed();
var S, w = o.selector.pickByRay(y, m, !0, !0),
_ = [],
M = w.find((function(e) {

    return e.viewObject.entity instanceof d.HSCore.Model.NCustomizedModelLightSlot  &&  "NCustomizedModelLightSlot"   == =  e.meshName.substring(0, 25)
}));
if (M) S = M;
else if (a   == =  HSFPConstants.Environment.NCustomizedCeilingModel) {

    var b = w.find((function(e) {

        return e.viewObject.entity instanceof d.HSCore.Model.NCustomizedParametricCeiling
    }));
S = b  ||  w.find((function(e) {

    return e.viewObject.entity instanceof d.HSCore.Model.NCustomizedCeilingModel
}))
} else a   == =  HSFPConstants.Environment.NCustomizedPlatform ? S = w.find((function(e) {

return e.viewObject.entity instanceof d.HSCore.Model.NCustomizedPlatform
})) : a   == =  HSFPConstants.Environment.NCustomizedBackgroundWall  &&  (S = w.find((function(e) {

return e.viewObject.entity   == =  n.customizedFeatureModel
})));
return S  &&  _.push(S), _
}
}, {

key: "_previewNCustomizedModelMolding",
value: function(e) {

    var t = HSApp.App.getApp().cmdManager.current,
    n = [HSFPConstants.CommandType.AddCatalogMolding, HSFPConstants.CommandType.CmdCopyMolding];
    if (t  &&  n.includes(t.type)) {

        var i = e.position,
        a = e.entity,
        o = this._get3DPickResults(i, a);
        this._lastPickResults  ! ==   o  &&  (this._lastPickResults = o);
        var r = o  &&  o.length > 0 ? o[0] : void 0;
        if (r) {

            if (this._isLineSelecting) {

                if (r  &&  this._isEntityNCustomizedModel(this._lastHoveredEntity)) {

                    var l = r.viewObject;
                    if (!l) return !1;
                    this._previewMoldingByEdge(e);
                    var s = l.entity,
                    c = s  &&  this._graphicsDatasMap.get(s.id),
                    u = c  &&  c.faces;
                    if (l  &&  l.isFaceMeshByName  &&  l.isFaceMeshByName(r.meshName, u)) return;
                    if (l.isFaceMeshById  &&  l.isFaceMeshByName(r.meshName, u)) this._highlightMeshes();
                    else l.getPathsByMeshId  &&  l.getPathsByMeshId(r.meshId, void 0, c)  &&  this._highlightMeshes([r.meshId], l)
                } else this._removePreviewMolding();
            return !0
        }
    var d = r.viewObject;
    if (!d) return !1;
    var p = d.entity,
    g = p  &&  this._graphicsDatasMap.get(p.id),
    h = g  &&  g.faces;
    if (d  &&  d.isFaceMeshById  &&  !d.isFaceMeshByName(r.meshName, h)  &&  (r = this._getPickedFaceData(o)), r) {

        var f;
        if (d = r.viewObject, !g) h = null   == =  (f = g = d  &&  d.entity  &&  this._graphicsDatasMap.get(d.entity.id))  ||  void 0   == =  f ? void 0 : f.faces;
        var m = d  &&  d.getPathsByMeshId  &&  d.getPathsByMeshId(r.meshId, r.point, g);
        if (m  &&  this._isEntityNCustomizedModel(this._lastHoveredEntity)) {

            var v = d.getFaceEdgesMeshesByPath(m.paths, r.meshId);
            return v.push(r.meshId), this._highlightMeshes(v, d), this._previewMoldingByFace(e), !0
        }
}
return !1
}
}
}
}, {

key: "_getMoldingByFaceInfo",
value: function(e) {

    var t = e.position,
    n = e.entity,
    i = this._get3DPickResults(t, n),
    a = this._lastHoveredEntity,
    o = a  &&  this._graphicsDatasMap.get(a.id),
    r = o  &&  o.faces,
    l = i  &&  i.length > 0 ? i[0] : void 0;
    if (l) {

        var s = l.viewObject;
        if (s  &&  s.isFaceMeshById  &&  !s.isFaceMeshByName(l.meshName, r)  &&  (s = (l = this._getPickedFaceData(i))  &&  l.viewObject), l) {

            o  ||  (r = (o = s  &&  s.entity  &&  this._graphicsDatasMap.get(s.entity.id))  &&  o.faces);
            var c = this._getPickedFaceMeshInfo(i, r);
            if (c.meshName) {

                var u = a.getFaceTagByMeshKey(c.meshName),
                p = a.breps.filter((function(e) {

                    return e.getFaceByTag(u)
                }));
            if (0  ! ==   p.length) {

                var h = p[0].getFaceByTag(u),
                f = a instanceof d.HSCore.Model.NCustomizedModelLightSlot ? a.getUniqueParent() : a,
                v = this._getWorldToEntityMatrix(f),
                y = l.point,
                A = new THREE.Vector3(y.x, -y.z, y.y).applyMatrix4(v),
                C = new g.Vector3(A),
                S = this._getClosestWire(h, C).getCoedge3ds();
                if (S.length > 1) {

                    var w, _ = m(S);
                    try {

                        for (_.s(); !(w = _.n()).done;) {

                            var M, b = w.value,
                            P = b.getCurve();
                            if (P  &&  P instanceof HSMath.Arc3d  &&  P.getStartPt().equals(P.getEndPt()))
                            if (S = [b], (null   == =  (M = h)  ||  void 0   == =  M ? void 0 : M.getSurface().getType())   == =  HSMath.EN_GEO_ELEMENT_TYPE.EN_SWEEP_SURFACE) {

                                h = void 0;
                                break
                            }
                    }
            } catch (e) {

            _.e(e)
        } finally {

        _.f()
    }
}
var x = HSApp.Util.NCustomizedFeatureModel.getCoedgesPosition(S, a),
E = HSApp.Util.NCustomizedFeatureModel.isCoedgeOverlapBackground(S, a),
k = {
};
if ("baseboard"   == =  this.moldingType) k.flip = !0, k.flipHorizontal = !0, k.flipVertical = !0;
else {

    if (this.moldingType   == =  d.HSCore.Model.MoldingTypeEnum.Mitre) return;
    3  ! ==   x  ||  E  ||  (S = S.map((function(e) {

        return HSApp.Util.NCustomizedFeatureModel.getRelatedCoedge(e)
    })).reverse(), h = void 0, k.flip = !0, k.flipHorizontal = !1, k.flipVertical = !0, k.offsetX = this.productMeta.profile.profileSizeY)
}
return {

    parent: a,
    brepFace: h,
    pathCoedge3dsTags: S.map((function(e) {

        return e.tag
    })),
entity3d: s,
params: k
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
    n = e.position,
    i = e.entity,
    a = this._get3DPickResults(n, i),
    o = this._lastHoveredEntity,
    r = a  &&  a.length > 0 ? a[0] : void 0;
    if (r) {

        var l = r.viewObject;
        if (l) {

            var s = o  &&  this._graphicsDatasMap.get(o.id),
            c = s  &&  s.faces;
            if (!(l  &&  l.isFaceMeshByName  &&  l.isFaceMeshByName(r.meshName, c)))
            if (l.getPathsByMeshId  &&  l.getPathsByMeshId(r.meshId, void 0, s)) {

                var u = this._getPickedFaceMeshInfoForLineSelect(a, c).meshName;
                if (!u) {

                    var p = r.meshName,
                    h = null  ==  p ? void 0 : p.split("_");
                    u = h  &&  h.length > 1  &&  h[h.length - 2]
                }
            if (u) {

                var f = o.getFaceTagByMeshKey(u),
                m = o.breps.filter((function(e) {

                    return e.getFaceByTag(f)
                }));
            if (0  ! ==   m.length) {

                var v = m[0].getFaceByTag(f);
                if (v) {

                    var y = o instanceof d.HSCore.Model.NCustomizedModelLightSlot ? o.getUniqueParent() : o,
                    A = this._getWorldToEntityMatrix(y),
                    C = r.point,
                    S = new THREE.Vector3(C.x, -C.z, C.y).applyMatrix4(A),
                    w = new g.Vector3(S),
                    _ = this._getClosestCoedge(v, w);
                    if (_) {

                        var M = [_.tag],
                        b = this._isBrepFacePerpendicularBackground(v),
                        P = {
                        };
                    if ("baseboard"   == =  this.moldingType) P.flip = !0, P.flipHorizontal = !0, P.flipVertical = !0;
                    else if (this.moldingType   == =  d.HSCore.Model.MoldingTypeEnum.Mitre) {

                        if (!HSApp.Util.NCustomizedFeatureModel.isExternalCoedges([_], o.getHost(), o)) return void(t  ||  LiveHint.show(ResourceManager.getString("plugin_ceilingstyle_metre_error_position_hint"), void 0, void 0, {

                            canclose: !0
                        }));
                    if (b) {

                        var x = this._getRelatedCoedge(_);
                        if (!x) return;
                        M = [x.tag]
                    }
                P.flip = !1, P.flipHorizontal = !1, P.flipVertical = !1
            } else if (b) {

            if (this._isInternalCorner(_)) {

                var E = this._getRelatedCoedge(_);
                E  &&  (M = [E.tag]), P.flipHorizontal = !1, P.flipVertical = !1
            } else P.flip = !0, P.flipHorizontal = !1, P.flipVertical = !0, P.offsetX = this.productMeta.profile.profileSizeY
    } else P.flipHorizontal = !1, P.flipVertical = !1;
return {

    parent: o,
    pathCoedge3dsTags: M,
    entity3d: l,
    params: P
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
            HSApp.Util.LoggerUtil.actionTrackStart("start.AddNCustomizedMolding", "添加线条开始", !1);
            var a = i.createRequest(HSFPConstants.RequestType.AddNCustomizedMolding, [t, this.productMeta, n]);
            return i.commit(a), HSApp.Util.LoggerUtil.actionTrackEnd("end.AddNCustomizedMolding", "添加线条结束", !1), this._startPreviewMolding(), a.moldingEntity
        }
}
}
}, {

key: "_getPickedFaceData",
value: function(e) {

    var t, n = m(e);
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
    return h.alg.BrepPositionJudge.isPtInFace(o, n)  &&  (r = !0), r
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

        var t = new g.Vector3(0, 0, -1);
        this.backgroundNormal = t
    } else if (e   == =  HSFPConstants.Environment.NCustomizedPlatform) {

    var n = new g.Vector3(0, 0, 1);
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

    var t, n = m(e);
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
a = m(e);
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
a = m(e);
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
            o = g.MathAlg.CalculateDistance.pointToCurve3d(t, i)  ||  Number.MAX_VALUE;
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
            a = g.MathAlg.CalculateDistance.pointToCurve3d(t, i)  ||  Number.MAX_VALUE;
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
    return e instanceof d.HSCore.Model.CustomizedModelLightSlot ? (t = d.HSCore.Util.Matrix3DHandler.getMatrix4(e.getUniqueParent()), n = d.HSCore.Util.Layer.getEntityBaseHeight(e.getUniqueParent())) : (t = d.HSCore.Util.Matrix3DHandler.getMatrix4(e), n = d.HSCore.Util.Layer.getEntityBaseHeight(e)), t.premultiply((new THREE.Matrix4).makeTranslation(0, 0, n)), (new THREE.Matrix4).getInverse(t)
}
}, {

key: "_isSamePath",
value: function(e, t) {

    if (!e  ||  !t  ||  e.length  ! ==   t.length) return !1;
    for (var n = 0; n < e.length; n++)
    if (e[n]  ! ==   t[n]) return !1;
    return !0
}
}])
}(p.default)
}
