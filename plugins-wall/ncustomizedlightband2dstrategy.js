/**
 * Module: NCustomizedLightBand2DStrategy
 * Original ID: 149775
 * Exports: NCustomizedLightBand2DStrategy
 */

(e, t, n) => {

    "use strict";
    var i = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.NCustomizedLightBand2DStrategy = void 0;
var o = i(n(684190)),
r = i(n(999944)),
l = i(n(126007)),
s = i(n(474653)),
c = i(n(713688)),
u = i(n(690294)),
d = n(635589),
p = n(298621),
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
t.NCustomizedLightBand2DStrategy = function(e) {

    function t() {

        var e;
        return (0, o.default)(this, t),
        (e = y(this, t))._isLineSelecting = void 0,
        e._cursors = void 0,
        e._graphicsDatasMap = void 0,
        e._customizedEntities = void 0,
        e.backgroundNormal = void 0,
        e._highlightCustomizedModel3d = void 0,
        e.data = void 0,
        e._lastHoveredEntity = void 0,
        e.preview = void 0,
        e._miniImagePreviewCtrl = void 0,
        e._startPos = void 0,
        e._ctrlPressed = void 0,
        e._lastPickResults = void 0,
        e.previewNLightBand = void 0,
        e.isStrategyInit = void 0,
        e._lastAddLightBand = void 0,
        e._updateGraphicsDatasMap = function() {

            e._graphicsDatasMap.clear()
        },
    e._isLineSelecting = !1,
    e._graphicsDatasMap = new Map,
    e._customizedEntities = [],
    e._miniImagePreviewCtrl = null,
    e._startPos = new THREE.Vector2,
    e._ctrlPressed = !1,
    e._cursors = {

        line_cursor: "cursor: url(".concat(d.HSConstants.Resources.svgs.line_select_cursor, ") 3 10, auto;
        "),
        face_cursor: "cursor: url(".concat(d.HSConstants.Resources.svgs.face_select_cursor, ") 6 5, auto;
        ")
    },
e.isStrategyInit = !1,
e.preview = _.debounce(e.previewLightBand, 100),
e
}
return (0, u.default)(t, e),
(0, r.default)(t, [{

        key: "strategyIsCando",
        value: function() {

            return !!this.app.is2DViewActive()
        }
}, {

key: "init",
value: function(e) {

    var n = this;
    C(t, "init", this, 3)([e]), this._updateViewCursor(), this.app.selectionManager.unselectAll();
    var i = [];
    if (this.app.floorplan.forEachContent((function(e) {

        e instanceof d.HSCore.Model.NCustomizedFeatureModel  &&  i.push(e)
    })), 0  ! ==   i.length) {

    var a = this.app.getActive3DView();
    i.forEach((function(e) {

        var t = a.displayList[e.id];
        t  &&  n._customizedEntities.push(t)
    }));
var o = a.selector.picker;
o  &&  (o.sortTolerance = .012)
}
this._setBackgroundNormal(), this.app.transManager.signalUndoRedoStateChanged.listen(this._updateGraphicsDatasMap), this.isStrategyInit = !0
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

key: "_updateViewCursor",
value: function(e) {

    var t = this.app.getActive3DView();
    e  ||  (e = this._isLineSelecting ? this._cursors.line_cursor : this._cursors.face_cursor), t  &&  t.context.cursorStatus.setCurrentStatus(e)
}
}, {

key: "onCleanup",
value: function() {

    this._lastAddLightBand  &&  this.app.selectionManager.select(this._lastAddLightBand), this.isStrategyInit = !1, this._isLineSelecting = !1, this._updateViewCursor(HSApp.View.CursorEnum.default), this._removeHighlight(), this._removePreviewNLightBand(), this.destroyMiniImagePreview(), this._highlightCustomizedModel3d = void 0, this._lastHoveredEntity = void 0, this._graphicsDatasMap.clear(), this._customizedEntities = [], this.backgroundNormal = void 0, this.app.transManager.signalUndoRedoStateChanged.unlisten(this._updateGraphicsDatasMap)
}
}, {

key: "_removeHighlight",
value: function() {

    this._highlightCustomizedModel3d  &&  this._highlightCustomizedModel3d.highlightMesh()
}
}, {

key: "onReceive",
value: function(e, n) {

    switch (e) {

        case "mousemove":
        if (!n  ||  !n.entity) return;
        this.data = n;
        var i = n.position,
        a = n.entity,
        o = this._get3DPickResults(i, a),
        r = o  &&  o[0]  &&  o[0].viewObject.entity,
        l = r instanceof d.HSCore.Model.NCustomizedFeatureModel,
        s = !this._lastHoveredEntity  ||  r  &&  r  ! ==   this._lastHoveredEntity;
        if (n.title = this.getTipStringByMouseData(r), this._updateViewCursor(), HSApp.Util.NCustomizedFeatureModel.isNCustomizedEnv()  &&  l) {

            var c = r  &&  this._graphicsDatasMap.get(r.id);
            if (c  ||  (c = r.getGraphicsData(), this._graphicsDatasMap.set(r.id, c)), this._isLineSelecting) {

                var u = n.pickResults[0],
                p = u.viewObject;
                p  &&  p.isFaceMeshById  &&  p.isFaceMeshById(u.meshId, c.faces) ? this._highlightMesh() : this._highlightMesh(n, void 0, c.faces)
            } else {

            var g = this._getPickedFaceMeshInfo(n.pickResults, c.faces);
            this._highlightMesh(n, g.meshId, c.faces)
        }
    s  &&  (this._lastHoveredEntity = r)
}
return r ? this.preview(n) : (this._removePreviewNLightBand(), this._highlightMesh()), this.renderMiniImagePreview(n);
case "keydown":
this._ctrlPressed = this._isCtrl(n.keyCode);
break;
case "keyup":
var h = this._isCtrl(n.keyCode);
if (this._ctrlPressed  &&  h) return this._ctrlPressed = !1, this._isLineSelecting = !this._isLineSelecting, this._updateViewCursor(), this.onReceive("mousemove", this.data), !0;
break;
case "click":
var f;
if (0   == =  n.event.button)
if (this._lastHoveredEntity  &&  this._lastHoveredEntity instanceof d.HSCore.Model.NCustomizedFeatureModel) return (f = this._isLineSelecting ? this._createNCustomizedModelLightBandByEdge(n) : this._createNCustomizedModelLightBandByFace(n))  &&  (this._lastAddLightBand = f), !0;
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

key: "_getPickedFaceMeshInfo",
value: function(e, t) {

    var n, i = {
    },
a = m(e);
try {

    for (a.s(); !(n = a.n()).done;) {

        var o = n.value,
        r = o.viewObject;
        if (r  &&  r.isFaceMeshById  &&  r.isFaceMeshById(o.meshId, t)) {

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

key: "_highlightMesh",
value: function(e, t, n) {

    var i = e  &&  e.mouseOver  &&  e.mouseOver.length > 0 ? e.mouseOver[0] : void 0;
    i  &&  i.viewObject  &&  i.viewObject.highlightMesh  &&  e.meshId ? (this._highlightCustomizedModel3d  &&  i.viewObject  ! ==   this._highlightCustomizedModel3d  &&  this._highlightCustomizedModel3d.highlightMesh(), this._highlightCustomizedModel3d = i.viewObject, t  ||  (t = e.meshId), this._highlightCustomizedModel3d.highlightMesh(t, void 0, n)) : this._highlightCustomizedModel3d  &&  this._highlightCustomizedModel3d.highlightMesh()
}
}, {

key: "getTipStringByMouseData",
value: function(e) {

    var t;
    return HSApp.Util.NCustomizedFeatureModel.isNCustomizedEnv()  &&  (t = e instanceof d.HSCore.Model.NCustomizedFeatureModel  ||  e instanceof d.HSCore.Model.NCustomizedModelMolding  ||  e instanceof d.HSCore.Model.NCustomizedModelLightBand  ||  e instanceof d.HSCore.Model.Face2d  ||  e instanceof d.HSCore.Model.Line2d  ||  e instanceof d.HSCore.Model.CircleArc2d  ||  e instanceof d.HSCore.Model.Circle2d  ||  void 0   == =  e ? this._isLineSelecting ? ResourceManager.getString("plugin_ceilingstyle_face_ctrl_press_hint_for_light_slot") : ResourceManager.getString("plugin_ceilingstyle_ctrl_press_hint_for_light_slot") : ResourceManager.getString("plugin_ceilingstyle_add_light_band_on_customized_model")), t
}
}, {

key: "renderMiniImagePreview",
value: function(e) {

    if (this._miniImagePreviewCtrl  ||  (e.icon  ||  (e.icon = this.iconImg), this.createMiniImagePreview(e)), this._miniImagePreviewCtrl  &&  e  &&  e.event) {

        this._miniImagePreviewCtrl.title = e.title;
        var t = e.event,
        n = HSApp.Util.NCustomizedFeatureModel.isNCustomizedEnv() ? 10 : 0,
        i = {

            x: t.clientX + n,
            y: t.clientY + n
        };
    return this._miniImagePreviewCtrl.render(i), !0
}
return !1
}
}, {

key: "createMiniImagePreview",
value: function(e) {

    this.destroyMiniImagePreview(), this._miniImagePreviewCtrl = new MiniImagePreviewCtrl(e), this._miniImagePreviewCtrl.init(), this._startPos.set(e.event.screenX, e.event.screenY)
}
}, {

key: "destroyMiniImagePreview",
value: function() {

    this._miniImagePreviewCtrl  &&  (this._miniImagePreviewCtrl.destroy(), this._miniImagePreviewCtrl = null)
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
            if (o  &&  o.instanceOf(d.HSConstants.ModelClass.NgCustomizedModel)) {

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

key: "_getWorldToEntityMatrix",
value: function(e) {

    var t, n;
    return e instanceof d.HSCore.Model.NCustomizedModelLightSlot ? (t = d.HSCore.Util.Matrix3DHandler.getMatrix4(e.getUniqueParent()), n = d.HSCore.Util.Layer.getEntityBaseHeight(e.getUniqueParent())) : (t = d.HSCore.Util.Matrix3DHandler.getMatrix4(e), n = d.HSCore.Util.Layer.getEntityBaseHeight(e)), t.premultiply((new THREE.Matrix4).makeTranslation(0, 0, n)), (new THREE.Matrix4).getInverse(t)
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

    if (e) return e.getEdge().getCoedge3ds().find((function(t) {

        return e.tag  ! ==   t.tag
    }))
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
            if (o  &&  o.instanceOf(d.HSConstants.ModelClass.NgCustomizedModel)) {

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

key: "_createNCustomizedModelLightBandByEdge",
value: function(e) {

    var t = this._getNLightBandByEdgeInfo(e);
    if (t) return this._addLightBandToNCustomizedFeatureModel(t, !1)
}
}, {

key: "_createNCustomizedModelLightBandByFace",
value: function(e) {

    var t = this._getNLightBandByFaceInfo(e);
    if (t) return this._addLightBandToNCustomizedFeatureModel(t, !1)
}
}, {

key: "_addLightBandToNCustomizedFeatureModel",
value: function(e, t) {

    if (e) {

        this._removePreviewNLightBand();
        var n = e.parent,
        i = e.brepFace,
        a = e.pathCoedge3dsTags;
        if (a.length) {

            var o = e.params.flip  ||  !1,
            r = e.params.flipVertical  ||  !1,
            l = {

                relyerId: n.id,
                flip: o,
                flipVertical: r,
                pathCoedge3dsTags: a,
                faceTag: i  &&  i.tag
            },
        s = this.app.transManager,
        c = s.createRequest(HSFPConstants.RequestType.AddNCustomizedModelLightBand, [n, l]);
        return s.commit(c), c.lightBandEntity
    }
}
}
}, {

key: "_isCurrentEditNCustomizedModel",
value: function(e) {

    if (!(e  &&  e instanceof d.HSCore.Model.NCustomizedFeatureModel)) return !1;
    var t = HSApp.App.getApp().activeEnvironment.face,
    n = e,
    i = d.HSCore.Util.Content.getHostedFace(n);
    return !(!i  ||  !t  ||  i.id  ! ==   t.id)
}
}, {

key: "_getNLightBandByEdgeInfo",
value: function(e) {

    var t = e.position,
    n = e.entity,
    i = this._get3DPickResults(t, n),
    a = this._lastHoveredEntity,
    o = i  &&  i.length > 0 ? i[0] : void 0;
    if (o) {

        var r = o.viewObject;
        if (r) {

            var l = a  &&  this._graphicsDatasMap.get(a.id),
            s = l  &&  l.faces;
            if (!(r  &&  r.isFaceMeshByName  &&  r.isFaceMeshByName(o.meshName, s))  ||  (o = this._getPickedLine(i)))
            if (r.getPathsByMeshId  &&  r.getPathsByMeshId(o.meshId, void 0, l)) {

                var c = this._getPickedFaceMeshInfoForLineSelect(i, s).meshName;
                if (!c) {

                    var u = o.meshName,
                    d = null  ==  u ? void 0 : u.split("_");
                    c = d  &&  d.length > 1  &&  d[d.length - 2]
                }
            if (c) {

                var p = a.getFaceTagByMeshKey(c),
                h = a.breps.filter((function(e) {

                    return e.getFaceByTag(p)
                }));
            if (0  ! ==   h.length) {

                var f = h[0].getFaceByTag(p);
                if (f) {

                    var m = this._getWorldToEntityMatrix(a),
                    v = o.point,
                    y = new THREE.Vector3(v.x, -v.z, v.y).applyMatrix4(m),
                    A = new g.Vector3(y),
                    C = this._getClosestCoedge(f, A);
                    if (C) {

                        var S = [C.tag],
                        w = {
                        };
                    if (this._isBrepFacePerpendicularBackground(f))
                    if (this._isInternalCorner(C)) {

                        var _ = this._getRelatedCoedge(C);
                        _  &&  (S = [_.tag]), w.flipVertical = !0
                    } else w.flipVertical = !0;
                else w.flipVertical = !0;
                return {

                    parent: a,
                    pathCoedge3dsTags: S,
                    entity3d: r,
                    params: w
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

key: "_getNLightBandByFaceInfo",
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
                d = a.breps.filter((function(e) {

                    return e.getFaceByTag(u)
                }));
            if (0  ! ==   d.length) {

                var p = d[0].getFaceByTag(u),
                h = this._getWorldToEntityMatrix(a),
                f = l.point,
                v = new THREE.Vector3(f.x, -f.z, f.y).applyMatrix4(h),
                y = new g.Vector3(v),
                A = this._getClosestWire(p, y).getCoedge3ds();
                if (A.length > 1) {

                    var C, S = m(A);
                    try {

                        for (S.s(); !(C = S.n()).done;) {

                            var w = C.value,
                            _ = w.getCurve();
                            if (_  &&  _ instanceof HSMath.Arc3d  &&  _.getStartPt().equals(_.getEndPt())) {

                                A = [w], p = void 0;
                                break
                            }
                    }
            } catch (e) {

            S.e(e)
        } finally {

        S.f()
    }
}
return {

    parent: a,
    brepFace: p,
    pathCoedge3dsTags: A.map((function(e) {

        return e.tag
    })),
entity3d: s,
params: {

    flipVertical: !0
}
}
}
}
}
}
}
}, {

key: "_previewLightBandByEdge",
value: function(e) {

    var t = this._getNLightBandByEdgeInfo(e);
    if (t) return this._updatePreviewNLightBand(t);
    this._removePreviewNLightBand()
}
}, {

key: "_previewLihgtBandByFace",
value: function(e) {

    var t = this._getNLightBandByFaceInfo(e);
    if (t) return this._updatePreviewNLightBand(t);
    this._removePreviewNLightBand()
}
}, {

key: "_getNLightBandParams",
value: function(e) {

    if (e) {

        var t = e.parent,
        n = e.brepFace,
        i = e.pathCoedge3dsTags;
        if (i.length) {

            var a = e.params.flip  ||  !1,
            o = e.params.flipVertical  ||  !1;
            return {

                relyerId: t.id,
                flip: a,
                flipVertical: o,
                pathCoedge3dsTags: i,
                faceTag: n  &&  n.tag
            }
    }
}
}
}, {

key: "_isSamePath",
value: function(e, t) {

    if (!e  ||  !t  ||  e.length  ! ==   t.length) return !1;
    for (var n = 0; n < e.length; n++)
    if (e[n]  ! ==   t[n]) return !1;
    return !0
}
}, {

key: "_updatePreviewNLightBand",
value: function(e) {

    var t;
    if (e  &&  this.previewNLightBand) {

        var n = e.parent,
        i = this._getNLightBandParams(e);
        if (i) {

            var a;
            if (n instanceof d.HSCore.Model.NCustomizedModelLightBand  &&  (n = n.parent), n.id  ! ==   (null   == =  (t = this.previewNLightBand)  ||  void 0   == =  t  ||  null   == =  (t = t.getUniqueParent())  ||  void 0   == =  t ? void 0 : t.id)) null   == =  (a = this.previewNLightBand.getUniqueParent())  ||  void 0   == =  a  ||  a.removeChild(this.previewNLightBand), n.addChild(this.previewNLightBand);
            else if (this.previewNLightBand.parameters  &&  this._isSamePath(i.pathCoedge3dsTags, this.previewNLightBand.parameters.pathCoedge3dsTags)) return;
            this.previewNLightBand.init(i), this.previewNLightBand.previewMode = !0, this.previewNLightBand.dirtyGeometry()
        }
}
}
}, {

key: "_removePreviewNLightBand",
value: function() {

    this.previewNLightBand  &&  this.previewNLightBand.getUniqueParent()  &&  this.previewNLightBand.getUniqueParent().removeChild(this.previewNLightBand)
}
}, {

key: "previewLightBand",
value: function(e) {

    var t = HSApp.App.getApp().cmdManager.current;
    if (t  &&  t.type   == =  HSFPConstants.CommandType.AddCustomizedLightBand) {

        var n = e.position,
        i = e.entity,
        a = this._get3DPickResults(n, i);
        this._lastPickResults  ! ==   a  &&  (this._lastPickResults = a);
        var o = a  &&  a.length > 0 ? a[0] : void 0;
        if (o) {

            var r = o.viewObject.entity;
            this.previewNLightBand  ||  (this.previewNLightBand = d.HSCore.Util.CustomizedModel.createNCustomizedModelLightBand()), r  &&  (this._isCurrentEditNCustomizedModel(r)  ||  r instanceof d.HSCore.Model.NCustomizedModelLightBand  &&  r.previewMode) ? this._isLineSelecting ? this._previewLightBandByEdge(e) : this._previewLihgtBandByFace(e) : this._removePreviewNLightBand()
        }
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
_ = [];
if (a   == =  HSFPConstants.Environment.NCustomizedCeilingModel) {

    var M = w.find((function(e) {

        return e.viewObject.entity instanceof d.HSCore.Model.NCustomizedParametricCeiling
    }));
S = M  ||  w.find((function(e) {

    return e.viewObject.entity instanceof d.HSCore.Model.NCustomizedCeilingModel
}))
} else a   == =  HSFPConstants.Environment.NCustomizedPlatform ? S = w.find((function(e) {

return e.viewObject.entity instanceof d.HSCore.Model.NCustomizedPlatform
})) : a   == =  HSFPConstants.Environment.NCustomizedBackgroundWall  &&  (S = w.find((function(e) {

return e.viewObject.entity   == =  n.customizedFeatureModel
})));
return S  &&  _.push(S), _
}
}])
}(p.AddLightBandStrategy)
}
