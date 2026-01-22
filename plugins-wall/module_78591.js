/**
 * Module: module_78591
 * Original ID: 78591
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var a = i(n(416996)),
o = i(n(684190)),
r = i(n(999944));

function l(e, t) {

    var n = "undefined"  !=  typeof Symbol  &&  e[Symbol.iterator]  ||  e["@@iterator"];
    if (!n) {

        if (Array.isArray(e)  ||  (n = function(e, t) {

            if (e) {

                if ("string"  ==  typeof e) return s(e, t);
                var n = {
                }.toString.call(e).slice(8, -1);
            return "Object"   == =  n  &&  e.constructor  &&  (n = e.constructor.name), "Map"   == =  n  ||  "Set"   == =  n ? Array.from(e) : "Arguments"   == =  n  ||  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? s(e, t) : void 0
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

function s(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var n = 0, i = Array(t); n < t; n++) i[n] = e[n];
    return i
}
t.default = function() {

    function e() {

        (0, o.default)(this, e)
    }
return (0, r.default)(e, null, [{

        key: "isPathOnBackgroundPolyline",
        value: function(e, t, n) {

            if (e.length < 2) return !1;
            var i = t.getBackgroundOuter();
            if (!i  ||  i.length < 3) return !1;
            for (var a = HSCore.Util.Matrix3DHandler.getMatrix4(n), o = i.map((function(e) {

                return new THREE.Vector3(e.x, e.y, e.z).applyMatrix4(t.convert3dMatrix)
            })), r = (new THREE.Plane).setFromCoplanarPoints(o[0], o[1], o[o.length - 1]), s = e.map((function(e) {

            var t = new THREE.Vector3(e.x, e.y, e.z);
            return t.applyMatrix4(a), r.projectPoint(t)
        })), c = [], u = 0; u < o.length; ++u) {

        var d = void 0;
        u < o.length - 1 ? d = new THREE.Line3(o[u], o[u + 1]) : u  ==  o.length - 1  &&  (d = new THREE.Line3(o[u], o[0])), c.push(d)
    }
for (var p = 0, g = c; p < g.length; p++) {

    var h, f = g[p],
    m = 0,
    v = l(s);
    try {

        for (v.s(); !(h = v.n()).done;) {

            var y = h.value;
            if (GeLib.LineUtils.isPointOnLineSegment(y, f, HSCore.Util.Math.defaultTolerance)  &&  ++m > 1) break
        }
} catch (e) {

v.e(e)
} finally {

v.f()
}
if (m > 1) return !0
}
return !1
}
}, {

key: "getDocIdByMeshName",
value: function(e, t) {

    var n = void 0;
    if (e) {

        var i = e.split("/");
        n = i[i.length - 2]
    }
return n
}
}, {

key: "getFaceParallelToBackgroundFace",
value: function(t, n, i, o, r) {

    if (t  &&  n  &&  i  &&  o) {

        var s = e.getDocIdByMeshName(t, i.entity),
        c = i.entity.webCADDocument;
        i.entity instanceof HSCore.Model.CustomizedModelLightSlot  &&  (c = i.entity.getUniqueParent().webCADDocument, s = i.entity.lightSlotId);
        var u = WebCADModelAPI.getSegmentSubPath(c, n, s);
        if (u  &&  u.size > 0) {

            var d, p = new THREE.Vector3(0, 0, -1),
            g = l(u.entries());
            try {

                for (g.s(); !(d = g.n()).done;) {

                    var h = (0, a.default)(d.value, 2),
                    f = h[0],
                    m = h[1];
                    if (m  &&  GeLib.VectorUtils.isNormalParallel(o, m, .001)) {

                        var v = i.getMeshByName(f);
                        if (!v) continue;
                        var y = {
                        };
                    return y.meshId = v.mRuntimeId, y.meshName = f, y.faceMeshNormal = m, y
                }
            if (r  &&  m  &&  GeLib.VectorUtils.isPerpendicular(p, m, .001)) {

                var A = i.getMeshByName(f);
                if (!A) continue;
                var C = {
                };
            return C.meshId = A.mRuntimeId, C.meshName = f, C.faceMeshNormal = m, i.app.floorplan.active_camera.z < 0  &&  (C.needNegate = !0), C
        }
}
} catch (e) {

g.e(e)
} finally {

g.f()
}
}
}
}
}, {

key: "isSelectingMinExtrusionValueFace",
value: function(e, t) {

    if (!e  ||  !t) return !1;
    var n, i = e.getExtrusionValue(t),
    a = 1e4,
    o = l(e.faces);
    try {

        for (o.s(); !(n = o.n()).done;) {

            var r = n.value,
            s = e.getExtrusionValue(r.id);
            s < a  &&  (a = s)
        }
} catch (e) {

o.e(e)
} finally {

o.f()
}
return !!HSCore.Util.Math.nearlyEquals(i, a, .01)
}
}, {

key: "isThisCurveCorrespondPath",
value: function(e, t, n) {

    if (2   == =  t.length  &&  e instanceof HSCore.Model.Line2d) {

        var i = e.points.map((function(e) {

            return new THREE.Vector3(e.x, e.y, 0).applyMatrix4(n.convert3dMatrix)
        }));
    if (HSCore.Util.Math.isSamePoint(t[0], i[0], .001)  &&  HSCore.Util.Math.isSamePoint(t[1], i[1], .001)  ||  HSCore.Util.Math.isSamePoint(t[0], i[1], .001)  &&  HSCore.Util.Math.isSamePoint(t[1], i[0], .001)) return !0
} else if (t.length > 2  &&  !(e instanceof HSCore.Model.Line2d)) {

var a = e.center,
o = new THREE.Vector3(a.x, a.y, 0).applyMatrix4(n.convert3dMatrix),
r = !0,
s = HSCore.Util.Math.getDistance3(o, t[0]);
if (!HSCore.Util.Math.nearlyEquals(s, e.radius, .001)) return !1;
var c, u = l(t);
try {

    for (u.s(); !(c = u.n()).done;) {

        var d = c.value,
        p = HSCore.Util.Math.getDistance3(o, d);
        if (!HSCore.Util.Math.nearlyEquals(p, s, .001)) {

            r = !1;
            break
        }
}
} catch (e) {

u.e(e)
} finally {

u.f()
}
if (r) return !0
}
return !1
}
}, {

key: "getPathCorrespondSketchLoopInfo",
value: function(e, t, n, i) {

    var a = e.getBackgroundOuter();
    if (a  &&  !(a.length < 3)) {

        var o, r = a.map((function(t) {

            return new THREE.Vector3(t.x, t.y, t.z).applyMatrix4(e.convert3dMatrix)
        })),
    s = (new THREE.Plane).setFromCoplanarPoints(r[0], r[1], r[r.length - 1]),
    c = HSCore.Util.Matrix3DHandler.getMatrix4(i),
    u = n.map((function(e) {

        var t = new THREE.Vector3(e.x, e.y, e.z);
        return t.applyMatrix4(c), s.projectPoint(t)
    })),
d = l(e.faces);
try {

    for (d.s(); !(o = d.n()).done;) {

        var p = o.value;
        if (p.id   == =  t) {

            var g, h = p.outerLoop,
            f = l(h.curves);
            try {

                for (f.s(); !(g = f.n()).done;) {

                    var m = g.value;
                    if (this.isThisCurveCorrespondPath(m, u, e)) return {

                        loop: h,
                        loopType: "outerLoop"
                    }
            }
    } catch (e) {

    f.e(e)
} finally {

f.f()
}
for (var v = Object.values(p.innerLoops), y = 0, A = v; y < A.length; y++) {

    var C, S = A[y],
    w = l(S.curves);
    try {

        for (w.s(); !(C = w.n()).done;) {

            var _ = C.value;
            if (this.isThisCurveCorrespondPath(_, u, e)) return {

                loop: S,
                loopType: "innerLoop"
            }
    }
} catch (e) {

w.e(e)
} finally {

w.f()
}
}
}
}
} catch (e) {

d.e(e)
} finally {

d.f()
}
}
}
}, {

key: "isSelectConvexFace",
value: function(t, n, i, a, o) {

    if (!(t  &&  n  &&  i  &&  n.entity)) return !1;
    if (!(n.entity instanceof HSCore.Model.CustomizedCeilingModel  ||  n.entity instanceof HSCore.Model.CustomizedBackgroundWall  ||  n.entity instanceof HSCore.Model.NCustomizedCeilingModel  ||  n.entity instanceof HSCore.Model.NCustomizedBackgroundWall)) return !1;
    var r = n.entity.sketch;
    if (!r) return !1;
    var s = t.indexOf("/"),
    c = t.indexOf("/", s + 1),
    u = t.slice(s + 1, c);
    if (e.isSelectingMinExtrusionValueFace(r, u)) return !1;
    if (e.isPathOnBackgroundPolyline(i, r, n.entity)) return !1;
    if (a) {

        var d, p = void 0,
        g = l(r.faces);
        try {

            for (g.s(); !(d = g.n()).done;) {

                var h = d.value;
                if (h.id   == =  u) {

                    var f = Object.values(h.innerLoops);
                    if (1   == =  f.length) p = f[0];
                    else if (f.length > 1) {

                        var m = i.slice(0, 2),
                        v = e.getPathCorrespondSketchLoopInfo(r, u, m, n.entity);
                        v  &&  "innerLoop"   == =  v.loopType  &&  (p = v.loop)
                    }
                break
            }
    }
} catch (e) {

g.e(e)
} finally {

g.f()
}
if (!p) return !1;
var y, A = void 0,
C = l(r.faces);
try {

    for (C.s(); !(y = C.n()).done;) {

        var S = y.value;
        if (S.id  ! ==   u) {

            var w = S.outerLoop;
            if (HSCore.Util.Math.isSamePolygon(w.discretePoints, p.discretePoints, .001)) {

                A = S.id;
                break
            }
    }
}
} catch (e) {

C.e(e)
} finally {

C.f()
}
if (!A) return !1;
var _ = r.getExtrusionValue(A),
M = r.getExtrusionValue(u);
if (GeLib.MathUtils.smaller(_, M)) return !0
} else {

var b, P = void 0,
x = l(r.faces);
try {

    for (x.s(); !(b = x.n()).done;) {

        var E = b.value;
        if (E.id   == =  u) {

            P = E.outerLoop;
            break
        }
}
} catch (e) {

x.e(e)
} finally {

x.f()
}
if (!P) return !1;
var k, H = void 0,
T = l(r.faces);
try {

    for (T.s(); !(k = T.n()).done;) {

        var I = k.value;
        if (I.id  ! ==   u) {

            for (var R = Object.values(I.innerLoops), F = 0, L = R; F < L.length; F++) {

                var D = L[F];
                if (HSCore.Util.Math.isSamePolygon(P.discretePoints, D.discretePoints)) {

                    H = I.id;
                    break
                }
        }
    if (H) break
}
}
} catch (e) {

T.e(e)
} finally {

T.f()
}
if (!H) return !1;
var B = r.getExtrusionValue(u),
W = r.getExtrusionValue(H);
if (GeLib.MathUtils.smaller(W, B)) return !0
}
return !1
}
}, {

key: "isSelectLineOnConvexFace",
value: function(t, n, i, a) {

    if (!t  ||  !n  ||  !i  ||  i.length < 2  ||  !n.entity) return !1;
    var o = t.indexOf("/"),
    r = t.indexOf("/", o + 1),
    s = t.slice(o + 1, r);
    if (!(n.entity instanceof HSCore.Model.CustomizedCeilingModel  ||  n.entity instanceof HSCore.Model.CustomizedBackgroundWall  ||  n.entity instanceof HSCore.Model.NCustomizedCeilingModel  ||  n.entity instanceof HSCore.Model.NCustomizedBackgroundWall)) return !1;
    var c = n.entity.sketch;
    if (!c) return !1;
    if (e.isSelectingMinExtrusionValueFace(c, s)) return !1;
    if (e.isPathOnBackgroundPolyline(i, c, n.entity)) return !1;
    var u = e.getPathCorrespondSketchLoopInfo(c, s, i, n.entity);
    if (!u) return !1;
    if ("innerLoop"   == =  u.loopType) {

        var d, p = u.loop,
        g = void 0,
        h = l(c.faces);
        try {

            for (h.s(); !(d = h.n()).done;) {

                var f = d.value;
                if (f.id  ! ==   s) {

                    var m = f.outerLoop;
                    if (HSCore.Util.Math.isSamePolygon(p.discretePoints, m.discretePoints, .001)) {

                        g = f.id;
                        break
                    }
            }
    }
} catch (e) {

h.e(e)
} finally {

h.f()
}
if (!g) return !0;
var v = c.getExtrusionValue(g),
y = c.getExtrusionValue(s);
if (GeLib.MathUtils.smaller(v, y)) return !0
} else if ("outerLoop"   == =  u.loopType) {

var A, C = u.loop,
S = void 0,
w = l(c.faces);
try {

    for (w.s(); !(A = w.n()).done;) {

        var _ = A.value;
        if (_.id  ! ==   s) {

            for (var M = Object.values(_.innerLoops), b = 0, P = M; b < P.length; b++) {

                var x = P[b];
                if (HSCore.Util.Math.isSamePolygon(x.discretePoints, C.discretePoints)) {

                    S = _.id;
                    break
                }
        }
    if (S) break
}
}
} catch (e) {

w.e(e)
} finally {

w.f()
}
if (!S) return !1;
var E = c.getExtrusionValue(s),
k = c.getExtrusionValue(S);
if (GeLib.MathUtils.smaller(k, E)) return !0
}
return !1
}
}])
}()
}
