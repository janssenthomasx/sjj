/**
 * Module: CmdMoveParametricBackgroundWall
 * Original ID: 979634
 * Exports: CmdMoveParametricBackgroundWall, D
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CmdMoveParametricBackgroundWall = void 0;
var o = a(n(420799)),
i = a(n(684190)),
r = a(n(999944)),
l = a(n(126007)),
s = a(n(690294)),
c = a(n(474653)),
u = a(n(713688)),
p = n(815362),
d = n(518193),
g = n(635589),
f = a(n(680089)),
m = n(203706);

function h(e, t) {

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
var a = 0,
o = function() {
};
return {

    s: o,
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
f: o
}
}
throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
}
var i,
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
    i = e
},
f: function() {

    try {

        r  ||  null  ==  n.return  ||  n.return()
    } finally {

    if (l) throw i
}
}
}
}

function y(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
    return a
}

function v(e, t, n) {

    return t = (0, c.default)(t),
    (0, l.default)(e, C() ? Reflect.construct(t, n  ||  [], (0, c.default)(e).constructor) : t.apply(e, n))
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

function _(e, t, n, a) {

    var o = (0, u.default)((0, c.default)(1 & a ? e.prototype : e), t, n);
    return 2 & a  &&  "function"  ==  typeof o ? function(e) {

        return o.apply(n, e)
    } : o
}
t.CmdMoveParametricBackgroundWall = function(e) {

    function t() {

        var e;
        (0, i.default)(this, t);
        for (var n = arguments.length, a = new Array(n), o = 0; o < n; o++) a[o] = arguments[o];
        return (e = v(this, t, [].concat(a))).mgr = void 0,
        e.lastSnapFaceT3ds = [],
        e._isRemainingSpace = !0,
        e.move = function(n, a) {

            if (e.content.isBuildCompleted  &&  e._app.getActive3DView().displayList[e.content.id].isLoaded()) {

                _(t, "move", e, 3)([n, a]);
                var o = d.HSApp.App.getApp().activeEnvironmentId   == =  HSFPConstants.Environment.NCustomizedBackgroundWall;
                if (d.HSApp.App.getApp().signalPropertyBarRefresh.dispatch(), e._app.is3DViewActive()) {

                    if (e.snappedEntity  &&  e.snappedEntity instanceof g.HSCore.Model.Face  &&  !(e.snappedEntity instanceof g.HSCore.Model.Ceiling  ||  e.snappedEntity instanceof g.HSCore.Model.Floor)) {

                        var i = g.HSCore.Util.Content.getHostedFace(e.content);
                        if (i  &&  i instanceof g.HSCore.Model.Face  &&  !(i instanceof g.HSCore.Model.Ceiling  ||  i instanceof g.HSCore.Model.Floor)) {

                            var r = d.HSApp.App.getApp().activeEnvironment.face;
                            if (o  &&  d.HSApp.Util.Face.getInLineFaceCanAddFeatureModel(i)   == =  r) return void e.clearWallHighLight();
                            var l = g.HSCore.Util.SameLineFace.getSameLineConnectedFaces(i);
                            e.clearWallHighLight();
                            var s,
                            c = h(l);
                            try {

                                for (c.s(); !(s = c.n()).done;) {

                                    var u,
                                    p = s.value,
                                    f = null   == =  (u = e._app.activeView)  ||  void 0   == =  u ? void 0 : u.displayList[null  ==  p ? void 0 : p.id];
                                    f  &&  (f.drawOutline(), e.lastSnapFaceT3ds.push(f))
                                }
                        } catch (e) {

                        c.e(e)
                    } finally {

                    c.f()
                }
        }
}
} else if (o) {

var m = d.HSApp.App.getApp().activeEnvironment.face;
if (!(e.snappedEntity  &&  e.snappedEntity instanceof g.HSCore.Model.Face)  ||  e.snappedEntity instanceof g.HSCore.Model.Ceiling  ||  e.snappedEntity instanceof g.HSCore.Model.Floor  ||  e.snappedEntity  ! ==   m) {

    e.snappedEntity = m,
    e.content.host = m;
    var y = d.HSApp.Util.Face.getInLineFaceCanAddFeatureModel(m);
    if (y) {

        var v = y.faceInfo.curve,
        C = v.getStartPt(),
        S = v.getEndPt(),
        b = -g.HSCore.Util.Math.getAngleHorizontaleCCW(C, S);
        e.content.ZRotation = e.convertAngle(b)
    }
}
}
}
},
e._isRunClipTask = !1,
e.showMessageBox = function(t, n) {

    MessageBox.create(ResourceManager.getString("bgwall_repeat_tip"), [ResourceManager.getString("cancel"), ResourceManager.getString("ceiling_repeat_tip_ok")], 1, {

        title: ResourceManager.getString("bgwall_repeat_tip_title")
    }).show((function(a) {

    if (0   == =  a) {

        e.deleteOldContents(t), e._app.signalContextualtoolRefresh.dispatch(), e._app.signalPropertyBarRefresh.dispatch(), e._isRunClipTask = !0;
        var o = m.ClipTaskIntergration.getInstance();
        o.listenClipTaskSignal(), o.runClipTaskDefer((function() {

            return e.handleComplete(n, !1)
        }), o.isNeedShowUI(e.content))
} else e._app.cmdManager.cancel()
}))
},
e.handleComplete = function(t, n) {

    var a = e._app.is2DViewActive(),
    o = e.canDoAutoFit  &&  "contentmovement"  ! ==   e._option.moveby  &&  "contentlift"  ! ==   e._option.moveby;
    if (e.content.parameters.isAutoFit)
    if (o  &&  t) e.showLimitTip(t);
    else if (!a) {

        var i,
        r = null   == =  (i = d.HSApp.App.getApp().cmdManager.current)  ||  void 0   == =  i ? void 0 : i.type;
        r  &&  r   == =  HSFPConstants.CommandType.MoveParametricBackgroundWall  &&  LiveHint.show(ResourceManager.getString("plugin_parametric_background_noFit_limittip"), 3e3, void 0, {

            canclose: !0
        })
}
for (var l = e.context.transManager, s = e._option  &&  e._option.moveMembers, c = s ? e.content.members : [e.content], u = s ? e._option.saved : [e.saved], p = [], f = function() {

    var n = c[m],
    i = n.getHost();
    if (i instanceof g.HSCore.Model.Wall  &&  n instanceof g.HSCore.Model.Opening  &&  !g.HSCore.Util.Math.isPointInPolygon(n, i.outline)) {

        var r = g.HSCore.Util.Geometry.findWallsInLine(i).find((function(e) {

            return g.HSCore.Util.Math.isPointInPolygon(n, e.outline)
        }));
    r  &&  (i = r)
}
var s = e._targetPosition;
s = {

    x: n.x,
    y: n.y,
    z: n.z,
    rotation: n.rotation,
    XRotation: n.XRotation,
    YRotation: n.YRotation,
    host: i,
    isAutoFit: n.parameters.isAutoFit,
    isScalable: n.isScalable,
    targetFaceInfo: t
};
var f = d.HSApp.App.getApp().cmdManager.current,
h = f ? f.type : void 0,
y = a,
v = l.createRequest(HSFPConstants.RequestType.MoveParamrtricBackgroundWallRequest, [n, u[m], s, o, !0, void 0, t, h, y]);
p.push(v)
}, m = 0; m < c.length; ++m) f();
if (p.length > 1) {

    var h = l.createRequest(g.HSConstants.RequestType.Composite, [p]);
    e._request = h
} else 1   == =  p.length  &&  (e._request = p[0]);
n ? (e._session  &&  e._session.abort(), e._app.cmdManager.current instanceof d.HSApp.Cmd.SequenceCommand ? l._abortSession() : l.abort(e._request), e.mgr.cancel(e)) : (o  &&  e.content.parameters.isAutoFit  &&  log.logger(HSFPConstants.LogGroupTypes.ParametricBackgroundWall).time("autofit customized parametric background"), l.commit(e._request), o  &&  e.content.parameters.isAutoFit  &&  log.logger(HSFPConstants.LogGroupTypes.ParametricBackgroundWall).timeEnd("autofit customized parametric background", !0), e._session  &&  e._session.commit(), e.mgr.complete(e)),
e._cleanMoveContentGizmo(),
e._isRunClipTask = !1,
d.HSApp.App.getApp().signalPropertyBarRefresh.dispatch()
},
e.getAllParametricModelInCurrentWall = function() {

    var t = [],
    n = e.content.host;
    return n  &&  n.forEachContent((function(e) {

        e instanceof g.HSCore.Model.NCustomizedParametricBackgroundWall  &&  t.push(e)
    })),
t
},
e.convertAngle = function(e) {

    return (e %= 360) > 180 ? e  -=  360 : e < -180  &&  (e  +=  360),
    e
},
e
}
return (0, s.default)(t, e),
(0, r.default)(t, [{

        key: "_getHost",
        value: function(e) {

            if (this.content.isBuildCompleted  &&  this._app.getActive3DView().displayList[this.content.id].isLoaded()) return _(t, "_getHost", this, 3)([e])
        }
}, {

key: "clearWallHighLight",
value: function() {

    this.lastSnapFaceT3ds  &&  Array.isArray(this.lastSnapFaceT3ds)  &&  this.lastSnapFaceT3ds.length > 0  &&  this.lastSnapFaceT3ds.forEach((function(e) {

        e.hideOutline()
    })), this.lastSnapFaceT3ds = []
}
}, {

key: "allowToPlace",
value: function(e) {

    var t = e.getHost();
    if (t instanceof g.HSCore.Model.Face) {

        var n = t.getMaster();
        if (n  &&  !g.HSCore.Util.Wall.isArcWall(n)) return !0
    }
return !1
}
}, {

key: "onCleanup",
value: function() {

    _(t, "onCleanup", this, 3)([]), this.clearWallHighLight()
}
}, {

key: "onReceive",
value: function(e, n) {

    return !(!this._isRunClipTask  ||  !["mouseup", "click", "dragend"].includes(e))  ||  _(t, "onReceive", this, 3)([e, n])
}
}, {

key: "_terminateCmd",
value: function(e, t) {

    var n = this;
    if (this.isContentMoved()) {

        if (!this.allowToPlace(this.content)) return this.dragByMouseMove = !0, this._showInvalidContentPositionLivehint(this.content), !1;
        var a = [],
        o = this.getTargetFaceInfo();
        if (this._isRemainingSpace) {

            var i = this.content.host,
            r = null  ==  o ? void 0 : o.targetFaceId;
            if (r  &&  i  &&  i instanceof g.HSCore.Model.Face  &&  !(i instanceof g.HSCore.Model.Ceiling  ||  i instanceof g.HSCore.Model.Floor)) Object.values(i.contents).filter((function(e) {

                return e instanceof g.HSCore.Model.NCustomizedParametricBackgroundWall  &&  e  ! ==   n.content
            })).forEach((function(e) {

            var t;
            (null   == =  (t = e.parameters)  ||  void 0   == =  t  ||  null   == =  (t = t.targetFaceInfo)  ||  void 0   == =  t ? void 0 : t.targetFaceId)   == =  r  &&  a.push(e)
        }))
} else this.setSameTypeOverlap(a);
if (a.length > 0  &&  !["7834cea4-2129-46d3-b49e-f5815639a1ec", "88b5b030-2175-473e-9378-06a4ff0e8634", "683c2d3a-c278-443f-9d0a-685dbe7b0140", "11617606-6420-48ca-9e5b-4eae90d8d68c", "b75d1dad-c66f-44fa-ae29-027458d0f876"].includes(this.content.metadata.seekId)) {

    var l, s = a[0].getTargetFaceInfoBySize();
    this.showMessageBox(a, {

        outer: a[0].parameters.isAutoFit ? null   == =  (l = a[0].parameters)  ||  void 0   == =  l  ||  null   == =  (l = l.targetFaceInfo)  ||  void 0   == =  l ? void 0 : l.outer : s.newOuter,
        holes: null  !=  o  &&  o.holes ? o.holes : [],
        targetFaceId: null  ==  o ? void 0 : o.targetFaceId
    })
} else {

this._isRunClipTask = !0;
var c = m.ClipTaskIntergration.getInstance();
c.listenClipTaskSignal(), c.runClipTaskDefer((function() {

    return n.handleComplete(o, n._checkMoveInValid(t))
}), c.isNeedShowUI(this.content))
}
} else {

if ("mouseup"   == =  e) return !1;
if ("click"   == =  e) return !0;
this.mgr.cancel(this)
}
}
}, {

key: "setSameTypeOverlap",
value: function(e) {

    var t = this,
    n = this.content.host;
    if (n) {

        var a = g.HSCore.Util.SameLineFace.getSameLineConnectedFaces(n),
        o = g.HSCore.Util.SameLineFace.getSameLineFacesBound(n, a).convert3dMatrix.toArray(),
        i = (new THREE.Matrix4).fromArray(o),
        r = this._getEntityFitCenterPos(),
        l = new THREE.Vector3(r.x, r.y, r.z),
        s = (new THREE.Matrix4).getInverse(i);
        if (l.applyMatrix4(s), n  &&  n instanceof g.HSCore.Model.Face  &&  !(n instanceof g.HSCore.Model.Ceiling  ||  n instanceof g.HSCore.Model.Floor)) {

            var c = Object.values(n.contents).filter((function(e) {

                return e instanceof g.HSCore.Model.NCustomizedParametricBackgroundWall  &&  e  ! ==   t.content
            }));
        c.length > 0  &&  (1   == =  c.length ? e.push(c[0]) : c.forEach((function(t) {

            var n = t.getTargetFaceInfoBySize().newOuter.map((function(e) {

                var t = new THREE.Vector3(e.x, e.y, e.z);
                return t.applyMatrix4(s), {

                    x: t.x,
                    y: t.y
                }
        }));
    g.HSCore.Util.Math.isPointInPolygon({

        x: l.x,
        y: l.y
    }, n)  &&  e.push(t)
})))
}
}
}
}, {

key: "getLoopByEntity",
value: function(e) {

    var t = g.HSCore.Util.Content.getHostedFace(e),
    n = g.HSCore.Util.SameLineFace.getSameLineConnectedFaces(t),
    a = g.HSCore.Util.SameLineFace.getSameLineFacesBound(t, n).convert3dMatrix.toArray(),
    o = (new p.Matrix4).fromArray(a),
    i = e.XSize,
    r = e.ZSize,
    l = [new p.Vector3(-i / 2, 0, 0), new p.Vector3(i / 2, 0, 0), new p.Vector3(i / 2, 0, r), new p.Vector3(-i / 2, 0, r)],
    s = new p.Vector3,
    c = new p.Vector3(e.x, e.y, e.z),
    u = THREE.Math.degToRad(e.rotation  ||  0),
    d = l.map((function(e) {

        return e.rotate(s, {

            x: 0,
            y: 0,
            z: 1
        }, -u), e.add(c), e.transform(o.inversed()), {

        x: e.x,
        y: e.y
    }
}));
return new p.Loop(d)
}
}, {

key: "_saveRestoreData",
value: function() {

    _(t, "_saveRestoreData", this, 3)([]), this.saved.targetFaceInfo = this.content.parameters.targetFaceInfo, this.saved.isAutoFit = this.content.parameters.isAutoFit, this.saved.isScalable = this.content.isScalable
}
}, {

key: "getNCustomizedBackgroundWallByHost",
value: function(e) {

    var t, n = e,
    a = g.HSCore.Util.Content.getHostedFace(this.content),
    o = d.HSApp.Util.Face.getInLineFaceCanAddFeatureModel(a);
    o  &&  (n = o.getMaster());
    var i, r = g.HSCore.Doc.getDocManager().geometryManager.getFaceGeomInfo(a),
    l = null   == =  (t = p.Plane.makePlaneByPoints(r.faceGeomPath))  ||  void 0   == =  t ? void 0 : t.getNorm();
    return n.forEachContent((function(e) {

        if (e instanceof g.HSCore.Model.NCustomizedBackgroundWall) {

            var t = e.breps[0].getFaces()[0].getSurface().getNorm();
            l  &&  t.equals(l)  &&  (i = e)
        }
})), i
}
}, {

key: "getTargetFaceInfo",
value: function() {

    var e = {
    },
t = this.content.getHost();
if (t  &&  t instanceof g.HSCore.Model.Face  &&  !(t instanceof g.HSCore.Model.Floor)  &&  !(t instanceof g.HSCore.Model.Ceiling)) {

    var n = t.getMaster(),
    a = this.getNCustomizedBackgroundWallByHost(n);
    if (!a) return this._getTargetFaceInfoByHostFace(t);
    var o = a.sketch.faces,
    i = this._getEntityFitCenterPos(),
    r = g.HSCore.Util.Layer.getEntityBaseHeight(this.content),
    l = a.sketch.convert3dMatrix.toArray(),
    s = (new p.Matrix4).fromArray(l),
    c = new p.Vector3(i.x, i.y, i.z - r);
    c.transform(s.inversed());
    var u = o.find((function(e) {

        return g.HSCore.Util.Curve2d.isPointInsideFace2d(c, e)
    })),
d = null  ==  u ? void 0 : u.id;
if (d) {

    var f = o.find((function(e) {

        return e.id   == =  d
    })),
m = a.sketch.getExtrusionValue(d);
if (a.sketch.faces.length > 1) {

    var h = f.outerLoop.getDiscretePoints().map((function(e) {

        return {

            x: e.x,
            y: e.y,
            z: m
        }
})),
y = [];
return h.forEach((function(e) {

    var t = new p.Vector3(e.x, e.y, e.z);
    t.transform(s), y.push({

        x: t.x,
        y: t.y,
        z: t.z
    })
})), e.targetFaceId = d, e.outer = y, e.holes = [], e
}
return this._getTargetFaceInfoByHostFace(t, m)
}
}
}
}, {

key: "_getTargetFaceInfoByHostFace",
value: function(e, t) {

    var n = {
    },
a = t  ||  0,
o = g.HSCore.Util.SameLineFace.getSameLineConnectedFaces(e),
i = g.HSCore.Util.SameLineFace.getSameLineFacesBound(e, o),
r = i.outer,
l = i.holes,
s = i.convert3dMatrix.toArray(),
c = (new THREE.Matrix4).fromArray(s),
u = new p.Loop(r),
d = l.map((function(e) {

    return new p.Loop(e)
})),
f = this.clipCurve2dPaths(u, d).getLoops(),
m = f[0],
h = f.slice(1, f.length),
y = m.getAllCurves().map((function(e) {

    var t = e.getStartPt(),
    n = new THREE.Vector3(t.x, t.y, a);
    return n.applyMatrix4(c), {

        x: n.x,
        y: n.y,
        z: n.z
    }
})),
v = h.map((function(e) {

    return e.getAllCurves().map((function(e) {

        var t = e.getStartPt(),
        n = new THREE.Vector3(t.x, t.y, a);
        return n.applyMatrix4(c), {

            x: n.x,
            y: n.y,
            z: n.z
        }
}))
})),
C = this.getClipOuterByCustomizedModels(m, e, c, a);
C ? y = C : this._isRemainingSpace = !1, n.outer = y, n.holes = v, this.handleTargetFaceInfoBySnapped(this.content, n, c);
var _ = n.outer,
S = (new THREE.Matrix4).getInverse(c),
b = _.map((function(e) {

    return new THREE.Vector3(e.x, e.y, e.z).applyMatrix4(S)
})),
M = new p.Loop(b),
P = this.getClipOuterByCustomizedModels(M, e, c, a);
return P ? n.outer = P : this._isRemainingSpace = !1, n
}
}, {

key: "getClipOuterByCustomizedModels",
value: function(e, t, n, a) {

    var o = t.getMaster();
    if (o instanceof g.HSCore.Model.Wall) {

        var i = o.getFaceType(t),
        r = this.getCustomizedModelsPathOnWallFace(t, i);
        if (r  &&  r.length) {

            var l = function(e, t) {

                return t = t  ||  1e-6, Math.round(e / t) * t
            },
        s = function(e, t) {

            var n = e.map((function(e) {

                return function(e, t) {

                    var n = e.x,
                    a = e.y;
                    return {

                        x: n = l(n, t),
                        y: a = l(a, t)
                    }
            }(e, t)
    }));
return g.HSCore.Util.Collision.OffsetPolygon([n], 1e-4)
},
c = r.map((function(e) {

    return s(e)[0]
})),
u = {

    operation: g.HSCore.Util.Collision.ClipType.diff,
    closed: !0
},
p = g.HSCore.Util.Collision.ClipPolygon([e.getAllPoints()], c, u),
d = g.HSCore.Util.Collision.FixPolygon(p, .01, void 0);
if (d.length) {

    var f;
    if (1   == =  d.length) f = d[0];
    else {

        var m = this._getEntityFitCenterPos(),
        h = new THREE.Vector3(m.x, m.y, m.z),
        y = (new THREE.Matrix4).getInverse(n);
        h.applyMatrix4(y), (f = d.find((function(e) {

            return g.HSCore.Util.Math.isPointInPolygon({

                x: h.x,
                y: h.y
            }, e)
    })))  ||  (f = d[0])
}
return f.map((function(e) {

    var t = new THREE.Vector3(e.x, e.y, a);
    return t.applyMatrix4(n), {

        x: t.x,
        y: t.y,
        z: t.z
    }
}))
}
}
}
}
}, {

key: "handleTargetFaceInfoBySnapped",
value: function(e, t, n) {

    var a = e.getSnappedInfo();
    if (a  &&  Array.isArray(a)  &&  0  ! ==   a.length) {

        var o, i, r, l = e.parameters.range,
        s = h(a);
        try {

            var c, u = function() {

                var e, t = r.value,
                n = d.HSApp.App.getApp().floorplan.getEntityById(t.entityId);
                if ("left"   == =  t.snapPlaneType ? (e = [{

                        x: n.XSize / 2,
                        y: n.YSize / 2,
                        z: 0
                    }, {

                    x: n.XSize / 2 + l.W[1] / 1e3,
                    y: n.YSize / 2,
                    z: 0
                }, {

                x: n.XSize / 2 + l.W[1] / 1e3,
                y: n.YSize / 2,
                z: n.ZSize
            }, {

            x: n.XSize / 2,
            y: n.YSize / 2,
            z: n.ZSize
        }], i = n.YSize) : "right"   == =  t.snapPlaneType  &&  (e = [{

        x: -n.XSize / 2 - l.W[1] / 1e3,
        y: n.YSize / 2,
        z: 0
    }, {

    x: -n.XSize / 2,
    y: n.YSize / 2,
    z: 0
}, {

x: -n.XSize / 2,
y: n.YSize / 2,
z: n.ZSize
}, {

x: -n.XSize / 2 - l.W[1] / 1e3,
y: n.YSize / 2,
z: n.ZSize
}], i = n.YSize), !e) return 0;
var a = new p.Vector3(n.x, n.y, n.z),
s = p.Matrix4.makeRotateZ(-p.MathUtil.degreeToRadius(n.rotation)).applyTranslate(a),
c = [];
return e.forEach((function(e) {

    var t = new p.Vector3(e).transformed(s);
    c.push({

        x: t.x,
        y: t.y,
        z: t.z
    })
})), o = c, 1
};
for (s.s(); !(r = s.n()).done  &&  (0   == =  (c = u())  ||  1  ! ==   c););
} catch (e) {

s.e(e)
} finally {

s.f()
}
if (o) {

    var g = o.map((function(e) {

        var t = new THREE.Vector3(e.x, e.y, e.z);
        return t.applyMatrix4((new THREE.Matrix4).getInverse(n)), {

            x: t.x,
            y: t.y
        }
})),
f = new p.Loop(g),
m = t.outer.map((function(e) {

    var t = new THREE.Vector3(e.x, e.y, e.z);
    return t.applyMatrix4((new THREE.Matrix4).getInverse(n)), {

        x: t.x,
        y: t.y
    }
})),
y = new p.Loop(m),
v = p.MathAlg.BoolOperate2d.intersect([f, y]);
if (v.calcArea() > 1e-10  &&  v.getLoops()[0]) {

    var C = v.getLoops()[0].getAllPoints().map((function(e) {

        var t = new THREE.Vector3(e.x, e.y, 0);
        return t.applyMatrix4(n), {

            x: t.x,
            y: t.y,
            z: t.z
        }
}));
t.outer = C
} else t.outer = o
}
i  &&  (t.D = i)
}
}
}, {

key: "getCustomizedModelsPathOnWallFace",
value: function(e, t) {

    var n = this,
    a = g.HSCore.Util.SameLineFace.getSameLineConnectedFaces(e),
    i = g.HSCore.Util.SameLineFace.getSameLineFacesBound(e, a).convert3dMatrix.toArray(),
    r = (new p.Matrix4).fromArray(i),
    l = [];
    if (e instanceof g.HSCore.Model.Face  &&  e.getMaster() instanceof g.HSCore.Model.Wall) {

        l.push.apply(l, (0, o.default)(this.getCustomizedPMData(e)));
        var s = [];
        s = s.concat(g.HSCore.Util.Paints.getCustomizedModelFromWallFace(e, t, {

            searchChildren: !0
        }));
    var c = g.HSCore.Util.Layer.getEntityLayer(e);
    c  &&  c.forEachContent((function(t) {

        if ((t instanceof g.HSCore.Model.NCPBackgroundWallUnit  ||  t instanceof g.HSCore.Model.NCustomizedParametricBackgroundWall)  &&  t.host   == =  e  &&  t  ! ==   n.content) {

            var a = t.XSize,
            o = t.ZSize,
            i = [new p.Vector3(-a / 2, 0, 0), new p.Vector3(a / 2, 0, 0), new p.Vector3(a / 2, 0, o), new p.Vector3(-a / 2, 0, o)],
            l = new p.Vector3,
            c = new p.Vector3(t.x, t.y, t.z),
            u = THREE.Math.degToRad(t.rotation  ||  0),
            d = i.map((function(e) {

                return e.rotate(l, {

                    x: 0,
                    y: 0,
                    z: 1
                }, -u), e.add(c), e.transform(r.inversed()), {

                x: e.x,
                y: e.y
            }
    }));
s.push({

    paths: [
        [d]
    ]
})
}
})), s.forEach((function(e) {

e.paths.forEach((function(e) {

    Array.prototype.push.apply(l, e)
}))
}))
}
return l
}
}, {

key: "getCustomizedPMData",
value: function(e) {

    var t = this,
    n = [],
    a = g.HSCore.Util.SameLineFace.getSameLineConnectedFaces(e);
    return a  &&  a.length ? (a.forEach((function(e) {

        var a, i, r = null  ! ==   (a = null   == =  (i = g.HSCore.Util.Layer.getEntityLayer(e))  ||  void 0   == =  i  ||  null   == =  (i = i.parent)  ||  void 0   == =  i ? void 0 : i.getCustomizedPms())  &&  void 0  ! ==   a ? a : [];
        if (r.length) {

            var l = g.HSCore.Doc.getDocManager().activeDocument.geometryManager.getFaceGeomInfo(e),
            s = l.matrixToLocal,
            c = l.faceInfo;
            r.forEach((function(a) {

                return a.forEachChild((function(a) {

                    if (a instanceof g.HSCore.Model.CustomizedPMInstanceModel) {

                        var i = a.getPathsCoplanarWithFace(e).map((function(e) {

                            return e.map((function(e) {

                                return (new THREE.Vector3).copy(e).applyMatrix4(s)
                            }))
                    }));
                i.length  &&  (i = t.getClipPaths(i, c.outer)), i.length  &&  n.push.apply(n, (0, o.default)(i))
            }
    }))
}))
}
})), n) : n
}
}, {

key: "getClipPaths",
value: function(e, t) {

    if (!e) return [];
    var n = [];
    return e.forEach((function(e) {

        if (e.length < 3  ||  !t) n.push(e);
        else {

            var a = g.HSCore.Util.Math.getBounds(e);
            if (a  &&  (g.HSCore.Util.Math.nearlyEquals(a[2], 0, .001)  ||  g.HSCore.Util.Math.nearlyEquals(a[3], 0, .001))) return;
            var o = {

                operation: g.HSCore.Util.Collision.ClipType.inter,
                closed: !0
            },
        i = g.HSCore.Util.Collision.ClipPolygon([e], [t], o);
        i  &&  i.length > 0  &&  n.push(i[0])
    }
})), n
}
}, {

key: "clipCurve2dPaths",
value: function(e, t) {

    var n = new p.Polygon;
    [e].concat((0, o.default)(t)).forEach((function(e) {

        return n.addLoop(e, !1)
    }));
var a = n.clone();
if (n.getLoops().length > 1  &&  n.getAllCurves().every((function(e) {

    return e.isLine2d()
}))) {

var i = n.clone(),
r = .001,
l = p.MathAlg.PolygonOffset.execute(i, r);
if (l = p.MathAlg.PolygonOffset.execute(l.offsetPolygon, -r), l = p.MathAlg.PolygonOffset.execute(l.offsetPolygon, -r), (l = p.MathAlg.PolygonOffset.execute(l.offsetPolygon, r)).offsetPolygon.getLoops().length < a.getLoops().length) return l.offsetPolygon
}
return a
}
}, {

key: "_getEntityFitCenterPos",
value: function() {

    var e = new THREE.Vector3,
    t = g.HSCore.Util.Matrix3DHandler.getGlobalMatrix4(this.content);
    return e.applyMatrix4(t), e.setZ(e.z + g.HSCore.Util.Content.getAltitude(this.content) + this.content.ZSize / 2), e
}
}, {

key: "showLimitTip",
value: function(e) {

    d.HSApp.App.getApp().designMetadata.get("sizeLimitUnlock")  ||  e  &&  e.outer  &&  (this.content.isSizeInRangeByTargetFaceInfo(e)  ||  LiveHint.show(ResourceManager.getString("plugin_parametric_background_limittip"), 5e3, void 0, {

        canclose: !0,
        status: LiveHint.statusEnum.warning
    }))
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.ParametricBackgroundWall
}
}, {

key: "getDescription",
value: function() {

    return "移动参数化背景墙"
}
}])
}(f.default)
}
