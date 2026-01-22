/**
 * Module: module_544707
 * Original ID: 544707
 */

(e, t, n) => {

    "use strict";
    var a = n(283673),
    r = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = a(n(797560)),
i = a(n(420799)),
s = a(n(684190)),
l = a(n(999944)),
u = a(n(126007)),
c = a(n(474653)),
d = a(n(690294)),
p = n(635589),
f = n(518193),
g = function(e, t) {

    if ("function"  ==  typeof WeakMap) var n = new WeakMap,
    a = new WeakMap;
    return function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var o,
        i,
        s = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  r(e)  &&  "function"  !=  typeof e) return s;
    if (o = t ? a : n) {

        if (o.has(e)) return o.get(e);
        o.set(e, s)
    }
for (var l in e) "default"  ! ==   l  &&  {
}.hasOwnProperty.call(e, l)  &&  ((i = (o = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, l))  &&  (i.get  ||  i.set) ? o(s, l, i) : s[l] = e[l]);
return s
}(e, t)
}(n(815362)),
h = n(527821),
v = n(203706),
m = n(333824);

function y(e, t) {

    var n = "undefined"  !=  typeof Symbol  &&  e[Symbol.iterator]  ||  e["@@iterator"];
    if (!n) {

        if (Array.isArray(e)  ||  (n = function(e, t) {

            if (e) {

                if ("string"  ==  typeof e) return S(e, t);
                var n = {
                }.toString.call(e).slice(8, -1);
            return "Object"   == =  n  &&  e.constructor  &&  (n = e.constructor.name), "Map"   == =  n  ||  "Set"   == =  n ? Array.from(e) : "Arguments"   == =  n  ||  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? S(e, t) : void 0
        }
}(e))  ||  t  &&  e  &&  "number"  ==  typeof e.length) {

n  &&  (e = n);
var a = 0,
r = function() {
};
return {

    s: r,
    n: function() {

        return a  >=  e.length ? {

            done: !0
        } : {

        done: !1,
        value: e[a++]
    }
},
e: function(e) {

    throw e
},
f: r
}
}
throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
}
var o,
i = !0,
s = !1;
return {

    s: function() {

        n = n.call(e)
    },
n: function() {

    var e = n.next();
    return i = e.done,
    e
},
e: function(e) {

    s = !0,
    o = e
},
f: function() {

    try {

        i  ||  null  ==  n.return  ||  n.return()
    } finally {

    if (s) throw o
}
}
}
}

function S(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
    return a
}

function b(e, t) {

    var n = Object.keys(e);
    if (Object.getOwnPropertySymbols) {

        var a = Object.getOwnPropertySymbols(e);
        t  &&  (a = a.filter((function(t) {

            return Object.getOwnPropertyDescriptor(e, t).enumerable
        }))),
    n.push.apply(n, a)
}
return n
}

function _(e) {

    for (var t = 1; t < arguments.length; t++) {

        var n = null  !=  arguments[t] ? arguments[t] : {
        };
    t % 2 ? b(Object(n), !0).forEach((function(t) {

        (0, o.default)(e, t, n[t])
    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : b(Object(n)).forEach((function(t) {

    Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
}))
}
return e
}

function C(e, t, n) {

    return t = (0, c.default)(t),
    (0, u.default)(e, k() ? Reflect.construct(t, n  ||  [], (0, c.default)(e).constructor) : t.apply(e, n))
}

function k() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (k = function() {

    return !!e
})()
}
t.default = function(e) {

    function t(e, n, a) {

        var r,
        o;
        (0, s.default)(this, t),
        (o = C(this, t, [e, n])).content = void 0,
        o._moveRequest = void 0,
        o._transMgr = void 0,
        o._app = f.HSApp.App.getApp(),
        o._defaultPosition = void 0,
        o.output = void 0,
        o._replaceContents = [],
        o._currentReplaceTarget = void 0,
        o._isPlaceOpening = !1,
        o._isPasteOpening = !1,
        o.isArrowKey = !1,
        o._notCommitRquest = !1,
        o._mouseUp = !1,
        o._isSupportedRoofOpening = !1,
        o._bottomMaterial = void 0,
        o._cmdTerminate = function(e) {

            updateMouseTips(),
            o._app.cmdManager.signalCommandTerminated.unlisten(o._cmdTerminate)
        },
    o._getReplaceOpeningCondition = function(e, t) {

        return e   == =  f.HSDevice.MouseEvents.Move  &&  (null  ==  t ? void 0 : t.event)  &&  o._isPlaceOpening  &&  o._app.is3DViewActive()
    },
o.content = e,
o._transMgr = o._app.transManager;
var i = null   == =  (r = o._app.cmdManager.current)  ||  void 0   == =  r ? void 0 : r.type;
return o._isPlaceOpening = i   == =  HSFPConstants.CommandType.PlaceProduct,
o._isPasteOpening = i   == =  HSFPConstants.CommandType.DuplicateSequence,
o._bottomMaterial = a  &&  a.originSelections  &&  a.originSelections[0] instanceof p.HSCore.Model.Opening ? a.originSelections[0].bottomFaceMaterial : void 0,
o._moveRequest = o._transMgr.createRequest(HSFPConstants.RequestType.MoveOpening, [e, !!n, o._bottomMaterial, !1, o._isPlaceOpening]),
o.output = {

    content: o.content
},
o._app.selectionManager.select(e, {
}),
o._defaultPosition = n,
o._app.cmdManager.signalCommandTerminated.listen(o._cmdTerminate),
o.isArrowKey = null  ==  a ? void 0 : a.isArrowKey,
o._isSupportedRoofOpening = m.OpeningUtil.isSupportedRoofOpening(o.content),
o
}
return (0, d.default)(t, e),
(0, l.default)(t, [{

        key: "onExecute",
        value: function() {

            this._defaultPosition  &&  (this._moveRequest.receive("moveto", {

                position: this._defaultPosition,
                snap: !0
            }), this._notCommitRquest = !0, this.completeSelf()), f.HSApp.Util.Selection.hasOnlySelected(this.content)  ||  (f.HSApp.Selection.Manager.unselectAll(), f.HSApp.Selection.Manager.select(this.content, {
        })), this._getReplaceContents()
}
}, {

key: "completeSelf",
value: function() {

    var e = this;
    if (this._notCommitRquest) this._transMgr.abort(this._moveRequest), this.mgr.complete(this);
    else if (this.content instanceof p.HSCore.Model.DOpening)
    if (f.HSApp.App.getApp().cmdManager.freezeProcess(), this._currentReplaceTarget) {

        var t;
        null   == =  (t = this.content.getProxyObject())  ||  void 0   == =  t  ||  t.replaceContent(this.content, this._currentReplaceTarget).then((function() {

            f.HSApp.App.getApp().cmdManager.unfreezeProcess(), e.mgr.complete(e)
        }))
} else {

var n, a = null   == =  (n = this.content.getProxyObject())  ||  void 0   == =  n ? void 0 : n.getOpeningValue(this.content),
r = this.content.YSize,
o = 0;
this.content.host instanceof p.HSCore.Model.Wall  &&  (r = a.noFollow ? a.originSZ + a.dwze : this.content.host.width + a.dwze, o = a.dwzo);
var i = {

    x: a.sx,
    y: r,
    z: a.sz,
    callback: this.resizeCallBack.bind(this),
    posx: this.content.x,
    posy: this.content.y + o,
    posz: this.content.z
};
this._moveRequest.receive("resize", i)
}
else this.mgr.complete(this)
}
}, {

key: "resizeCallBack",
value: function() {

    this.mgr.complete(this)
}
}, {

key: "onComplete",
value: function() {

    this._moveRequest.isCommitted  ||  this._transMgr.commit(this._moveRequest);
    var e = this.content;
    if (e instanceof p.HSCore.Model.ParametricOpening  &&  !e.isSplitFace  &&  (this._isPlaceOpening  ||  this._isPasteOpening)) {

        var t = this._transMgr.createRequest(HSFPConstants.RequestType.AlignParamOpening, [e]);
        this._transMgr.commit(t)
    }(this._moveRequest  &&  this._moveRequest.hideAllSnapAuxilaries  &&  this._moveRequest.hideAllSnapAuxilaries(), this._isPlaceOpening  &&  this._moveRequest.type   == =  HSFPConstants.RequestType.MoveRoofOpening)  &&  f.HSApp.Util.EventTrack.instance().track(f.HSApp.Util.EventGroupEnum.Catalog, "add_roof_opening_event", {

    openingType: e.getClassName(),
    contentType: e.contentType.getTypeString()
})
}
}, {

key: "onCancel",
value: function() {

    var e = f.HSApp.Util.Layer.calcOverlapObject(this.content),
    t = f.HSApp.Util.Layer.findRemovedLinkedObject(e, this.content.id),
    n = f.HSApp.Util.Layer.patchOverlapObejct(new Map([].concat((0, i.default)(e), (0, i.default)(t)))),
    a = n.update,
    r = n.recover;
    a.forEach((function(e) {

        (e instanceof p.HSCore.Model.Opening  ||  e instanceof p.HSCore.Model.ParametricOpening)  &&  e.signalValidityChanged.dispatch(!0)
    })), r.forEach((function(e) {

    (e instanceof p.HSCore.Model.Opening  ||  e instanceof p.HSCore.Model.ParametricOpening)  &&  e.signalValidityChanged.dispatch(!1)
})), this._moveRequest  &&  this._moveRequest.hideAllSnapAuxilaries  &&  this._moveRequest.hideAllSnapAuxilaries(), this._transMgr.abort(this._moveRequest)
}
}, {

key: "onCleanup",
value: function() {

    p.HSCore.Util.Content.isSlabOpening(this.content)  &&  this.content.signalValidityChanged.dispatch(!this.content.host)
}
}, {

key: "isDraggable",
value: function() {

    return !!this.content  &&  !!this.content.contentType
}
}, {

key: "_getWallNicheCloseCurve",
value: function() {

    if (this.content instanceof p.HSCore.Model.Opening  &&  p.HSCore.Util.Content.isWallNiche(this.content)) {

        var e = this.content.getHost();
        if (e instanceof p.HSCore.Model.Wall)
        for (var t = new g.Vector2(this.content), n = Object.values(e.leftFaces).concat(Object.values(e.rightFaces)), a = 0; a < n.length; a++) {

            var r, o = null   == =  (r = n[a].faceInfo)  ||  void 0   == =  r ? void 0 : r.curve;
            if (o) {

                var i = o.getProjectedPtBy(t).distanceTo(t);
                if (g.MathUtil.isNearlyEqual(i, this.content.thickness / 2)) return o
            }
    }
}
}
}, {

key: "onReceive",
value: function(e, t) {

    var n = this;
    if ("newframe"   == =  e) return !1;
    var a = v.ClipTaskIntergration.getInstance();
    if (this._mouseUp  &&  e  ! ==   f.HSDevice.MouseEvents.Click) return !0;
    if (e   == =  f.HSDevice.MouseEvents.Click  ||  e   == =  f.HSDevice.MouseEvents.Up  ||  e   == =  f.HSDevice.MouseEvents.DragEnd) {

        var r;
        if (this.content instanceof p.HSCore.Model.Opening  &&  (this.content.setFlagOff(p.HSCore.Model.ContentFlagEnum.dragOn, !0), this.content.signalDragChanged.dispatch()), e   == =  f.HSDevice.MouseEvents.Up  &&  this._app.cmdManager.current.type   == =  HSFPConstants.CommandType.DuplicateSequence) return !1;
        if (this._isPasteOpening  &&  3   == =  (null  ==  t  ||  null   == =  (r = t.event)  ||  void 0   == =  r ? void 0 : r.which)) return this.mgr.cancel(this), !0;
        e  ! ==   f.HSDevice.MouseEvents.Click  &&  e  ! ==   f.HSDevice.MouseEvents.Down  &&  e  ! ==   f.HSDevice.MouseEvents.Up  ||  (this.output = {

            content: this.content,
            replaceTarget: this._currentReplaceTarget
        }, this._isSupportedRoofOpening  &&  this._handleRoofOpening(e, t)  ||  this._handleNormalOpening(e, {

        entity: this._currentReplaceTarget
    })), e   == =  f.HSDevice.MouseEvents.Up ? (this._mouseUp = !0, a.listenClipTaskSignal(), a.runClipTaskDefer((function() {

    n._mouseUp  &&  n.completeSelf()
}), a.isNeedShowUI(this.content))) : e   == =  f.HSDevice.MouseEvents.Click  &&  (this._mouseUp = !1, this.completeSelf())
} else if ("sliderdragmove"   == =  e) {

var o = t.value,
i = t.type;
if (this.content.getHost() instanceof p.HSCore.Model.NCustomizedParametricRoof) this._doMoveRoofOpeningRequest("resize", this._getTargetSize(i, o), this.content.getHost(), this.content.getHostRoofFaceId());
else if ("x"   == =  i) this._handleNormalOpening("resize", this._getTargetSize(i, o));
else if ("y"   == =  i) {

    var s = this._getWallNicheCloseCurve();
    if (this._handleNormalOpening("resize", Object.assign(this._getTargetSize(i, o), {

        ignoreValidate: void 0  ! ==   s
    })), s) {

    var l = s.getProjectedPtBy(this.content),
    u = l.subtracted(l.subtracted(this.content).normalized().multiplied(o / 2));
    this._handleNormalOpening("moveto", {

        position: u
    })
}
} else "z"   == =  i  &&  (this._handleNormalOpening("resize", this._getTargetSize(i, o)), this.content instanceof p.HSCore.Model.Opening  &&  p.HSCore.Util.Content.isSlabNiche(this.content)  &&  this._handleNormalOpening("moveto", {

position: {

    z: -o / 2
}
}));
this.content.setFlagOn(p.HSCore.Model.ContentFlagEnum.dragOn, !0)
} else if ("sliderdragend"   == =  e) a.listenClipTaskSignal(), a.runClipTaskDefer((function() {

n.completeSelf(), n.content instanceof p.HSCore.Model.Opening  &&  (n.content.setFlagOff(p.HSCore.Model.ContentFlagEnum.dragOn, !0), n.content.signalDragChanged.dispatch())
}), a.isNeedShowUI(this.content));
else if (e   == =  f.HSDevice.MouseEvents.Move  ||  e   == =  f.HSDevice.MouseEvents.DragMove) p.HSCore.Util.Content.isSlabOpening(this.content) ? this.content.signalValidityChanged.dispatch(!1) : this.content.signalValidityChanged.dispatch(!this.content.host), updateMouseTips(this._updateMouseTipsMsg(e, t), {

    x: t.event.clientX,
    y: t.event.clientY
}), this._getReplaceOpeningCondition(e, t)  &&  this._replaceDoorOrParametricopening(), this._isSupportedRoofOpening  &&  this._handleRoofOpening(e, t)  ||  this._handleNormalOpening(e, t), this.content.setFlagOn(p.HSCore.Model.ContentFlagEnum.dragOn, !0);
else if ("keydown"   == =  e) {

    if ("v"   == =  t.event.key  &&  this.content instanceof p.HSCore.Model.Door) {

        var c = this._transMgr.createRequest(HSFPConstants.RequestType.FlipOpeningRequest, [this.content]);
        this._transMgr.commit(c)
    }
if (this.isArrowKey) {

    var d = t.keyCode;
    if (37   == =  d  ||  39   == =  d) {

        var g = this._moveContent(d),
        h = g ? [g.x, g.y, g.z] : [0, 0, 0];
        this.handleKeyDown({

            x: this.content.x + h[0],
            y: this.content.y + h[1]
        })
}
}
} else if ("keyup"   == =  e) {

if (this.isArrowKey) a.listenClipTaskSignal(), a.runClipTaskDefer((function() {

    return n.handleKeyUp(t)
}), a.isNeedShowUI(this.content)), f.HSApp.Util.EventTrack.instance().track(f.HSApp.Util.EventGroupEnum.Hotkey, "movecontent_event", {

modelid: this.content.metadata.id
})
} else if ("resize"   == =  e) {

var m = t;
m  &&  (m.callback = this.resizeCallBack.bind(this)), this.content.getHost() instanceof p.HSCore.Model.NCustomizedParametricRoof ? this._doMoveRoofOpeningRequest(e, m, this.content.getHost(), this.content.getHostRoofFaceId()) : this._handleNormalOpening(e, m)
} else this.content.getHost() instanceof p.HSCore.Model.NCustomizedParametricRoof ? this._doMoveRoofOpeningRequest(e, t, this.content.getHost(), this.content.getHostRoofFaceId()) : this._handleNormalOpening(e, t);
return !0
}
}, {

key: "_handleNormalOpening",
value: function(e, t) {

    this._moveRequest  &&  this._moveRequest.type  ! ==   HSFPConstants.RequestType.MoveRoofOpening  ||  (this._moveRequest  &&  this._transMgr.commit(this._moveRequest), this._moveRequest = this._transMgr.createRequest(HSFPConstants.RequestType.MoveOpening, [this.content, !!this._defaultPosition, this._bottomMaterial, !1, this._isPlaceOpening])), this._moveRequest.receive(e, t)
}
}, {

key: "_doMoveRoofOpeningRequest",
value: function(e, t, n, a) {

    return this._moveRequest  &&  this._moveRequest.type   == =  HSFPConstants.RequestType.MoveRoofOpening  ||  (v.ClipTaskIntergration.getInstance().listenClipTaskSignal(), this._moveRequest  &&  this._transMgr.commit(this._moveRequest), this._moveRequest = this._transMgr.createRequest(HSFPConstants.RequestType.MoveRoofOpening, [this.content, n, a, this._bottomMaterial])), this._moveRequest.receive(e, _(_({
    }, t), {
}, {

newHostRoof: n,
newHostFaceTag: a
})), !0
}
}, {

key: "_handleRoofOpening",
value: function(e, t) {

    return !!t.viewType  &&  (t.viewType   == =  f.HSApp.View.Base.ViewTypeEnum.ViewType3D ? this._handleRoofOpeningIn3DView(e, t) : t.viewType   == =  f.HSApp.View.Base.ViewTypeEnum.ViewType2D  &&  f.HSApp.App.getApp().activeView.context.application.viewMode2D   == =  f.HSApp.View.ViewModeEnum.RCP  &&  this._handleRoofOpeningIn2DRCPView(e, t))
}
}, {

key: "_handleRoofOpeningIn3DView",
value: function(e, t) {

    var n, a, r, o = 1e6,
    i = function(e) {

        var t = e.viewObject.entity;
        if (e.meshName) {

            var n = e.meshName,
            a = t.getPartFaceIds();
            if (a.bottom.includes(n)) return t.getBottomFaces().find((function(e) {

                return e.tag   == =  n
            }));
        if (a.top.includes(n)) {

            var r = t.getFaceTagByMeshKey(n);
            return p.HSCore.Util.Roof.getAnotherFaceInPair(t, r)
        }
    a.side.includes(n)
}
};
if (t.pickResults  &&  t.pickResults.length > 0) {

    var s = t.pickResults[0];
    if (s.viewObject.entity instanceof p.HSCore.Model.NCustomizedParametricRoof)(a = i(s))  &&  (n = s.viewObject.entity);
    else {

        var l, u = y(t.pickResults);
        try {

            for (u.s(); !(l = u.n()).done;) {

                var c = l.value;
                if (c.viewObject.entity instanceof p.HSCore.Model.NCustomizedParametricRoof  &&  (a = i(c))) {

                    n = c.viewObject.entity;
                    break
                }
        }
} catch (e) {

u.e(e)
} finally {

u.f()
}
}
if (a  &&  t.position  &&  t.Ray) {

    var d = t.Ray.getOrigin(),
    f = t.Ray.getDirection(),
    h = new g.Vector3({

        x: d.x,
        y: -d.z,
        z: d.y
    }),
v = new g.Vector3({

    x: f.x,
    y: -f.z,
    z: f.y
}),
m = new g.Line3d(h, v, [-1e6, o]),
S = a.getSurface(),
b = g.MathAlg.CalculateIntersect.curveSurfaceAll(m, S);
b.length > 0  &&  (r = b[0].point)
}
}
if (!a  &&  t.position  &&  t.Ray) {

    var C, k = t.Ray.getOrigin(),
    P = t.Ray.getDirection(),
    w = new g.Vector3({

        x: k.x,
        y: -k.z,
        z: k.y
    }),
M = new g.Vector3({

    x: P.x,
    y: -P.z,
    z: P.y
}),
x = new g.Line3d(w, M, [-1e6, o]),
H = p.HSCore.Util.Roof.getAllRoofs(),
R = void 0,
E = p.HSCore.Util.Layer.getActiveLayer(),
T = y(H);
try {

    for (T.s(); !(C = T.n()).done;) {

        var A = C.value;
        if (p.HSCore.Util.Layer.getEntityLayer(A)   == =  E  &&  !A.isFlagOn(p.HSCore.Model.EntityFlagEnum.hidden | p.HSCore.Model.EntityFlagEnum.removed)) {

            var D, I = A.getPartFaces(),
            O = I.top,
            F = I.bottom,
            B = void 0,
            N = void 0,
            L = y(F);
            try {

                for (L.s(); !(D = L.n()).done;) {

                    var U = D.value,
                    j = U.getSurface(),
                    z = g.MathAlg.CalculateIntersect.curveSurfaceAll(x, j);
                    if (0  ! ==   z.length) {

                        var V = z[0].surfaceUV,
                        q = U.calcPolygon();
                        if (g.MathAlg.PositionJudge.ptToPolygon(new g.Vector2(V), q)   == =  g.MathAlg.PtLoopPositonType.IN) {

                            var G = w.distanceTo(z[0].point);
                            (void 0   == =  B  ||  G < B)  &&  (B = G, N = U, r = z[0].point)
                        }
                }
        }
} catch (e) {

L.e(e)
} finally {

L.f()
}
var W, K = y(O);
try {

    for (K.s(); !(W = K.n()).done;) {

        var Y = W.value,
        X = Y.getSurface(),
        Z = g.MathAlg.CalculateIntersect.curveSurfaceAll(x, X);
        if (0  ! ==   Z.length) {

            var J = Z[0].surfaceUV,
            $ = Y.calcPolygon();
            if (g.MathAlg.PositionJudge.ptToPolygon(new g.Vector2(J), $)   == =  g.MathAlg.PtLoopPositonType.IN) {

                var Q = w.distanceTo(Z[0].point);
                if (void 0   == =  B  ||  Q < B) {

                    var ee = p.HSCore.Util.Roof.getAnotherFaceInPair(A, Y.tag);
                    ee  &&  (B = Q, N = ee, r = p.HSCore.Util.Roof.getProjectedPtOnRoof(A, ee, Z[0].point, 1))
                }
        }
}
}
} catch (e) {

K.e(e)
} finally {

K.f()
}
void 0  ! ==   B  &&  (!R  ||  B < R)  &&  (R = B, a = N, n = A)
}
}
} catch (e) {

T.e(e)
} finally {

T.f()
}
}
return !(!n  ||  !a)  &&  this._doMoveRoofOpeningRequest(e, _(_({
}, t), {
}, {

pointOnRoofFace: r
}), n, a.tag)
}
}, {

key: "_handleRoofOpeningIn2DRCPView",
value: function(e, t) {

    for (var n, a, r, o = 1e6, i = f.HSApp.App.getApp(), s = Object.values(i.floorplan.scene.activeLayer.roofs), l = new g.Vector2(t.position[0], t.position[1]), u = 0, c = s; u < c.length; u++) {

        var d = c[u];
        if (!d.isFlagOn(p.HSCore.Model.EntityFlagEnum.hidden | p.HSCore.Model.EntityFlagEnum.removed)) {

            var h, v = y(d.getBottomFaces());
            try {

                for (v.s(); !(h = v.n()).done;) {

                    var m = h.value,
                    S = m.getSurface(),
                    b = new g.Line3d(new g.Vector3(l.x, l.y, 0), g.Vector3.Z(), [-1e6, o]),
                    C = g.MathAlg.CalculateIntersect.curveSurfaceAll(b, S);
                    if (0  ! ==   C.length) {

                        var k = C[0].surfaceUV,
                        P = m.calcPolygon();
                        if (g.MathAlg.PositionJudge.ptToPolygon(new g.Vector2(k), P)   == =  g.MathAlg.PtLoopPositonType.IN) {

                            n = d, a = m, r = C[0].point;
                            break
                        }
                }
        }
} catch (e) {

v.e(e)
} finally {

v.f()
}
}
}
return !(!n  ||  !a)  &&  this._doMoveRoofOpeningRequest(e, _(_({
}, t), {
}, {

pointOnRoofFace: r
}), n, a.tag)
}
}, {

key: "handleKeyDown",
value: function(e) {

    for (var t = this.context.transManager, n = [this.content], a = [], r = 0, o = n.length; r < o; r++) a.push(e);
    var i = t.createRequest(HSFPConstants.RequestType.MoveContent, [n, a]);
    t.commit(i)
}
}, {

key: "handleKeyUp",
value: function(e) {

    this._checkMoveInValid(e) ? this.mgr.cancel(this) : (this.content.build(), this.completeSelf()), this.content.dirtyGeometry()
}
}, {

key: "_checkMoveInValid",
value: function(e) {

    var t = this.content;
    return !t  ||  !p.HSCore.Util.Content.isSlabHole(t)  &&  !p.HSCore.Util.Content.isSlabNiche(t)  &&  (!(e.event  &&  e.event.ctrlKey  ||  !f.HSApp.Util.Opening.isOpening(t))  &&  f.HSApp.Util.Opening.checkPositionInvalid(t))
}
}, {

key: "_moveContent",
value: function(e) {

    var t = this.calcMoveDirection(e);
    if (!p.HSCore.Util.Math.isSamePoint3(t, {

        x: 0,
        y: 0,
        z: 0
    })) return this.getMoveParam(t, e)
}
}, {

key: "calcMoveDirection",
value: function(e) {

    var t = {

        x: 0,
        y: 0,
        z: 0
    };
return 37   == =  e  &&  (t.y  +=  1, t.x  +=  1), 39   == =  e  &&  (t.y  -=  1, t.x  -=  1), 38   == =  e  &&  (t.z  -=  1), 40   == =  e  &&  (t.z  +=  1), t
}
}, {

key: "getMoveParam",
value: function(e, t) {

    var n = this,
    a = new THREE.Vector3,
    r = this.content,
    o = this._app.floorplan.active_camera,
    i = 38   == =  t  ||  40   == =  t;
    ! function(e) {

        e.x = r.x - o.x, e.y = r.y - o.y, e.z = r.z - o.z
    }(a), a.set(a.x * e.x - a.y * e.y, a.x * e.y + a.y * e.x, a.z * e.z + a.z * e.z);
var s = n.content.host.direction,
l = a.x * s.x + a.y * s.y;
a.set(i ? 0 : l * s.x, i ? 0 : l * s.y, a.z);
return a.setLength(.01)
}
}, {

key: "_getTargetSize",
value: function(e, t) {

    if (this.content instanceof p.HSCore.Model.Opening  &&  this.content.isFlagOn(p.HSCore.Model.ContentFlagEnum.ProportionsLocked)) {

        var n = t / {

            x: this.content.XSize,
            y: this.content.YSize,
            z: this.content.ZSize
        }[e],
    a = !(0, h.isYSizeFixed)(this.content),
    r = !(0, h.isZSizeFixed)(this.content);
    return {

        x: this.content.XSize * n,
        y: a ? this.content.YSize * n : void 0,
        z: r ? this.content.ZSize * n : void 0
    }
}
return {

    x: {

        x: t
    },
y: {

    y: t
},
z: {

    z: t
}
}[e]
}
}, {

key: "_getReplaceContents",
value: function() {

    var e = this,
    t = p.HSCore.Util.Layer.getEntityLayer(this.content);
    if (t  &&  this.context.app.is3DViewActive()) {

        var n = this._app.cmdManager;
        if (!n.current  ||  n.current.type   == =  HSFPConstants.CommandType.PasteSequence  ||  n.current.type   == =  HSFPConstants.CommandType.PlaceProduct  ||  n.current.type   == =  HSFPConstants.CommandType.DuplicateSequence)
        if (this.content instanceof p.HSCore.Model.Door) t.forEachOpening((function(t) {

            t instanceof p.HSCore.Model.Door  &&  t.id  ! ==   e.content.id  &&  t.isContentValid()  &&  e._replaceContents.push(t)
        }));
    else if (this.content instanceof p.HSCore.Model.Window  ||  this.content instanceof p.HSCore.Model.CornerWindow) t.forEachOpening((function(t) {

        t instanceof p.HSCore.Model.Window  &&  t.id  ! ==   e.content.id  &&  t.isContentValid()  &&  e._replaceContents.push(t)
    })), t.forEachContent((function(t) {

    t instanceof p.HSCore.Model.CornerWindow  &&  t.id  ! ==   e.content.id  &&  t.isContentValid()  &&  e._replaceContents.push(t)
}));
else {

    if (!(this.content instanceof p.HSCore.Model.DOpening)) return;
    t.forEachOpening((function(t) {

        (t instanceof p.HSCore.Model.DOpening  ||  t instanceof p.HSCore.Model.Door)  &&  t.id  ! ==   e.content.id  &&  t.isContentValid()  &&  e._replaceContents.push(t)
    })), t.forEachParametricOpening((function(t) {

    t instanceof p.HSCore.Model.ParametricDoor  &&  t.id  ! ==   e.content.id  &&  t.isContentValid()  &&  e._replaceContents.push(t)
}))
}
}
}
}, {

key: "_updateMouseTipsMsg",
value: function(e, t) {

    var n;
    return e   == =  f.HSDevice.MouseEvents.Move  &&  null  !=  t  &&  t.event  &&  this._isPlaceOpening  &&  this._app.is3DViewActive() ? (this.content instanceof p.HSCore.Model.Opening  ||  this.content instanceof p.HSCore.Model.DOpening)  &&  (this.content instanceof p.HSCore.Model.Hole  &&  !this.content.contentType.isTypeOf(HSConstants.CustomizationContentType.RoomWindow)  ||  (n = "".concat(ResourceManager.getString("mousetips_replace_window"))), this.content instanceof p.HSCore.Model.Door  &&  (n = "".concat(ResourceManager.getString("mousetips_replace_door"), ", ").concat(ResourceManager.getString("mousetips_flip_door"))), this.content.contentType.isTypeOf(HSConstants.CustomizationContentType.RoomDoor)  &&  (n = "".concat(ResourceManager.getString("mousetips_replace_door")))) : this.content instanceof p.HSCore.Model.Door  &&  (n = ResourceManager.getString("mousetips_flip_door")), n
}
}, {

key: "_replaceDoorOrParametricopening",
value: function() {

    var e = this._currentReplaceTarget;
    if (e)
    if (e instanceof p.HSCore.Model.ParametricOpening  ||  e.setFlagOff(p.HSCore.Model.ContentFlagEnum.transparent, !0), e instanceof p.HSCore.Model.CornerWindow) {

        var t = e.getWindowPockets();
        0  ! ==   t.length  &&  t.forEach((function(e) {

            e.setFlagOff(p.HSCore.Model.ContentFlagEnum.transparent)
        }))
} else if (e instanceof p.HSCore.Model.Opening) {

var n = e.getPocket();
n  &&  n.setFlagOff(p.HSCore.Model.ContentFlagEnum.transparent)
}
if (e = this._currentReplaceTarget = this.findReplaceDoorOrWindow(e))
if (e instanceof p.HSCore.Model.ParametricOpening  ||  e.setFlagOn(p.HSCore.Model.ContentFlagEnum.transparent, !0), e instanceof p.HSCore.Model.CornerWindow) {

    var a = e.getWindowPockets();
    0  ! ==   a.length  &&  a.forEach((function(e) {

        e.setFlagOn(p.HSCore.Model.ContentFlagEnum.transparent)
    }))
} else if (e instanceof p.HSCore.Model.Opening) {

var r = e.getPocket();
r  &&  r.setFlagOn(p.HSCore.Model.ContentFlagEnum.transparent)
}
}
}, {

key: "findReplaceDoorOrWindow",
value: function(e) {

    var t = this;
    if (0  ! ==   this._replaceContents.length) {

        var n, a = e  &&  e.bound;
        if (e  &&  this.content.getUniqueParent()   == =  e.getUniqueParent()  &&  a  &&  p.HSCore.Util.Collision.AABBIntersect(this.content.bound, a)) return e;
        this._replaceContents.forEach((function(e) {

            e  &&  t.content.getUniqueParent()   == =  e.getUniqueParent()  &&  e.bound  &&  p.HSCore.Util.Collision.AABBIntersect(t.content.bound, e.bound)  &&  (n = e)
        }));
    var r = this.content instanceof p.HSCore.Model.DOpening,
    o = n instanceof p.HSCore.Model.DOpening  ||  n instanceof p.HSCore.Model.Door  ||  n instanceof p.HSCore.Model.ParametricDoor;
    if (!r  ||  o) return n
}
}
}, {

key: "isInteractive",
value: function() {

    return !0
}
}, {

key: "getDescription",
value: function() {

    return this.content instanceof p.HSCore.Model.ParametricOpening ? "移动参数化门窗命令" : "移动门窗命令"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.ContentOperation
}
}, {

key: "getCurrentParams",
value: function() {

    return {

        activeSection: "contentEdit",
        activeSectionName: "移动门窗模型操作",
        clicksRatio: {

            id: this.content.seekId,
            name: this.content.displayName
        }
}
}
}])
}(f.HSApp.Cmd.Command)
}
