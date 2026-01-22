/**
 * Module: CmdAddCustomizedLightSlot
 * Original ID: 511541
 * Exports: CmdAddCustomizedLightSlot
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CmdAddCustomizedLightSlot = void 0;
var a = i(n(416996)),
o = i(n(684190)),
r = i(n(999944)),
l = i(n(126007)),
s = i(n(474653)),
c = i(n(713688)),
u = i(n(690294)),
d = n(635589),
p = n(518193),
g = i(n(78591)),
h = n(889133),
f = n(466855);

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
var C = p.HSApp.Util.Core.define("".concat("hsw.plugin.walldecoration", ".cmd")),
S = t.CmdAddCustomizedLightSlot = function(e) {

    function t(e, n, i) {

        var a;
        return (0, o.default)(this, t),
        (a = y(this, t)).app = void 0,
        a.entity = void 0,
        a._iconImg = void 0,
        a._lastHoveredEntity = void 0,
        a._miniImagePreviewCtrl = void 0,
        a._startPos = void 0,
        a._isCustomizedEditEnv = void 0,
        a._highlightCustomizedModel3d = void 0,
        a._customizedEntities = void 0,
        a._room = void 0,
        a._cursors = void 0,
        a._isLineSelecting = void 0,
        a._lastPreviewLightSlot = void 0,
        a._lastPreviewCustomizedModel = void 0,
        a._graphicsDatasMap = void 0,
        a.preview = void 0,
        a.duplicateLightSlotParameters = void 0,
        a._ctrlPressed = void 0,
        a.backgroundNormal = void 0,
        a._strategies = void 0,
        a.backgroundFaceNormal = void 0,
        a.lastAddLightSlotEntity = void 0,
        a.data = void 0,
        a._updateGraphicsDatasMap = function() {

            a._graphicsDatasMap.clear()
        },
    a.app = p.HSApp.App.getApp(),
    a.entity = i,
    a._iconImg = e,
    a._lastHoveredEntity = void 0,
    a._miniImagePreviewCtrl = null,
    a._startPos = new THREE.Vector2,
    a._isCustomizedEditEnv = !1,
    a._highlightCustomizedModel3d = void 0,
    a._customizedEntities = [],
    a._room = void 0,
    a._cursors = {

        line_cursor: "cursor: url(".concat(HSConstants.Resources.svgs.line_select_cursor, ") 3 10, auto;
        "),
        face_cursor: "cursor: url(".concat(HSConstants.Resources.svgs.face_select_cursor, ") 6 5, auto;
        ")
    },
a._isLineSelecting = !1,
a._lastPreviewLightSlot = void 0,
a._lastPreviewCustomizedModel = void 0,
a._graphicsDatasMap = new Map,
a.duplicateLightSlotParameters = n,
a._ctrlPressed = !1,
a.backgroundNormal = void 0,
a._strategies = [],
a
}
return (0, u.default)(t, e),
(0, r.default)(t, [{

        key: "cancel",
        value: function(e) {

            this._removeLastPreviewLightSlot(), this.onCleanup(e)
        }
}, {

key: "complete",
value: function(e) {

    this.onCleanup(e)
}
}, {

key: "onCleanup",
value: function() {

    this.app.selectionManager.select(this.lastAddLightSlotEntity), this.destroyMiniImagePreview(), this._updateViewCursor(p.HSApp.View.CursorEnum.default), this._removeHighlight(), this._highlightCustomizedModel3d = void 0, this._customizedEntities = [];
    var e = this.app.getActive3DView().selector.picker;
    e  &&  (e.sortTolerance = 1e-5), this._room = void 0, this._isLineSelecting = !1, this._lastPreviewLightSlot = void 0, this.backgroundFaceNormal = void 0, this.duplicateLightSlotParameters = void 0, this.lastAddLightSlotEntity = void 0, this._graphicsDatasMap.clear(), this.app.transManager.signalUndoRedoStateChanged.unlisten(this._updateGraphicsDatasMap), this._strategies.forEach((function(e) {

        e.onCleanup()
    })), this._strategies.length = 0
}
}, {

key: "onExecute",
value: function() {

    var e = this,
    t = this.app.activeEnvironmentId,
    n = [HSFPConstants.Environment.CustomizedCeilingModel, HSFPConstants.Environment.CustomizedPlatform, HSFPConstants.Environment.CustomizedBackgroundWall];
    if (this._isCustomizedEditEnv = !1, n.includes(t)  &&  this.app.environmentManager.isWallCeilingPlatformEnv()) {

        this._isCustomizedEditEnv = !0, this._isLineSelecting = !1, this._updateViewCursor(), this._room = d.HSCore.Util.Ceiling.getCeilingFloor(this.app.activeEnvironment.ceiling), this.app.selectionManager.unselectAll();
        var i = [];
        if (this.app.floorplan.forEachContent((function(e) {

            e instanceof d.HSCore.Model.CustomizedModel  &&  i.push(e)
        })), 0  ! ==   i.length) {

        var a = this.app.getActive3DView();
        i.forEach((function(t) {

            var n = a.displayList[t.id];
            n  &&  e._customizedEntities.push(n)
        }));
    var o = a.selector.picker;
    o  &&  (o.sortTolerance = .012)
}
this.app.transManager.signalUndoRedoStateChanged.listen(this._updateGraphicsDatasMap)
}
this._initStrategies()
}
}, {

key: "_removeLastPreviewLightSlot",
value: function() {

    var e = this._lastPreviewLightSlot,
    t = this._lastPreviewCustomizedModel;
    e  &&  t  &&  (t.removeLightSlotEntity(e), this._lastPreviewLightSlot = void 0, this._lastPreviewCustomizedModel = void 0)
}
}, {

key: "_highlightMesh",
value: function(e, t, n) {

    var i = e  &&  e.mouseOver  &&  e.mouseOver.length > 0 ? e.mouseOver[0] : void 0;
    i  &&  i.viewObject  &&  i.viewObject.highlightMesh  &&  e.meshId ? (this._highlightCustomizedModel3d  &&  i.viewObject  ! ==   this._highlightCustomizedModel3d  &&  this._highlightCustomizedModel3d.highlightMesh(), this._highlightCustomizedModel3d = i.viewObject, t  ||  (t = e.meshId), this._highlightCustomizedModel3d.highlightMesh(t, void 0, n)) : this._highlightCustomizedModel3d  &&  this._highlightCustomizedModel3d.highlightMesh()
}
}, {

key: "_removeHighlight",
value: function() {

    this._highlightCustomizedModel3d  &&  this._highlightCustomizedModel3d.highlightMesh()
}
}, {

key: "_updateViewCursor",
value: function(e) {

    var t = this.context.app.getActive3DView();
    e  ||  (e = this._isLineSelecting ? this._cursors.line_cursor : this._cursors.face_cursor), t  &&  t.context.cursorStatus.setCurrentStatus(e)
}
}, {

key: "onReceive",
value: function(e, n) {

    var i, a, o, r, l, u, p = m(this._strategies);
    try {

        for (p.s(); !(i = p.n()).done;) {

            var g = i.value;
            if (g.strategyIsCando()  &&  (g.isStrategyInit  ||  g.init(this.duplicateLightSlotParameters), g.onReceive(e, n))) return !0
        }
} catch (e) {

p.e(e)
} finally {

p.f()
}
switch (e) {

    case HSFPConstants.CommandMessage.Content:
    return !!n.contentType.isTypeOf(HSCatalog.ContentTypeEnum.CustomizedModelLightSlot);
    case "mouseClick":
    return n.title = this._stringFace(n), this.createMiniImagePreview(n);
    case "mousemove":
    if (!n  ||  !n.entity) return;
    this.data = n;
    var h = n.entity,
    f = h instanceof d.HSCore.Model.CustomizedModel,
    v = !this._lastHoveredEntity  ||  h  &&  h  ! ==   this._lastHoveredEntity;
    if (n.title = this._stringFace(n), this._isCustomizedEditEnv  &&  this._updateViewCursor(), this._isCustomizedEditEnv  &&  f) {

        var y = h  &&  this._graphicsDatasMap.get(h.id);
        if (y  ||  (h.instanceOf(HSConstants.ModelClass.CustomizedModelLightSlot) ? (y = h.getUniqueParent().getGraphicsData(), this._graphicsDatasMap.set(h.id, y), this._graphicsDatasMap.set(h.getUniqueParent().id, y)) : (y = h.getGraphicsData(), this._graphicsDatasMap.set(h.id, y))), this._isLineSelecting) {

            var A = n.pickResults[0],
            C = A.viewObject;
            C  &&  C.isFaceMeshById  &&  C.isFaceMeshById(A.meshId, y.faces) ? this._highlightMesh() : this._highlightMesh(n, void 0, y.faces)
        } else {

        var S = this._getPickedFaceMeshInfo(n.pickResults, y.faces);
        this._highlightMesh(n, S.meshId, y.faces)
    }
v  &&  (this._lastHoveredEntity = h)
}
return this.renderMiniImagePreview(n);
case "hotkeydown":
n  &&  this._ctrlPressed  &&  (this._ctrlPressed = !1);
break;
case "keydown":
this._ctrlPressed = this._isCtrl(n.keyCode);
break;
case "keyup":
var w = this._isCtrl(n.keyCode);
if (this._ctrlPressed  &&  w) return this._ctrlPressed = !1, this._isLineSelecting = !this._isLineSelecting, this._updateViewCursor(), this.onReceive("mousemove", this.data), !0;
break;
case "mouseover":
var _ = n.entity;
return _ instanceof d.HSCore.Model.CustomizedModel  &&  (!this._lastHoveredEntity  ||  _  &&  _  ! ==   this._lastHoveredEntity)  &&  (this._lastHoveredEntity = _), !0;
case "click":
var M = n.event;
if (0   == =  M.button) {

    if (this._lastHoveredEntity  &&  this._lastHoveredEntity instanceof d.HSCore.Model.CustomizedModel) return this._isLineSelecting ? this._selectCustomizedModelLine(n) : this._applyLightSlotToCustomizedModel(n), !0
} else if (2   == =  M.button) return this.mgr.cancel(this), !0;
break;
case "dragStart":
n.title = this._stringFace(n), this.createMiniImagePreview(n);
break;
case "dragMove":
return n.title = this._stringFace(n), this.renderMiniImagePreview(n);
case "dragEnd":
if (new THREE.Vector2(n.event.screenX, n.event.screenY).distanceTo(this._startPos)  <=  50) return !1;
break;
case HSFPConstants.CommandMessage.ViewActivating:
case HSFPConstants.CommandMessage.ViewActivated:
var b, P = m(this._strategies);
try {

    for (P.s(); !(b = P.n()).done;) {

        var x = b.value;
        x.isStrategyInit  &&  x.onCleanup()
    }
} catch (e) {

P.e(e)
} finally {

P.f()
}
return !1;
default:
return (a = t, o = "onReceive", r = this, l = 3, u = (0, c.default)((0, s.default)(1 & l ? a.prototype : a), o, r), 2 & l  &&  "function"  ==  typeof u ? function(e) {

    return u.apply(r, e)
} : u)([e, n])
}
return !1
}
}, {

key: "_isCtrl",
value: function(e) {

    return p.HSApp.Util.UserAgent.isMAC() ? e   == =  p.HSApp.Util.Keyboard.KeyCodes.CTRL  ||  e   == =  p.HSApp.Util.Keyboard.KeyCodes.MAC_WK_CMD_LEFT  ||  e   == =  p.HSApp.Util.Keyboard.KeyCodes.MAC_WK_CMD_RIGHT : e   == =  p.HSApp.Util.Keyboard.KeyCodes.CTRL
}
}, {

key: "_addLightSlotToModel",
value: function(e, t, n) {

    if (t instanceof d.HSCore.Model.CustomizedModel) return this._addLightSlotToCustomizedModel(e, t, n)
}
}, {

key: "_addLightSlotToCustomizedModel",
value: function(e, t, n) {

    var i = this;
    if (e) {

        var o, r = this.context.transManager;
        n  ||  (o = r.createRequest(HSFPConstants.RequestType.EditCustomizedMolding, [t])), t.webCADDocument.isDuringFastComputation = n;
        var l = e.paths,
        s = e.faceMeshInfo,
        c = e.entity3d,
        u = e.flip,
        p = s.meshId,
        h = s.meshName;
        if (p  &&  h) {

            var f = c.entity,
            v = f  &&  this._graphicsDatasMap.get(f.id),
            y = v  &&  v.faces,
            A = c.getValidateMeshNormal(p, y),
            C = l,
            S = "manualAddLightSlot_".concat(d.HSCore.Util.String.randomGUID()),
            w = {

                hasLightBand: !0,
                blockWidth: 2,
                blockHeight: 2,
                flip: u
            },
        _ = this.app.activeEnvironmentId;
        if (_   == =  HSFPConstants.Environment.CustomizedBackgroundWall  &&  Object.assign(w, {

            width: 6,
            height: 3
        }), this.duplicateLightSlotParameters  &&  Object.assign(w, this.duplicateLightSlotParameters), _  ! ==   HSFPConstants.Environment.CustomizedCeilingModel  &&  _  ! ==   HSFPConstants.Environment.NCustomizedCeilingModel  ||  this.backgroundFaceNormal)
    if (_  ! ==   HSFPConstants.Environment.CustomizedPlatform  &&  _  ! ==   HSFPConstants.Environment.NCustomizedPlatform  ||  this.backgroundFaceNormal) {

        if ((_   == =  HSFPConstants.Environment.CustomizedBackgroundWall  ||  _   == =  HSFPConstants.Environment.NCustomizedBackgroundWall)  &&  !this.backgroundFaceNormal  &&  f instanceof d.HSCore.Model.CustomizedBackgroundWall) {

            var M = void 0;
            if (f.sketch) {

                var b = f._initModelParameters(),
                P = f._getExtrudePlane(b);
                M = P ? P.normal : void 0
            }
        if (M) this.backgroundFaceNormal = M;
        else {

            var x = f.host.getOuterLoopPolygon().map((function(e) {

                return new THREE.Vector3(e.x, e.y, e.z)
            })),
        E = GeLib.PolygonUtils.getPolygonNormal(x);
        this.backgroundFaceNormal = E
    }
}
} else this.backgroundFaceNormal = new THREE.Vector3(0, 0, 1);
else {

    var k = new THREE.Vector3(0, 0, -1);
    this.backgroundFaceNormal = k
}
if (w.backgroundFaceNormal = this.backgroundFaceNormal, w.backgroundFaceNormal) {

    if (!this._isLineSelecting  &&  C.length > 2) {

        var H = [];
        C[0] instanceof THREE.Vector3  ||  (H = C.map((function(e) {

            return new THREE.Vector3(e.x, e.y, e.z)
        })));
    var T = H.length > 0 ? H : C,
    I = GeLib.PolygonUtils.getPlaneFromPolygon(T);
    if (GeLib.VectorUtils.isPerpendicular(w.backgroundFaceNormal, I.normal)) return
}
e.preDefindFlip  &&  (w.flip = !0)
}
delete t.webCADDocument.cachedID;
var R, F = {

    points: l,
    validateNormal: A,
    faceMeshName: h
},
L = void 0;
if (this.backgroundFaceNormal  &&  this._isLineSelecting) {

    var D = l[0].clone().sub(l[l.length - 1]).normalize();
    if (s.faceMeshNormal  &&  GeLib.VectorUtils.isPerpendicular(this.backgroundFaceNormal, D)  &&  GeLib.VectorUtils.isPerpendicular(this.backgroundFaceNormal, s.faceMeshNormal)) {

        var B = g.default.getDocIdByMeshName(h, t),
        W = WebCADModelAPI.getSegmentSubPath ? WebCADModelAPI.getSegmentSubPath(t.webCADDocument, l, B) : void 0;
        if (W  &&  W.size > 1) {

            var U, O = m(W.entries());
            try {

                for (O.s(); !(U = O.n()).done;) {

                    var N = (0, a.default)(U.value, 2),
                    z = N[0],
                    V = N[1];
                    if (z  &&  z  !=  h  &&  (V  &&  GeLib.VectorUtils.isNormalParallel(this.backgroundFaceNormal, V, .001))) {

                        F.faceMeshName = z, h = z, s.faceMeshNormal = V;
                        break
                    }
            }
    } catch (e) {

    O.e(e)
} finally {

O.f()
}
}
}
}
if (!n) {

    var G = t.getLightSlotEntities(),
    j = G.concat();
    G.forEach((function(e) {

        if (i._isSameLine(e.path, C)) t.removeLightSlotEntity(e);
        else if (i._containInsertPaths(e.path, C)) {

            var n = e.getParameters();
            n  &&  -1   == =  n.error ? L = e : t.removeLightSlotEntity(e)
        } else if (WebCADModelAPI.canLightSlotsConnect(t.webCADDocument, e.lightSlotId, F)) {

        if (L) {

            var a = {

                points: e.path,
                validateNormal: e.options.validateNormals ? e.options.validateNormals : e.options.validateNormal,
                faceMeshName: e.options.faceMeshNames ? e.options.faceMeshNames : e.options.faceMeshName
            };
        t.removeLightSlotEntity(e), t.removeLightSlotEntity(L), j.splice(j.indexOf(e), 1), j.splice(j.indexOf(L), 1);
        var o = i._getConnectLightSlotMeta(L, a, S, w),
        r = d.HSCore.Util.CustomizedModel.createCustomizedModelLightSlot(o);
        t.addLightSlotEntity(r), j.push(r), L = r
    } else {

    t.removeLightSlotEntity(e), j.splice(j.indexOf(e), 1);
    var l = i._getConnectLightSlotMeta(e, F, S, w),
    s = d.HSCore.Util.CustomizedModel.createCustomizedModelLightSlot(l);
    t.addLightSlotEntity(s), j.push(s), L = s
}
i.lastAddLightSlotEntity = L
}
}))
}
if (!L) {

    var q = d.HSCore.Model.CustomizedModelLightSlot.constructMetaData(C, w, {

        lightSlotId: S,
        faceMeshName: h,
        validateNormal: A
    });
(R = d.HSCore.Util.CustomizedModel.createCustomizedModelLightSlot(q)).isPreview = n, t.addLightSlotEntity(R), this.lastAddLightSlotEntity = R
}
return d.HSCore.Util.CustomizedModel.syncChildrenByWebCADDocument(t), !n  &&  o  &&  r.commit(o), R
}
}
}
}, {

key: "_containInsertPaths",
value: function(e, t) {

    var n = this,
    i = !0;
    return !(!e  ||  !t)  &&  (t.forEach((function(t) {

        0   == =  e.filter((function(e) {

            return n._isSamePoint(e, t)
        })).length  &&  (i = !1)
})), e.length > 2  &&  (this._isSamePoint(e[0], t[0])  &&  this._isSamePoint(e[e.length - 1], t[t.length - 1])  ||  this._isSamePoint(e[e.length - 1], t[0])  &&  this._isSamePoint(e[0], t[t.length - 1]))  &&  (i = !1), i)
}
}, {

key: "_isSameLine",
value: function(e, t) {

    var n = this;
    if (!e  ||  !t  ||  e.length  ! ==   t.length) return !1;
    var i = !0;
    return e.forEach((function(e, a) {

        n._isSamePoint(e, t[a])  ||  (i = !1)
    })), i
}
}, {

key: "_isSamePoint",
value: function(e, t) {

    return !(!e  ||  !t)  &&  (d.HSCore.Util.Math.nearlyEquals(e.x, t.x)  &&  d.HSCore.Util.Math.nearlyEquals(e.y, t.y)  &&  d.HSCore.Util.Math.nearlyEquals(e.z, t.z))
}
}, {

key: "_getConnectLightSlotMeta",
value: function(e, t, n, i) {

    var a = [],
    o = [],
    r = [],
    l = void 0,
    s = void 0;
    e  &&  e.parameters  &&  e.parameters.backgroundFaceNormal  &&  (i.backgroundFaceNormal = e.parameters.backgroundFaceNormal), e  &&  e.parameters  &&  e.parameters.flip  &&  (i.flip = e.parameters.flip);
    var c = e.options,
    u = e.path.concat(),
    p = t.points.concat(),
    g = c.faceMeshNames ? c.faceMeshNames : c.faceMeshName,
    h = c.validateNormals ? c.validateNormals : c.validateNormal,
    f = t.faceMeshNames ? t.faceMeshNames : t.faceMeshName,
    m = t.validateNormals ? t.validateNormals : t.validateNormal;
    this._isSamePoint(u[0], p[0]) ? (p.splice(0, 1), a = p.reverse().concat(u), "string"  ==  typeof f  &&  m instanceof THREE.Vector3  &&  f   == =  g ? (l = f, s = m) : (o = [].concat(f).concat(g), r = [].concat(m).concat(h))) : this._isSamePoint(u[u.length - 1], p[0]) ? (p.splice(0, 1), a = u.concat(p), "string"  ==  typeof f  &&  m instanceof THREE.Vector3  &&  f   == =  g ? (l = f, s = m) : (o = [].concat(g).concat(f), r = [].concat(h).concat(m))) : this._isSamePoint(u[0], p[p.length - 1]) ? (p.splice(p.length - 1, 1), a = p.concat(u), "string"  ==  typeof f  &&  m instanceof THREE.Vector3  &&  f   == =  g ? (l = f, s = m) : (o = [].concat(f).concat(g), r = [].concat(m).concat(h))) : this._isSamePoint(u[u.length - 1], p[p.length - 1])  &&  (p.splice(p.length - 1, 1), a = u.concat(p.reverse()), "string"  ==  typeof f  &&  m instanceof THREE.Vector3  &&  f   == =  g ? (l = f, s = m) : (o = [].concat(g).concat(f), r = [].concat(h).concat(m)));
    var v = {

        lightSlotId: n
    };
return l  &&  s ? (v.faceMeshName = l, v.validateNormal = s) : (v.faceMeshNames = o, v.validateNormals = r), d.HSCore.Model.CustomizedModelLightSlot.constructMetaData(a, i, v)
}
}, {

key: "_selectCustomizedModelLine",
value: function(e) {

    var t = e.pickResults,
    n = this._lastHoveredEntity;
    this._removeLastPreviewLightSlot();
    var i = this._getPickedLine(t);
    if (i) {

        var a = i.viewObject;
        if (a) {

            var o = n  &&  this._graphicsDatasMap.get(n.id),
            r = o  &&  o.faces,
            l = a.getPathsByMeshId(i.meshId, i.point, o);
            if (l) {

                var s = this._getFaceMeshInfoByEdgePickData(i, t, r, l, a),
                c = {

                    paths: l.paths,
                    faceMeshInfo: s,
                    entity3d: a
                };
            this._isSelectLineOnConvexFace(i, a, l.paths)  &&  (c.preDefindFlip = !0), this._addLightSlotToModel(c, this._lastHoveredEntity, !1)
        }
}
}
}
}, {

key: "_applyLinesLightSlotToCustomizedModel",
value: function() {

    return this._removeLastPreviewLightSlot(), this.mgr.complete(this), !0
}
}, {

key: "_applyLightSlotToCustomizedModel",
value: function(e) {

    this._removeLastPreviewLightSlot();
    var t = e.pickResults,
    n = this._lastHoveredEntity;
    if (n  &&  n.instanceOf(HSConstants.ModelClass.NgCustomizedModel)) {

        var i = n  &&  this._graphicsDatasMap.get(n.id),
        a = i  &&  i.faces,
        o = t ? t[0] : void 0;
        if (o) {

            var r = o.viewObject;
            if (r  &&  r.isFaceMeshById  &&  !r.isFaceMeshById(o.meshId, a)  &&  (r = (o = this._getPickedFaceData(t))  &&  o.viewObject), o) {

                i  ||  (a = (i = r  &&  r.entity  &&  this._graphicsDatasMap.get(r.entity.id))  &&  i.faces);
                var l = r  &&  r.getPathsByMeshId  &&  r.getPathsByMeshId(o.meshId, o.point, i);
                if (l) {

                    var s = this._lastHoveredEntity,
                    c = this._getPickedFaceMeshInfo(t, a),
                    u = {

                        paths: l.paths,
                        faceMeshInfo: c,
                        entity3d: r,
                        isOnInnerLoop: l.isOnInnerLoop
                    };
                this._isSelectConvexFace(o, r, l.paths, l.isOnInnerLoop)  &&  (u.preDefindFlip = !0), this._addLightSlotToModel(u, s, !1)
            }
    }
}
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

key: "_getPickedFaceData",
value: function(e) {

    var t, n = m(e);
    try {

        for (n.s(); !(t = n.n()).done;) {

            var i = t.value,
            a = i.viewObject,
            o = a  &&  a.entity;
            if (o  &&  (o.instanceOf(HSConstants.ModelClass.NgCustomizedModel)  ||  o.instanceOf(HSConstants.ModelClass.NCustomizedFeatureModel))) {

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

key: "_getPickedLine",
value: function(e) {

    var t, n = m(e);
    try {

        for (n.s(); !(t = n.n()).done;) {

            var i = t.value,
            a = i.viewObject,
            o = a  &&  a.entity;
            if (o  &&  (o.instanceOf(HSConstants.ModelClass.NgCustomizedModel)  ||  o.instanceOf(HSConstants.ModelClass.NCustomizedFeatureModel))) {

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

key: "_getFaceMeshInfoByEdgePickData",
value: function(e, t, n, i, a) {

    var o = a.entity,
    r = void 0;
    if (o  &&  o.sketch)
    for (var l = 1; l < t.length; ++l) {

        var s = t[l],
        c = g.default.getDocIdByMeshName(e.meshName);
        if (g.default.getDocIdByMeshName(s.meshName)  ! ==   c  &&  Math.abs(s.distance - e.distance) < d.HSCore.Util.Math.defaultTolerance  &&  a  &&  a.isFaceMeshByName  &&  !a.isFaceMeshByName(s.meshName, n)) {

            r = s;
            break
        }
}
var u = this._getPickedFaceMeshInfo(t, n),
p = void 0;
if (i  &&  (p = g.default.getFaceParallelToBackgroundFace(e.meshName, i.paths, a, this.backgroundFaceNormal)), (u = p  ||  u)  &&  u.meshName) {

    var h = n.get(u.meshName);
    if (h  &&  h.facePaths) {

        var f = d.HSCore.Util.Math.closestDistanceToPolygon3D(i.paths[0], h.facePaths[0]);
        if (!(Math.abs(f) > d.HSCore.Util.Math.defaultTolerance)  &&  r) {

            var m = g.default.getFaceParallelToBackgroundFace(r.meshName, i.paths, a, this.backgroundFaceNormal);
            if (m  &&  m.meshName) {

                var v = n.get(m.meshName),
                y = d.HSCore.Util.Math.closestDistanceToPolygon3D(i.paths[0], v.facePaths[0]);
                Math.abs(y) > d.HSCore.Util.Math.defaultTolerance  &&  (u = m)
            }
    }
}
}
return u
}
}, {

key: "_previewCustomizedModelSelectedLinesLightSlot",
value: function(e) {

    var t = this._getPickedLine(e);
    if (t  &&  this._lastHoveredEntity instanceof d.HSCore.Model.CustomizedModel) {

        var n, i = t.viewObject;
        if (!i) return !1;
        if (t) {

            var a = i.entity,
            o = a  &&  this._graphicsDatasMap.get(a.id),
            r = o  &&  o.faces,
            l = i.getPathsByMeshId(t.meshId, t.point, o);
            if (l) {

                var s = this._getFaceMeshInfoByEdgePickData(t, e, r, l, i);
                n = {

                    paths: l.paths,
                    faceMeshInfo: s,
                    entity3d: i
                }, this._isSelectLineOnConvexFace(t, i, l.paths)  &&  (n.preDefindFlip = !0)
        }
}
if (!n  ||  !n.paths) return this._removeLastPreviewLightSlot(), !0;
if (this._lastPreviewLightSlot) {

    var c = this._lastPreviewLightSlot.options,
    u = this._lastPreviewLightSlot.path.concat();
    if (this._isSameLine(n.paths, u)  &&  n.faceMeshInfo.meshName   == =  c.faceMeshName) return !1
}
this._removeLastPreviewLightSlot();
var p = this._addLightSlotToModel(n, this._lastHoveredEntity, !0);
if (p) return this._lastPreviewLightSlot = p, this._lastPreviewCustomizedModel = this._lastHoveredEntity, !0
} else this._removeLastPreviewLightSlot();
return !1
}
}, {

key: "_previewCustomizedModelLightSlot",
value: function(e) {

    var t = e  &&  e.length > 0  &&  e[0];
    if (!t) return !1;
    var n, i, a = t.viewObject,
    o = a.entity;
    if (o  &&  o.instanceOf(HSConstants.ModelClass.NgCustomizedModel)) n = (i = o  &&  this._graphicsDatasMap.get(o.id))  &&  i.faces, a  &&  a.isFaceMeshById  &&  !a.isFaceMeshById(t.meshId, n)  &&  (t = this._getPickedFaceData(e));
    else {

        if (!o  ||  !o.instanceOf(HSConstants.ModelClass.NCustomizedFeatureModel)) return o  &&  o.instanceOf(HSConstants.ModelClass.CustomizedModelLightSlot)  &&  o.isPreview  ||  this._removeLastPreviewLightSlot(), !1;
        n = (i = o  &&  this._graphicsDatasMap.get(o.id))  &&  i.faces, a  &&  a.isFaceMeshById  &&  !a.isFaceMeshById(t.meshId, n)  &&  (t = this._getPickedFaceData(e))
    }
if (!t) return !1;
i = (o = t.viewObject.entity)  &&  this._graphicsDatasMap.get(o.id), n  ||  (n = i  &&  i.faces);
var r, l = (a = t.viewObject)  &&  a.getPathsByMeshId  &&  a.getPathsByMeshId(t.meshId, t.point, i, !0);
if (l) {

    var s = this._getPickedFaceMeshInfo(e, n);
    r = {

        paths: l.paths,
        faceMeshInfo: s,
        entity3d: a,
        isOnInnerLoop: l.isOnInnerLoop
    }, this._isSelectConvexFace(t, a, l.paths, l.isOnInnerLoop)  &&  (r.preDefindFlip = !0)
}
if (!r  ||  !r.paths) return this._removeLastPreviewLightSlot(), !1;
if (this._lastPreviewLightSlot) {

    var c = this._lastPreviewLightSlot.options,
    u = this._lastPreviewLightSlot.path.concat();
    if (this._isSameLine(r.paths, u)  &&  r.faceMeshInfo.meshName   == =  c.faceMeshName) return !1
}
this._removeLastPreviewLightSlot();
var d = this._addLightSlotToModel(r, this._lastHoveredEntity, !0);
return !!d  &&  (this._lastPreviewLightSlot = d, this._lastPreviewCustomizedModel = this._lastHoveredEntity, !0)
}
}, {

key: "destroyMiniImagePreview",
value: function() {

    this._miniImagePreviewCtrl  &&  (this._miniImagePreviewCtrl.destroy(), this._miniImagePreviewCtrl = null)
}
}, {

key: "createMiniImagePreview",
value: function(e) {

    this.destroyMiniImagePreview(), this._miniImagePreviewCtrl = new MiniImagePreviewCtrl(e), this._miniImagePreviewCtrl.init(), this._startPos.set(e.event.screenX, e.event.screenY)
}
}, {

key: "renderMiniImagePreview",
value: function(e) {

    if (this._miniImagePreviewCtrl  ||  (e.icon  ||  (e.icon = this._iconImg), this.createMiniImagePreview(e)), this._miniImagePreviewCtrl  &&  e  &&  e.event) {

        this._miniImagePreviewCtrl.title = e.title;
        var t = e.event,
        n = this._isCustomizedEditEnv ? 10 : 0,
        i = {

            x: t.clientX + n,
            y: t.clientY + n
        };
    return this._miniImagePreviewCtrl.render(i), !0
}
return !1
}
}, {

key: "_stringFace",
value: function(e) {

    var t;
    return this._strategies.forEach((function(n) {

        if (n.strategyIsCando()) {

            var i = n.stringFace(e);
            i  &&  (t = i)
        }
})), t  ||  (this._isCustomizedEditEnv  &&  (t = e.entity instanceof d.HSCore.Model.CustomizedModel  ||  e.entity instanceof d.HSCore.Model.CustomizedModelMolding  ||  e.entity instanceof d.HSCore.Model.CustomizedModelLightSlot  ||  void 0   == =  e.entity ? this._isLineSelecting ? ResourceManager.getString("plugin_ceilingstyle_face_ctrl_press_hint_for_light_slot") : ResourceManager.getString("plugin_ceilingstyle_ctrl_press_hint_for_light_slot") : ResourceManager.getString("plugin_ceilingstyle_add_light_slot_on_customized_model")), t)
}
}, {

key: "_isSelectConvexFace",
value: function(e, t, n, i) {

    if (!(e  &&  t  &&  n  &&  t.entity)) return !1;
    var a = e.meshName,
    o = a.indexOf("/"),
    r = a.indexOf("/", o + 1),
    l = a.slice(o + 1, r);
    if (!(t.entity instanceof d.HSCore.Model.CustomizedFeatureModel)) return !(i  ||  ! function(e, t, n, i) {

        if (!(e.entity instanceof d.HSCore.Model.CustomizedModel)) return !1;
        var a = e.entity.sketch,
        o = void 0;
        if (a) {

            var r, l = m(a.faces);
            try {

                for (l.s(); !(r = l.n()).done;
            ) {

                var s = r.value;
                if (s.id   == =  i) {

                    o = s.bound;
                    break
                }
        }
} catch (e) {

l.e(e)
} finally {

l.f()
}
}
var c = p.HSApp.Util.Geometry.getRoomGeometryInfo(n).floorPolygon;
o  ||  (o = e.entity.bound).isValid()  ||  (e.entity.refreshBoundInternal(), o = e.entity.bound);
var u = GeLib.PolygonUtils.getPolygonBoundingBox(t);
if (t.length > 2  &&  !(d.HSCore.Util.Math.nearlyEquals(u.XSize, o.width, .01)  ||  d.HSCore.Util.Math.nearlyEquals(u.YSize, o.width, .01)  ||  d.HSCore.Util.Math.nearlyEquals(u.XSize, o.height, .01)  ||  d.HSCore.Util.Math.nearlyEquals(u.YSize, o.height, .01))) return !1;
for (var g = [], h = 0; h < c.length - 1; ++h) {

    var f = d.HSCore.Util.Math.getDistance3(c[h], c[h + 1]);
    g.push(f)
}
for (var v = [], y = 0; y < t.length - 1; ++y) {

    var A = d.HSCore.Util.Math.getDistance3(t[y], t[y + 1]);
    v.push(A)
}
for (var C = 0, S = 0, w = g; S < w.length; S++) {

    var _, M = w[S],
    b = m(v);
    try {

        for (b.s(); !(_ = b.n()).done;) {

            var P = _.value;
            d.HSCore.Util.Math.nearlyEquals(M, P, .01)  &&  ++C
        }
} catch (e) {

b.e(e)
} finally {

b.f()
}
}
return C  >=  2
}(t, n, this._room, l));
var s = t.entity.sketch;
if (!s) return !1;
if (!t.entity.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ExtrusionCustomizedPlatform)  &&  g.default.isSelectingMinExtrusionValueFace(s, l)) return !0;
if (g.default.isPathOnBackgroundPolyline(n, s, t.entity)) return !0;
if (i) {

    var c, u = void 0,
    h = m(s.faces);
    try {

        for (h.s(); !(c = h.n()).done;
    ) {

        var f = c.value;
        if (f.id   == =  l) {

            var v = Object.values(f.innerLoops);
            if (1   == =  v.length) u = v[0];
            else if (v.length > 1) {

                var y = g.default.getPathCorrespondSketchLoopInfo(s, l, n, t.entity);
                y  &&  "innerLoop"   == =  y.loopType  &&  (u = y.loop)
            }
        break
    }
}
} catch (e) {

h.e(e)
} finally {

h.f()
}
if (!u) return !1;
var A, C = void 0,
S = m(s.faces);
try {

    for (S.s(); !(A = S.n()).done;) {

        var w = A.value;
        if (w.id  ! ==   l) {

            var _ = w.outerLoop;
            if (d.HSCore.Util.Math.isSamePolygon(_.discretePoints, u.discretePoints, .001)) {

                C = w.id;
                break
            }
    }
}
} catch (e) {

S.e(e)
} finally {

S.f()
}
if (!C) return !1;
var M = s.getExtrusionValue(C),
b = s.getExtrusionValue(l);
if (!GeLib.MathUtils.smaller(M, b)) return !0
} else {

var P, x = void 0,
E = m(s.faces);
try {

    for (E.s(); !(P = E.n()).done;) {

        var k = P.value;
        if (k.id   == =  l) {

            x = k.outerLoop;
            break
        }
}
} catch (e) {

E.e(e)
} finally {

E.f()
}
if (!x) return !1;
var H, T = void 0,
I = m(s.faces);
try {

    for (I.s(); !(H = I.n()).done;) {

        var R = H.value;
        if (R.id  ! ==   l) {

            for (var F = Object.values(R.innerLoops), L = 0, D = F; L < D.length; L++) {

                var B = D[L];
                if (d.HSCore.Util.Math.isSamePolygon(x.discretePoints, B.discretePoints)) {

                    T = R.id;
                    break
                }
        }
    if (T) break
}
}
} catch (e) {

I.e(e)
} finally {

I.f()
}
if (!T) return !1;
var W = s.getExtrusionValue(l),
U = s.getExtrusionValue(T);
if (!GeLib.MathUtils.smaller(U, W)) return !0
}
return !1
}
}, {

key: "_isSelectLineOnConvexFace",
value: function(e, t, n) {

    if (!e  ||  !t  ||  !n  ||  n.length < 2  ||  !t.entity) return !1;
    var i = e.meshName,
    a = i.indexOf("/"),
    o = i.indexOf("/", a + 1),
    r = i.slice(a + 1, o);
    if (!(t.entity instanceof d.HSCore.Model.CustomizedCeilingModel  ||  t.entity instanceof d.HSCore.Model.CustomizedBackgroundWall  ||  t.entity instanceof d.HSCore.Model.NCustomizedCeilingModel  ||  t.entity instanceof d.HSCore.Model.NCustomizedBackgroundWall)) return !! function(e, t, n) {

        if (!(e.entity instanceof d.HSCore.Model.CustomizedModel)) return !1;
        for (var i = p.HSApp.Util.Geometry.getRoomGeometryInfo(n).floorPolygon, a = d.HSCore.Util.Math.getDistance3(t[t.length - 1], t[0]), o = 0; o < i.length - 1; ++o) {

            var r = d.HSCore.Util.Math.getDistance3(i[o], i[o + 1]);
            if (d.HSCore.Util.Math.nearlyEquals(a, r, .01)) return !0
        }
    return !1
}(t, n, this._room);
var l = t.entity.sketch;
if (!l) return !1;
if (g.default.isSelectingMinExtrusionValueFace(l, r)) return !0;
if (g.default.isPathOnBackgroundPolyline(n, l, t.entity)) return !0;
var s = g.default.getPathCorrespondSketchLoopInfo(l, r, n, t.entity);
if (!s) return !1;
if ("innerLoop"   == =  s.loopType) {

    var c, u = s.loop,
    h = void 0,
    f = m(l.faces);
    try {

        for (f.s(); !(c = f.n()).done;) {

            var v = c.value;
            if (v.id  ! ==   r) {

                var y = v.outerLoop;
                if (d.HSCore.Util.Math.isSamePolygon(u.discretePoints, y.discretePoints, .001)) {

                    h = v.id;
                    break
                }
        }
}
} catch (e) {

f.e(e)
} finally {

f.f()
}
if (!h) return !0;
var A = l.getExtrusionValue(h),
C = l.getExtrusionValue(r);
if (GeLib.MathUtils.largerOrEqual(A, C)) return !0
} else if ("outerLoop"   == =  s.loopType) {

var S, w = s.loop,
_ = void 0,
M = m(l.faces);
try {

    for (M.s(); !(S = M.n()).done;) {

        var b = S.value;
        if (b.id  ! ==   r) {

            for (var P = Object.values(b.innerLoops), x = 0, E = P; x < E.length; x++) {

                var k = E[x];
                if (d.HSCore.Util.Math.isSamePolygon(k.discretePoints, w.discretePoints)) {

                    _ = b.id;
                    break
                }
        }
    if (_) break
}
}
} catch (e) {

M.e(e)
} finally {

M.f()
}
if (!_) return !1;
var H = l.getExtrusionValue(r),
T = l.getExtrusionValue(_);
if (GeLib.MathUtils.largerOrEqual(T, H)) return !0
}
return !1
}
}, {

key: "_initStrategies",
value: function() {

    p.HSApp.Util.NCustomizedFeatureModel.isNCustomizedEnv()  &&  (this._strategies.push(new f.NCustomizedLightSlot2DStrategy), this._strategies.push(new h.NCustomizedLightSlotStrategy))
}
}, {

key: "getMode",
value: function() {

    return p.HSApp.App.getApp().activeEnvironmentId
}
}])
}(p.HSApp.Cmd.Command);
C.CmdAddCustomizedLightSlot = S
}
