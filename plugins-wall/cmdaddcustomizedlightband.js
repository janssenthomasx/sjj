/**
 * Module: CmdAddCustomizedLightBand
 * Original ID: 216797
 * Exports: CmdAddCustomizedLightBand
 */

(e, t, n) => {

    "use strict";
    var i = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CmdAddCustomizedLightBand = void 0;
var o = i(n(416996)),
r = i(n(684190)),
l = i(n(999944)),
s = i(n(126007)),
c = i(n(474653)),
u = i(n(713688)),
d = i(n(690294)),
p = n(635589),
g = n(518193),
h = i(n(565274)),
f = S(n(336612)),
m = i(n(873185)),
v = S(n(815362)),
y = i(n(78591)),
A = n(67957),
C = n(149775);

function S(e, t) {

    if ("function"  ==  typeof WeakMap) var n = new WeakMap,
    i = new WeakMap;
    return (S = function(e, t) {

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

function w(e, t) {

    var n = "undefined"  !=  typeof Symbol  &&  e[Symbol.iterator]  ||  e["@@iterator"];
    if (!n) {

        if (Array.isArray(e)  ||  (n = function(e, t) {

            if (e) {

                if ("string"  ==  typeof e) return _(e, t);
                var n = {
                }.toString.call(e).slice(8, -1);
            return "Object"   == =  n  &&  e.constructor  &&  (n = e.constructor.name), "Map"   == =  n  ||  "Set"   == =  n ? Array.from(e) : "Arguments"   == =  n  ||  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? _(e, t) : void 0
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

function _(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var n = 0, i = Array(t); n < t; n++) i[n] = e[n];
    return i
}

function M(e, t, n) {

    return t = (0, c.default)(t),
    (0, s.default)(e, b() ? Reflect.construct(t, n  ||  [], (0, c.default)(e).constructor) : t.apply(e, n))
}

function b() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (b = function() {

    return !!e
})()
}
t.CmdAddCustomizedLightBand = function(e) {

    function t(e, n) {

        var i;
        return (0, r.default)(this, t),
        (i = M(this, t))._iconImg = e,
        i.duplicateLightBandParameters = n,
        i.app = void 0,
        i.preview = void 0,
        i.backgroundFaceNormal = void 0,
        i._lastHoveredEntity = void 0,
        i._miniImagePreviewCtrl = void 0,
        i._startPos = void 0,
        i._highlightCustomizedModel3d = void 0,
        i._customizedEntities = void 0,
        i._cursors = void 0,
        i._isLineSelecting = void 0,
        i._lastPreviewLightBand = void 0,
        i._lastPreviewCustomizedModel = void 0,
        i._graphicsDatasMap = void 0,
        i._ctrlPressed = void 0,
        i.backgroundNormal = void 0,
        i.lastAddLightBandEntity = void 0,
        i._strategies = void 0,
        i.data = void 0,
        i._lastMeshName = void 0,
        i._updateGraphicsDatasMap = function() {

            i._graphicsDatasMap.clear()
        },
    i.app = g.HSApp.App.getApp(),
    i._lastHoveredEntity = void 0,
    i._miniImagePreviewCtrl = null,
    i.backgroundFaceNormal = void 0,
    i._startPos = new f.Vector2,
    i._highlightCustomizedModel3d = void 0,
    i._customizedEntities = [],
    i._cursors = {

        line_cursor: "cursor: url(".concat(p.HSConstants.Resources.svgs.line_select_cursor, ") 3 10, auto;
        "),
        face_cursor: "cursor: url(".concat(p.HSConstants.Resources.svgs.face_select_cursor, ") 6 5, auto;
        ")
    },
i._isLineSelecting = !1,
i._lastPreviewLightBand = void 0,
i._lastPreviewCustomizedModel = void 0,
i._graphicsDatasMap = new Map,
i.preview = m.default.debounce(i._previewLightBand, 200),
i._ctrlPressed = !1,
i.backgroundNormal = void 0,
i._strategies = [],
i
}
return (0, d.default)(t, e),
(0, l.default)(t, [{

        key: "cancel",
        value: function() {

            this._removeLastPreviewLightBand(), this.onCleanup()
        }
}, {

key: "complete",
value: function() {

    this.onCleanup()
}
}, {

key: "onCleanup",
value: function() {

    this.preview.cancel(), this.app.selectionManager.select(this.lastAddLightBandEntity), this.destroyMiniImagePreview(), this._updateViewCursor(g.HSApp.View.CursorEnum.default), this._removeHighlight(), this._highlightCustomizedModel3d = void 0, this._customizedEntities = [];
    var e = this.app.getActive3DView().selector.picker;
    e  &&  (e.sortTolerance = 1e-5), this._isLineSelecting = !1, this._lastPreviewLightBand = void 0, this.duplicateLightBandParameters = void 0, this.lastAddLightBandEntity = void 0, this._graphicsDatasMap.clear(), this.app.transManager.signalUndoRedoStateChanged.unlisten(this._updateGraphicsDatasMap), this._strategies.forEach((function(e) {

        e.onCleanup()
    })), this._strategies.length = 0
}
}, {

key: "onExecute",
value: function() {

    var e = this;
    if (this._isInCustomizedEditEnv()) {

        this._isLineSelecting = !1, this._updateViewCursor(), this.app.selectionManager.unselectAll();
        var t = [];
        if (this.app.floorplan.forEachContent((function(e) {

            e instanceof p.HSCore.Model.CustomizedModel  &&  t.push(e)
        })), 0  ! ==   t.length) {

        var n = this.app.getActive3DView();
        t.forEach((function(t) {

            var i = n.displayList[t.id];
            i  &&  e._customizedEntities.push(i)
        }));
    var i = n.selector.picker;
    i  &&  (i.sortTolerance = .012)
}
this._setBackgroundNormal(), this.app.transManager.signalUndoRedoStateChanged.listen(this._updateGraphicsDatasMap)
}
this._initStrategies()
}
}, {

key: "onReceive",
value: function(e, n) {

    var i, a, o, r, l, s, d = w(this._strategies);
    try {

        for (d.s(); !(i = d.n()).done;) {

            var g = i.value;
            if (g.strategyIsCando()  &&  (g.isStrategyInit  ||  g.init(this._iconImg), g.onReceive(e, n))) return !0
        }
} catch (e) {

d.e(e)
} finally {

d.f()
}
switch (e) {

    case HSFPConstants.CommandMessage.Content:
    return !!n.contentType.isTypeOf(p.HSCatalog.ContentTypeEnum.CustomizedModelLightBand);
    case "mouseClick":
    return n.title = this._getTipStringByMouseData(n), this.createMiniImagePreview(n);
    case "mousemove":
    if (!n  ||  !n.entity) return !1;
    this.data = n;
    var h = n.entity,
    m = h instanceof p.HSCore.Model.CustomizedModel,
    v = !this._lastHoveredEntity  ||  h  &&  h  ! ==   this._lastHoveredEntity;
    if (n.title = this._getTipStringByMouseData(n), this._updateViewCursor(), this._isInCustomizedEditEnv()  &&  m) {

        var y = h  &&  this._graphicsDatasMap.get(h.id);
        if (y  ||  (h.instanceOf(p.HSConstants.ModelClass.CustomizedModelLightBand) ? (y = h.getUniqueParent().getGraphicsData(), this._graphicsDatasMap.set(h.id, y), this._graphicsDatasMap.set(h.getUniqueParent().id, y)) : (y = h.getGraphicsData(), this._graphicsDatasMap.set(h.id, y))), this._isLineSelecting) {

            var A = n.pickResults[0],
            C = A.viewObject;
            C  &&  C.isFaceMeshById  &&  C.isFaceMeshById(A.meshId, y.faces) ? this._highlightMesh() : this._highlightMesh(n, void 0, y.faces)
        } else {

        var S = this._getPickedFaceMeshInfo(n.pickResults, y.faces);
        this._highlightMesh(n, S.meshId, y.faces)
    }
v  &&  (this._lastHoveredEntity = h, this._lastMeshName = n.meshName)
}
return n.pickResults  &&  this.preview(this._lastHoveredEntity, this._lastMeshName, n.pickResults), this.renderMiniImagePreview(n);
case "hotkeydown":
n  &&  this._ctrlPressed  &&  (this._ctrlPressed = !1);
break;
case "keydown":
this._ctrlPressed = this._isCtrl(n.keyCode);
break;
case "keyup":
var _ = this._isCtrl(n.keyCode);
if (this._ctrlPressed  &&  _) return this._ctrlPressed = !1, this._isLineSelecting = !this._isLineSelecting, this._updateViewCursor(), this.onReceive("mousemove", this.data), !0;
break;
case "mouseover":
var M = n.entity;
return M instanceof p.HSCore.Model.CustomizedModel  &&  (!this._lastHoveredEntity  ||  M  &&  M  ! ==   this._lastHoveredEntity)  &&  (this._lastHoveredEntity = M, this.preview(n, n.mouseOver)), !0;
case "click":
var b = n.event;
if (0   == =  b.button) {

    if (this._lastHoveredEntity  &&  this._lastHoveredEntity instanceof p.HSCore.Model.CustomizedModel) return this._isLineSelecting ? this._selectCustomizedModelLine(n) : this._applyLightBandToCustomizedModel(n), !0
} else if (2   == =  b.button) return this.mgr.cancel(this), !0;
break;
case "dragStart":
n.title = this._getTipStringByMouseData(n), this.createMiniImagePreview(n);
break;
case "dragMove":
return n.title = this._getTipStringByMouseData(n), this.renderMiniImagePreview(n);
case "dragEnd":
if (new f.Vector2(n.event.screenX, n.event.screenY).distanceTo(this._startPos)  <=  50) return !1;
break;
case HSFPConstants.CommandMessage.ViewActivating:
case HSFPConstants.CommandMessage.ViewActivated:
var P, x = w(this._strategies);
try {

    for (x.s(); !(P = x.n()).done;) {

        var E = P.value;
        E.isStrategyInit  &&  E.onCleanup()
    }
} catch (e) {

x.e(e)
} finally {

x.f()
}
return !1;
default:
return (a = t, o = "onReceive", r = this, l = 3, s = (0, u.default)((0, c.default)(1 & l ? a.prototype : a), o, r), 2 & l  &&  "function"  ==  typeof s ? function(e) {

    return s.apply(r, e)
} : s)([e, n])
}
return !1
}
}, {

key: "destroyMiniImagePreview",
value: function() {

    this._miniImagePreviewCtrl  &&  (this._miniImagePreviewCtrl.destroy(), this._miniImagePreviewCtrl = null)
}
}, {

key: "createMiniImagePreview",
value: function(e) {

    return this.destroyMiniImagePreview(), this._miniImagePreviewCtrl = new MiniImagePreviewCtrl(e), this._miniImagePreviewCtrl.init(), this._startPos.set(e.event.screenX, e.event.screenY), !1
}
}, {

key: "renderMiniImagePreview",
value: function(e) {

    if (this._miniImagePreviewCtrl  ||  (e.icon  ||  (e.icon = this._iconImg), this.createMiniImagePreview(e)), this._miniImagePreviewCtrl  &&  e  &&  e.event) {

        this._miniImagePreviewCtrl.title = e.title;
        var t = e.event,
        n = this._isInCustomizedEditEnv() ? 10 : 0,
        i = {

            x: t.clientX + n,
            y: t.clientY + n
        };
    return this._miniImagePreviewCtrl.render(i), !0
}
return !1
}
}, {

key: "_removeLastPreviewLightBand",
value: function() {

    var e = this._lastPreviewLightBand,
    t = this._lastPreviewCustomizedModel;
    e  &&  t  &&  (t.removeLightBandEntity(e), this._lastPreviewLightBand = void 0, this._lastPreviewCustomizedModel = void 0)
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

key: "_isCtrl",
value: function(e) {

    return g.HSApp.Util.UserAgent.isMAC() ? e   == =  g.HSApp.Util.Keyboard.KeyCodes.CTRL  ||  e   == =  g.HSApp.Util.Keyboard.KeyCodes.MAC_WK_CMD_LEFT  ||  e   == =  g.HSApp.Util.Keyboard.KeyCodes.MAC_WK_CMD_RIGHT : e   == =  g.HSApp.Util.Keyboard.KeyCodes.CTRL
}
}, {

key: "_previewLightBand",
value: function(e, t, n) {

    if (this._isInCustomizedEditEnv()  &&  n  &&  0  ! ==   n.length) {

        var i = this.app.activeEnvironmentId;
        if (i  ! ==   HSFPConstants.Environment.CustomizedCeilingModel  &&  i  ! ==   HSFPConstants.Environment.NCustomizedCeilingModel  ||  this.backgroundFaceNormal)
        if (i  ! ==   HSFPConstants.Environment.CustomizedPlatform  &&  i  ! ==   HSFPConstants.Environment.NCustomizedPlatform  ||  this.backgroundFaceNormal) {

            if ((i   == =  HSFPConstants.Environment.CustomizedBackgroundWall  ||  i   == =  HSFPConstants.Environment.NCustomizedBackgroundWall)  &&  !this.backgroundFaceNormal  &&  e instanceof p.HSCore.Model.CustomizedBackgroundWall) {

                var a = void 0;
                if (e.sketch) {

                    var o = e._initModelParameters(),
                    r = e._getExtrudePlane(o);
                    a = r ? r.normal : void 0
                }
            if (a) this.backgroundFaceNormal = a;
            else {

                var l = e.host.getOuterLoopPolygon().map((function(e) {

                    return new f.Vector3(e.x, e.y, e.z)
                })),
            s = h.default.PolygonUtils.getPolygonNormal(l);
            this.backgroundFaceNormal = s
        }
}
} else this.backgroundFaceNormal = new f.Vector3(0, 0, 1);
else this.backgroundFaceNormal = new f.Vector3(0, 0, -1)
}
}
}, {

key: "_isInCustomizedEditEnv",
value: function() {

    return !!this.app  &&  (this.app.activeEnvironmentId   == =  HSFPConstants.Environment.CustomizedCeilingModel  ||  this.app.activeEnvironmentId   == =  HSFPConstants.Environment.CustomizedBackgroundWall  ||  this.app.activeEnvironmentId   == =  HSFPConstants.Environment.CustomizedPlatform)
}
}, {

key: "_addLightBandToCustomizedModel",
value: function(e, t, n) {

    var i = this;
    if (e) {

        var a, r = this.context.transManager;
        n  ||  (a = r.createRequest(HSFPConstants.RequestType.EditCustomizedMolding, [t])), t.webCADDocument.isDuringFastComputation = n;
        var l = e.paths,
        s = e.faceMeshInfo,
        c = e.entity3d,
        u = e.flip;
        e.preDefinedFlip  &&  (u = !0);
        var d = s.meshId,
        g = s.meshName;
        if (d  &&  g) {

            var f = c.entity,
            m = f  &&  this._graphicsDatasMap.get(f.id),
            v = m  &&  m.faces,
            A = c.getValidateMeshNormal(d, v),
            C = l,
            S = "manualAddLightBand_".concat(p.HSCore.Util.String.randomGUID()),
            _ = {

                flip: u
            };
        this.duplicateLightBandParameters  &&  Object.assign(_, this.duplicateLightBandParameters), _.backgroundFaceNormal = this.backgroundFaceNormal, delete t.webCADDocument.cachedID;
        var M, b = {

            points: l,
            validateNormal: A,
            faceMeshName: g
        },
    P = void 0;
    if (this.backgroundFaceNormal  &&  this._isLineSelecting) {

        var x = l[0].clone().sub(l[l.length - 1]).normalize();
        if (s.faceMeshNormal  &&  h.default.VectorUtils.isPerpendicular(this.backgroundFaceNormal, x)  &&  h.default.VectorUtils.isPerpendicular(this.backgroundFaceNormal, s.faceMeshNormal)) {

            var E = y.default.getDocIdByMeshName(g, t),
            k = WebCADModelAPI.getSegmentSubPath ? WebCADModelAPI.getSegmentSubPath(t.webCADDocument, l, E) : void 0;
            if (k  &&  k.size > 1) {

                var H, T = w(k.entries());
                try {

                    for (T.s(); !(H = T.n()).done;) {

                        var I = (0, o.default)(H.value, 2),
                        R = I[0],
                        F = I[1];
                        if (R  &&  R  !=  g  &&  (F  &&  h.default.VectorUtils.isNormalParallel(this.backgroundFaceNormal, F, .001))) {

                            b.faceMeshName = R, g = R, s.faceMeshNormal = F;
                            break
                        }
                }
        } catch (e) {

        T.e(e)
    } finally {

    T.f()
}
}
}
}
if (!n) {

    var L = t.getLightBandEntities(),
    D = L.concat();
    L.forEach((function(e) {

        if (i._isSameLine(e.path, C)) t.removeLightBandEntity(e);
        else if (i._containInsertPaths(e.path, C)) {

            var n = e.getParameters();
            n  &&  -1   == =  n.error ? P = e : t.removeLightBandEntity(e)
        } else if (WebCADModelAPI.canLightBandsConnect(t.webCADDocument, e.lightBandId, b)) {

        if (P) {

            var a = {

                points: e.path,
                validateNormal: e.options.validateNormals ? e.options.validateNormals : e.options.validateNormal,
                faceMeshName: e.options.faceMeshNames ? e.options.faceMeshNames : e.options.faceMeshName
            };
        t.removeLightBandEntity(e), t.removeLightBandEntity(P), D.splice(D.indexOf(e), 1), D.splice(D.indexOf(P), 1);
        var o = i._getConnectLightBandMeta(P, a, S, _),
        r = p.HSCore.Util.CustomizedModel.createCustomizedModelLightBand(o);
        t.addLightBandEntity(r), D.push(r), P = r
    } else {

    t.removeLightBandEntity(e), D.splice(D.indexOf(e), 1);
    var l = i._getConnectLightBandMeta(e, b, S, _),
    s = p.HSCore.Util.CustomizedModel.createCustomizedModelLightBand(l);
    t.addLightBandEntity(s), D.push(s), P = s
}
i.lastAddLightBandEntity = P
}
}))
}
if (!P) {

    var B = p.HSCore.Model.CustomizedModelLightBand.constructMetaData(C, _, {

        lightBandId: S,
        faceMeshName: g,
        validateNormal: A
    });
(M = p.HSCore.Util.CustomizedModel.createCustomizedModelLightBand(B)).isPreview = n, t.addLightBandEntity(M), this.lastAddLightBandEntity = M
}
return !n  &&  a  &&  r.commit(a), M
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

    return !(!e  ||  !t)  &&  (p.HSCore.Util.Math.nearlyEquals(e.x, t.x)  &&  p.HSCore.Util.Math.nearlyEquals(e.y, t.y)  &&  p.HSCore.Util.Math.nearlyEquals(e.z, t.z))
}
}, {

key: "_getConnectLightBandMeta",
value: function(e, t, n, i) {

    var a = [],
    o = [],
    r = [],
    l = void 0,
    s = void 0;
    e  &&  e.parameters  &&  e.parameters.backgroundFaceNormal  &&  (i.backgroundFaceNormal = e.parameters.backgroundFaceNormal), e  &&  e.parameters  &&  e.parameters.flip  &&  (i.flip = e.parameters.flip);
    var c = e.options,
    u = (e.profile, e.path.concat()),
    d = t.points.concat(),
    g = c.faceMeshNames ? c.faceMeshNames : c.faceMeshName,
    h = c.validateNormals ? c.validateNormals : c.validateNormal,
    m = t.faceMeshNames ? t.faceMeshNames : t.faceMeshName,
    v = t.validateNormals ? t.validateNormals : t.validateNormal;
    this._isSamePoint(u[0], d[0]) ? (d.splice(0, 1), a = d.reverse().concat(u), "string"  ==  typeof m  &&  v instanceof f.Vector3  &&  m   == =  g ? (l = m, s = v) : (o = [].concat(m).concat(g), r = [].concat(v).concat(h))) : this._isSamePoint(u[u.length - 1], d[0]) ? (d.splice(0, 1), a = u.concat(d), "string"  ==  typeof m  &&  v instanceof f.Vector3  &&  m   == =  g ? (l = m, s = v) : (o = [].concat(g).concat(m), r = [].concat(h).concat(v))) : this._isSamePoint(u[0], d[d.length - 1]) ? (d.splice(d.length - 1, 1), a = d.concat(u), "string"  ==  typeof m  &&  v instanceof f.Vector3  &&  m   == =  g ? (l = m, s = v) : (o = [].concat(m).concat(g), r = [].concat(v).concat(h))) : this._isSamePoint(u[u.length - 1], d[d.length - 1])  &&  (d.splice(d.length - 1, 1), a = u.concat(d.reverse()), "string"  ==  typeof m  &&  v instanceof f.Vector3  &&  m   == =  g ? (l = m, s = v) : (o = [].concat(g).concat(m), r = [].concat(h).concat(v)));
    var y = {

        lightBandId: n
    };
return l  &&  s ? (y.faceMeshName = l, y.validateNormal = s) : (y.faceMeshNames = o, y.validateNormals = r), p.HSCore.Model.CustomizedModelLightBand.constructMetaData(a, i, y)
}
}, {

key: "_selectCustomizedModelLine",
value: function(e) {

    var t = e.pickResults,
    n = this._lastHoveredEntity;
    this._removeLastPreviewLightBand();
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
            c.preDefinedFlip = this._needAutoFlip(s, l, a), this._addLightBandToCustomizedModel(c, this._lastHoveredEntity, !1)
        }
}
}
}
}, {

key: "_needAutoFlip",
value: function(e, t, n) {

    var i = this._lastHoveredEntity,
    a = e.meshName,
    o = e.faceMeshNormal,
    r = this._isLineSelecting ? "line" : "face",
    l = t.isOnInnerLoop,
    s = t.paths,
    c = !!this.backgroundFaceNormal,
    u = !1;
    i instanceof p.HSCore.Model.CustomizedCeilingModel  ||  i instanceof p.HSCore.Model.CustomizedBackgroundWall  ||  i instanceof p.HSCore.Model.NCustomizedCeilingModel  ||  i instanceof p.HSCore.Model.NCustomizedBackgroundWall  ||  i instanceof p.HSCore.Model.CustomizedModel  ||  (c = !1);
    var d, g = w(i.getLightSlotEntities());
    try {

        for (g.s(); !(d = g.n()).done;) {

            var f = d.value;
            if (this._containInsertPaths(f.path, s)  ||  this._isSameLine(f.path, s)) {

                c = !1;
                break
            }
    }
} catch (e) {

g.e(e)
} finally {

g.f()
}
if (i instanceof p.HSCore.Model.CustomizedModelLightSlot  &&  c  &&  this.backgroundFaceNormal  &&  l) u = !0;
else if (c  &&  this.backgroundFaceNormal) {

    var m = !1;
    if ("face"   == =  r ? m = y.default.isSelectConvexFace(a, n, s, l) : "line"   == =  r  &&  (m = y.default.isSelectLineOnConvexFace(a, n, s)), "line"   == =  r  &&  !0   == =  m) {

        var v = s[0].clone().sub(s[s.length - 1]).normalize();
        u = !(o  &&  h.default.VectorUtils.isPerpendicular(this.backgroundFaceNormal, v)  &&  h.default.VectorUtils.isPerpendicular(this.backgroundFaceNormal, o))
    } else "line"   == =  r  &&  !1   == =  m ? u = !1 : "face"   == =  r  &&  h.default.VectorUtils.isParallel(this.backgroundFaceNormal, o)  &&  (u = m)
} else l  &&  c  &&  (u = !0);
return u
}
}, {

key: "_applyLightBandToCustomizedModel",
value: function(e) {

    this._removeLastPreviewLightBand();
    var t = e.pickResults,
    n = this._lastHoveredEntity;
    if (n  &&  n.instanceOf(p.HSConstants.ModelClass.NgCustomizedModel)) {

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
                u.preDefinedFlip = this._needAutoFlip(c, l, r), this._addLightBandToCustomizedModel(u, s, !1)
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
a = w(e);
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

    var t, n = w(e);
    try {

        for (n.s(); !(t = n.n()).done;) {

            var i = t.value,
            a = i.viewObject,
            o = a  &&  a.entity;
            if (o  &&  o.instanceOf(p.HSConstants.ModelClass.NgCustomizedModel)) {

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

    var t, n = w(e);
    try {

        for (n.s(); !(t = n.n()).done;) {

            var i = t.value,
            a = i.viewObject,
            o = a  &&  a.entity;
            if (o  &&  o.instanceOf(p.HSConstants.ModelClass.NgCustomizedModel)) {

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
        c = y.default.getDocIdByMeshName(e.meshName);
        if (y.default.getDocIdByMeshName(s.meshName)  ! ==   c  &&  Math.abs(s.distance - e.distance) < p.HSCore.Util.Math.defaultTolerance  &&  a  &&  a.isFaceMeshByName  &&  !a.isFaceMeshByName(s.meshName, n)) {

            r = s;
            break
        }
}
var u = this._getPickedFaceMeshInfo(t, n),
d = void 0;
if (i  &&  (d = y.default.getFaceParallelToBackgroundFace(e.meshName, i.paths, a, this.backgroundFaceNormal)), (u = d  ||  u)  &&  u.meshName) {

    var g = n.get(u.meshName);
    if (g  &&  g.facePaths) {

        var h = p.HSCore.Util.Math.closestDistanceToPolygon3D(i.paths[0], g.facePaths[0]);
        if (!(Math.abs(h) > p.HSCore.Util.Math.defaultTolerance)  &&  r) {

            var f = y.default.getFaceParallelToBackgroundFace(r.meshName, i.paths, a, this.backgroundFaceNormal);
            if (f  &&  f.meshName) {

                var m = n.get(f.meshName),
                v = p.HSCore.Util.Math.closestDistanceToPolygon3D(i.paths[0], m.facePaths[0]);
                Math.abs(v) > p.HSCore.Util.Math.defaultTolerance  &&  (u = f)
            }
    }
}
}
return u
}
}, {

key: "_getTipStringByMouseData",
value: function(e) {

    var t;
    return this._strategies.forEach((function(n) {

        if (n.strategyIsCando()) {

            var i = n.getTipStringByMouseData(e);
            i  &&  (t = i)
        }
})), t  ||  (this._isInCustomizedEditEnv()  &&  (t = e.entity instanceof p.HSCore.Model.CustomizedModel  ||  e.entity instanceof p.HSCore.Model.CustomizedModelMolding  ||  e.entity instanceof p.HSCore.Model.CustomizedModelLightBand  ||  void 0   == =  e.entity ? this._isLineSelecting ? ResourceManager.getString("plugin_ceilingstyle_face_ctrl_press_hint_for_light_slot") : ResourceManager.getString("plugin_ceilingstyle_ctrl_press_hint_for_light_slot") : ResourceManager.getString("plugin_ceilingstyle_add_light_band_on_customized_model")), t)
}
}, {

key: "_setBackgroundNormal",
value: function() {

    var e = this.app.activeEnvironmentId;
    if (!this.backgroundNormal)
    if (e   == =  HSFPConstants.Environment.NCustomizedCeilingModel) {

        var t = new v.Vector3(0, 0, -1);
        this.backgroundNormal = t
    } else if (e   == =  HSFPConstants.Environment.NCustomizedPlatform) {

    var n = new v.Vector3(0, 0, 1);
    this.backgroundNormal = n
} else if (e   == =  HSFPConstants.Environment.NCustomizedBackgroundWall) {

var i = this.app.activeEnvironment.face.getOuterLoopPolygon().map((function(e) {

    return new f.Vector3(e.x, e.y, e.z)
})),
a = h.default.PolygonUtils.getPolygonNormal(i);
this.backgroundNormal = a
}
}
}, {

key: "_initStrategies",
value: function() {

    g.HSApp.Util.NCustomizedFeatureModel.isNCustomizedEnv()  &&  (this._strategies.push(new C.NCustomizedLightBand2DStrategy), this._strategies.push(new A.NCustomizedLightBandStrategy))
}
}, {

key: "getMode",
value: function() {

    return g.HSApp.App.getApp().activeEnvironmentId
}
}])
}(g.HSApp.Cmd.Command)
}
