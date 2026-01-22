/**
 * Module: WallFaceAssemblyUtil
 * Original ID: 944200
 * Exports: WallFaceAssemblyUtil
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.WallFaceAssemblyUtil = void 0;
var a = i(n(420799)),
o = i(n(684190)),
r = i(n(999944)),
l = n(815362),
s = n(518193),
c = n(635589);
t.WallFaceAssemblyUtil = function() {

    function e() {

        (0, o.default)(this, e)
    }
return (0, r.default)(e, null, [{

        key: "getTargetContents",
        value: function(e, t, n) {

            var i = function(e, t) {

                var n = {

                    x: e.x,
                    y: e.y,
                    z: e instanceof c.HSCore.Model.ParametricOpening ? e.getHoleZ() : e.z
                };
            return h.getProjectedPtBy(n).transformed(r).distanceTo(t)
        },
    a = new l.Box3,
    o = new l.Box3,
    r = (new c.HSCore.Model.WallFaceAssemblyDecorator).getFaceLocalCoordinate(e[0]).getWorldToLocalMatrix();
    t.forEach((function(e) {

        a.union(e.getBoundingBox()), o.union(e.transformed(r).getBoundingBox())
    }));
var s = new l.Box3([new l.Vector3(a.min.x, a.min.y, 0), a.max]),
u = function(e) {

    var t = {

        x: e.x,
        y: e.y,
        z: e instanceof c.HSCore.Model.ParametricOpening ? e.getHoleZ() : e.z
    },
n = h.getProjectedPtBy(t);
return s.containsPoint(n)
},
d = [],
p = [],
g = [],
h = e[0].surfaceObj.surface;
e.forEach((function(e) {

    d.xPushCollection(Object.values(e.contents).filter((function(e) {

        return e instanceof c.HSCore.Model.NCPBackgroundWallBase  &&  u(e)
    }))), p.xPushCollection(Array.from(e.parametricOpenings.values()).filter(u)), g.xPushCollection(Object.values(e.openings).filter(u))
}));
var f = new Set,
m = new Set;
g.forEach((function(e) {

    e instanceof c.HSCore.Model.Door ? f.add(e) : e instanceof c.HSCore.Model.Window  &&  m.add(e)
}));
var v = ["corner window", "corner bay window"];
p.forEach((function(e) {

    e instanceof c.HSCore.Model.ParametricDoor ? f.add(e) : e.contentType.isTypeOf(v)  ||  m.add(e)
}));
var y = o.min,
A = n  ||  function(e, t) {

    return i(e, y) - i(t, y)
},
C = Array.from(f).sort(A),
S = Array.from(m).sort(A);
return {

    ncpBgWalls: Array.from(new Set(d)),
    doors: C,
    windows: S
}
}
}, {

key: "getToTargetFaceMatrix4",
value: function(e, t, n) {

    var i = arguments.length > 3  &&  void 0  ! ==   arguments[3]  &&  arguments[3],
    a = e.originalSpaceXLength,
    o = e.originalSpaceYLength,
    r = e.originalSpaceZLength,
    s = e.xSize,
    u = l.Vector3.O(),
    d = new l.Vector3({

        x: a,
        y: o,
        z: r
    }),
p = new l.Box3([u, d]),
g = (new c.HSCore.Model.WallFaceAssemblyDecorator).getFaceLocalCoordinate(t),
h = g.getLocalToWorldMatrix(),
f = g.getWorldToLocalMatrix(),
m = new l.Box3;
n.forEach((function(e) {

    return m.union(e.transformed(f).getBoundingBox())
}));
var v = new l.Matrix4,
y = p.getCenter(),
A = m.getCenter(),
C = A.subtracted(y);
v.applyTranslate(C);
var S = p.translate(C),
w = function(e) {

    var t = e.getSize();
    if (c.HSCore.Util.Math.nearlyEquals(t.x, 0)) return l.Vector3.X();
    if (c.HSCore.Util.Math.nearlyEquals(t.y, 0)) return l.Vector3.Y();
    if (c.HSCore.Util.Math.nearlyEquals(t.z, 0)) return l.Vector3.Z();
    var n = e.getCornerPts(),
    i = l.Plane.makePlaneByTreePoints(n[0], n[1], n[2]);
    return i.getNormAtPoint(i.getProjectedPtBy(e.getCenter()))
},
_ = w(S),
M = w(m),
b = M.cross(_),
P = _.angleTo(M, b);
v.applyRotate(A, b, P);
var x = S.min.rotated(A, b, P),
E = S.max.rotated(A, b, P).subtracted(x),
k = m.getSize(),
H = c.HSCore.Util.Math.nearlyEquals(E.x, 0),
T = H ? 1 : k.x / E.x;
if (i  &&  !H) {

    var I = s * T,
    R = e.maxXSize,
    F = e.minXSize;
    I > R ? T = R / s : I < F  &&  (T = F / s)
}
var L = c.HSCore.Util.Math.nearlyEquals(E.y, 0) ? 1 : k.y / E.y,
D = c.HSCore.Util.Math.nearlyEquals(E.z, 0) ? 1 : k.z / E.z;
return v.applyScale(A, {

    x: T,
    y: L,
    z: D
}), v.preMultiply(h)
}
}, {

key: "getFacesVaildAreaOuter",
value: function(t, n, i) {

    var a = c.HSCore.Util.SameLineFace.getSameLineFacesBound(t, n),
    o = a.outer,
    r = a.convert3dMatrix.toArray(),
    s = (new l.Matrix4).fromArray(r),
    u = s.inversed(),
    d = e.getCustomizedModelsPathOnWallFace(t, n, u).map((function(e) {

        return new l.Loop(e)
    })),
p = [],
g = c.HSCore.Util.Layer.getEntityLayer(t);
g  &&  g.forEachWallFaceAssembly((function(e) {

    return n.includes(e.wallFace)  &&  p.push(e)
}));
var h = t.surfaceObj.surface;
p.forEach((function(e) {

    var t = e.bound,
    n = t.getMin(),
    i = t.getMax(),
    a = new l.Box3([new l.Vector3(n.x, n.y, e.z), new l.Vector3(i.x, i.y, e.z + e.zSize)]),
    o = h.getProjectedPtBy(a.min).transform(u),
    r = h.getProjectedPtBy(a.max).transform(u);
    d.push(l.Loop.createByRectangle(o, r))
}));
var f, m = new l.Loop(o),
v = l.MathAlg.BoolOperate2d.polygonExDifference([m], d, 1e-6),
y = 0;
if (i) {

    var A = new l.Vector2(new l.Vector3(i).transform(u));
    v.forEach((function(e) {

        e.loops.forEach((function(e) {

            if (l.MathAlg.PositionJudge.ptToLoop(A, e, 1e-6).type  ! ==   l.MathAlg.PtLoopPositonType.OUT) {

                var t = e.calcArea();
                t > y  &&  (y = t, f = e)
            }
    }))
}))
}
if (f  ||  v.forEach((function(e) {

    e.loops.forEach((function(e) {

        var t = e.calcArea();
        t > y  &&  (y = t, f = e)
    }))
})), f) {

var C = f.copyAllCurves(),
S = l.Plane.XOY();
return C.map((function(e) {

    return S.getCurve3d(e).transformed(s)
}))
}
return []
}
}, {

key: "getCustomizedModelsPathOnWallFace",
value: function(t, n, i) {

    var a = c.HSCore.Util.Face.getFaceType(t),
    o = e.getCustomizedPMDataPaths(n),
    r = [];
    r = r.concat(c.HSCore.Util.Paints.getCustomizedModelFromWallFace(t, a, {

        searchChildren: !0
    }));
var s = c.HSCore.Util.Layer.getEntityLayer(t);
return s  &&  s.forEachContent((function(e) {

    if ((e instanceof c.HSCore.Model.NCPBackgroundWallUnit  ||  e instanceof c.HSCore.Model.NCustomizedParametricBackgroundWall)  &&  !(new c.HSCore.Model.WallFaceAssemblyDecorator).getWallFaceAssemblyParent(e)  &&  n.includes(e.host)) {

        var t = e.XSize,
        a = e.ZSize,
        o = [new l.Vector3(-t / 2, 0, 0), new l.Vector3(t / 2, 0, 0), new l.Vector3(t / 2, 0, a), new l.Vector3(-t / 2, 0, a)],
        s = new l.Vector3,
        u = new l.Vector3(e.x, e.y, e.z),
        d = THREE.Math.degToRad(e.rotation  ||  0),
        p = o.map((function(e) {

            return e.rotate(s, {

                x: 0,
                y: 0,
                z: 1
            }, -d), e.add(u), e.transform(i), {

            x: e.x,
            y: e.y
        }
}));
r.push({

    paths: [
        [p]
    ]
})
}
})), r.forEach((function(e) {

e.paths.forEach((function(e) {

    Array.prototype.push.apply(o, e)
}))
})), o
}
}, {

key: "getCustomizedPMDataPaths",
value: function(e) {

    var t = this,
    n = [],
    i = s.HSApp.App.getApp().activeDocument.geometryManager,
    o = c.HSCore.Util.Layer;
    return e.forEach((function(e) {

        var r, l, s = null  ! ==   (r = null   == =  (l = o.getEntityLayer(e))  ||  void 0   == =  l  ||  null   == =  (l = l.parent)  ||  void 0   == =  l ? void 0 : l.getCustomizedPms())  &&  void 0  ! ==   r ? r : [];
        if (s.length) {

            var u = i.getFaceGeomInfo(e),
            d = u.matrixToLocal,
            p = u.faceInfo;
            s.forEach((function(i) {

                return i.forEachChild((function(i) {

                    if (i instanceof c.HSCore.Model.CustomizedPMInstanceModel) {

                        var o = i.getPathsCoplanarWithFace(e).map((function(e) {

                            return e.map((function(e) {

                                return (new THREE.Vector3).copy(e).applyMatrix4(d)
                            }))
                    }));
                o.length  &&  (o = t.getClipPaths(o, p.outer)), o.length  &&  n.push.apply(n, (0, a.default)(o))
            }
    }))
}))
}
})), n
}
}, {

key: "getClipPaths",
value: function(e, t) {

    if (!e) return [];
    var n = [];
    return e.forEach((function(e) {

        if (e.length < 3  ||  !t) n.push(e);
        else {

            var i = c.HSCore.Util.Math.getBounds(e);
            if (i  &&  (c.HSCore.Util.Math.nearlyEquals(i[2], 0, .001)  ||  c.HSCore.Util.Math.nearlyEquals(i[3], 0, .001))) return;
            var a = {

                operation: c.HSCore.Util.Collision.ClipType.inter,
                closed: !0
            },
        o = c.HSCore.Util.Collision.ClipPolygon([e], [t], a);
        o  &&  o.length > 0  &&  n.push(o[0])
    }
})), n
}
}, {

key: "getLimitScale",
value: function(e) {

    var t = {
    },
n = function(e, t, n) {

    if (!t  ||  2  ! ==   t.length) return n;
    if (!l.MathUtil.isNearlyEqual(0, t[0])  ||  !l.MathUtil.isNearlyEqual(0, t[1])) {

        var i = .001 * t[0] / e,
        a = .001 * t[1] / e;
        return n  &&  (i < n[0]  &&  (i = n[0]), a > n[1]  &&  (a = n[1])), [i, a]
    }
},
i = s.HSApp.App.getApp().designMetadata.get("sizeLimitUnlock");
return e.forEach((function(e) {

    if (e instanceof c.HSCore.Model.NCustomizedParametricModel  &&  e.parameters.range) {

        var a;
        if (e.parameters.range  &&  !i) a = e.parameters.range;
        else {

            var o = [c.HSCore.Model.NCPConstantEnum.PARAMETRIC_MODEL_SIZE_MIN, c.HSCore.Model.NCPConstantEnum.PARAMETRIC_MODEL_SIZE_MAX];
            a = {

                W: o,
                D: o,
                H: o
            }
    }
t = {

    xScale: n(e.XLength, a.W, t.xScale),
    yScale: n(e.YLength, a.D, t.yScale),
    zScale: n(e.ZLength, a.H, t.zScale)
}
}
})), t
}
}, {

key: "getLimitRange",
value: function(t, n) {

    var i = e.getLimitScale(t);
    return {

        W: i.xScale ? [i.xScale[0] * n.x, i.xScale[1] * n.x] : void 0,
        D: i.yScale ? [i.yScale[0] * n.y, i.yScale[1] * n.y] : void 0,
        H: i.zScale ? [i.zScale[0] * n.z, i.zScale[1] * n.z] : void 0
    }
}
}])
}()
}
