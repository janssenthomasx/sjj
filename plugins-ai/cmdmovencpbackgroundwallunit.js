/**
 * Module: CmdMoveNCPBackgroundWallUnit
 * Original ID: 471593
 * Exports: CmdMoveNCPBackgroundWallUnit, D
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CmdMoveNCPBackgroundWallUnit = void 0;
var o = a(n(420799)),
i = a(n(684190)),
r = a(n(999944)),
l = a(n(126007)),
s = a(n(690294)),
c = a(n(474653)),
u = a(n(713688)),
p = n(815362),
d = n(635589),
g = a(n(680089));

function f(e, t) {

    var n = "undefined"  !=  typeof Symbol  &&  e[Symbol.iterator]  ||  e["@@iterator"];
    if (!n) {

        if (Array.isArray(e)  ||  (n = function(e, t) {

            if (e) {

                if ("string"  ==  typeof e) return m(e, t);
                var n = {
                }.toString.call(e).slice(8, -1);
            return "Object"   == =  n  &&  e.constructor  &&  (n = e.constructor.name), "Map"   == =  n  ||  "Set"   == =  n ? Array.from(e) : "Arguments"   == =  n  ||  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? m(e, t) : void 0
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

function m(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
    return a
}

function h(e, t, n) {

    return t = (0, c.default)(t),
    (0, l.default)(e, y() ? Reflect.construct(t, n  ||  [], (0, c.default)(e).constructor) : t.apply(e, n))
}

function y() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (y = function() {

    return !!e
})()
}

function v(e, t, n, a) {

    var o = (0, u.default)((0, c.default)(1 & a ? e.prototype : e), t, n);
    return 2 & a  &&  "function"  ==  typeof o ? function(e) {

        return o.apply(n, e)
    } : o
}
t.CmdMoveNCPBackgroundWallUnit = function(e) {

    function t() {

        var e;
        (0, i.default)(this, t);
        for (var n = arguments.length, a = new Array(n), o = 0; o < n; o++) a[o] = arguments[o];
        return (e = h(this, t, [].concat(a))).mgr = void 0,
        e.lastSnapFaceT3ds = [],
        e.move = function(n, a) {

            if (e.content.isBuildCompleted  &&  e._app.getActive3DView().displayList[e.content.id].isLoaded()) {

                v(t, "move", e, 3)([n, a]);
                var o = HSApp.App.getApp().activeEnvironmentId   == =  HSFPConstants.Environment.NCustomizedBackgroundWall;
                if (HSApp.App.getApp().signalPropertyBarRefresh.dispatch(), e._app.is3DViewActive()) {

                    if (e.snappedEntity  &&  e.snappedEntity instanceof d.HSCore.Model.Face  &&  !(e.snappedEntity instanceof d.HSCore.Model.Ceiling  ||  e.snappedEntity instanceof d.HSCore.Model.Floor)) {

                        var i = d.HSCore.Util.Content.getHostedFace(e.content);
                        if (i  &&  i instanceof d.HSCore.Model.Face  &&  !(i instanceof d.HSCore.Model.Ceiling  ||  i instanceof d.HSCore.Model.Floor)) {

                            var r = d.HSCore.Util.SameLineFace.getSameLineConnectedFaces(i);
                            e.clearWallHighLight();
                            var l,
                            s = f(r);
                            try {

                                for (s.s(); !(l = s.n()).done;) {

                                    var c,
                                    u = l.value,
                                    p = null   == =  (c = e._app.activeView)  ||  void 0   == =  c ? void 0 : c.displayList[null  ==  u ? void 0 : u.id];
                                    p  &&  (p.drawOutline(), e.lastSnapFaceT3ds.push(p))
                                }
                        } catch (e) {

                        s.e(e)
                    } finally {

                    s.f()
                }
        }
}
} else if (o) {

var g = HSApp.App.getApp().activeEnvironment.face;
if (!(e.snappedEntity  &&  e.snappedEntity instanceof d.HSCore.Model.Face)  ||  e.snappedEntity instanceof d.HSCore.Model.Ceiling  ||  e.snappedEntity instanceof d.HSCore.Model.Floor  ||  e.snappedEntity  ! ==   g) {

    e.snappedEntity = g,
    e.content.host = g;
    var m = HSApp.Util.Face.getInLineFaceCanAddFeatureModel(g);
    if (m) {

        var h = m.faceInfo.curve,
        y = h.getStartPt(),
        C = h.getEndPt(),
        _ = -d.HSCore.Util.Math.getAngleHorizontaleCCW(y, C);
        e.content.ZRotation = e.convertAngle(_)
    }
}
}
}
},
e.handleComplete = function(t, n) {

    e.showLimitTip(t);
    for (var a = e.context.transManager, o = e._option  &&  e._option.moveMembers, i = o ? e.content.members : [e.content], r = o ? e._option.saved : [e.saved], l = [], s = function() {

        var n = i[c],
        o = n.getHost();
        if (o instanceof d.HSCore.Model.Wall  &&  n instanceof d.HSCore.Model.Opening  &&  !d.HSCore.Util.Math.isPointInPolygon(n, o.outline)) {

            var s = d.HSCore.Util.Geometry.findWallsInLine(o).find((function(e) {

                return d.HSCore.Util.Math.isPointInPolygon(n, e.outline)
            }));
        s  &&  (o = s)
    }
var u = e._targetPosition;
u = {

    x: n.x,
    y: n.y,
    z: n.z,
    rotation: n.rotation,
    XRotation: n.XRotation,
    YRotation: n.YRotation,
    host: o,
    targetFaceInfo: t
};
var p = HSApp.App.getApp().cmdManager.current,
g = p ? p.type : void 0,
f = a.createRequest(HSFPConstants.RequestType.MoveNCPBackgroundWallUnitRequest, [n, r[c], u, !0, !0, void 0, t, g]);
l.push(f)
}, c = 0; c < i.length; ++c) s();
if (l.length > 1) {

    var u = a.createRequest(d.HSConstants.RequestType.Composite, [l]);
    e._request = u
} else 1   == =  l.length  &&  (e._request = l[0]);
n ? (e._session  &&  e._session.abort(), e._app.cmdManager.current instanceof HSApp.Cmd.SequenceCommand ? a._abortSession() : a.abort(e._request), e.mgr.cancel(e)) : (a.commit(e._request), e._session  &&  e._session.commit(), e.mgr.complete(e)),
e._cleanMoveContentGizmo()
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

            if (this.content.isBuildCompleted  &&  this._app.getActive3DView().displayList[this.content.id].isLoaded()) return v(t, "_getHost", this, 3)([e])
        }
}, {

key: "_terminateCmd",
value: function(e, t) {

    if (this.isContentMoved()) {

        var n = this.getTargetFaceInfo();
        this.handleComplete(n, this._checkMoveInValid(t)), this.content.dirtyClipGeometry(), this.content.dirtyFaceMaterials(), this.content.dirtyChildModels(!0, !0, !0)
    } else {

    if ("mouseup"   == =  e) return !1;
    if ("click"   == =  e) return !0;
    this.mgr.cancel(this)
}
}
}, {

key: "_saveRestoreData",
value: function() {

    v(t, "_saveRestoreData", this, 3)([]), this.saved.targetFaceInfo = this.content.parameters.targetFaceInfo
}
}, {

key: "showLimitTip",
value: function(e) {

    HSApp.App.getApp().designMetadata.get("sizeLimitUnlock")  ||  e  &&  e.outer  &&  (this.content.isSizeInRangeByTargetFaceInfo(e)  ||  LiveHint.show(ResourceManager.getString("plugin_parametric_background_limittip"), 5e3, void 0, {

        canclose: !0,
        status: LiveHint.statusEnum.warning
    }))
}
}, {

key: "clearWallHighLight",
value: function() {

    this.lastSnapFaceT3ds  &&  Array.isArray(this.lastSnapFaceT3ds)  &&  this.lastSnapFaceT3ds.length > 0  &&  this.lastSnapFaceT3ds.forEach((function(e) {

        e.hideOutline()
    })), this.lastSnapFaceT3ds = []
}
}, {

key: "onCleanup",
value: function() {

    v(t, "onCleanup", this, 3)([]), this.clearWallHighLight()
}
}, {

key: "getTargetFaceInfo",
value: function() {

    var e = this.getTargetFaceInfoBySnapped(this.content);
    if (e.outer) {

        var t = e.outer,
        n = d.HSCore.Util.Content.getHostedFace(this.content),
        a = d.HSCore.Util.SameLineFace.getSameLineConnectedFaces(n),
        o = d.HSCore.Util.SameLineFace.getSameLineFacesBound(n, a).convert3dMatrix.toArray(),
        i = (new THREE.Matrix4).fromArray(o),
        r = (new THREE.Matrix4).getInverse(i),
        l = t.map((function(e) {

            return new THREE.Vector3(e.x, e.y, e.z).applyMatrix4(r)
        })),
    s = new p.Loop(l),
    c = this.getClipOuterByCustomizedModels(s, n, i, 0);
    return c  &&  (e.outer = c), e
}
}
}, {

key: "getClipOuterByCustomizedModels",
value: function(e, t, n, a) {

    var o = t.getMaster();
    if (o instanceof d.HSCore.Model.Wall) {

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
return d.HSCore.Util.Collision.OffsetPolygon([n], 1e-4)
},
c = r.map((function(e) {

    return s(e)[0]
})),
u = {

    operation: d.HSCore.Util.Collision.ClipType.diff,
    closed: !0
},
p = d.HSCore.Util.Collision.ClipPolygon([e.getAllPoints()], c, u),
g = d.HSCore.Util.Collision.FixPolygon(p, .01, void 0);
if (g.length) {

    var f;
    if (1   == =  g.length) f = g[0];
    else {

        var m = this._getEntityFitCenterPos(),
        h = new THREE.Vector3(m.x, m.y, m.z),
        y = (new THREE.Matrix4).getInverse(n);
        h.applyMatrix4(y), (f = g.find((function(e) {

            return d.HSCore.Util.Math.isPointInPolygon({

                x: h.x,
                y: h.y
            }, e)
    })))  ||  (f = g[0])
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

key: "_getEntityFitCenterPos",
value: function() {

    var e = new THREE.Vector3,
    t = d.HSCore.Util.Matrix3DHandler.getGlobalMatrix4(this.content);
    return e.applyMatrix4(t), e.setZ(e.z + d.HSCore.Util.Content.getAltitude(this.content) + this.content.ZSize / 2), e
}
}, {

key: "getTargetFaceInfoBySnapped",
value: function(e) {

    var t = {
    },
n = e.getSnappedInfo();
if (n  &&  Array.isArray(n)  &&  0  ! ==   n.length) {

    var a, o, i, r = f(n);
    try {

        var l, s = function() {

            var t, n = i.value,
            r = HSApp.App.getApp().floorplan.getEntityById(n.entityId);
            if ("left"   == =  n.snapPlaneType ? (t = [{

                    x: r.XSize / 2,
                    y: r.YSize / 2,
                    z: 0
                }, {

                x: r.XSize / 2 + e.XSize,
                y: r.YSize / 2,
                z: 0
            }, {

            x: r.XSize / 2 + e.XSize,
            y: r.YSize / 2,
            z: r.ZSize
        }, {

        x: r.XSize / 2,
        y: r.YSize / 2,
        z: r.ZSize
    }], o = r.YSize) : "right"   == =  n.snapPlaneType  &&  (t = [{

    x: -r.XSize / 2 - e.XSize,
    y: r.YSize / 2,
    z: 0
}, {

x: -r.XSize / 2,
y: r.YSize / 2,
z: 0
}, {

x: -r.XSize / 2,
y: r.YSize / 2,
z: r.ZSize
}, {

x: -r.XSize / 2 - e.XSize,
y: r.YSize / 2,
z: r.ZSize
}], o = r.YSize), !t) return 0;
var l = new p.Vector3(r.x, r.y, r.z),
s = p.Matrix4.makeRotateZ(-p.MathUtil.degreeToRadius(r.rotation)).applyTranslate(l),
c = [];
return t.forEach((function(e) {

    var t = new p.Vector3(e).transformed(s);
    c.push({

        x: t.x,
        y: t.y,
        z: t.z
    })
})), a = c, 1
};
for (r.s(); !(i = r.n()).done  &&  (0   == =  (l = s())  ||  1  ! ==   l););
} catch (e) {

r.e(e)
} finally {

r.f()
}
a  &&  (t.outer = a), o  &&  (t.D = o)
}
return t
}
}, {

key: "getCustomizedModelsPathOnWallFace",
value: function(e, t) {

    var n = [];
    if (e instanceof d.HSCore.Model.Face  &&  e.getMaster() instanceof d.HSCore.Model.Wall) {

        n.push.apply(n, (0, o.default)(this.getCustomizedPMData(e)));
        var a = [];
        (a = a.concat(d.HSCore.Util.Paints.getCustomizedModelFromWallFace(e, t, {

            searchChildren: !0
        }))).forEach((function(e) {

        e.paths.forEach((function(e) {

            Array.prototype.push.apply(n, e)
        }))
}))
}
return n
}
}, {

key: "getCustomizedPMData",
value: function(e) {

    var t = this,
    n = [],
    a = d.HSCore.Util.SameLineFace.getSameLineConnectedFaces(e);
    return a  &&  a.length ? (a.forEach((function(e) {

        var a, i, r = null  ! ==   (a = null   == =  (i = d.HSCore.Util.Layer.getEntityLayer(e))  ||  void 0   == =  i  ||  null   == =  (i = i.parent)  ||  void 0   == =  i ? void 0 : i.getCustomizedPms())  &&  void 0  ! ==   a ? a : [];
        if (r.length) {

            var l = d.HSCore.Doc.getDocManager().activeDocument.geometryManager.getFaceGeomInfo(e),
            s = l.matrixToLocal,
            c = l.faceInfo;
            r.forEach((function(a) {

                return a.forEachChild((function(a) {

                    if (a instanceof d.HSCore.Model.CustomizedPMInstanceModel) {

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

            var a = d.HSCore.Util.Math.getBounds(e);
            if (a  &&  (d.HSCore.Util.Math.nearlyEquals(a[2], 0, .001)  ||  d.HSCore.Util.Math.nearlyEquals(a[3], 0, .001))) return;
            var o = {

                operation: d.HSCore.Util.Collision.ClipType.inter,
                closed: !0
            },
        i = d.HSCore.Util.Collision.ClipPolygon([e], [t], o);
        i  &&  i.length > 0  &&  n.push(i[0])
    }
})), n
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.ParametricBackgroundWallUnit
}
}, {

key: "getDescription",
value: function() {

    return "移动参数化背景墙单元"
}
}])
}(g.default)
}
