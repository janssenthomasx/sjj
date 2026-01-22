/**
 * Module: CURVE_CURVE_OVERLAP_RESULTS
 * Original ID: 321509
 * Exports: CURVE_CURVE_OVERLAP_RESULTS
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.isOpeningPointOnWall = t.isOpeningOnWall = t.getWallRegionsOfRooms = t.getSlabPath = t.getJointWallRegions = t.getCurveRangeByIntersect = t.getCurveRange = t.disposeCopied = t.cutWallRegionByLinkedWallRegion = t.copyOpening = t.copyFromRooms = t.copyFromCopied = t.collectFromRooms = t.CURVE_CURVE_OVERLAP_RESULTS = void 0;
var a = i(n(416996)),
r = i(n(420799)),
o = n(635589),
s = n(815362),
l = n(158960),
u = n(475537);

function c(e, t) {

    var n = "undefined"  !=  typeof Symbol  &&  e[Symbol.iterator]  ||  e["@@iterator"];
    if (!n) {

        if (Array.isArray(e)  ||  (n = function(e, t) {

            if (e) {

                if ("string"  ==  typeof e) return d(e, t);
                var n = {
                }.toString.call(e).slice(8, -1);
            return "Object"   == =  n  &&  e.constructor  &&  (n = e.constructor.name), "Map"   == =  n  ||  "Set"   == =  n ? Array.from(e) : "Arguments"   == =  n  ||  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? d(e, t) : void 0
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
var r,
o = !0,
s = !1;
return {

    s: function() {

        n = n.call(e)
    },
n: function() {

    var e = n.next();
    return o = e.done,
    e
},
e: function(e) {

    s = !0,
    r = e
},
f: function() {

    try {

        o  ||  null  ==  n.return  ||  n.return()
    } finally {

    if (s) throw r
}
}
}
}

function d(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var n = 0, i = Array(t); n < t; n++) i[n] = e[n];
    return i
}
var p = o.HSCore.Util.TgWall,
f = t.CURVE_CURVE_OVERLAP_RESULTS = [s.MathAlg.CurveCuvePositonType.OVERLAP,
    s.MathAlg.CurveCuvePositonType.TOTALLY_OVERLAP],
h = t.getWallRegionsOfRooms = function(e, t, n) {

    var i,
    a = new Map,
    o = [].concat((0, r.default)(e), (0, r.default)(t.filter((function(e) {

        return e.isWallPart()
    })))),
l = o[0].getUniqueParent(),
u = o.reduce((function(e, t) {

    var i = [],
    r = [];
    return l.roomBuilder.wallRegions.filter((function(e) {

        return e.linkWallIds.some((function(e) {

            return t.id   == =  e
        }))
})).forEach((function(t) {

n.some((function(e) {

    return t.path.outer.some((function(t) {

        return f.includes(s.MathAlg.PositionJudge.curveCurveOverlap(e, t))
    }))
})) ? (i.push(t), e.add(t)) : r.push(t)
})), a.set(t, {

adjacentWallRegions: i,
otherWallRegions: r
}), e
}), new Set),
d = Array.from(u),
p = c(e);
try {

    for (p.s(); !(i = p.n()).done;)
    for (var h = i.value, g = a.get(h).adjacentWallRegions, y = new Set(a.get(h).otherWallRegions), v = !0; y.size > 0  &&  v;) {

        v = !1;
        var m,
        S = c(y);
        try {

            var C = function() {

                var e = m.value;
                if (!d.includes(e)  &&  e.linkInfo.length > 1) {

                    var t = d.find((function(t) {

                        return e.path.outer.some((function(e) {

                            return t.path.outer.some((function(t) {

                                return f.includes(s.MathAlg.PositionJudge.curveCurveOverlap(e, t))
                            }))
                    }))
            }));
        if (!t) return 0;
        if (!d.find((function(n) {

            return n  ! ==   t  &&  e.path.outer.some((function(e) {

                return n.path.outer.some((function(t) {

                    return f.includes(s.MathAlg.PositionJudge.curveCurveOverlap(e, t))
                }))
        }))
}))) return 0;
v = !0,
g.push(e),
d.includes(e)  ||  d.push(e),
y.delete(e)
}
};
for (S.s(); !(m = S.n()).done;) C()
} catch (e) {

S.e(e)
} finally {

S.f()
}
}
} catch (e) {

p.e(e)
} finally {

p.f()
}
return {

    allAdjacentWallRegions: d
}
},
g = t.collectFromRooms = function(e, t) {

    var n = new Set,
    i = new Set,
    a = new Set,
    l = new Set,
    u = new Set,
    d = [],
    p = new Set,
    f = new Map,
    h = new Array,
    g = e[0]._floorplan,
    y = e[0].getUniqueParent(),
    v = new Array;
    g.forEachRoom((function(e) {

        return v.push(e)
    }));
var m,
S = new Set,
C = e.reduce((function(e, t) {

    var n, i = c(t.roomInfos);
    try {

        for (i.s(); !(n = i.n()).done;) {

            var a, r = c(n.value.floors);
            try {

                for (r.s(); !(a = r.n()).done;) {

                    var o = a.value;
                    S.has(o.id)  ||  (e.push({

                        floor: o,
                        polygon: {

                            outer: new s.Loop(o.worldRawPath2d.outer),
                            holes: o.worldRawPath2d.holes.map((function(e) {

                                return new s.Loop(e)
                            }))
                    }
            }), S.add(o.id))
    }
} catch (e) {

r.e(e)
} finally {

r.f()
}
}
} catch (e) {

i.e(e)
} finally {

i.f()
}
return e
}), []),
_ = c(C);
try {

    for (_.s(); !(m = _.n()).done;) {

        var M,
        P = m.value,
        H = c(P.floor.roomInfos.reduce((function(e, t) {

            return [].concat((0, r.default)(e), (0, r.default)(t.spaceInfos))
        }), []));
    try {

        for (H.s(); !(M = H.n()).done;) {

            var w = M.value;
            w.structures.forEach((function(e) {

                e instanceof o.HSCore.Model.Wall ? n.add(e) : e instanceof o.HSCore.Model.NCustomizedStructure  &&  i.add(e)
            })),
        w.beams.forEach((function(e) {

            return a.add(e)
        }))
}
} catch (e) {

H.e(e)
} finally {

H.f()
}
var E,
x = c(P.floor.openings);
try {

    for (x.s(); !(E = x.n()).done;) {

        var L = E.value;
        o.HSCore.Util.Content.isSlabOpening(L)  &&  u.add(L)
    }
} catch (e) {

x.e(e)
} finally {

x.f()
}
var T,
A = c(P.floor.roomInfos);
try {

    var D = function() {

        var e = T.value;
        e.splitCurves.forEach((function(e) {

            e instanceof s.Line2d  &&  l.add(e)
        }));
    var t,
    i = c([e.structureFaceInfos.outer].concat((0, r.default)(e.structureFaceInfos.holes)).flat());
    try {

        for (i.s(); !(t = i.n()).done;) {

            var a,
            u = t.value,
            h = c([].concat((0, r.default)(u.face.openings), (0, r.default)(u.face.parametricOpenings)));
            try {

                for (h.s(); !(a = h.n()).done;) {

                    var g,
                    y = a.value,
                    v = y.getHost();
                    if (v instanceof o.HSCore.Model.Wall  &&  n.has(v)  &&  !p.has(y)) p.add(y),
                    f.set(v, [].concat((0, r.default)(null  ! ==   (g = f.get(v))  &&  void 0  ! ==   g ? g : []), [y]))
                }
        } catch (e) {

        h.e(e)
    } finally {

    h.f()
}
}
} catch (e) {

i.e(e)
} finally {

i.f()
}
var m = [];
e.structureFaceInfos.outer.forEach((function(e) {

    m.push({

        curve: e.curve.clone().reversed(),
        structures: e.linkStructures
    })
})),
d.push(m)
};
for (A.s(); !(T = A.n()).done;) D()
} catch (e) {

A.e(e)
} finally {

A.f()
}
}
} catch (e) {

_.e(e)
} finally {

_.f()
}
y.forEachStructure((function(e) {

    e instanceof o.HSCore.Model.NCustomizedOutlet  &&  C.some((function(t) {

        return e.isContentInRoom(t.floor)
    }))  &&  i.add(e)
}));
var I,
R = new Set,
O = c(n);
try {

    for (O.s(); !(I = O.n()).done;) {

        var F,
        U,
        B,
        V = c(null  ! ==   (F = null   == =  (U = I.value.wallInfo)  ||  void 0   == =  U ? void 0 : U.regions)  &&  void 0  ! ==   F ? F : []);
        try {

            for (V.s(); !(B = V.n()).done;) {

                B.value.linkWallIds.map((function(e) {

                    return o.HSCore.Doc.getDocManager().activeDocument.getEntityById(e)
                })).filter((function(e) {

                return e instanceof o.HSCore.Model.Wall
            })).forEach((function(e) {

            return R.add(e)
        }))
}
} catch (e) {

V.e(e)
} finally {

V.f()
}
}
} catch (e) {

O.e(e)
} finally {

O.f()
}
var z = Array.from(n),
N = Array.from(R),
j = Array.from(i),
G = Array.from(a),
W = Array.from(l),
q = t ? [new s.Polygon(new s.Loop(b(t).outer))] : k({

    walls: z,
    roomsOuter: d,
    structures: j
}),
K = q.map((function(e) {

    return e.getLoops()[0]
})),
J = z.map((function(e) {

    return g.wallJointManager.getWallJoints(e)
})).flat().filter((function(e) {

return void 0   == =  e.point  ||  s.MathAlg.PositionJudge.ptToLoop(e.point, K[0]).type  ! ==   s.MathAlg.PtLoopPositonType.OUT
}));
J = (0, r.default)(new Set(J)),
HSMath.MathAlg.BoolOperate2d.polygonExIntersect(K, y.slabSketch2dHoles.map((function(e) {

    return e.loop
}))).forEach((function(e) {

var t = e.getLoops()[0];
t.getAllCurves().length > 2  &&  t.isValid()  &&  h.push({

    id: 0,
    loop: e.getLoops()[0]
})
}));
var Y = K.map((function(e) {

    return e.getAllCurves()
})).flat(),
X = N.filter((function(e) {

    var t = [e.curve.getStartPt(), e.curve.getEndPt()].some((function(e) {

        return K.some((function(t) {

            return s.MathAlg.PositionJudge.ptToLoop(e, t).type  ! ==   s.MathAlg.PtLoopPositonType.OUT
        }))
})),
n = Y.some((function(t) {

    return s.MathAlg.PositionJudge.curveToCurve(t, e.curve)  ! ==   s.MathAlg.CurveCuvePositonType.NOT_INTERSECT
}));
return t  ||  n
}));
return {

    beforeRooms: v,
    roomSnapshots: C,
    walls: X,
    structures: j,
    beams: G,
    splitCurves: W,
    roomsOuter: d,
    slabOpenings: Array.from(u),
    openings: Array.from(p),
    unionWallsPolygon: q,
    wallJoints: J.map((function(e) {

        return {

            type: e.type,
            wallInfos: e.wallInfos
        }
})),
wallOpeningsMap: f,
slabSketch2dHoles: h
}
},
y = function(e, t) {

    var n,
    i,
    a = e.curve.clone(),
    r = null  ! ==   (n = null   == =  (i = e.wallInfo)  ||  void 0   == =  i ? void 0 : i.regions)  &&  void 0  ! ==   n ? n : [];
    if (r) {

        var u,
        d = o.HSCore.Geometry.TgUtil.clip(r.map((function(e) {

            return e.path
        })), [], l.ClipMode.Union),
    p = o.HSCore.Util.TgWall.extendCurve(a),
    h = s.MathAlg.BoolOperate2d.polylineIntersect(new s.PolyCurve([p]), d.map((function(e) {

        return new s.Loop(e.outer)
    })), !0).filter((function(e) {

    return 1   == =  e.getAllCurves().length  &&  f.includes(s.MathAlg.PositionJudge.curveCurveOverlap(e.getAllCurves()[0], a))
})).map((function(e) {

return e.getAllCurves()[0]
}));
a = null  ! ==   (u = h[0])  &&  void 0  ! ==   u ? u : a
}
var g,
y = [],
v = c(s.MathAlg.BoolOperate2d.polylineIntersect(new s.PolyCurve([a]), [new s.Loop(t)], !0));
try {

    for (v.s(); !(g = v.n()).done;) {

        var m,
        S = null   == =  (m = g.value.getAllCurves()[0])  ||  void 0   == =  m ? void 0 : m.clone();
        S  &&  ((S instanceof s.Line2d  &&  e.curve instanceof s.Line2d  &&  !S.getDirection().equals(e.curve.getDirection())  ||  S instanceof s.Arc2d  &&  e.curve instanceof s.Arc2d  &&  S.isCCW()  !=  e.curve.isCCW())  &&  S.reverse(), y.push(o.HSCore.Model.Wall.create(S.clone(), e.width, e.height3d, void 0, e.wallType, e.isLoadBearing, e.mode)))
    }
} catch (e) {

v.e(e)
} finally {

v.f()
}
return y
},
v = function(e) {

    return e.map((function(e) {

        var t = e.copy();
        return t.removeFromParent(t.parent), t
    }))
},
m = function(e) {

    return e.map((function(e) {

        return e.copy()
    }))
},
S = function(e) {

    return e.map((function(e) {

        return H(e)
    }))
},
C = function(e) {

    return e.map((function(e) {

        return {

            id: e.id,
            loop: new s.Loop(e.loop.copyAllCurves())
        }
}))
},
_ = (t.copyFromRooms = function(e, t) {

    var n = g(e, t),
    i = n.beforeRooms,
    a = n.roomSnapshots,
    s = n.walls,
    l = n.structures,
    u = n.beams,
    d = n.slabOpenings,
    p = n.splitCurves,
    f = n.roomsOuter,
    h = n.unionWallsPolygon,
    _ = n.wallJoints,
    M = n.wallOpeningsMap,
    k = n.slabSketch2dHoles,
    b = function(e, t, n, i) {

        var a, s = {

            copiedWalls: [],
            copiedOpenings: [],
            newOpeningWallMap: new Map,
            copiedWallJoints: [],
            copiedWallOpeningsMap: new Map
        },
    l = {
    };
if (!(null   == =  (a = e[0])  ||  void 0   == =  a ? void 0 : a._floorplan)) return s;
var u, d = c(e);
try {

    for (d.s(); !(u = d.n()).done;) {

        var p, f, h = u.value,
        g = y(h, t[0].getLoops()[0].getAllCurves());
        l[h.id] = g;
        var v, m = null  ! ==   (p = i.get(h))  &&  void 0  ! ==   p ? p : [],
        S = c(g);
        try {

            for (S.s(); !(v = S.n()).done;) {

                var C, _ = v.value,
                M = c(m);
                try {

                    for (M.s(); !(C = M.n()).done;) {

                        var k = C.value;
                        if (P(k, _)) {

                            var b, w = H(k);
                            w  &&  (w instanceof o.HSCore.Model.ParametricOpening  &&  w.relatedWalls.push(_), w.assignTo(_), s.copiedOpenings.push(w), s.copiedWallOpeningsMap.set(_, [].concat((0, r.default)(null  ! ==   (b = s.copiedWallOpeningsMap.get(_))  &&  void 0  ! ==   b ? b : []), [w])))
                        }
                }
        } catch (e) {

        M.e(e)
    } finally {

    M.f()
}
}
} catch (e) {

S.e(e)
} finally {

S.f()
}(f = s.copiedWalls).push.apply(f, (0, r.default)(g))
}
} catch (e) {

d.e(e)
} finally {

d.f()
}
var E, x = c(n);
try {

    for (x.s(); !(E = x.n()).done;) {

        var L, T = E.value,
        A = [],
        D = c(T.wallInfos);
        try {

            for (D.s(); !(L = D.n()).done;) {

                var I, R = L.value,
                O = R.wall,
                F = R.type,
                U = null  ! ==   (I = l[O.id])  &&  void 0  ! ==   I ? I : [];
                1   == =  U.length  &&  A.push({

                    wall: U[0],
                    type: F
                })
        }
} catch (e) {

D.e(e)
} finally {

D.f()
}
A.length  &&  s.copiedWallJoints.push({

    type: T.type,
    wallInfos: A
})
}
} catch (e) {

x.e(e)
} finally {

x.f()
}
return s
}(s, h, _, M),
w = b.copiedWalls,
E = b.copiedOpenings,
x = b.copiedWallJoints,
L = b.copiedWallOpeningsMap,
T = v(l),
A = m(u),
D = S(d),
I = C(k);
return {

    beforeRooms: i,
    walls: w,
    structures: T,
    beams: A,
    splitCurves: p.map((function(e) {

        return e.clone()
    })),
slabOpenings: D,
roomSnapshots: a,
roomsOuter: f,
openings: E,
unionWallsPolygon: h,
wallJoints: x,
wallOpeningsMap: L,
slabSketch2dHoles: I
}
}, t.copyFromCopied = function(e) {

var t = e.beforeRooms,
n = e.roomSnapshots,
i = e.walls,
s = e.structures,
l = e.beams,
u = e.slabOpenings,
d = e.splitCurves,
p = e.roomsOuter,
f = e.unionWallsPolygon,
h = e.wallJoints,
g = e.wallOpeningsMap,
y = e.slabSketch2dHoles,
_ = function(e) {

    var t, n = new Map,
    i = c(e);
    try {

        for (i.s(); !(t = i.n()).done;) {

            var a = t.value,
            r = a.clone();
            n.set(a, r)
        }
} catch (e) {

i.e(e)
} finally {

i.f()
}
return {

    copiedWalls: Array.from(n.values()),
    wallMap: n
}
}(i),
M = _.copiedWalls,
P = _.wallMap,
k = function(e, t) {

    var n, i = [],
    a = c(t);
    try {

        for (a.s(); !(n = a.n()).done;) {

            var r, o = n.value,
            s = [],
            l = c(o.wallInfos);
            try {

                for (l.s(); !(r = l.n()).done;) {

                    var u = r.value,
                    d = u.wall,
                    p = u.type,
                    f = e.get(d);
                    s.push({

                        wall: f,
                        type: p
                    })
            }
    } catch (e) {

    l.e(e)
} finally {

l.f()
}
s.length  &&  i.push({

    type: o.type,
    wallInfos: s
})
}
} catch (e) {

a.e(e)
} finally {

a.f()
}
return i
}(P, h),
b = function(e, t) {

    var n, i = new Map,
    s = [],
    l = c(e);
    try {

        for (l.s(); !(n = l.n()).done;) {

            var u = (0, a.default)(n.value, 2),
            d = u[0],
            p = u[1],
            f = t.get(d);
            if (null  !=  f  &&  f.length) {

                var h, g = c(f);
                try {

                    for (g.s(); !(h = g.n()).done;) {

                        var y, v = h.value,
                        m = H(v);
                        m  &&  (m instanceof o.HSCore.Model.ParametricOpening  &&  m.relatedWalls.push(p), m.assignTo(p), s.push(m), i.set(p, [].concat((0, r.default)(null  ! ==   (y = i.get(p))  &&  void 0  ! ==   y ? y : []), [m])))
                    }
            } catch (e) {

            g.e(e)
        } finally {

        g.f()
    }
}
}
} catch (e) {

l.e(e)
} finally {

l.f()
}
return {

    copiedOpenings: Array.from(new Set(s)),
    copiedWallOpeningsMap: i
}
}(P, g),
w = b.copiedOpenings,
E = b.copiedWallOpeningsMap,
x = v(s),
L = m(l),
T = S(u),
A = C(y);
return {

    beforeRooms: t,
    walls: M,
    structures: x,
    beams: L,
    splitCurves: d.map((function(e) {

        return e.clone()
    })),
slabOpenings: T,
roomSnapshots: n,
roomsOuter: p,
openings: w,
unionWallsPolygon: f,
wallJoints: k,
wallOpeningsMap: E,
slabSketch2dHoles: A
}
}, t.getJointWallRegions = function(e) {

var t, n = [],
i = new Set(e.map((function(e) {

    return e.id
}))),
a = c(e.reduce((function(e, t) {

    var n, i, a = null  ! ==   (n = null   == =  (i = t.wallInfo)  ||  void 0   == =  i ? void 0 : i.regions)  &&  void 0  ! ==   n ? n : [];
    return e.push.apply(e, (0, r.default)(a)), e
}), []));
try {

    for (a.s(); !(t = a.n()).done;) {

        var o = t.value;
        o.linkWallIds.filter((function(e) {

            return i.has(e)
        })).length > 1  &&  n.push(o)
}
} catch (e) {

a.e(e)
} finally {

a.f()
}
return n
}, t.cutWallRegionByLinkedWallRegion = function(e, t, n) {

var i = t.filter((function(t) {

    return t.linkWallIds.includes(e.id)  &&  1   == =  t.linkWallIds.filter((function(e) {

        return n.some((function(t) {

            return t.id   == =  e
        }))
})).length
})),
a = t.filter((function(t) {

    return t.linkWallIds.includes(e.id)  &&  t.linkWallIds.filter((function(e) {

        return n.some((function(t) {

            return t.id   == =  e
        }))
})).length > 1
}));
if (0   == =  a.length) return {

    jointPaths: [],
    normalPaths: i.map((function(e) {

        return e.path
    }))
};
var r = e.curve.clone(),
s = a.map((function(t) {

    return p.getWallPath(r.clone().setRange(M(r, t.path.outer)), e.width)
})).map((function(e) {

return {

    outer: e
}
})),
u = o.HSCore.Geometry.TgUtil.clip(i.map((function(e) {

    return e.path
})), [{

    outer: p.getWallPath(e.curve.clone(), e.width)
}], l.ClipMode.Union);
return {

    jointPaths: s,
    normalPaths: o.HSCore.Geometry.TgUtil.clip(u, s, l.ClipMode.Diff)
}
}),
M = t.getCurveRange = function(e, t) {

    var n,
    i = Number.MIN_SAFE_INTEGER,
    a = Number.MAX_SAFE_INTEGER,
    r = c(t);
    try {

        for (r.s(); !(n = r.n()).done;) {

            var o = n.value,
            l = e.getProjectedPtBy(o.getStartPt()),
            u = l.distanceTo(e.getStartPt()) < l.distanceTo(e.getEndPt()) ? e.getStartParam() : e.getEndParam(),
            d = e.getParamNearT(l, u);
            a = Math.min(a, d),
            i = Math.max(i, d)
        }
} catch (e) {

r.e(e)
} finally {

r.f()
}
return new s.Interval(a, i)
},
P = (t.getCurveRangeByIntersect = function(e, t) {

    var n, i = Number.MIN_SAFE_INTEGER,
    a = Number.MAX_SAFE_INTEGER,
    r = c(t);
    try {

        for (r.s(); !(n = r.n()).done;) {

            var o, l = n.value,
            u = s.MathAlg.CalculateIntersect.curve2ds(e, l);
            if (u.length  &&  void 0  ! ==   (null   == =  (o = u[0])  ||  void 0   == =  o ? void 0 : o.param1)) {

                var d, p = null   == =  (d = u[0])  ||  void 0   == =  d ? void 0 : d.param1;
                a = Math.min(a, p), i = Math.max(i, p)
            }
    }
} catch (e) {

r.e(e)
} finally {

r.f()
}
return a   == =  i  &&  (s.MathAlg.PositionJudge.ptToLoop(e.getStartPt(), new s.Loop(t)).type  ! ==   s.MathAlg.PtLoopPositonType.OUT ? a = e.getStartParam() : i = e.getEndParam()), new s.Interval(a, i)
}, t.isOpeningOnWall = function(e, t) {

var n;
n = e instanceof o.HSCore.Model.Opening ? e.bottomProfile : e.bottomProfile[0];
var i = new s.Loop(n),
a = [t.curve.getStartPt(), t.curve.getEndPt()].some((function(e) {

    return s.MathAlg.PositionJudge.ptToLoop(e, i).type  ! ==   s.MathAlg.PtLoopPositonType.OUT
})),
r = n.some((function(e) {

    return s.MathAlg.PositionJudge.curveToCurve(e, t.curve)  ! ==   s.MathAlg.CurveCuvePositonType.NOT_INTERSECT
}));
return a  ||  r
}, t.isOpeningPointOnWall = function(e, t) {

return t.curve.containsProjectedPt(e)
}),
k = (t.disposeCopied = function(e) {

    e  &&  (e.walls.forEach((function(e) {

        e.destroy()
    })), e.structures.forEach((function(e) {

    return e.destroy()
})), e.openings.forEach((function(e) {

return e.destroy()
})), e.slabOpenings.forEach((function(e) {

return e.destroy()
})), e.beams.forEach((function(e) {

return e.destroy()
})))
}, function(e) {

var t, n = e.walls,
i = e.roomsOuter,
a = e.structures,
o = a.filter((function(e) {

    return e.isWallPart()
})).map((function(e) {

return e.profile
})).filter((function(e) {

return void 0  ! ==   e
})),
l = i.map((function(e) {

    return e.map((function(e) {

        return e.curve
    }))
})).flat(),
u = h(n, a, l).allAdjacentWallRegions,
d = [],
p = c(n);
try {

    for (p.s(); !(t = p.n()).done;) {

        var g = t.value,
        y = _(g, u, n),
        v = y.jointPaths,
        m = y.normalPaths.filter((function(e) {

            return e.outer.some((function(e) {

                return l.some((function(t) {

                    return f.includes(s.MathAlg.PositionJudge.curveCurveOverlap(e, t, .001))
                }))
        }))
}));
d.push.apply(d, (0, r.default)(v).concat((0, r.default)(m)))
}
} catch (e) {

p.e(e)
} finally {

p.f()
}
return d.push.apply(d, (0, r.default)(o.map((function(e) {

    return {

        outer: e
    }
})))), s.MathAlg.BoolOperate2d.polygonExUnion(d.map((function(e) {

return new s.Loop(e.outer)
}))).filter((function(e) {

return e.getAllCurves().some((function(e) {

    return u.some((function(t) {

        return t.path.outer.some((function(t) {

            return f.includes(s.MathAlg.PositionJudge.curveCurveOverlap(e, t))
        }))
}))
}))
})).sort((function(e, t) {

var n, i;
return (null   == =  (n = t.getLoops()[0])  ||  void 0   == =  n ? void 0 : n.calcArea()) - (null   == =  (i = e.getLoops()[0])  ||  void 0   == =  i ? void 0 : i.calcArea())
}))
}),
b = t.getSlabPath = function(e) {

    var t,
    n,
    i;
    return null  ! ==   (t = null  ! ==   (n = null  ==  e  ||  null   == =  (i = e.slabInfo)  ||  void 0   == =  i ? void 0 : i.rawPath)  &&  void 0  ! ==   n ? n : null  ==  e ? void 0 : e.path)  &&  void 0  ! ==   t ? t : {

        outer: [],
        holes: []
    }
},
H = t.copyOpening = function(e) {

    for (var t = (0, u.generateContentsJSON)(e), n = [], i = 0; i < t.data.length; i++) {

        var a = t.data[i],
        r = HSConstants.ClassSNameToLName.get(o.HSCore.Model.Entity.getDumpedClassName(a));
        (0, u.isSupported)(r)  &&  n.push(a)
    }
for (var s = HSApp.App.getApp().catalogManager, l = {
}, d = new Map, p = 0, f = n; p < f.length; p++) {

var h = f[p];
l[h.seekId] = !0;
var g = s.getProductBySeekIdSync(h.seekId);
g  &&  d.set(g.id, g)
}
if (t  &&  t.products) {

    var y,
    v = c(t.products);
    try {

        for (v.s(); !(y = v.n()).done;) {

            var m = y.value;
            if (m  &&  m.id  &&  !l[m.id]) {

                l[m.id] = !0;
                var S = s.getProductBySeekIdSync(m.id, {

                    data: m
                });
            S  &&  d.set(S.id, S)
        }
}
} catch (e) {

v.e(e)
} finally {

v.f()
}
}
var C = (0, u.generateContext)(t, d);
return o.HSCore.Model.Entity.loadFromDump(n[0], C)
}
}
