/**
 * Module: a
 * Original ID: 224114
 * Exports: a, PolyPlaneVersion, Class, EdgeMapVersion, PolyPathVersion, HswSketchDocumentVersion, SketchBackgroundDocumentVersion, HswMoldingDocumentVersion, HswLightBandDocumentVersion, HswLightSlotDocumentVersion, SketchDocumentVersion, HswSketchGroupDocumentVersion, PolySubPathVersion, MaterialRotation, DiffPatcher, HswTextDocumentVersion
 */

function(t, e, n) {

    var o;
    "undefined"  !=  typeof self  &&  self,
    o = function(t, e, n) {

        return function(t) {

            var e = {
            };

        function n(o) {

            if (e[o]) return e[o].exports;
            var r = e[o] = {

                i: o,
                l: !1,
                exports: {
                }
        };
    return t[o].call(r.exports, r, r.exports, n),
    r.l = !0,
    r.exports
}
return n.m = t,
n.c = e,
n.d = function(t, e, o) {

    n.o(t, e)  ||  Object.defineProperty(t, e, {

        configurable: !1,
        enumerable: !0,
        get: o
    })
},
n.n = function(t) {

    var e = t  &&  t.__esModule ? function() {

        return t.default
    } : function() {

    return t
};
return n.d(e, "a", e),
e
},
n.o = function(t, e) {

    return Object.prototype.hasOwnProperty.call(t, e)
},
n.p = "",
n(n.s = 73)
}([function(t, e, n) {

    "use strict";
    var o = n(5),
    r = (n(55), {
    });
t.exports = r;
var i = n(17),
a = n(22),
s = n(11),
l = n(14),
c = n(3),
u = n(2),
h = n(1),
p = n(4),
d = n(6),
f = n(18),
m = n(38);
r.SNAPPING_TOLERANCE = 1.5, r.LINE_SNAPPING_DISTANCE_TOLERANCE = 1.5, r.EXTRUSION_TOLERENCE = .01, r.SELECTION_DISTANCE_TOLERANCE = 3, r.LINE_SELECTION_DISTANCE_TOLERANCE = 1, r.HUGE_PLANE_WIDTH = 1e7, r.RAYCAST_PRIORITY = {

    TEXT_GIZMO: .01,
    POINT: .1,
    LIGHTBAND_EDGE: .5,
    MOLDING_EDGE: .5,
    FOREGROUND_EDGE: 1,
    GROUP_EDGE: 1.5,
    BACKGROUND_EDGE: 2,
    GUIDELINE_EDGE: 2,
    AXIS: 3,
    SNAP_AXIS: 3.5,
    LIGHTBNAD_PLANE: .8,
    MOLDING_PLANE: .8,
    FOREGROUND_PLANE: 4,
    GROUP_PLANE: 4.5,
    BACKGROUND_PLANE: 5
}, r.RENDER_ORDER = {

LIGHTBAND_FACE: 3.2,
MOLDING_FACE: 3.2,
BACKGROUNG_FACE: 3.2,
COMMON_FACE: 3.5,
GROUP_FACE: 4,
LIGHTBAND_EDGE: 3.8,
MOLDING_EDGE: 3.8,
BACKGROUND_EDGE: 3.8,
COMMON_EDGE: 4,
GROUP_EDGE: 4,
POINT: 4.2,
GHOST_SHAPE: 5
}, r.planeIntersectionPlane = function(t, e) {

if (h.isNormalParallel(t.normal, e.normal)) return null;
var n, r = t.normal.clone().cross(e.normal),
i = (n = r, Math.abs(n.x) > Math.abs(n.y) ? Math.abs(n.z) > Math.abs(n.x) ? "z" : "x" : Math.abs(n.z) > Math.abs(n.y) ? "z" : "y"),
a = ["x", "y", "z"];
a.splice(a.indexOf(i), 1);
var s = new o.Vector3;
s[i] = 0;
var l = t.normal[a[0]] * e.normal[a[1]] - e.normal[a[0]] * t.normal[a[1]],
c = e.constant * t.normal[a[1]] - t.constant * e.normal[a[1]];
s[a[0]] = c / l;
var u = t;
return Math.abs(t.normal[a[1]]) < Math.abs(e.normal[a[1]])  &&  (u = e), s[a[1]] = -(u.constant + s[a[0]] * u.normal[a[0]]) / u.normal[a[1]], isFinite(s[a[0]])  &&  isFinite(s[a[1]]) ? (r.normalize().multiplyScalar(1e5), new o.Line3(s.clone().sub(r), s.clone().add(r))) : null
}, r.rectLineMesh = function(t, e, n, i, a) {

var l = new o.Geometry;

function c(t, e) {

    l.vertices[t] ? (l.vertices[t].x = e.x, l.vertices[t].y = e.y, l.vertices[t].z = e.z) : l.vertices[t] = e.clone()
}
c(0, t);
var u = new o.Ray(t, i).pointProjection(e),
h = (new o.Vector3).crossVectors(i, n),
p = new o.Ray(t, h).pointProjection(e);
c(1, u), c(2, e), c(3, p), c(4, t);
var d = s.instance.getLineMaterial(a),
f = new o.Line(l, d);
return f.renderOrder = r.RENDER_ORDER.GHOST_SHAPE, f
}, r.polygonMesh = function(t, e, n) {

var i = null  !=  e  &&  e.geometry ? e.geometry : new o.Geometry;

function a(t, e) {

    i.vertices[t] ? (i.vertices[t].x = e.x, i.vertices[t].y = e.y, i.vertices[t].z = e.z) : i.vertices[t] = e.clone()
}
n = void 0   == =  n  ||  n;
for (var l = 0; l < t.length; l++) a(l, t[l]);
n  &&  a(t.length, t[0]);
var c = s.instance.getLineMaterial(s.LineID.Indicator),
u = new o.Line(i, c);
return u.renderOrder = r.RENDER_ORDER.GHOST_SHAPE, u
}, r.distanceToLine = function(t, e, n) {

var r = new o.Line3(e, n).closestPointToPoint(t);
return {

    distance: r.distanceTo(t),
    closestPoint: r,
    p1: e,
    p2: n,
    point: t
}
}, r.projection2DPaths = function(t, e) {

var n = t.normal.clone().multiplyScalar(t.constant),
r = t.xRay.clone().normalize(),
i = t.normal.clone().normalize(),
a = i.clone().cross(r).normalize();
r = a.clone().cross(i).normalize();
for (var s = new o.Vector3(0, 0, 0), l = new o.Ray(s, r), c = new o.Ray(s, a), u = new o.Ray(s, i), h = [], p = 0; p < e.length; p++) {

    for (var d = e[p], f = [], m = 0; m < d.length; m++) {

        var g = d[m].clone().add(n),
        v = l.directionDistance(g),
        y = c.directionDistance(g),
        b = u.directionDistance(g);
        g = new o.Vector3(v, y, b), f.push(g)
    }
h.push(f)
}
return h
}, r.projection2DPoint = function(t, e) {

var n = t.normal.clone().multiplyScalar(t.constant),
r = t.xRay.clone().normalize(),
i = t.normal.clone().normalize(),
a = i.clone().cross(r).normalize();
r = a.clone().cross(i).normalize();
var s = new o.Vector3(0, 0, 0),
l = new o.Ray(s, r),
c = new o.Ray(s, a),
u = new o.Ray(s, i),
h = e.clone().add(n),
p = l.directionDistance(h),
d = c.directionDistance(h),
f = u.directionDistance(h);
return new o.Vector3(p, d, f)
}, r.getPathsSharedEdges = function(t, e, n) {

for (var o = [], r = 0; r < e.length; r++)
for (var i = e.get(r), a = 0; a < n.length; a++)
for (var s = n.get(a).indices, l = 0; l < s.length - 1; l++)(i.containSegments([s[l], s[l + 1]])  ||  i.containsOverlapSegment(t, s[l], s[l + 1]))  &&  o.push([t.vertices[s[l]], t.vertices[s[l + 1]]]);
return o
}, r.polygonOnPlane = function(t, e, n) {

var i = t.getPlanePolyPath(e, 0),
a = i[0][0],
s = i[0][1],
l = i[0][2],
c = (new o.Plane).setFromCoplanarPoints(a, s, l);
return r.isTheSamePlane(c, n)
}, r.getUVConsistentInfo = function(t, e) {

if (!e  ||  0  ==  e.length) return {
};
for (var n = {
}, i = {
}, a = 0; a < e.length; a++) {

var s = e[a];
n[s.id] = s
}
var l = e[0],
c = l.getGraphicsPath();
return i[c] = {
}, i[c].consistentXRay = l.plane.xRay, i[c].isUVConsistent = !0, delete n[l.id],
function e(a) {

    var s = [],
    l = Math.cos(Math.PI / 4);
    for (var c in n) {

        var u = n[c],
        h = u.getGraphicsPath(),
        p = a.getGraphicsPath();
        i[h] = {
        };
    var d = r.getPathsSharedEdges(t, a, u);
    if (d.length > 0) {

        var f = d[0],
        m = (new o.Vector3).subVectors(f[1], f[0]).normalize();
        if (i[p]  &&  i[p].consistentXRay) {

            var g = i[p].consistentXRay;
            Math.abs(g.dot(m)) < l  ==  Math.abs(u.plane.xRay.dot(m)) < l ? (i[h].consistentXRay = u.plane.xRay, i[h].isUVConsistent = !0) : (i[h].consistentXRay = u.targetNormal.clone().cross(u.plane.xRay).normalize(), i[h].isUVConsistent = !1)
        }
    s.push(u), delete n[c]
}
}
for (var v = 0; v < s.length; v++) e(s[v])
}(l), i
}, r.projection3DPaths = function(t, e, n) {

var r = t.normal.clone().multiplyScalar(-t.constant),
i = t.xRay.clone().normalize(),
a = t.normal.clone().normalize(),
s = a.clone().cross(i).normalize();
i = s.clone().cross(a).normalize();
for (var l = [], c = n  &&  n.offsetXY ? n.offsetXY : {

    x: 0,
    y: 0
}, u = n  &&  n.scaleFactory ? n.scaleFactory : 1, h = 0; h < e.length; h++) {

for (var p = e[h], d = [], f = 0; f < p.length; f++) {

    var m = new o.Vector3((p[f].x + c.x) * u, (p[f].y + c.y) * u, 0),
    g = r.x + m.x * i.x + m.y * s.x + m.z * a.x,
    v = r.y + m.x * i.y + m.y * s.y + m.z * a.y,
    y = r.z + m.x * i.z + m.y * s.z + m.z * a.z;
    d.push(new o.Vector3(g, v, y))
}
l.push(d)
}
return l
}, r.projection3DPoint = function(t, e) {

var n = t.normal.clone().multiplyScalar(-t.constant),
r = t.xRay.clone().normalize(),
i = t.normal.clone().normalize(),
a = i.clone().cross(r).normalize();
r = a.clone().cross(i).normalize();
var s = new o.Vector3(e.x, e.y, 0),
l = n.x + s.x * r.x + s.y * a.x + s.z * i.x,
c = n.y + s.x * r.y + s.y * a.y + s.z * i.y,
u = n.z + s.x * r.z + s.y * a.z + s.z * i.z;
return new o.Vector3(l, c, u)
}, r.convert3DTo2D = function(t, e) {

return r.projection2DPaths(t.plane, e)
}, r.convert2DTo3D = function(t, e) {

return r.projection3DPaths(t.plane, e)
}, r.facePathToGeometry = function(t) {
}, r.isTheSameFace = function(t, e, n) {

return r.isTheSamePlane(t.plane, e.plane, n)
}, r.containsFace = function(t, e, n) {

for (var o = 0; o < t.length; o++)
if (r.isTheSameFace(t[o], e, n)) return o;
return -1
}, r.getAllContainedFaces = function(t, e, n) {

for (var o = [], i = 0; i < t.length; i++) r.isTheSameFace(t[i], e, n)  &&  o.push(t[i]);
return o
}, r.isPointOnPlane = function(t, e, n) {

return n = n  ||  u.global.PLANE_DISTANCE_TOLERENCE, Math.abs(t.distanceToPoint(e)) < n
}, r.adjustXRayWithNormal = function(t, e) {

return e.clone().cross(t).cross(e).normalize()
}, r.isTheSamePlane = function(t, e, n) {

null  ==  n  &&  (n = u.global.PLANE_DISTANCE_TOLERENCE);
var o = t.normal.clone().multiplyScalar(-t.constant),
r = e.distanceToPoint(o);
return h.isNormalParallel(t.normal.clone().normalize(), e.normal.clone().normalize())  &&  Math.abs(r) < n
}, r.pointProject = function(t, e, n) {

var i = f.worldToLocalMatrix(e, n.xRay, n.yRay, n.upNormal),
a = (i = r.projectionMatrix(e, n), (new o.Matrix4).getInverse(i)),
s = e.normal.clone().angleTo(n.upNormal),
l = Math.abs(Math.sin(s)) < u.global.DISTANCE_TOLERENCE ? -e.constant : e.constant,
c = (new o.Matrix4).makeTranslation(0, 0, l);
a.multiply(c);
var h = t.clone().applyMatrix4(i);
return new o.Vector3(h.x, h.y, 0).applyMatrix4(a)
}, r.isTheSampePolygon = function(t, e, o) {

var r = n(43),
i = t.polyPlane  &&  t.polyPlane.document ? t.polyPlane.document : o,
a = e.polyPlane  &&  e.polyPlane.document ? e.polyPlane.document : o,
s = function(t, e) {

    var n = t.toString();
    return n   == =  e.toString()  ||  n   == =  e.reverse().toString()
};
if (i  ==  a) {

    var l = t.indices.slice(0),
    c = e.indices.slice(0),
    u = l.length,
    p = c.length;
    if (u  ==  p) {

        if (s(l, c)) return !0
    } else if (1   == =  Math.abs(u - p)  &&  (u > p ? c.push(c[0]) : l.push(l[0]), s(l, c))) return !0
}

function d(t, e) {

    return i  ==  a ? t  ==  e : !(t > i.vertices.length - 1  ||  e > a.vertices.length - 1)  &&  h.isPointEqual(i.vertices[t], a.vertices[e])
}

function f(n) {

    for (var o = 0; o < t.loopLength; o++)
    if (!d(t.get(o), e.get(n + o))) return !1;
    return !0
}

function m(n) {

    for (var o = 0; o < t.loopLength; o++)
    if (!d(t.get(o), e.get(n - o))) return !1;
    return !0
}
if (t instanceof Array  &&  (t = new r(t)), e instanceof Array  &&  (e = new r(e)), t.loopLength  ==  e.loopLength) {

    for (var g = 0; g < t.length; g++)
    if (t.get(0)  ==  e.get(g)) return f(g)  ||  m(g);
    return !1
}
return !1
}, r.getCircleSegmentsCount = function(t, e) {

var n = 1,
o = t ? t.getRootDocument() : t;
switch (o  &&  o.unit) {

    case "cm":
    n = .01;
    break;
    case "mm":
    n = .001
}
return p.getCircleSegmentsCount(n, e)
}, r.isCounterClockwise = function(t) {

return ClipperLib.JS.AreaOfPolygons(t) < 0
}, r.getLineMeshWithMaterial = function(t, e) {

if (e instanceof o.LineMaterial) {

    var n = [];
    t.forEach((function(t) {

        n.push(t.x, t.y, t.z)
    }));
var i = new o.LineGeometry;
i.setPositions(n);
var a = new o.Line2(i, e);
return a.computeLineDistances(), a.renderOrder = r.RENDER_ORDER.COMMON_FACE, a.geometry.boundingBox = null, a
}
for (var s = new o.BufferGeometry, l = new Float32Array(3 * t.length), c = 0, u = 0; u < t.length; u++) l[c++] = t[u].x, l[c++] = t[u].y, l[c++] = t[u].z;
var h = new o.BufferAttribute(l, 3);
s.addAttribute("position", h), c = 0;
var p = new Uint32Array(2 * (t.length - 1));
for (u = 0; u < t.length - 1; u++) p[c++] = u, p[c++] = u + 1;
s.setIndex(new o.BufferAttribute(p, 1));
var d = new o.LineSegments(s, e);
return d.renderOrder = r.RENDER_ORDER.COMMON_FACE, d
}, r.getLineMesh = function(t, e) {

var n = s.instance.getLineMaterial(e);
return n  &&  n instanceof o.LineBasicMaterial  &&  (n.depthTest = !1, n.depthWrite = !1, n.transparent = !0), r.getLineMeshWithMaterial(t, n)
}, r.getLineMeshFromSegments = function(t, e) {

for (var n = new o.BufferGeometry, i = new Float32Array(3 * t.length), a = 0, l = 0; l < t.length; l++) i[a++] = t[l].x, i[a++] = t[l].y, i[a++] = t[l].z;
var c = new o.BufferAttribute(i, 3);
n.addAttribute("position", c), a = 0;
var u = new Uint32Array(t.length - 1);
for (l = 0; l < t.length - 1; l++) u[l] = l;
n.setIndex(new o.BufferAttribute(u, 1));
var h = s.instance.getLineMaterial(e),
p = new o.LineSegments(n, h);
return p.renderOrder = r.RENDER_ORDER.COMMON_FACE, p
}, r.createPointsMesh = function(t) {

for (var e = new o.BufferGeometry, n = new Float32Array(3 * t.length), i = 0; i < t.length; i++) {

    var a = t[i];
    n[3 * i] = a.x, n[3 * i + 1] = a.y, n[3 * i + 2] = a.z
}
var s = new o.BufferAttribute(n, 3);
e.addAttribute("position", s);
var l = new o.PointsMaterial({

    size: 5
}),
c = new o.Points(e, l);
return c.renderOrder = r.RENDER_ORDER.POINT, c.priority = r.RAYCAST_PRIORITY.POINT, c
}, r.getPoint = function(t, e) {

return c.getVertexFromGeometry(t, e)
}, r.getDirectionLength = function(t, e, n) {

var o = e.clone().sub(t),
r = o.length();
return o.normalize(), n.normalize(), r * (h.isNormalSameDirection(o, n) ? 1 : -1)
}, r.planeContainsLine = function(t, e, n) {

return Math.abs(t.distanceToPoint(e)) < u.global.PLANE_DISTANCE_TOLERENCE  &&  Math.abs(t.distanceToPoint(n)) < u.global.PLANE_DISTANCE_TOLERENCE
}, r.createSortablePolyPlanes = function(t, e) {

for (var n = e.getOrigin(), o = [], r = 0; r < t.length; r++) {

    var i = t[r],
    a = e.plane.distanceToPoint(i.getOrigin()),
    s = i.getOrigin().sub(n).normalize(),
    l = h.isNormalSameDirection(s, e.plane.normal) ? 1 : -1;
    o.push({

        distance: Math.abs(a),
        polyPlane: i,
        sign: l
    })
}
return o
}, r.formatSubjectPath = function(t) {

for (var e = -1, n = 0, o = 0; o < t.length; o++) {

    var r = ClipperLib.JS.AreaOfPolygon(t[o]);
    r < 0  &&  t[o].reverse(), Math.abs(r) > n  &&  (n = Math.abs(r), e = o)
}
if (0  !=  e) {

    var i = t[e];
    t.splice(e, 1), t.splice(0, 0, i)
}
}, r.hasInterSection = function(t, e) {

var o = n(10);
r.formatSubjectPath(t), r.formatSubjectPath(e), ClipperLib.JS.ScaleUpPaths(t, o.SCALE_FACTOR), ClipperLib.JS.ScaleUpPaths(e, o.SCALE_FACTOR);
var i = new ClipperLib.Clipper,
a = new ClipperLib.Paths;
return i.AddPaths(t, ClipperLib.PolyType.ptSubject, !0), i.AddPaths(e, ClipperLib.PolyType.ptClip, !0), i.Execute(ClipperLib.ClipType.ctIntersection, a, ClipperLib.PolyFillType.pftEvenOdd, ClipperLib.PolyFillType.pftNonZero), ClipperLib.JS.ScaleDownPaths(t, o.SCALE_FACTOR), ClipperLib.JS.ScaleDownPaths(e, o.SCALE_FACTOR), Math.abs(ClipperLib.JS.AreaOfPolygons(a)) > 10 * u.global.DISTANCE_TOLERENCE
}, r.areaOfPath2d = function(t) {

return ClipperLib.JS.AreaOfPolygons(t)
}, r.boundsOfPath2d = function(t, e) {

return ClipperLib.JS.BoundsOfPaths(t, e)
}, r.perimeterOfPath2d = function(t, e, n) {

return ClipperLib.JS.PerimeterOfPaths(t, e, n)
}, r.simplifyPath = function(t, e) {

null  !=  e  &&  r.scaleUpPathArray([t], e);
var n = ClipperLib.Clipper.SimplifyPolygons(t, ClipperLib.PolyFillType.pftEvenOdd);
return null  !=  e  &&  (r.scaleDownPathArray([t], e), ClipperLib.JS.ScaleDownPaths(n, e)), n
}, r.getReasonableXRay = function(t, e) {

var n = [
    [new o.Vector3(1, 0, 0), new o.Vector3(0, 1, 0)],
    [new o.Vector3(-1, 0, 0), new o.Vector3(0, -1, 0)],
    [new o.Vector3(0, 1, 0), new o.Vector3(-1, 0, 0)],
    [new o.Vector3(0, -1, 0), new o.Vector3(1, 0, 0)],
    [new o.Vector3(0, 0, 1), new o.Vector3(1, 0, 0)],
    [new o.Vector3(0, 0, -1), new o.Vector3(-1, 0, 0)]
].reduce((function(e, n) {

return t.dot(e[0]) < t.dot(n[0]) ? n : e
})),
r = (new o.Vector3).crossVectors(t, n[1]).cross(t).normalize();
if (e) {

    var i = p.getPlaneFromPolygon(e);
    if (i) {

        h.isNormalSameDirection(i.normal, t)  ||  i.negate();
        var a = p.getPolygonBoundingBox3d(e).center,
        s = (new o.Vector3).addVectors(a, r),
        l = i.projectPoint(s);
        r = (new o.Vector3).subVectors(l, a).normalize()
    }
}
return r
}, r.simplifyPath_old = function(t, e) {

null  !=  e  &&  r.scaleUpPathArray([t], e);
var n = ClipperLib.Clipper.SimplifyPolygons(t, ClipperLib.PolyFillType.pftEvenOdd);
null  !=  e  &&  (r.scaleDownPathArray([t], e), ClipperLib.JS.ScaleDownPaths(n, e));
var i = t.reduce((function(t, e) {

    return e instanceof Array ? t.concat(e.reduce((function(t, e) {

        return t.push(e), t
    }), [])) : (t.push(e), t)
}), []);

function a(t, e) {

    return Math.sqrt((t.x - e.x) * (t.x - e.x) + (t.y - e.y) * (t.y - e.y))
}
for (var s = new o.Vector3, l = new o.Vector3, c = 0; c < n.length; c++) {

    var h = n[c],
    p = [],
    d = h.length;
    a(h[0], h[h.length - 1]) < 1e-8  &&  (d = h.length - 1);
    for (var f = 0; f < d; f++) {

        var m = f   == =  h.length - 1 ? h[0] : h[f];
        s.x = h[f].x, s.y = h[f].y, l.x = m.x, l.y = m.y;
        var g = new o.Line3(s, l),
        v = i.filter((function(t) {

            var e = g.closestPointToPointParameter(t);
            if (0 < e  &&  e < 1) {

                var n = g.at(e);
                if (n.distanceTo(t) < u.global.DISTANCE_TOLERENCE  &&  n.distanceTo(s) > u.global.DISTANCE_TOLERENCE  &&  n.distanceTo(l) > u.global.DISTANCE_TOLERENCE) return !0
            }
        return !1
    })).map((function(t) {

    return {

        param: g.closestPointToPointParameter(t),
        point: t
    }
}));
v.sort((function(t, e) {

    return t.param - e.param
})), p.push(h[f]), v.forEach((function(t) {

p.push(t.point)
}))
}
n[c] = p
}
return n
}, r.clonePath = function(t) {

for (var e = [], n = 0; n < t.length; n++) {

    for (var o = [], r = 0; r < t[n].length; r++) {

        var i = t[n].clone();
        o.push(i)
    }
e.push(o)
}
return e
}, r.isPerpendicular = function(t, e) {

return Math.abs(t.normalize().dot(e.normalize())) < u.global.DISTANCE_TOLERENCE
}, r.toPath2ds = function(t, e) {

for (var n = [], o = 0; o < e.length; o++) {

    var i = r.projection2DPaths(t, e[o]);
    n.push(i)
}
return n
}, r.unionPaths = function(t) {

var e = e  ||  i.SCALE_FACTOR;
r.scaleUpPathArray(t, e);
for (var n = t[0], o = 1; o < t.length; o++) n = r.unionPath(n, t[o]);
return r.scaleDownPathArray(t, e), ClipperLib.JS.ScaleDownPaths(n, e), n
}, r.toClipperPrecision = function(t, e) {

e = e  ||  i.SCALE_FACTOR, r.scaleUpPathArray(t, e), r.scaleDownPathArray(t, e)
}, r.scaleUpPathArray = function(t, e) {

e = e  ||  i.SCALE_FACTOR;
for (var n = 0; n < t.length; n++) ClipperLib.JS.ScaleUpPaths(t[n], e)
}, r.scaleDownPathArray = function(t, e) {

e = e  ||  i.SCALE_FACTOR;
for (var n = 0; n < t.length; n++) ClipperLib.JS.ScaleDownPaths(t[n], e)
}, r._booleanPath = function(t, e, n, o, i, a) {

null  !=  a  &&  (ClipperLib.JS.ScaleUpPaths(t, a), ClipperLib.JS.ScaleUpPaths(n, a));
var s = new ClipperLib.Clipper,
l = new ClipperLib.Paths;
return s.StrictlySimple = !0, r.formatSubjectPath(t), r.formatSubjectPath(n), s.AddPaths(t, e, !0), s.AddPaths(n, o, !0), s.Execute(i, l, ClipperLib.PolyFillType.pftEvenOdd, ClipperLib.PolyFillType.pftNonZero), null  !=  a  &&  (ClipperLib.JS.ScaleDownPaths(t, a), ClipperLib.JS.ScaleDownPaths(n, a), ClipperLib.JS.ScaleDownPaths(l, a)), r.formatSubjectPath(l), l
}, r.unionPath = function(t, e, n) {

return r._booleanPath(t, ClipperLib.PolyType.ptSubject, e, ClipperLib.PolyType.ptClip, ClipperLib.ClipType.ctUnion, n)
}, r.subtractPath = function(t, e, n) {

return r._booleanPath(t, ClipperLib.PolyType.ptSubject, e, ClipperLib.PolyType.ptClip, ClipperLib.ClipType.ctDifference, n)
}, r.subtractPathAsSubject = function(t, e, n) {

return r._booleanPath(t, ClipperLib.PolyType.ptSubject, e, ClipperLib.PolyType.ptSubject, ClipperLib.ClipType.ctDifference, n)
}, r.pathContainsPath = function(t, e, n) {

null  !=  n  &&  (ClipperLib.JS.ScaleUpPaths(t, n), ClipperLib.JS.ScaleUpPaths(e, n));
for (var o = !1, r = !1, i = 0; i < e.length  &&  0  ==  o; i++)
for (var a = 0; a < e[i].length; a++) {

    var s = e[i][a];
    if (t[0]  &&  0  ==  ClipperLib.Clipper.PointInPolygon(s, t[0])) {

        r = !1, o = !0;
        break
    }
if (t  &&  t.length > 1) {

    for (var l = !1, c = 1; c < t.length; c++)
    if (1  ==  ClipperLib.Clipper.PointInPolygon(s, t[c])) {

        l = !0;
        break
    }
if (1  ==  l) {

    r = !1, o = !0;
    break
}
}
}
return 0  ==  o  &&  (r = !0), null  !=  n  &&  (ClipperLib.JS.ScaleDownPaths(t, n), ClipperLib.JS.ScaleDownPaths(e, n)), r
}, r.getPathSegment = function(t, e, n) {

var i = t.geometry;
if (i instanceof o.BufferGeometry) {

    var a = i.getIndex();
    if (!a) return;
    var s = a.array[e],
    l = a.array[e + 1];
    if (!n) {

        var c = r.getDocumentIndexFromGeometry(i, s);
        s = null  !=  c ? c : s;
        var u = r.getDocumentIndexFromGeometry(i, l);
        l = null  !=  u ? u : l
    }
return [s, l]
}
}, r.getSketchModelDataFromMergedInfo = function(t, e) {

var n = Object.keys(t);
n.sort();
for (var o = 0; o < n.length; ++o) {

    if (e  ==  n[o]) return {

        sketchModelData: t[n[o]],
        startIndex: parseInt(n[o])
    };
if (e < n[o]  &&  o > 0) return {

    sketchModelData: t[n[o - 1]],
    startIndex: parseInt(n[o - 1])
}
}
return {

    sketchModelData: n.length > 0 ? t[n[n.length - 1]] : void 0,
    startIndex: n.length > 0 ? parseInt(n[n.length - 1]) : -1
}
}, r.getDocumentIndexFromGeometry = function(t, e) {

var n = e;
if (t.sketchModelData  &&  t.sketchModelData.graphicsDocumentIndexMap) n = t.sketchModelData.graphicsDocumentIndexMap.get(e);
else if (t.mergedSketchModelDatas) {

    var o = r.getSketchModelDataFromMergedInfo(t.mergedSketchModelDatas, e),
    i = o.sketchModelData;
    i  &&  (n = i.graphicsDocumentIndexMap.get(e - o.startIndex))
}
return n
}, r.getGeometryIndexFromDocument = function(t, e) {

var n = e;
return t.sketchModelData  &&  t.sketchModelData.documentGraphicsIndexMap  &&  (n = t.sketchModelData.documentGraphicsIndexMap.get(e)), n
}, r.getLineSegment = function(t, e) {

var n = t.getIndex();

function o(t, e, n) {

    var o = r.getDocumentIndexFromGeometry(t, e);
    e = null  !=  o ? o : e;
    var i = r.getDocumentIndexFromGeometry(t, n);
    return [e, n = null  !=  i ? i : n]
}
if (n) {

    var i = n.array[e],
    a = n.array[e + 1];
    return {

        position: [c.getVertexFromGeometry(t, i), c.getVertexFromGeometry(t, a)],
        index: o(t, i, a)
    }
}
var s = t.vertices;
return s  &&  s.length ? {

    position: [e < s.length ? s[e] : void 0, e + 1 < s.length ? s[e + 1] : void 0],
    index: o(t, e, e + 1)
} : {

position: []
}
}, r.lineIntersectionPoint = function(t, e, n, r, i) {

var a = n.clone().sub(r).normalize(),
s = new o.Ray(n, a),
l = new o.Ray(n, a.clone().negate()),
c = e.clone().sub(t).clone().cross(a).normalize().multiplyScalar(10),
u = (new o.Plane).setFromCoplanarPoints(t, e, c),
h = s.intersectPlane(u)  ||  l.intersectPlane(u);
if (h  &&  d.isPointOnLineSegment(h, new o.Line3(t, e))) {

    if (i  &&  !d.isPointOnLineSegment(h, new o.Line3(n, r))) return;
    return h
}
}, r.isPointInPolygon2D = function(t, e) {

if (!e  ||  e.length < 3) return !1;
for (var n = !1, o = e.length, r = 0, i = o - 1; r < o; i = r++) e[r].y > t.y  !=  e[i].y > t.y  &&  t.x < (e[i].x - e[r].x) * (t.y - e[r].y) / (e[i].y - e[r].y) + e[r].x  &&  (n = !n);
return n
}, r.lineSegmentIntersectPlane = function(t, e, n) {

var r = e.clone().sub(t).normalize(),
i = new o.Ray(t, r).intersectPlane(n);
if (i  &&  d.isPointOnLineSegment(i, new o.Line3(t, e))) return i
}, r.getPlane = function(t) {

for (var e = t[0], n = e[0], r = e[1], i = r.clone().sub(n).normalize(), a = 2; a < e.length; a++) {

    var s = e[a],
    l = s.clone().sub(r).normalize();
    if (!h.isNormalParallel(i, l)) {

        var c = (new o.Plane).setFromCoplanarPoints(n, r, s);
        return c.xRay = (new o.Vector3).subVectors(n, r), c
    }
}
}, r.getArea = function(t, e, n, o) {

var i = [
    [t, e, n]
],
a = r.projection2DPaths(o, i);
return ClipperLib.JS.AreaOfPolygons(a)
}, r.sortSmoothPaths = function(t) {

if (arguments.length > 1  &&  void 0  ! ==   arguments[1]  &&  arguments[1]  &&  t.some((function(t) {

    return t.leftChainId  ||  t.rightChainId
}))) {

var e = t[0].document.getRootDocument().getPolyPathes(!0, !0, !0).idMap;
return t.forEach((function(t) {

    t.leftChainId  &&  (t.leftChain = e ? e[t.leftChainId] : t.document.getPolyPathById(t.leftChainId)), t.rightChainId  &&  (t.rightChain = e ? e[t.rightChainId] : t.document.getPolyPathById(t.rightChainId))
})), []
}
for (var n = []; t.length > 0;) {

    var o = t.pop(),
    i = r.getAllConnectedSmoothFace(t, o);
    n.push(i)
}
return n
}, r.getSmoothFaceSet = function(t, e) {

for (var n = r.getAllConnectedSmoothFace(t, e), o = [], i = c.uuid(); n  &&  n.visitId  !=  i;) o.push(n), n.visitId = i, n = n.rightChain;
return o
}, r.getAllConnectedSmoothFace = function(t, e) {

var n, o, r = e.customData.smoothSegmentInfo;

function i(e, n) {

    e.leftChain = void 0;
    for (var o = 0; o < t.length; o++) {

        var a = t[o];
        if (a  &&  a.isSmoothFace()  &&  a.customData.smoothEdge  &&  (!r  ||  m.isTheSameSegment(r, a.customData.smoothSegmentInfo))) {

            var s = a.customData.smoothEdge;
            s[0]  ==  n ? (t.splice(o, 1), e.leftChain = a, a.rightChain = e, i(a, s[1])) : s[1]  ==  n  &&  (t.splice(o, 1), e.leftChain = a, a.rightChain = e, i(a, s[0]))
        }
}
}

function a(e, n) {

    e.rightChain = void 0;
    for (var o = 0; o < t.length; o++) {

        var i = t[o];
        if (i  &&  i.isSmoothFace()  &&  i.customData.smoothEdge  &&  (!r  ||  m.isTheSameSegment(r, i.customData.smoothSegmentInfo))) {

            var s = i.customData.smoothEdge;
            s[0]  ==  n ? (t.splice(o, 1), e.rightChain = i, i.leftChain = e, a(i, s[1])) : s[1]  ==  n  &&  (t.splice(o, 1), e.rightChain = i, i.leftChain = e, a(i, s[0]))
        }
}
}
e.leftChain = void 0, e.rightChain = void 0, o = (n = e).customData.smoothEdge, i(n, o[0]), t.length > 0  &&  a(n, o[1]);
var s = function t(n) {

    return null  !=  n.leftChain  &&  n.leftChain  !=  e ? t(n.leftChain) : n
}(e);
return s
}, r.getSmoothEdgeSet = function(t) {

for (var e = [], n = 0; n < t.length; ++n) {

    var o = [],
    i = t.get(n),
    a = i.smoothMap.clone(),
    s = [];
    if (i.smoothMap.forEach((function(t, e, n) {

        (i.indices.indexOf(parseInt(t)) < 0  ||  i.indices.indexOf(parseInt(t)) < 0)  &&  s.push(i.smoothMap.key(t, e))
    })), s.forEach((function(t) {

    delete a[t]
})), 0  !=  a.length()) {

for (var l = [], c = 0; c < i.length; ++c)
if (!(l.indexOf(i.indices[c])  >=  0  &&  l.indexOf(i.indices[c + 1])  >=  0)) {

    var u = r.getAllConnectedSmoothEdge(t.polyPlane.document, a, [i.indices[c], i.indices[c + 1]], t.polyPlane);
    if (l.push(i.indices[c]), l.push(i.indices[c + 1]), u.edgeMap.forEach((function(t, e, n) {

        t = parseInt(t), e = parseInt(e), a.remove(t, e), l.push(t), l.push(e)
    })), u.pathList.length > 0  &&  o.push(u.pathList), 0  ==  a.length()) break
}
e = e.concat(o)
}
}
return e
}, r.getAllConnectedPaths = function(t, e) {

var n = new Set;
n.add(e.id);
var o = [],
r = new Set;
return function e(i) {

    n.add(i.id), i.subPaths.forEach((function(i) {

        for (var a = i.indices.length, s = 0; s < a; ++s) {

            var l = s + 1 < a ? s + 1 : 0;
            o.push(i.indices[s], i.indices[l]), r.add(i.indices[s]), r.add(i.indices[l]);
            var c = [i.indices[s], i.indices[l]];
            t.getSegmentSubPath(c).forEach((function(t) {

                n.has(t.polyPath.id)  ||  e(t.polyPath)
            }))
    }
}))
}(e), {

lineSegments: o,
indices: r,
polyPaths: n
}
}, r.getAllConnectedSmoothEdge = function(t, e, n, o) {

var r = new l,
i = n[0],
a = n[1],
s = e.get(i, a);
if (!s) return {

    edgeMap: r,
    pathList: []
};
var c = s.smoothSegmentInfo,
u = [i, a];
return r.add(i, a, {

    edges: [i, a]
}), s  &&  s.smooth  &&  (function t(e, n, o) {

var i = e.getEdges(n, o),
a = Object.keys(i);
if (a.length > 0) {

    var s = parseInt(a[0]);
    if (r.get(s, n)) return;
    if (c  &&  !m.isTheSameSegment(c, i[a[0]].smoothSegmentInfo)) return;
    r.add(s, n, {

        edges: [s, n]
    }), u.splice(0, 0, s), t(e, s, n)
}
}(e, i, a), r.add(i, a, {

edges: [i, a]
}), function t(e, n, o) {

var i = e.getEdges(n, o),
a = Object.keys(i);
if (a.length > 0) {

    var s = parseInt(a[0]);
    if (r.get(s, n)) return;
    if (c  &&  !m.isTheSameSegment(c, i[a[0]].smoothSegmentInfo)) return;
    r.add(s, n, {

        edges: [s, n]
    }), u.push(s), t(e, s, n)
}
}(e, a, i)), {

edgeMap: r,
pathList: u
}
}, r.areSubPathsTheSame = function(t, e) {

var n = new Set,
o = t.length   == =  e.length;
if (o) {

    for (var r = 0; r < t.length; ++r) {

        for (var i = !1, a = 0; a < e.length; ++a)
        if (t[r].indices.toString()   == =  e[a].indices.toString()) {

            i = !0, n.add(a);
            break
        }
    if (!i) {

        o = !1;
        break
    }
}
o = t.length   == =  n.size
}
return o
}, r.getChainedPolyPaths = function(t) {

var e = [t];
if (t  &&  t.isSmoothFace()) {

    for (var n = t.leftChain; n  &&  (e.push(n), (r = n.leftChain)  !=  n);) n = r;
    for (var o = t.rightChain; o;) {

        var r;
        if (e.push(o), (r = o.rightChain)  ==  o) break;
        o = r
    }
}
return e
}, r.getSegmentIndex = function(t, e, n) {

if (t instanceof o.BufferGeometry) {

    var i = t.getIndex(),
    a = r.getGeometryIndexFromDocument(t, e);
    a = null  !=  a ? a : e;
    var s = r.getGeometryIndexFromDocument(t, n);
    s = null  !=  s ? s : n;
    for (var l = 0; l < i.count - 1; l++) {

        var c = 2 * l;
        if (i.array[c]  ==  a  &&  i.array[c + 1]  ==  s  ||  i.array[c]  ==  s  &&  i.array[c + 1]  ==  a) return l
    }
return -1
}
}, r.format2DData = function(t) {

for (var e = n(39), r = n(10), i = n(21), a = new e, s = new r(new o.Plane(new o.Vector3(0, 0, 1), 0), a, new o.Vector3(1, 0, 0)), l = 0; l < t.length; l++)
for (var c = 0; c < t[l].length; c++) {

    var u = t[l][c];
    u instanceof o.Vector3 ? a.verticeMap.put(u) : u instanceof ClipperLib.IntPoint  &&  a.verticeMap.put(u.toVector3())
}
var h = i.mapingToIndices(a, t),
p = new i(h, a, new o.Vector3(0, 0, 1));
p.plane = s.plane, s.add(p), a.polyPlanes.push(s), a.breakAllCommonEdges();
var d = p.decoupleSelfInteraction(),
f = [];
for (l = 0; l < d.length; l++) d[l].validate()  &&  d[l].get3DPath().length > 0  &&  f.push(d[l].get3DPath());
return f
}, r.createCircleCenter = function(t, e, n) {

if (!h.isNormalParallel(t.clone().sub(e).normalize(), n.clone().sub(e).normalize())) return c.createCircleCenter(t, e, n)
}, r.getDiscretedPathsByArcInfo = function(t, e, n, i, s) {

for (var l = t ? t.getRootDocument() : t, c = l ? l.apiVersion : 0, u = e.slice(), p = [], d = 0; d < i.length; ++d) {

    var f = i[d];
    if (f  &&  f.start  &&  f.end) {

        var m = new o.Vector3(f.start.x, f.start.y, f.start.z),
        g = new o.Vector3(f.end.x, f.end.y, f.end.z),
        v = [],
        y = (new o.Vector3).addVectors(m, g).multiplyScalar(.5),
        b = (new o.Vector3).subVectors(g, m).normalize(),
        x = new a;
        x.putArray(u);
        var w = x.contains(m),
        P = x.contains(g);
        if (h.isPointEqual(m, g)  &&  null  !=  w  &&  null  !=  P) {

            var E = f.center,
            S = m.clone(),
            D = g.clone(),
            k = (new o.Vector3).subVectors(S, E),
            M = f.segments  ||  48;
            c > .1  &&  (M = r.getCircleSegmentsCount(t, f.radius), f.segments = M);
            var _ = 2 * -Math.PI / M,
            C = [];
            if (f.isEllipse) {

                var I = n.xRay,
                N = (new o.Vector3).crossVectors(I, n.normal);
                D = S = new o.Ray(m, I).pointProjection(g).clone();
                var T = (new o.Vector3).subVectors(S.clone(), f.center.clone()).length(),
                R = new o.Ray(m, N).pointProjection(g).clone(),
                L = (new o.Vector3).subVectors(R.clone(), E.clone()).length(),
                O = T / L;
                M = 64, C.push(S);
                var A = 0,
                z = 0;
                _ = -Math.PI / M;
                for (var B = [], F = [], V = 0; V < M; V++) {

                    var j = k.clone(),
                    H = k.applyAxisAngle(workplane.plane.normal, _).normalize();
                    z = A, A  +=  _;
                    var U = Math.tan(A),
                    G = T * L / Math.sqrt(L * L + U * U * T * T),
                    W = U * G;
                    if (O > 1  &&  Math.abs(U) < 1  ||  O < 1  &&  Math.abs(U) > 1) {

                        var Y = 1;
                        (this.aspect > 1  &&  Math.abs(U) < 1  ||  this.aspect < 1  &&  Math.abs(U) > 1)  &&  (this.aspect  >=  2  &&  Math.abs(U) < .57735  &&  (Y = 2), this.aspect  >=  3  &&  Math.abs(U) < .36397  &&  (Y = 4), this.aspect  <=  .5  &&  Math.abs(U) > 1.73205  &&  (Y = 2), this.aspect  <=  .35  &&  Math.abs(U) > 2.7474  &&  (Y = 4));
                        for (var J = _ / Y, X = z + J, q = 0; q < Y; q++) {

                            var Z = j.applyAxisAngle(workplane.plane.normal, J).normalize(),
                            K = Math.tan(X);
                            X  +=  J;
                            var Q = T * L / Math.sqrt(L * L + K * K * T * T),
                            $ = K * Q,
                            tt = Math.sqrt(Q * Q + $ * $),
                            et = new o.Vector3(E.x, E.y, E.z).add(Z.clone().multiplyScalar(tt)),
                            nt = new o.Vector3(E.x, E.y, E.z).add(Z.clone().multiplyScalar(-tt));
                            B.push(et), F.push(nt)
                        }
                }
            var ot = Math.sqrt(G * G + W * W),
            rt = new o.Vector3(E.x, E.y, E.z).add(H.clone().multiplyScalar(ot)),
            it = new o.Vector3(E.x, E.y, E.z).add(H.clone().multiplyScalar(-ot));
            B.push(rt), F.push(it)
        }(C = C.concat(B).concat(F)).push(D)
} else {

C.push(S);
for (var at = 0; at < M - 1; at++) {

    var st = k.applyAxisAngle(n.normal, _);
    C.push(new o.Vector3(E.x, E.y, E.z).add(st))
}
C.push(D), s  &&  C.reverse()
}
return {

    smoothDatas: [C],
    discretedPath: C
}
}
if (null  !=  w  &&  null  !=  P) {

    1  !=  Math.abs(w - P)  &&  h.isPointEqual(u[0], u[u.length - 1])  &&  (0  ==  P ? P = u.length - 1 : 0  ==  w  &&  (w = u.length - 1));
    var lt = m.distanceTo(g) / 2,
    ct = f.center;
    if (null  ==  ct  &&  f.radius) {

        var ut = f.radius,
        ht = n.normal.clone().cross(b);
        ct = new o.Ray(y, ht).at(Math.sqrt(ut * ut - lt * lt))
    }
if (ct) {

    var pt = (new o.Vector3).subVectors(m, ct),
    dt = (new o.Vector3).subVectors(g, ct),
    ft = (new o.Vector3).crossVectors(pt, dt),
    mt = pt.angleTo(dt);
    ft.dot(n.normal) > 0  &&  (mt = -mt, mt  +=  2 * Math.PI);
    var gt = f.segments;
    null  ==  gt  &&  (gt = 12), c > .1  &&  (gt = r.getCircleSegmentsCount(t, f.radius), (gt = Math.round(gt * mt / (2 * Math.PI))) < 12  &&  (gt = 12), f.segments = gt);
    for (var vt = -mt / gt, yt = [], bt = 0; bt < gt - 1; bt++) {

        var xt = pt.applyAxisAngle(n.normal, vt);
        yt.push(new o.Vector3(ct.x, ct.y, ct.z).add(xt))
    }
w - P  ==  1  &&  u.splice.apply(u, [w, 0].concat(yt.slice().reverse())), P - w  ==  1  &&  u.splice.apply(u, [P, 0].concat(yt)), v.push(m), (v = v.concat(yt)).push(g), p.push(v)
}
}
}
}
return {

    smoothDatas: p,
    discretedPath: u
}
}, r.createSmoothMapFromPath3ds = function(t, e, n) {

var o = t.verticeMap,
r = new l,
i = 0;
return e.forEach((function(t) {

    for (var e = n ? n[i] : void 0, a = 0; a < t.length - 1; a++) {

        var s = o.contains(t[a]),
        l = o.contains(t[a + 1]);
        void 0  ! ==   s  &&  void 0  ! ==   l  &&  s  ! ==   l  &&  r.add(s, l, {

            smooth: !0,
            smoothSegmentInfo: e
        })
}++i
})), r
}, r.adjustSmoothMapForIntersection = function(t, e, n) {

var r = [],
i = [];
Object.keys(n).forEach((function(a) {

    var s = n.splitKeyToValues(a),
    l = n[a];
    if (2   == =  s.length)
    for (var c = 0; c < e.length; ++c) {

        var u = e.get(c),
        h = u.getIndicePostion(s[0]),
        p = u.getIndicePostion(s[1]),
        f = t.vertices[s[0]],
        m = t.vertices[s[1]],
        g = function(t) {

            var e = new o.Line3(f, m);
            return d.isPointOnLineSegment(t, e)
        },
    v = u.get(0)   == =  u.get(u.length - 1),
    y = [];
    !(null  !=  h  &&  null  !=  p  &&  Math.abs(h - p) > 1)  ||  v  &&  0   == =  h  &&  p   == =  u.length - 2  ||  v  &&  0   == =  p  &&  h   == =  u.length - 2 ? null  !=  h  &&  null  ==  p ? y.push(h) : null  !=  p  &&  null  ==  h  &&  y.push(p) : (y.push(h), y.push(p)), y.length > 0  &&  (i.push([s[0], s[1]]), y.forEach((function(e) {

        var n = u.get(e),
        o = u.get(e + 1),
        i = u.get(e - 1);
        g(t.vertices[o])  &&  r.push({

            indices: [n, o],
            info: l
        }), g(t.vertices[i])  &&  r.push({

        indices: [n, i],
        info: l
    })
})))
}
})), i.forEach((function(t) {

n.remove(t[0], t[1])
})), r.forEach((function(t) {

n.add(t.indices[0], t.indices[1], t.info)
}))
}, r.createSmoothEdgeIndicesFromSmoothVertices = function(t, e) {

var n = [],
o = t.verticeMap;
return e.forEach((function(t) {

    var e = o.contains(t);
    void 0  ! ==   e  &&  n.push(e)
})), n
}, r.findPolyPlaneFromSegmentInfos = function(t, e) {

if (e  &&  e.length) {

    var n = [];
    if (e.forEach((function(e) {

        if (e.edges  &&  e.edges.length  >=  2  &&  e.index) {

            var o = [],
            r = [];
            e.edges.forEach((function(n) {

                t.getSegmentSubPath([n, e.index]).forEach((function(t) {

                    r.includes(t.polyPath.id)  ||  (o.push(t), r.push(t.polyPath.id))
                }))
        })), n.push(o)
}
})), n.length  >=  2) {

for (var o, r, i = n[0], a = n[1], s = 0, l = 0, c = i.length; l < c; l++)
for (var u = i[l].polyPath.id, h = 0, p = a.length; h < p; h++) u   == =  a[h].polyPath.id  &&  (o = i[l].polyPath, r = i[l].polyPlane, s++);
if (1   == =  s) {

    for (var d = 2, f = n.length; d < f; d++) {

        for (var m = n[d], g = !1, v = 0; v < m.length; v++) m[v].polyPath.id   == =  o.id  &&  (g = !0);
        if (!g) {

            o = void 0, r = void 0;
            break
        }
}
return r
}
}
}
}, r.computeLineArcIntersectInfo = function(t, e, n, r) {

var i = !(arguments.length > 4  &&  void 0  ! ==   arguments[4])  ||  arguments[4],
a = i ? new o.Line3(t[t.length - 1], t[t.length - 2]) : new o.Line3(t[0], t[1]),
s = 0,
l = r / 2 - e.length / 2;
if (i)
for (var c = e[0].distanceTo(t[t.length - 1]), u = 1; u  <=  Math.floor(r / 2) + 1; ++u) {

    var h = e[u],
    p = a.closestPointToPoint(h),
    f = h.distanceTo(p);
    if (s = u - 1, !(f < c)) break;
    c = f
} else {

s = e.length - 1;
for (var m = e[e.length - 1].distanceTo(t[0]), g = e.length - 2; g  >=  Math.floor(e.length / 2 - l); --g) {

    var v = e[g],
    y = a.closestPointToPoint(v),
    b = v.distanceTo(y);
    if (s = g + 1, !(b < m)) break;
    m = b
}
}
if (s > 0) {

    var x = new o.Line3(e[s], e[s - 1]),
    w = d.getIntersection(x, a, !0, !0);
    if (w) {

        var P = (new o.Vector3).subVectors(n, w).cross((new o.Vector3).subVectors(a.start, a.end)).normalize().cross((new o.Vector3).subVectors(w, n)).normalize();
        return {

            intersectPt: w,
            crossPlane: (new o.Plane).setFromNormalAndCoplanarPoint(P, w),
            arcIntersectEndIndex: i ? s : s - 1
        }
}
}
if (s < e.length - 1) {

    var E = new o.Line3(e[s], e[s + 1]),
    S = d.getIntersection(E, a, !0, !0);
    if (S) {

        var D = (new o.Vector3).subVectors(n, S).cross((new o.Vector3).subVectors(a.start, a.end)).normalize().cross((new o.Vector3).subVectors(S, n)).normalize();
        return {

            intersectPt: S,
            crossPlane: (new o.Plane).setFromNormalAndCoplanarPoint(D, S),
            arcIntersectEndIndex: i ? s + 1 : s
        }
}
}
return {
}
}, r.computeArcArcIntersectInfo = function(t, e, n, r, i) {

for (var a = t[t.length - 1].distanceTo(e[0]), s = 0, l = t.length - 1, c = [], u = r / 2 - t.length / 2, h = 0; h  <=  Math.floor(i / 2) + 1; ++h)
for (var p = t.length - 1; p  >=  Math.floor(t.length / 2 - u)  &&  !(p < 0); --p) {

    var f = t[p].distanceTo(e[h]);
    c.push({

        distance: f,
        index: h,
        indexLast: p
    }), f < a  &&  (a = f, s = h, l = p)
}
// Class: m
var m = function() {

    var r = [],
    i = [];
    r.push({

        path: [e[s], e[s + 1]],
        arcIntersectEndIndex: s + 1
    }), s > 0  &&  r.push({

    path: [e[s], e[s - 1]],
    arcIntersectEndIndex: s
}), i.push({

path: [t[l], t[l - 1]],
arcIntersectEndIndex: l - 1
}), l < t.length - 1  &&  i.push({

path: [t[l], t[l + 1]],
arcIntersectEndIndex: l
});
for (var a = 0; a < r.length; ++a)
for (var c = 0; c < i.length; ++c) {

    var u = r[a].path,
    h = i[c].path,
    p = new o.Line3(u[0], u[1]),
    f = new o.Line3(h[0], h[1]),
    m = d.getIntersection(p, f, !0, !0);
    if (m) {

        var g = (new o.Vector3).subVectors(n, m).cross((new o.Vector3).subVectors(e[1], e[0])).normalize().cross((new o.Vector3).subVectors(m, n)).normalize();
        return {

            intersectPt: m,
            crossPlane: (new o.Plane).setFromNormalAndCoplanarPoint(g, m),
            arcIntersectEndIndex: r[a].arcIntersectEndIndex,
            arcIntersectEndIndexLast: i[c].arcIntersectEndIndex
        }
}
}
},
g = m();
if (g) return g;
c.sort((function(t, e) {

    return t.distance - e.distance
}));
for (var v = 1; v < c.length / 2; ++v)
if (s = c[v].index, l = c[v].indexLast, g = m()) return g;
return {
}
}
}, function(t, e, n) {

"use strict";
var o = n(2),
r = {

    isPointEqual: function(t, e, n) {

        if (!t  ||  !e) return !1;
        var r = n  ||  o.global.DISTANCE_SQ_TOLERENCE;
        return t.distanceToSquared(e) < r
    },
isParallel: function(t, e, n) {

    var o = t.clone().normalize(),
    i = e.clone().normalize();
    return r.isNormalParallel(o, i, n)
},
isNormalParallel: function(t, e, n) {

    var r = void 0  ! ==   n ? n : o.global.VECTOR_EQUAL_TOLERANCE,
    i = t.dot(e);
    return Math.abs(1 - Math.abs(i))  <=  r
},
isPerpendicular: function(t, e, n) {

    var o = t.clone().normalize(),
    i = e.clone().normalize();
    return r.isNormalPerpendicular(o, i, n)
},
isNormalPerpendicular: function(t, e, n) {

    var r = n  ||  o.global.VECTOR_EQUAL_TOLERANCE,
    i = t.dot(e);
    return Math.abs(i)  <=  r
},
isSameDirection: function(t, e, n) {

    var o = t.clone().normalize(),
    i = e.clone().normalize();
    return r.isNormalSameDirection(o, i, n)
},
isNormalSameDirection: function(t, e, n) {

    var r = n  ||  o.global.VECTOR_EQUAL_TOLERANCE,
    i = t.dot(e);
    return i  >=  0  &&  Math.abs(1 - i)  <=  r
},
isOpposite: function(t, e, n) {

    var o = t.clone().normalize(),
    i = e.clone().normalize();
    return r.isNormalOpposite(o, i, n)
},
isInvalidVertex: function(t) {

    return isNaN(t.x)  ||  null  ==  t.x  ||  "number"  !=  typeof t.x  ||  isNaN(t.y)  ||  null  ==  t.y  ||  "number"  !=  typeof t.y  ||  isNaN(t.z)  ||  null  ==  t.z  ||  "number"  !=  typeof t.z
},
isNormalOpposite: function(t, e, n) {

    var r = n  ||  o.global.VECTOR_EQUAL_TOLERANCE,
    i = t.dot(e);
    return Math.abs(1 + i)  <=  r
},
adjustNormal: function(t, e) {

    var n = t.clone();
    return n.dot(e) < 0  &&  n.negate(), n
},
angleTo: function(t, e, n) {

    var o = new THREE.Vector3;
    o.crossVectors(t, e);
    var r = t.angleTo(e);
    return o.dot(n) < 0  &&  (r = 2 * Math.PI - r), r
},
getUnitVector3: function(t) {

    switch (t) {

        case "z":
        return new THREE.Vector3(0, 0, 1);
        case "y":
        return new THREE.Vector3(0, 1, 0);
        case "x":
        return new THREE.Vector3(1, 0, 0);
        case "-x":
        return new THREE.Vector3(-1, 0, 0);
        case "-y":
        return new THREE.Vector3(0, -1, 0);
        case "-z":
        return new THREE.Vector3(0, 0, -1)
    }
},
projection2DPoint: function(t, e) {

    var n = t.normal.clone().multiplyScalar(t.constant),
    o = t.xRay.clone().normalize(),
    r = t.normal.clone().normalize(),
    i = r.clone().cross(o).normalize();
    o = i.clone().cross(r).normalize();
    var a = new THREE.Vector3(0, 0, 0),
    s = new THREE.Ray(a, o),
    l = new THREE.Ray(a, i),
    c = new THREE.Ray(a, r),
    u = e.clone().add(n),
    h = s.directionDistance(u),
    p = l.directionDistance(u),
    d = c.directionDistance(u);
    return new THREE.Vector3(h, p, d)
},
modelPointToScreenPoint: function(t, e) {

    var n = t.clone();
    n.project(e.camera);
    var o = (n.x + 1) / 2,
    r = (1 - n.y) / 2;
    return {

        x: o * window.innerWidth,
        y: r * window.innerHeight
    }
}
};
t.exports = r
}, function(t, e, n) {

"use strict";
// Class: o
var o = function() {

    this.setByUnit("m")
};
o.prototype.setByUnit = function(t) {

    switch (t) {

        case "m":
        default:
        this._setByMeter();
        break;
        case "cm":
        this._setByCentiMeter()
    }
}, o.prototype._setByMeter = function() {

this.EQUAL_TOLERANCE = 1e-6, this.DISTANCE_TOLERENCE = 1e-6, this.PLANE_DISTANCE_TOLERENCE = 1e-6, this.DISTANCE_SQ_TOLERENCE = 1e-12, this.VECTOR_EQUAL_TOLERANCE = 1e-5, this.CLIPPER_MINI_AREA = 1e-6, this.CLIPPER_SCALE_FACTOR = 1e7, this.CLIPPER_MINI_AREA_SCALE = this.CLIPPER_MINI_AREA * this.CLIPPER_SCALE_FACTOR * this.CLIPPER_SCALE_FACTOR, this.KDTREE_SQ_NEAREST_TOL = 1e-10, this.MAX_POLYPATH_AREA = 1e6, this.NORMAL_SNAPPING_TOLERANCE = 1e-6
}, o.prototype._setByCentiMeter = function(t) {

this.EQUAL_TOLERANCE = 1e-5, this.DISTANCE_TOLERENCE = 1e-5, this.PLANE_DISTANCE_TOLERENCE = 1e-4, this.DISTANCE_SQ_TOLERENCE = 1e-10, this.VECTOR_EQUAL_TOLERANCE = 1e-5, this.CLIPPER_MINI_AREA = .001, this.CLIPPER_SCALE_FACTOR = 1e5, this.CLIPPER_MINI_AREA_SCALE = this.CLIPPER_MINI_AREA * this.CLIPPER_SCALE_FACTOR * this.CLIPPER_SCALE_FACTOR, this.KDTREE_SQ_NEAREST_TOL = 1e-6, this.MAX_POLYPATH_AREA = 1e10, this.NORMAL_SNAPPING_TOLERANCE = .001
}, o.global = new o, t.exports = o
}, function(t, e, n) {

"use strict";
var o = n(5),
r = n(55),
i = n(80),
a = n(11).instance,
s = function(t, e) {

    return t  ==  e
};

function l(t, e, n) {

    function o(e) {

        for (var o = 0; o < t.length; o++)
        if (1  ==  n(t[o], e)) return;
        t.push(e)
    }
n = n  ||  s;
for (var r = 0; e  &&  r < e.length; r++) o(e[r])
}

function c(t, e, n, a) {

    if (t) {

        var s = [],
        l = void 0;
        if (e) {

            l = new Map;
            for (var c = 0; c < e.length; c++) {

                var u = e[c],
                h = t[3 * u],
                p = t[3 * u + 1],
                d = t[3 * u + 2],
                f = new o.Vector3(h, p, d);
                void 0   == =  l.get(c)  &&  l.set(c, a.graphicsDocumentIndexMap.get(u)), s.push(f)
            }
    } else
for (c = 0; c < t.length / 3; c++) h = t[3 * c], p = t[3 * c + 1], d = t[3 * c + 2], f = new o.Vector3(h, p, d), s.push(f);
var m = new r(s);
return m.updateLineDistances(), m.sketchModelData = l ? {

    graphicsDocumentIndexMap: l
} : a, new i(m, n)
}
}
t.exports = {

    uuid: function() {

        return o.Math.generateUUID()
    },
getVertexFromGeometry: function(t, e) {

    if (t instanceof o.BufferGeometry) {

        var n = t.attributes.position;
        return new o.Vector3(n.array[3 * e], n.array[3 * e + 1], n.array[3 * e + 2])
    }
return t.vertices[e]
},
mergeUniqueArray: l,
arrayIntersection: function(t, e, n) {

    n = n  ||  s;
    for (var o = [], r = 0; r < t.length; r++)
    for (var i = 0; i < e.length; i++) 1  ==  n(t[r], e[i])  &&  l(o, [t[r]], n);
    return o
},
copyArray: function(t, e, n) {

    for (var o = [], r = e; r < t.length  &&  r < e + n; r++) o.push(t[r]);
    return o
},
applyReplaceMap: function(t, e) {

    for (var n = 0; n < t.length; n++) {

        var o = t[n];
        null  !=  e[o]  &&  (t[n] = e[o])
    }
},
createDashLineMeshFromVertices: c,
createDashLineMeshFromGeometry: function(t, e, n) {

    var a = t.getIndex(),
    s = t.getAttribute("position");
    if (n  &&  n.object  &&  n.object instanceof o.Line2  &&  n.object.childDashLines  &&  n.object.childDashLines.length) {

        var l = n.object.childDashLines[0].geometry;
        a = l.getIndex(), s = l.getAttribute("position")
    }
if (e instanceof o.LineMaterial) {

    var u = new o.LineGeometry,
    h = void 0;
    return s ? u.setPositions(s.array) : t.vertices  &&  u.setPositions(t.vertices), (h = new o.Line2(u, e)).computeLineDistances(), h.geometry.boundingBox = null, h
}
if (s) return c(s.array, a ? a.array : void 0, e);
if (t.vertices) {

    var p = new r(t.vertices);
    return p.updateLineDistances(), new i(p, e)
}
},
remove3DObject: function(t) {

    if ((t instanceof o.Mesh  ||  t instanceof o.LineSegments)  &&  (t  &&  t.geometry  &&  t.geometry.dispose  &&  t.geometry.dispose(), t.geometry = void 0, t  &&  t.material  &&  t.material.dispose  &&  t.material.dispose(), t.material = void 0, t  &&  t.dispose  &&  t.dispose()), void 0  ! ==   t.children)
    for (; t.children.length > 0;) this.remove3DObject(t.children[0]), t.remove(t.children[0]);
    t.highlight  &&  (this.remove3DObject(t.highlight), t.highlight = void 0), t = void 0
},
createCircleCenter: function(t, e, n) {

    var r = t.x,
    i = e.x,
    a = n.x,
    s = t.y,
    l = e.y,
    c = n.y,
    u = 2 * (i - r),
    h = 2 * (l - s),
    p = i * i + l * l - r * r - s * s,
    d = 2 * (a - i),
    f = 2 * (c - l),
    m = a * a + c * c - i * i - l * l,
    g = (h * m - f * p) / (h * d - f * u),
    v = (d * p - u * m) / (h * d - f * u);
    return new o.Vector3(g, v, 0)
},
transformNormalVector: function(t, e) {

    var n = new o.Vector3(0, 0, 0),
    r = t.clone();
    return n.applyMatrix4(e), r.applyMatrix4(e), r.sub(n), r.normalize(), r
},
createDashedBoxMesh: function(t, e) {

    if (!t.empty()) {

        var n = new Float32Array(72),
        r = t.min,
        i = t.max;
        if (!e  ||  e  &&  e.basicLine) {

            n[0] = i.x, n[1] = i.y, n[2] = i.z, n[3] = r.x, n[4] = i.y, n[5] = i.z, n[6] = r.x, n[7] = i.y, n[8] = i.z, n[9] = r.x, n[10] = r.y, n[11] = i.z, n[12] = r.x, n[13] = r.y, n[14] = i.z, n[15] = i.x, n[16] = r.y, n[17] = i.z, n[18] = i.x, n[19] = r.y, n[20] = i.z, n[21] = i.x, n[22] = i.y, n[23] = i.z, n[24] = i.x, n[25] = i.y, n[26] = r.z, n[27] = r.x, n[28] = i.y, n[29] = r.z, n[30] = r.x, n[31] = i.y, n[32] = r.z, n[33] = r.x, n[34] = r.y, n[35] = r.z, n[36] = r.x, n[37] = r.y, n[38] = r.z, n[39] = i.x, n[40] = r.y, n[41] = r.z, n[42] = i.x, n[43] = r.y, n[44] = r.z, n[45] = i.x, n[46] = i.y, n[47] = r.z, n[48] = i.x, n[49] = i.y, n[50] = i.z, n[51] = i.x, n[52] = i.y, n[53] = r.z, n[54] = r.x, n[55] = i.y, n[56] = i.z, n[57] = r.x, n[58] = i.y, n[59] = r.z, n[60] = r.x, n[61] = r.y, n[62] = i.z, n[63] = r.x, n[64] = r.y, n[65] = r.z, n[66] = i.x, n[67] = r.y, n[68] = i.z, n[69] = i.x, n[70] = r.y, n[71] = r.z;
            var a = new o.BufferGeometry;
            return a.addAttribute("position", new o.BufferAttribute(n, 3)), this.createDashLineMeshFromGeometry(a, new o.LineBasicMaterial({

                color: 16776960
            }))
    }
if (e  &&  e.blodLine) {

    var s = [i.x, i.y, i.z, r.x, i.y, i.z, r.x, r.y, i.z, i.x, r.y, i.z, i.x, r.y, r.z, i.x, i.y, r.z, i.x, i.y, i.z, i.x, r.y, i.z, r.x, r.y, i.z, r.x, r.y, r.z, i.x, r.y, r.z, i.x, i.y, r.z, r.x, i.y, r.z, r.x, r.y, r.z, r.x, r.y, i.z, r.x, i.y, i.z, r.x, i.y, r.z, i.x, i.y, r.z, i.x, i.y, i.z],
    l = new o.LineGeometry;
    l.setPositions(s);
    var c = {

        linewidth: 1
    };
c.resolution = new o.Vector2(window.innerWidth, window.innerHeight), c.color = 16776960;
var u = new o.LineMaterial(c),
h = new o.Line2(l, u);
return h.computeLineDistances(), h
}
}
},
mergeMesh: function(t, e, r, i) {

    if (!e  ||  e.length  <=  0) return [];
    var s = [];
    if (e[0] instanceof o.LineSegments) {

        for (var l = [], c = [], u = 0; u < e.length; u++)
        if ((E = e[u]).geometry instanceof o.BufferGeometry) {

            for (var h = l.length / 3, p = E.geometry.attributes.position.array, d = 0; d < p.length; d++) l.push(p[d]);
            for (var f = E.geometry.index.array, m = 0; m < f.length; m++) c.push(h + f[m])
        }
    var g = new Float32Array(l.length);
    for (d = 0; d < l.length; d++) g[d] = l[d];
    for (var v = new Uint32Array(c.length), y = 0; y < c.length; y++) v[y] = c[y];
    var b = new o.BufferGeometry;
    b.addAttribute("position", new o.BufferAttribute(g, 3)), b.setIndex(new o.BufferAttribute(v, 1));
    var x = new o.LineSegments(b, e[0].material.clone());
    x.renderOrder = e[0].renderOrder, x.priority = e[0].priority, x.selectable = e[0].selectable, x.isEditing = e[0].isEditing, x.isPreviewing = e[0].isPreviewing, x.selectable = e[0].selectable, x.modelId = e[0].modelId, s.push(x)
} else {

var w = [],
P = [];
for (u = 0; u < e.length; u++) {

    var E;
    (E = e[u]).geometry instanceof o.BufferGeometry  &&  (E.sketchModelData  &&  E.sketchModelData.model  &&  E.sketchModelData.model.customData.fpMaterialData ? function() {

        var t = E.sketchModelData.model.customData.fpMaterialData,
        e = !1;
        P.forEach((function(t) {

            var n = t.meshes[0].material;
            e  ||  n  !=  E.material  ||  (t.meshes.push(E), e = !0)
        })), e  ||  P.push({

        materialData: t,
        meshes: [E]
    })
}() : w.push(E))
}
// Class: S
var S = function(e, l) {

    if (e  &&  !(e.length  <=  0)) {

        var c = [],
        u = [],
        h = [],
        p = [];
        e.forEach((function(t) {

            for (var e = c.length / 3, n = t.geometry.attributes.position.array, o = 0; o < n.length; o++) c.push(n[o]);
            for (var r = t.geometry.attributes.normal.array, i = 0; i < r.length; i++) u.push(r[i]);
            for (var a = t.geometry.attributes.uv.array, s = 0; s < a.length; s++) h.push(a[s]);
            for (var l = t.geometry.index.array, d = 0; d < l.length; d++) p.push(e + l[d])
        }));
    for (var d = new Float32Array(c.length), f = 0; f < c.length; f++) d[f] = c[f];
    for (var m = new Float32Array(u.length), g = 0; g < u.length; g++) m[g] = u[g];
    for (var v = new Float32Array(h.length), y = 0; y < h.length; y++) v[y] = h[y];
    for (var b = new Uint32Array(p.length), x = 0; x < p.length; x++) b[x] = p[x];
    var w = new o.BufferGeometry;
    w.addAttribute("position", new o.BufferAttribute(d, 3)), w.addAttribute("normal", new o.BufferAttribute(m, 3)), w.addAttribute("uv", new o.BufferAttribute(v, 2)), w.setIndex(new o.BufferAttribute(b, 1));
    var P = {

        editor: r.getRootDocument().editor,
        materialData: l
    },
E = a.getFaceMaterial(t, i, P),
S = new o.Mesh(w, E);
S.renderOrder = e[0].renderOrder, S.priority = e[0].priority, S.selectable = e[0].selectable, S.modelId = e[0].modelId, S.isEditing = e[0].isEditing, S.isPreviewing = e[0].isPreviewing, l  &&  (l.color = l.color  ||  16777215, n(56).updateFaceMeshMaterial(S, P, E)), s.push(S)
}
};
S(w), P.forEach((function(t) {

    S(t.meshes, t.materialData)
}))
}
return s
},
defineField: function(t, e, n) {

    var o = n.get,
    r = n.set;
    if (o  ||  r) console.assert(r  &&  o, "field: " + e + " getter & setter should be provided in pairs.");
    else {

        var i = n.initialValue,
        a = n.willChange  ||  function() {
        },
    s = n.changed  ||  function() {
    };
o = function() {

    return i
}, r = function(n) {

if (n  ! ==   i) {

    var o = i;
    a.call(t, o, n, e, t), i = n, s.call(t, o, n, e, t)
}
}
}
Object.defineProperty(t, e, {

    writeable: !0,
    enumerable: !0,
    configurable: !0,
    get: o,
    set: r
})
}
}
}, function(t, e, n) {

"use strict";
var o = n(1),
r = n(23),
i = {

    getPolygonNormal: function(t) {

        var e = i.getPlaneFromPolygon(t);
        if (e) return e.normal
    },
getCircleSegmentsCount: function(t, e) {

    var n = arguments.length > 2  &&  void 0  ! ==   arguments[2]  &&  arguments[2];
    t = t  ||  1;
    var o = Math.round(e * t * 10) / 20,
    r = n ? 30 : 48,
    i = n ? 48 : 72,
    a = Math.round(o * r);
    return a < r ? a = r : a > i  &&  (a = i), a
},
getPlaneFromPolygon: function(t) {

    var e = i._getThreeQualifiedPoints(t);
    if (e) {

        var n = e[0],
        o = e[1],
        r = e[2],
        a = new THREE.Plane;
        a.setFromCoplanarPoints(n, o, r);
        var s = new THREE.Vector3;
        return s.subVectors(n, o), a.xRay = s.normalize(), a
    }
},
_getThreeQualifiedPoints: function(t) {

    for (var e = t[0], n = void 0, r = void 0, i = 1; i < t.length; i++)
    if (!o.isPointEqual(e, t[i])) {

        n = t[i];
        break
    }
if (n) {

    for (i = 2; i < t.length; i++) {

        var a = t[i];
        if (!o.isPointEqual(e, a)  &&  !o.isPointEqual(n, a)) {

            var s = a.clone().sub(e),
            l = a.clone().sub(n),
            c = n.clone().sub(e);
            if (!o.isParallel(s, l)  ||  !o.isParallel(s, c)) {

                r = a;
                break
            }
    }
}
if (r) return [e, n, r]
}
},
getPolygonBoundingBox: function(t) {

    if (t  &&  !(t.length  <=  2)) {

        for (var e = -1 / 0, n = -1 / 0, o = 1 / 0, r = 1 / 0, i = {
        }, a = 0, s = t.length; a < s; a++) e = Math.max(null  !=  t[a].x ? t[a].x : t[a].X, e), o = Math.min(null  !=  t[a].x ? t[a].x : t[a].X, o), n = Math.max(null  !=  t[a].y ? t[a].y : t[a].Y, n), r = Math.min(null  !=  t[a].y ? t[a].y : t[a].Y, r);
    return i.square = {

        maxX: e,
        maxY: n,
        minX: o,
        minY: r,
        minZ: 0,
        maxZ: 0
    }, i.center = {

    x: (o + e) / 2,
    y: (n + r) / 2
}, i.area = (e - o) * (n - r), i.lefttop = {

x: o,
y: n
}, i
}
},
getPolygonBoundingBox3d: function(t) {

    if (t  &&  !(t.length  <=  2)) {

        for (var e = -1 / 0, n = -1 / 0, o = -1 / 0, r = 1 / 0, i = 1 / 0, a = 1 / 0, s = {
        }, l = 0, c = t.length; l < c; l++) e = Math.max(t[l].x, e), r = Math.min(t[l].x, r), n = Math.max(t[l].y, n), i = Math.min(t[l].y, i), o = Math.max(t[l].z, o), a = Math.min(t[l].z, a);
    return s.square = {

        maxX: e,
        maxY: n,
        minX: r,
        minY: i,
        minZ: a,
        maxZ: o
    }, s.center = {

    x: (r + e) / 2,
    y: (n + i) / 2,
    z: (o + a) / 2
}, s.XSize = e - r, s.YSize = n - i, s.ZSize = o - a, s
}
},
SimplifyPolygons: function(t) {

    if (!ClipperLib) return console.assert(!1, "The collision detection expected Clipper library."), [];
    // Class: e
var e = function(t) {

        return t.map((function(t) {

            return t.map((function(t) {

                return {

                    X: t.x,
                    Y: t.y
                }
        }))
}))
}(t),
n = 1e6;
return ClipperLib.JS.ScaleUpPaths(e, n), ClipperLib.Clipper.SimplifyPolygons(e, ClipperLib.PolyFillType.pftEvenOdd).map((function(t) {

    return t.map((function(t) {

        return {

            x: t.X / n,
            y: t.Y / n
        }
}))
}))
},
cutPolygonByPlane: function(t, e, r, i, a) {

    var s = n(15);
    if (!e) return t;
    e.id  ||  (e.id = THREE.Math.generateUUID());
    for (var l = [], c = [t[0]], u = [], h = function(n) {

        var r = (n + 1) % t.length,
        h = void 0,
        p = "";
        i  &&  a  &&  (p = [i.put(t[n]), i.put(t[r])].sort().join(", ") + "/" + e.id, h = a[p]), h  ||  (h = s.lineSegmentIntersectPlane(t[n], t[r], e), i  &&  a  &&  p  &&  (a[p] = h));
        var d = !1;
        l.forEach((function(t) {

            o.isPointEqual(h, t)  &&  (d = !0)
        })), !d  &&  h  &&  (l.push(h), o.isPointEqual(h, c[0])  ||  c.push(h), u.push(h)), u.length > 0  &&  1  ==  l.length ? u.push(t[r]) : c.push(t[r])
}, p = 0; p < t.length; ++p) h(p);
c.pop();
// Class: d
var d = function() {

    if (c.length < 3) return !1;
    if (!s.isPointliesInPlane(t[0], e)) return !s.lineSegmentIntersectPlane(r, t[0], e);
    for (var n = void 0, o = 1; o < c.length; ++o)
    if (c[o], !s.isPointliesInPlane(c[o], e)) {

        n = c[o];
        break
    }
return !!n  &&  !s.lineSegmentIntersectPlane(r, n, e)
};
if (2  ==  l.length) return d() ? c : u;
if (1  ==  l.length) {

    var f = t[0];
    return o.isPointEqual(f, l[0])  &&  (f = t[1]), s.lineSegmentIntersectPlane(r, f, e) ? [] : t
}
return l.length > 2 ? d() ? c : u : 0  ==  l.length  &&  s.lineSegmentIntersectPlane(r, t[0], e) ? [] : t
},
projection2DPaths: function(t, e) {

    var n = t.normal.clone().multiplyScalar(t.constant),
    o = t.xRay.clone().normalize(),
    r = t.normal.clone().normalize(),
    i = r.clone().cross(o).normalize();
    o = i.clone().cross(r).normalize();
    for (var a = new THREE.Vector3(0, 0, 0), s = new THREE.Ray(a, o), l = new THREE.Ray(a, i), c = new THREE.Ray(a, r), u = [], h = 0; h < e.length; h++) {

        for (var p = e[h], d = [], f = 0; f < p.length; f++) {

            var m = p[f].clone().add(n),
            g = s.directionDistance(m),
            v = l.directionDistance(m),
            y = c.directionDistance(m);
            m = new THREE.Vector3(g, v, y), d.push(m)
        }
    u.push(d)
}
return u
},
isRayIntersectPolygon: function(t, e) {

    var n = i.getPlaneFromPolygon(e),
    o = t.intersectPlane(n),
    r = i.projection2DPaths(n, [e])[0],
    a = i.projection2DPaths([
        [o]
    ])[0][0];
return i.isPointInPolygon2D(a, r)
},
isPointInPolygon2D: function(t, e) {

    if (!e  ||  e.length < 3) return !1;
    for (var n = !1, o = e.length, r = 0, i = o - 1; r < o; i = r++) e[r].y > t.y  !=  e[i].y > t.y  &&  t.x < (e[i].x - e[r].x) * (t.y - e[r].y) / (e[i].y - e[r].y) + e[r].x  &&  (n = !n);
    return n
},
isPolygon2DInPolygon2D: function(t, e) {

    if (!e  ||  e.length < 3) return !1;
    if (!t  ||  t.length < 3) return !1;
    for (var n = 0; n < t.length; n++)
    if (!i.isPointInPolygon2D(t[n], e)) return !1;
    return !0
},
createCirclePath: function(t, e, n, r, i) {

    var a = [];
    if (i = i  ||  36, !(e  &&  t  &&  n  &&  r)) return a;
    var s = n / r,
    l = e.xRay;
    if (l) {

        var c = t.clone().add(l.clone().normalize().multiplyScalar(n)),
        u = (new THREE.Vector3).subVectors(c, t);
        a.push(c);
        for (var h = 0, p = 0, d = -Math.PI / i, f = [], m = [], g = 0; g < i; g++) {

            var v = u.clone(),
            y = u.applyAxisAngle(e.normal, d).normalize();
            p = h, h  +=  d;
            var b = Math.tan(h),
            x = n * r / Math.sqrt(r * r + b * b * n * n),
            w = b * x;
            if (s > 1  &&  Math.abs(b) < 1  ||  s < 1  &&  Math.abs(b) > 1) {

                var P = 1;
                s > 5  ||  s < .2 ? P = 6 : s > 3  ||  s < .3333 ? P = 4 : (s > 1.5  ||  s < .6667)  &&  (P = 2);
                for (var E = d / P, S = p + E, D = 0; D < P; D++) {

                    var k = v.applyAxisAngle(e.normal, E).normalize(),
                    M = Math.tan(S);
                    S  +=  E;
                    var _ = n * r / Math.sqrt(r * r + M * M * n * n),
                    C = M * _,
                    I = Math.sqrt(_ * _ + C * C),
                    N = new THREE.Vector3(t.x, t.y, t.z).add(k.clone().multiplyScalar(I)),
                    T = new THREE.Vector3(t.x, t.y, t.z).add(k.clone().multiplyScalar(-I));
                    f.push(N), m.push(T)
                }
        } else {

        var R = Math.sqrt(x * x + w * w),
        L = new THREE.Vector3(t.x, t.y, t.z).add(y.clone().multiplyScalar(R)),
        O = new THREE.Vector3(t.x, t.y, t.z).add(y.clone().multiplyScalar(-R));
        f.push(L), m.push(O)
    }
}
a = a.concat(f).concat(m)
}
return o.isPointEqual(a[0], a[a.length - 1])  ||  a.push(a[0]), {

    points: a,
    smoothDatas: [a]
}
},
getFilletPathFromPath3d: function(t, e, n) {

    var a = [],
    s = [],
    l = {

        points: a,
        smoothDatas: s
    };
if (!t  ||  !t.length) return l;
if (e  ||  (e = i.getPlaneFromPolygon(t)), !e) return l;
for (var c = 0, u = t.length - 1; c < u; c++) {

    var h = t[c],
    p = t[c + 1],
    d = c + 2 < t.length ? t[c + 2] : t[1],
    f = (new THREE.Vector3).subVectors(h.clone(), p.clone()),
    m = f.length();
    f = f.normalize();
    var g = (new THREE.Vector3).subVectors(d.clone(), p.clone()),
    v = g.length();
    g = g.normalize();
    var y = f.angleTo(g),
    b = n  ||  (m < v ? m : v) / 12,
    x = [],
    w = (new THREE.Vector3).addVectors(f, g).normalize(),
    P = r.nearlyEqual(y, Math.PI / 2) ? 12 : Math.ceil(48 * y / (2 * Math.PI)),
    E = r.nearlyEqual(y, Math.PI / 2) ? b * Math.sqrt(2) : b / Math.cos(y / 2),
    S = p.clone().add(w.multiplyScalar(E)),
    D = o.projection2DPoint(e, S),
    k = i.projection2DPaths(e, [t]),
    M = p.clone().add(f.multiplyScalar(b)),
    _ = (new THREE.Vector3).subVectors(M, S),
    C = void 0;
    C = i.isPointInPolygon2D(D, k[0]) ? (Math.PI - y) / P : -(Math.PI - y) / P, a.push(M), x.push(M);
    for (var I = 0; I < P; I++) {

        var N = _.applyAxisAngle(e.normal, C),
        T = S.clone().add(N);
        a.push(T), x.push(T)
    }
s.push(x)
}
return a[0]  ! ==   a[a.length - 1]  &&  a.push(a[0].clone()), l
}
};
t.exports = i
}, function(t, e, n) {

"use strict";
var o = n(28),
r = n(76);

function i(t, e) {

    for (var n = 0; n < e.length; n++) t.push(e[n].x), t.push(e[n].y)
}
o.Ray.prototype.directionDistance = function(t, e) {

    var n = e  ||  new o.Vector3;
    return n.subVectors(t, this.origin), n.dot(this.direction)
}, o.Ray.prototype.pointProjection = function(t, e) {

var n = e  ||  new o.Vector3;
n.subVectors(t, this.origin);
var r = n.dot(this.direction);
return n.copy(this.direction).multiplyScalar(r).add(this.origin)
}, o.ShapeUtils.triangulateShapeEx = function(t, e) {

var n = [];
i(n, t);
var o = [],
a = t.length;
for (c = 0; c < e.length; c++) o.push(a), a  +=  e[c].length, i(n, e[c]);
for (var s = r(n, o, 2), l = [], c = 0; c < s.length; c  +=  3) l.push(s.slice(c, c + 3));
return l
}, o.ShapeGeometryEx = function(t, e) {

o.Geometry.call(this), this.type = "ShapeGeometryEx", !1   == =  Array.isArray(t)  &&  (t = [t]), this.addShapeList(t, e), this.computeFaceNormals()
}, o.ShapeGeometryEx.prototype = Object.create(o.Geometry.prototype), o.ShapeGeometryEx.prototype.constructor = o.ShapeGeometry, o.ShapeGeometryEx.prototype.addShapeList = function(t, e) {

for (var n = 0, o = t.length; n < o; n++) this.addShape(t[n], e);
return this
}, o.ShapeGeometryEx.prototype.addShape = function(t, e) {

void 0   == =  e  &&  (e = {
});
var n, r, i, a = void 0  ! ==   e.curveSegments ? e.curveSegments : 12,
s = e.material,
l = void 0   == =  e.UVGenerator ? o.ExtrudeGeometry.WorldUVGenerator : e.UVGenerator,
c = this.vertices.length,
u = t.extractPoints(a),
h = u.shape,
p = u.holes,
d = !o.ShapeUtils.isClockWise(h);
if (d) {

    for (h = h.reverse(), n = 0, r = p.length; n < r; n++) i = p[n], o.ShapeUtils.isClockWise(i)  &&  (p[n] = i.reverse());
    d = !1
}
var f = o.ShapeUtils.triangulateShapeEx(h, p);
for (n = 0, r = p.length; n < r; n++) i = p[n], h = h.concat(i);
var m, g, v = h.length,
y = f.length;
for (n = 0; n < v; n++) m = h[n], this.vertices.push(new o.Vector3(m.x, m.y, 0));
for (n = 0; n < y; n++) {

    var b = (g = f[n])[0] + c,
    x = g[1] + c,
    w = g[2] + c;
    this.faces.push(new o.Face3(b, x, w, null, null, s)), this.faceVertexUvs[0].push(l.generateTopUV(this, b, x, w))
}
}, o.Vector3.prototype.__defineGetter__("X", (function() {

return this.x
})), o.Vector3.prototype.__defineGetter__("Y", (function() {

return this.y
})), o.Vector3.prototype.__defineGetter__("Z", (function() {

return this.z
})), o.Vector3.prototype.__defineSetter__("X", (function(t) {

this.x = t
})), o.Vector3.prototype.__defineSetter__("Y", (function(t) {

this.y = t
})), o.Vector3.prototype.__defineSetter__("Z", (function(t) {

this.z = t
})), o.disposeMesh = function(t) {

t  &&  t.children  &&  t.children.length  &&  t.children.forEach((function(t) {

    o.disposeMesh(t)
})), t  &&  t.geometry  &&  t.geometry.dispose  &&  (t.geometry.dispose(), t.geometry = null), t  &&  t.material  &&  t.material.dispose  &&  (t.material.dispose(), t.material = null), t  &&  t.dispose  &&  t.dispose(), t = null
}, o.disposeMeshArray = function(t) {

for (var e = 0; t  &&  e < t.length; e++) try {

    o.disposeMesh(t[e])
} catch (t) {

console.error(t.stack)
}
}, t.exports = o
}, function(t, e, n) {

"use strict";
var o = n(2),
r = n(23),
i = n(1),
a = n(4),
s = {

    PositionType: {

        START: "start",
        END: "end",
        BETWEEN: "between",
        EXTEND: "extend",
        NONE: "none"
    },
getIntersection: function(t, e, n, o) {

    var r = !(arguments.length > 4  &&  void 0  ! ==   arguments[4])  ||  arguments[4],
    l = t.end.clone().sub(t.start).normalize(),
    c = e.end.clone().sub(e.start).normalize(),
    u = l.clone().cross(c);
    if (i.isPointEqual(u, new THREE.Vector3(0, 0, 0))) return i.isPointEqual(t.start, e.start)  ||  i.isPointEqual(t.start, e.end) ? (new THREE.Vector3).copy(t.start) : i.isPointEqual(t.end, e.start)  ||  i.isPointEqual(t.end, e.end) ? (new THREE.Vector3).copy(t.end) : void 0;
    if (r) {

        var h = a.getPolygonNormal(t.start, t.end, e.start),
        p = a.getPolygonNormal(t.start, t.end, e.end);
        if (h  &&  p  &&  !i.isNormalParallel(h, p)) return
    }
var d = u.clone().cross(l),
f = new THREE.Plane;
f.setFromNormalAndCoplanarPoint(d, t.start);
var m = new THREE.Ray(e.start, c),
g = new THREE.Ray(e.start, c.clone().negate()),
v = m.intersectPlane(f)  ||  g.intersectPlane(f);
if (v) {

    var y = s._getPositionTypeSimple(v, t),
    b = s._getPositionTypeSimple(v, e);
    if (!(y   == =  s.PositionType.NONE  ||  b   == =  s.PositionType.NONE  ||  y   == =  s.PositionType.EXTEND  &&  n  ||  b   == =  s.PositionType.EXTEND  &&  o)) return v
}
},
isLeft2D: function(t, e, n) {

    return (e.x - t.x) * (n.y - t.y) - (n.x - t.x) * (e.y - t.y)
},
isPositionTypeOnLineSegment: function(t) {

    return t   == =  s.PositionType.START  ||  t   == =  s.PositionType.END  ||  t   == =  s.PositionType.BETWEEN
},
isPointOnLine: function(t, e) {

    var n = e.closestPointToPoint(t);
    if (!n) return !1;
    var i = t.distanceToSquared(n);
    return r.smallerOrEqual(i, o.global.DISTANCE_SQ_TOLERENCE)
},
isPointOnLineSegment: function(t, e) {

    var n = s.getPositionType(t, e);
    return s.isPositionTypeOnLineSegment(n)
},
isPointInsideLineSegment: function(t, e) {

    return s.getPositionType(t, e)   == =  s.PositionType.BETWEEN
},
getPositionType: function(t, e) {

    return s.isPointOnLine(t, e) ? s._getPositionTypeSimple(t, e) : s.PositionType.NONE
},
_getPositionTypeSimple: function(t, e) {

    if (i.isPointEqual(t, e.start)) return s.PositionType.START;
    if (i.isPointEqual(t, e.end)) return s.PositionType.END;
    var n = t.clone().sub(e.start).normalize(),
    o = e.end.clone().sub(t).normalize();
    return i.isNormalSameDirection(n, o) ? s.PositionType.BETWEEN : i.isNormalParallel(n, o) ? s.PositionType.EXTEND : s.PositionType.NONE
},
isPointInLine: function(t, e) {
}
};
t.exports = s
}, function(t, e, n) {

"use strict";
var o = {
};
t.exports = o, o.classMap = {
}, o.registerModel = function(t, e) {

o.classMap[t] = e
}, o.unRegisterModel = function(t) {

o.classMap[t] = void 0
}, o.loadModel = function(t, e, n) {

var r = o.createModel(t);
if (void 0  ! ==   r) return r.fromJSON(e, n), r
}, o.createModel = function(t) {

if (void 0  ! ==   t) {

    var e = o.classMap[t];
    if (void 0  ! ==   e) return new e
}
}, o.clone = function(t, e) {

var n = t.toJSON();
e = e  ||  {
};
for (var o = t.constructor, r = [null], i = 1; i < arguments.length; i++) r.push(arguments[i]);
var a = new(Function.prototype.bind.apply(o, r));
return a.fromJSON(n, e), a
}
}, function(t, e, n) {

"use strict";
var o = n(5),
r = n(0),
i = n(12),
a = n(2),
s = n(10),
l = n(17),
c = n(1),
u = (n(22), n(41)),
h = n(108),
p = (n(24), n(3), n(31)),
d = n(4),
f = n(15),
m = n(6),
g = (n(23), n(14)),
v = new Map,
y = {

    MoldingDocId: "molding",
    MoldingFaceMaterialBaseId: "group.molding",
    MoldingTypeEnum: {

        Baseboard: "baseboard",
        Cornice: "cornice",
        TopRail: "top rail"
    }
};
Object.freeze(y.MoldingTypeEnum), y.getSelectedMoldings = function(t) {

    var e = [],
    n = {
    };
return t.selection.items.forEach((function(t) {

    var o = t.object;
    if (o.sketchModelData.document  &&  o.sketchModelData.document instanceof p) {

        var r = o.sketchModelData.document;
        null  ==  n[r.docId]  &&  (n[r.docId] = r, e.push(r))
    }
})), e
}, y.removeSelectedMoldings = function(t) {

y.getSelectedMoldings(t).forEach((function(t) {

    t  &&  t.parent  &&  t.parent.removeChildDocument(t.docId)
}))
}, y.getUnselectedMoldings = function(t) {

var e = [],
n = t.document.getRootDocument().getAllMoldingDocuments(),
o = this.getSelectedMoldings(t);
return n.forEach((function(t) {

    o.forEach((function(n) {

        t.docId  !=  n.docId  &&  e.push(t)
    }))
})), e
}, y.removeMoldings = function(t) {

t.document.getRootDocument().getAllMoldingDocuments().forEach((function(t) {

    t  &&  t.parent  &&  t.parent.removeChildDocument(t.docId)
}))
}, y.isMoldingSelected = function(t) {

var e = t.selection.items;
if (e.size()  <=  0) return !1;
var n = !0;
return e.forEach((function(t) {

    if (n) {

        var e = t.object;
        e.sketchModelData.document  &&  e.sketchModelData.document instanceof p  ||  (n = !1)
    }
})), n
}, y.selectMolding = function(t, e) {

var n = t.document.getChildDocument(e, !0);
n  &&  t.selection.selectDocument(n, !0)
}, y.getPathIndices = function(t, e, n) {

for (var r = arguments.length > 3  &&  void 0  ! ==   arguments[3]  &&  arguments[3], i = [], a = void 0, s = void 0, l = 0; l < e.length; ++l) {

    var c, u = e[l];
    void 0  ! ==   (c = t.verticeMap.contains(new o.Vector3(u.x, u.y, u.z), n))  &&  (null  !=  a  &&  (null  ==  s  ||  s.length < 1)  &&  (s = t.getSegmentSubPath([a, c])), i.push(c), a = c)
}
return r  &&  i.length < e.length  &&  s  &&  s.length > 0  &&  function() {

    var r = [],
    l = i.slice();
    i = [], a = void 0;
    for (var u = 0; u < e.length; ++u) {

        var h = e[u];
        if (void 0  ! ==   (c = t.verticeMap.contains(new o.Vector3(h.x, h.y, h.z), n))) {

            if (null  !=  a  &&  r.length > 2)
            for (var p = 0; p < s.length; ++p) {

                var d = s[p];
                if (d.smoothMap  &&  "break"   == =  function() {

                    var e = d.smoothMap.getEdges(a),
                    n = [];
                    Object.keys(e).forEach((function(o) {

                        if (e[o]  &&  e[o].smoothSegmentInfo) {

                            var i = e[o].smoothSegmentInfo.segmentId,
                            a = t.vertices[o].distanceTo(r[0]);
                            n.push({

                                segmentId: i,
                                distance: a
                            })
                    }
            })), n.sort((function(t, e) {

            return t.distance - e.distance
        }));
    var o = n.length > 0 ? n[0].segmentId : void 0,
    s = d.smoothMap.getEdges(c),
    u = void 0;
    if (Object.keys(s).forEach((function(t) {

        s[t]  &&  s[t].smoothSegmentInfo  &&  s[t].smoothSegmentInfo.segmentId  ==  o  &&  (u = o)
    })), o  &&  o  ==  u) {

    var h = d.indices,
    p = !1;
    l.length > 1  &&  (p = h.indexOf(l[0]) > h.indexOf(l[1]));
    var f = h.indexOf(a),
    m = h.lastIndexOf(c),
    g = m - f;
    if (m > f  &&  !p)
    for (var v = 1; v < g; v++) i.push(h[f + v]);
    else if (p  &&  (f = h.indexOf(c), g = (m = h.lastIndexOf(a)) - f, m > f))
    for (var y = 1; y < g; y++) i.push(h[m - y]);
    return "break"
}
}()) break
}
i.push(c), a = c, r = []
} else r.push(h)
}
if (i.length > e.length) {

    for (var f = e.length, m = 0; m < f; ++m) e.pop();
    for (var g = 0; g < i.length; ++g) e.push(t.vertices[i[g]])
}
}(), i
}, y.checkMoldingsCanConnect = function(t, e) {

var n = t.customData.indicesSet,
r = e.indices,
i = t.customData.pathNormals;
if (!i  &&  t.customData.polyPathIds  &&  t.parent) {

    i = [];
    for (var a = 0; a < t.customData.polyPathIds.length; ++a) {

        var s = t.customData.polyPathIds[a],
        l = t.parent.getPolyPathById(s);
        l  &&  (t.customData.polyPathNormalNegates  &&  t.customData.polyPathNormalNegates.length   == =  t.customData.polyPathIds.length  &&  1  ==  t.customData.polyPathNormalNegates[a] ? i.push(l.targetNormal.clone().negate().normalize()) : i.push(l.targetNormal.clone().normalize()))
    }
}
if (!n  ||  !r  ||  !i  ||  n.length < 2  ||  r.length < 2  ||  i.length < 2) return !1;
var c = void 0,
u = e.faceMeshName,
h = t.parent.getPolyPathByGraphicsPath(u);
if (!u  ||  !h) return !1;
var p = h.targetNormal.clone().normalize();
e.validateNormal  &&  p.dot(e.validateNormal) < 0  &&  (p = h.targetNormal.clone().negate().normalize());
var d = [],
f = [];
n[0]   == =  r[0] ? (c = i[0], d = [n[0], n[1]], f = [r[0], r[1]]) : n[0]   == =  r[r.length - 1] ? (c = i[0], d = [n[0], n[1]], f = [r[r.length - 1], r[r.length - 2]]) : n[n.length - 1]   == =  r[0] ? (c = i[i.length - 1], d = [n[n.length - 1], n[n.length - 2]], f = [r[0], r[1]]) : n[n.length - 1]   == =  r[r.length - 1]  &&  (c = i[i.length - 1], d = [n[n.length - 1], n[n.length - 2]], f = [r[r.length - 1], r[r.length - 2]]);
var g = d.map((function(e) {

    return t.parent.vertices[e]
})),
v = f.map((function(e) {

    return t.parent.vertices[e]
}));
if (c  &&  p) {

    var y = Math.min(g[1].distanceTo(g[0]), v[1].distanceTo(v[0])) / 100,
    b = new o.Line3(g[0].clone().add(c.clone().normalize().multiplyScalar(y)), g[1].clone().add(c.clone().normalize().multiplyScalar(y))),
    x = new o.Line3(v[0].clone().add(p.clone().normalize().multiplyScalar(y)), v[1].clone().add(p.clone().normalize().multiplyScalar(y))),
    w = m.getIntersection(b, x),
    P = w  &&  m.isPointOnLineSegment(w, b),
    E = w  &&  m.isPointOnLineSegment(w, x);
    return w  &&  P   == =  E
}
return !1
}, y.getPathPolyPlaneData = function(t, e, n, o, r, i, a) {

var s = {
},
l = t.getSegmentSubPath(e);
if (!l  ||  0  ==  l.length) return s;
var c = new g,
u = [];
l.forEach((function(t) {

    var e = !1;
    if (a)
    for (var n = a.length, o = 0; o < n; o++)
    if (a[o]  ==  t) {

        e = !0, a.splice(o, 1);
        break
    }
e  ||  u.push(t), t.polyPath  &&  t.polyPath.copySmoothMap(c)
}));
var h = void 0,
p = void 0;
return u.forEach((function(a) {

    if (a.moldingPathIdices = e.slice(), a.polyPath.length > 0) {

        for (var s, l = 0, c = a.polyPath.subPaths.length; l < c; l++) {

            var u = a.polyPath.subPaths[l];
            if (u.containSegments(e)) {

                s = u;
                break
            }
    }
if (s)
if (2  ==  e.length  &&  n  &&  o) {

    var d = e[0],
    f = e[1],
    m = y.getProfileCordinateByEdge(a, n, o, t, d, f, r);
    a.cordinate = m;
    // Class: g
var g = function(t) {

        h = t, t.polyPath.get(0).containSegments([d, f])  &&  (p = t)
    };
if (i)
if (y.checkMoldingConnectCorrectlyByPathData(t, a, i, e, o)) g(a);
else {

    var v = o.keepProfileCordinate  ||  !1,
    b = o.yRayAsNormalDirection  ||  !1;
    (o.profileSizeX < o.profileSizeY  &&  !v  ||  v  &&  !b ? a.cordinate.xRay : a.cordinate.yRay).negate(), y.checkMoldingConnectCorrectlyByPathData(t, a, i, e, o)  &&  g(a)
}
else g(a)
} else h = a, a.polyPath.get(0).containSegments(e)  &&  (p = a)
}
p  &&  (h = p)
})), h  &&  ((s = h).smoothMap = c), s
}, y.getMoldingPolyPath = function(t, e) {

var n = y.getPathPolyPlaneData(t, e.customData.indicesSet);
return n  &&  n.polyPath ? n.polyPath : void 0
}, y.getFlippedSubPathPolyPlaneData = function(t, e, n, o, r, i, a, s) {

var l = t.getSegmentSubPath(n),
c = void 0;
if (2  !=  n.length) return c;
var u = [];
l.forEach((function(t) {

    var e = !1;
    s  &&  s.forEach((function(n) {

        n  ==  t  &&  (e = !0)
    })), e  ||  u.push(t)
}));
for (var h = n[0], p = n[1], d = null  !=  e  &&  null  !=  e.polyPlane  &&  null  !=  e.polyPath, f = 0; f < u.length; ++f)
if ((b = u[f]).moldingPathIdices = n.slice(), (!d  ||  !b.polyPath.isTheSamePath(e.polyPath, t))  &&  b.polyPath.length > 0  &&  b.polyPath.get(0).containSegments(n)) {

    var m = y.getProfileCordinateByEdge(b, o, r, t, h, p, i);
    if (b.cordinate = m, !a  ||  y.checkMoldingConnectCorrectlyByPathData(t, b, a, n, r)) {

        c = b;
        break
    }
if (a) {

    var g = r.keepProfileCordinate  ||  !1,
    v = r.yRayAsNormalDirection  ||  !1;
    if ((r.profileSizeX < r.profileSizeY  &&  !g  ||  g  &&  !v ? b.cordinate.xRay : b.cordinate.yRay).negate(), y.checkMoldingConnectCorrectlyByPathData(t, b, a, n, r)) {

        c = b;
        break
    }
}
}
if (!c)
for (f = 0; f < u.length; ++f) {

    var b;
    if ((b = u[f]).moldingPathIdices = n.slice(), !d  ||  !b.polyPath.isTheSamePath(e.polyPath, t)) {

        if (m = y.getProfileCordinateByEdge(b, o, r, t, h, p, i), b.cordinate = m, !a  ||  y.checkMoldingConnectCorrectlyByPathData(t, b, a, n, r)) {

            c = b;
            break
        }
    if (a  &&  (g = r.keepProfileCordinate  ||  !1, v = r.yRayAsNormalDirection  ||  !1, (r.profileSizeX < r.profileSizeY  &&  !g  ||  g  &&  !v ? b.cordinate.xRay : b.cordinate.yRay).negate(), y.checkMoldingConnectCorrectlyByPathData(t, b, a, n, r))) {

        c = b;
        break
    }
}
}
return c
}, y.getProfileCordinateByEdge = function(t, e, n, i, a, s, c, u) {

var h = !1,
p = n.keepProfileCordinate  ||  !1,
d = n.flipHorizontal  ||  !1,
f = n.yRayAsNormalDirection  ||  !1,
m = !0;
1  ==  p  &&  0  ==  f  &&  1  !=  n.considerYRayNegate  &&  (m = !1), e.forEach((function(t) {

    t  &&  t.y < 0  &&  m  &&  (h = !0)
}));
var g = new o.Vector3(i.vertices[a].x, i.vertices[a].y, i.vertices[a].z),
v = new o.Vector3(i.vertices[s].x, i.vertices[s].y, i.vertices[s].z),
b = t.polyPath,
x = t.normal  ||  b.targetNormal,
w = v.clone().sub(g),
P = h ? x.clone().negate().normalize() : x.clone().normalize();
c  &&  P.negate();
var E = w.clone().cross(P).normalize(),
S = !1;
if (u) S = u.xRayCheckFailed;
else {

    for (var D, k, M = b.get3DPath(), _ = r.projection2DPaths(b.plane, M), C = b.getIndices(), I = g.clone().add(v).multiplyScalar(.5), N = [I.clone(), I.clone().add(E.clone().multiplyScalar(1e-4))], T = r.projection2DPaths(b.plane, [N]), R = T[0][1].clone().sub(T[0][0]).normalize(), L = T[0][0], O = 0; O < C.length; ++O) {

        D = -1, k = -1;
        for (var A = 0; A < C[O].length; ++A) C[O][A]  ==  a  &&  (D = A), C[O][A]  ==  s  &&  (k = A);
        if (D  >=  0  &&  k  >=  0) {

            L = _[O][D].clone().add(_[O][k]).multiplyScalar(.5);
            break
        }
}
var z = [L.clone().add(R.clone().multiplyScalar(1e-4))];
if (r.pathContainsPath(_, [z], l.SCALE_FACTOR)) {

    if (_.length > 1)
    for (var B = 1; B < _.length; ++B)
    if (r.pathContainsPath([_[B]], [z], l.SCALE_FACTOR)) {

        S = !0;
        break
    }
} else S = !0
}
if (S  &&  E.negate(), d  &&  E.negate(), n.profileSizeX < n.profileSizeY  &&  !p  ||  p  &&  !f) {

    var F = P.clone();
    h ? (P = E.clone().negate(), E = F.negate()) : (P = E.clone(), E = F)
}
var V = E.clone().cross(P).normalize();
return {

    xRay: y.toTHREEVector3(E),
    xRayCheckFailed: S,
    yRay: y.toTHREEVector3(P),
    zRay: y.toTHREEVector3(V),
    yRayIsNegate: h
}
}, y.toTHREEVector3 = function(t) {

return new o.Vector3(t.x, t.y, t.z)
}, y.checkMoldingConnectCorrectlyByPathData = function(t, e, n, o, r) {

if (!e  ||  !n  ||  2  !=  o.length  ||  !t) return !1;
if (!t.editor) return !0;
var i = n.moldingPathIdices;
if (!i  ||  2  !=  i.length) return !1;
var s = r.keepProfileCordinate  ||  !1,
l = r.yRayAsNormalDirection  ||  !1,
u = r.profileSizeX < r.profileSizeY  &&  !s  ||  s  &&  !l,
h = void 0,
p = void 0,
f = void 0;
if (o[0]  ==  i[0] ? (h = t.vertices[o[0]], p = t.vertices[o[1]], f = t.vertices[i[1]]) : o[0]  ==  i[1] ? (h = t.vertices[o[0]], p = t.vertices[o[1]], f = t.vertices[i[0]]) : o[1]  ==  i[0] ? (h = t.vertices[o[1]], p = t.vertices[o[0]], f = t.vertices[i[1]]) : o[1]  ==  i[1]  &&  (h = t.vertices[o[1]], p = t.vertices[o[0]], f = t.vertices[i[0]]), h) {

    var m = !1,
    g = !1,
    v = void 0,
    y = [],
    b = [p, h, f],
    x = c.isParallel(h.clone().sub(p), h.clone().sub(f)),
    w = Math.min(h.distanceTo(p), h.distanceTo(f)) / 100;
    if (x  ||  (v = d.getPlaneFromPolygon(b), y = d.projection2DPaths(v, [b])[0]), x) m = u ? !c.isSameDirection(e.cordinate.xRay, n.cordinate.xRay) : !c.isSameDirection(e.cordinate.yRay, n.cordinate.yRay), g = u ? !c.isSameDirection(e.cordinate.yRay, n.cordinate.yRay) : !c.isSameDirection(e.cordinate.xRay, n.cordinate.xRay);
    else {

        var P = h.clone().add(p).multiplyScalar(.5),
        E = h.clone().add(f).multiplyScalar(.5),
        S = u ? e.cordinate.xRay : e.cordinate.yRay,
        D = u ? n.cordinate.xRay : n.cordinate.yRay,
        k = c.isParallel(S, v.normal),
        M = c.isParallel(D, v.normal);
        if (k  &&  M) m = !c.isSameDirection(S, D);
        else if (k  ||  M) m = !(S.dot(D) > a.global.EQUAL_TOLERANCE);
        else {

            var _ = v.projectPoint(P.clone().add(S.normalize().clone().multiplyScalar(w))),
            C = v.projectPoint(E.clone().add(D.normalize().clone().multiplyScalar(w))),
            I = d.projection2DPaths(v, [
                [_]
            ])[0][0],
        N = d.projection2DPaths(v, [
            [C]
        ])[0][0],
    T = d.isPointInPolygon2D(I, y)  &&  d.isPointInPolygon2D(N, y),
    R = !d.isPointInPolygon2D(I, y)  &&  !d.isPointInPolygon2D(N, y);
    m = !T  &&  !R
}
var L = u ? e.cordinate.yRay : e.cordinate.xRay,
O = u ? n.cordinate.yRay : n.cordinate.xRay,
A = c.isParallel(L, v.normal),
z = c.isParallel(O, v.normal);
A  &&  z ? g = !c.isSameDirection(L, O) : A  ||  z ? g = !(L.dot(O) > a.global.EQUAL_TOLERANCE) : (_ = v.projectPoint(P.clone().add(L.normalize().clone().multiplyScalar(w))), C = v.projectPoint(E.clone().add(O.normalize().clone().multiplyScalar(w))), I = d.projection2DPaths(v, [
    [_]
])[0][0], N = d.projection2DPaths(v, [
[C]
])[0][0], T = d.isPointInPolygon2D(I, y)  &&  d.isPointInPolygon2D(N, y), R = !d.isPointInPolygon2D(I, y)  &&  !d.isPointInPolygon2D(N, y), g = !T  &&  !R)
}
return !m  &&  !g
}
return !1
}, y.getMoldingInfo = function(t, e, n, r, i, a, s) {

var l = [],
u = n.flipHorizontal  ||  !1;
if (!t  ||  !e  ||  !n  ||  e.length < 2) return l;
if (!r  ||  !r.length) {

    var h = n.profile;
    n.contentType  &&  !n.contentType._types  &&  (h = n.profile), r = y.parseProfile(h)
}
n.profile2ds = r;
for (var p = [], d = e.length, f = 0; f < d; f++) {

    var v = e[f],
    b = t.vertices[v];
    p.push(new o.Vector3(b.x, b.y, b.z))
}
var x = y.getPathPolyPlaneData(t, e),
w = {
},
P = x.smoothMap  ||  new g,
E = {
},
S = {
},
D = null  !=  x  &&  null  !=  x.polyPlane;
if (!n) return l;
var k = n.keepProfileCordinate  ||  !1,
M = n.yRayAsNormalDirection  ||  !1,
_ = n.profileSizeX < n.profileSizeY  &&  !k  ||  k  &&  !M,
C = i  ||  !1,
I = a  ||  !1,
N = d > 2  &&  e[0]  ==  e[d - 1],
T = [],
R = 1;
switch (t.unit) {

    case "m":
    R = .01;
    break;
    case "mm":
    R = 10
}
var L = null  !=  n.offsetX ? n.offsetX * R : 0,
O = null  !=  n.offsetY ? n.offsetY * R : 0;
if (l = function i() {

    l = [];
    var a = {
    },
c = void 0;
d = e.length - 1;
for (var u = T.slice(), h = 0; h < d; ++h) {

    var p = e[h],
    f = e[h + 1],
    m = new o.Vector3(t.vertices[p].x, t.vertices[p].y, t.vertices[p].z),
    g = new o.Vector3(t.vertices[f].x, t.vertices[f].y, t.vertices[f].z),
    v = [e[h], e[h + 1]],
    b = void 0;
    h > 0  &&  (b = a[[e[h - 1], e[h]].toString()]);
    var D = x;
    if (D  &&  D.polyPlane  ||  C  &&  b  ||  (D = y.getPathPolyPlaneData(t, v, r, n, I, b, 0  ==  h ? T : [])).smoothMap  &&  D.smoothMap.copyTo(P), s  &&  s.customData  &&  s.customData.polyPathIds  &&  s.customData.polyPathIds.length > d - 1  &&  (S[s.customData.polyPathIds[h]] ? D = S[s.customData.polyPathIds[h]] : t.getSegmentSubPath(v).forEach((function(t) {

        t  &&  t.polyPath  &&  (t.polyPath.id   == =  s.customData.polyPathIds[h]  ||  t.polyPath.customData  &&  s.customData.userDefinedIds  &&  s.customData.userDefinedIds[h]  &&  t.polyPath.customData.userDefinedId   == =  s.customData.userDefinedIds[h])  &&  (D = t, s.customData.polyPathNormalNegates  &&  s.customData.polyPathNormalNegates.length   == =  s.customData.polyPathIds.length  &&  1  ==  s.customData.polyPathNormalNegates[h]  &&  (D.normal = t.polyPath.targetNormal.clone().negate()), S[s.customData.polyPathIds[h]] = D)
    }))), C  &&  (D = y.getFlippedSubPathPolyPlaneData(t, D, v, r, n, I, b, 0  ==  h ? T : [])), a[v.toString()] = D, !D  ||  !D.polyPlane  ||  !D.polyPath) return h > 0  &&  0  ==  u.length ? (T.push(c), i()) : [];
var k = void 0,
M = "";
P  &&  (k = P.get(v[0], v[1]));
var N = void 0;
k  &&  (k.smoothSegmentInfo  ||  (k.smoothSegmentInfo = {

    segmentId: "default"
}), M = k.smoothSegmentInfo.segmentId, N = E[M], w[M] ? w[M].push(v[1]) : w[M] = v);
var R = y.getProfileCordinateByEdge(D, r, n, t, p, f, I, N);
k  &&  (E[M] = {

    xRayCheckFailed: R.xRayCheckFailed
}), 0  ==  h  &&  (c = D), l.push({

start: m,
end: g,
polyPlaneData: D,
smoothSegmentInfo: k ? {

    id: M,
    smoothIndices: w[M]
} : void 0,
cordinate: {

    xRay: R.xRay,
    yRay: R.yRay,
    zRay: R.zRay,
    yRayIsNegate: R.yRayIsNegate,
    needReverseProfile: _
}
})
}
return l
}(), P  &&  e[0]  ==  e[e.length - 1]) {

var A = P.get(e[0], e[1]);
if (A) {

    var z = A.smoothSegmentInfo.segmentId,
    B = [];
    if (w[z].length < e.length)
    for (var F = e.length - 1; F > 2; --F) {

        var V = P.get(e[F], e[F - 1]);
        if (!V) break;
        if (V.smoothSegmentInfo.segmentId  !=  z) break;
        B.unshift(e[F - 1])
    }
if (B.length > 0  &&  l.length > 0) {

    B.reverse();
    for (var j = 0; j < B.length; ++j) {

        var H = l.pop();
        l.unshift(H), w[z].pop(), w[z].unshift(B[j])
    }
}
}
}
var U = e.length > 3  &&  e[0]   == =  e[e.length - 1];
l.length > 0  &&  (0  !=  L  ||  0  !=  O)  &&  y._computeOffsetIntersection(l, N, L, O, u, a);
for (var G = 0; G < l.length; ++G) {

    var W = l[G],
    Y = W.cordinate,
    J = W.start,
    X = W.end,
    q = Y.needReverseProfile,
    Z = q ? Y.yRay.clone() : Y.xRay.clone(),
    K = q ? n.profileHeight : n.profileWidth,
    Q = q;
    !C  &&  D  ||  (Z = q ? Y.xRay.clone() : Y.yRay.clone(), K = q ? n.profileWidth : n.profileHeight, Q = !q);
    var $ = J.distanceTo(X) < 2 * K;
    K = Math.min(K, 1e-4), Z.normalize().multiplyScalar(K), Q  &&  Y.yRayIsNegate  &&  Z.negate();
    var tt = J.clone().add(Z),
    et = X.clone().add(Z);
    W.offsetStart = tt, W.offsetEnd = et, W.isTinySegment = $
}
for (var nt = [], ot = 0; ot < l.length;) {

    var rt = l[ot];
    if (rt.smoothSegmentInfo) {

        var it = rt.smoothSegmentInfo.smoothIndices;
        if (it.length   == =  e.length) return l;
        var at = (new o.Vector3).subVectors(rt.end, rt.start).normalize(),
        st = void 0;
        0   == =  ot ? U  &&  (st = l[l.length - 1]) : st = l[ot - 1];
        var lt = ot + it.length - 2,
        ct = l[lt],
        ut = void 0;
        if (lt   == =  l.length - 1 ? U  &&  (ut = l[0]) : ut = l[lt + 1], st  &&  null  ==  rt.needCutWithLast) {

            var ht = (new o.Vector3).subVectors(st.end, st.start).normalize(),
            pt = m.getIntersection(new o.Line3(rt.offsetStart, rt.offsetEnd), new o.Line3(st.offsetStart, st.offsetEnd), !0, !0);
            if (rt.needCutWithLast = !!pt, rt.notConnectWithLast = !pt  &&  c.isNormalParallel(at, ht), st.needCutWithNext = rt.needCutWithLast, st.notConnectWithNext = rt.notConnectWithLast, !rt.needCutWithLast  &&  !rt.notConnectWithLast  &&  at.dot(ht) < -.9) {

                var dt = Math.min(rt.start.distanceTo(rt.end) / 5, .1),
                ft = Math.min(st.start.distanceTo(st.end) / 5, .1),
                mt = Math.min(dt, ft),
                gt = rt.start.clone().add(at.clone().normalize().multiplyScalar(mt)),
                vt = st.end.clone().add(ht.clone().normalize().negate().multiplyScalar(mt)),
                yt = {

                    start: vt,
                    end: gt,
                    cordinate: {

                        yRayIsNegate: rt.cordinate.yRayIsNegate,
                        needReverseProfile: rt.cordinate.needReverseProfile
                    }
            },
        bt = (new o.Vector3).subVectors(gt, vt).normalize();
        if (c.isSameDirection(rt.cordinate.xRay, st.cordinate.xRay)) {

            yt.cordinate.xRay = rt.cordinate.xRay.clone(), yt.cordinate.yRay = bt.cross(yt.cordinate.xRay).normalize();
            var xt = rt.cordinate.yRay.clone().add(st.cordinate.yRay).normalize();
            yt.cordinate.yRay.dot(xt) < 0  &&  yt.cordinate.yRay.negate()
        } else {

        yt.cordinate.yRay = rt.cordinate.yRay.clone(), yt.cordinate.xRay = bt.cross(yt.cordinate.yRay).normalize();
        var wt = rt.cordinate.xRay.clone().add(st.cordinate.xRay).normalize();
        yt.cordinate.xRay.dot(wt) < 0  &&  yt.cordinate.xRay.negate()
    }
yt.cordinate.zRay = yt.cordinate.xRay.clone().cross(yt.cordinate.yRay), nt.push(yt), st.end = vt, rt.start = gt
}
}
for (var Pt = 0; Pt < it.length - 1; ++Pt) {

    var Et = l[ot + Pt];
    Et  &&  Et.smoothSegmentInfo  &&  (Et.smoothSegmentInfo.curveIndex = Pt, Et.smoothSegmentInfo.curveStartInfo = l[ot], Et.smoothSegmentInfo.curveEndInfo = l[ot + it.length - 2], nt.push(Et))
}
if (ut  &&  null  ==  ct.needCutWithNext) {

    var St = (new o.Vector3).subVectors(ct.end, ct.start).normalize(),
    Dt = (new o.Vector3).subVectors(ut.end, ut.start).normalize();
    if (pt = m.getIntersection(new o.Line3(ct.offsetStart, ct.offsetEnd), new o.Line3(ut.offsetStart, ut.offsetEnd), !0, !0), ct.needCutWithNext = !!pt, ct.notConnectWithNext = !pt  &&  c.isNormalParallel(St, Dt), ut.needCutWithLast = ct.needCutWithNext, ut.notConnectWithLast = ct.notConnectWithNext, !ct.notConnectWithNext  &&  !ct.needCutWithNext  &&  St.dot(Dt) < -.9) {

        var kt = Math.min(ct.start.distanceTo(ct.end) / 5, .1),
        Mt = Math.min(ut.start.distanceTo(ut.end) / 5, .1),
        _t = Math.min(kt, Mt),
        Ct = ct.end.clone().add(St.clone().normalize().negate().multiplyScalar(_t)),
        It = ut.start.clone().add(Dt.clone().normalize().multiplyScalar(_t)),
        Nt = {

            start: Ct,
            end: It,
            cordinate: {

                yRayIsNegate: ct.cordinate.yRayIsNegate,
                needReverseProfile: ct.cordinate.needReverseProfile
            }
    },
Tt = (new o.Vector3).subVectors(It, Ct).normalize();
if (c.isSameDirection(ct.cordinate.xRay, ut.cordinate.xRay)) {

    Nt.cordinate.xRay = ct.cordinate.xRay.clone(), Nt.cordinate.yRay = Tt.cross(Nt.cordinate.xRay).normalize();
    var Rt = ct.cordinate.yRay.clone().add(ut.cordinate.yRay).normalize();
    Nt.cordinate.yRay.dot(Rt) < 0  &&  Nt.cordinate.yRay.negate()
} else {

Nt.cordinate.yRay = ct.cordinate.yRay.clone(), Nt.cordinate.xRay = Tt.cross(Nt.cordinate.yRay).normalize();
var Lt = ct.cordinate.xRay.clone().add(ut.cordinate.xRay).normalize();
Nt.cordinate.xRay.dot(Lt) < 0  &&  Nt.cordinate.xRay.negate()
}
Nt.cordinate.zRay = Nt.cordinate.xRay.clone().cross(Nt.cordinate.yRay), nt.push(Nt), ct.end = Ct, ut.start = It
}
}
ot  +=  it.length - 1
} else nt.push(rt), ++ot
}
return nt
}, y._computeOffsetIntersection = function(t, e, n, r, i, a) {

for (var s = t.map((function() {

    return {

        start: void 0,
        end: void 0
    }
})), l = !0, u = 0; u < t.length; ++u) {

var h = t[u],
p = s[u],
d = u - 1  >=  0 ? t[u - 1] : null,
f = u - 1  >=  0 ? s[u - 1] : null;
0  ==  u  &&  e  &&  t.length > 1  &&  (d = t[t.length - 1], f = s[t.length - 1]);
var g = h.cordinate,
v = h.start,
y = h.end,
b = g.needReverseProfile,
x = b ? g.yRayIsNegate ? g.yRay.clone().negate() : g.yRay.clone() : g.xRay.clone();
i  &&  x.negate();
var w = b ? g.xRay.clone() : g.yRayIsNegate ? g.yRay.clone().negate() : g.yRay.clone();
if (a  &&  w.negate(), d) {

    var P = d.cordinate,
    E = d.start,
    S = d.end,
    D = b ? P.yRayIsNegate ? P.yRay.clone().negate() : P.yRay.clone() : P.xRay.clone();
    i  &&  D.negate();
    var k = b ? P.xRay.clone() : P.yRayIsNegate ? P.yRay.clone().negate() : P.yRay.clone();
    if (a  &&  k.negate(), c.isSameDirection(k, w)) {

        var M = x.clone().add(D).normalize(),
        _ = (new o.Vector3).subVectors(v, y).normalize(),
        C = (new o.Vector3).subVectors(S, E).normalize(),
        I = n / Math.sqrt((1 - _.dot(C)) / 2);
        if (I = n < 0 ? Math.max(I, 3 * n) : Math.min(I, 3 * n), p.start = v.clone().add(M.clone().normalize().multiplyScalar(I)).add(w.clone().normalize().multiplyScalar(r)), f.end = p.start, f.start) {

            var N = new o.Line3(d.start, f.start),
            T = new o.Line3(h.start, p.start);
            if (m.getIntersection(N, T, !0, !0)) {

                l = !1;
                break
            }
    }
} else {

var R = w.clone().add(k).normalize(),
L = (new o.Vector3).subVectors(v, y).normalize(),
O = (new o.Vector3).subVectors(S, E).normalize(),
A = r / Math.sqrt((1 - L.dot(O)) / 2);
if (A = r < 0 ? Math.max(A, 3 * r) : Math.min(A, 3 * r), p.start = v.clone().add(R.clone().normalize().multiplyScalar(A)).add(x.clone().normalize().multiplyScalar(n)), f.end = p.start, f.start) {

    var z = new o.Line3(d.start, f.start),
    B = new o.Line3(h.start, p.start);
    if (m.getIntersection(z, B, !0, !0)) {

        l = !1;
        break
    }
}
}
} else p.start = v.clone().add(x.clone().normalize().multiplyScalar(n)).add(w.clone().normalize().multiplyScalar(r));
u  !=  t.length - 1  ||  e  ||  (p.end = y.clone().add(x.clone().normalize().multiplyScalar(n)).add(w.clone().normalize().multiplyScalar(r)))
}
if (l)
for (var F = 0; F < t.length; ++F) {

    var V = t[F],
    j = s[F];
    j.start  &&  (V.start = j.start), j.end  &&  (V.end = j.end)
}
}, y._clearGlobalCache = function() {

if (!(v.size < 5)) {

    var t = v.keys();
    v.delete(t.next().value)
}
}, y._calculateProfileDefaultDistance = function(t, e, n) {

if (t  &&  t.profile  &&  e) {

    for (var o = t.profileSizeX * n, r = t.profileSizeY * n, i = 0, a = 0, s = e.length - 1; a < s; a++) {

        var l = e[a],
        c = e[a + 1];
        i  +=  Math.hypot((c.y - l.y) * r, (c.x - l.x) * o)
    }
return i  /=  n
}
}, y.doLineArcMoldingCut = function(t, e) {

var n = !(arguments.length > 2  &&  void 0  ! ==   arguments[2])  ||  arguments[2];
if (e  &&  !(e.length < 3)) {

    for (var o = void 0, i = function(i, a, s) {

        for (var l = [], u = [], h = void 0, p = 0; p < e.length; ++p)(h = i(p))  &&  !h.isRemoved  &&  (0  ==  l.length ? (l = [h.profilePoints[0], h.profilePoints[1]], u = [h.profilePoints[3], h.profilePoints[2]]) : (l.push(h.profilePoints[1]), u.push(h.profilePoints[2])));
        if (!(l.length < 3  ||  u.length < 3)) {

            var d = a(),
            m = [d.profilePoints[0], d.profilePoints[1]],
            g = [d.profilePoints[3], d.profilePoints[2]],
            v = n ? 1 : l.length - 2,
            y = void 0;
            if (o  &&  s) v = o.endIndex, y = o.intersectPt;
            else {

                var b = n ? l[0] : l[l.length - 1],
                x = n ? m[1] : m[0];
                if (c.isPointEqual(b, x)) y = b;
                else {

                    var w = b.clone().add(x).multiplyScalar(.5),
                    P = r.computeLineArcIntersectInfo(m, l, w, e.length + 1, n);
                    P  &&  P.crossPlane  &&  (v = P.arcIntersectEndIndex, y = n ? f.lineSegmentIntersectPlane(l[v], l[v - 1], P.crossPlane) : f.lineSegmentIntersectPlane(l[v], l[v + 1], P.crossPlane))
                }
        }
    var E = n ? 1 : u.length - 2,
    S = void 0,
    D = n ? u[0] : u[u.length - 1],
    k = n ? g[1] : g[0];
    if (c.isPointEqual(D, k)) S = D;
    else {

        var M = D.clone().add(k).multiplyScalar(.5),
        _ = r.computeLineArcIntersectInfo(g, u, M, e.length + 1, n);
        _  &&  _.crossPlane  &&  (E = _.arcIntersectEndIndex, S = n ? f.lineSegmentIntersectPlane(u[E], u[E - 1], _.crossPlane) : f.lineSegmentIntersectPlane(u[E], u[E + 1], _.crossPlane))
    }
if (y  &&  S) {

    var C = void 0;
    if (n) {

        for (var I = Math.max(v, E), N = 0; N < I - 1; ++N)(C = i(N)).isRemoved = !0;
        (C = i(I - 1)).profilePoints[0].x = y.x, C.profilePoints[0].y = y.y, C.profilePoints[0].z = y.z, C.profilePoints[3].x = S.x, C.profilePoints[3].y = S.y, C.profilePoints[3].z = S.z, d.profilePoints[1].x = y.x, d.profilePoints[1].y = y.y, d.profilePoints[1].z = y.z, d.profilePoints[2].x = S.x, d.profilePoints[2].y = S.y, d.profilePoints[2].z = S.z
    } else {

    for (var T = e.length + 1 - l.length, R = Math.min(v, E), L = e.length - 1; L > R + T; --L)(C = i(L)).isRemoved = !0;
    (C = i(R + T)).profilePoints[1].x = y.x, C.profilePoints[1].y = y.y, C.profilePoints[1].z = y.z, C.profilePoints[2].x = S.x, C.profilePoints[2].y = S.y, C.profilePoints[2].z = S.z, d.profilePoints[0].x = y.x, d.profilePoints[0].y = y.y, d.profilePoints[0].z = y.z, d.profilePoints[3].x = S.x, d.profilePoints[3].y = S.y, d.profilePoints[3].z = S.z
}
} else y  ||  S  ||  !t.isTinySegment  ||  (d.isRemoved = !0);
s  &&  (o = {

    endIndex: E,
    intersectPt: S
})
}
}, a = e[0].profileFaceDatas.length, s = function(n) {

i((function(t) {

    return e[t].profileFaceDatas[n]
}), (function(e) {

return t.profileFaceDatas[n]
}), !0)
}, l = 0; l < a; ++l) s(l);
i((function(t) {

    return e[t].startFlatFaceData
}), (function(e) {

return t.startFlatFaceData
}), !1), i((function(t) {

return e[t].endFlatFaceData
}), (function(e) {

return t.endFlatFaceData
}), !1)
}
}, y.doArcArcMoldingCut = function(t, e) {

if (t  &&  !(t.length < 3)  &&  e  &&  !(e.length < 3)) {

    for (var n = void 0, o = function(o, i, a) {

        for (var s = [], l = [], u = [], h = [], p = void 0, d = void 0, m = 0; m < e.length; ++m)(p = o(m))  &&  !p.isRemoved  &&  (0  ==  s.length ? (s = [p.profilePoints[0], p.profilePoints[1]], u = [p.profilePoints[3], p.profilePoints[2]]) : (s.push(p.profilePoints[1]), u.push(p.profilePoints[2])));
        for (var g = 0; g < t.length; ++g)(d = i(g))  &&  !d.isRemoved  &&  (0  ==  l.length ? (l = [d.profilePoints[0], d.profilePoints[1]], h = [d.profilePoints[3], d.profilePoints[2]]) : (l.push(d.profilePoints[1]), h.push(d.profilePoints[2])));
        if (!(s.length < 3  ||  u.length < 3  ||  l.length < 3  ||  h.length < 3)) {

            var v = 1,
            y = l.length - 2,
            b = void 0;
            if (n  &&  a) v = n.endIndex, b = n.intersectPt;
            else {

                var x = s[0],
                w = l[l.length - 1];
                if (c.isPointEqual(x, w)) b = x;
                else {

                    var P = x.clone().add(w).multiplyScalar(.5),
                    E = r.computeArcArcIntersectInfo(l, s, P, t.length + 1, e.length + 1);
                    E  &&  E.crossPlane  &&  (v = E.arcIntersectEndIndex, y = E.arcIntersectEndIndexLast, b = f.lineSegmentIntersectPlane(s[v], s[v - 1], E.crossPlane))
                }
        }
    var S = 1,
    D = h.length - 2,
    k = void 0,
    M = u[0],
    _ = h[h.length - 1];
    if (c.isPointEqual(M, _)) k = M;
    else {

        var C = M.clone().add(_).multiplyScalar(.5),
        I = r.computeArcArcIntersectInfo(h, u, C, t.length + 1, e.length + 1);
        I  &&  I.crossPlane  &&  (S = I.arcIntersectEndIndex, D = I.arcIntersectEndIndexLast, k = f.lineSegmentIntersectPlane(u[S], u[S - 1], I.crossPlane))
    }
if (b  &&  k) {

    for (var N = Math.max(v, S), T = void 0, R = void 0, L = 0; L < N - 1; ++L)(T = o(L))  &&  (T.isRemoved = !0);
    (T = o(N - 1))  &&  (T.profilePoints[0].x = b.x, T.profilePoints[0].y = b.y, T.profilePoints[0].z = b.z, T.profilePoints[3].x = k.x, T.profilePoints[3].y = k.y, T.profilePoints[3].z = k.z);
    var O = t.length + 1 - l.length;
    N = Math.min(y, D);
    for (var A = t.length - 1; A > N + O; --A)(R = i(A))  &&  (R.isRemoved = !0);
    (R = i(N + O))  &&  (R.profilePoints[1].x = b.x, R.profilePoints[1].y = b.y, R.profilePoints[1].z = b.z, R.profilePoints[2].x = k.x, R.profilePoints[2].y = k.y, R.profilePoints[2].z = k.z)
}
a  &&  (n = {

    endIndex: S,
    intersectPt: k
})
}
}, i = e[0].profileFaceDatas.length, a = function(n) {

o((function(t) {

    return e[t].profileFaceDatas[n]
}), (function(e) {

return t[e].profileFaceDatas[n]
}), !0)
}, s = 0; s < i; ++s) a(s);
o((function(t) {

    return e[t].startFlatFaceData
}), (function(e) {

return t[e].startFlatFaceData
}), !1), o((function(t) {

return e[t].endFlatFaceData
}), (function(e) {

return t[e].endFlatFaceData
}), !1)
}
}, y.createMolding = function(t, e, n, r, l, u, m, g, b) {

if (u  &&  u.profile  &&  n) {

    var x = (r = r  ||  n)  &&  r.toString ? r.toString() : "",
    w = n  &&  n.toString ? n.toString() : "",
    P = null;
    v.has(u.profile)  &&  (P = v.get(u.profile).profile2ds);
    var E = y.getMoldingInfo(t, n, u, P, m, g, e),
    S = E;
    x  !=  w  &&  0  ==  (S = y.getMoldingInfo(t, r, u, u.profile2ds, m, g, e)).length  &&  (S = E);
    var D = S.length;
    if (0  !=  D) {

        var k = 100;
        switch (t.unit) {

            case "m":
            k = 1;
            break;
            case "mm":
            k = 1e3
        }
    var M = u.profileWidth * k,
    C = u.profileHeight * k,
    I = u.profileSizeX * k,
    N = u.profileSizeY * k,
    T = y.MoldingFaceMaterialBaseId + u.seekId + "/" + parseInt(M) + "_" + parseInt(C),
    R = T + "/profile",
    L = T + "/face",
    O = t.customData ? t.customData.uvBasePoints : void 0;
    l  ||  (l = {

        normalTextureUrl: u.normalTexture,
        textureUrl: ""
    });
var A = void 0  ! ==   l.tileSize_x ? l.tileSize_x : 1,
z = void 0  ! ==   l.tileSize_y ? l.tileSize_y : 1,
B = y.getProfileShape(u);
if (B) {

    0  ==  B[B.length - 1].x  &&  0  ==  B[B.length - 1].y  &&  B.pop();
    var F = void 0;
    if (v  &&  v.has(u.profile)) {

        var V = v.get(u.profile);
        V.scaleFactor  ==  k  &&  Math.abs(V.height - C) < a.global.EQUAL_TOLERANCE  &&  Math.abs(V.thickness - M) < a.global.EQUAL_TOLERANCE  &&  (F = V.profileDistance)
    }
var j = y._calculateProfileDefaultDistance(u, B, k);
F  ||  (F = y._calculateProfileDistance(u, B, k), v.set(u.profile, {

    profile2ds: u.profile2ds,
    profileDistance: F,
    scaleFactor: k,
    height: C,
    thickness: M
})), y._clearGlobalCache();
var H = 1 / F * z / A,
U = 1 / F;
h.textureOptionsMap[R] = {

    textureUrl: l.textureUrl  ||  l.textureURI,
    normalTextureUrl: l.normalTextureUrl  ||  l.normalTexture,
    repeatX: H,
    repeatY: U,
    crossOrigin: "anonymous"
}, h.textureOptionsMap[L] = {

textureUrl: l.textureUrl  ||  l.textureURI,
normalTextureUrl: "",
repeatX: H,
repeatY: U,
crossOrigin: "anonymous"
};
var G = function(t) {

    var e = [];
    return B.forEach((function(n) {

        var r = new o.Vector3(n.x * M, n.y * C, 0);
        e.push(r.applyMatrix4(t))
    })), e
},
W = function(t) {

    var e = [];
    return B.forEach((function(n) {

        var r = new o.Vector3(n.x * I, n.y * N, 0);
        e.push(r.applyMatrix4(t))
    })), e
},
Y = function(t) {

    if (t  >=  D) return null;
    var e = S[t];
    return e.start  &&  e.end  &&  e.cordinate ? (e.start = new o.Vector3(e.start.x, e.start.y, e.start.z), e.end = new o.Vector3(e.end.x, e.end.y, e.end.z), e.cordinate.xRay = new o.Vector3(e.cordinate.xRay.x, e.cordinate.xRay.y, e.cordinate.xRay.z), e.cordinate.yRay = new o.Vector3(e.cordinate.yRay.x, e.cordinate.yRay.y, e.cordinate.yRay.z), e.cordinate.zRay = new o.Vector3(e.cordinate.zRay.x, e.cordinate.zRay.y, e.cordinate.zRay.z), e) : null
},
J = !1;
D > 2  &&  (J = S[0].start.distanceTo(S[D - 1].end) < 1e-5);
var X = void 0;
e ? (e.setFastCompute(!1), e.removeAll(), X = e) : X = t.createChildDocument({

    Class: p.Class,
    unit: t.unit
}, {

parentDoc: t
}), X.setFastCompute(!0);
for (var q = void 0, Z = void 0, K = void 0, Q = [], $ = 0; $ < D; ++$) {

    var tt = Y($);
    Q.push(tt)
}
for ($ = 0; $ < D; ++$) {

    tt = Q[$];
    var et = !1;
    if (E.forEach((function(t) {

        (c.isPointEqual(t.start, tt.start)  &&  c.isPointEqual(t.end, tt.end)  ||  c.isPointEqual(t.start, tt.end)  &&  c.isPointEqual(t.end, tt.start))  &&  (et = !0)
    })), et) {

    var nt = tt.start,
    ot = tt.end,
    rt = 0  ==  $,
    it = $  ==  D - 1,
    at = tt.smoothSegmentInfo,
    st = (at ? at.smoothIndices : []).length - 1;
    at  &&  D > st  &&  0  ==  at.curveIndex ? null  ==  tt.crossWithLastResult  &&  tt.needCutWithLast  &&  function() {

        q = void 0;
        var t, e = void 0,
        n = $ - 1,
        o = $ - 1;
        if (0  ==  (t = $) ? J  &&  (q = Q[D - 1], o = D - 1) : (q = Q[t - 1], o = t - 1), function t(o) {

            if (0  ==  o) {

                if (!J) return;
                e = Q[D - 1], n = D - 1
            } else e = Q[o - 1], n = o - 1;
        e  &&  e.isTinySegment  &&  !e.smoothSegmentInfo  &&  t(n)
    }($), q)
if (q.smoothSegmentInfo) {

    var r = q.smoothSegmentInfo.smoothIndices.length - 1,
    i = Q.slice(o - r + 1, o + 1);
    tt.crossWithLastResult = {

        lastIsCurve: !0,
        lastInfos: i
    }
} else if (tt.crossWithLastResult = {

lastIsCurve: !1,
lastInfos: [q]
}, q.isTinySegment  &&  (tt.crossWithLastResult.lastNonTinyIsCurve = !!e.smoothSegmentInfo, tt.crossWithLastResult.lastNonTinyInfos = [e], e.smoothSegmentInfo)) {

var a = e.smoothSegmentInfo.smoothIndices.length - 1,
s = Q.slice(n - a + 1, n + 1);
tt.crossWithLastResult.lastNonTinyInfos = s
}
}() : at  &&  D > st  &&  at.curveIndex  ==  st - 1  &&  null  ==  tt.crossWithNextResult  &&  tt.needCutWithNext  &&  function() {

Z = void 0;
var t, e = void 0,
n = $ + 1;
(t = $)  ==  D - 1 ? J  &&  (Z = Q[0]) : Z = Q[t + 1],
function t(o) {

    if (o  ==  D - 1) {

        if (!J) return;
        e = Q[0], n = 0
    } else e = Q[o + 1], n = o + 1;
e  &&  e.isTinySegment  &&  !e.smoothSegmentInfo  &&  t(n)
}($), Z  &&  (Z.smoothSegmentInfo  ||  (tt.crossWithNextResult = {

nextIsCurve: !1,
nextInfos: [Z]
}, Z.isTinySegment  &&  e  &&  !e.smoothSegmentInfo  &&  (tt.crossWithNextResult.nextNonTinyInfos = [e])))
}();
var lt = null,
ct = null;
rt ? J  &&  (lt = Q[D - 1]) : lt = Q[$ - 1], it ? J  &&  (ct = Q[0]) : ct = Q[$ + 1], tt.lastInfo = lt, tt.nextInfo = ct;
var ut = null  !=  lt,
ht = null  !=  ct,
pt = new o.Matrix4,
dt = tt.cordinate;
pt.makeBasis(dt.xRay, dt.yRay, dt.zRay);
var ft = G(pt),
mt = W(pt),
gt = ft.length - 1,
vt = (new o.Vector3).subVectors(ot, nt).normalize(),
yt = void 0,
bt = void 0;
if (lt) {

    var xt = (new o.Vector3).subVectors(lt.end, lt.start).normalize();
    if (!c.isNormalParallel(vt, xt)) {

        var wt = xt.clone().add(vt).normalize(),
        Pt = c.isPointEqual(nt, lt.end) ? nt : ot;
        yt = (new o.Plane).setFromNormalAndCoplanarPoint(wt, Pt)
    }
}
if (ct) {

    var Et = (new o.Vector3).subVectors(ct.end, ct.start).normalize();
    c.isNormalParallel(vt, Et)  ||  (wt = Et.clone().add(vt).normalize(), Pt = c.isPointEqual(ot, ct.start) ? ot : nt, bt = (new o.Plane).setFromNormalAndCoplanarPoint(wt, Pt))
}
var St = [],
Dt = function(t, e) {

    if (e) {

        var n = 10 * k,
        o = 10 * nt.distanceTo(ot) < n ? n : 10 * nt.distanceTo(ot),
        r = t.clone().add(vt.clone().normalize().multiplyScalar(o)),
        i = t.clone().add(vt.clone().normalize().multiplyScalar(-o));
        return f.lineSegmentIntersectPlane(r, i, e)
    }
return t.clone()
};
at ? (0  ==  at.curveIndex  &&  tt.needCutWithLast  &&  (yt = void 0), at.curveIndex  ==  at.smoothIndices.length - 2  &&  tt.needCutWithNext  &&  (bt = void 0)) : (ct  &&  tt.needCutWithNext  &&  ct.smoothSegmentInfo  &&  (bt = void 0), lt  &&  tt.needCutWithLast  &&  lt.smoothSegmentInfo  &&  (yt = void 0)), tt.profileFaceDatas = [];
for (var kt = [], Mt = [], _t = 0; _t < gt; _t++) {

    var Ct = ft[_t],
    It = ft[_t + 1],
    Nt = mt[_t],
    Tt = mt[_t + 1],
    Rt = [new o.Vector3(nt.x + Ct.x, nt.y + Ct.y, nt.z + Ct.z), new o.Vector3(ot.x + Ct.x, ot.y + Ct.y, ot.z + Ct.z), new o.Vector3(ot.x + It.x, ot.y + It.y, ot.z + It.z), new o.Vector3(nt.x + It.x, nt.y + It.y, nt.z + It.z)],
    Lt = Dt(Rt[1], bt),
    Ot = Dt(Rt[2], bt),
    At = [tt.intersectInfoWithLast ? tt.intersectInfoWithLast.profilePoints1[_t] : Dt(Rt[0], yt), Lt, Ot, tt.intersectInfoWithLast ? tt.intersectInfoWithLast.profilePoints2[_t] : Dt(Rt[3], yt)];
    kt.push(Lt), Mt.push(Ot);
    var zt = [new o.Vector3(nt.x + Nt.x, nt.y + Nt.y, nt.z + Nt.z), new o.Vector3(ot.x + Nt.x, ot.y + Nt.y, ot.z + Nt.z), new o.Vector3(ot.x + Tt.x, ot.y + Tt.y, ot.z + Tt.z), new o.Vector3(nt.x + Tt.x, nt.y + Tt.y, nt.z + Tt.z)],
    Bt = d.getPolygonNormal(Rt);
    Bt  &&  (tt.profileFaceDatas.push({

        profilePoints: At,
        nonOffsetProfilePoints: Rt,
        nonOffsetProfilePointsDefault: zt,
        xRay: vt,
        xRayCheckVector: (new o.Vector3).subVectors(Rt[3], Rt[0]).normalize()
    }), St.push({

    nonOffsetPath3d: Rt,
    normal: Bt,
    type: "profileFace"
}))
}
ct  &&  bt  &&  (ct.intersectInfoWithLast = {

    profilePoints1: kt,
    profilePoints2: Mt
});
var Ft = [];
for (Ft.push(new o.Vector3(nt.x, nt.y, nt.z)), _t = 0; _t < ft.length; _t++) {

    var Vt = ft[_t];
    Ft.push(new o.Vector3(nt.x + Vt.x, nt.y + Vt.y, nt.z + Vt.z))
}
var jt = d.getPolygonNormal(Ft);
jt  &&  (ut  ||  (tt.startSideFaceData = {

    profilePoints: Ft
}), St.push({

nonOffsetPath3d: Ft,
normal: jt.clone(),
type: "startSideFace"
}));
var Ht = [];
for (_t = 0; _t < ft.length; _t++) Vt = ft[ft.length - _t - 1], Ht.push(new o.Vector3(ot.x + Vt.x, ot.y + Vt.y, ot.z + Vt.z));
Ht.push(new o.Vector3(ot.x, ot.y, ot.z)), (jt = d.getPolygonNormal(Ht))  &&  (ht  ||  (tt.endSideFaceData = {

    profilePoints: Ht
}), St.push({

nonOffsetPath3d: Ht,
normal: jt.clone(),
type: "endSideFace"
}));
var Ut = [new o.Vector3(nt.x, nt.y, nt.z), new o.Vector3(ot.x, ot.y, ot.z), new o.Vector3(ot.x + ft[0].x, ot.y + ft[0].y, ot.z + ft[0].z), new o.Vector3(nt.x + ft[0].x, nt.y + ft[0].y, nt.z + ft[0].z)],
Gt = tt.intersectInfoWithLast ? tt.intersectInfoWithLast.startSideFace : Dt(Ut[3], yt),
Wt = Dt(Ut[2], bt),
Yt = [new o.Vector3(nt.x, nt.y, nt.z), new o.Vector3(ot.x, ot.y, ot.z), Wt, Gt];
ct  &&  bt  &&  (ct.intersectInfoWithLast.startSideFace = Wt), (jt = d.getPolygonNormal(Ut))  &&  (tt.startFlatFaceData = {

    profilePoints: Yt,
    nonOffsetProfilePoints: Ut,
    xRay: vt
}, St.push({

nonOffsetPath3d: Ut,
type: "startFlatFace",
normal: jt.clone()
}));
var Jt = ft.length - 1;
if (Wt = Dt((Ut = [new o.Vector3(nt.x, nt.y, nt.z), new o.Vector3(ot.x, ot.y, ot.z), new o.Vector3(ot.x + ft[Jt].x, ot.y + ft[Jt].y, ot.z + ft[Jt].z), new o.Vector3(nt.x + ft[Jt].x, nt.y + ft[Jt].y, nt.z + ft[Jt].z)])[2], bt), Gt = tt.intersectInfoWithLast ? tt.intersectInfoWithLast.endSideFace : Dt(Ut[3], yt), Yt = [new o.Vector3(nt.x, nt.y, nt.z), new o.Vector3(ot.x, ot.y, ot.z), Wt, Gt], ct  &&  bt  &&  (ct.intersectInfoWithLast.endSideFace = Wt), (jt = d.getPolygonNormal(Ut))  &&  (tt.endFlatFaceData = {

    profilePoints: Yt,
    nonOffsetProfilePoints: Ut,
    xRay: vt
}, St.push({

nonOffsetPath3d: Ut,
type: "endFlatFace",
normal: jt.clone()
})), K) {

if ($  ==  D - 1  &&  ht) {

    var Xt = y.checkMoldingNormals(St);
    K.endSideFaceNeedReverse = Xt.endSideFaceNeedReverse
}
} else K = y.checkMoldingNormals(St)
}
}
for ($ = 0; $ < D; ++$) {

    var qt = Q[$];
    if (qt.crossWithLastResult) {

        var Zt = qt.crossWithLastResult.lastIsCurve;
        if (qt.smoothSegmentInfo  &&  qt.crossWithLastResult.lastInfos) {

            var Kt = qt.smoothSegmentInfo.smoothIndices.length - 1,
            Qt = Q.slice($, $ + Kt);
            Zt ? this.doArcArcMoldingCut(qt.crossWithLastResult.lastInfos, Qt) : (this.doLineArcMoldingCut(qt.crossWithLastResult.lastInfos[0], Qt), qt.crossWithLastResult.lastNonTinyInfos  &&  (qt.crossWithLastResult.lastNonTinyIsCurve ? this.doArcArcMoldingCut(qt.crossWithLastResult.lastNonTinyInfos, Qt) : this.doLineArcMoldingCut(qt.crossWithLastResult.lastNonTinyInfos[0], Qt)))
        } else Zt  &&  this.doLineArcMoldingCut(qt, qt.crossWithLastResult.lastInfos, !1)
} else if (qt.crossWithNextResult  &&  qt.smoothSegmentInfo  &&  qt.crossWithNextResult.nextInfos) {

var $t = qt.smoothSegmentInfo.smoothIndices.length - 1,
te = Q.slice($ - $t + 1, $ + 1);
this.doLineArcMoldingCut(qt.crossWithNextResult.nextInfos[0], te, !1), qt.crossWithNextResult.nextNonTinyInfos  &&  this.doLineArcMoldingCut(qt.crossWithNextResult.nextNonTinyInfos[0], te, !1)
}
}
var ee = function(t, e, n, r, i) {

    if (!t  ||  !Array.isArray(t)  ||  t.length < 3) return [];
    var a = [],
    s = O ? O[$] : i;
    t.forEach((function(t) {

        a.push((new o.Vector3).copy(t).multiplyScalar(1 / k))
    }));
var l = a[0];
s  &&  (l = new o.Line3(a[0], a[1]).closestPointToPoint(s)), n = n  ||  (new o.Vector3).subVectors(a[1], a[0]).normalize();
for (var c = new o.Ray(l, n), u = e ? e.clone().cross(n).normalize() : new o.Vector3(1, 0, 0), h = new o.Ray(l, u), p = [], d = 0; d < a.length; d++) {

    var f = c.directionDistance(a[d]),
    m = Math.abs(h.directionDistance(a[d])),
    g = new o.Vector2(f, m);
    r  &&  g.add(r), p.push(g)
}
return p
},
ne = [],
oe = function() {

    var t = Q[$],
    e = new o.Vector2,
    n = new o.Vector2;
    if (!t  ||  !t.profileFaceDatas) return "continue";
    var r = 0,
    a = 0  ==  ne.length,
    c = void 0;
    t.profileFaceDatas.forEach((function(t) {

        var u = d.getPolygonNormal(t.nonOffsetProfilePoints);
        if (u  &&  !t.isRemoved) {

            K  &&  K.profileFaceNeedReverse  &&  u.negate();
            var h = t.cutPath  ||  t.profilePoints;
            if (O  ||  c  ||  (c = h[0]), t.xRayCheckVector) {

                var p = u.clone().cross(t.xRayCheckVector).normalize();
                t.xRay.dot(p) < 0  &&  t.xRay.negate()
            }
        var f = ee(h, u, t.xRay, e, c),
        m = f;
        a ? (m = ee(t.nonOffsetProfilePointsDefault, u, t.xRay, n, c), ne.push(m)) : m = ne[r];
        var g = {

            fpMaterialData: l,
            faceMaterialId: R,
            uvs: f
        };
    if (function(t, e) {

        t.forEach((function(t, n) {

            t.y = e[n].y / j * F
        }))
}(g.uvs, m), b  &&  (g.defaultFpMaterialData = b), e = new o.Vector2(0, f[f.length - 1].y), n = new o.Vector2(0, m[m.length - 1].y), !(h.length < 3)) {

var v = i.createFrom3DPathWithoutCheck([h], g, u, t.xRay),
y = X.addFaceData(v, s.AddFaceOperationEnum.none, {

    independent: !0,
    noCheckPath: !0,
    noEdgeConnectionMap: !0
}).get(0);
y.id = $ + "." + y.id, r++
}
}
})), a  &&  ne.length  !=  t.profileFaceDatas.length  &&  (ne = []);
var u = t.startFlatFaceData,
h = void 0,
p = [],
f = {
},
m = void 0;
if (u  &&  1  !=  u.isRemoved  &&  (h = d.getPolygonNormal(u.nonOffsetProfilePoints))  &&  (K  &&  K.startFlatFaceNeedReverse  &&  h.negate(), (p = u.cutPath  ||  u.profilePoints).length > 2)) {

    f = {

        fpMaterialData: l,
        faceMaterialId: L,
        uvs: ee(p, h, u.xRay)
    }, b  &&  (f.defaultFpMaterialData = b), m = i.createFrom3DPathWithoutCheck([p], f, h, u.xRay);
var g = X.addFaceData(m, s.AddFaceOperationEnum.none, {

    independent: !0,
    noCheckPath: !0,
    noEdgeConnectionMap: !0
}).get(0);
g.id = $ + "." + g.id
}
if ((u = t.endFlatFaceData)  &&  1  !=  u.isRemoved  &&  (h = d.getPolygonNormal(u.nonOffsetProfilePoints))  &&  (K  &&  K.endFlatFaceNeedReverse  &&  h.negate(), (p = u.cutPath  ||  u.profilePoints).length > 2)) {

    f = {

        fpMaterialData: l,
        faceMaterialId: L,
        uvs: ee(u.cutPath  ||  u.profilePoints, h, u.xRay)
    }, b  &&  (f.defaultFpMaterialData = b), m = i.createFrom3DPathWithoutCheck([u.cutPath  ||  u.profilePoints], f, h, u.xRay);
var v = X.addFaceData(m, s.AddFaceOperationEnum.none, {

    independent: !0,
    noCheckPath: !0,
    noEdgeConnectionMap: !0
}).get(0);
v.id = $ + "." + v.id
}
if (t.startSideFaceData) {

    var y = t.startSideFaceData;
    if (h = d.getPolygonNormal(y.profilePoints)) {

        K  &&  K.startSideFaceNeedReverse  &&  h.negate(), f = {

            fpMaterialData: l,
            faceMaterialId: L,
            uvs: ee(y.profilePoints, h)
        }, b  &&  (f.defaultFpMaterialData = b), m = i.createFrom3DPathWithoutCheck([y.profilePoints], f, h);
    var x = X.addFaceData(m, s.AddFaceOperationEnum.none, {

        independent: !0,
        noCheckPath: !0,
        noEdgeConnectionMap: !0
    }).get(0);
x.id = $ + "." + x.id
}
}
if (t.endSideFaceData) {

    var w = t.endSideFaceData;
    if (h = d.getPolygonNormal(w.profilePoints)) {

        K  &&  K.endSideFaceNeedReverse  &&  h.negate(), f = {

            fpMaterialData: l,
            faceMaterialId: L,
            uvs: ee(w.profilePoints, h)
        }, b  &&  (f.defaultFpMaterialData = b), m = i.createFrom3DPathWithoutCheck([w.profilePoints], f, h);
    var P = X.addFaceData(m, s.AddFaceOperationEnum.none, {

        independent: !0,
        noCheckPath: !0,
        noEdgeConnectionMap: !0
    }).get(0);
P.id = $ + "." + P.id
}
}
};
for ($ = 0; $ < D; ++$) oe();
var re = [];
n.forEach((function(e) {

    re.push(t.vertices[e].clone())
})), l = Object.assign({
}, l), u = Object.assign({
}, u);
var ie = {

    pointsSet: re,
    indicesSet: n,
    indicesSetWithNeighbours: r,
    materialData: l,
    profileData: u,
    flip: m,
    flipNormal: g
};
return _.extend(X.customData, ie), X.customData.faceMaterialId = T, X.customData.fpMaterialData = l, X
}
}
}
}, y.checkMoldingNormals = function(t) {

var e = {
};
return t.forEach((function(n, i) {

    if ("profileFace"  !=  n.type  ||  null  ==  e.profileFaceNeedReverse) {

        var a = n.nonOffsetPath3d,
        s = n.pathCenter;
        s  ||  (s = d.getPolygonBoundingBox3d(a).center, s = new o.Vector3(s.x, s.y, s.z), n.pathCenter = s);
        var l = n.normal,
        c = t.length,
        u = n.plane;
        u  ||  (u = d.getPlaneFromPolygon(a), n.plane = u);
        // Class: h
var h = function(e) {

            for (var a = 0, l = new o.Ray(s, e), h = 0; h < c; h++)
            if (i  ! ==   h) {

                var p = t[h],
                f = p.nonOffsetPath3d,
                m = p.plane;
                if (m  ||  (m = d.getPlaneFromPolygon(f), p.plane = m), m  &&  !r.isTheSamePlane(u, m)) {

                    var g = m.normal.normalize(),
                    v = u.normal.normalize(),
                    y = g.dot(v);
                    if (!(y  >=  -.001  &&  y  <=  .001)) {

                        var b = l.intersectPlane(m);
                        if (b) {

                            var x = p.path2ds;
                            x  ||  (x = d.projection2DPaths(m, [f]), p.path2ds = x);
                            var w = d.projection2DPaths(m, [
                                [b]
                            ])[0][0];
                        (d.isPointInPolygon2D(w, x[0])  ||  "startSideFace"  ==  n.type  ||  "endSideFace"  ==  n.type)  &&  a++
                    }
            }
    }
}
return a
},
p = h(l),
f = h(l.clone().negate());
if (p % 2  !=  0  &&  f % 2  ==  0) switch (n.type) {

    case "profileFace":
    e.profileFaceNeedReverse = !0;
    break;
    case "startFlatFace":
    e.startFlatFaceNeedReverse = !0;
    break;
    case "endFlatFace":
    e.endFlatFaceNeedReverse = !0;
    break;
    case "startSideFace":
    e.startSideFaceNeedReverse = !0;
    break;
    case "endSideFace":
    e.endSideFaceNeedReverse = !0
}
}
})), e
}, y.getProfileShape = function(t) {

if (t) {

    var e = t.profile;
    t.contentType  &&  !t.contentType._types  &&  (e = t.contentType.includes(y.MoldingTypeEnum.TopRail) ? t.profileHigh : t.profile);
    var n = t.profile2ds  &&  t.profile2ds.length ? t.profile2ds : y.parseProfile(e);
    if (n  &&  0  !=  n.length) return n
}
}, y.getProfileDistance = function(t, e) {

if (t) {

    var n = y.getProfileShape(t);
    if (n) {

        var o = t.profileWidth * e,
        r = t.profileHeight * e;
        if (v  &&  v.has(t.profile)) {

            var i = v.get(t.profile);
            if (i.scaleFactor  ==  e  &&  Math.abs(i.height - r) < a.global.EQUAL_TOLERANCE  &&  Math.abs(i.thickness - o) < a.global.EQUAL_TOLERANCE) return i.profileDistance
        }
    var s = y._calculateProfileDistance(t, n, e);
    return v.set(t.profile, {

        profile2ds: t.profile2ds,
        profileDistance: s,
        scaleFactor: e,
        height: r,
        thickness: o
    }), s
}
}
}, y._calculateProfileDistance = function(t, e, n) {

if (t  &&  t.profile  &&  e) {

    for (var o = t.profileWidth * n, r = t.profileHeight * n, i = 0, a = 0, s = e.length - 1; a < s; a++) {

        var l = e[a],
        c = e[a + 1];
        i  +=  Math.hypot((c.y - l.y) * r, (c.x - l.x) * o)
    }
return i  /=  n
}
}, y.parseProfile = function(t) {

for (var e = /^\s*([CLMQ])\s*([\-0-9, . E]+)/, n = /^\s*([\-0-9.E]+)\s*, \s*([\-0-9.E]+)/, o = /^\s*([\-0-9.E]+)\s* \s*([\-0-9.E]+)/, r = function(t) {

    for (var e = []; t.length > 0;) {

        var r = n.exec(t),
        i = o.exec(t);
        if (!r  &&  !i) break;
        r ? (e.push({

            x: parseFloat(r[1]),
            y: parseFloat(r[2])
        }), t = t.replace(r[0], "")) : i  &&  (e.push({

        x: parseFloat(i[1]),
        y: parseFloat(i[2])
    }), t = t.replace(i[0], ""))
}
return e
}, i = {

currentPos: null,
M: function(t) {

    var e = r(t);
    return this.currentPos = e[0], [e[0]]
},
L: function(t) {

    var e = r(t);
    return this.currentPos = e[0], [e[0]]
},
C: function(t) {

    var e = r(t);
    if (3  ! ==   e.length) return [];
    var n, o = this.currentPos,
    i = e[0],
    a = e[1],
    s = e[2];
    return n = function(t, e, n, o, r) {

        for (var i = [], a = 1 / r, s = 1; s < r; s  +=  1) {

            var l = s * a,
            c = (1 - l) * (1 - l) * (1 - l) * t.x + 3 * l * (1 - l) * (1 - l) * e.x + 3 * l * l * (1 - l) * n.x + l * l * l * o.x,
            u = (1 - l) * (1 - l) * (1 - l) * t.y + 3 * l * (1 - l) * (1 - l) * e.y + 3 * l * l * (1 - l) * n.y + l * l * l * o.y;
            i.push({

                x: c,
                y: u
            })
    }
return i.push(o), i
}(o, i, a, s, 10), this.currentPos = s, n
},
Q: function(t) {

    var e = r(t);
    if (2  ! ==   e.length) return [];
    var n, o = this.currentPos,
    i = e[0],
    a = e[1];
    return n = function(t, e, n, o) {

        for (var r = [], i = 1 / o, a = 1; a < o; a  +=  1) {

            var s = a * i,
            l = (1 - s) * (1 - s) * t.x + 2 * s * (1 - s) * e.x + s * s * n.x,
            c = (1 - s) * (1 - s) * t.y + 2 * s * (1 - s) * e.y + s * s * n.y;
            r.push({

                x: l,
                y: c
            })
    }
return r.push(n), r
}(o, i, a, 10), this.currentPos = a, n
}
}, a = []; t.length > 0;) {

var s = e.exec(t);
if (!s) break;
a.push({

    cmd: s[1],
    arg: s[2]
}), t = t.replace(s[0], "")
}
for (var l = [], c = 0, u = a.length; c < u; c++) {

    var h = a[c],
    p = i[h.cmd](h.arg);
    l = l.concat(p)
}
return l
}, y.generateMoldingProjection = function(t, e, n, i) {

i  ||  (i = y.getMoldingInfo(t, e.customData.indicesSet, e.customData.profileData, null, e.customData.flip, e.customData.flipNormal, e));
var a = void 0,
s = function(t) {

    var e = Math.abs(n.distanceToPoint(t));
    e = Math.round(1e3 * e) / 1e3, a = null  ==  a ? e : Math.min(a, e)
},
l = [],
c = 0,
h = [],
p = [],
d = i.length > 2  &&  i[0].start.distanceTo(i[i.length - 1].end) < 1e-5;
i.forEach((function(t) {

    var i = new o.Vector3(t.start.x, t.start.y, t.start.z),
    a = new o.Vector3(t.end.x, t.end.y, t.end.z);
    s(i), s(a), new o.Vector3(t.cordinate.xRay.x, t.cordinate.xRay.y, t.cordinate.xRay.z).normalize(), new o.Vector3(t.cordinate.yRay.x, t.cordinate.yRay.y, t.cordinate.yRay.z).normalize(), new o.Vector3(t.cordinate.zRay.x, t.cordinate.zRay.y, t.cordinate.zRay.z).normalize(), c  +=  i.distanceTo(a);
    var l = e.customData.profileData,
    u = l.keepProfileCordinate  ||  !1,
    d = l.yRayAsNormalDirection  ||  !1,
    f = l.profileSizeX < l.profileSizeY  &&  !u  ||  u  &&  !d,
    m = f ? t.cordinate.xRay.clone().multiplyScalar(l.profileHeight) : t.cordinate.xRay.clone().multiplyScalar(l.profileWidth),
    g = f ? t.cordinate.yRay.clone().multiplyScalar(l.profileWidth) : t.cordinate.yRay.clone().multiplyScalar(l.profileHeight);
    t.cordinate.yRayIsNegate  &&  g.negate();
    var v = i.clone().add(m),
    y = a.clone().add(m),
    b = i.clone().add(g),
    x = a.clone().add(g),
    w = r.projection2DPoint(n, b),
    P = r.projection2DPoint(n, x);
    p.push({

        startPoint: new o.Vector3(w.x, w.y, 0),
        endPoint: new o.Vector3(P.x, P.y, 0)
    });
var E = r.projection2DPoint(n, v),
S = r.projection2DPoint(n, y);
h.push({

    startPoint: new o.Vector3(E.x, E.y, 0),
    endPoint: new o.Vector3(S.x, S.y, 0)
})
}));
for (var f = 0; f < h.length; ++f) {

    var m = h[f],
    g = p[f],
    v = f - 1  >=  0 ? h[f - 1] : null,
    b = f + 1 < h.length ? h[f + 1] : null,
    x = f - 1  >=  0 ? p[f - 1] : null,
    w = f + 1 < p.length ? p[f + 1] : null;
    0  ==  f  &&  d  &&  (v = h[h.length - 1], x = p[p.length - 1]), f  ==  h.length - 1  &&  d  &&  (b = h[0], w = p[0]);
    var P = m.startPoint,
    E = m.endPoint,
    S = g.startPoint,
    D = g.endPoint;
    v  &&  (P = u.lineIntersectionPoint(m.startPoint, m.endPoint, v.startPoint, v.endPoint), S = u.lineIntersectionPoint(g.startPoint, g.endPoint, x.startPoint, x.endPoint)), b  &&  (E = u.lineIntersectionPoint(m.startPoint, m.endPoint, b.startPoint, b.endPoint), D = u.lineIntersectionPoint(g.startPoint, g.endPoint, w.startPoint, w.endPoint)), P  &&  E  &&  l.push({

        startPoint: new o.Vector2(P.x, P.y),
        endPoint: new o.Vector2(E.x, E.y)
    }), S  &&  D  &&  l.push({

    startPoint: new o.Vector2(S.x, S.y),
    endPoint: new o.Vector2(D.x, D.y)
})
}
return {

    paths: l,
    perimeter: c,
    distance: a
}
}, y.generateMoldingsExportData = function(t, e, n, o) {

var r = [];
return y.getMoldingDocs(t).forEach((function(t) {

    var i = t.customData.indicesSet,
    a = void 0;
    i  &&  i.length > 0  &&  (a = y.getMoldingInfo(t.parent, i, t.customData.profileData, null, t.customData.flip, t.customData.flipNormal, t)), !a  ||  a.length  <=  0  ||  r.push({

        docId: t.docId,
        pathCordinateInfo: a,
        profileData: t.customData.profileData,
        topProjection: e ? y.generateMoldingProjection(t.parent, t, e, a) : void 0,
        bottomProjection: n ? y.generateMoldingProjection(t.parent, t, n, a) : void 0,
        frontProjection: o ? y.generateMoldingProjection(t.parent, t, o, a) : void 0
    })
})), r
}, y.getMoldingDocs = function(t) {

var e = [];
for (var n in t instanceof p  &&  e.push(t), t.children) {

    var o = t.children[n],
    r = y.getMoldingDocs(o);
    r  &&  r.length > 0  &&  (e = e.concat(r))
}
return e
}, t.exports = y
}, function(t, e, n) {

var o = n(13).classof,
r = n(13).clone,
i = n(32),
a = n(26),
s = n(35),
l = n(63),
c = n(13).create,
u = {

    json_convert: function(t, e) {

        var n;
        return t.isReference()  &&  t.isOwner()  &&  null  !=  e  &&  e.versions_id ? n = e.jsonify() : t.isReference()  &&  !t.isOwner()  &&  null  !=  e  &&  e.versions_id ? n = {

            $idref: e.versions_id,
            $class: e.constructor.prototype.$class
        } : null  !=  e  &&  "object"  ==  typeof e  &&  e.getData ? (n = e.getData()).$class = e.constructor.prototype.$class : n = e, n
},
jsonify: function() {

    var t = this,
    e = {
    };
e.$id = this.versions_id, e.$local_id = this.local_id, e.$class = this.constructor.prototype.$class;
for (var n = 0; n < t.members.length; n++) {

    var o = t.members[n];
    "parent"  ==  o._name()  ||  o.isShadow()  &&  !o.isShared()  ||  null  !=  (r = o())  &&  (e[o._name()] = t.json_convert(o, r))
}
for (n = 0; n < t.shadows.length; n++) {

    var r, i = t.shadows[n];
    "parent"  !=  i._name()  &&  i.isShared()  &&  null  !=  (r = i())  &&  (e[i._name()] = t.json_convert(o, r))
}
for (n = 0; n < t.sets.length; n++) {

    var a = t.sets[n],
    s = {
    };
a.forEach((function(e) {

    s[e.versions_id] = t.json_convert(a, e)
})), e[a._name()] = s
}
for (n = 0; n < t.maps.length; n++) {

    var l = t.maps[n],
    c = {
    };
l.forEach((function(e, n) {

    c[e] = t.json_convert(l, n)
})), e[l._name()] = c
}
for (n = 0; n < t.lists.length; n++) {

    var u = t.lists[n],
    h = [];
    u.forEach((function(e, n) {

        h[e] = t.json_convert(u, n)
    })), e[u._name()] = h
}
return e
},
set: function(t, e, n) {

    var o = this,
    r = new a.HashSet,
    i = e,
    s = n,
    c = new a.HashMap,
    u = new a.HashMap,
    d = new a.HashMap,
    f = new a.HashMap;
    return r.getBubbleHandlers = function() {

        return f
    }, r.removeHandlersFor = function(t, e) {

    c.remove(t), u.remove(t), d.remove(t), f.remove(t), e  &&  r.isReference()  &&  r.isOwner()  &&  r.forEach((function(n) {

        n.removeHandlersFor(t, e)
    }))
}, r.removeAllHandlersExcept_rec = function(t) {

c.removeWhere((function(e, n) {

    return !t.contains(e)
})), u.removeWhere((function(e, n) {

return !t.contains(e)
})), d.removeWhere((function(e, n) {

return !t.contains(e)
})), f.removeWhere((function(e, n) {

return !t.contains(e)
})), r.isReference()  &&  r.isOwner()  &&  r.forEach((function(e) {

e.removeAllHandlersExcept_rec(t)
}))
}, r.old_get = r.get, r.get = function() {

var t = r.old_get();
return r.isOwner()  ||  !t  ||  t.parent() ? t : (r.remove(t), null)
}, r.old_add = r.add, r.add = function(e) {

r.contains(e)  ||  (r.old_add(e), r.isReference()  &&  r.isOwner()  &&  (e.parentMember = [t, e.versions_id], e.ownerMember = r, console.assert(null   == =  e.parent(), "Object already has a parent (perhaps the collection should not be the owner of this object?)"), e.parent(o)), e.referrers  &&  e.addReferrer(r), p(r, c, [r, e]))
}, r.old_remove = r.remove, r.remove = function(t) {

r.contains(t)  &&  (r.old_remove(t), r.isReference()  &&  r.isOwner()  &&  (t.parentMember = t.getPath(), t.ownerMember = null, t.parent(null)), t.referrers  &&  t.removeReferrer(r), p(r, u, [r, t]), r.isReference()  &&  r.isOwner()  &&  t.kill_rec())
}, r.swap = function(t, e) {

r.contains(t)  &&  (r.old_remove(t), e.old_add(t), r.isReference()  &&  r.isOwner()  &&  (t.parentMember = [e._name(), t.versions_id], t.ownerMember = e, t.parent(e.getObj())), t.referrers  &&  (t.removeReferrer(r), t.addReferrer(e)), p(r, d, [r, t, e]))
}, r.deepCopy = function(t) {

var e = new l;
return e.copyFromCollection(r, t), e
}, r.onAdd = function(t, e, n) {

h(arguments), c.put(t, [e, n])
}, r.onRemove = function(t, e, n) {

h(arguments), u.put(t, [e, n])
}, r.onSwap = function(t, e, n) {

h(arguments), d.put(t, [e, n])
}, r.onBubble = function(t, e, n) {

h(arguments), f.put(t, [e, n])
}, r._name = function() {

return t
}, r.isReference = function() {

return i
}, r.isOwner = function() {

return s
}, r.isVal = function() {

return !1
}, r.isSet = function() {

return !0
}, r.isMap = function() {

return !1
}, r.isList = function() {

return !1
}, r.isShadow = function() {

return !1
}, r.getObj = function() {

return o
}, r.removeAllHandlers = function() {

new a.HashMap, new a.HashMap, new a.HashMap, new a.HashMap
}, o.sets.push(r), o.memberMap.put(t, r), r
},
map: function(t, e, n) {

    var o = this,
    r = new a.HashMap,
    i = e,
    s = n,
    l = new a.HashMap,
    c = new a.HashMap,
    u = new a.HashMap;
    return r.getBubbleHandlers = function() {

        return u
    }, r.removeHandlersFor = function(t, e) {

    l.remove(t), c.remove(t), u.remove(t), e  &&  r.isReference()  &&  r.isOwner()  &&  r.forEach((function(n, o) {

        o.removeHandlersFor(t, e)
    }))
}, r.removeAllHandlersExcept_rec = function(t) {

l.removeWhere((function(e, n) {

    return !t.contains(e)
})), c.removeWhere((function(e, n) {

return !t.contains(e)
})), u.removeWhere((function(e, n) {

return !t.contains(e)
})), r.isReference()  &&  r.isOwner()  &&  r.forEach((function(e, n) {

n.removeAllHandlersExcept_rec(t)
}))
}, r.old_put = r.put, r.put = function(e, n) {

var i = r.get(e);
r.old_put(e, n), r.isReference()  &&  r.isOwner()  &&  (i  &&  (i.parentMember = i.getPath(), i.parent(null)), n.parentMember = [t, e], n.ownerMember = r, console.assert(null   == =  n.parent(), "Object already has a parent (perhaps the collection should not be the owner of this object?)"), n.parent(o)), i  &&  i.referrers  &&  i.removeReferrer(r), n.referrers  &&  n.addReferrer(r), p(r, l, [r, e, n, i])
}, r.old_remove = r.remove, r.remove = function(t) {

if (r.contains(t)) {

    var e = r.get(t);
    r.old_remove(t), r.isReference()  &&  r.isOwner()  &&  (e.parentMember = e.getPath(), e.ownerMember = null, e.parent(null)), e.referrers  &&  e.removeReferrer(r), p(r, c, [r, t, e]), r.isReference()  &&  r.isOwner()  &&  e.kill_rec()
}
}, r.onPut = function(t, e, n) {

h(arguments), l.put(t, [e, n])
}, r.onRemove = function(t, e, n) {

h(arguments), c.put(t, [e, n])
}, r.onBubble = function(t, e, n) {

h(arguments), u.put(t, [e, n])
}, r._name = function() {

return t
}, r.isReference = function() {

return i
}, r.isOwner = function() {

return s
}, r.isVal = function() {

return !1
}, r.isSet = function() {

return !1
}, r.isMap = function() {

return !0
}, r.isList = function() {

return !1
}, r.isShadow = function() {

return !1
}, r.getObj = function() {

return o
}, r.removeAllHandlers = function() {

new a.HashMap, new a.HashMap, new a.HashMap
}, o.maps.push(r), o.memberMap.put(t, r), r
},
list: function(t, e, n) {

    var o = this,
    r = new a.List,
    i = e,
    s = n,
    l = new a.HashMap,
    c = new a.HashMap,
    u = new a.HashMap;
    return r.getBubbleHandlers = function() {

        return u
    }, r.removeHandlersFor = function(t, e) {

    l.remove(t), c.remove(t), u.remove(t), e  &&  r.isReference()  &&  r.isOwner()  &&  r.forEach((function(n, o) {

        o.removeHandlersFor(t, e)
    }))
}, r.removeAllHandlersExcept_rec = function(t) {

l.removeWhere((function(e, n) {

    return !t.contains(e)
})), c.removeWhere((function(e, n) {

return !t.contains(e)
})), u.removeWhere((function(e, n) {

return !t.contains(e)
})), r.isReference()  &&  r.isOwner()  &&  r.forEach((function(e, n) {

n.removeAllHandlersExcept_rec(t)
}))
}, r.old_add = r.add, r.add = function(e, n) {

if (r.old_add(e, n), r.isReference()  &&  r.isOwner()  &&  (e.parentMember = [t, n], e.ownerMember = r, console.assert(null   == =  e.parent(), "Object already has a parent (perhaps the collection should not be the owner of this object?)"), e.parent(o)), e.referrers  &&  e.addReferrer(r), r.isReference()  &&  r.isOwner())
for (var i = n + 1; i < r.size(); i++) {

    var a = r.get(i).parentMember;
    a[a.length - 1]  +=  1
}
p(r, l, [r, n, e])
}, r.old_remove = r.remove, r.remove = function(t) {

if (r.hasIndex(t)) {

    var e = r.get(t);
    if (r.old_remove(t), r.isReference()  &&  r.isOwner()  &&  (e.parentMember = e.getPath(), e.ownerMember = null, e.parent(null)), e.referrers  &&  e.removeReferrer(r), r.isReference()  &&  r.isOwner())
    for (var n = t; n < r.size(); n++) {

        var o = r.get(n).parentMember;
        o[o.length - 1]  -=  1
    }
p(r, c, [r, t, e]), r.isReference()  &&  r.isOwner()  &&  e.kill_rec()
}
}, r.onAdd = function(t, e, n) {

h(arguments), l.put(t, [e, n])
}, r.onRemove = function(t, e, n) {

h(arguments), c.put(t, [e, n])
}, r.onBubble = function(t, e, n) {

h(arguments), u.put(t, [e, n])
}, r._name = function() {

return t
}, r.isReference = function() {

return i
}, r.isOwner = function() {

return s
}, r.isVal = function() {

return !1
}, r.isSet = function() {

return !1
}, r.isMap = function() {

return !1
}, r.isShadow = function() {

return !1
}, r.isList = function() {

return !0
}, r.getObj = function() {

return o
}, r.removeAllHandlers = function() {

new a.HashMap, new a.HashMap, new a.HashMap
}, o.lists.push(r), o.memberMap.put(t, r), r
},
value: function(t, e, n, o) {

    var r, i = this,
    s = e,
    l = n,
    c = o,
    u = new a.HashMap,
    d = new a.HashMap,
    f = function(e, n) {

        if (void 0  ! ==   e) {

            var o = r;
            r = e, f.isReference()  &&  f.isOwner()  &&  (o  &&  (o.parentMember = o.getPath(), o.ownerMember = null, o.parent(null)), e  &&  (e.parentMember = [t], e.ownerMember = f, console.assert(null   == =  e.parent(), "Object already has a parent (perhaps the collection should not be the owner of this object?)"), e.parent(i))), r  &&  r.referrers  &&  r.referrers.addReferrer  &&  r.addReferrer(f), o  &&  o.referrers  &&  o.referrers.removeReferrer  &&  o.removeReferrer(f), p(f, u, [f, o, r, n]), f.isReference()  &&  f.isOwner()  &&  o  &&  o.kill_rec()
        }
    return r
};
return f.getBubbleHandlers = function() {

    return d
}, f.onChange = function(t, e, n) {

h(arguments), u.put(t, [e, n])
}, f.onBubble = function(t, e, n) {

h(arguments), d.put(t, [e, n])
}, f._name = function() {

return t
}, f.isReference = function() {

return l
}, f.isOwner = function() {

return c
}, f.isVal = function() {

return !0
}, f.isSet = function() {

return !1
}, f.isMap = function() {

return !1
}, f.isList = function() {

return !1
}, f.isShadow = function() {

return !1
}, f.getObj = function() {

return i
}, f.def = function() {

return null  ! ==   s  &&  s.copy ? s.copy() : s
}, f.reset = function() {

f(f.def())
}, f.removeHandlersFor = function(t, e) {

u.remove(t), d.remove(t), e  &&  f()  &&  f.isReference()  &&  f.isOwner()  &&  f().removeHandlersFor(t, e)
}, f.removeAllHandlers = function() {

u = new a.HashMap, d = new a.HashMap
}, f.removeAllHandlersExcept_rec = function(t) {

u.removeWhere((function(e, n) {

    return !t.contains(e)
})), d.removeWhere((function(e, n) {

return !t.contains(e)
})), f()  &&  f.isReference()  &&  f.isOwner()  &&  f().removeAllHandlersExcept_rec(t)
}, f(e), i.members.push(f), i.memberMap.put(t, f), f
},
shadow: function(t, e, n, o, r) {

    var i = this,
    s = null,
    l = e,
    c = new a.HashMap,
    u = new a.HashMap,
    f = !0,
    m = null,
    g = !1,
    v = function() {

        return s
    };
n  &&  (v = n);
// Class: y
var y = function(t) {

    return s = t, t
};
o  &&  (y = function(t) {

    g = !0;
    try {

        o(t)
    } finally {

    g = !1
}
});
// Class: b
var b = function(t) {

    if (void 0   == =  t) return f ? (m = v(), f = !1, m) : m;
    var e = m;
    y(t), m = v(), f = !1, p(b, c, [b, e, m])
};
return b.getBubbleHandlers = function() {

    return u
}, r  &&  r.forEach((function(e) {

e[1].call(e[0], "coupling_" + (e[0].versions_id  ||  e[0]._name()) + "_to_" + t + "_of_" + i.versions_id, (function() {

    if (f = !0, !g) {

        var t = m,
        n = e[0].versioned ? e[0] : e[0].getObj();
        b.getObj()  ==  n ? d(0, c, [b, t]) : p(b, c, [b, t])
    }
}), 10)
})), b.onChange = function(t, e, n) {

h(arguments), c.put(t, [e, n])
}, b.onBubble = function(t, e, n) {

h(arguments), u.put(t, [e, n])
}, b._name = function() {

return t
}, b.isReference = function() {

return !1
}, b.isOwner = function() {

return !1
}, b.isVal = function() {

return !1
}, b.isSet = function() {

return !1
}, b.isMap = function() {

return !1
}, b.isList = function() {

return !1
}, b.isShadow = function() {

return !0
}, b.isShared = function() {

return l
}, b.getObj = function() {

return i
}, b.def = function() {

return null
}, b.removeHandlersFor = function(t) {

c.remove(t), u.remove(t)
}, b.removeAllHandlers = function() {

c = new a.HashMap, u = new a.HashMap
}, b.removeAllHandlersExcept_rec = function(t) {

c.removeWhere((function(e, n) {

    return !t.contains(e)
})), u.removeWhere((function(e, n) {

return !t.contains(e)
})), b()  &&  b.isReference()  &&  b.isOwner()  &&  b().removeAllHandlersExcept_rec(t)
}, b.kill = function() {

r  &&  r.forEach((function(e) {

    var n = "coupling_" + (e[0].versions_id  ||  e[0]._name()) + "_to_" + t + "_of_" + i.versions_id;
    e[0].removeHandlersFor(n)
}))
}, i.shadows.push(b), i.memberMap.put(t, b), b
},
forEachMember: function(t, e) {

    for (var n = 0; n < this.members.length; n++) {

        var o = this.members[n];
        t(o(), o.isReference(), o.isOwner(), o._name(), "member")
    }
if (e)
for (n = 0; n < this.shadows.length; n++) o = this.shadows[n], t(o(), o.isReference(), o.isOwner(), o._name(), "shadow");
for (n = 0; n < this.sets.length; n++) {

    var r = this.sets[n];
    r.forEach((function(e) {

        t(e, r.isReference(), r.isOwner(), r._name(), "set")
    }))
}
for (n = 0; n < this.maps.length; n++) {

    var i = this.maps[n];
    i.forEach((function(e, n) {

        t(n, i.isReference(), i.isOwner(), i._name(), "map", e)
    }))
}
for (n = 0; n < this.lists.length; n++) {

    var a = this.lists[n];
    a.forEach((function(e, n) {

        t(n, a.isReference(), a.isOwner(), a._name(), "list", e)
    }))
}
},
makeVersioned: function(t, e) {

    var n = this;
    if (t.constructor   == =  Array) {

        var o = t[1],
        r = t[2];
        t = t[0]
    }
console.assert(void 0   == =  n.versioned  ||  !1   == =  n.versioned, "Object is already versioned (Don't call makeVersioned more than once)"), n.versioned = !0, n.root = t, n.viable = e  ||  !1, n.members = [], n.shadows = [], n.sets = [], n.maps = [], n.lists = [], n.memberMap = new a.HashMap, n.before_die_handlers = new a.HashMap, n.die_handlers = new a.HashMap, n.bubble_handlers = new a.HashMap, o ? (n.versions_id = o, n.local_id = r) : (n.versions_id = n.root.uid(), n.local_id = n.root.get_local_id(n)), n.local_id  &&  n.root.register_local_id(n.local_id), n.referrers = new a.HashSet, n.root.objectMap.put(n.versions_id, n), n.local_id  &&  n.root.localIdMap.put(n.local_id, n), n.parent = n.value("parent", null, !0, !1), n.parent.onChange("initialize", (function(t, e, n) {

    var o = t.getObj();
    n  &&  n.isLife()  &&  o.init_rec()
}), 0)
},
setMember: function(t, e) {

    var n = this.getMemberByName(t);
    n  &&  n(e)
},
resetValues: function() {

    for (var t = 0; t < this.members.length; t++) this.members[t].reset()
},
setInteractionModel: function(t, e) {

    return this.interactionModel = e ? c(t, [this.root, this].concat(e)) : new t(this.root, this), this.interactionModel
},
getParentMember: function() {

    return this.parent()  &&  this.parentMember ? this.parent().getMemberByName(this.parentMember[0]) : null
},
getPath: function(t) {

    var e = [];
    return this.parent()  &&  this.parentMember ? e = this.parent().getPath().concat(this.parentMember) : this.parentMember  &&  (e = this.parentMember), t ? e.concat(t._name()) : e
},
findByPath: function(t) {

    for (var e = this, n = 0; n < t.length; n++) {

        var o = t[n];
        e.versioned ? "__interactionModel"  ==  o ? e = e.interactionModel : ((e = e.getMemberByName(o)).isVal()  ||  e.isShadow())  &&  (e = e()) : (e.isMap()  ||  e.isList())  &&  (e = e.get(o))
    }
return e
},
setVersionedData: function(t) {

    t.versions_id  &&  (this.root.objectMap.remove(this.versions_id), this.versions_id = t.versions_id, this.root.objectMap.put(this.versions_id, this))
},
onBeforeDie: function(t, e, n) {

    h(arguments), this.before_die_handlers.put(t, [e, n])
},
onDie: function(t, e, n) {

    h(arguments), this.die_handlers.put(t, [e, n])
},
onBubble: function(t, e, n) {

    h(arguments), this.bubble_handlers.put(t, [e, n])
},
isLife: function() {

    if (this.isRoot()) return this.life_root;
    var t = this.parent();
    return !!t  &&  t.isLife()
},
isRoot: function() {

    return !1
},
isViable: function() {

    return this.viable
},
kill_rec: function() {

    var t = this;
    t.kill(t.root.logging), t.root.objectMap.remove(t.versions_id)
},
kill: function(t) {

    var e = this;
    p(null, this.before_die_handlers, [e]);
    for (var n = 0; n < e.shadows.length; n++) e.shadows[n].kill();
    for (n = 0; n < e.members.length; n++) {

        var o = e.members[n];
        o(o.def())
    }
for (n = 0; n < e.sets.length; n++) {

    var r = e.sets[n];
    r.forEach((function(t) {

        r.remove(t)
    }))
}
for (n = 0; n < e.maps.length; n++) {

    var i = e.maps[n];
    i.forEach((function(t, e) {

        i.remove(t)
    }))
}
for (n = 0; n < e.lists.length; n++)
for (var a = e.lists[n], s = a.size() - 1; s  >=  0; s--) a.remove(s);
e.referrers.forEach((function(t) {

    t.isVal()  &&  t(null), t.isSet()  &&  t.remove(e), t.isMap()  &&  t.removeWhere((function(t, n) {

        return n   == =  e
    }))
})), p(null, this.die_handlers, [e])
},
addReferrer: function(t) {

    this.referrers.add(t)
},
removeReferrer: function(t) {

    this.referrers.remove(t)
},
isReferenced: function() {

    return this.referrers.size() > 0
},
isReferencedOnce: function() {

    return 1   == =  this.referrers.size()
},
getVersionsId: function() {

    return this.versions_id
},
getMemberByName: function(t) {

    return this.memberMap.get(t)
},
removeHandlersFor: function(t, e) {

    var n, o = this;
    for (o.before_die_handlers.remove(t), o.die_handlers.remove(t), o.bubble_handlers.remove(t), n = 0; n < o.members.length; n++) o.members[n].removeHandlersFor(t, e);
    for (n = 0; n < o.shadows.length; n++) o.shadows[n].removeHandlersFor(t, e);
    for (n = 0; n < o.sets.length; n++) o.sets[n].removeHandlersFor(t, e);
    for (n = 0; n < o.maps.length; n++) o.maps[n].removeHandlersFor(t, e);
    for (n = 0; n < o.lists.length; n++) o.lists[n].removeHandlersFor(t, e)
},
removeAllHandlersExcept_rec: function(t) {

    var e, n = this;
    for (n.before_die_handlers.removeWhere((function(e, n) {

        return !t.contains(e)
    })), n.die_handlers.removeWhere((function(e, n) {

    return !t.contains(e)
})), n.bubble_handlers.removeWhere((function(e, n) {

return !t.contains(e)
})), e = 0; e < n.members.length; e++) n.members[e].removeAllHandlersExcept_rec(t);
for (e = 0; e < n.shadows.length; e++) n.shadows[e].removeAllHandlersExcept_rec(t);
for (e = 0; e < n.sets.length; e++) n.sets[e].removeAllHandlersExcept_rec(t);
for (e = 0; e < n.maps.length; e++) n.maps[e].removeAllHandlersExcept_rec(t);
for (e = 0; e < n.lists.length; e++) n.lists[e].removeAllHandlersExcept_rec(t)
},
deepSet: function(t) {

    var e, n = this;
    for (e = 0; e < n.members.length; e++) {

        var o = n.members[e];
        void 0  ! ==   (r = t[o._name()])  &&  (o.isReference() ? o().deepSet(r) : o(g(r, n.root, o)))
    }
for (e = 0; e < n.shadows.length; e++) {

    var r, i = n.shadows[e];
    void 0  ! ==   (r = t[i._name()])  &&  i(g(r, n.root, i))
}
},
getViableElement: function() {

    if (this.isRoot()) return null;
    if (this.isViable()) return {

        element: this,
        path: []
    };
var t = this.parent();
if (t) {

    var e = t.getViableElement();
    return e ? {

        element: e.element,
        path: e.path.concat(this.parentMember)
    } : null
}
return null
},
clone: function() {

    var t = this.root,
    e = new this.constructor(t);

    function n(t, e, n) {

        var o;
        return null  ==  t ? o = null : e ? n  &&  (o = t.clone()) : o = r(t), o
    }
return this.members.forEach((function(t) {

    if ("parent"  !=  t._name()) {

        var o = n(t(), t.isReference(), t.isOwner());
        e.setMember(t._name(), o)
    }
}), this), this.sets.forEach((function(t) {

var o = e.getMemberByName(t._name());
t.forEach((function(e) {

    var r = n(e, t.isReference(), t.isOwner());
    r  &&  o.add(r)
}))
}), this), this.lists.forEach((function(t) {

var o = e.getMemberByName(t._name());
t.forEach((function(e, r) {

    var i = n(r, t.isReference(), t.isOwner());
    i  &&  o.push(i)
}))
}), this), this.maps.forEach((function(t) {

var o = e.getMemberByName(t._name());
t.forEach((function(e, r) {

    var i = n(r, t.isReference(), t.isOwner());
    i  &&  o.put(e, i)
}))
}), this), e
},
init_rec: function() {

    this.initialize  &&  this.initialize(), this.forEachMember((function(t, e, n) {

        t  &&  e  &&  n  &&  t.init_rec()
    }))
},
recursiveFix: function() {

    for (var t = this, e = 0; e < t.members.length; e++) {

        var n = t.members[e];
        if (n.isReference()  &&  "parent"  !=  n._name()) {

            var o = n();
            null  !=  o  &&  (o.parent() ? n.isOwner()  &&  o.recursiveFix() : n(null))
        }
}
for (e = 0; e < t.sets.length; e++) {

    var r = t.sets[e];
    r.isReference()  &&  r.forEach((function(t) {

        t.parent() ? r.isOwner()  &&  t.recursiveFix() : r.remove(t)
    }))
}
for (e = 0; e < t.maps.length; e++) {

    var i = t.maps[e];
    i.isReference()  &&  i.forEach((function(t, e) {

        e.parent() ? i.isOwner()  &&  e.recursiveFix() : i.remove(t)
    }))
}
for (e = 0; e < t.lists.length; e++) {

    var s = t.lists[e];
    if (s.isReference()) {

        var l = new a.List;
        l.addAll(s), l.forEach((function(t, e) {

            e.parent() ? s.isOwner()  &&  e.recursiveFix() : s.remove(t)
        }))
}
}
}
};

function h(t) {

    if (t.length > 3) throw new Error("Too many arguments for handler");
    if (!t[1]) throw new Error("Function of handler undefined")
}

function p(t, e, n) {

    d(0, e, n), f(t, [])
}

function d(t, e, n) {

    var o = e.values();
    o.sort((function(t, e) {

        return t[1] - e[1]
    }));
for (var r = 0; r < o.length; r++) {

    var i = o[r],
    a = i[0];
    i[1], a.apply(null, n)
}
}

function f(t, e) {

    if (t  &&  "parent"  ! ==   t._name()) {

        e.push(t), d(0, t.getBubbleHandlers(), e);
        var n = t.getObj();
        d(0, n.bubble_handlers, e);
        var o = n.ownerMember;
        o  &&  f(o, e)
    }
}

function m(t, e) {

    if ("Object"   == =  o(t)) {

        if (void 0  ! ==   t.$class  &&  void 0  ! ==   t.$id  &&  null  ==  e.objectMap.get(t.$id)) {

            var n = e.objectMap.get(t.$id);
            n  ||  (n = new(i.invClassMap.get(t.$class))([e, t.$id, t.$local_id]))
        }
    for (var r in t) m(t[r], e)
} else if ("Array"   == =  o(t))
for (r = 0; r < t.length; r++) m(t[r], e)
}

function g(t, e, n) {

    if ("Object"   == =  o(t)) {

        if (null  !=  t.$class  &&  null  !=  t.$id) {

            if (n  &&  (!n.isReference()  ||  !n.isOwner())) return s("Dejsonify", {

                type: "no_deobf",
                message: "Dejsonify case 1",
                stack: JSON.stringify(t)
            }), null;
        var r = e.objectMap.get(t.$id);
        r  ||  (r = new(i.invClassMap.get(t.$class))([e, t.$id, t.$local_id]));
        for (var a = 0; a < r.members.length; a++)(n = r.members[a]).isVal()  &&  null  ! ==   (d = g(t[n._name()], e, n))  &&  n(d);
        for (a = 0; a < r.shadows.length; a++) {

            var l = r.shadows[a];
            l.isShared()  &&  null  ! ==   (d = g(t[l._name()], e, l))  &&  l(d)
        }
    for (a = 0; a < r.sets.length; a++) {

        var c = r.sets[a];
        for (var u in t[c._name()]) null  ! ==   (d = g(t[c._name()][u], e, c))  &&  c.add(d)
    }
for (a = 0; a < r.maps.length; a++) {

    var h = r.maps[a];
    for (var u in t[h._name()]) null  ! ==   (d = g(t[h._name()][u], e, h))  &&  h.put(u, d)
}
for (a = 0; a < r.lists.length; a++) {

    var p = r.lists[a];
    t[p._name()].forEach((function(t, n) {

        var o = g(t, e, p);
        null  ! ==   o  &&  p.add(o, n)
    }))
}
return r
}
var d;
if (null  !=  t.$idref) return !n  ||  n.isReference()  &&  !n.isOwner() ? ((d = e.objectMap.get(t.$idref))  ||  void 0  ! ==   t.$class  &&  (d = new(i.invClassMap.get(t.$class))([e, t.$idref])), d) : (s("Dejsonify", {

    type: "no_deobf",
    message: "Dejsonify case 2",
    stack: JSON.stringify(t)
}), null);
if (n  &&  n.isReference()) return s("Dejsonify", {

    type: "no_deobf",
    message: "Dejsonify case 3",
    stack: JSON.stringify(t)
}), null;
for (var a in r = null  !=  t.$class ? new(i.invClassMap.get(t.$class))(e) : {
}, t) r[a] = g(t[a], e);
return r
}
if ("Array"   == =  o(t)) {

    for (r = [], a = 0; a < t.length; a++) r[a] = g(t[a], e);
    return r
}
return t
}
t.exports.Versioned = u, t.exports.dejsonify_helper = function(t, e) {

    return m(t, e), g(t, e)
}, t.exports.dejsonify_construct = m, t.exports.dejsonify = g
}, function(t, e, n) {

"use strict";
var o = n(5),
r = n(20),
i = n(21),
a = n(0),
s = n(7),
l = n(3),
c = n(2),
u = n(14),
h = n(17),
p = n(18),
d = n(19),
f = n(46),
m = n(1),
g = n(4),
v = n(50),
y = h.SCALE_FACTOR;
ClipperLib.IntPoint.prototype.__defineGetter__("x", (function() {

    return this.X
})), ClipperLib.IntPoint.prototype.__defineGetter__("y", (function() {

return this.Y
})), ClipperLib.IntPoint.prototype.__defineSetter__("x", (function(t) {

this.X = t
})), ClipperLib.IntPoint.prototype.__defineSetter__("y", (function(t) {

this.Y = t
})), ClipperLib.IntPoint.prototype.__defineGetter__("z", (function(t) {

return 0
})), ClipperLib.IntPoint.prototype.toVector3 = function() {

return new o.Vector3(this.x, this.y, this.z)
};
// Class: b
var b = function(t, e, n) {

    this.paths = [], this.plane = t, this._document = e, this.plane  &&  (this.plane.xRay = n, this.plane.xRay = a.adjustXRayWithNormal(n, t.normal))
};
b.Class = "PolyPlane", b.PolyPlaneVersion = "0.3", b.migrate = function(t, e) {

    b._migrateTo01(t, e), b._migrateTo03(t, e), t.PolyPlaneVersion = b.PolyPlaneVersion
}, s.registerModel(b.Class, b), b._migrateTo01 = function(t, e) {

void 0   == =  t.PolyPlaneVersion  &&  (t.Class = b.Class, t.PolyPlaneVersion = "0.1")
}, b._migrateTo03 = function(t, e) {

if ("0.1"   == =  t.PolyPlaneVersion  ||  "0.2"   == =  t.PolyPlaneVersion) {

    for (var n = [], r = 0; r < t.paths.length; ++r)
    if (t.paths[r].subPaths  &&  t.paths[r].subPaths.length > 0) {

        var i = t.paths[r].subPaths[0].indices;
        if (i  &&  i.length > 0) {

            i.forEach((function(t) {

                if (e  &&  e.parentDoc  &&  t < e.parentDoc.vertices.length) {

                    var r = e.parentDoc.vertices[t];
                    n.push(new o.Vector3(r.x, r.y, r.z))
                }
        }));
    break
}
}
if (n.length > 0) {

    var a = g.getPlaneFromPolygon(n);
    a  &&  !m.isParallel(a.normal, new o.Vector3(t.plane.normal[0], t.plane.normal[1], t.plane.normal[2]))  &&  (t.plane.constant = a.constant, t.plane.normal = [a.normal.x, a.normal.y, a.normal.z], t.xRay = [a.xRay.x, a.xRay.y, a.xRay.z])
}
t.PolyPlaneVersion = "0.3"
}
}, b.migrateTree = function(t, e) {

t  &&  s.classMap[t.Class]  &&  (s.classMap[t.Class].migrate(t, e), t.paths.forEach((function(t) {

    s.classMap[t.Class]  &&  s.classMap[t.Class].migrateTree(t, e)
})))
}, b.SCALE_FACTOR = y, b.AddFaceOperationEnum = {

none: 0,
doBoolean: 1,
doUnion: 2,
doSubstract: 3
}, b.prototype.__defineGetter__("xRay", (function() {

return this.plane.xRay
})), b.prototype.__defineSetter__("xRay", (function(t) {

this.plane.xRay = t
})), b.prototype.__defineSetter__("document", (function(t) {

this._document = t, this.paths  &&  this.paths.forEach((function(e) {

    e.document = t
}))
})), b.prototype.__defineGetter__("document", (function() {

return this._document
})), b.prototype.__defineGetter__("isBackgroundPlane", (function() {

var t = !1;
return this.document  &&  (t = this.document.isBackgroundDocument()), t
})), b.prototype.get = function(t) {

if (this.paths  &&  this.paths.length > t) return this.paths[t]
}, b.prototype.add = function(t) {

t.polyPlane = this;
var e = !1;
this.paths.forEach((function(n) {

    n.id   == =  t.id  &&  (e = !0)
})), e  ||  this.paths.push(t)
}, b.prototype.__defineGetter__("length", (function() {

return this.paths.length
})), b.prototype.getSharedEdgeCount = function(t, e) {

for (var n = 0, o = 0; o < this.length; o++) this.get(o).getSharedEdgeCount(t, e)  &&  n++;
return n
}, b.prototype.hasExtendSegmentOnDirection = function(t, e, n) {

for (var o = 0; o < this.length; o++) {

    var r = this.get(o).hasExtendSegmentOnDirection(this.document, t, e, n);
    if (r) return r
}
return !1
}, b.prototype.getExtendSegmentCount = function(t, e, n) {

for (var o = 0, r = 0; r < this.length; r++) this.get(r).hasExtendSegmentOnDirection(this.document, t, e, n)  &&  o++;
return o
}, b.prototype.addNewPath3d = function(t, e, n, r, s) {

var l = {

    path3d: t,
    targetNormal: e,
    customData: n
},
c = s  &&  s.independent;
if (this.document.isDuringFastComputation  ||  c  ||  n  &&  n.needNotClipper) {

    if (this.document  &&  this.plane  &&  !c) {

        var u = a.projection2DPaths(this.plane, t),
        h = 0,
        p = u.map((function(t) {

            var e = a.simplifyPath([t], y)[0];
            h > 0  &&  e.reverse(), h++;
            var n = 0;
            return e.map((function(t) {

                var e = new o.Vector3(t.x  ||  t.X, t.y  ||  t.Y, u[h - 1][n].z);
                return n++, e
            }))
    }));
t = a.projection3DPaths(this.plane, p)
}
var d = i.create(this.document, this.plane, t, e, s);
d  &&  (d.customData = n, n.userDefinedId  &&  d.setUserDefinedId(n.userDefinedId), d.polyPlane = this, d.setUpEdgeConnectionMap(), this.add(d))
} else new b.PolyPlaneClipper(this, [l], this.plane.normal, r).execute()
}, b.prototype.removeDuplicatePath = function() {

for (var t = 0; t < this.length; t++)
for (var e = t + 1; e < this.length; e++) {

    var n = this.get(t),
    o = this.get(e);
    n.isTheSamePath(o, this.document)  &&  (this.removePathId(e), e  -=  1)
}
}, b.prototype.copySmoothMap = function(t) {

for (var e = 0; e < this.length; e++) this.get(e).copySmoothMap(t)
}, b.prototype.markSmoothSegmentWithMap = function(t) {

for (var e = 0; e < this.length; e++) this.get(e).markSmoothSegmentWithMap(t)
}, b.prototype.markCustomDataSmoothEdge = function(t) {

for (var e = 0; e < this.length; e++) this.get(e).markCustomDataSmoothEdge(t)
}, b.prototype.isPathSubOfOtherPath = function(t) {

for (var e = 0; e < this.length; e++) {

    var n = this.get(e);
    if (this.isPathHoleOfOtherPath(n, t)) return !0
}
return !1
}, b.prototype.isPathAHole3D = function(t) {

var e = i.mapingToIndices(this.document, t),
n = new i(e, this.document);
return this.isPathAHole(n)
}, b.prototype.isPathAHole = function(t) {

return this.isPathSubOfOtherPath(t)
}, b.prototype.getHolePaths = function() {

for (var t = [], e = 0; e < this.length; e++)
for (var n = this.get(e), o = 1; o < n.length; o++) {

    var r = n.get(o);
    r.indices.length > 0  &&  t.push(r.indices)
}
return t
}, b.prototype.isPathHoleOfOtherPath = function(t, e) {

if (1  ==  e.length  &&  t.length > 1)
for (var n = 1; n < t.length; n++)
if (t.get(n).length  ==  e.get(0).length  &&  t.get(n).isTheSamePath(e.get(0), this.document)) return !0;
return !1
}, b.prototype.removeSamePath3d = function(t) {

var e = i.mapingToIndices(this.document, t),
n = new i(e, this.document);
this.removeSamePath(n)
}, b.prototype.removeSamePath = function(t) {

var e = this.faceContainsPath(t);
if (e) {

    var n = this.length;
    this.paths.splice(e.pathIndex, 1).forEach((function(t) {

        t.removeFromEdgeConnectionMap()
    })), console.assert(this.paths.length  !=  n)
}
}, b.prototype.isPathMatchOutline = function(t) {

for (var e = 0; e < this.paths.length; e++) {

    var n = this.paths[e],
    o = i.mapingToIndices(this.document, t),
    r = new i(o, this.document);
    if (o  &&  o.length)
    for (var s = 0; s < n.length; ++s)
    if (a.isTheSampePolygon(n.get(s), r.get(0), this.document)) return {

        face: this,
        pathIndex: e
    }
}
}, b.prototype.faceContainsPath3d = function(t) {

var e = i.mapingToIndices(this.document, t),
n = new i(e, this.document);
return this.faceContainsPath(n)
}, b.prototype.faceContainsPath = function(t) {

return b.locatePolyPath(this.paths, t, this.document)
}, b.locatePolyPath = function(t, e, n) {

for (var o = 0; o < t.length; o++)
if (t[o].getGraphicsPath()  ==  e.getGraphicsPath()) return {

    face: this,
    pathIndex: o
};
for (o = 0; o < t.length; o++)
if (t[o].isTheSamePath(e, n)) return {

    face: this,
    pathIndex: o
}
}, b.prototype.getAllEdgeSegment = function(t, e) {

for (var n = [], o = 0; o < this.length; o++) {

    var r = this.get(o).getSegmentSubPath([t, e]);
    r  &&  r.length > 0  &&  n.push(r)
}
return 0  !=  n.length  &&  n
}, b.prototype.getVertexCount = function(t) {

for (var e = 0, n = 0; n < this.length; n++) e  +=  this.get(n).getVertexCount(t);
return e
}, b.prototype.getIndices = function() {

for (var t = [], e = 0; e < this.length; e++) t.push(this.get(e).getIndices());
return t
}, b.prototype.filterPolyPathWithIndice = function(t) {

for (var e = [], n = 0; n < this.length; n++)
for (var o = this.get(n), r = 0; r < o.length; r++) {

    var i = o.get(r);
    if (i.contains(t)) {

        e.push({

            subPath: i,
            polyPath: o,
            subIndex: r,
            polyPlane: this
        });
    break
}
}
return e
}, b.prototype.getSegmentSubPath = function(t) {

for (var e = [], n = 0; n < this.length; n++) {

    var o = this.get(n),
    r = o.getSegmentSubPath(t);
    r  &&  (r.polyPath = o, r.polyPlane = this, e.push(r))
}
return e
}, b.prototype.debugCheck = function() {

for (var t = this.document, e = 0; e < this.length; e++)
for (var n = this.get(e), o = 0; o < n.tris.length; o++) {

    var r = n.tris[o],
    i = n.getPlaneFromTri(t, r);
    if (!a.isTheSamePlane(i, this.plane)) return
}
}, b.prototype.containPolyPath = function(t) {

for (var e = 0; e < this.length; e++)
if (t  ==  this.get(e)) return !0;
return !1
}, b.prototype.removePolyPath = function(t) {

for (var e = 0; e < this.length; e++)
if (t  ==  this.get(e)) {

    this.paths.splice(e, 1).forEach((function(t) {

        t.removeFromEdgeConnectionMap()
    }));
break
}
}, b.prototype.removePathId = function(t) {

this.get(t), this.paths.splice(t, 1).forEach((function(t) {

    t.removeFromEdgeConnectionMap()
}))
}, b.prototype.removePathIds = function(t) {

for (var e = new Set(t), n = [], o = 0; o < this.paths.length; o++) e.has(o) ? this.paths[o].removeFromEdgeConnectionMap() : n.push(this.paths[o]);
this.paths = n
}, b.prototype.removeIdleInnerPoint = function(t, e, n) {

for (var o = 0; o < this.length; o++) this.get(o).removeIdleInnerPoint(t, e, n)
}, b.prototype.applyReplaceMap = function(t, e) {

for (var n = 0; n < this.length; n++) this.get(n).applyReplaceMap(t, e);
this.cleanUp(e)
}, b.prototype.getAllOverlapSegments = function(t, e, n) {

for (var o = [], i = 0; i < this.length; i++) {

    var a = this.get(i).containsOverlapSegment(t, e, n);
    a  &&  o.push(a)
}
return o.length > 0  &&  (o = r.sortBy(o, "subPathIndex")), o
}, b.prototype.containsOverlapSegment = function(t, e, n) {

var o = this.getAllOverlapSegments(t, e, n);
return o.length > 0 ? o[0] : void 0
}, b.prototype.breakAllCommonEdges = function(t, e) {

for (var n = 0; n < this.length; n++) {

    var o = this.get(n);
    this.breakCommonEdge(o, t, e)
}
}, b.prototype.breakCommonEdge = function(t, e, n) {

var o = n  &&  n.updateDirtyOnly;
if (!(t.isSmoothFace()  ||  o  &&  !t.dirty)) {

    for (var r = this.document, i = !1, a = 0; a < t.length; a++)
    for (var s = t.get(a), l = 0; l < s.loopLength; l++) {

        var c = s.get(l),
        u = s.get(l + 1);
        if (!s.isSmoothSegment(c, u)  &&  !s.isSmoothSegment(u, c)) {

            var h = r.vertices[c],
            p = r.vertices[u],
            d = r.getInnerPoints(c, u, e),
            f = {
            };
        f[u] = p.distanceTo(h);
        for (var m = 0; m < d.length; m++) {

            var g = d[m];
            if (0  ==  s.containIndice(g)) {

                var v = r.vertices[g].distanceTo(h),
                y = b(f, v);
                y  >=  0  &&  (s.insert(c, y, g), f[g] = v, i = !0)
            }
    }
}
}
i  &&  t.reTriangulate()
}

function b(t, e) {

    var n = void 0,
    o = -1;
    for (var r in t)
    if (t.hasOwnProperty(r)) {

        var i = t[r];
        i > e  &&  (null  ==  n  ||  e < n)  &&  (o = r, n = i)
    }
return o
}
}, b.prototype.clearDirtyFlags = function() {

for (var t = 0; t < this.length; t++) this.get(t).clearDirtyFlags()
}, b.prototype.cleanUp = function(t) {

for (var e = !1, n = 0; n < this.length; n++) e = this.get(n).cleanUp(t)  ||  e, (0  ==  this.get(n).length  ||  this.get(n).tris  &&  0  ==  this.get(n).tris.length)  &&  (this.paths.splice(n, 1).forEach((function(t) {

    t.removeFromEdgeConnectionMap()
})), n--, e = !0);
return e
}, b.prototype.insert = function(t, e, n) {

for (var o = 0; o < this.length; o++) this.get(o).insert(t, e, n)
}, b.prototype.insertPoint = function(t, e) {

for (var n = 0; n < this.length; n++) this.get(n).insertPoint(t, e)
}, b.prototype.hasInterSectionWithPolyPath = function(t, e) {

for (var n = 0; n < this.length; n++) {

    var o = this.get(n).projectTo2dPath(e);
    if (a.hasInterSection(t, o)) return !0
}
return !1
}, b.prototype.getUnionedPaths = function(t) {

t = t  ||  this.plane;
var e = this.paths.map((function(e) {

    var n = e.projectTo2dPath(t);
    return a.simplifyPath(n, y)
}));
return e = e.length > 1 ? a.simplifyPath(a.unionPaths(e), y) : e[0]
}, b.prototype.getProjectedPaths = function(t, e) {

t = t  ||  this.plane;
var n = [];
return this.paths.forEach((function(o) {

    var r = e ? e.bodyFaceNames : void 0,
    i = !r  ||  r.includes(o.getGraphicsPath());
    if (!1  ! ==   o.customData.visible  &&  i) {

        var s = o.projectTo2dPath(t);
        (s = a.simplifyPath(s, y)).polyPath = o, n.push(s)
    }
})), n
}, b.prototype.hasOverlappingPaths = function() {

for (var t = this.plane, e = this.paths.map((function(e) {

    return e.projectTo2dPath(t)
})), n = [], o = 0, r = 0; r < e.length; r++) {

var i = e[r],
s = a.areaOfPath2d(i);
i = a.simplifyPath(i, y);
var l = a.areaOfPath2d(i);
if (Math.abs(Math.abs(s) - l) > 100 * c.global.DISTANCE_TOLERENCE) return !0;
o  +=  l, n.push(i)
}
n = n.length > 1 ? a.simplifyPath(a.unionPaths(n), y) : n[0];
var u = a.areaOfPath2d(n);
return Math.abs(o - u) > 100 * c.global.DISTANCE_TOLERENCE
}, b.prototype.hasOutOfPlaneVertices = function() {

for (var t = this.plane, e = this.document.vertices, n = r.uniq(r.flatten(this.getIndices())), o = 0; o < n.length; o++)
if (!a.isPointOnPlane(t, e[n[o]])) return !0;
return !1
}, b.prototype.validate = function() {

return !this.hasOutOfPlaneVertices()  &&  !this.hasOverlappingPaths()
}, b.prototype.removeFromEdgeConnectionMap = function() {

this.paths.forEach((function(t) {

    t.removeFromEdgeConnectionMap()
}))
}, b.prototype.rebuild = function() {

var t = this.getIndices();
this.removeFromEdgeConnectionMap();
var e = this.paths;
this.paths = [];
for (var n = 0; n < e.length; n++) {

    var o = [],
    r = t[n],
    i = e[n].customData;
    r.forEach(function(t) {

        var e = [];
        t.forEach(function(t) {

            e.push(this.document.vertices[t])
        }.bind(this)), o.push(e)
}.bind(this)), this.addNewPath3d(o, this.plane.normal, i)
}
}, b.prototype.updatePlaneByVertices = function() {

if (!(this.paths.length < 1)) {

    for (var t = this.document.vertices, e = r.uniq(r.flatten(this.getIndices())), n = this.plane.normal.clone(), o = 0; o < e.length - 2  &&  (this.plane.setFromCoplanarPoints(t[e[o + 0]], t[e[o + 1]], t[e[o + 2]]), 0  ==  this.plane.normal.x  &&  0  ==  this.plane.normal.y  &&  0  ==  this.plane.normal.z); o++);
    if (0  ==  this.plane.normal.x  &&  0  ==  this.plane.normal.y  &&  0  ==  this.plane.normal.z  &&  (this.plane.normal = n.clone()), !m.isNormalSameDirection(n, this.plane.normal))
    for (this.plane.xRay.projectOnPlane(this.plane.normal).normalize(), o = 0; o < this.length; o++) {

        var i = this.get(o);
        i.plane.copy(this.plane), i.targetNormal.copy(this.plane.normal)
    }
}
}, b.prototype.fromJSON = function(t, e) {

b.migrate(t, e);
var n = t.plane.normal,
r = new o.Vector3(n[0], n[1], n[2]),
a = (new o.Plane).set(r, t.plane.constant),
l = new o.Vector3(t.xRay[0], t.xRay[1], t.xRay[2]);
e.parentDoc  &&  (this.document = e.parentDoc), this.plane = a, this.plane  &&  (this.plane.xRay = l), this.paths.forEach((function(t) {

    t.destroy()
})), this.paths = [];
for (var c = t.paths, u = 0; u < c.length; u++) {

    e.parent = this;
    var h = s.loadModel(i.Class, c[u], e);
    h.document = this.document, h.polyPlane = this, h.plane = this.plane;
    var p = !1;
    try {

        p = h.validate()
    } catch (t) {

    p = !1
}
p  &&  this.paths.push(h)
}
return this
}, b.prototype.toJSON = function(t) {

for (var e = this, n = {

    normal: [e.plane.normal.x, e.plane.normal.y, e.plane.normal.z],
    constant: e.plane.constant
}, o = [], r = 0; r < e.paths.length; r++) o.push(e.paths[r].toJSON());
return {

    Class: b.Class,
    PolyPlaneVersion: b.PolyPlaneVersion,
    plane: n,
    xRay: [e.xRay.x, e.xRay.y, e.xRay.z],
    paths: o
}
}, b.prototype.getVertexEdges = function(t) {

for (var e = [], n = 0; n < this.length; n++) {

    var o = this.get(n).getVertexEdges(t);
    o  &&  l.mergeUniqueArray(e, o)
}
return e
}, b.prototype.collectVertexEdgesInfo = function(t) {

for (var e = 0; e < this.length; e++) this.get(e).collectVertexEdgesInfo(t)
}, b.prototype.getAllUsedIndex = function(t) {

t = t  ||  {
};
for (var e = 0; e < this.length; e++) this.get(e).getAllUsedIndex(t);
return t
}, b.prototype.getOrigin = function() {

return this.plane.normal.clone().multiplyScalar(-this.plane.constant)
}, b.prototype.getArea = function() {

for (var t = 0, e = 0; e < this.length; e++) t  +=  this.get(e).getArea(this.plane, this.document);
return t
}, b.prototype.destroy = function() {

for (var t = 0; t < this.length; t++) this.get(t).destroy;
this.paths = [], this.document = void 0, this.plane = void 0
}, b.prototype.lineIntersectionPoints = function(t, e) {

for (var n = [], o = 0; o < this.length; o++) {

    var r = this.get(o).lineIntersectionPoints(t, e);
    r  &&  r.length > 0  &&  (n = n.concat(r))
}
return n
}, b.prototype.getCircleCenters = function() {

for (var t = [], e = 0; e < this.length; e++) {

    var n = this.get(e).getCircleCenters();
    n  &&  (t = t.concat(n))
}
return t
}, b.prototype.getPolygonCenters = function() {

for (var t = [], e = 0; e < this.length; e++) {

    var n = this.get(e);
    if (n.segments  ||  null  !=  n.centerPathIndex) {

        var r = n.centerPathIndex ? n.get3DPath()[n.centerPathIndex] : n.get3DPath()[0],
        i = g.getPolygonBoundingBox3d(r);
        t.push(new o.Vector3(i.center.x, i.center.y, i.center.z))
    }
}
return t
}, b.prototype.setUpEdgeConnectionMap = function() {

for (var t = 0; t < this.length; t++) this.get(t).setUpEdgeConnectionMap()
}, b.prototype.getSmoothPaths = function() {

for (var t = [], e = 0; e < this.length; e++) {

    var n = this.get(e).getSmoothPaths();
    t = t.concat(n)
}
return t
}, b.prototype.getCustomDataSmoothEdges = function() {

for (var t = [], e = 0; e < this.length; e++) {

    var n = this.get(e).getCustomDataSmoothEdges();
    t = t.concat(n)
}
return t
}, b.prototype.get3DPaths = function(t) {

for (var e = [], n = 0; n < this.length; n++) {

    var o = this.get(n).get3DPath(t);
    !o  ||  o.length  <=  0  ||  e.push(o)
}
return e
}, (b.PolyPlaneClipper = function(t, e, n, o) {

this.polyPlane = t, this.newFaces = e, this.targetNormal = n, this.operationType = o, void 0   == =  this.operationType  &&  (this.operationType = b.AddFaceOperationEnum.doBoolean);
var r = p.worldToPlaneLocalMatrix(t.plane);
this.clipCoordRestorer = new f(this.polyPlane.document, this.polyPlane.paths, e.map((function(t) {

    return t.path3d
})), r), this.oldPolyPaths = this.polyPlane.paths, this.oldInvisiblePolyPaths = this.polyPlane.paths.filter((function(t) {

return !1   == =  t.customData.visible
})), this.updateOldPolyPaths = [], this.smoothMap = new u
}).prototype._addClipperResult = function(t, e) {

var n = this.clipCoordRestorer.restoreFace3ds(e);
d.scaleUpPathArray(t), this.updateOldPolyPaths.length > 0  &&  this.updateOldPolyPaths.forEach(function(t) {

    this.polyPlane.add(t)
}.bind(this)), e.forEach(function(e, o) {

var s = n[o],
l = i.create(this.polyPlane.document, this.polyPlane.plane, s, this.targetNormal);
if (l  &&  l.validate()) {

    var c = [];
    d.scaleUpPathArray([e]);
    for (var u = !1, h = 0; h < t.length; h++) {

        var p = t[h];
        d.pathContainsPath(p, e, {

            scaleUpDown: !1
        }, !1)  &&  (u = !0, c.push(p)), null  !=  p.pathId  &&  d.areTheSamePaths(p, e)  &&  (l.id = p.pathId)
}
d.scaleDownPathArray([e]);
var f = this.smoothMap.clone();
u  &&  a.adjustSmoothMapForIntersection(this.polyPlane.document, l, f);
var m = this.targetNormal,
g = {
};
if (c.length > 0) {

    m = c[0].targetNormal.clone(), g = r.extend({
    }, c[c.length - 1].customData);
for (var v = 1; v < c.length; v++) g = r.extend(g, c[v].customData)
}
l.targetNormal = m, l.customData = g, g.userDefinedId  &&  l.setUserDefinedId(g.userDefinedId), l.reTriangulate(), l.polyPlane = this.polyPlane, l.setUpEdgeConnectionMap(), l.markSmoothSegmentWithMap(f), this.polyPlane.add(l)
}
}.bind(this)), d.scaleDownPathArray(t)
}, b.PolyPlaneClipper.prototype._filterIntersectionPaths = function(t, e) {

var n = t.map((function(t) {

    var e = t.path2d[0].map((function(t) {

        return new o.Vector3(t.X, t.Y, 0)
    }));
return v.offsetPolys([e], c.global.CLIPPER_SCALE_FACTOR, 1, 200, .25, ClipperLib.EndType.etClosedPolygon)[0]
})),
r = e.map((function(t) {

    var e = t[0].map((function(t) {

        return new o.Vector3(t.X, t.Y, 0)
    }));
return v.offsetPolys([e], c.global.CLIPPER_SCALE_FACTOR, 1, 200, .25, ClipperLib.EndType.etClosedPolygon)[0]
})),
i = [],
a = [];
return r.forEach(function(t) {

    n.forEach(function(e, n) {

        var o = d.doBooleanSimple([t], [e], ClipperLib.ClipType.ctIntersection);
        o  &&  0  ! ==   o.length ? -1  ==  i.indexOf(n)  &&  i.push(n) : -1  ==  a.indexOf(n)  &&  a.push(n)
    }.bind(this))
}.bind(this)), a.length > 0  &&  a.forEach(function(e) {

var n = t[e].oldIndex;
this.updateOldPolyPaths.push(this.oldPolyPaths[n])
}.bind(this)), t = i.length > 0 ? i.map(function(e) {

return t[e].path2d
}.bind(this)) : []
}, b.PolyPlaneClipper.prototype.execute = function() {

var t = [],
e = [],
n = [];
this.oldPolyPaths.forEach(function(t, n) {

    !1  ! ==   t.customData.visible  &&  (this.clipCoordRestorer.intersects.includes(n) ? t.isSmoothFace()  ||  e.push({

        path: t,
        oldIndex: n
    }) : this.updateOldPolyPaths.push(t))
}.bind(this)), this.oldPolyPaths.map((function(t) {

t.isSmoothFace()  &&  !1  ! ==   t.customData.visible  &&  n.push(t)
})), e.length > 0  &&  this.operationType  ! ==   b.AddFaceOperationEnum.none  &&  e.forEach(function(e) {

var n = this.clipCoordRestorer.polyPathTo2dMap.get(e.path);
d.simplifyPath(n).forEach(function(n) {

    n.customData = e.path.customData, n.targetNormal = e.path.targetNormal, n.pathId = e.path.id, t.push({

        path2d: n,
        oldIndex: e.oldIndex
    })
}.bind(this)), e.path.copySmoothMap(this.smoothMap)
}.bind(this));
var o = [],
r = !1;
if (this.newFaces.forEach(function(t) {

    var e = this.clipCoordRestorer.face3dTo2dMap.get(t.path3d);
    d.simplifyPath(e).forEach((function(e) {

        e.customData = t.customData, e.targetNormal = t.targetNormal, t.customData  &&  t.customData.tempSmoothData  &&  (t.customData.tempSmoothData.smoothPoints.forEach((function(t) {

            this.polyPlane.document.verticeMap.put(t)
        }), this), a.createSmoothMapFromPath3ds(this.polyPlane.document, [t.customData.tempSmoothData.smoothPoints], [t.customData.tempSmoothData.smoothSegmentInfo]).copyTo(this.smoothMap), delete e.customData.tempSmoothData, r = !0), o.push(e)
}), this)
}.bind(this)), t = this._filterIntersectionPaths(t, o), e.length > 0  &&  this.operationType  ! ==   b.AddFaceOperationEnum.none) {

var s = [];
e.length > 0  &&  this.operationType  ! ==   b.AddFaceOperationEnum.none  &&  (this.operationType   == =  b.AddFaceOperationEnum.doBoolean ? s = d.mergeFaces(t, o) : this.operationType   == =  b.AddFaceOperationEnum.doUnion ? s = d.unionFaces(t, o) : this.operationType  ==  b.AddFaceOperationEnum.doSubstract  &&  (s = d.subtractFaces(t, o)));
var l = t.concat(o);
this.polyPlane.paths.forEach((function(t) {

    t.removeFromEdgeConnectionMap()
})), this.polyPlane.paths = n.concat(this.oldInvisiblePolyPaths), this.polyPlane.paths.forEach((function(t) {

t.setUpEdgeConnectionMap()
})), this._addClipperResult(l, s), this.polyPlane.breakAllCommonEdges()
} else {

var c = this.clipCoordRestorer.restoreFace3ds(o);
o.forEach(function(t, e) {

    var n = c[e],
    o = i.create(this.polyPlane.document, this.polyPlane.plane, n, t.targetNormal);
    o  &&  (o.customData = t.customData, r  &&  o.markSmoothSegmentWithMap(this.smoothMap), o.customData.userDefinedId  &&  o.setUserDefinedId(o.customData.userDefinedId), o.polyPlane = this.polyPlane, o.setUpEdgeConnectionMap(), this.polyPlane.add(o))
}.bind(this))
}
}, t.exports = b
}, function(t, e, n) {

"use strict";
var o = n(20),
r = n(82),
i = function() {
};
i.ObjectType = {

    Line: "line",
    Plane: "plane"
}, i.LineID = {

X: "x",
Y: "y",
Z: "z",
Background: "background-",
ExtensionLine: "extensionLine",
Foreground: "foreground-",
Group: "group",
Indicator: "indicator",
Selected: "selected",
Hovered: "hovered",
InferenceX: "InferenceX",
InferenceY: "InferenceY",
InferenceZ: "InferenceZ",
Inference: "Inference",
Preview: "previewEdge",
DiyCeiling: "background.diyCeiling",
OpeningPocket: "background.openingPocket",
GuideLine: "guideLine",
GuideLineX: "guideLineX",
GuideLineY: "guideLineY",
GuideLineZ: "guideLineZ",
GuideLineIndicator: "guideLineIndicator",
CtrlPressed: "ctrlPressed",
CtrlPressedX: "ctrlPressedX",
CtrlPressedY: "ctrlPressedY",
CtrlPressedZ: "ctrlPressedZ"
}, i.FaceID = {

Background: "background-",
Foreground: "foreground-",
Group: "group-",
Selected: "selected-",
Hovered: "hovered-",
AttachFace: "attachFace-",
GroundPlane: "groundPlane",
WorkPlane: "workplane",
Preview: "previewFace",
HoveredWhenRotate: "rotate-"
}, i.prototype.getMaterial = function(t, e, n, i) {

var a = new r.TypeInfo(t, e),
s = void 0;
return this.apiConnector  &&  (s = this.apiConnector.getMaterial(a, i)), n  &&  s  &&  (s = o.extend(s, n)), s
}, i.prototype.getLineMaterial = function(t, e) {

var n;
return e  &&  (n = JSON.parse(JSON.stringify(e))), this.getMaterial(t, i.ObjectType.Line, e, n)
}, i.prototype.getFaceMaterial = function(t, e, n) {

return this.getMaterial(t, i.ObjectType.Plane, e, n)
}, i.prototype.setApiConnector = function(t) {

this.apiConnector = t
}, t.exports = {

instance: new i,
LineID: i.LineID,
FaceID: i.FaceID,
ObjectType: i.ObjectType
}
}, function(t, e, n) {

"use strict";
var o = n(3),
r = n(0),
i = n(4),
a = function(t, e, n, i, a) {

    this.name = o.uuid(), this.xRay = t, this.plane = e, this.xRay = r.adjustXRayWithNormal(t, e.normal), this.plane.xRay = this.xRay, this.paths = n, this.targetNormal = i, this.customData = null  ==  a ? {
    } : a
};
a.createFrom3DPath = function(t, e, n, o) {

    var r = i.getPlaneFromPolygon(e[0]),
    s = r.normal.clone(),
    l = r.xRay.clone(),
    c = t.getParallelPlane(r);
    return c  &&  c.length > 0  &&  c[0].length > 0  &&  (l = c[0].xRay.clone(), s = c[0].get(0).targetNormal.clone()), void 0  ! ==   o  &&  r.normal.dot(o) < 0  &&  (r.normal.negate(), r.constant = -r.constant), void 0  ! ==   o  &&  s.dot(o) < 0  &&  s.negate(), new a(l, r, e, s, n)
}, a.createFrom3DPathWithoutCheck = function(t, e, n, o) {

var r = i.getPlaneFromPolygon(t[0]),
s = r.normal.clone();
return o = o  ||  r.xRay.clone(), void 0  ! ==   n  &&  r.normal.dot(n) < 0  &&  (r.normal.negate(), s.negate(), r.constant = -r.constant), new a(o, r, t, s, e)
}, t.exports = a
}, function(t, e) {

t.exports.inherit = function(t) {

    function e() {
    }
return e.prototype = t, new e
}, t.exports.create = function(t, e) {

function n() {
}
n.prototype = t.prototype, n.prototype.constructor = t;
var o = new n;
return o.constructor = t, t.apply(o, e), o
}, t.exports.extend = function(t, e) {

if (!e) throw "try to mix in empty function";
for (var n in e) t.prototype[n] = e[n], "function"  ==  typeof t.prototype[n]  &&  (t.prototype[n].isExtendedFunction = !0)
}, t.exports.mixin = function(t) {

if (!_.isObject(t)) return t;
if (!_.isObject(t.prototype)) return t;
for (var e, n, o = 1, r = arguments.length; o < r; o++)
for (n in e = arguments[o]) hasOwnProperty.call(e, n)  &&  (t.prototype[n] = e[n]);
return t.prototype
}, t.exports.classof = function(t) {

return null   == =  t ? "Null" : void 0   == =  t ? "Undefined" : Object.prototype.toString.call(t).slice(8, -1)
}, t.exports.clone = function(t) {

if (null  ==  t) return t;
if (t.copy) return t.copy();
if (t.clone) return t.clone();
if ("object"  ==  typeof t) {

    var e = new t.constructor;
    for (var n in t) t.hasOwnProperty(n)  &&  (e[n] = t[n]);
    return e
}
return t
};
// Class: n
var n = function() {

    var t = {
    };
if ("undefined"  !=  typeof window  &&  void 0  ! ==   window.location)
for (var e = window.location.search.substring(1).split("&"), n = 0; n < e.length; n++) {

    var o = e[n].split("=");
    if (void 0   == =  t[o[0]]) t[o[0]] = o[1];
    else if ("string"  ==  typeof t[o[0]]) {

        var r = [t[o[0]], o[1]];
        t[o[0]] = r
    } else t[o[0]].push(o[1])
}
return t
}();
t.exports.QueryString = n, t.exports.GuiMode = {

    VIEW: 0,
    EDIT: 1,
    MAP: 2,
    RENDER: 3
}
}, function(t, e, n) {

"use strict";
var o = n(20),
r = n(7),
i = function() {
};
i.Class = "EdgeMap", i.EdgeMapVersion = "0.1", i.migrate = function(t, e) {

    void 0   == =  t.EdgeMapVersion  &&  (t.Class = i.Class), t.EdgeMapVersion = i.EdgeMapVersion
}, r.registerModel(i.Class, i), i.prototype.key = function(t, e) {

return t < e ? t + ", " + e : e + ", " + t
}, i.prototype.splitKeyToValues = function(t) {

return this[t] ? t.split(", ").map((function(t) {

    return parseInt(t)
})) : []
}, i.prototype.add = function(t, e, n) {

var r = this.key(t, e);
null  ==  this[r]  &&  (this[r] = {
}), this[r] = o.extend(this[r], n)
}, i.prototype.get = function(t, e) {

return this[this.key(t, e)]
}, i.prototype.remove = function(t, e) {

var n = this.key(t, e);
null  !=  this[n]  &&  delete this[n]
}, i.prototype.applyReplaceMap = function(t, e) {

var n = {
},
o = function(t, o, r) {

    return !e  ||  (e.indexOf(t) < 0  &&  e.indexOf(o)  >=  0  &&  (n[t] = n[t]  ||  {

        indices: [],
        info: r
    }, n[t].indices.push(o)), e.indexOf(o) < 0  &&  e.indexOf(t)  >=  0  &&  (n[o] = n[o]  ||  {

    indices: [],
    info: r
}, n[o].indices.push(t)), e.indexOf(t)  >=  0  &&  e.indexOf(o)  >=  0)
},
r = Object.keys(this),
a = new i;
for (var s in r) {

    var l = (m = r[s]).split(", "),
    c = l[0],
    u = l[1],
    h = t[c],
    p = t[u];
    if (null  !=  h  ||  null  !=  p) {

        c = null  !=  h ? h : c, u = null  !=  p ? p : u;
        var d = this[m];
        delete this[m], o(c, u, d)  &&  a.add(c, u, d)
    } else o(c, u, d)  ||  delete this[m]
}
var f = Object.keys(a);
for (var s in f) {

    var m;
    this[m = f[s]] = a[m]
}
Object.values(n).forEach((function(t) {

    t.indices  &&  2   == =  t.indices.length  &&  this.add(t.indices[0], t.indices[1], t.info)
}), this)
}, i.prototype.getEdges = function(t, e) {

var n = {
},
o = Object.keys(this);
for (var r in o) {

    var i = o[r],
    a = i.split(", "),
    s = a[0],
    l = a[1];
    s  ==  t  &&  l  !=  e ? n[l] = this[i] : l  ==  t  &&  s  !=  e  &&  (n[s] = this[i])
}
return n
}, i.prototype.copyTo = function(t) {

var e = Object.keys(this);
for (var n in e) {

    var o = e[n];
    t[o] = this[o]
}
}, i.prototype.fromJSON = function(t, e) {

return i.migrate(t, e), o.extend(this, t), this.Class  &&  delete this.Class, this.EdgeMapVersion  &&  delete this.EdgeMapVersion, this
}, i.prototype.toJSON = function(t) {

var e = {

    Class: i.Class,
    EdgeMapVersion: i.EdgeMapVersion
};
return Object.assign(e, this), e
}, i.prototype.clone = function() {

var t = this.toJSON(),
e = new i;
return e.fromJSON(t), e
}, i.prototype.forEach = function(t) {

var e = Object.keys(this);
for (var n in e) {

    var o = e[n],
    r = this[o],
    i = o.split(", ");
    t(i[0], i[1], r)
}
}, i.prototype.length = function() {

return Object.keys(this).length
}, t.exports = i
}, function(t, e, n) {

"use strict";
var o = n(1),
r = n(2),
i = n(6),
a = {

    isTheSamePlane: function(t, e) {

        if (!o.isNormalParallel(t.normal, e.normal)) return !1;
        var n = t.normal.clone().multiplyScalar(-t.constant),
        r = e.normal.clone().multiplyScalar(-e.constant);
        return !!o.isPointEqual(n, r)
    },
planeContainsLine: function(t, e, n) {

    var o = Math.abs(t.distanceToPoint(e)),
    i = Math.abs(t.distanceToPoint(n));
    return o  <=  r.global.DISTANCE_TOLERENCE  &&  i  <=  r.global.DISTANCE_TOLERENCE
},
isLineParallelToPlane: function(t, e, n) {

    var o = Math.abs(t.distanceToPoint(e)),
    i = Math.abs(t.distanceToPoint(n)),
    a = (new THREE.Vector3).subVectors(n, e).normalize().dot(t.normal);
    return Math.abs(o - i)  <=  r.global.DISTANCE_TOLERENCE  &&  Math.abs(a) < r.global.DISTANCE_TOLERENCE
},
isPathOnPlane: function(t, e) {

    if (!t) return !1;
    for (var n = !0, o = 0; o < e.length; ++o) {

        var i = e[o];
        if (t.distanceToPoint(i) > r.global.DISTANCE_TOLERENCE) {

            n = !1;
            break
        }
}
return n
},
lineSegmentIntersectPlane: function(t, e, n) {

    var o = e.clone().sub(t).normalize(),
    r = new THREE.Ray(t, o).intersectPlane(n);
    if (r  &&  i.isPointOnLineSegment(r, new THREE.Line3(t, e))) return r
},
isPointliesInPlane: function(t, e, n) {

    var o = new THREE.Vector3(0, 0, 0).clone().add(e.normal.clone().multiplyScalar(-e.constant));
    n = n  ||  r.global.PLANE_DISTANCE_TOLERENCE;
    var i = e.normal,
    a = t,
    s = o;
    return Math.abs(i.x * (s.x - a.x) + i.y * (s.y - a.y) + i.z * (s.z - a.z)) < n
}
};
t.exports = a
}, function(t, e, n) {

"use strict";
var o = n(5),
r = (n(20), n(11).instance, n(22)),
i = n(0),
a = (n(44), n(3)),
s = n(45),
l = n(59),
c = n(89).EnvironmentNameEnum,
u = function(t) {

    this.editor = t, this.meshMap = {
    }, this.highlightFaceMeshes = [], this.displayMode = l.ShowEdge | l.ShowFace | l.ShowBackground | l.ShowAttachFaceColor | l.ShowOpeningPocket, this.groupHighlightMap = new Map, this.groupEditBoxMap = new Map
};
u.DisplayMode = l, u.MeshType = {

    Face: "FACE",
    Edge: "EDGE",
    GroupFace: "GROUPFACE",
    GroupEdge: "GROUPEDGE",
    Molding: "MOLDING",
    Lightband: "LIGHTBAND",
    Content: "CONTENT",
    GroupContent: "GOURPCONTENT",
    GuideLine: "GUIDELINE",
    GuideIntersectionPoint: "GUIDELINE_INTERSECTION_POINT",
    LightSlot: "LIGHTSLOT",
    Text: "TEXT"
}, u.prototype.isDisplayModeOn = function(t) {

return 0  !=  (this.displayMode & t)
}, u.prototype.isDisplayModeOff = function(t) {

return 0  ==  (this.displayMode & t)
}, u.prototype.setDisplayModeOn = function(t) {

this.displayMode = this.displayMode | t, this.onDocumentChanged({

    forceRendering: !0
})
}, u.prototype.setDisplayModeOff = function(t) {

this.displayMode = this.displayMode & ~t, this.onDocumentChanged({

    forceRendering: !0
})
}, u.prototype.updateDisplayMode = function(t) {

t.forEach((function(t) {

    t.show ? this.displayMode = this.displayMode | t.mode : this.displayMode = this.displayMode & ~t.mode
}), this), this.onDocumentChanged({

forceRendering: !0
})
}, u.prototype.setDisplayMode = function(t) {

this.displayMode  !=  t  &&  (this.displayMode = t, this.onDocumentChanged({

    forceRendering: !0
}))
}, u.prototype.onDocumentChanged = function(t, e) {

var n = Object.assign({
}, this.meshMap),
r = this.editor.document.getRootDocument(),
i = {

    showEdge: this.isDisplayModeOn(l.ShowEdge),
    showFace: this.isDisplayModeOn(l.ShowFace),
    showMaterial: this.isDisplayModeOn(l.ShowMaterial),
    showBackground: this.isDisplayModeOn(l.ShowBackground),
    showAttachFaceColor: this.isDisplayModeOn(l.ShowAttachFaceColor),
    showCeilingReferenceLine: !0,
    showOpeningPocket: !0,
    showBackgroundContent: this.isDisplayModeOn(l.ShowBackgroundContent)
},
a = r.createMesh(i, n, t);
if (a) {

    if (t  &&  t.disableLineDepthTest) {

        for (var s in a.addedMeshes) a.addedMeshes[s].forEach((function(t) {

            t instanceof o.LineSegments  &&  (t.material.depthTest = !1, t.traverse((function(t) {

                t instanceof o.LineSegments  &&  (t.material.depthTest = !1)
            })))
    }));
for (var h in a.updatedMeshes) a.updatedMeshes[h].forEach((function(t) {

    t instanceof o.LineSegments  &&  (t.material.depthTest = !1, t.traverse((function(t) {

        t instanceof o.LineSegments  &&  (t.material.depthTest = !1)
    })))
}))
}
this.meshes = {

    foregroundMeshes: {

        faceMeshes: [],
        edgeMeshes: [],
        guideLineMeshes: [],
        groupFaceMeshes: [],
        groupEdgeMeshes: [],
        contentMeshes: [],
        textMeshes: []
    },
backgroundMeshes: {

    faceMeshes: [],
    edgeMeshes: [],
    groupFaceMeshes: [],
    groupEdgeMeshes: [],
    contentMeshes: [],
    textMeshes: []
}
}, this.meshGroup  ||  (this.meshGroup = new o.Group, this.editor.scene.add(this.meshGroup));
var p = this,
d = function(t) {

    var e = void 0;
    t.sketchModelData.type   == =  u.MeshType.GroupFace ? (e = t.sketchModelData.isBackgroundObject ? p.meshes.backgroundMeshes.groupFaceMeshes : p.meshes.foregroundMeshes.groupFaceMeshes, (t.sketchModelData.isBackgroundObject  ||  t.isPreviewing  ||  t.isEditing)  &&  p.meshGroup.add(t)) : t.sketchModelData.type   == =  u.MeshType.GroupEdge ? (e = t.sketchModelData.isBackgroundObject ? p.meshes.backgroundMeshes.groupEdgeMeshes : p.meshes.foregroundMeshes.groupEdgeMeshes, (t.sketchModelData.isBackgroundObject  ||  t.isPreviewing  ||  t.isEditing)  &&  p.meshGroup.add(t)) : t.sketchModelData.type   == =  u.MeshType.Face ? (e = t.sketchModelData.isBackgroundObject ? p.meshes.backgroundMeshes.faceMeshes : p.meshes.foregroundMeshes.faceMeshes, (t.sketchModelData.isBackgroundObject  ||  t.isPreviewing  ||  t.isEditing)  &&  p.meshGroup.add(t)) : t.sketchModelData.type   == =  u.MeshType.Edge ? (e = t.sketchModelData.isBackgroundObject ? p.meshes.backgroundMeshes.edgeMeshes : p.meshes.foregroundMeshes.edgeMeshes, (t.sketchModelData.isBackgroundObject  ||  t.isPreviewing  ||  t.isEditing)  &&  p.meshGroup.add(t)) : t.sketchModelData.type   == =  u.MeshType.GuideLine ? (e = p.meshes.foregroundMeshes.guideLineMeshes, p.meshGroup.add(t)) : t.sketchModelData.type   == =  u.MeshType.Content  ||  t.sketchModelData.type   == =  u.MeshType.GroupContent ? (e = t.sketchModelData.isBackgroundObject ? p.meshes.backgroundMeshes.contentMeshes : p.meshes.foregroundMeshes.contentMeshes, p.meshGroup.add(t)) : t.sketchModelData.type   == =  u.MeshType.Text  &&  (e = p.meshes.foregroundMeshes.textMeshes, p.meshGroup.add(t)), e  &&  e.push(t)
},
f = {
};
for (var m in a.addedMeshes)(g = a.addedMeshes[m]).forEach((function(t) {

    (t.visible  ||  t.sketchModelData  &&  t.sketchModelData.type   == =  u.MeshType.Content  &&  t.sketchModelData.isBackgroundObject)  &&  d(t)
}), this), f[m] = g;
for (var m in a.updatedMeshes)(g = a.updatedMeshes[m]).forEach((function(t) {

    (t.visible  ||  t.sketchModelData  &&  t.sketchModelData.type   == =  u.MeshType.Content  &&  t.sketchModelData.isBackgroundObject)  &&  d(t)
}), this), this.meshMap[m].forEach((function(t) {

this.meshGroup.remove(t), this.disposeMeshResources(t)
}), this), f[m] = g;
for (var m in a.unchangedMeshes) {

    var g;
    (g = a.unchangedMeshes[m]).forEach((function(t) {

        (t.visible  ||  t.sketchModelData  &&  t.sketchModelData.type   == =  u.MeshType.Content  &&  t.sketchModelData.isBackgroundObject)  &&  d(t)
    }), this), f[m] = g
}
for (var m in e  ||  (this.clearGroupedMeshes(this.groupedForegroundFaceMeshes), this.groupedForegroundFaceMeshes = this.recreateMergedMeshForRendering(this.meshes.foregroundMeshes.faceMeshes), this.addGroupedMeshesIntoScene(this.groupedForegroundFaceMeshes), this.clearGroupedMeshes(this.groupedForegroundEdgeMeshes), this.groupedForegroundEdgeMeshes = this.recreateMergedMeshForRendering(this.meshes.foregroundMeshes.edgeMeshes), this.addGroupedMeshesIntoScene(this.groupedForegroundEdgeMeshes), this.clearGroupedMeshes(this.groupedForegroundGroupFaceMeshes), this.groupedForegroundGroupFaceMeshes = this.recreateMergedMeshForRendering(this.meshes.foregroundMeshes.groupFaceMeshes), this.addGroupedMeshesIntoScene(this.groupedForegroundGroupFaceMeshes), this.clearGroupedMeshes(this.groupedForegroundGroupEdgeMeshes), this.groupedForegroundGroupEdgeMeshes = this.recreateMergedMeshForRendering(this.meshes.foregroundMeshes.groupEdgeMeshes), this.addGroupedMeshesIntoScene(this.groupedForegroundGroupEdgeMeshes)), a.removedMeshes = Object.assign(a.removedMeshes, n), a.removedMeshes) this.meshMap[m].forEach((function(t) {

    this.meshGroup.remove(t), this.disposeMeshResources(t)
}), this);
this.meshMap = f, this.removeAllGroupHighlight(), this.editor.activeEnvironment  &&  this.editor.activeEnvironment.name  ==  c.GroupEdit  &&  (this.removeAllGroupEditBox(), this.createGroupEditBox(this.editor.document))
}
}, u.prototype.clearGroupedMeshes = function(t) {

var e = this;
t  &&  t.forEach((function(t) {

    e.meshGroup.remove(t), e.disposeMeshResources(t)
}))
}, u.prototype.addGroupedMeshesIntoScene = function(t) {

var e = this;
t  &&  t.forEach((function(t) {

    e.meshGroup.add(t)
}))
}, u.prototype.updateMergedMeshForRendering = function(t, e) {

!t  ||  t.length  <=  0  ||  e.forEach((function(e) {

    for (var n = 0; n < t.length; ++n) {

        var r = t[n].modelId;
        if (e.meshIdStartIndexMap  &&  e.meshIdStartIndexMap[r]) {

            var i = e.meshIdStartIndexMap[r];
            e instanceof o.LineSegments ? e.geometry.attributes.position.array.set(t[n].geometry.attributes.position.array, i.positionsStartIndex) : (e.geometry.attributes.position.array.set(t[n].geometry.attributes.position.array, i.positionsStartIndex), e.geometry.attributes.normal.array.set(t[n].geometry.attributes.normal.array, i.normalsStartIndex), e.geometry.attributes.uv.array.set(t[n].geometry.attributes.uv.array, i.uvsStartIndex))
        }
}
e instanceof o.LineSegments ? e.geometry.attributes.position.needsUpdate = !0 : (e.geometry.attributes.position.needsUpdate = !0, e.geometry.attributes.normal.needsUpdate = !0, e.geometry.attributes.uv.needsUpdate = !0)
}))
}, u.prototype.recreateEdgeMeshesForSelectionChange = function() {

this.clearGroupedMeshes(this.groupedForegroundEdgeMeshes), this.groupedForegroundEdgeMeshes = this.recreateMergedMeshForRendering(this.meshes.foregroundMeshes.edgeMeshes), this.addGroupedMeshesIntoScene(this.groupedForegroundEdgeMeshes), this.clearGroupedMeshes(this.groupedForegroundGroupEdgeMeshes), this.groupedForegroundGroupEdgeMeshes = this.recreateMergedMeshForRendering(this.meshes.foregroundMeshes.groupEdgeMeshes), this.addGroupedMeshesIntoScene(this.groupedForegroundGroupEdgeMeshes)
}, u.prototype.recreateMergedMeshForRendering = function(t) {

if (t  &&  !(t.length  <=  0)) {

    for (var e = [], n = 0; n < t.length; n++) {

        var r = t[n];
        if (r.geometry instanceof o.BufferGeometry  &&  !r.isPreviewing  &&  !r.isEditing) {

            for (var i = !1, a = 0; a < e.length; ++a)
            if (e[a].meshes[0].material  ==  r.material) {

                e[a].meshes.push(r), i = !0;
                break
            }
        i  ||  e.push({

            meshes: [r]
        })
}
}
if (t[0] instanceof o.LineSegments) {

    var s = [];
    return e.forEach((function(t) {

        for (var e = t.meshes, n = 0, r = 0, i = {
        }, a = 0; a < e.length; a++) {

        var l = e[a];
        l.geometry instanceof o.BufferGeometry  &&  (l.isPreviewing  ||  l.isEditing  ||  (i[r] = {

            mesh: l
        }, n  +=  l.geometry.attributes.position.array.length, r  +=  l.geometry.index.array.length))
}
var c = new Float32Array(n),
u = new Uint32Array(r),
h = 0,
p = 0,
d = {
},
f = {
},
m = {
};
Object.values(i).forEach((function(t) {

    c.set(t.mesh.geometry.attributes.position.array, h);
    for (var e = t.mesh.geometry.index.array, n = 0; n < e.length; ++n) u[p + n] = e[n] + h / 3;
    d[h / 3] = t.mesh.sketchModelData, f[h / 3] = t.mesh.geometry.sketchModelData, t.mesh.modelId  &&  (m[t.mesh.modelId] = {

        positionsStartIndex: h,
        indicesStartIndex: p
    }), h  +=  t.mesh.geometry.attributes.position.array.length, p  +=  t.mesh.geometry.index.array.length
}));
var g = new o.BufferGeometry;
g.addAttribute("position", new o.BufferAttribute(c, 3)), g.setIndex(new o.BufferAttribute(u, 1));
var v = new o.LineSegments(g, e[0].material);
v.renderOrder = e[0].renderOrder, v.priority = e[0].priority, v.selectable = e[0].selectable, v.mergedSketchModelDatas = d, v.meshIdStartIndexMap = m, g.mergedSketchModelDatas = f, s.push(v)
})), s
}
var l = [];
return e.forEach((function(t) {

    for (var e = t.meshes, n = 0, r = 0, i = 0, a = 0, s = {
    }, c = 0; c < e.length; c++) {

    var u = e[c];
    u.geometry instanceof o.BufferGeometry  &&  (s[n] = {

        mesh: u
    }, n  +=  u.geometry.attributes.position.array.length, i  +=  u.geometry.attributes.normal.array.length, a  +=  u.geometry.attributes.uv.array.length, r  +=  u.geometry.index.array.length)
}
var h = new Float32Array(n),
p = new Float32Array(i),
d = new Float32Array(a),
f = new Uint32Array(r),
m = 0,
g = 0,
v = 0,
y = 0,
b = {
},
x = {
},
w = {
};
Object.values(s).forEach((function(t) {

    h.set(t.mesh.geometry.attributes.position.array, m), p.set(t.mesh.geometry.attributes.normal.array, g), d.set(t.mesh.geometry.attributes.uv.array, v);
    for (var e = t.mesh.geometry.index.array, n = 0; n < e.length; ++n) f[y + n] = e[n] + m / 3;
    b[m / 3] = t.mesh.sketchModelData, x[m / 3] = t.mesh.geometry.sketchModelData, t.mesh.modelId  &&  (w[t.mesh.modelId] = {

        positionsStartIndex: m,
        normalsStartIndex: g,
        uvsStartIndex: v,
        indicesStartIndex: y
    }), m  +=  t.mesh.geometry.attributes.position.array.length, g  +=  t.mesh.geometry.attributes.normal.array.length, v  +=  t.mesh.geometry.attributes.uv.array.length, y  +=  t.mesh.geometry.index.array.length
}));
var P = new o.BufferGeometry;
P.addAttribute("position", new o.BufferAttribute(h, 3)), P.addAttribute("normal", new o.BufferAttribute(p, 3)), P.addAttribute("uv", new o.BufferAttribute(d, 2)), P.setIndex(new o.BufferAttribute(f, 1));
var E = new o.Mesh(P, e[0].material);
E.renderOrder = e[0].renderOrder, E.priority = e[0].priority, E.selectable = e[0].selectable, E.mergedSketchModelDatas = b, E.meshIdStartIndexMap = w, P.mergedSketchModelDatas = x, l.push(E)
})), l
}
}, u.exportObj = function(t, e, n) {

var a = "# Object Export From Autodesk 2015\n\n",
s = 0,
l = [],
c = [],
u = [];

function h(e, n, r) {

    var i = t.vertices[n],
    a = e.xAxis.directionDistance(i),
    s = e.yAxis.directionDistance(i),
    l = new o.Vector3(a, s, 0);
    return r  &&  l.add(r), l
}

function p(t) {

    if (t.length > 0) {

        for (var e = t[0].x, n = t[0].y, o = 1; o < t.length; o++) e = Math.min(e, t[o].x), n = Math.min(n, t[o].y);
        for (o = 0; o < t.length; o++) {

            var r = t[o];
            r.set(r.x - e, r.y - n, 0)
        }
}
}

function d(e, n, i, a, s, l, c, u) {

    var p = new r([]),
    d = new r([]),
    f = n.targetNormal,
    m = p.put(f) + a;
    c = null  !=  c ? c : n.get(0).get(0);
    var g, v, y, b, x, w = t.vertices[c],
    P = (g = w, v = e.xRay, y = e.plane.normal, b = new o.Ray(g, v), x = y.clone().cross(v).normalize(), {

        xAxis: b,
        yAxis: new o.Ray(g, x)
    }),
E = "\n";
s  &&  (E = "g face" + l + "\n");
for (var S = 0, D = 0; D < n.tris.length; D++) {

    var k = n.tris[D],
    M = h(P, k[0], u),
    _ = d.put(M) + i,
    C = h(P, k[1], u),
    I = d.put(C) + i,
    N = h(P, k[2], u),
    T = d.put(N) + i;
    E  +=  "f " + (k[0] + 1) + "/" + _ + "/" + m + " \t", E  +=  k[1] + 1 + "/" + I + "/" + m + " \t", E  +=  k[2] + 1 + "/" + T + "/" + m + "\n", S++
}
return E  +=  "# count: " + S + "\n", {

    uvMap: d,
    normalMap: p,
    faceValue: E  +=  "\n\n",
    localXY: P,
    faceIndex: l
}
}

function f(t, n, o) {

    for (var r = "", i = 0; i < t.length; i++) {

        var a = t.get(i);
        if (null  !=  a.targetNormal  &&  a.targetNormal.normalize(), a.isSmoothFace()) a.polyPlane = t, u.push(a);
        else {

            var h = d(t, a, n, o, !0, s++, a.get(0).get(0));
            r  +=  h.faceValue, e  &&  (r  +=  m(a, h.faceIndex));
            var f = h.uvMap.vertices,
            g = h.normalMap.vertices;
            p(f), l.push(f), c.push(g), o  +=  g.length, n  +=  f.length
        }
}
return {

    groupString: r,
    normalOffset: o,
    uvOffset: n
}
}

function m(t, e) {

    for (var n = "", o = t.subPaths, r = "g line" + e + "\n", i = 0, a = 0; a < o.length; a++)
    for (var s = 0; s < o[a].loopLength; s++) r  +=  "l " + (o[a].get(s) + 1) + " \t" + (o[a].get(s + 1) + 1) + "\n", i++;
    return r  +=  "# count: " + i + "\n", n  +=  r  +=  "\n\n"
}
for (var g = "", v = 1, y = 1, b = 0; b < t.polyPlanes.length; b++) {

    var x = f(t.polyPlanes[b], v, y);
    g  +=  x.groupString, v = x.uvOffset, y = x.normalOffset
}
// Class: w
var w = function(t, e) {

    var n = function(t) {

        for (var e = []; t.length > 0;) {

            var n = t.pop(),
            o = i.getAllConnectedSmoothFace(t, n);
            e.push(o)
        }
    return e
}(u);

function r(t, e) {

    var n = h(t, e[0]);
    return h(t, e[1]).sub(n).setY(0).setZ(0)
}

function a(n, i) {

    var a = new o.Vector3(0, 0, 0),
    s = "",
    u = [];
    do {

        var h = n.customData.smoothEdge,
        f = d(n.polyPlane, n, t, e, !1, i, h[0], a),
        m = r(f.localXY, h);
        a.add(m), s  +=  f.faceValue;
        var g = f.uvMap.vertices,
        v = f.normalMap.vertices;
        u = u.concat(g), c.push(v), e  +=  v.length, t  +=  g.length, n = n.rightChain
    } while (null  !=  n);
return p(u), l.push(u), {

    groupString: s,
    normalOffset: e,
    uvOffset: t
}
}

function f(t, e) {

    var n = "g line" + e + "\n",
    o = t;
    do {

        var r = t.customData.smoothEdge;
        n  +=  "l \t" + (r[0] + 1) + " \t" + (r[1] + 1) + "\n", n  +=  "l \t" + (r[2] + 1) + " \t" + (r[3] + 1) + "\n", t = t.rightChain
    } while (null  !=  t);
for (var i = o.customData.smoothEdge, a = o; null  !=  a.rightChain;) a = a.rightChain;
var s = a.customData.smoothEdge;
return i[0]   == =  s[1]  &&  i[2]   == =  s[3]  ||  i[1]   == =  s[0]  &&  i[3]   == =  s[2] ? n : (n  +=  "l \t" + (r[0] + 1) + " \t" + (r[2] + 1) + "\n", n  +=  "l \t" + (r[1] + 1) + " \t" + (r[3] + 1) + "\n")
}
for (var m = "", g = 0; g < n.length; g++) {

    var v = n[g],
    y = s++,
    b = a(v, y);
    m  +=  "g face" + y + "\n", m  +=  b.groupString, m  +=  f(v, y), t = b.uvOffset, e = b.normalOffset
}
return {

    groupString: m,
    normalOffset: e,
    uvOffset: t
}
}(v, y);
g  +=  w.groupString, v = w.uvOffset, y = w.normalOffset;
var P = "#count:" + t.vertices.length + "\n" + function(e) {

    for (var n = "", o = 0; o < t.vertices.length; o++) {

        var r = t.vertices[o];
        n  +=  !0   == =  e ? "v " + r.x + " \t" + r.y + " \t" + r.z + "\n" : "v " + r.x + " \t" + r.z + " \t" + -r.y + "\n"
    }
return n
}(n) + "\n\n";
return P  +=  function(t) {

    for (var e = "", n = 0; n < l.length; n++)
    for (var o = 0; o < l[n].length; o++) e  +=  !0   == =  t ? "vt \t" + l[n][o].x + " \t" + l[n][o].y + "\n" : "vt \t" + -l[n][o].x + " \t" + -l[n][o].y + "\n";
    return e  +=  "\n\n"
}(n), P  +=  function(t) {

for (var e = "", n = 0; n < c.length; n++)
for (var o = 0; o < c[n].length; o++) e  +=  !0   == =  t ? "vn \t" + c[n][o].x + " \t" + c[n][o].y + " \t" + c[n][o].z + "\n" : "vn \t" + c[n][o].x + " \t" + c[n][o].z + " \t" + -c[n][o].y + "\n";
return e  +=  "\n\n"
}(n), a  +=  P + g + "\n\n"
}, u.prototype.getMeshesByDocument = function(t) {

var e = [],
n = function(n) {

    n.forEach((function(n) {

        n.sketchModelData.document  ==  t  &&  e.push(n)
    }))
};
if (t  &&  t.isBackgroundDocument  &&  t.isBackgroundDocument() ? (n(this.meshes.backgroundMeshes.faceMeshes), n(this.meshes.backgroundMeshes.edgeMeshes), n(this.meshes.backgroundMeshes.groupFaceMeshes), n(this.meshes.backgroundMeshes.groupEdgeMeshes), n(this.meshes.backgroundMeshes.contentMeshes)) : (n(this.meshes.foregroundMeshes.faceMeshes), n(this.meshes.foregroundMeshes.edgeMeshes), n(this.meshes.foregroundMeshes.groupFaceMeshes), n(this.meshes.foregroundMeshes.groupEdgeMeshes), n(this.meshes.foregroundMeshes.contentMeshes), n(this.meshes.foregroundMeshes.textMeshes)), t  &&  t.children)
for (var o in t.children) e = e.concat(this.getMeshesByDocument(t.children[o]));
return e
}, u.prototype.getAllGuideLineMesh = function() {

return this.meshes.foregroundMeshes.guideLineMeshes
}, u.prototype.getMeshesBySketchModel = function(t) {

var e = [];
return this.meshes.backgroundMeshes.faceMeshes.forEach((function(n) {

    n.sketchModelData  &&  n.sketchModelData.model   == =  t  &&  e.push(n)
})), this.meshes.foregroundMeshes.faceMeshes.forEach((function(n) {

n.sketchModelData  &&  n.sketchModelData.model   == =  t  &&  e.push(n)
})), e
}, u.prototype.getMeshFromGuideLineModel = function(t) {

for (var e = this.meshes.foregroundMeshes.guideLineMeshes, n = 0, o = e.length; n < o; n++)
if (e[n].sketchModelData.model  ==  t) return e[n]
}, u.prototype.getMeshByPolyPath = function(t, e) {

// Class: n
var n = function(e) {

    for (var n = 0; n < this.meshes.foregroundMeshes.faceMeshes.length; n++) {

        var o = meshArray[n];
        if (o  &&  o.sketchModelData  &&  o.sketchModelData.model   == =  t) return o
    }
};
return t.isBackgroundDocument() ? n(e ? this.meshes.backgroundMeshes.faceMeshes : this.meshes.backgroundMeshes.edgeMeshes) : n(e ? this.meshes.foregroundMeshes.faceMeshes : this.meshes.foregroundMeshes.edgeMeshes)
}, u.prototype.getMeshesByPolyPlane = function(t) {

var e = [],
n = function(n) {

    n.forEach((function(n) {

        n.sketchModelData.model.polyPlane   == =  t  &&  e.push(n)
    }))
};
return t.document.isBackgroundDocument() ? (n(this.meshes.backgroundMeshes.faceMeshes), n(this.meshes.backgroundMeshes.edgeMeshes)) : (n(this.meshes.foregroundMeshes.faceMeshes), n(this.meshes.foregroundMeshes.edgeMeshes)), e
}, u.prototype.disposeMeshResources = function(t) {

t  &&  t.traverse((function(t) {

    var e = t.geometry;
    e  &&  (e.xRelease ? e.xRelease() : e.dispose())
}))
}, u.prototype.removeAllGroupEditBox = function() {

this.groupEditBoxMap.forEach((function(t) {

    t  &&  t.parent  &&  t.parent.remove(t)
})), this.groupEditBoxMap.clear()
}, u.prototype.removeGroupEditBox = function(t) {

if (t) {

    var e = this.groupEditBoxMap.get(t.docId);
    e  &&  e.parent  &&  e.parent.remove(e)
}
}, u.prototype.createGroupEditBox = function(t) {

if (t) {

    var e = this.groupEditBoxMap.get(t.docId);
    if (e) e.parent  ||  this.editor.scene.add(e);
    else {

        var n = t.getModelBounding(),
        o = n.getCenter(),
        r = n.getSize();
        if (r.multiplyScalar(1.06), n.setFromCenterAndSize(o, r), e = a.createDashedBoxMesh(n)) {

            var i = new s({

                depthTest: !1,
                depthWrite: !1,
                transparent: !0,
                linewidth: 2,
                color: 6315871,
                opacity: .4
            });
        i.dashSize = 4, i.gapSize = 2, e.material = i, this.groupEditBoxMap.set(t.docId, e), this.editor.scene.add(e)
    }
}
}
}, u.prototype.removeAllGroupHighlight = function() {

this.groupHighlightMap.forEach((function(t) {

    t  &&  t.parent  &&  t.parent.remove(t)
})), this.groupHighlightMap.clear()
}, u.prototype.showGroupHighlight = function(t) {

if (t) {

    var e = this.groupHighlightMap.get(t.docId);
    if (e) e.parent  ||  this.editor.scene.add(e);
    else {

        var n = t.getModelBounding(),
        o = n.getCenter(),
        r = n.getSize();
        if (r.multiplyScalar(1.06), n.setFromCenterAndSize(o, r), e = a.createDashedBoxMesh(n)) {

            var i = new s({

                depthTest: !1,
                depthWrite: !1,
                transparent: !0,
                linewidth: 1,
                color: 6250335,
                opacity: .9
            });
        i.dashSize = 4, i.gapSize = 2, e.material = i, this.groupHighlightMap.set(t.docId, e), this.editor.scene.add(e)
    }
}
}
}, u.prototype.removeGroupHighlight = function(t) {

if (t) {

    var e = this.groupHighlightMap.get(t.docId);
    e  &&  e.parent  &&  e.parent.remove(e)
}
}, t.exports = u
}, function(t, e, n) {

"use strict";
var o = n(1),
r = function(t) {

    this.map = {
    }, this.vertices = t, this.count = 0, this.needAdd = !1, t  &&  this.putArray(t, !1), this.needAdd = !0
};
r.SCALE_FACTOR = 1e5, r.PRECISION = 11, r.CHECKPRECISION = 6, t.exports = r;
var i = n(0);
r.setPrecision = function(t) {

    (t = parseInt(t))  ||  (t = 9), r.PRECISION = t, r.CHECKPRECISION = t - 5, i.setPrecision  &&  i.setPrecision(t)
}, r.toFixed = function(t) {

return t.toFixed(r.PRECISION)
}, r.getCloseTolerance = function() {

return 10 * Math.pow(10, -r.CHECKPRECISION)
}, r.strValue = function(t) {

return Math.abs(t) < 1e-5 ? "0" : r.toFixed(t)
}, r.hashFunc = function(t) {

return r.strValue(t.x) + ", " + r.strValue(t.y) + ", " + r.strValue(t.z)
}, r.prototype.strValue = function(t) {

return Math.abs(t) < 1e-5 ? "0" : r.toFixed(t)
}, r.prototype.key = function(t) {

return this.strValue(t.x) + ", " + this.strValue(t.y) + ", " + this.strValue(t.z)
}, r.prototype.contains = function(t) {

var e = this.map[this.key(t)];
if (null  !=  e) return e;
t instanceof ClipperLib.IntPoint  &&  (t = t.toVector3());
for (var n = this.count - 1; n  >=  0; n--) {

    var i = this.vertices[n],
    a = r.getCloseTolerance();
    if (o.isPointEqual(t, i, a * a)) return n
}
}, r.prototype.put = function(t) {

this.toFixed(t);
var e = this.key(t);
return null  ==  this.contains(t)  &&  (this.map[e] = this.count++, this.needAdd  &&  this.vertices.push(t)), this.contains(t)
}, r.prototype.remove = function(t) {

this.toFixed(t);
var e = this.contains(t);
if (void 0  ! ==   e) {

    var n = this.key(this.vertices[e]);
    delete this.map[n], this.vertices.splice(e, 1), this.count--
}
}, r.prototype.putArray = function(t) {

for (var e = 0; e < t.length; e++) this.put(t[e])
}, r.prototype.putArrays = function(t) {

for (var e = 0; e < t.length; e++) this.putArray(t[e])
}, r.prototype.count = function(t) {

return this.vertices.length
}, r.prototype.moveVertex = function(t, e) {

var n = this.vertices[t],
o = this.key(n);
delete this.map[o], n.add(e), this.toFixed(n), o = this.key(n), this.map[o] = t
}, r.prototype.toFixed = function(t) {

t.x = parseFloat(t.x.toFixed(r.PRECISION)), t.y = parseFloat(t.y.toFixed(r.PRECISION)), t.z  &&  (t.z = parseFloat(t.z.toFixed(r.PRECISION)))
}
}, function(t, e, n) {

"use strict";
var o = n(1),
r = {

    worldToPlaneLocalMatrix: function(t) {

        var e = t.normal.clone().multiplyScalar(-t.constant),
        n = r._getPlaneAxes(t),
        o = n.xAxis,
        i = n.yAxis,
        a = n.zAxis;
        return r.worldToLocalMatrix(e, o, i, a)
    },
isMatrixValid: function(t) {

    return !(!t  ||  !t.elements)  &&  0  ==  t.elements.filter((function(t) {

        return isNaN(t)  ||  null  ==  t  ||  "number"  !=  typeof t
    })).length
},
getTranformMatrix: function(t, e) {

    function n(t) {

        var e = t[0],
        n = t[1],
        o = t[2] ? t[2] : new THREE.Vector3,
        r = (new THREE.Vector3).crossVectors(e, n),
        i = new THREE.Matrix4;
        return i.set(o.x, o.y, o.z, 1, e.x, e.y, e.z, 0, n.x, n.y, n.z, 0, r.x, r.y, r.z, 0), i.transpose(), i
    }
var o = n(t),
r = n(e);
return (new THREE.Matrix4).multiplyMatrices(r, (new THREE.Matrix4).getInverse(o))
},
worldToLocalMatrix: function(t, e, n, o) {

    var r = new THREE.Vector3(0, 0, 0).sub(t),
    i = new THREE.Matrix4;
    i.makeTranslation(r.x, r.y, r.z);
    var a = new THREE.Matrix4;
    return a.set(e.x, e.y, e.z, 0, n.x, n.y, n.z, 0, o.x, o.y, o.z, 0, 0, 0, 0, 1), a.multiply(i), a
},
alignCoordinateSystemMatrix: function(t, e, n, o, r, i, a, s) {

    var l = (new THREE.Matrix4).makeBasis(e, n, o),
    c = (new THREE.Matrix4).makeBasis(i, a, s),
    u = (new THREE.Matrix4).getInverse(l);
    c.multiply(u);
    var h = r.clone().sub(t),
    p = (new THREE.Matrix4).makeTranslation(h.x, h.y, h.x);
    return c.multiply(p), c
},
_getPlaneAxes: function(t) {

    var e, n, r = t.normal.clone();
    return t.xRay ? (e = t.xRay.clone().normalize(), n = r.clone().cross(e)) : (e = new THREE.Vector3(1, 0, 0), o.isNormalParallel(r, e)  &&  (e = new THREE.Vector3(0, 1, 0)), e = (n = r.clone().cross(e)).clone().cross(r)), {

        xAxis: e,
        yAxis: n,
        zAxis: r
    }
}
};
t.exports = r
}, function(t, e, n) {

"use strict";
var o = n(2),
r = n(4),
i = n(15),
a = {

    _fillUpOption: function(t) {

        var e = !0,
        n = !0,
        r = o.global.CLIPPER_SCALE_FACTOR,
        i = ClipperLib.PolyFillType.pftEvenOdd,
        a = ClipperLib.PolyFillType.pftEvenOdd;
        return t  &&  (e = !1  ! ==   t.strictlySimple, n = !1  ! ==   t.scaleUpDown, r = t.scale ? t.scale : o.global.CLIPPER_SCALE_FACTOR, i = void 0  ! ==   t.subjectFillType ? t.subjectFillType : ClipperLib.PolyFillType.pftEvenOdd, a = void 0  ! ==   t.clipFillType ? t.clipFillType : ClipperLib.PolyFillType.pftEvenOdd), {

            strictlySimple: e,
            scaleUpDown: n,
            scale: r,
            subjectFillType: i,
            clipFillType: a
        }
},
mergeFaces: function(t, e, n) {

    if (!(t  &&  0  ! ==   t.length  ||  e  ||  0  ! ==   e.length)) return [];
    if (0   == =  t.length) return e;
    if (0   == =  e.length) return t;
    (n = a._fillUpOption(n)).scaleUpDown  &&  (t.forEach((function(t) {

        ClipperLib.JS.ScaleUpPaths(t, n.scale)
    })), e.forEach((function(t) {

    ClipperLib.JS.ScaleUpPaths(t, n.scale)
})));
var o = t.map((function(t) {

    return t[0]
})),
r = a._getContours(o, n.strictlySimple),
i = e.map((function(t) {

    return t[0]
})),
s = a._getContours(i, n.strictlySimple),
l = a._doBoolean(r, s, ClipperLib.ClipType.ctDifference, n.strictlySimple),
c = ClipperLib.JS.ExPolygonsToPaths(l),
u = a._doBoolean(s, r, ClipperLib.ClipType.ctDifference, n.strictlySimple),
h = ClipperLib.JS.ExPolygonsToPaths(u),
p = a._doBoolean(r, s, ClipperLib.ClipType.ctIntersection, n.strictlySimple),
d = ClipperLib.JS.ExPolygonsToPaths(p),
f = [];
c.length > 0  &&  t.forEach((function(t) {

    var e = a._flattenFacesToPaths([t]),
    o = a._doBoolean(c, e, ClipperLib.ClipType.ctIntersection, n.strictlySimple);
    f = f.concat(a._toQualifiedFaces(o, n.scaleUpDown, n.scale))
})), h.length > 0  &&  e.forEach((function(t) {

var e = a._flattenFacesToPaths([t]),
o = a._doBoolean(h, e, ClipperLib.ClipType.ctIntersection, n.strictlySimple);
f = f.concat(a._toQualifiedFaces(o, n.scaleUpDown, n.scale))
}));
var m = [];
if (d.length > 0) {

    var g = [];
    e.forEach((function(t) {

        var e = a._flattenFacesToPaths([t]);
        a._doBoolean(d, e, ClipperLib.ClipType.ctIntersection, n.strictlySimple).forEach((function(t) {

            g.push(t)
        }))
}));
var v = g.map((function(t) {

    return ClipperLib.JS.ExPolygonsToPaths([t])
})),
y = [];
t.forEach((function(t) {

    var e = a._flattenFacesToPaths([t]);
    a._doBoolean(d, e, ClipperLib.ClipType.ctIntersection, n.strictlySimple).forEach((function(t) {

        y.push(t)
    }))
}));
var b = y.map((function(t) {

    return ClipperLib.JS.ExPolygonsToPaths([t])
})),
x = [];
v.forEach((function(t) {

    b.forEach((function(e) {

        a._doBoolean(t, e, ClipperLib.ClipType.ctIntersection, n.strictlySimple).forEach((function(t) {

            x.push(t)
        }))
}))
}));
var w = ClipperLib.JS.ExPolygonsToPaths(x),
P = [];
v.forEach((function(t) {

    a._doBoolean(t, w, ClipperLib.ClipType.ctDifference, n.strictlySimple).forEach((function(t) {

        P.push(t)
    }))
}));
var E = [];
b.forEach((function(t) {

    a._doBoolean(t, w, ClipperLib.ClipType.ctDifference, n.strictlySimple).forEach((function(t) {

        E.push(t)
    }))
})), m = (m = (m = m.concat(a._toQualifiedFaces(P, n.scaleUpDown, n.scale))).concat(a._toQualifiedFaces(E, n.scaleUpDown, n.scale))).concat(a._toQualifiedFaces(x, n.scaleUpDown, n.scale))
}
return f = f.concat(m), n.scaleUpDown  &&  (t.forEach((function(t) {

    ClipperLib.JS.ScaleDownPaths(t, n.scale)
})), e.forEach((function(t) {

ClipperLib.JS.ScaleDownPaths(t, n.scale)
}))), f
},
unionFaces: function(t, e, n) {

    if (n = a._fillUpOption(n), !(t  &&  0  ! ==   t.length  ||  e  &&  0  ! ==   e.length)) return [];
    if (0   == =  t.length) return e.map((function(t) {

        return [t[0]]
    }));
if (0   == =  e.length) return t.map((function(t) {

    return [t[0]]
}));
n.scaleUpDown  &&  (t.forEach((function(t) {

    ClipperLib.JS.ScaleUpPaths(t, n.scale)
})), e.forEach((function(t) {

ClipperLib.JS.ScaleUpPaths(t, n.scale)
})));
for (var o = t, r = [], i = 0; i < e.length; i++) {

    for (var s = [], l = e[i], c = 0; c < o.length; c++) {

        var u = o[c],
        h = a._doIntermidiateUnion(u, l, n.strictlySimple);
        h.subject  &&  s.push(h.subject), l = h.clip
    }
o = s, a._doBoolean(l, e[i], ClipperLib.ClipType.ctDifference, n.strictlySimple).length > 0 ? o.push(l) : r.push(l)
}
var p = [];
return n.scaleUpDown  &&  (o.forEach((function(t) {

    ClipperLib.JS.ScaleDownPaths(t, n.scale)
})), r.forEach((function(t) {

ClipperLib.JS.ScaleDownPaths(t, n.scale)
}))), p = (p = p.concat(o)).concat(r), n.scaleUpDown  &&  (t.forEach((function(t) {

ClipperLib.JS.ScaleDownPaths(t, n.scale)
})), e.forEach((function(t) {

ClipperLib.JS.ScaleDownPaths(t, n.scale)
}))), p
},
_doIntermidiateUnion: function(t, e, n) {

    var o = a._doBoolean(t, e, ClipperLib.ClipType.ctUnion, n);
    return 1  ==  o.length ? {

        subject: void 0,
        clip: ClipperLib.JS.ExPolygonsToPaths(o)
    } : {

    subject: t.map((function(t) {

        return t.map((function(t) {

            return new ClipperLib.IntPoint(t.X, t.Y)
        }))
})),
clip: e.map((function(t) {

    return t.map((function(t) {

        return new ClipperLib.IntPoint(t.X, t.Y)
    }))
}))
}
},
subtractFaces: function(t, e, n) {

    if (!(t  &&  0  ! ==   t.length  ||  e  &&  0  ! ==   e.length)) return [];
    if (0   == =  t.length) return e.map((function(t) {

        return [t[0]]
    }));
if (!e  ||  e.length  <=  0) return t;
(n = a._fillUpOption(n)).scaleUpDown  &&  (t.forEach((function(t) {

    ClipperLib.JS.ScaleUpPaths(t, n.scale)
})), e.forEach((function(t) {

ClipperLib.JS.ScaleUpPaths(t, n.scale)
})));
for (var o = [], r = 0; r < t.length; r++) {

    for (var i = [t[r]], s = 0; s < e.length; s++) {

        for (var l = [], c = e[s], u = 0; u < i.length; u++) {

            var h = i[u];
            a._doIntermidiateSubtract(h, c, n.strictlySimple).forEach((function(t) {

                l.push(t)
            }))
    }
i = l
}
i.forEach((function(t) {

    o.push(t)
}))
}
return n.scaleUpDown  &&  (o.forEach((function(t) {

    ClipperLib.JS.ScaleDownPaths(t, n.scale)
})), t.forEach((function(t) {

ClipperLib.JS.ScaleDownPaths(t, n.scale)
})), e.forEach((function(t) {

ClipperLib.JS.ScaleDownPaths(t, n.scale)
}))), o
},
_doIntermidiateSubtract: function(t, e, n) {

    var o = a._doBoolean(t, e, ClipperLib.ClipType.ctDifference, n);
    return a._toQualifiedFaces(o, !1)
},
intersectFaces: function(t, e, n) {

    if (!t  ||  t.length  <=  0  ||  !e  ||  e.length  <=  0) return [];
    (n = a._fillUpOption(n)).scaleUpDown  &&  (t.forEach((function(t) {

        ClipperLib.JS.ScaleUpPaths(t, n.scale)
    })), e.forEach((function(t) {

    ClipperLib.JS.ScaleUpPaths(t, n.scale)
})));
for (var o = [], r = 0; r < t.length; r++) {

    for (var i = [t[r]], s = 0; s < e.length; s++) {

        for (var l = [], c = e[s], u = 0; u < i.length; u++) {

            var h = i[u];
            a._doIntermidiateIntersection(h, c, n.strictlySimple).forEach((function(t) {

                l.push(t)
            }))
    }
i = l
}
i.forEach((function(t) {

    o.push(t)
}))
}
return n.scaleUpDown  &&  (o.forEach((function(t) {

    ClipperLib.JS.ScaleDownPaths(t, n.scale)
})), t.forEach((function(t) {

ClipperLib.JS.ScaleDownPaths(t, n.scale)
})), e.forEach((function(t) {

ClipperLib.JS.ScaleDownPaths(t, n.scale)
}))), o
},
_doIntermidiateIntersection: function(t, e, n) {

    var o = a._doBoolean(t, e, ClipperLib.ClipType.ctIntersection, n);
    return a._toQualifiedFaces(o, !1)
},
unionFace: function(t, e, n) {

    (n = a._fillUpOption(n)).scaleUpDown  &&  (ClipperLib.JS.ScaleUpPaths(t, n.scale), ClipperLib.JS.ScaleUpPaths(e, n.scale));
    var o = a._doBoolean(t, e, ClipperLib.ClipType.ctUnion, n.strictlySimple),
    r = a._toQualifiedFaces(o, n.scaleUpDown, n.scale);
    return n.scaleUpDown  &&  (ClipperLib.JS.ScaleDownPaths(t, n.scale), ClipperLib.JS.ScaleDownPaths(e, n.scale)), r
},
subtractFace: function(t, e, n) {

    (n = a._fillUpOption(n)).scaleUpDown  &&  (ClipperLib.JS.ScaleUpPaths(t, n.scale), ClipperLib.JS.ScaleUpPaths(e, n.scale));
    var o = a._doBoolean(t, e, ClipperLib.ClipType.ctDifference, n.strictlySimple),
    r = a._toQualifiedFaces(o, n.scaleUpDown, n.scale);
    return n.scaleUpDown  &&  (ClipperLib.JS.ScaleDownPaths(t, n.scale), ClipperLib.JS.ScaleDownPaths(e, n.scale)), r
},
intersectFace: function(t, e, n) {

    (n = a._fillUpOption(n)).scaleUpDown  &&  (ClipperLib.JS.ScaleUpPaths(t, n.scale), ClipperLib.JS.ScaleUpPaths(e, n.scale));
    var o = a._doBoolean(t, e, ClipperLib.ClipType.ctIntersection, n.strictlySimple),
    r = a._toQualifiedFaces(o, n.scaleUpDown, n.scale);
    return n.scaleUpDown  &&  (ClipperLib.JS.ScaleDownPaths(t, n.scale), ClipperLib.JS.ScaleDownPaths(e, n.scale)), r
},
_flattenFacesToPaths: function(t) {

    var e = [];
    return t.forEach((function(t) {

        t.forEach((function(t) {

            e.push(t)
        }))
})), e
},
doBoolean: function(t, e, n, o) {

    (o = a._fillUpOption(o)).scaleUpDown  &&  (ClipperLib.JS.ScaleUpPaths(t, o.scale), ClipperLib.JS.ScaleUpPaths(e, o.scale));
    var r = a._doBoolean(t, e, n, o.strictlySimple, o.subjectFillType, o.clipFillType),
    i = a._toQualifiedFaces(r, o.scaleUpDown, o.scale);
    return o.scaleUpDown  &&  (ClipperLib.JS.ScaleDownPaths(t, o.scale), ClipperLib.JS.ScaleDownPaths(e, o.scale)), i
},
_doBoolean: function(t, e, n, o, r, i) {

    void 0   == =  r  &&  (r = ClipperLib.PolyFillType.pftEvenOdd), void 0   == =  i  &&  (i = ClipperLib.PolyFillType.pftEvenOdd);
    var a = new ClipperLib.Clipper;
    a.StrictlySimple = !1  ! ==   o  ||  o;
    var s = new ClipperLib.PolyTree;
    return a.AddPaths(t, ClipperLib.PolyType.ptSubject, !0), a.AddPaths(e, ClipperLib.PolyType.ptClip, !0), a.Execute(n, s, r, i), ClipperLib.JS.PolyTreeToExPolygons(s)
},
doBooleanSimple: function(t, e, n, o, r, i) {

    return a._doBooleanSimple(t, e, n, o, r, i)
},
_doBooleanSimple: function(t, e, n, o, r, i) {

    void 0   == =  r  &&  (r = ClipperLib.PolyFillType.pftEvenOdd), void 0   == =  i  &&  (i = ClipperLib.PolyFillType.pftEvenOdd);
    var a = new ClipperLib.Clipper;
    a.StrictlySimple = !1  ! ==   o  ||  o;
    var s = new ClipperLib.Paths;
    return a.AddPaths(t, ClipperLib.PolyType.ptSubject, !0), a.AddPaths(e, ClipperLib.PolyType.ptClip, !0), a.Execute(n, s, ClipperLib.PolyFillType.pftEvenOdd, ClipperLib.PolyFillType.pftEvenOdd), s
},
_toQualifiedFaces: function(t, e, n) {

    n = n  ||  o.global.CLIPPER_SCALE_FACTOR;
    var r = [];
    return t.forEach((function(t) {

        var n = ClipperLib.JS.ExPolygonsToPaths([t]);
        Math.abs(ClipperLib.JS.AreaOfPolygons(n))  >=  o.global.CLIPPER_MINI_AREA_SCALE  &&  r.push(n), (e  ||  null  ==  e)  &&  ClipperLib.JS.ScaleDownPaths(n, o.global.CLIPPER_SCALE_FACTOR)
    })), r
},
scaleUpPathArray: function(t, e) {

    e = e  ||  o.global.CLIPPER_SCALE_FACTOR;
    for (var n = 0; n < t.length; n++) ClipperLib.JS.ScaleUpPaths(t[n], e)
},
scaleDownPathArray: function(t, e) {

    e = e  ||  o.global.CLIPPER_SCALE_FACTOR;
    for (var n = 0; n < t.length; n++) ClipperLib.JS.ScaleDownPaths(t[n], e)
},
pathContainsPath: function(t, e, n, r) {

    (n = a._fillUpOption(n)).scaleUpDown  &&  (ClipperLib.JS.ScaleUpPaths(t, n.scale), ClipperLib.JS.ScaleUpPaths(e, n.scale));
    var i = !1,
    s = a._doBooleanSimple([e[0]], [t[0]], ClipperLib.ClipType.ctDifference, n.strictlySimple, n.subjectFillType, n.clipFillType);
    if ((i = s.length  <=  0  ||  Math.abs(ClipperLib.JS.AreaOfPolygons(s)) < o.global.CLIPPER_MINI_AREA_SCALE)  &&  r) {

        var l = a._doBooleanSimple([t[0]], [e[0]], ClipperLib.ClipType.ctDifference, n.strictlySimple, n.subjectFillType, n.clipFillType);
        i = Math.abs(ClipperLib.JS.AreaOfPolygons(l))  >=  o.global.CLIPPER_MINI_AREA_SCALE
    }
return n.scaleUpDown  &&  (ClipperLib.JS.ScaleDownPaths(t, n.scale), ClipperLib.JS.ScaleDownPaths(e, n.scale)), i
},
areTheSame3dPath: function(t, e) {

    var n = r.getPlaneFromPolygon(t),
    o = r.getPlaneFromPolygon(e);
    if (!i.isTheSamePlane(n, o)) return !1;
    var s = r.projection2DPaths(n, [t]),
    l = r.projection2DPaths(n, [e]);
    return a.areTheSamePaths(s, l)
},
areTheSamePaths: function(t, e) {

    return a.pathContainsPath(t, e)  &&  a.pathContainsPath(e, t)
},
_getContours: function(t, e) {

    function n(t) {

        var n = new ClipperLib.Clipper;
        n.StrictlySimple = !1  ! ==   e;
        var o = new ClipperLib.PolyTree;
        return n.AddPaths([t[0]], ClipperLib.PolyType.ptSubject, !0), n.AddPaths(t.slice(1), ClipperLib.PolyType.ptClip, !0), n.Execute(ClipperLib.ClipType.ctUnion, o, ClipperLib.PolyFillType.pftEvenOdd, ClipperLib.PolyFillType.pftEvenOdd), o.m_Childs.map((function(t) {

            return t.m_polygon
        }))
}
if (!t  ||  !t.length) return [];
var o = n(t);
return o.length > 1  &&  (o = n(o)), o
},
getContours: function(t, e) {

    if (!t  ||  !t.length) return [];
    void 0  ! ==   e  &&  t.forEach((function(t) {

        ClipperLib.JS.ScaleUpPaths(t, e)
    }));
var n = t.map((function(t) {

    return t[0]
})),
o = a._getContours(n);
return void 0  ! ==   e  &&  (t.forEach((function(t) {

    ClipperLib.JS.ScaleDownPaths(t, e)
})), ClipperLib.JS.ScaleDownPaths(o, e)), o
},
getFacesArea: function(t, e) {

    void 0  ! ==   e  &&  t.forEach((function(t) {

        ClipperLib.JS.ScaleUpPaths(t, e)
    }));
var n = [];
t.forEach((function(t) {

    t.forEach((function(t) {

        n.push(t)
    }))
}));
var o = ClipperLib.JS.AreaOfPolygons(n, e);
return void 0  ! ==   e  &&  t.forEach((function(t) {

    ClipperLib.JS.ScaleDownPaths(t, e)
})), o
},
simplifyPath: function(t, e) {

    (e = a._fillUpOption(e)).scaleUpDown  &&  a.scaleUpPathArray([t], e.scale);
    var n = ClipperLib.Clipper.SimplifyPolygons(t, ClipperLib.PolyFillType.pftEvenOdd),
    o = a._doBoolean(n, [], ClipperLib.ClipType.ctDifference);
    return n = a._toQualifiedFaces(o, e.scaleUpDown), e.scaleUpDown  &&  a.scaleDownPathArray([t], e.scale), n
},
formatSubjectPath: function(t) {

    if (ClipperLib.JS.AreaOfPolygons(t) > 0)
    for (var e = 0; e < t.length; e++) t[e].reverse()
},
hasInterSection: function(t, e, n) {

    n = n  ||  o.global.CLIPPER_SCALE_FACTOR, ClipperLib.JS.ScaleUpPaths(t, n), ClipperLib.JS.ScaleUpPaths(e, n);
    var r = a._doBoolean(t, e, ClipperLib.ClipType.ctIntersection),
    i = a._toQualifiedFaces(r);
    return ClipperLib.JS.ScaleDownPaths(t, n), ClipperLib.JS.ScaleDownPaths(e, n), i.length > 0
},
vertex3dTo2dForClipper: function(t, e) {

    var n = t.clone().applyMatrix4(e),
    r = o.global.CLIPPER_SCALE_FACTOR;
    return n.x = Math.round(n.x * r) / r, n.y = Math.round(n.y * r) / r, n
}
};
t.exports = a
}, function(e, n) {

e.exports = t
}, function(t, e, n) {

"use strict";
var o = n(77),
r = n(5),
i = n(43),
a = n(0),
s = n(7),
l = n(3),
c = n(17),
u = n(22),
h = n(18),
p = n(6),
d = n(16),
f = n(11),
m = f.instance,
g = n(1),
v = n(4),
y = n(23),
b = n(19),
x = n(2),
w = n(56),
P = n(11),
E = (x = n(2), n(114)),
S = n(40),
D = function(t, e, n, o) {

    this.subPaths = [], this.document = e, this.targetNormal = n, this.setId(o), this.customData = {
    }, this.needsRendering = !0, this.isPreviewing = !1, this.isEditing = !1, this.dirty = !1, t  &&  this.addSubPaths(t)
};
D.Class = "PolyPath", D.PolyPathVersion = "0.4", D.migrate = function(t, e) {

    D._migrateTo01(t, e), D._migrateTo02(t, e), D._migrateTo04(t, e), t.PolyPathVersion = D.PolyPathVersion
}, D._migrateTo01 = function(t, e) {

void 0   == =  t.PolyPathVersion  &&  (t.Class = D.Class, t.id = String(D.nextId++), t.PolyPathVersion = "0.1")
}, D._migrateTo02 = function(t, e) {

"0.1"   == =  t.PolyPathVersion  &&  (t.customData  &&  t.customData.points  &&  t.customData.uvs  &&  delete t.customData.points, t.PolyPathVersion = "0.2")
}, D._migrateTo04 = function(t, e) {

if ("0.2"   == =  t.PolyPathVersion  ||  "0.3"   == =  t.PolyPathVersion) {

    if (t.subPaths  &&  t.subPaths.length > 0) {

        var n = t.subPaths[0].indices,
        o = [];
        if (n  &&  n.length > 0  &&  n.forEach((function(t) {

            if (e  &&  e.parentDoc  &&  t < e.parentDoc.vertices.length) {

                var n = e.parentDoc.vertices[t];
                o.push(new r.Vector3(n.x, n.y, n.z))
            }
    })), o.length > 0) {

    var i = v.getPolygonNormal(o);
    i  &&  !g.isParallel(i, new r.Vector3(t.targetNormal[0], t.targetNormal[1], t.targetNormal[2]))  &&  (t.targetNormal = [i.x, i.y, i.z])
}
}
t.PolyPathVersion = "0.4"
}
}, D.migrateTree = function(t, e) {

t  &&  s.classMap[t.Class]  &&  (s.classMap[t.Class].migrate(t, e), t.subPaths.forEach((function(t) {

    s.classMap[t.Class]  &&  s.classMap[t.Class].migrate(t, e)
})))
}, s.registerModel(D.Class, D), D.prototype.generateId = function() {

if (this.id) {

    var t = Number(this.id) + 1;
    t > D.nextId  &&  (D.nextId = t)
} else this.id = String(D.nextId++)
}, D.nextId = D.nextId  ||  1, D.prototype.setId = function(t) {

this.id = t, this.generateId()
}, D.prototype.__defineGetter__("length", (function() {

return this.subPaths.length
})), D.prototype.loopPath = function(t) {

for (var e = this.getIndices(), n = 0; n < e.length; n++) t(e[n], n)
}, D.prototype.getSharedEdgeCount = function(t, e) {

for (var n = this.getIndices(), o = 0; o < n.length; o++) {

    var r = n[o],
    a = new i(r, this),
    s = a.getExtendSegment(t, e)  ||  a.getExtendSegment(e, t);
    if (s) return s
}
}, D.prototype.get = function(t) {

return this.subPaths[t]
}, D.prototype.getIndices = function() {

for (var t = [], e = 0; e < this.length; e++) t.push(this.get(e).indices);
return t
}, D.prototype.setUserDefinedId = function(t) {

if (this.document  &&  t) {

    for (var e = this.document.getRootDocument().getPolyPathes(!0).map((function(t) {

        return t.customData.userDefinedId
    })), n = t, o = 1; e.includes(n);) n = t + "_" + o, o++;
this.customData.userDefinedId = n
} else this.customData.userDefinedId = t
}, D.prototype.segmentPath = function(t, e) {
}, D.prototype.alignWithNormal = function(t, e) {
}, D.prototype.isExtensionLine = function(t, e, n) {

for (var o = void 0, r = 0; r < this.length  &&  !(o = this.get(r).isExtensionLine(this.document, t, e, n)); r++);
return o
}, D.prototype.hasExtendSegmentOnDirection = function(t, e, n) {

for (var o = 0; o < this.length; o++) {

    var r = this.get(o),
    a = new i(r, this).hasExtendSegmentOnDirection(this.document, t, e, n);
    if (a) return a
}
}, D.prototype.get3DPath = function(t) {

for (var e = this.document, n = [], o = 0; o < this.length; o++) {

    var r, i = this.get(o);
    t  &&  t.onlyVisible ? !1  ! ==   this.customData.visible  &&  (r = i.get3DPath(e)) : r = i.get3DPath(e), r  &&  r.length > 0  &&  (r.id = this.id, n.push(r))
}
return n
}, D.prototype.projectTo2dPath = function(t) {

var e = this.document,
n = this.get3DPath(e);
return a.projection2DPaths(t, n, e.coordinateSystem)
}, D.prototype.getReasonablePlane = function() {

var t = this.plane;
if (!t  &&  this.polyPlane  &&  (t = this.polyPlane.plane), t) return (t = t.clone()).normal = t.normal.clone(), g.isNormalSameDirection(t.normal, this.targetNormal)  ||  t.negate(), this._needReverseProjectionPlane()  &&  t.negate(), t
}, D.prototype.reTriangulate = function(t, e) {

t = t  ||  this.plane, e = e  ||  this.targetNormal;
var n = this.document,
o = this.get3DPath(n);
this.triangulate(n, t, o, e)
}, D.prototype.triangulate = function(t, e, n, i) {

var a = this,
s = [];
this.tris = s, this.targetNormal = i.clone();
var l = [],
c = h.worldToPlaneLocalMatrix(e),
p = {
},
d = n.map((function(t, e) {

    return t.map((function(t, n) {

        var o = t.clone().applyMatrix4(c),
        r = e + "/" + n;
        return p[r] = t, o.index = t.index, o.uuid = r, o.pathInfo = {

            pathIndex: e,
            vertexIndex: n
        }, l.push(o), o
}))
})),
f = new u(l, u.DimensionType.D_2D),
m = [];
try {

    m = this.getShapes(d)
} catch (t) {

m = []
}
var g = new r.Matrix4;
g.getInverse(c);
for (var v = {
}, y = (new r.Matrix4).getInverse(c), b = function(e, l) {

P = m[e].outer, S = m[e].holes, D = [], k = [];
var c = [];
P.forEach((function(t) {

    var e = [t.X, t.Y];
    e.index = t.index, e.uuid = t.uuid, D.push(e), c.push(t.X, t.Y)
})), S.forEach((function(t) {

var e = [];
t.forEach((function(t) {

    var n = [t.X, t.Y];
    n.index = t.index, n.uuid = t.uuid, e.push([t.X, t.Y])
})), k.push(e)
}));
var u = [];
try {

    if (k  &&  k.length) u = o.polygon.triangulate(D, k);
    else
    for (var h = E(c, null, 2), d = h.length, b = 0; b + 2 < d; b  +=  3) u.push([D[h[b]], D[h[b + 1]], D[h[b + 2]]])
} catch (t) {

u = []
}
u.forEach((function(e) {

    var o = p[e[0].uuid];
    null  ==  o  &&  (o = new r.Vector3(e[0][0], e[0][1], 0).applyMatrix4(y));
    var a = p[e[1].uuid];
    null  ==  a  &&  (a = new r.Vector3(e[1][0], e[1][1], 0).applyMatrix4(y));
    var l = p[e[2].uuid];
    null  ==  l  &&  (l = new r.Vector3(e[2][0], e[2][1], 0).applyMatrix4(y));
    var c = t.verticeMap.vertices,
    u = void 0,
    h = void 0,
    d = void 0;
    if (c  &&  c.includes(o)  &&  null  !=  o.index ? u = o.index : o  &&  (u = t.verticeMap.contains(o)), c  &&  c.includes(a)  &&  null  !=  a.index ? h = a.index : a  &&  (h = t.verticeMap.contains(a)), c  &&  c.includes(l)  &&  null  !=  l.index ? d = l.index : l  &&  (d = t.verticeMap.contains(l)), null  ==  u  ||  null  ==  h  ||  null  ==  d) {

        // Class: m
var m = function(e) {

            for (var o = [], i = 0, a = e.length; i < a; i++) {

                var s = new r.Vector3(e[i][0], e[i][1], 0),
                l = e[i][0] + ", " + e[i][1],
                c = v[l];
                if (c  ||  (c = f.nearestVertex(s), v[l] = c), c) {

                    var u = c.pathInfo;
                    o.push(n[u.pathIndex][u.vertexIndex])
                } else {

                var h = s.clone().applyMatrix4(g);
                t.verticeMap.put(h), o.push(h)
            }
    }
return o
}(e);
o = m[0], a = m[1], l = m[2], u = t.verticeMap.contains(o), h = t.verticeMap.contains(a), d = t.verticeMap.contains(l)
}
var b = (new r.Vector3).subVectors(a, o),
x = (new r.Vector3).subVectors(l, a),
w = b.cross(x).normalize().dot(i.normalize()) < 0;
null  !=  u  &&  null  !=  h  &&  null  !=  d  &&  (w ? s.push([d, h, u]) : s.push([u, h, d]))
}), a)
}, x = 0, w = m.length; x < w; ++x) {

var P, S, D, k;
b(x)
}
v = {
}, this.needsRendering = !0
}, D.prototype.getShapes = function(t) {

var e = [],
n = {

    outer: [],
    holes: []
};
return t  &&  t.length ? (n.outer = t[0], n.holes = t.slice(1)  ||  [], e.push(n), e) : e
}, D.prototype.addSubPaths = function(t) {

for (var e = 0; e < t.length; e++) this.subPaths.push(new i(t[e], this))
}, D.prototype.isTheSamePath = function(t, e) {

if (this  ==  t) return !0;
if (this.length  ==  t.length) {

    var n = this.get(0),
    o = t.get(0);
    if (n.loopLength  ! ==   o.loopLength  ||  !a.isTheSampePolygon(n, o, e)) return !1;
    for (var r = 1; r < this.length; r++) {

        for (var i = !1, s = 1; s < this.length; s++)
        if (this.get(r).loopLength  ==  t.get(s).loopLength  &&  a.isTheSampePolygon(this.get(r), t.get(s), e)) {

            i = !0;
            break
        }
    if (!i) return !1
}
return !0
}
return !1
}, D.prototype.getRelativeIndices = function(t) {

for (var e = this, n = void 0, o = 0; o < this.length; o++) {

    var r = this.get(o);
    if (r.containIndices(t)) {

        n = r;
        break
    }
}
if (n) {

    for (var i = -1, a = 0; a < this.length; a++)
    if (n  ==  this.get(a)) {

        i = a;
        break
    }
var s = n.getRelativeIndices(t);
return {

    indices: s,
    subPathIndex: i,
    indicesAppendSubPath: s.map((function(t) {

        return (e.customData.userDefinedId  ||  e.id) + "$" + i + "$" + t
    }))
}
}
return {

    indices: [],
    indicesAppendSubPath: [],
    subPathIndex: -1
}
}, D.prototype.getPathIndexInDocument = function() {

for (var t = -1, e = 0; e < this.document.polyPlanes.length; e++)
for (var n = this.document.polyPlanes[e], o = 0; o < n.length; o++) {

    var r = n.get(o);
    if (r.isSmoothFace()  ||  t++, r   == =  this) return t
}
return -1
}, D.prototype.show = function(t) {

this.customData.visible = !!t, this.needsRendering = !0
}, D.prototype.getGraphicsPath = function() {

var t = this.id,
e = this.document,
n = void 0;
return e  &&  (n = e.getRootDocument()), !this.customData  ||  !this.customData.userDefinedId  ||  n  &&  n.editor  ||  (t = (t = this.customData.userDefinedId).split("/").join("_")), e  &&  (t = e.getGraphicsPath() + "/" + t), t
}, D.prototype.getGraphicsData = function(t, e, n) {

if (this.document) return this.isSmoothFace() ? this._getSmoothGraphicsData(t, e) : this._getGraphicsData(t, e, n)
}, D.prototype.setCurrentMaterialAsDefault = function() {

this.customData  &&  this.customData.fpMaterialData  &&  (this.customData.defaultFpMaterialData = Object.assign({
}, this.customData.fpMaterialData))
}, D.prototype.isCurrentMaterialDefault = function() {

if (this.customData) {

    if (!this.customData.fpMaterialData  &&  this.customData.defaultFpMaterialData  ||  this.customData.fpMaterialData  &&  !this.customData.defaultFpMaterialData) return !1;
    if (this.customData.fpMaterialData  &&  this.customData.defaultFpMaterialData) return this.customData.fpMaterialData.color  ==  this.customData.defaultFpMaterialData.color  &&  this.customData.fpMaterialData.seekId  ==  this.customData.defaultFpMaterialData.seekId  &&  this.customData.fpMaterialData.textureUrl  ==  this.customData.defaultFpMaterialData.textureUrl  &&  this.customData.fpMaterialData.textureURI  ==  this.customData.defaultFpMaterialData.textureURI
}
return !0
}, D.prototype._getGraphicsData = function(t, e, n) {

if (this.document  &&  this.polyPlane  &&  this.polyPlane.plane) {

    for (var o = [], i = new Map, a = new Map, s = this.getIndices(), l = s.length, c = 0, u = 0; u < l; u++)
    for (var h = s[u], p = h.length, f = 0; f < p; f++) {

        var m = h[f];
        if (null  ==  i.get(m)) {

            var g = this.document.vertices[m];
            o.push(g), c = o.length, i.set(m, c - 1), a.set(c - 1, m)
        }
}
if (!((c = o.length) < 3)) {

    var y = new Float32Array(3 * c);
    for (u = 0; u < c; u++) y[3 * u] = o[u].x, y[3 * u + 1] = o[u].y, y[3 * u + 2] = o[u].z;
    var b = this.getGraphicsPath(),
    x = void 0,
    w = void 0;
    if (!1  ! ==   this.customData.visible) {

        if (this.checkNormal(), e) {

            var P = this.tris,
            E = P.length,
            S = new Uint32Array(3 * E);
            for (u = 0; u < E; u++) S[3 * u] = i.get(P[u][0]), S[3 * u + 1] = i.get(P[u][1]), S[3 * u + 2] = i.get(P[u][2]);
            var D = new Float32Array(2 * c),
            k = this.customData.uvs;
            if (k) {

                var M = k.length;
                for (u = 0; u < M; ++u) {

                    var _ = k[u];
                    D[2 * u] = _.x, D[2 * u + 1] = _.y
                }
        } else {

        var C = void 0;
        if (this.customData.floor) {

            var I = v.getPolygonBoundingBox(o).lefttop;
            C = new r.Vector3(I.x, I.y, 0)
        }
    var N = this.customData.floor ? this.getUVLocalXY({

        floor: this.customData.floor,
        uvBasePoint: C
    }) : this.getUVLocalXY();
for (u = 0; u < c; ++u) g = o[u], _ = this.getUVValue(g, N), D[2 * u] = _.x, D[2 * u + 1] = _.y
}
this.normalizeUVArray(D);
var T = new Float32Array(3 * c),
R = this.targetNormal;
for (u = 0; u < c; u++) T[3 * u] = R.x, T[3 * u + 1] = R.y, T[3 * u + 2] = R.z;
var L = new r.BufferGeometry;
L.addAttribute("position", new r.BufferAttribute(y, 3)), L.addAttribute("normal", new r.BufferAttribute(T, 3)), L.setIndex(new r.BufferAttribute(S, 1)), L.addAttribute("uv", new r.BufferAttribute(D, 2)), L.sketchModelData = {

    documentGraphicsIndexMap: i,
    graphicsDocumentIndexMap: a,
    type: d.MeshType.Face
}, x = {

meshKey: b,
geometry: L
}
}
if (n) {

    for (var O = this.subPaths, A = O.length, z = new Uint32Array(function(t, e) {

        for (var n = 0, o = 0; o < e; o++) n  +=  2 * t[o].loopLength;
        return n
    }(O, A)), B = (m = 0, 0); B < A; B++)
for (f = 0; f < O[B].loopLength; f++) z[m++] = i.get(O[B].get(f)), z[m++] = i.get(O[B].get(f + 1));
(G = new r.BufferGeometry).addAttribute("position", new r.BufferAttribute(y.slice(0), 3)), G.setIndex(new r.BufferAttribute(z, 1)), G.sketchModelData = {

    documentGraphicsIndexMap: i,
    graphicsDocumentIndexMap: a,
    type: d.MeshType.Edge
}, w = {

meshKey: b,
geometry: G
}
}
var F = this.getUVLocalXY({

    floor: this.customData.floor
});
if (t) {

    if (x) {

        L.computeBoundingBox();
        var V = L.boundingBox.min.clone();
        this.document.verticeMap.toFixed(V);
        var j = L.boundingBox.max.clone();
        this.document.verticeMap.toFixed(j);
        var H = this.getArea(this.polyPlane.plane, this.document),
        U = {

            type: d.MeshType.Face,
            area: H,
            documentId: this.document.docId,
            isLightband: this.document.isLightbandDocument(),
            isMolding: this.document.isMoldingDocument(),
            isLightSlot: this.document.isLightSlotDocument()
        };
    x = {

        meshKey: b,
        vertexCount: L.attributes.position.count,
        vertexPositions: L.attributes.position.array.slice(0),
        vertexNormals: L.attributes.normal.array.slice(0),
        vertexUVs: L.attributes.uv.array.slice(0),
        indexCount: L.index.count,
        indices: L.index.array.slice(0),
        facePaths: this.get3DPath(),
        needReverseProjectionPlane: this._needReverseProjectionPlane(),
        faceXRay: F.xAxis ? F.xAxis.direction : void 0,
        faceYRay: F.yAxis ? F.yAxis.direction : void 0,
        faceNormal: new r.Vector3(this.targetNormal.x, this.targetNormal.y, this.targetNormal.z).normalize(),
        bounding: [V.x, V.y, V.z, j.x, j.y, j.z],
        customData: this.customData,
        sketchModelData: U
    }
}
if (w) {

    var G;
    (G = w.geometry).computeBoundingBox();
    var W = G.boundingBox.min.clone();
    this.document.verticeMap.toFixed(W);
    var Y = G.boundingBox.max.clone();
    this.document.verticeMap.toFixed(Y), U = {

        type: d.MeshType.Edge,
        documentId: this.document.docId
    }, w = {

    meshKey: b,
    vertexCount: G.attributes.position.count,
    vertexPositions: G.attributes.position.array.slice(0),
    indexCount: G.index.count,
    indices: G.index.array.slice(0),
    bounding: [W.x, W.y, W.z, Y.x, Y.y, Y.z],
    customData: this.customData,
    sketchModelData: U,
    smoothIndices: this.getSmoothIndices(i)
}
}
}
}
return {

    faceData: x,
    edgeData: w
}
}
}
}, D.prototype._getSmoothGraphicsData = function(t, e) {

if (this.document  &&  e  &&  this.isSmoothFace()  &&  !this.leftChain  &&  !1  ! ==   this.customData.visible) {

    for (var n = [], o = [], i = [], a = 0, s = new Map, l = new Map, c = 0, u = this.getSmoothFaceSet(), h = [], p = [], f = void 0, m = !1, g = 0; g < u.length; g++) {

        var v = u[g];
        a  +=  v.getArea(v.polyPlane.plane, v.document);
        var y = v.getUVLocalXY(),
        b = v.getIndices(),
        x = v.customData.smoothEdge,
        w = this.document.vertices[x[0]],
        P = this.document.vertices[x[1]],
        E = m ? this.document.vertices[x[3]] : this.document.vertices[x[2]],
        S = m ? this.document.vertices[x[2]] : this.document.vertices[x[3]];
        if (w  &&  P  &&  E  &&  S)
        if (g  >=  1  &&  h.length > 0  &&  p.length > 0) {

            c  +=  u[g - 1].getSmoothEdgeUVDelta();
            var D = (new r.Vector3).subVectors(h[1], h[0]).normalize().multiplyScalar(P.distanceTo(w)),
            k = (new r.Vector3).subVectors(p[0], p[1]).normalize().multiplyScalar(E.distanceTo(S)),
            M = h[h.length - 1].clone().add(D),
            _ = p[0].clone().add(k);
            h.push(M), p.unshift(_)
        } else {

        var C = (new r.Vector3).subVectors(P, w);
        (new r.Vector3).subVectors(E, S).dot(C) < 0 ? (m = !0, p.push(S, E)) : p.push(E, S), h.push(w, P), f = y
    }
for (var I = !0, N = 0; N < b.length; N++)
for (var T = b[N], R = 0; R < T.length; R++) {

    var L = T[R];
    if (null  ==  s.get(L)) {

        var O = v.document.vertices[L];
        n.push(O), s.set(L, n.length - 1), l.set(n.length - 1, L), (A = v.getUVValue(O, y)).x  +=  c, o.push(A), I = !1
    }
}
if (I  &&  void 0   == =  v.rightChain  &&  g   == =  u.length - 1)
for (N = 0; N < b.length; N++)
for (T = b[N], R = 0; R < T.length; R++) {

    var A;
    L = T[R], O = v.document.vertices[L], n.push(O), (A = v.getUVValue(O, y)).x  +=  c, o.push(A), s.set(L, n.length - 1), l.set(n.length - 1, L)
}
for (var z = v.tris, B = 0; B < z.length; B++) {

    var F = s.get(z[B][0]),
    V = s.get(z[B][1]),
    j = s.get(z[B][2]);
    i.push(F), i.push(V), i.push(j)
}
}
var H = h.concat(p),
U = this.getGraphicsPath(),
G = new Float32Array(3 * n.length);
for (g = 0; g < n.length; g++) G[3 * g] = n[g].x, G[3 * g + 1] = n[g].y, G[3 * g + 2] = n[g].z;
var W = new Float32Array(2 * o.length);
for (g = 0; g < o.length; g++) W[2 * g] = o[g].x, W[2 * g + 1] = o[g].y;
this.normalizeUVArray(W);
var Y = new r.BufferGeometry;
Y.addAttribute("position", new r.BufferAttribute(G, 3));
var J = new Uint32Array(i);
Y.setIndex(new r.BufferAttribute(J, 1)), Y.addAttribute("uv", new r.BufferAttribute(W, 2)), Y.computeVertexNormals(), Y.sketchModelData = {

    documentGraphicsIndexMap: s,
    graphicsDocumentIndexMap: l,
    type: d.MeshType.Face
};
var X = {

    meshKey: U,
    geometry: Y
};
if (t) {

    Y.computeBoundingBox();
    var q = Y.boundingBox.min.clone();
    this.document.verticeMap.toFixed(q);
    var Z = Y.boundingBox.max.clone();
    this.document.verticeMap.toFixed(Z);
    var K = {

        type: d.MeshType.Face,
        area: a,
        documentId: this.document.docId
    };
X = {

    meshKey: U,
    smoothMeshKeys: u.map((function(t) {

        return t.getGraphicsPath()
    })),
vertexCount: Y.attributes.position.count,
vertexPositions: Y.attributes.position.array.slice(0),
vertexNormals: Y.attributes.normal.array.slice(0),
vertexUVs: Y.attributes.uv.array.slice(0),
indexCount: Y.index.count,
indices: Y.index.array.slice(0),
bounding: [q.x, q.y, q.z, Z.x, Z.y, Z.z],
customData: this.customData,
facePaths: [H],
faceXRay: f  &&  f.xAxis ? f.xAxis.direction : void 0,
faceYRay: f  &&  f.yAxis ? f.yAxis.direction : void 0,
faceNormal: new r.Vector3(this.targetNormal.x, this.targetNormal.y, this.targetNormal.z).normalize(),
sketchModelData: K
}
}
return {

    faceData: X
}
}
}, D.prototype.getSmoothFaceSet = function() {

if (this.isSmoothFace()) {

    var t = [];
    t.push(this);
    for (var e = this.leftChain; e  &&  e  !=  this;) t.splice(0, 0, e), e = e.leftChain;
    for (var n = this.rightChain; n  &&  n  !=  this;) t.push(n), n = n.rightChain;
    return t
}
}, D.prototype.checkNormal = function() {

var t = this.get3DPath();
if (t  &&  !(t.length < 0)) {

    var e = v.getPlaneFromPolygon(t[0]);
    if (e) {

        var n = e.normal;
        g.isNormalParallel(this.targetNormal.normalize(), n.normalize(), 100 * x.global.VECTOR_EQUAL_TOLERANCE)  ||  (this.targetNormal = n.normalize(), this.reTriangulate())
    }
}
}, D.prototype.needUseBasicMaterial = function() {

var t = w.getMeshMaterialData(this);
return !(!this.document.meshDisplaySettings.showMaterial  ||  !t)
}, D.prototype.createMixPaintMesh = function(t) {

var e = this;
if (!this.customData.paintFaceData  ||  !this.customData.paintFaceData.length) return [];
this._mixGraphicPaths = [];
var n = this.get3DPath()[0],
o = h.worldToPlaneLocalMatrix(this.polyPlane.plane),
i = n.map((function(t) {

    return b.vertex3dTo2dForClipper(new r.Vector3(t.x, t.y, t.z), o)
})),
s = void 0,
l = this.customData.paintFaceData[0];
if (l.customData  &&  l.customData.holePaths) {

    var c = l.customData.holePaths;
    s = c.map((function(t) {

        return t.map((function(t) {

            return b.vertex3dTo2dForClipper(new r.Vector3(t.x, t.y, t.z), o)
        }))
}))
}
var u = new Map,
p = this.customData.paintFaceData.map((function(t) {

    u.set(t.name, t);
    var e = t.paths.map((function(t) {

        return t.map((function(t) {

            return b.vertex3dTo2dForClipper(new r.Vector3(t.x, t.y, t.z), o)
        }))
}));
return e.name = t.name, e
})),
f = p;
if (s  &&  s.length  &&  (f = p.map((function(t, n) {

    var o = b.subtractFaces([t], [s]);
    if (o  &&  o.length  &&  o[0]) return o[0].name = e.customData.paintFaceData[n].name, o[0]
})))  &&  f.length  &&  (p = [], f.forEach((function(t) {

t  &&  p.push(t)
}))), !p.length) return [];
var g = [],
v = function(t) {

    for (var e = {

        outer: void 0,
        holes: []
    }, n = 0; n < t.length; n++) 0   == =  n ? e.outer = t[n] : e.holes.push(t[n]);
e.background = t.background, e.name = t.name, t.xDirection  &&  (e.xDirection = t.xDirection), t.uvBasePoint  &&  (e.uvBasePoint = t.uvBasePoint), g.push(e)
};
b.subtractFaces([
    [i]
], p).forEach((function(t) {

t.background = !0, v(t)
}));
for (var y = [], x = function(t) {

    if (t   == =  p.length - 1) return y.push(p[t][0]), "continue";
    var n = void 0,
    o = (n = p[t].name  &&  u.has(p[t].name) ? u.get(p[t].name) : e.customData.paintFaceData[t]).customData.uvBasePoint  ||  n.paths[0][0],
    r = b.subtractFace(p[t], y);
    if (!r) return "continue";
    r.forEach((function(e, r) {

        e.background = !1, e.xDirection = n.customData.xDirection, e.uvBasePoint = o, e.name = p[t].name, e.forEach((function(t) {

            y.push(t)
        })), v(e)
}))
}, P = p.length - 1; P  >=  0; P--) x(P);
var E = p[p.length - 1],
S = void 0;
S = E.name  &&  u.has(E.name) ? u.get(E.name) : this.customData.paintFaceData[p.length - 1];
var D = E[0].map((function(t) {

    return {

        X: t.x,
        Y: t.y
    }
}));
g.push({

    outer: D,
    holes: [],
    uvBasePoint: S.customData.uvBasePoint  ||  S.paths[0][0],
    xDirection: S.customData.xDirection,
    name: E.name
});
var k = (new r.Matrix4).getInverse(o),
M = [],
_ = this.customData.floor;
g.forEach((function(t) {

    var n = t.background  &&  !_ ? void 0 : {

        uvBasePoint: t.uvBasePoint,
        xDirection: t.xDirection
    },
o = e._createPaintBufferGeometry([t], e.targetNormal, k, n);
o  &&  M.push(o)
}));
var C = [],
I = void 0,
N = void 0,
T = M[0].background;
return M.forEach((function(n, o) {

    var i = void 0,
    s = void 0;
    s = T ? 0   == =  o ? e.customData : u.has(n.paintName) ? u.get(n.paintName).customData : e.customData.paintFaceData[o - 1] ? e.customData.paintFaceData[o - 1].customData : e.customData : u.has(n.paintName) ? u.get(n.paintName).customData : e.customData.paintFaceData[o] ? e.customData.paintFaceData[o].customData : e.customData;
    var l = e.getFaceMaterialId(t),
    c = void 0,
    h = void 0;
    I = !1  ! ==   s.visible, N = !1  ! ==   s.overrideVisible, t.showMaterial  &&  (c = s.fpMaterialData), h = c ? {

        useBasicMaterial: !0,
        materialData: c
    } : {

    editor: e.document.getRootDocument().editor,
    showMaterial: t.showMaterial
};
var p = {
};
N  &&  (p.visible = I);
var f = m.getFaceMaterial(l, p, h);
(i = new r.Mesh(n, f)).mixMesh = !0, i.name = e.getGraphicsPath() + "mix" + o, i.xRay = e.polyPlane.xRay, i.plane = e.polyPlane.plane, i.renderOrder = t.faceRenderOrder  ||  a.RENDER_ORDER.COMMON_FACE;
var g = e.document.isBackgroundDocument();
i.priority = t.facePriority  ||  a.RAYCAST_PRIORITY.FOREGROUND_PLANE, i.selectable = !0, i.visible = null  ==  s.visible  ||  s.visible, i.sketchModelData = {

    model: e,
    document: e.document,
    materialId: l,
    isBackgroundObject: g,
    type: d.MeshType.Face
}, c  &&  (c.color = c.color  ||  16777215, h = {

editor: e.document.getRootDocument().editor,
materialData: c
}, w.updateFaceMeshMaterial(i, h, f)), i.mixMesh = !0;
var v = e.getGraphicsPath() + "mix" + o;
e._mixGraphicPaths.push(v), C.push({

    faceMesh: i,
    meshKey: v
})
})), C
}, D.prototype.getMixGraphicPaths = function() {

return this._mixGraphicPaths
}, D.prototype._createPaintBufferGeometry = function(t, e, n, i) {

for (var a = this, s = [], l = [], c = [], u = [], h = function(s, h) {

    var p = t[s].outer,
    d = t[s].holes,
    m = [],
    g = [];
    p.forEach((function(t) {

        m.push([t.X, t.Y])
    })), d.forEach((function(t) {

    var e = [];
    t.forEach((function(t) {

        e.push([t.X, t.Y])
    })), g.push(e)
}));
try {

    var v = o.polygon.triangulate(m, g),
    y = a.getUVLocalXY(i);
    v.forEach((function(t) {

        t.forEach((function(t) {

            var o = new r.Vector3(t[0], t[1], 0).applyMatrix4(n);
            l.push(o.x, o.y, o.z), c.push(e.x, e.y, e.z);
            var i = a.getUVValue(o, y);
            u.push(i.x, i.y)
        }))
}))
} catch (t) {

(f = {

    name: "webcad.log",
    action: "onError",
    data: {

        msg: "Error happened in polypath/_createPaintBufferGeometry: ",
        stack: t.stack
    }
}).webCADDocId = "", S.postMessage(f)
}
}, p = 0, d = t.length; p < d; p++) {

var f;
h(p)
}
for (var m = 0, g = l.length; m < g / 3; m++) s.push(m);
var v = new r.BufferGeometry;
return this.normalizeUVArray(u), v.addAttribute("position", new r.Float32BufferAttribute(l, 3)), v.addAttribute("normal", new r.Float32BufferAttribute(c, 3)), v.addAttribute("uv", new r.Float32BufferAttribute(u, 2)), v.setIndex(new r.Uint32BufferAttribute(s, 1)), v.background = !(!t  ||  !t.length)  &&  t[0].background, v.paintName = t  &&  t.length ? t[0].name : void 0, v
}, D.prototype.createMesh = function(t) {

if (t.visible  &&  (t.showBackground  ||  !this.document.isBackgroundDocument())) {

    var e = this.document  &&  this.document.isLightbandDocument(),
    n = this.getGraphicsData(!1, t.showFace  ||  e, t.showEdge);
    if (n) {

        this.setUpEdgeConnectionMap();
        var o = void 0,
        i = n.faceData ? n.faceData.geometry : void 0,
        s = !1  ! ==   this.customData.visible,
        c = !1  ! ==   this.customData.overrideVisible;
        if (i) {

            var u = this.getFaceMaterialId(t),
            h = void 0;
            if (t.showMaterial  &&  (h = w.getMeshMaterialData(this)), h) var p = {

                useBasicMaterial: !0,
                materialData: h
            };
        else p = {

            editor: this.document.getRootDocument().editor,
            showMaterial: t.showMaterial
        };
    var f = {
    };
c  &&  (f.visible = s);
var g = m.getFaceMaterial(u, f, p);
(o = new r.Mesh(i, g)).name = this.getGraphicsPath(), o.xRay = this.polyPlane.xRay, o.plane = this.polyPlane.plane, o.modelId = this.id, o.renderOrder = t.faceRenderOrder  ||  a.RENDER_ORDER.COMMON_FACE;
var v = this.document.isBackgroundDocument();
o.priority = t.facePriority  ||  a.RAYCAST_PRIORITY.FOREGROUND_PLANE, o.selectable = !0, o.isPreviewing = this.isPreviewing, o.isEditing = this.isEditing, o.visible = null  ==  this.customData.visible  ||  this.customData.visible, o.sketchModelData = {

    model: this,
    document: this.document,
    materialId: u,
    isBackgroundObject: v,
    graphicsPath: this.getGraphicsPath(),
    type: d.MeshType.Face
}, h  &&  (h.color = h.color  ||  16777215, p = {

editor: this.document.getRootDocument().editor,
materialData: h
}, w.updateFaceMeshMaterial(o, p, g)), this.customData.paintFaceData  &&  this.customData.paintFaceData.length  &&  h  &&  (o.visible = !1)
}
var y = void 0,
b = n.edgeData ? n.edgeData.geometry : void 0;
if (b) {

    var x = this.getLineMaterialId(t);
    if (f = {
    }, c  &&  (f.visible = s), (g = m.getLineMaterial(x, f)) instanceof r.LineDashedMaterial) {

    var E = t.showCeilingReferenceLine  &&  x.includes(P.LineID.DiyCeiling),
    S = t.showOpeningPocket  &&  x.includes(P.LineID.OpeningPocket);
    (E  ||  S)  &&  (y = l.createDashLineMeshFromVertices(b.attributes.position.array, b.index.array, g, b.sketchModelData))
} else y = new r.LineSegments(b, g);
y  &&  (y.name = this.getGraphicsPath(), y.modelId = this.id, y.renderOrder = t.edgeRenderOrder  ||  a.RENDER_ORDER.COMMON_EDGE, v = this.document.isBackgroundDocument(), y.priority = t.edgePriority  ||  a.RAYCAST_PRIORITY.FOREGROUND_EDGE, y.selectable = !0, y.isPreviewing = this.isPreviewing, y.isEditing = this.isEditing, y.visible = null  ==  this.customData.visible  ||  this.customData.visible, y.sketchModelData = {

    model: this,
    document: this.document,
    materialId: x,
    graphicsPath: this.getGraphicsPath(),
    isBackgroundObject: v,
    type: d.MeshType.Edge
})
}
return {

    faceMesh: o,
    edgeMesh: this.customData.isPaintData ? void 0 : y,
    meshKey: this.getGraphicsPath()
}
}
}
}, D.prototype.getUVLocalXY = function(t) {

var e = this.polyPlane.xRay,
n = this.get3DPath(),
o = this._needReverseProjectionPlane() ? this.targetNormal.clone().negate() : this.targetNormal.clone();
e = a.getReasonableXRay(o, n[0]);
var i = !0,
s = this.document.vertices[this.get(0).get(0)],
l = this.getReasonablePlane();
if (l) {

    l.xRay = e;
    var c = this.projectTo2dPath(l),
    u = v.getPolygonBoundingBox(c[0]);
    if (u) {

        var h = new r.Vector3(u.lefttop.x, u.lefttop.y, 0);
        s = a.projection3DPoint(l, h)
    }
}
if (this.customData  &&  this.customData.uvBasePoint) e = this.polyPlane.xRay, i = !1, s = this.customData.uvBasePoint;
else if (this.isSmoothFace()) {

    var p = this.customData.smoothEdge;
    s = this.document.vertices[p[0]], i = !1;
    var d = this.document.vertices[p[1]];
    s  &&  d  &&  (e = (new r.Vector3).subVectors(d, s).normalize())
}
t  &&  t.uvBasePoint  &&  (e = this.polyPlane.xRay, s = t.uvBasePoint, i = !1), t  &&  t.floor  &&  (e = new r.Vector3(1, 0, 0));
var f = o.clone().cross(e).normalize();
i  &&  f.negate(), t  &&  t.floor  &&  (f = new r.Vector3(0, -1, 0));
var m = new r.Ray(s, f);
return this.customData  &&  this.customData.xDirection  &&  (e = this.customData.xDirection), t  &&  t.xDirection  &&  (e = t.xDirection), {

    xAxis: new r.Ray(s, e),
    yAxis: m
}
}, D.prototype.getUVValue = function(t, e) {

e  ||  (e = this.getUVLocalXY());
var n = e.xAxis.directionDistance(t),
o = e.yAxis.directionDistance(t),
r = 1;
switch (this.document  &&  (this.document.unit  ||  this.document.parent  &&  this.document.parent.unit)) {

    case "cm":
    r = .01;
    break;
    case "mm":
    r = .001
}
return {

    x: n * r,
    y: o * r
}
}, D.prototype.normalizeUVArray = function(t) {

if (!(t.length  <=  0  ||  this.customData  &&  (this.customData.uvs  ||  this.customData.uvBasePoint))) {

    var e = t.length / 2;
    if (!this.customData.xDirection) {

        for (var n = t[0], o = 0; o < e; o++) n = Math.min(n, t[2 * o]);
        for (o = 0; o < e; o++) t[2 * o] = t[2 * o]
    }
var r = t[1];
for (o = 0; o < e; o++) r = Math.min(r, t[2 * o + 1]);
for (o = 0; o < e; o++) t[2 * o + 1] = t[2 * o + 1]
}
}, D.prototype._needReverseProjectionPlane = function() {

if (!this.document) return !1;
var t = this.document.getRootDocument();
return t.customData.contentType  &&  t.customData.contentType.includes("ceiling")  &&  g.isNormalSameDirection(this.targetNormal, new r.Vector3(0, 0, -1))
}, D.prototype.getSmoothEdgeUVDelta = function() {

var t = this.customData.smoothEdge,
e = this.getUVLocalXY(),
n = this.document.vertices[t[0]],
o = this.document.vertices[t[1]];
if (n  &&  o) {

    var r = this.getUVValue(this.document.vertices[t[0]], e);
    return this.getUVValue(this.document.vertices[t[1]], e).x - r.x
}
return 0
}, D.mapingToIndices = function(t, e) {

var n = [],
o = t.verticeMap;
if (o) {

    for (var r = 0, i = e.length; r < i; r++) {

        for (var a = e[r], s = [], l = 0, c = a.length; l < c; l++)
        if (o.vertices  &&  o.vertices.includes(a[l])  &&  null  !=  a[l].index) s.push(a[l].index);
        else {

            var u = o.contains(a[l]);
            null  !=  u  &&  s.push(u)
        }
    n.push(s)
}
return n
}
}, D.create = function(t, e, n, o, r) {

t.verticeMap.putArrays(n);
var i = D.mapingToIndices(t, n);
if (function(t) {

    for (var e = t.length, n = 0; n < e; n++) {

        var o = t[n].length;
        t[n][0]  !=  t[n][o - 1]  &&  t[n].push(t[n][0])
    }
}(i), !r  ||  r  &&  !r.noCheckPath)
for (var a = n.length, s = 0; s < a; s++)
if (!v.getPlaneFromPolygon(n[s])) return;
var l = new D(i, t, o);
return l.triangulate(t, e, n, o), l.plane = e, l
}, D.prototype.contains = function(t, e) {

for (var n = 0; n < this.length; n++)
if (this.get(n).containSegments([t, e])) return !0;
return !1
}, D.prototype.getVertexCount = function(t) {

for (var e = 0, n = 0; n < this.length; n++) this.get(n).containIndice(t)  &&  e++;
return e
}, D.prototype.getEdgeCount = function() {

for (var t = 0, e = 0; e < this.length; e++) t  +=  this.get(e).loopLength;
return t
}, D.prototype.getSegmentSubPath = function(t) {

for (var e = 0; e < this.length; e++) {

    var n = this.get(e);
    if (n.containSegments(t)) return n.polyPath = this, n
}
}, D.prototype.getPlaneFromTri = function(t, e) {

var n = t.vertices[e[0]],
o = t.vertices[e[1]],
i = t.vertices[e[2]];
return n  &&  o  &&  i ? (new r.Plane).setFromCoplanarPoints(n, o, i) : void 0
}, D.prototype.getPlaneFromTriangle = function(t) {

for (var e, n = 0; n < this.length; n++) {

    var o = this.tris[n];
    if ((e = this.getPlaneFromTri(t, o))  &&  y.larger(e.normal.lengthSq(), 0)) break
}
return e  &&  y.nearlyEqual(e.normal.lengthSq(), 0)  &&  (e.normal = new r.Vector3(0, 0, 1)), e
}, D.prototype.closePath = function() {

for (var t = 0; t < this.length; t++) this.get(t).closePath();
return this
}, D.prototype.containsOverlapSegment = function(t, e, n) {

for (var o = 0; o < this.length; o++) {

    var r = this.get(o).containsOverlapSegment(t, e, n);
    if (r) return r.polyPath = this, r.subPathIndex = o, r
}
}, D.prototype.getVertexEdges = function(t) {

for (var e = [], n = 0; n < this.length; n++) {

    var o = this.get(n).getVertexEdges(t);
    o  &&  o.length > 0  &&  l.mergeUniqueArray(e, o)
}
return e
}, D.prototype.collectVertexEdgesInfo = function(t) {

for (var e = 0; e < this.length; e++) this.get(e).collectVertexEdgesInfo(t)
}, D.prototype.insert = function(t, e, n) {

for (var o = 0; o < this.length; o++)
if (this.get(o).insert(t, e, n)) return !0;
return !1
}, D.prototype.insertPoint = function(t, e) {

for (var n = 0; n < this.length; n++) this.get(n).insertPoint(t, e)
}, D.prototype.removeIdleInnerPoint = function(t, e, n) {

if (!n  ||  !n.updateDirtyOnly  ||  this.dirty) {

    for (var o = 0; o < this.length; o++) {

        var r = this.get(o);
        r.removeIdleInnerPoint(t, e), r.length < 3  &&  this.subPaths.splice(o, 1).forEach((function(t) {

            t.removeFromEdgeConnectionMap()
        }))
}
this.reTriangulate(this.plane, this.targetNormal)
}
}, D.prototype.applyReplaceMap = function(t, e) {

for (var n = this, o = !1, r = 0; r < this.length; r++) {

    var i = this.get(r),
    a = i.indices.toString();
    i.applyReplaceMap(t), a  ! ==   i.indices.toString()  &&  (o = !0)
}
if (o) {

    for (r = 0; r < this.tris.length; r++) l.applyReplaceMap(this.tris[r], t);
    n.isSmoothFace()  &&  l.applyReplaceMap(n.customData.smoothEdge, t), this.reTriangulate(this.plane, this.targetNormal)
}
}, D.prototype.findChildSegmentsWithVertex = function(t, e, n) {

for (var o = this.getVertexEdges(t), i = n.vertices[t], a = n.vertices[e], s = 0; s < o.length; s++)
if (o[s]  !=  e) {

    var l = n.vertices[o[s]];
    if (p.isPointInsideLineSegment(a, new r.Line3(i, l))) return o[s]
}
}, D.get3DPath = function(t, e) {

for (var n = [], o = 0; o < e.length; o++) {

    for (var r = [], i = 0; i < e[o].length; i++) r.push(t.vertices[e[o][i]]);
    r.length > 0  &&  n.push(r)
}
return n
}, D.prototype.markSmoothSegmentWithMap = function(t) {

for (var e = 0; e < this.length; e++) this.get(e).markSmoothSegmentWithMap(t)
}, D.prototype.copySmoothMap = function(t) {

for (var e = 0; e < this.length; e++) {

    var n = this.get(e).smoothMap;
    n  &&  n.copyTo  &&  n.copyTo(t)
}
}, D.prototype.markCustomDataSmoothEdge = function(t) {

if (this.isSmoothFace()) {

    this.customData.smoothEdge = [];
    for (var e = [], n = 0; n < this.length; n++) {

        var o = this.get(n);
        e = e.concat(o.indices)
    }
t.forEach(function(t) {

    e.includes(t)  &&  this.customData.smoothEdge.push(t)
}.bind(this))
}
}, D.prototype.validate = function() {

for (var t = 0; t < this.length; t++) 0  ==  this.get(t).validate(this.document)  &&  (this.subPaths.splice(t, 1).forEach((function(t) {

    t.removeFromEdgeConnectionMap()
})), t--);
return this.plane  &&  this.document  &&  this.getArea(this.plane, this.document) > x.global.MAX_POLYPATH_AREA  &&  (this.removeFromEdgeConnectionMap(), this.subPaths = []), this.length > 0
}, D.prototype.cleanUp = function(t) {

if (t  &&  t.updateDirtyOnly  &&  !this.dirty) return !1;
this.validate(), this.removeOverlappingEdges();
for (var e = 0; e < this.length; e++) 0  ==  this.get(e).length  &&  (this.subPaths.splice(e, 1).forEach((function(t) {

    t.removeFromEdgeConnectionMap()
})), e--);
return !0
}, D.prototype.clearDirtyFlags = function() {

this.dirty = !1
}, D.prototype.removeOverlappingEdges = function(t) {

if ((!t  ||  !t.updateDirtyOnly  ||  this.dirty)  &&  this.length > 1)
for (var e = this.get(0), n = 1; n < this.length; n++)
for (var o = this.get(n), r = 0; r < o.loopLength; r++) {

    var i = [o.get(r), o.get(r + 1)];
    if (e.containSegments(i)) {

        D.removeOverlappingEdge(this, e, o, i);
        break
    }
}
}, D.prototype.getAllUsedIndex = function(t) {

t = t  ||  {
};
for (var e = 0; e < this.length; e++)
for (var n = this.get(e), o = 0; o < n.loopLength; o++) t[n.get(o)] = n.get(o);
return t
}, D.prototype.isSnappingPlane = function(t) {

return this.customData  &&  this.customData.isSnappingPlane
}, D.prototype.getFaceMaterialId = function(t) {

var e = "";
return this.customData  &&  this.customData.faceMaterialId ? e = this.customData.faceMaterialId : this.isSnappingPlane()  &&  t.showAttachFaceColor  &&  (e = f.FaceID.AttachFace), this.isPreviewing  &&  (e = f.FaceID.Preview), (this.document.isBackgroundDocument() ? f.FaceID.Background : f.FaceID.Foreground) + e
}, D.prototype.getLineMaterialId = function(t) {

var e = "";
return this.document  &&  this.document.isLightSlotDocument()  &&  (e = "#lightslot"), this.customData  &&  this.customData.lineMaterialId  &&  (e = this.customData.lineMaterialId), this.isPreviewing  &&  (e = f.LineID.Preview), (this.document.isBackgroundDocument() ? f.LineID.Background : f.LineID.Foreground) + e
}, D.getPlane = function(t) {

return a.getPlane(t)
}, D.prototype.fromJSON = function(t, e) {

D.migrate(t, e), this.subPaths.forEach((function(t) {

    t.destroy()
})), e.parent  &&  (this.polyPlane = e.parent), this.subPaths = [];
for (var n = t.subPaths, o = 0; o < n.length; o++) {

    e.parent = this;
    var a = s.loadModel(i.Class, n[o], e);
    a.polyPath = this, a.setUpEdgeConnectionMap(), this.subPaths.push(a)
}
var l = [];
return t.tris.forEach((function(t) {

    l.push(t.slice())
})), this.targetNormal = new r.Vector3(t.targetNormal[0], t.targetNormal[1], t.targetNormal[2]), this.tris = l, this.customData = t.customData  ||  {
}, this.setId(t.id), this.segments = t.segments, this.leftChainId = t.leftChainId, this.rightChainId = t.rightChainId, this
}, D.prototype.toJSON = function(t) {

for (var e = this, n = [], o = 0; o < e.subPaths.length; o++) n.push(e.subPaths[o].toJSON());
var r = [e.targetNormal.x, e.targetNormal.y, e.targetNormal.z],
i = void 0;
e.customData  &&  (i = Object.assign({
}, e.customData));
var a = [];
return e.tris.forEach((function(t) {

    a.push(t.slice())
})), {

Class: D.Class,
PolyPathVersion: D.PolyPathVersion,
subPaths: n,
targetNormal: r,
tris: a,
customData: i,
id: e.id,
segments: e.segments,
leftChainId: this.leftChain ? this.leftChain.id : void 0,
rightChainId: this.rightChain ? this.rightChain.id : void 0
}
}, D.prototype.isSmoothFace = function() {

return !!(this.customData  &&  1  ==  this.customData.isSmoothFace  &&  this.customData.smoothEdge  &&  this.customData.smoothEdge.length > 0)
}, D.prototype.getSmoothSubPath = function(t, e) {

for (var n = void 0, o = 0; o < this.length; o++)
if (this.get(o).isSmoothSegment(t, e)) {

    n = this.get(o);
    break
}
return n
}, D.prototype.destroy = function() {

for (var t = 0; t < this.length; t++) this.get(t).destroy();
this.polyPlane = void 0, this.document = void 0
}, D.prototype.getArea = function(t, e) {

t = t  ||  this.plane, e = e  ||  this.document;
for (var n = this.projectTo2dPath(t), o = 0, r = 0; r < n.length; ++r) o  +=  a.areaOfPath2d([n[r]]);
return o
}, D.removeOverlappingEdge = function(t, e, n, o) {

var r = o[0],
i = o[1],
a = n.getIndicePostion(r),
s = [];
if (null  !=  a)
if (n.get(a - 1)  ==  i)
for (var l = 1; s.length < n.length  &&  ((c = n.get(a + l))  !=  r  &&  c  !=  i);) s.push(c), l++;
else if (n.get(a + 1)  ==  i)
for (l = 1; s.length < n.length;) {

    var c;
    if ((c = n.get(a - l))  ==  r  ||  c  ==  i) break;
    s.push(c), l++
} else console.error("Wrong Input. hole should contains edge", n.indices, o);
var u = e.getIndicePostion(r),
h = e.getIndicePostion(i);
if (null  ==  u  ||  null  ==  h) console.error("Wrong Input. solid should contains edge", e.indices, o);
else if (u < h)
for (l = 0; l < s.length;) e.indices.splice(u + l + 1, 0, s[l]), l++;
else
for (s.reverse(), l = 0; l < s.length;) e.indices.splice(h + l + 1, 0, s[l]), l++;
for (var p = 0; p < t.length; p++)
if (t.get(p)  ==  n) {

    t.subPaths.splice(p, 1).forEach((function(t) {

        t.removeFromEdgeConnectionMap()
    }));
break
}
t.reTriangulate()
}, D.prototype.decoupleSelfInteraction = function() {

for (var t = [], e = 0; e < this.length; e++) {

    var n = this.get(e).decoupleSelfInteraction();
    t.push(n)
}
var o = [];
for (e = 0; e < t[0].length; e++) {

    var r = new D([t[0][e]], this.document, this.targetNormal);
    r.path2d = r.get3DPath(), o.push(r)
}
for (e = 1; e < this.length; e++)
for (var i = 0; i < t[e].length; i++)
for (var s = new D(t[e][i], this.document, this.targetNormal).get3DPath(), l = 0; l < o.length; l++)
if (a.pathContainsPath(o[l].path2d, s, c.SCALE_FACTOR)) {

    o[l].addSubPaths([t[e][i]]);
    break
}
return o
}, D.prototype.isAllPointsOnPlane = function(t) {

for (var e = _.uniq(_.flatten(this.get3DPath())), n = 0; n < e.length; n++) {

    var o = e[n];
    if (!a.isPointOnPlane(t, o)) return !1
}
return !0
}, D.prototype.getBoundingCenter = function() {

var t = this.get3DPath();
if (!(t.length < 1  ||  t[0].length < 1)) {

    for (var e = t[0][0].clone(), n = t[0][0].clone(), o = 1; o < t[0].length; o++) {

        var i = t[0][o];
        e.min(i), n.max(i)
    }
var a = (new r.Vector3).addVectors(e, n).multiplyScalar(.5);
return this.document.verticeMap.toFixed(a), a
}
}, D.prototype.validateTargetNormal = function() {

var t = this.getBoundingCenter();
if (t) {

    var e = this.get3DPath()[0][1].clone().add(t).multiplyScalar(.5),
    n = this.intersectionCountsWithOthers(this.targetNormal, t),
    o = this.intersectionCountsWithOthers(this.targetNormal.clone().negate(), t),
    r = this.intersectionCountsWithOthers(this.targetNormal, e),
    i = this.intersectionCountsWithOthers(this.targetNormal.clone().negate(), e);
    n % 2  !=  0  &&  r % 2  !=  0  &&  o % 2  ==  0  &&  i % 2  ==  0  &&  (this.targetNormal.negate(), this.reTriangulate(this.plane, this.targetNormal))
}
}, D.prototype.intersectionCountsWithOthers = function(t, e) {

for (var n = this, o = this.projectTo2dPath(this.polyPlane.plane), i = this.get3DPath()[0][0], s = 0, l = new r.Ray(function t(e) {

    var r = a.projection2DPaths(n.polyPlane.plane, [
        [e]
    ], n.document.coordinateSystem);
return a.pathContainsPath(o, r, c.SCALE_FACTOR) ? e : t(i.clone().add(e).multiplyScalar(.5))
}(e), t.clone().normalize()), u = 0; u < this.document.polyPlanes.length; u++) {

var h = this.document.polyPlanes[u];
if (!a.isTheSamePlane(h.plane, this.plane)) {

    var p = !1,
    d = l.intersectPlane(h.plane);
    if (d)
    for (var f = 0; f < h.length; f++) {

        var m = h.get(f).projectTo2dPath(h.plane),
        g = a.projection2DPaths(h.plane, [
            [d]
        ], this.document.coordinateSystem);
    if (d  &&  a.pathContainsPath(m, g, c.SCALE_FACTOR)  &&  (p = !0), p) {

        s++;
        break
    }
}
}
}
return s
}, D.prototype.removeFromEdgeConnectionMap = function() {

this.subPaths.forEach((function(t) {

    t.removeFromEdgeConnectionMap()
}))
}, D.prototype.setUpEdgeConnectionMap = function() {

this.subPaths.forEach((function(t) {

    t.setUpEdgeConnectionMap()
}))
}, D.prototype.lineIntersectionPoints = function(t, e) {

var n = this.get3DPath();
if (!(n.length < 1)) {

    for (var o = [], r = n[0], i = 0; i < r.length - 1; i++) {

        var s = r[i],
        l = r[i + 1],
        c = a.lineIntersectionPoint(t, e, s, l, !0);
        c  &&  o.push(c)
    }
return o
}
}, D.prototype.getCircleCenters = function() {

for (var t = [], e = 0; e < this.length; e++) {

    var n = this.get(e).getCircleCenter(this.document);
    n  &&  t.push(n)
}
return t
}, D.prototype.getSmoothPaths = function() {

this.document;
for (var t = [], e = 0; e < this.length; e++) {

    var n = this.get(e).getSmoothPaths(this.document);
    t = t.concat(n)
}
return t
}, D.prototype.getSmoothIndices = function(t) {

for (var e = [], n = 0; n < this.length; n++) {

    var o = this.get(n),
    r = o.getSmoothIndices(this.document);
    r.map((function(t) {

        t.data = t.data.map((function(t) {

            return o.indices[t]
        }))
})), e = e.concat(r)
}
return t  &&  e.map((function(e) {

    e.data = e.data.map((function(e) {

        return t.get(e)
    }))
})), e
}, D.prototype.getCustomDataSmoothEdges = function() {

var t = this.document.vertices,
e = [];
return this.isSmoothFace()  &&  this.customData.smoothEdge.forEach((function(n) {

    e.push(t[n])
})), e
}, D.prototype.isPaintDataPath = function() {

return this.customData.isPaintData
}, t.exports = D
}, function(t, e, n) {

"use strict";
var o = n(83),
r = n(2),
i = {

    D_3D: "3D",
    D_2D: "2D"
},
a = function t(e, n) {

    this.kdTree = void 0, this.vertices = e  ||  [], this.dimensionType = n  ||  i.D_3D, this.vertices.length > 0  &&  (this.kdTree = t._createKdTree(this.vertices, this.dimensionType))
};
a.DimensionType = i, a._createKdTree = function(t, e) {

    return e = e  ||  i.D_3D, t.forEach((function(t, e) {

        t.index = e
    })), e   == =  a.DimensionType.D_3D ? o.createFor3dVertices(t.slice()) : o.createFor2dVertices(t.slice())
}, a.prototype.contains = function(t, e) {

if (this.kdTree) {

    if (null  ==  e  &&  (e = r.global.KDTREE_SQ_NEAREST_TOL), void 0  ! ==   t.index  &&  t.index < this.vertices.length  &&  (t   == =  this.vertices[t.index]  ||  o.distance3dSqaure(t, this.vertices[t.index]) < e)) return t.index;
    var n = this.kdTree.nearest(t, 1, e);
    if (!(n.length  <=  0)) return n[0][0].index
}
}, a.prototype.put = function(t) {

var e = this.contains(t);
return void 0  ! ==   e ? (t.index = e, e) : (t.index = this.vertices.length, this.vertices.push(t), this.kdTree ? this.kdTree.insert(t) : this.kdTree = a._createKdTree(this.vertices, this.dimensionType), t.index)
}, a.prototype.remove = function(t) {

var e = this.contains(t);
if (void 0  ! ==   e) {

    this.kdTree.remove(this.vertices[e]), this.vertices.splice(e, 1);
    for (var n = e; n < this.vertices.length; n++) this.vertices[n].index = n
}
}, a.prototype.putArray = function(t, e) {

return !this.kdTree  &&  e  &&  e.fastPut ? (t.forEach(function(t) {

    this.vertices.push(t)
}.bind(this)), this.kdTree = a._createKdTree(this.vertices, this.dimensionType), this.vertices.map((function(t) {

return t.index
}))) : t.map(function(t) {

return this.put(t)
}.bind(this))
}, a.prototype.putArrays = function(t, e) {

return !this.kdTree  &&  e  &&  e.fastPut ? (t.forEach(function(t) {

    t.forEach(function(t) {

        this.vertices.push(t)
    }.bind(this))
}.bind(this)), this.kdTree = a._createKdTree(this.vertices, this.dimensionType), this.vertices.map((function(t) {

return t.index
}))) : t.map(function(t) {

t.map(function(t) {

    return this.put(t)
}.bind(this))
}.bind(this))
}, a.prototype.count = function() {

return this.vertices.length
}, a.prototype.moveVertex = function(t, e) {

var n = this.vertices[t];
this.kdTree.remove(n), n.add(e), this.kdTree.insert(n)
}, a.prototype.toFixed = function(t) {
}, a.prototype.nearestVertex = function(t) {

if (this.kdTree) {

    var e = this.kdTree.nearest(t, 1, r.global.KDTREE_SQ_NEAREST_TOL);
    if (!(e.length  <=  0)) return e[0][0]
}
}, a.prototype.nearestVertices = function(t, e) {

return this.kdTree ? this.kdTree.nearest(t, e, r.global.KDTREE_SQ_NEAREST_TOL).map((function(t) {

    return t[0]
})) : []
}, a.prototype.getVertexData = function(t, e) {

var n = this.nearestVertex(t);
if (n) return n[e]
}, t.exports = a
}, function(t, e, n) {

"use strict";
var o = n(2),
r = {

    nearlyEqual: function(t, e, n) {

        var r = n  ||  o.global.EQUAL_TOLERANCE,
        i = t - e;
        return Math.abs(i)  <=  r
    },
larger: function(t, e, n) {

    return t - e > (n  ||  o.global.EQUAL_TOLERANCE)
},
largerOrEqual: function(t, e, n) {

    var r = n  ||  o.global.EQUAL_TOLERANCE,
    i = t - e;
    return i > r  ||  Math.abs(i)  <=  r
},
smaller: function(t, e, n) {

    return t - e < -(n  ||  o.global.EQUAL_TOLERANCE)
},
smallerOrEqual: function(t, e, n) {

    var r = n  ||  o.global.EQUAL_TOLERANCE,
    i = t - e;
    return i < -r  ||  Math.abs(i)  <=  r
}
};
t.exports = r
}, function(t, e, n) {

"use strict";
var o = n(40),
r = {
};
t.exports = r, r.webCADDocId = "", r.error = function(t) {

    var e = {

        name: "webcad.log",
        action: "onError",
        data: t
    };
e.webCADDocId = r.webCADDocId, o.postMessage(e)
}
}, function(t, e) {

var n = {

    nextId: 0,
    getHash: function(t) {

        return "object"  !=  typeof t  &&  "function"  !=  typeof t ? t : t.hash ? t.hash() : (t.collectionsHash  ||  (t.collectionsHash = "_" + n.nextId++), t.collectionsHash)
    },
arrayHash: function(t) {

    for (var e = "", o = 0; o < t.length; o++) e  +=  n.getHash(t[o]) + "_";
    return e
}
};
t.exports = n
}, function(t, e, n) {

t.exports = n(25), t.exports.HashMap = n(49), t.exports.HashSet = n(62), t.exports.Bins = n(95), t.exports.Fifo = n(96), t.exports.Graph = n(97), t.exports.Heap = n(98), t.exports.List = n(99)
}, function(t, e, n) {

var o = n(20),
r = function() {

    this.enableCompress = !0, this.queue = []
};
t.exports.EventsCompressor = r, r.prototype.compress = function(t, e) {

    if (this.enableCompress)
    if ("EDITOR_MOUSE_MOVE"  !=  t.type().name)
    if (0  !=  this.queue.length) {

        var n = [];
        this.queue.forEach((function(t) {

            var e = t.data("mouseCoord");
            n.push([e.x, e.y, t.timestamp()])
        }));
    var o = new m(d.EDITOR_MOUSE_MOVE);
    o.data("mouse_moves", n), this.queue = [], e(o), e(t)
} else e(t);
else this.queue.push(t);
else e(t)
}, r.prototype.decompress = function(t) {

var e = [];
return t.events.forEach((function(t) {

    "EDITOR_MOUSE_MOVE"  ==  t.name  &&  t.data.mouse_moves ? t.data.mouse_moves.forEach((function(t) {

        e.push({

            name: "EDITOR_MOUSE_MOVE",
            type: "abs_2",
            data: {

                metaKey: !1,
                ctrlKey: !1,
                shiftKey: !1,
                which: 0,
                pageX: 0,
                pageY: 0,
                mouseCoord: {

                    x: t[0],
                    y: t[1]
                }
        },
    element: {
    },
timestamp: t[2]
})
})) : e.push(t)
})), t.events = e, t
};
// Class: i
var i = function() {

    this.guiEvents = []
};
t.exports.RecorderArrayStore = i, i.prototype.addEvent = function(t) {

    this.guiEvents.push(t)
}, i.prototype.getRecording = function(t) {

var e = [];
this.guiEvents.forEach((function(t) {

    e.push(t.serialize())
})), t(null, {

version: 3,
events: e
})
};
// Class: a
var a = function(t) {

    this.endpoint = t.endpoint, this.afc = t.afc, this.version = 1, this.compressor = new r
};
t.exports.RecorderSquidStore = a, a.prototype._store = function(t, e, n, o, r) {

    var i = new Date(n),
    a = i.getFullYear() + "-" + i.getMonth() + "-" + i.getDay() + "T" + i.getHours() + ":" + i.getMinutes() + ":" + i.getSeconds() + "." + i.getMilliseconds(),
    s = [{

            afc: this.afc,
            event_type: "app.command",
            timestamp: a,
            version: this.version,
            session_id: t,
            member_id: e,
            command: o,
            command_data: JSON.stringify(r)
        }];
return $.ajax({

    url: this.endpoint,
    type: "post",
    contentType: "application/json",
    dataType: "json",
    data: JSON.stringify(s)
})
}, a.prototype.addEvent = function(t, e, n) {

var o = this;
o.compressor.compress(n, (function(n) {

    o._store(t, e, n.discriminator, "evt", n.serialize())
}))
}, a.prototype.storeException = function(t, e, n, o) {

var r = {

    message: n,
    error: {

        message: o.message,
        stack: o.stack,
        type: o.type
    }
};
this._store(t, e, Date.now(), "err", r)
};
// Class: s
var s = function(t) {

    this.recordInMemory = t, this.arrayStore = new i, this.squidStore = null
};
t.exports.RecorderStore = s, s.prototype.persist = function(t) {

    this.squidStore = new a(t), this.recording = !0
}, s.prototype.addEvent = function(t, e, n) {

this.recordInMemory  &&  this.arrayStore.addEvent(n), this.squidStore  &&  this.squidStore.addEvent(t, e, n)
}, s.prototype.storeException = function(t, e, n, o) {

this.squidStore  &&  this.squidStore.storeException(t, e, n, o)
}, s.prototype.getRecording = function(t, e) {

return this.arrayStore.getRecording(e)
};
var l = 1,
c = 2,
u = 3,
h = n(26),
p = function() {

    this.id2Event = new h.HashMap
},
d = new p;
t.exports.GuiEvents = d, p.prototype.addEvents = function(t) {

    for (var e in t) {

        var n = t[e];
        f(n), this.id2Event.contains(n.id)  ||  this[e] ? console.assert(this[e].id  ==  n.id, "There is already an event defined with id: " + n.id + ", unable to define new event with same id") : (this[e] = n, this.id2Event.put(n.id, n))
    }
}, p.prototype.findEvent = function(t) {

return this.id2Event.get(t)
};
var f = function(t) {

    t.makeFilter = function(e) {

        var n = o.clone(t.composition);
        return t.composition = [t.isTypeOf],
        function(t) {

            for (var o in result = !0, n) {

                var r = n[o];
                result = result  &&  r(t)
            }
        return result  &&  t.dataMatches(e)
    }
}, t.isTypeOf = function(e) {

return e.type()  ==  t
}, t.right = function() {

return t.composition.unshift((function(t) {

    return t.data("which")  ==  u
})), t
}, t.left = function() {

return t.composition.unshift((function(t) {

    return t.data("which")  ==  l
})), t
}, t.middle = function() {

return t.composition.unshift((function(t) {

    return t.data("which")  ==  c
})), t
}, t.shift = function() {

return t.composition.unshift((function(t) {

    return t.data("shiftKey")
})), t
}, t.noShift = function() {

return t.composition.unshift((function(t) {

    return !t.data("shiftKey")
})), t
}, t.ctrl = function() {

return t.composition.unshift((function(t) {

    return t.data("ctrlKey")
})), t
}, t.noCtrl = function() {

return t.composition.unshift((function(t) {

    return !t.data("ctrlKey")
})), t
}, t.alt = function() {

return t.composition.unshift((function(t) {

    return t.data("altKey")
})), t
}, t.noAlt = function() {

return t.composition.unshift((function(t) {

    return !t.data("altKey")
})), t
}, t.composition = [t.isTypeOf]
},
m = function(t, e, n) {

    this._data = new h.HashMap, this._element = new h.HashMap, this._type = t, this._scope = "", e  &&  this._element.put("element", e), this.fromJSEvent(n), window.performance ? this.discriminator = Math.round(performance.timing.navigationStart + performance.now()) : (m.eventDiscriminator = m.eventDiscriminator  ||  0, this.discriminator = m.eventDiscriminator++), this._timestamp = (new Date).getTime()
};
m.prototype.timestamp = function() {

    return this._timestamp
}, m.prototype._accessor = function(t, e, n) {

return 2  ==  arguments.length  &&  o.isString(e) ? t.get(e) : 2  ==  arguments.length  &&  o.isObject(e) ? (o.each(o.keys(e), (function(n) {

    t.put(n, e[n])
}), this), this) : (t.put(e, n), this)
}, m.prototype.element = function(t, e) {

if (0  ==  arguments.length) return this._accessor(this._element, "element");
if (1  ==  arguments.length  &&  !o.isString(arguments[0])) return this._accessor(this._element, "element", arguments[0]);
var n = Array.prototype.slice.call(arguments);
return n.unshift(this._element), this._accessor.apply(this, n)
}, m.prototype.data = function(t, e) {

var n = Array.prototype.slice.call(arguments);
return n.unshift(this._data), this._accessor.apply(this, n)
}, m.prototype.fromJSEvent = function(t) {

if (t) {

    if (o.each({

        keyCode: t.keyCode,
        metaKey: t.metaKey,
        pageX: t.pageX,
        pageY: t.pageY,
        shiftKey: t.shiftKey,
        which: t.which,
        ctrlKey: t.ctrlKey,
        altKey: t.altKey
    }, (function(t, e) {

    null  !=  t  &&  this._data.put(e, t)
}), this), t.gesture) {

var e = {
};
e.pageX = t.gesture.center.pageX, e.pageY = t.gesture.center.pageY, e.deltaX = t.gesture.deltaX, e.deltaY = t.gesture.deltaY, e.scale = t.gesture.scale, this._data.put("gesture", e)
}
return this
}
}, m.prototype.type = function(t) {

return 0  ==  arguments.length ? this._type : (this._type = t, this)
}, m.prototype.scope = function(t) {

return 0  ==  arguments.length ? this._scope : (this._scope = t, this)
}, m.prototype.getKey = function() {

return this._data.get("keyCode")
}, m.prototype.isKeyPressed = function(t) {

if (this._type  !=  d.GUI_KEY_PRESSED) return !1;
for (var e = t.constructor  ==  Array ? t : arguments, n = this.getKey(), o = 0; o < e.length; o++)
if (n  ==  e[o]) return !0;
return !1
}, m.prototype.isKeyReleased = function(t) {

if (this._type  !=  d.GUI_KEY_RELEASED) return !1;
for (var e = t.constructor  ==  Array ? t : arguments, n = this.getKey(), o = 0; o < e.length; o++)
if (n  ==  e[o]) return !0;
return !1
}, m.prototype.dataMatches = function(t) {

if (!t) return !0;
for (var e = o.keys(t), n = e.length, r = 0; r < n; r++) {

    var i = e[r];
    if (t[i]  ! ==   this.data(i)  ||  !this._data.contains(i)) return !1
}
return !0
}, m.prototype._setIfNotNull = function(t, e, n) {

null  !=  n  &&  (t[e] = n)
}, m.prototype.serialize = function(t) {

var e = {
};
return e.name = this._type.name, e.type = this._type.id, this._setIfNotNull(e, "data", this._serializeData(this._data)), this._setIfNotNull(e, "element", this._serializeElements(this._element)), e.timestamp = this._timestamp, e
}, m.prototype.deserialize = function(t, e) {

return this._type = d.findEvent(e.type), this._data = this._deserializeData(e.data), this._element = this._deserializeElements(t, e.element), this._timestamp = e.timestamp, this
}, m.prototype._serializeData = function(t) {

if (0  ==  t.size()) return null;
var e = t.copy();
if (e.get("mouseCoord")  &&  e.put("mouseCoord", {

    x: e.get("mouseCoord").x,
    y: e.get("mouseCoord").y
}), e.get("gesture")) {

var n = e.get("gesture");
e.put("gesture", {

    pageX: n.pageX,
    pageY: n.pageY,
    deltaX: n.deltaX,
    deltaY: n.deltaY,
    scale: n.scale
})
}
return e.toJSON()
}, m.prototype._deserializeData = function(t) {

var e = new h.HashMap;
o.each(o.keys(t), (function(n) {

    e.put(n, t[n])
}));
var n = e.get("mouseCoord");
n  &&  e.put("mouseCoord", new Geometry.Coord(n.x, n.y));
var r = e.get("gesture");
return r  &&  (r.pageX = r.pageX, r.pageY = r.pageY, r.deltaX = r.deltaX, r.deltaY = r.deltaY, r.scale = r.scale, e.put("gesture", r)), e
}, m.prototype._serializeElements = function(t) {

var e = {
};
return t.forEach((function(t, n) {

    e[t] = n.local_id
})), e
}, m.prototype._deserializeElements = function(t, e) {

var n = new h.HashMap;
return o.each(e, (function(e, o) {

    n.put(o, t.localIdMap.get(e))
}), this), n
}, t.exports.GuiEvent = m;
// Class: g
var g = function(t) {

    this.recording = t, this.verbose = !1, this.statemachine = null, this.playing = !1, this.store = new s(t), this.shareId = null
};
t.exports.Recorder = g, g.prototype.persist = function(t, e, n, o) {

    this.store.persist({

        endpoint: t,
        afc: n
    }), this.recording = !0, this.shareId = e, this.userId = o
}, g.prototype.setStatemachine = function(t) {

this.statemachine = t
}, g.prototype.record = function(t) {

this.recording  &&  this.store.addEvent(this.shareId, this.userId, t)
}, g.prototype.storeException = function(t, e) {

this.recording  &&  this.store.storeException(this.shareId, this.userId, t, e)
}, g.prototype.start = function() {

this.recording = !0, this.store.recordInMemory = !0
}, g.prototype.stop = function() {

this.recording = !1, this.store.recordInMemory = !1
}, g.prototype.save = function(t) {

this.store.getRecording(this.shareId, t)
}, g.prototype._name = function() {

return location.pathname.split("/")[2]
}, g.prototype.setName = function(t) {

this._name = function() {

    return t
}
}, g.prototype._download = function(t, e) {

var n = new Blob([e], {

    type: "text/plain"
}),
o = URL.createObjectURL(n),
r = document.createElement("a");
r.href = o, r.setAttribute("download", t);
var i = document.createEvent("MouseEvents");
i.initMouseEvent("click", !0, !1, window, 0, 0, 0, 0, 0, !1, !1, !1, !1, 0, null), r.dispatchEvent(i)
}, g.prototype.download = function(t) {

if (this.store.recordInMemory) {

    var e = this;
    this.save((function(t, n) {

        t ? console.error("Could not retrieve recording.", t) : e._download(e._name() + ".json", JSON.stringify(n))
    }))
} else console.error("Activate recording before downloading, append '?recording=true' to the URL.")
}, g.prototype.play = function(t) {

var e = JSON.parse(t);
this.playJSON(e)
}, g.prototype.replay = function() {

this.stop(), this.store.getRecording(this.shareId, (function(t) {

    this.playJSON(t)
}))
}, g.prototype.resetCircuit = function(t) {

remove_editor_circuit(), init_editor_circuit((function() {

    t  &&  t()
}))
}, g.prototype.playJSON = function(t) {

var e = (new r).decompress(t);
this.playEventsAsync(this, e.events, 0)
}, g.prototype.playEventsAsync = function(t, e, n, o) {

if (this.playing = !0, n  >=  e.length) return o  &&  o.call(t, e, n), void(this.playing = !1);
this.playEventAt(e, n), setTimeout((function() {

    t.playEventsAsync(t, e, n + 1, o)
}), 1)
}, g.prototype.playEventAt = function(t, e) {

try {

    this.playEvent(t[e])
} catch (t) {

t.stack
}
}, g.prototype.playEvent = function(t) {

var e = new m;
e.deserialize(this.statemachine.root, t), this.statemachine.handleTransition(e)
}, g.prototype.downloadCircuitSnapshot = function() {

this._download(this._name() + ".snapshot.json", JSON.stringify(this.saveCircuitSnapshot()))
}, g.prototype.saveCircuitSnapshot = function() {

return this.statemachine.root.data.jsonify()
}, g.prototype.downloadEditorModel = function() {

this._download(this._name() + ".editormodel, .json", JSON.stringify(this.saveEditorModel()))
}, g.prototype.saveEditorModel = function() {

return this.statemachine.root.editorModel.jsonify()
}, g.prototype.uploadJSON = function() {

var t = this,
e = window.open("", "recorder", "menubar=no, location=no, resizable=no, scrollbars=no, status=no, height=256, width=320");
e.document.body.innerHTML = '<div><p>Choose a recording...</p><input type="file" id="input"></div>', e.document.getElementById("input").addEventListener("change", (function() {

    var n = new FileReader;
    n.onload = function() {

        var e = n.result,
        o = JSON.parse(e);
        t.playJSON(o)
    }, n.onerror = function() {

    console.error(n.error)
}, n.onloadend = function() {

e.close()
}, n.readAsText(this.files[0])
}), !1)
}, g.prototype.playEvent = g.prototype.playEvent, g.prototype.playEventAt = g.prototype.playEventAt, g.prototype.play = g.prototype.play, g.prototype.playJSON = g.prototype.playJSON, g.prototype.replay = g.prototype.replay, g.prototype.start = g.prototype.start, g.prototype.stop = g.prototype.stop, g.prototype.save = g.prototype.save, g.prototype.download = g.prototype.download, g.prototype.resetCircuit = g.prototype.resetCircuit, g.prototype.playEventsAsync = g.prototype.playEventsAsync, g.prototype.downloadCircuitSnapshot = g.prototype.downloadCircuitSnapshot, g.prototype.saveCircuitSnapshot = g.prototype.saveCircuitSnapshot, g.prototype.downloadEditorModel = g.prototype.downloadEditorModel, g.prototype.saveEditorModel = g.prototype.saveEditorModel, g.prototype.uploadJSON = g.prototype.uploadJSON;
var v = n(13).QueryString;
"undefined"  !=  typeof window  &&  (window.CircuitsRecorder = new g(v.recording))
}, function(t, n) {

t.exports = e
}, function(t, e, n) {

"use strict";
var o = n(39),
r = n(7),
i = n(0),
a = n(1),
s = n(2),
l = function(t) {

    o.call(this, t), this._unit = "cm"
};
l.Class = "HswSketchDocument", l.HswSketchDocumentVersion = "0.2", l.migrate = function(t, e) {

    o.migrate(t, e), void 0   == =  t.HswSketchDocumentVersion  &&  (t.Class = l.Class, t.HswSketchDocumentVersion = "0.1"), "0.1"   == =  t.HswSketchDocumentVersion  &&  (t.unit  ||  (t.unit = "m"), t.HswSketchDocumentVersion = "0.2"), t.HswSketchDocumentVersion = l.HswSketchDocumentVersion
}, l.migrateTree = function(t, e) {

o.migrateTree(t, e)
}, r.registerModel(l.Class, l), (l.prototype = Object.create(o.prototype)).constructor = l, t.exports = l, l.prototype.__defineGetter__("unit", (function() {

return this._unit
})), l.prototype.__defineSetter__("unit", (function(t) {

if (this._unit  ! ==   t)
for (var e in this._unit = t, this.children) this.children[e].unit = t
})), l.prototype.copyFrom = function(t) {

t instanceof o  &&  (t instanceof l ? this.fromJSON(t.toJSON()) : o.prototype.fromJSON.call(this, t.toJSON()), this.onDocumentChangeCallback = t.onDocumentChangeCallback, this.updatePersistantDataHandler = t.updatePersistantDataHandler, this.editor = t.editor, this.parent = t.parent)
}, l.prototype.fromJSON = function(t, e) {

l.migrate(t, e), this.unit = t.unit, o.prototype.fromJSON.call(this, t, e)
}, l.prototype.toJSON = function(t) {

var e = o.prototype.toJSON.call(this, t);
return e.HswSketchDocumentVersion = l.HswSketchDocumentVersion, e.Class = l.Class, e.unit = this.unit, e
}, l.prototype.createChildDocument = function(t, e) {

var o = n(30),
i = n(31),
a = n(36),
s = n(37),
c = (n(42), n(47)),
u = n(33),
h = n(8),
p = n(109),
d = t.docId;
if (d  &&  this.children[d]) return this.children[d];
var f = l.Class;
t.Class ? f = t.Class : "background"   == =  d ? f = o.Class : 0   == =  d.indexOf(h.MoldingDocId) ? f = i.Class : 0   == =  d.indexOf(u.LightBandDocId) ? f = a.Class : 0   == =  d.indexOf(p.ContentDocId) ? f = c.Class : 0   == =  d.indexOf(HswLightSlotUtil.LightSlotDocId)  &&  (f = s.Class);
var m = r.loadModel(f, t, e);
return m  &&  this.addChildDocument(m), m
}, l.prototype.reset = function() {

var t = new l;
this.fromJSON(t.toJSON())
}, l.prototype.getSurffaceArea = function(t) {

for (// Class: e
var e = function(e) {

    for (var n = 0; t  &&  n < t.length; n++)
    if (i.isTheSamePlane(t[n], e.plane)) return !0;
    return !1
}, n = 0, o = this.getPolyplanesForProjection(), r = 0; r < o.length; r++) {

var a = o[r];
0  ==  e(a)  &&  (n  +=  Math.abs(a.getArea()))
}
return n
}, l.prototype.getPolyplanesForProjection = function() {

var t = n(30),
e = n(31),
o = n(36),
r = (n(37), []);
if (this instanceof t  ||  this instanceof e  ||  this instanceof o) return r;
for (var i in r = r.concat(this.polyPlanes), this.children) {

    var a = this.children[i].getPolyplanesForProjection();
    a  &&  a.length > 0  &&  (r = r.concat(a))
}
return r
}, l.prototype.setSnappingPlanes = function(t) {

for (var e = 0; e < this.polyPlanes.length; e++)
for (var n = this.polyPlanes[e], o = 0; o < n.length; o++) {

    var r = n.get(o),
    i = r.getGraphicsPath();
    - 1  ! ==   t.indexOf(i)  &&  (r.customData.isSnappingPlane = !0)
}
for (var a in this.children) this.children[a].setSnappingPlanes(t)
}, l.prototype.setSnappingPlanesByPlane = function(t) {

for (var e = 0; e < this.polyPlanes.length; e++) {

    var n = this.polyPlanes[e];
    if (n.length > 0  &&  a.isNormalParallel(n.plane.normal, t.normal)  &&  Math.abs(t.distanceToPoint(this.vertices[n.get(0).get(0).get(0)])) < s.global.DISTANCE_TOLERENCE)
    for (var o = 0; o < n.length; o++) {

        var r = n.get(o);
        r.customData.isSnappingPlane = !0, r.targetNormal = t.normal.clone().normalize()
    }
}
for (var i in this.children) this.children[i].setSnappingPlanesByPlane(t)
}, l.prototype.getFPMaterialData = function() {

for (var t = new Map, e = 0; e < this.polyPlanes.length; e++)
for (var n = this.polyPlanes[e], o = 0; o < n.length; o++) {

    var r = n.get(o),
    i = r.getGraphicsPath();
    r.customData.fpMaterialData  &&  t.set(i, r.customData.fpMaterialData)
}
for (var a in this.children) this.children[a].getFPMaterialData().forEach((function(e, n) {

    t.set(n, e)
}));
return t
}, l.prototype.setFPMaterialData = function(t, e) {

this._setFPMaterialData(t, e)
}, l.prototype._setFPMaterialData = function(t, e) {

for (var n = [], o = 0; o < this.polyPlanes.length; o++)
for (var r = this.polyPlanes[o], i = 0; i < r.length; i++) {

    var a = r.get(i),
    s = a.getGraphicsPath(),
    l = t.get(s);
    a.isSmoothFace()  &&  !a.leftChain ? l  &&  !n.includes(a.getGraphicsPath())  &&  a.getSmoothFaceSet().forEach((function(t) {

        t.customData.fpMaterialData = l, n.push(t.getGraphicsPath())
    })) : l  &&  (a.customData.fpMaterialData = l), e  &&  e[s]  &&  e[s].dot(a.targetNormal) < 0  &&  (a.targetNormal.negate(), a.reTriangulate())
}
for (var c in this.children) s = (u = this.children[c]).getGraphicsPath(), (l = t.get(s))  &&  (u.customData.fpMaterialData = l);
for (var c in this.children) {

    var u;
    (u = this.children[c])._setFPMaterialData(t, e)
}
}, l.prototype.removeBackgroundDocument = function() {

var t = this.getBackgroundDocument();
for (var e in t  &&  this.removeChildDocument(t.docId), this.children) {

    var n = this.children[e];
    n.isBackgroundDocument()  ||  n.removeBackgroundDocument()
}
}, l.prototype.updateTopOffsetBounding = function() {

var t = new THREE.Matrix4;
try {

    var e = this.getModelBounding(t),
    n = this.getModelBoundingNoContents(t)
} catch (t) {

LoggerUtil.error({

    msg: "Failed to get model bounding on getTopOffsetContent.",
    stack: t.stack
})
}
var o = e.center(),
r = e.size(),
i = n.center(),
a = n.size(),
s = o.z + r.z / 2 - (i.z + a.z / 2);
this.customData.topOffset = s
}
}, function(t, e, n) {

"use strict";
var o = n(39),
r = n(7),
i = n(0),
a = n(3),
s = function(t) {

    o.call(this, t)
};
s.Class = "SketchBackgroundDocument", s.SketchBackgroundDocumentVersion = "0.1", s.migrate = function(t, e) {

    o.migrate(t, e), void 0   == =  t.SketchBackgroundDocumentVersion  &&  (t.Class = s.Class, t.docId = a.uuid()), t.SketchBackgroundDocumentVersion = s.SketchBackgroundDocumentVersion
}, s.migrateTree = function(t, e) {

o.migrateTree(t, e)
}, r.registerModel(s.Class, s), (s.prototype = Object.create(o.prototype)).constructor = s, t.exports = s, s.prototype.fromJSON = function(t, e) {

s.migrate(t, e), o.prototype.fromJSON.call(this, t, e)
}, s.prototype.toJSON = function(t) {

var e = o.prototype.toJSON.call(this, t);
return e.SketchBackgroundDocumentVersion = s.SketchBackgroundDocumentVersion, e.Class = s.Class, e
}, s.prototype.isBackgroundDocument = function() {

return !0
}, s.prototype.getDisplaySettings = function(t) {

if (!t) return this.displaySettings;
var e = {
};
return _.extend(e, t), e.faceRenderOrder = i.RENDER_ORDER.BACKGROUNG_FACE, e.edgeRenderOrder = i.RENDER_ORDER.BACKGROUND_EDGE, e.facePriority = i.RAYCAST_PRIORITY.BACKGROUND_PLANE, e.edgePriority = i.RAYCAST_PRIORITY.BACKGROUND_EDGE, e.showFace = !0, _.extend(e, this.displaySettings), e
}
}, function(t, e, n) {

"use strict";
var o = n(29),
r = n(0),
i = n(7),
a = n(16),
s = n(3),
l = n(1),
c = (n(24), function(t) {

    o.call(this, t), this.displaySettings.groupMesh = !0, this.displaySettings.showEdge = !1
});
c.Class = "HswMoldingDocument", c.HswMoldingDocumentVersion = "0.7", c.migrate = function(t, e) {

    o.migrate(t, e);
    var n = void 0  ! ==   e ? e.parentDoc : void 0;
    c.cleanCustomData(t.customData, n, !1), c._migrateTo01(t, e), c._migrateTo02(t, e), c._migrateTo03(t, e), c._migrateTo04(t, e), c._migrateTo05(t, e), c._migrateTo06(t, e), c._migrateTo07(t, e), c.cleanCustomData(t.customData, n, !0), t.HswMoldingDocumentVersion = c.HswMoldingDocumentVersion
}, c.migrateTree = function(t, e) {

o.migrateTree(t, e)
}, c._migrateTo01 = function(t, e) {

void 0   == =  t.HswMoldingDocumentVersion  &&  (t.Class = c.Class, t.docId = s.uuid(), t.displaySettings.groupMesh = !0, t.displaySettings.showEdge = !1, t.HswMoldingDocumentVersion = "0.1")
}, c._migrateTo02 = function(t, e) {

"0.1"   == =  t.HswMoldingDocumentVersion  &&  (t.HswMoldingDocumentVersion = "0.2")
}, c._migrateTo03 = function(t, e) {

if ("0.2"   == =  t.HswMoldingDocumentVersion) {

    if (t.customData) {

        if ((!t.customData.indicesSet  ||  t.customData.indicesSet.length  <=  0)  &&  t.customData.pointsSet  &&  t.customData.pointsSet.length > 0)
        if (e  &&  e.parentDoc) {

            var o = [];
            t.customData.pointsConvertedDuringExport ? o = t.customData.pointsSet : e.worldToLocalTransform  &&  (o = c.applyMatrixToPointsSet(e.parentDoc, t.customData.pointsSet, e.worldToLocalTransform));
            var r = n(8);
            t.customData.indicesSet = r.getPathIndices(e.parentDoc, o), t.customData.pointsSet = o
        } else delete t.customData.pointsSet;
    t.customData.pointsConvertedDuringExport  &&  delete t.customData.pointsConvertedDuringExport
}
t.HswMoldingDocumentVersion = "0.3"
}
}, c._migrateTo04 = function(t, e) {

"0.3"   == =  t.HswMoldingDocumentVersion  &&  (t.HswMoldingDocumentVersion = "0.4")
}, c._migrateTo05 = function(t, e) {

"0.4"   == =  t.HswMoldingDocumentVersion  &&  (t.customData  &&  t.customData.fpMaterialData  &&  t.customData.profileData  &&  c.updateFPMaterialData(t.customData.fpMaterialData, t.customData.profileData), t.HswMoldingDocumentVersion = "0.5")
}, c._migrateTo06 = function(t, e) {

"0.5"   == =  t.HswMoldingDocumentVersion  &&  (t.vertices = [], t.polyPlanes = [], t.HswMoldingDocumentVersion = "0.6")
}, c._migrateTo07 = function(t, e) {

"0.6"   == =  t.HswMoldingDocumentVersion  &&  (t.vertices = [], t.polyPlanes = [], t.HswMoldingDocumentVersion = "0.7")
}, c.updateFPMaterialData = function(t, e) {

if (t  &&  e) {

    var o = n(8).getProfileDistance(e, 1),
    r = void 0  ! ==   t.tileSize_x ? t.tileSize_x : 1,
    i = void 0  ! ==   t.tileSize_y ? t.tileSize_y : 1;
    t.tileSize_x = r, t.tileSize_y = i, t.normalTileSize_x = r / i * o, t.normalTileSize_y = o
}
}, c.applyMatrixToPointsSet = function(t, e, n) {

var o = [];
return e.forEach((function(e) {

    var r = new THREE.Vector3(e.x, e.y, e.z);
    r.applyMatrix4(n), t.verticeMap.toFixed(r), o.push(r)
})), o
}, c.cleanCustomData = function(t, e, n) {

if (t) {

    // Class: o
var o = function(t) {

        if (!t  ||  t.length  <=  0) return !1;
        for (var e = 0; e < t.length; e++)
        if (null  ==  t[e]  ||  null  ==  t[e]) return !1;
        return !0
    };
if (t.pointsSet  &&  !o(t.pointsSet)  &&  delete t.pointsSet, t.indicesSet) {

    if (!o(t.indicesSet)) return void delete t.indicesSet;
    if (e) {

        var r = !0,
        i = [];
        t.indicesSet.forEach((function(t) {

            t > e.vertices.length - 1 ? r = !1 : i.push((new THREE.Vector3).copy(e.vertices[t]))
        })), r ? n  &&  (t.pointsSet = i) : delete t.indicesSet
}
}
}
}, i.registerModel(c.Class, c), (c.prototype = Object.create(o.prototype)).constructor = c, t.exports = c, c.prototype.cleanUp = function(t) {

this.parent  &&  (c.cleanCustomData(this.customData, this.parent, !1), o.prototype.cleanUp.call(this, t))
}, c.prototype.isMoldingDocument = function() {

return !0
}, c.prototype._recreateMolding = function(t) {

var e = this.parent,
o = this.docId;
n(8).createMolding(e, this, t, t, this.customData.fpMaterialData  ||  this.customData.materialData, this.customData.profileData, this.customData.flip, this.customData.flipNormal, this.customData.defaultFpMaterialData)  ||  e.removeChildDocument(o)
}, c.prototype.setCurrentMaterialAsDefault = function() {

o.prototype.setCurrentMaterialAsDefault.call(this);
var t = this.customData.fpMaterialData  ||  this.customData.materialData;
t  &&  (this.customData.defaultFpMaterialData = Object.assign({
}, t))
}, c.prototype.fromJSON = function(t, e) {

if (c.migrate(t, e), o.prototype.fromJSON.call(this, t, e), this.customData  &&  this.customData.pointsSet) {

    var r = this.customData.pointsSet.map((function(t) {

        return new THREE.Vector3(t.x, t.y, t.z)
    }));
this.customData.pointsSet = r
}
for (var i = this.isEmpty(), a = this.getPolyPathes(), s = 0; s < a.length; s++) {

    var l = a[s];
    if (!(l  &&  l.customData  &&  l.customData.faceMaterialId  &&  l.customData.uvs)) {

        i = !0;
        break
    }
}
i  &&  e.parentDoc  &&  this.customData  &&  this.customData.indicesSet  &&  (n(8).createMolding(e.parentDoc, this, this.customData.indicesSet, this.customData.indicesSet, this.customData.fpMaterialData  ||  this.customData.materialData, this.customData.profileData, this.customData.flip, this.customData.flipNormal)  ||  (this.customData.indicesSet  &&  delete this.customData.indicesSet, this.customData.pointsSet  &&  delete this.customData.pointsSet, this.removeAll()))
}, c.prototype.toJSON = function(t) {

var e = o.prototype.toJSON.call(this, t);
return e.HswMoldingDocumentVersion = c.HswMoldingDocumentVersion, e.Class = c.Class, e
}, c.prototype.applyMatrix = function(t) {

this.customData  &&  this.customData.pointsSet  &&  (this.customData.pointsSet = c.applyMatrixToPointsSet(this, this.customData.pointsSet, t)), o.prototype.applyMatrix.call(this, t)
}, c.prototype.getDisplaySettings = function(t) {

if (!t) return this.displaySettings;
var e = {
};
return _.extend(e, t), e.faceRenderOrder = r.RENDER_ORDER.MOLDING_FACE, e.edgeRenderOrder = r.RENDER_ORDER.MOLDING_EDGE, e.facePriority = r.RAYCAST_PRIORITY.MOLDING_PLANE, e.edgePriority = r.RAYCAST_PRIORITY.MOLDING_EDGE, e.showFace = !0, _.extend(e, this.displaySettings), e
}, c.prototype.getGraphicsData = function(t, e, r, i) {

if (i  &&  i.useHighResolution) {

    var s = new c;
    s.unit = this.unit, s.customData = Object.assign({
    }, this.customData);
var l = Object.assign({
}, this.customData.profileData);
if (l.profileHigh  &&  l.profileHigh  !=  l.profile) {

    l.profile = l.profileHigh, n(8).createMolding(this.parent, s, this.customData.indicesSet, this.customData.indicesSetWithNeighbours  ||  this.customData.indicesSet, this.customData.fpMaterialData  ||  this.customData.materialData, l, this.customData.flip, this.customData.flipNormal, this.customData.defaultFpMaterialData);
    var u = Object.assign({
    }, i);
return delete u.useHighResolution, s.getGraphicsData(t, e, r, u)
}
}
var h = o.prototype.getGraphicsData.call(this, t, e, !1, i);
return t  &&  h.faces.forEach(function(t) {

    t  &&  t.sketchModelData  &&  (t.sketchModelData.type = a.MeshType.Molding, t.sketchModelData.profileData = this.customData.profileData);
    var e = this.customData.fpMaterialData  ||  this.customData.materialData;
    t.customData  &&  e  &&  (t.customData.fpMaterialData = e)
}.bind(this)), h
}, c.prototype._setFPMaterialData = function(t, e) {

for (var n = this, o = void 0, r = 0; r < this.polyPlanes.length; r++)
for (var i = this.polyPlanes[r], a = 0; a < i.length; a++) {

    var s = i.get(a),
    l = s.getGraphicsPath(),
    u = t.get(l);
    !u  &&  this.customData.userDefinedId  &&  l.split("/").includes(this.customData.userDefinedId)  &&  (null  ==  o ? (t.forEach((function(t, e) {

        e.split("/").includes(n.customData.userDefinedId)  &&  t  &&  (u = t)
    })), o = u  ||  "") : u = o), u  &&  this.customData.profileData  &&  c.updateFPMaterialData(u, this.customData.profileData), u  &&  (s.customData.fpMaterialData  &&  (u.normalTexture = s.customData.fpMaterialData.normalTexture, u.normalTextureUrl = s.customData.fpMaterialData.normalTextureUrl), s.customData.fpMaterialData = u, this.customData.fpMaterialData = u, this.customData.materialData = this.customData.fpMaterialData)
}
}, c.prototype.setMaterialData = function(t) {

for (var e = 0; e < this.polyPlanes.length; e++)
for (var n = this.polyPlanes[e], o = 0; o < n.length; o++) n.get(o).customData.fpMaterialData = t;
t  &&  (this.customData.fpMaterialData = t, this.customData.materialData = this.customData.fpMaterialData)
}, c.prototype.onDependencyChanged = function(t, e) {

if (t  &&  e  &&  this.parent  ==  t) {

    var n = void 0,
    o = e.verticesChangedMap,
    r = e.indicesChangedMap;
    r ? n = this._getReplacedInfoByIndices(r, !0) : o  &&  (n = e.fromApplyMatrix ? {

        someChanged: !0,
        someRemoved: !1,
        newVertices: this.customData.pointsSet,
        newIndices: this.customData.indicesSet
    } : this._getReplacedInfoByVertices(o, !0)), n  &&  !n.someRemoved ? n.someChanged  &&  this._recreateMolding(n.newIndices) : this.parent.removeChildDocument(this.docId)
}
}, c.prototype._getReplacedInfoByVertices = function(t, e) {

var o = n(8),
r = this.customData.pointsSet;
if (r  &&  !(r.length  <=  0)) {

    for (var i = [], a = [], s = !1, c = !0, u = 0; u < r.length; u++) {

        var h = r[u],
        p = t.getVertexData(r[u], "target");
        if (p) i.push(p.clone()), c  ||  l.isPointEqual(h, p)  ||  (c = !0);
        else if (null  ==  this.parent.verticeMap.contains(h)) {

            if (s = !0, e) break
        } else i.push(h.clone())
}
if (!(s  &&  e  ||  (a = o.getPathIndices(this.parent, i), c))) {

    var d = this.customData.indices;
    c = !d  ||  d.length  !=  a.length  ||  d.some((function(t, e) {

        return t  !=  a[e]
    }))
}
return {

    someRemoved: s,
    someChanged: c,
    newVertices: i,
    newIndices: a
}
}
}, c.prototype._getReplacedInfoByIndices = function(t, e) {

var o = n(8),
r = this.customData.indicesSet,
i = this.customData.pointsSet;
if (r  &&  !(r.length  <=  0)  ||  i  &&  !(i.length  <=  0)) {

    var a = [],
    s = [],
    c = !1,
    u = !1;
    if (r  &&  r.length > 0)
    for (var h = 0; h < r.length; h++) {

        var p = r[h],
        d = t[p];
        if (void 0   == =  d  &&  (c = !0, e)) break;
        s.push(d);
        var f = this.parent.vertices[d];
        if (a.push(f.clone()), u  ||  d   == =  p  ||  (u = !0), !u  &&  i  &&  i.length > 0) {

            var m = i[h],
            g = new THREE.Vector3(m.x, m.y, m.z);
            l.isPointEqual(g, f)  ||  (u = !0)
        }
} else a = i.map((function(t) {

return new THREE.Vector3(t.x, t.y, t.z)
})), s = o.getPathIndices(this.parent, a), u = !0;
return {

    someRemoved: c,
    someChanged: u,
    newVertices: a,
    newIndices: s
}
}
}, c.prototype.getReferencedVertices = function() {

var t = this.customData;
if (t  &&  this.parent  &&  (t.pointsSet  ||  t.indicesSet)) {

    var e = new Map,
    n = [];
    return e.set(this.parent, n), t.pointsSet ? (t.pointsSet.forEach((function(t) {

        n.push(t.clone())
    })), e) : (t.indicesSet  &&  t.indicesSet.forEach(function(t) {

    var e = this.parent.vertices[t];
    n.push(e.clone())
}.bind(this)), e)
}
}, c.prototype.getReferencedIndices = function() {

var t = this.customData;
if (t  &&  this.parent  &&  t.indicesSet) {

    var e = new Map;
    return e.set(this.parent, t.indicesSet), e
}
}, c.prototype.onBeforeAddedInDocument = function(t) {

if (this.parent   == =  t) return !0;
var e = this.customData;
if (!e  ||  !e.pointsSet) return !0;
var n = [],
o = !1;
return e.pointsSet.forEach(function(e) {

    var r = t.verticeMap.contains(e);
    null  !=  r ? n.push(r) : o = !0
}.bind(this)), !o  &&  (this.customData.indicesSet = n, !0)
}
}, function(t, e, n) {

var o = !1,
r = n(49),
i = n(13).classof,
a = function(t, e, n, i) {

    n  &&  (o  ||  (a.classMap_old = new r, a.invClassMap_old = new r, a.classMap = new r, a.invClassMap = new r, a.objMap_old = new r, o = !0), a.classMap_old.put(n, t), a.invClassMap_old.put(t, n), a.classMap.put(n, e), a.invClassMap.put(e, n), n.prototype.$class = e, n.fromJSON = i  ||  function(t, e) {

        var n = new this(e);
        for (var o in a.objMap_old.put(t.$id, n), t) t[o] = s(t[o], e);
        return n.setData(t), n
    })
};

function s(t, e) {

    var n, o;
    if ("Object"   == =  i(t))
    if (void 0  ! ==   t.$class) n = a.invClassMap_old.get(t.$class).fromJSON(t, e);
    else if (void 0  ! ==   t.$idref) n = a.objMap_old.get(t.$idref);
    else
    for (o in n = {
    }, t) n[o] = s(t[o], e);
else if ("Array"   == =  i(t))
for (n = [], o = 0; o < t.length; o++) n[o] = s(t[o], e);
else n = t;
return n
}
a(100, "HashMap", r, (function(t, e) {

    var n = new this;
    for (var o in t.content) {

        var r = t.content[o];
        n.put(s(r.key, e), s(r.val, e))
    }
return n
})), t.exports = a
}, function(t, e, n) {

"use strict";
var o = n(5),
r = n(0),
i = n(12),
a = n(10),
s = n(17),
l = n(1),
c = n(6),
u = n(4),
h = n(41),
p = n(24),
d = n(36),
f = n(59),
m = n(44),
g = {
};
t.exports = g, g.LightBandWidth = 3, g.LightBandDocId = "hsw.lightband", g.LightBandFaceMaterialId = "group.lightband", g.LightBandLineMaterialId = "group.lightband", g.LightBandPreviewFlag = "preview/", g.shouldEnabled = function(t) {

    var e = h.getSelectedPoints(t);
    return !(1  ! ==   e.indicesSet.length  ||  e.indicesSet[0].length < 2)
}, g.isLightBandMesh = function(t) {

return t.sketchModelData.document  &&  t.sketchModelData.document instanceof d
}, g.selectLightBand = function(t, e) {

var n = t.document.getChildDocument(e);
n  &&  t.selection.selectDocument(n, !0)
}, g.isLightBandSelected = function(t) {

var e = t.selection.items;
if (e.size()  <=  0) return !1;
var n = !0;
return e.forEach((function(t) {

    if (n) {

        var e = t.object;
        g.isLightBandMesh(e)  ||  (n = !1)
    }
})), n
}, g.getSelectedLightBands = function(t) {

var e = [],
n = {
};
return t.selection.items.forEach((function(t) {

    var o = t.object;
    if (g.isLightBandMesh(o)) {

        var r = o.sketchModelData.document;
        null  ==  n[r.docId]  &&  (n[r.docId] = r, e.push(r))
    }
})), e
}, g.getLightBandsFromDocument = function(t) {

var e = [];
for (var n in t.children) {

    var o = t.children[n];
    o instanceof d  &&  e.push(o), o.children  &&  Object.values(o.children).length > 0  &&  (e = e.concat(g.getLightBandsFromDocument(o)))
}
return e
}, g.flipLightBand = function(t) {

var e = g.getSelectedLightBands(t),
n = [];
e.forEach((function(e) {

    var o = e.customData,
    r = o.refPaths,
    i = !o.flipped,
    a = e.parent;
    a.removeChildDocument(e.docId), (e = g.createLightBand(t, a, r, i))  &&  n.push(e.docId)
})), n.forEach((function(e) {

g.selectLightBand(t, e)
}))
}, g.getIndicesFromRefPathSet = function(t) {

for (var e = [], n = [], o = 0; o < t.length; ++o) {

    var r = t[o];
    0  ==  o  &&  (e.push(r.startIndex), n.push(r.startPoint)), e.push(r.endIndex), n.push(r.endPoint)
}
return {

    indices: e,
    points: n
}
}, g.getSelectedPaths = function(t, e, n, o) {

var r = [];
if (t.length < 2) return r;
for (var i = e  &&  e.length > 0 ? e[0] : void 0, a = n  &&  n.length > 0 ? n[0] : void 0, s = !!(o  &&  o.length > 0)  &&  o[0], l = t[0]   == =  t[t.length - 1], c = 0; c < t.length - 1; c++) {

    var u = {

        startIndex: t[c],
        endIndex: t[c + 1],
        polyPath: e  &&  e.length > c ? e[c] : i,
        polyPathId: n  &&  n.length > c ? n[c] : a,
        pathNormalNegate: o  &&  o.length > c ? o[c] : s
    };
r.push(u)
}
for (c = 0; c < r.length; c++) u = r[c], c  >=  1 ? u.prevPath = r[c - 1] : l  &&  (u.prevPath = r[r.length - 1]), c < r.length - 1 ? u.nextPath = r[c + 1] : l  &&  (u.nextPath = r[0]);
return r
}, g._getPathsPlane = function(t, e) {

for (var n = void 0, o = void 0, i = 0; i < e.length; i++) {

    var a = e[i];
    if (a.polyPath  &&  a.polyPath.polyPlane) return a.polyPath.polyPlane.plane;
    var s = g.getSegmentSubPath(t, a);
    if (!(s.length  <=  0)) {

        var l = s[0].polyPlane  ||  s[0].polyPath.polyPlane,
        c = s[s.length - 1].polyPlane  ||  s[s.length - 1].polyPath.polyPlane,
        u = l ? l.plane : void 0,
        h = c ? c.plane : void 0;
        if (u  &&  h)
        if (n) {

            if (r.isTheSamePlane(u, n)  ||  r.isTheSamePlane(h, n)) return n;
            if (r.isTheSamePlane(u, o)  ||  r.isTheSamePlane(h, o)) return o
        } else n = u, o = h
}
}
return n
}, g.createGhostLightBand = function(t, e) {

var n = void 0;
if (!n  &&  t  &&  (n = t.document), n) {

    var o = g.LightBandFaceMaterialId,
    r = g.LightBandLineMaterialId;
    g.LightBandFaceMaterialId = g.LightBandPreviewFlag + o, g.LightBandLineMaterialId = g.LightBandPreviewFlag + o;
    var i = g.createLightBand(t, n, e, !1, !1);
    return i  &&  n.removeChildDocument(i.docId), g.LightBandFaceMaterialId = o, g.LightBandLineMaterialId = r, i
}
}, g.removePreviewFlag = function(t) {

t.getPolyPathes().forEach((function(t) {

    t.customData  &&  t.customData.faceMaterialId  &&  t.customData.faceMaterialId.includes(g.LightBandPreviewFlag)  &&  (t.customData.faceMaterialId = t.customData.faceMaterialId.substr(t.customData.faceMaterialId.indexOf("/") + 1), t.needsRendering = !0)
}))
}, g.createGhostLightBandMesh = function(t, e) {

var n = {

    showEdge: t.documentMesh.isDisplayModeOn(f.ShowEdge),
    showFace: t.documentMesh.isDisplayModeOn(f.ShowFace),
    showMaterial: t.documentMesh.isDisplayModeOn(f.ShowMaterial),
    showBackground: t.documentMesh.isDisplayModeOn(f.ShowBackground),
    showAttachFaceColor: t.documentMesh.isDisplayModeOn(f.ShowAttachFaceColor),
    showCeilingReferenceLine: t.documentMesh.isDisplayModeOn(f.ShowCeilingReferenceLine),
    showOpeningPocket: t.documentMesh.isDisplayModeOn(f.ShowOpeningPocket),
    showBackgroundContent: t.documentMesh.isDisplayModeOn(f.ShowBackgroundContent)
},
r = e.createMesh(n, {
}),
i = new o.Object3D;
for (var a in r.addedMeshes) r.addedMeshes[a].forEach((function(t) {

    i.add(t)
}));
return i
}, g.createLightBand = function(t, e, n, o, r, i) {

var s = void 0;
if (!e  &&  t  &&  (e = t.document), e) {

    null  ==  r  &&  (r = !0);
    try {

        if (!n) {

            var l = t ? h.getSelectedPoints(t) : void 0;
            if (!l  ||  l.indicesSet.length < 1  ||  l.indicesSet[0].length < 2) return;
            if (!(n = g.getSelectedPaths(l.indicesSet[0]))  ||  n.length < 1) return
        }
    o = o  ||  !1;
    for (var c = g._getPathsPlane(e, n), u = [], f = 0; f < n.length; f++) {

        var v = n[f],
        y = g.createLightBandFace(e, v, c, o);
        y  &&  u.push(y)
    }
if (0  ==  u.length) return;
var b = i;
b ? b.removeAll() : (e.getRootDocument(), b = new d, e.docId  &&  (b.docId = m(b.docId).substr(0, 10)), e.addChildDocument(b), s = b.docId), b.setFastCompute(!0);
var x = [];
for (f = 0; f < u.length; f++) {

    var w = b.addFaceData(u[f], a.AddFaceOperationEnum.none, {

        independent: !0,
        noCheckPath: !0,
        noEdgeConnectionMap: !0
    });
w  &&  x.push(w)
}
return x.length > 0  &&  (g.createLightBandCustomData(b, n, o), r  &&  e.updatePersistantData({

    updateDirtyOnly: !0
}), t  &&  t.selection.clear()), n = [], b
} catch (t) {

var P = {

    errorCode: "WebCAD exception on createLightBand.",
    stack: t.stack
};
return p.error(P), s  &&  e.removeChildDocument(s), void(n = [])
}
}
}, g.containsPlane = function(t, e) {

for (var n = 0; n < t.length; n++)
if (r.isTheSameFace(t[n], e)) return !0;
return !1
}, g.createLightBandFace = function(t, e, n, o) {

var r = g.getOffsetPath(t, e, n, o);
if (r) {

    var a = r.polyPath,
    s = {

        faceMaterialId: g.LightBandFaceMaterialId,
        lineMaterialId: g.LightBandLineMaterialId
    },
l = [e.startPoint, e.endPoint, r.endPoint, r.startPoint];
return new i(a.plane.xRay, a.plane, [l], a.targetNormal, s)
}
}, g.createLightBandCustomData = function(t, e, n) {

for (// Class: o
var o = function(t) {

    var e = null  !=  t.polyPathId ? t.polyPathId : "";
    return t.polyPath  &&  (e = t.polyPath.id), {

        startIndex: t.startIndex,
        startPoint: t.startPoint.clone(),
        endIndex: t.endIndex,
        endPoint: t.endPoint.clone(),
        polyPathId: e
    }
}, r = [], i = 0; i < e.length; i++) {

var a = e[i],
s = o(a);
a.prevPath  &&  (s.prevPath = o(a.prevPath)), a.nextPath  &&  (s.nextPath = o(a.nextPath)), r.push(s)
}
var l = {

    refPaths: r,
    flipped: n
};
return _.extend(t.customData, l), l
}, g.getSegmentSubPath = function(t, e) {

return t.getSegmentSubPath([e.startIndex, e.endIndex])
}, g.canLightBandsConnect = function(t, e) {

var n = g.getIndicesFromRefPathSet(t.customData.refPaths).indices,
r = e.indices;
if (!n  ||  !r  ||  n.length < 2  ||  r.length < 2) return !1;
var i = t.customData.faceMeshNames,
a = t.customData.faceMeshName;
i  &&  i.length < 1  &&  (i = void 0);
var s = e.faceMeshName,
l = [],
h = [];
n[0]   == =  r[0] ? (i  &&  (a = i[0]), l = [n[0], n[1]], h = [r[0], r[1]]) : n[0]   == =  r[r.length - 1] ? (i  &&  (a = i[0]), l = [n[0], n[1]], h = [r[r.length - 1], r[r.length - 2]]) : n[n.length - 1]   == =  r[0] ? (i  &&  (a = i[i.length - 1]), l = [n[n.length - 1], n[n.length - 2]], h = [r[0], r[1]]) : n[n.length - 1]   == =  r[r.length - 1]  &&  (i  &&  (a = i[i.length - 1]), l = [n[n.length - 1], n[n.length - 2]], h = [r[r.length - 1], r[r.length - 2]]);
var p = [t.parent.vertices[l[0]], t.parent.vertices[l[1]]],
d = [t.parent.vertices[h[0]], t.parent.vertices[h[1]]],
f = t.parent.getPolyPathByGraphicsPath(a),
m = t.parent.getPolyPathByGraphicsPath(s);
if (f  &&  m) {

    var v = f.targetNormal.clone().cross((new o.Vector3).subVectors(p[1], p[0])).normalize(),
    y = p[1].distanceTo(p[0]) / 1e3,
    b = (new o.Vector3).addVectors(p[1], p[0]).multiplyScalar(.5).clone().add(v.clone().multiplyScalar(y)),
    x = u.projection2DPaths(f.polyPlane.plane, [
        [b]
    ])[0][0],
w = f.projectTo2dPath(f.polyPlane.plane);
u.isPointInPolygon2D(x, w)  &&  v.negate();
var P = m.targetNormal.clone().cross((new o.Vector3).subVectors(d[1], d[0])).normalize(),
E = (new o.Vector3).addVectors(d[1], d[0]).multiplyScalar(.5).clone().add(P.clone().multiplyScalar(y)),
S = u.projection2DPaths(m.polyPlane.plane, [
    [E]
])[0][0],
D = m.projectTo2dPath(m.polyPlane.plane);
u.isPointInPolygon2D(S, D)  &&  P.negate();
var k = {

    start: p[0].clone().add(v.clone().multiplyScalar(10 * y)),
    end: p[1].clone().add(v.clone().multiplyScalar(10 * y))
},
M = {

    start: d[0].clone().add(P.clone().multiplyScalar(10 * y)),
    end: d[1].clone().add(P.clone().multiplyScalar(10 * y))
};
return !!c.getIntersection(k, M)
}
return !1
}, g.getOffsetPath = function(t, e, n, r) {

var i = g._getOffsetPath(t, e, n, r);
if (!i) return null;
if (e.prevPath) {

    var a = g._getOffsetPath(t, e.prevPath, n, r);
    a  &&  (s = c.getIntersection(new o.Line3(i.startPoint, i.endPoint), new o.Line3(a.startPoint, a.endPoint)))  &&  (i.startPoint = s)
}
if (e.nextPath) {

    var s, l = g._getOffsetPath(t, e.nextPath, n, r);
    l  &&  (s = c.getIntersection(new o.Line3(i.startPoint, i.endPoint), new o.Line3(l.startPoint, l.endPoint)))  &&  (i.endPoint = s)
}
return i
}, g._getOffsetPath = function(t, e, n, i) {

var a = void 0;
if (e.polyPath) a = e.polyPath;
else {

    var l = g.getSegmentSubPath(t, e);
    if (l.length  <=  0) return null;
    var c = l[0].getPolyPlane().plane;
    if (r.isTheSamePlane(c, n)  ||  l.reverse(), e.polyPathId)
    for (var u = 0; u < l.length; ++u) {

        var h = l[u];
        if (!i  &&  h.polyPath  &&  h.polyPath.id   == =  e.polyPathId) {

            a = h.polyPath;
            break
        }
    if (i  &&  h.polyPath  &&  h.polyPath.id  ! ==   e.polyPathId  &&  (0   == =  u  ||  u   == =  l.length - 1)) {

        a = h.polyPath;
        break
    }
}
a  &&  e.polyPathId  ||  (a = i ? l[l.length - 1].polyPath : l[0].polyPath)
}
if (!a) return null;
e.startPoint = t.verticeMap.vertices[e.startIndex].clone(), e.endPoint = t.verticeMap.vertices[e.endIndex].clone();
var p = e.startPoint,
d = e.endPoint,
f = new o.Vector3;
f.subVectors(d, p);
var m = new o.Vector3;
m.crossVectors(f, a.plane.normal);
var v = g.LightBandWidth;
switch (t.getRootDocument().unit) {

    case "m":
    v  *=  .01;
    break;
    case "mm":
    v  *=  10
}
var y = v / 100,
b = m.clone().setLength(y);
m.setLength(v);
var x = !1,
w = function t() {

    var e = new o.Vector3;
    e.addVectors(p, m);
    var n = (new o.Vector3).addVectors(p, b),
    i = new o.Vector3;
    i.addVectors(d, m);
    var l = (new o.Vector3).addVectors(d, b),
    c = (new o.Vector3).addVectors(n, l).multiplyScalar(.5),
    u = a.projectTo2dPath(a.plane),
    h = [c, c];
    return function(t, e) {

        if (e.length < 1) return !1;
        var n = e[0];
        if (!r.pathContainsPath([n], t, s.SCALE_FACTOR)) return !1;
        for (var o = 1; o < e.length; o++) {

            var i = e[o];
            if (r.pathContainsPath([i], t, s.SCALE_FACTOR)) return !1
        }
    return !0
}(r.projection2DPaths(a.plane, [h]), u) ? {

startPoint: e,
endPoint: i,
polyPath: a
} : x ? null : (m.negate(), b.negate(), x = !0, t())
},
P = w();
return P  ||  (m.negate(), b.negate(), P = w()), P
}, g.lineIntersectionPoint = function(t, e, n, r) {

var i = n.clone().sub(r).normalize(),
a = new o.Ray(n, i),
s = new o.Ray(n, i.clone().negate()),
u = e.clone().sub(t).normalize();
if (!l.isNormalParallel(i, u)) {

    var h = (new o.Plane).setFromNormalAndCoplanarPoint(t, e, r),
    p = a.intersectPlane(h)  ||  s.intersectPlane(h);
    if (p) {

        if (c.isPointOnLineSegment(p, new o.Line3(t, e))) return p;
        var d = (new o.Vector3).subVectors(p, t).normalize(),
        f = (new o.Vector3).subVectors(p, e).normalize();
        return l.isNormalSameDirection(d, f) ? p : void 0
    }
}
}, g.generateLightBandProjection = function(t, e) {

var n = g.getLightBandsFromDocument(t),
i = [],
a = void 0,
s = function(t) {

    var n = Math.abs(e.distanceToPoint(t));
    n = Math.round(1e3 * n) / 1e3, a = null  ==  a ? n : Math.min(a, n)
};
return n.forEach((function(t) {

    var n = t.customData,
    l = n.refPaths,
    c = n.flipped,
    u = [],
    h = 0;
    if (a = void 0, l) {

        for (var p = g._getPathsPlane(t.parent, l), d = 0; d < l.length; d++) {

            var f = l[d];
            s(f.startPoint), s(f.endPoint);
            var m = g.getOffsetPath(t.parent, f, p, c);
            if (m) {

                var v = m.startPoint,
                y = m.endPoint;
                s(v), s(y), h  +=  (new o.Vector3).subVectors(y, v).length();
                var b = r.projection2DPoint(e, v),
                x = r.projection2DPoint(e, y);
                u.push({

                    startPoint: new o.Vector2(b.x, b.y),
                    endPoint: new o.Vector2(x.x, x.y)
                })
        }
}
i.push({

    paths: u,
    perimeter: h,
    distance: a
})
}
})), i
}, g.generateLightBandObjStr = function(t, e) {

var n = g.getLightBandsFromDocument(t),
r = [],
s = function(t, e, n, r) {

    for (var a = [], s = 0; s < e.length; s++) {

        for (var l = e[s], c = [], u = 0; u < l.length; u++) {

            var h = l[u],
            p = new o.Vector3;
            p.addVectors(h, n), c.push(p)
        }
    c.length > 0  &&  a.push(c)
}
return a.length > 0 ? i.createFrom3DPath(t, a, void 0, r) : null
},
l = t.getRootDocument();
return n.forEach((function(t) {

    for (var n = [], o = 0; o < t.polyPlanes.length; o++)
    for (var i = t.polyPlanes[o], c = 0; c < i.length; c++) {

        var u = i.get(c),
        h = u.get3DPath(),
        p = .1;
        switch (l.unit) {

            case "m":
            p = .001;
            break;
            case "mm":
            p = 1
        }
    var f = u.targetNormal.clone().normalize().multiplyScalar(p),
    m = s(t, h, f, u.targetNormal.clone());
    m  &&  n.push(m);
    var g = u.targetNormal.clone().normalize().negate().multiplyScalar(p),
    v = h.map((function(t) {

        return t.slice().reverse()
    })),
y = s(t, v, g, u.targetNormal.clone().negate());
y  &&  n.push(y)
}
var b = new d(t.docId);
if (b.setFastCompute(!0), b.unit = t.unit, n.length > 0)
for (o = 0; o < n.length; o++) {

    var x = n[o];
    b.addFaceData(x, a.AddFaceOperationEnum.none, {

        independent: !0,
        noCheckPath: !0,
        noEdgeConnectionMap: !0
    })
}
e  &&  b.applyMatrix(e), r.push({

    docId: t.docId,
    objs: b.toObjStr(!1),
    graphicsData: b.getGraphicsData(!0, !0)
})
})), r
}
}, function(t, e, n) {

"use strict";
var o, r = "function"  ==  typeof Symbol  &&  "symbol"  ==  typeof Symbol.iterator ? function(t) {

    return typeof t
} : function(t) {

return t  &&  "function"  ==  typeof Symbol  &&  t.constructor   == =  Symbol  &&  t  ! ==   Symbol.prototype ? "symbol" : typeof t
},
i = n(5),
a = (n(48).Collections.HashMap, n(50)),
s = n(0),
l = n(19),
c = n(1),
u = n(15),
h = n(6),
p = n(4),
d = n(22),
f = n(12),
m = n(10),
g = n(14),
v = n(2),
y = function(t, e, n, o, r) {

    var a = new i.Vector3;
    return a.copy(e).add(n.clone().multiplyScalar(t.x)).add(o.clone().multiplyScalar(t.y)).add(r.clone().multiplyScalar(t.z)), a
},
b = function(t, e, n, o, r, i) {

    null  ==  i  &&  (i = !1);
    for (var a = [], s = 0; s < t.length; ++s) a.push(y(t[s], e, n, o, r));
    return i  &&  a.reverse(), a
},
x = function(t, e) {

    if (!t) return null;
    if (!t.v1InUse) {

        for (var n = 0; n < e.length; ++n) {

            var o = null;
            if ((r = e[n]).v2  ==  t.v1 ? o = r : r.v1  ==  t.v1  &&  (o = {

                v1: r.v2,
                v2: r.v1
            }), o) return e.splice(n, 1), o.next = t, o.v2InUse = !0, t.v1InUse = !0, o
    }
if (!t.v2InUse)
for (n = 0; n < e.length; ++n) {

    var r;
    if (o = null, (r = e[n]).v2  ==  t.v2 ? o = r : r.v1  ==  t.v2  &&  (o = {

        v1: r.v2,
        v2: r.v1
    }), o) {

    var i = {

        v1: t.v2,
        v2: t.v1
    };
return t.v1 = i.v1, t.v2 = i.v2, e.splice(n, 1), o.next = t, o.v2InUse = !0, t.v1InUse = !0, o
}
}
}
return null
},
w = function(t, e) {

    if (!t) return null;
    if (!t.v2InUse) {

        for (var n = 0; n < e.length; ++n) {

            var o = null;
            if ((r = e[n]).v1  ==  t.v2 ? o = r : r.v2  ==  t.v2  &&  (o = {

                v1: r.v2,
                v2: r.v1
            }), o) return e.splice(n, 1), t.next = o, t.v2InUse = !0, o.v1InUse = !0, o
    }
if (!t.v1InUse)
for (n = 0; n < e.length; ++n) {

    var r;
    if (o = null, (r = e[n]).v1  ==  t.v1 ? o = r : r.v2  ==  t.v1  &&  (o = {

        v1: r.v2,
        v2: r.v1
    }), o) {

    var i = {

        v1: t.v2,
        v2: t.v1
    };
return t.v1 = i.v1, t.v2 = i.v2, e.splice(n, 1), t.next = o, t.v2InUse = !0, o.v1InUse = !0, o
}
}
}
return null
};
i.Plane.prototype.intersectLineUnconstrained = (o = new i.Vector3, function(t, e) {

    var n = e  ||  new i.Vector3,
    r = t.delta(o),
    a = this.normal.dot(r);
    if (0   == =  a) return 0   == =  this.distanceToPoint(t.start) ? n.copy(t.start) : void 0;
    var s = -(t.start.dot(this.normal) + this.constant) / a;
    return n.copy(r).multiplyScalar(s).add(t.start)
});
var P = function(t, e, n) {

    for (var o = [], r = 0; r < t.length; r++) {

        var a = t[r],
        s = (new i.Vector3).addVectors(a, e),
        l = new i.Line3(a, s),
        c = n.intersectLineUnconstrained(l);
        o.push(c)
    }
return o
},
E = function(t, e, n, o, r) {

    for (var a = [], s = 0; s < t.length; s++) {

        var l = new i.Vector3;
        l.copy(e).add(n.clone().multiplyScalar(t[s].x)).add(o.clone().multiplyScalar(t[s].y)).add(r.clone().multiplyScalar(t[s].z)), a.push(l)
    }
return a
},
S = function() {
};
t.exports = S, t.exports.convertCoordinateSystem = y, S.sortSegments = function(t) {

    for (var e = [], n = [], o = 0; o < t.length; o++) n.push({

        v1: t[o].v1,
        v2: t[o].v2
    });
for (; n.length > 0;) {

    for (var r, i, a = n.splice(0, 1)[0], s = a; s;) null  ==  (r = x(s, n))  &&  (i = s), s = r;
    for (s = a; s;) s = w(s, n);
    e.push(i)
}
return e
}, S.isPathClosed = function(t) {

return !(!t  ||  t.length < 3)  &&  t[0].distanceTo(t[t.length - 1]) < 1e-5
}, S.getSelectedPathInfo = function(t, e) {

var n = [],
o = !1,
r = [],
a = [];
e.forEach((function(e) {

    var l = e.object;
    t = l.sketchModelData.document;
    var c = l.sketchModelData.model;
    if (l instanceof i.LineSegments) {

        var u = e.index,
        h = s.getPathSegment(l, u);
        if (h) {

            var p = h[0],
            d = h[1];
            if (n.push({

                v1: p,
                v2: d
            }), ! function(t, e) {

            for (var n = !1, o = 0; o < a.length; ++o) {

                var r = a[o].get(t, e);
                n = r  &&  r.smooth
            }
        return n
    }(p, d))
for (var f = 0; f < c.length; ++f) {

    var m = c.get(f).smoothMap;
    if (m) {

        var g = m.get(p, d);
        g  &&  1  ==  g.smooth  &&  a.push(m)
    }
}
}
} else if (l instanceof i.Mesh) {

var v, y = l.sketchModelData;
"GROUPFACE"  ! ==   l.sketchModelData.type  &&  (r = y.model.getIndices()[0]), "GROUPFACE"  ! ==   l.sketchModelData.type  &&  (v = y.model.get(0)), v  &&  v.smoothMap  &&  a.push(v.smoothMap), o = !0
}
}));
var l = [],
c = [];
if (o) {

    for (d = [], h = 0; h < r.length; h++) f = t.verticeMap.vertices[r[h]], d.push(f);
    l.push(d), c.push(r)
} else
for (var u = S.sortSegments(n), h = 0; h < u.length; h++) {

    var p = u[h],
    d = [];
    r = [];
    var f = t.verticeMap.vertices[p.v1];
    for (d.push(f), r.push(p.v1); p;) f = t.verticeMap.vertices[p.v2], d.push(f), r.push(p.v2), p = p.next;
    l.push(d), c.push(r)
}
return {

    indicesSet: c,
    pointsSet: l,
    smoothMaps: a
}
}, S.getPathInfoByPolyPaths = function(t) {

var e = [],
n = [],
o = [],
r = [];
return t.forEach((function(t) {

    var i = t.get(0),
    a = t.getIndices()[0],
    s = t.get3DPath()[0];
    i.smoothMap  &&  e.push(i.smoothMap), n.push(a), o.push(s), t.customData.userDefinedId  &&  r.push(t.customData.userDefinedId)
})), r.length  !=  n.length  &&  (r = []), {

indicesSet: n,
pointsSet: o,
smoothMaps: e,
userDefinedIds: r
}
}, S.prototype.getPointsSet = function(t, e, n, o, r) {

if (null  ==  n  ||  null  ==  e) return console.warn("Path or Profile is undefined!"), null;
var a, s = S.isPathClosed(n),
l = n.length;
if (e.length, s  &&  l--, !(r = r  ||  p.getPlaneFromPolygon(n))  &&  t  &&  o) {

    var c = t.getSegmentSubPath(o);
    c  &&  c.length > 0  &&  (r = c[0].polyPlane.plane.clone())
}
if (!(r instanceof i.Plane)) {

    if (!(l > 2)) return console.warn("Plane is missing and cannot be created by less than 3 points!"), null;
    r = p.getPlaneFromPolygon(n)
}
if (! function(t, e, n) {

    var o, r = e.length;
    for (o = 0; o < r  &&  !(Math.abs(t.distanceToPoint(e[o])) > n); ++o);
    return o  ==  r
}(r, n, .01)) return console.warn("Path is not Planar!"), null;
var u, h, d, f = new i.Vector3,
m = new i.Vector3,
g = new i.Vector3,
v = new i.Vector3,
y = new i.Vector3,
b = new i.Vector3,
x = [];
for (a = 0; a < l; ++a) {

    s ? (h = (a - 1 + l) % l, d = (a + 1) % l) : (h = 0  ==  a ? 0 : a - 1, d = a  ==  l - 1 ? l - 1 : a + 1), f.subVectors(n[a], n[h]).normalize(), m.subVectors(n[d], n[a]).normalize(), g = m, a  !=  l - 1  ||  s  ||  (g = f), (u = new i.Vector3).addVectors(f, m).normalize();
    var w = new i.Plane;
    w.setFromNormalAndCoplanarPoint(u, n[a]), v.crossVectors(g, r.normal).normalize(), y.copy(r.normal), b.crossVectors(v, y).normalize();
    var D = E(e, n[a], v, y, b),
    k = P(D, g, w);
    x.push(k)
}
return x
};
// Class: D
var D = function(t, e) {

    var n = new i.Vector3,
    o = new i.Vector3,
    r = new i.Vector3;
    return n.crossVectors(t, e).normalize(), o.copy(e), r.crossVectors(n, o).normalize(), {

        vx: n,
        vy: o,
        vz: r
    }
};
S.prototype.getSplitPathSegments = function(t, e, n) {

    if (!t  ||  t.length < 3) return {

        pathSet: t ? [{

                path: t,
                isSmooth: !1,
                smoothPointsSet: []
            }] : [],
    pathIndicesSet: e ? [{

            indices: e,
            isSmooth: !1,
            smoothIndicesSet: []
        }] : []
};
// Class: o
var o = function(t, e) {

    for (var o = 0; o < n.length; ++o) {

        var r = n[o].get(t, e);
        if (r) return {

            smoothMap: n[o],
            smoothData: r
        }
}
},
r = !1,
i = e.length;
e[0]  ==  e[e.length - 1]  &&  (i--, r = !0);
for (var a = [], s = [], l = [], c = [], u = [], h = 0; h < i;)
if (u.includes(h)) h++;
else {

    var p = h + 1;
    if (p > i - 1) {

        if (!r) break;
        p = 0
    }
var d = o(e[h], e[p]);
if (d) {

    l.length > 0  &&  (a.push({

        path: l,
        isSmooth: !1,
        smoothPointsSet: []
    }), s.push({

    indices: c,
    isSmooth: !1,
    smoothIndicesSet: []
}), l = [], c = []);
var f = d.smoothData.smoothSegmentInfo.segmentId,
m = d.smoothMap;
if (0  ==  h) {

    var g = m.get(e[0], e[i - 1]),
    v = g ? g.smoothSegmentInfo.segmentId : "";
    if (v  ==  f)
    for (var y = i - 1; v  ==  f  &&  y > 1;) l.unshift(t[y]), c.unshift(e[y]), u.push(y), v = (g = m.get(e[y], e[y - 1])) ? g.smoothSegmentInfo.segmentId : "", y--
}
l.push(t[h], t[p]), c.push(e[h], e[p]);
for (var b = ++h; b < i; ++b)
if (u.includes(b)) h++;
else {

    var x = b + 1;
    if (x > i) break;
    var w = m.get(e[b], e[x]);
    if (!w  ||  w.smoothSegmentInfo.segmentId  !=  f) break;
    l.push(t[x]), c.push(e[x]), h++
}
a.push({

    path: l,
    isSmooth: !0,
    smoothMap: m,
    segmentId: f,
    smoothPointsSet: [l]
}), s.push({

indices: c,
isSmooth: !0,
smoothMap: m,
segmentId: f,
smoothIndicesSet: [c]
}), l = [], c = []
} else 0  ==  l.length ? l.push(t[h], t[p]) : l.push(t[p]), 0  ==  c.length ? c.push(e[h], e[p]) : c.push(e[p]), ++h
}
if (l.length > 0  &&  (a.push({

    path: l,
    isSmooth: !1,
    smoothPointsSet: []
}), s.push({

indices: c,
isSmooth: !1,
smoothIndicesSet: []
}), l = [], c = []), r  &&  a.length > 2  &&  !a[0].isSmooth  &&  !a[a.length - 1].isSmooth) {

var P = a[a.length - 1].path,
E = s[s.length - 1].indices;
a[0].path.shift(), s[0].indices.shift(), P = P.concat(a[0].path), E = E.concat(s[0].indices), a[0].path = P, s[0].indices = E, a.pop(), s.pop()
}
return {

    pathSet: a,
    pathIndicesSet: s
}
}, S.prototype.setupConnectionInfo = function(t, e, n, o) {

if (e.pathSet.length < 2) return e;
for (var r = !1, a = 0; a < n.length; ++a)
if (n[a].x < 0  &&  Math.abs(n[a].x) > 100 * v.global.DISTANCE_TOLERENCE) {

    r = !0;
    break
}
// Class: s
var s = function(n) {

    var a = e.pathSet[n],
    s = e.pathIndicesSet[n],
    l = a.path,
    u = s.indices;
    if (a.isRemoved) return "continue";
    var p = function t(n) {

        var o = 0  ==  n,
        r = o ? e.pathSet[e.pathSet.length - 1] : e.pathSet[n - 1];
        return r.isRemoved ? t(o ? e.pathSet.length - 1 : n - 1) : {

            info: r,
            index: o ? e.pathSet.length - 1 : n - 1,
            indicesInfo: o ? e.pathIndicesSet[e.pathIndicesSet.length - 1] : e.pathIndicesSet[n - 1]
        }
}(n),
d = p.info,
f = p.indicesInfo,
m = f.indices,
g = d.path;
if (p.index  ==  n) return "break";
if (u[0]  ==  m[m.length - 1]) {

    // Class: y
var y = function(t, e) {

        var n = 100 * v.global.DISTANCE_TOLERENCE,
        a = {
        },
    s = (new i.Vector3).subVectors(t[1], t[0]).normalize(),
    l = (new i.Vector3).crossVectors(s, o.normal).normalize();
    r  &&  l.negate();
    var c = new i.Line3(t[0].clone().add(l.clone().multiplyScalar(n)), t[1].clone().add(l.clone().multiplyScalar(n))),
    u = (new i.Vector3).subVectors(e[e.length - 1], e[e.length - 2]).normalize(),
    p = (new i.Vector3).crossVectors(u, o.normal).normalize();
    r  &&  p.negate();
    var d = new i.Line3(e[e.length - 1].clone().add(p.clone().multiplyScalar(n)), e[e.length - 2].clone().add(p.clone().multiplyScalar(n))),
    f = h.getIntersection(d, c, !0, !0);
    if (a.needCut = !!f, !a.needCut  &&  s.dot(u) < -.9) {

        var m = Math.min(t[1].distanceTo(t[0]) / 5, .1),
        g = Math.min(e[e.length - 1].distanceTo(e[e.length - 2]) / 5, .1),
        y = Math.min(m, g),
        b = t[0].clone().add(s.clone().normalize().multiplyScalar(y)),
        x = t[0].clone().add(u.clone().negate().normalize().multiplyScalar(y));
        a.refinePointsInfo = {

            refinedPoint: b,
            refinedPointLast: x
        }
}
return a
}(l, g);
if (!y.needCut) {

    if (y.refinePointsInfo) {

        var b = y.refinePointsInfo.refinedPoint,
        x = y.refinePointsInfo.refinedPointLast,
        w = g.slice();
        w.pop(), w.push(x, b), w = w.concat(l.slice(1)), d.path = w;
        var P = t.verticeMap.put(x),
        E = t.verticeMap.put(w),
        S = m.slice();
        S.pop(), S.push(P, E), S = S.concat(u.slice(1)), f.indices = S;
        for (var D = 0; D < d.smoothPointsSet.length; ++D) {

            var k = d.smoothPointsSet[D];
            c.isPointEqual(k[k.length - 1], l[0])  &&  (k.pop(), k.push(x), f.smoothIndicesSet[D].pop(), f.smoothIndicesSet[D].push(P))
        }
    for (var M = 0; M < a.smoothPointsSet.length; ++M) {

        var _ = a.smoothPointsSet[M];
        c.isPointEqual(_[0], l[0])  &&  (_.shift(), _.unshift(b), s.smoothIndicesSet[M].shift(), s.smoothIndicesSet[M].unshift(E))
    }
d.smoothPointsSet = d.smoothPointsSet.concat(a.smoothPointsSet), f.smoothIndicesSet = f.smoothIndicesSet.concat(s.smoothIndicesSet)
} else d.path = d.path.concat(a.path.slice(1)), d.smoothPointsSet = d.smoothPointsSet.concat(a.smoothPointsSet), f.indices = f.indices.concat(s.indices.slice(1)), f.smoothIndicesSet = f.smoothIndicesSet.concat(s.smoothIndicesSet);
a.isRemoved = !0, s.isRemoved = !0
}
}
};
t: for (var l = 0; l < e.pathSet.length; ++l) switch (s(l)) {

    case "continue":
    continue;
    case "break":
    break t
}
return e.pathSet = e.pathSet.filter((function(t) {

    return !t.isRemoved
})), e.pathIndicesSet = e.pathIndicesSet.filter((function(t) {

return !t.isRemoved
})), e
}, S.prototype.createSweptPaths = function(t, e, n, o, r, a, s, l, u, h) {

var d = this,
f = null  ==  (h = h  ||  {
}).needSmoothData  ||  h.needSmoothData,
m = null  !=  h.classifyPaths  &&  h.classifyPaths,
g = null  !=  h.removeStartSideFace  &&  h.removeStartSideFace,
v = null  !=  h.removeEndSideFace  &&  h.removeEndSideFace,
y = [],
x = this.getPointsSet(t, e, o, r, a);
if (null  ==  x) return [];
var w, P = o.length,
E = S.isPathClosed(o);
E  &&  P--;
var k = a;
if (!k  &&  t  &&  r) {

    var M = t.getSegmentSubPath(r);
    M  &&  M.length > 0  &&  (k = M[0].polyPlane.plane.clone())
}
var _, C, I, N = E ? P : P - 1,
T = function(t, e) {

    var n = void 0;
    return u.forEach((function(o) {

        o.get(t, e)  &&  o.get(t, e).smoothSegmentInfo  &&  (n = o.get(t, e).smoothSegmentInfo)
    })), n
},
R = function() {

    _ = w, C = (w + 1) % P, L = (new i.Vector3).subVectors(o[C], o[_]).normalize(), O = (new i.Vector3).addVectors(o[C], o[_]).multiplyScalar(.5), A = D(L, k.normal), F = function(t, e) {

        new i.Vector3, new i.Vector3, new i.Vector3, new i.Vector3;
        for (var n, o, r = [], a = t.length, s = 0; s < a; s++) {

            n = s, o = (s + 1) % a;
            var l = [];
            l.push(t[n]), l.push(t[o]), l.push(e[o]), l.push(e[n]), r.push(l)
        }
    return r
}(x[_], x[C]), z = 0;
var t = [];
F.forEach((function(o) {

    var a = (z + 1) % n.length,
    c = new i.Ray(O, A.vx),
    h = new i.Ray(O, A.vy),
    d = c.at(e[z].x).add(h.at(e[z].y)),
    g = c.at(e[a].x).add(h.at(e[a].y)),
    v = (new i.Vector3).subVectors(g, d).normalize().cross(L);
    l  &&  v.negate();
    var b = [];
    o.forEach((function(t) {

        b.push(s.put(t))
    }));
var x, P, E, S = p.getPlaneFromPolygon(o);
if (S) {

    var D = {

        data: o,
        lineSegmentIndices: [r[_], r[C]],
        isSmoothEdge: !!f  &&  (x = r[_], P = r[C], E = !1, u.forEach((function(t) {

            t.get(x, P)  &&  t.get(x, P).smooth  &&  (E = !0)
        })), E),
    smoothSegmentInfo: f ? T(r[_], r[C]) : void 0,
    normal: v.clone().normalize(),
    pathPlane: S,
    patchIndices: b,
    pathId: "<sweep_path" + w + "|sweep_profile" + z + ">"
};
m ? t.push(D) : y.push(D)
}
z++
}), d), m  &&  y.push(t)
};
for (w = 0; w < N; w++) {

    var L, O, A, z;
    R()
}
if (!E) {

    if (!g) {

        I = (new i.Vector3).subVectors(o[1], o[0]).normalize();
        var B = D(I, k.normal),
        F = b(e, o[0], B.vx, B.vy, B.vz, !0),
        V = p.getPlaneFromPolygon(F),
        j = [];
        if (F.forEach((function(t) {

            j.push(s.put(t))
        })), V) {

        c.isNormalSameDirection(I, V.normal)  &&  V.normal.negate();
        var H = {

            data: F,
            normal: V.normal,
            pathPlane: V,
            patchIndices: j,
            pathId: "<sweep_path_start_side_face>"
        };
    if (m) {

        var U = y[0];
        H.isSideFace = !0, U.push(H)
    } else y.push(H)
}
}
if (!v  &&  (I = (new i.Vector3).subVectors(o[P - 1], o[P - 2]).normalize(), B = D(I, k.normal), F = b(e, o[P - 1], B.vx, B.vy, B.vz), V = p.getPlaneFromPolygon(F), j = [], F.forEach((function(t) {

    j.push(s.put(t))
})), V)) {

c.isNormalSameDirection(I, V.normal)  ||  V.normal.negate();
var G = {

    data: F,
    normal: V.normal,
    pathPlane: V,
    patchIndices: j,
    pathId: "<sweep_path_end_side_face>"
};
if (m) {

    var W = y[y.length - 1];
    G.isSideFace = !0, W.push(G)
} else y.push(G)
}
}
return y
}, S.prototype.createSweepPathsWithoutCut = function(t, e, n, o, r, a, s, l) {

for (var h = this, p = void 0, d = [], f = [], m = function(m) {

    var v = t.pathSet[m].path,
    y = t.pathIndicesSet[m].indices,
    b = [],
    x = [],
    w = {

        classifyPaths: !0,
        needSmoothData: !1,
        removeStartSideFace: 0  !=  m  ||  l,
        removeEndSideFace: m  !=  t.pathSet.length - 1  ||  l
    },
P = t.pathIndicesSet[m].smoothIndicesSet,
E = new g;
P.forEach((function(t) {

    for (var e = i.Math.generateUUID(), n = 0; n < t.length - 1; ++n) E.add(y.indexOf(t[n]), y.indexOf(t[n + 1]), {

        smooth: !0,
        smoothSegmentInfo: {

            segmentId: e
        }
})
}));
var S = h.createSweptPaths(e, n, o, v, y, r, a, s, void 0, w);
if (0  !=  m  ||  l) {

    if (m  ==  t.pathSet.length - 1  &&  !l) {

        var D = S[S.length - 1].filter((function(t) {

            return t.isSideFace
        }));
    S[S.length - 1] = S[S.length - 1].filter((function(t) {

        return !t.isSideFace
    })), D.length > 0  &&  (d = d.concat(D))
}
} else {

var k = S[0].filter((function(t) {

    return t.isSideFace
}));
S[0] = S[0].filter((function(t) {

    return !t.isSideFace
})), k.length > 0  &&  (d = d.concat(k))
}
if (!p  &&  S.length > 1) {

    p = [];
    for (var M = 0; M < S[0].length; ++M) {

        for (var _ = !0, C = 1; C < S.length; ++C) {

            if (!u.isTheSamePlane(S[0][M].pathPlane, S[C][M].pathPlane)) {

                _ = !1;
                break
            }
        var I = (new i.Vector3).subVectors(S[0][M].data[3], S[0][M].data[0]).normalize(),
        N = (new i.Vector3).subVectors(S[C][M].data[3], S[C][M].data[0]).normalize();
        if (!c.isNormalParallel(I, N)) {

            _ = !0;
            break
        }
}
_  &&  p.push(M)
}
}
for (var T = {
}, R = {
}, L = 0; L < S.length; ++L) {

for (var O = S[L], A = y[0]  ==  y[y.length - 1] ? (L + 1) % S.length : L + 1, z = E.get(L, A), B = [], F = 0; F < O.length; ++F) {

    var V = O[F],
    j = V.data;
    if (p  &&  p.includes(F)) {

        if (T[F] ? (T[F].loop1.push(j[3]), T[F].loop2.push(j[2])) : T[F] = {

            loop1: [j[0], j[3]],
            loop2: [j[1], j[2]],
            normal: V.normal,
            pathPlane: V.pathPlane
        }, z) {

        var H = z.smoothSegmentInfo.segmentId;
        R[H] = R[H]  ||  {
        }, R[H][F] ? (R[H][F].loop1.push(j[3]), R[H][F].loop2.push(j[2])) : (R[H][F] = {
    }, R[H][F].loop1 = [j[0], j[3]], R[H][F].loop2 = [j[1], j[2]])
}
} else V.needAddSmoothEdge = !!z, B.push(V)
}
x.push(B)
}
for (var U in T) {

    var G = [T[U].loop1, T[U].loop2],
    W = [
        [],
        []
    ];
for (var Y in R) R[Y][U]  &&  (W[0].push(R[Y][U].loop1), W[1].push(R[Y][U].loop2));
var J = {

    data: G,
    normal: T[U].normal.clone().normalize(),
    pathPlane: T[U].pathPlane,
    smoothPointsSet: W,
    pathId: "<sweep_path_unioned" + m + "|sweep_profile" + U + ">"
};
b.push(J)
}
f.push({

    unionedFaceDatas: b,
    subFaceDataSet: x
})
}, v = 0; v < t.pathSet.length; ++v) m(v);
return {

    sideFaceDatas: d,
    faceDataSet: f
}
}, S.prototype._computeLineArcIntersectInfo = function(t, e, n, o) {

var r = !(arguments.length > 4  &&  void 0  ! ==   arguments[4])  ||  arguments[4],
a = r ? new i.Line3(t[t.length - 1], t[t.length - 2]) : new i.Line3(t[0], t[1]),
s = 0,
l = o / 2 - e.length / 2;
if (r)
for (var c = e[0].distanceTo(t[t.length - 1]), u = 1; u  <=  Math.floor(o / 2) + 1; ++u) {

    var p = e[u],
    d = a.closestPointToPoint(p),
    f = p.distanceTo(d);
    if (s = u - 1, !(f < c)) break;
    c = f
} else {

s = e.length - 1;
for (var m = e[e.length - 1].distanceTo(t[0]), g = e.length - 2; g  >=  Math.floor(e.length / 2 - l); --g) {

    var v = e[g],
    y = a.closestPointToPoint(v),
    b = v.distanceTo(y);
    if (s = g + 1, !(b < m)) break;
    m = b
}
}
if (s > 0) {

    var x = new i.Line3(e[s], e[s - 1]),
    w = h.getIntersection(x, a, !0, !0);
    if (w) {

        var P = (new i.Vector3).subVectors(n, w).cross((new i.Vector3).subVectors(a.start, a.end)).normalize().cross((new i.Vector3).subVectors(w, n)).normalize();
        return {

            intersectPt: w,
            crossPlane: (new i.Plane).setFromNormalAndCoplanarPoint(P, w),
            arcIntersectEndIndex: r ? s : s - 1
        }
}
}
if (s < e.length - 1) {

    var E = new i.Line3(e[s], e[s + 1]),
    S = h.getIntersection(E, a, !0, !0);
    if (S) {

        var D = (new i.Vector3).subVectors(n, S).cross((new i.Vector3).subVectors(a.start, a.end)).normalize().cross((new i.Vector3).subVectors(S, n)).normalize();
        return {

            intersectPt: S,
            crossPlane: (new i.Plane).setFromNormalAndCoplanarPoint(D, S),
            arcIntersectEndIndex: r ? s + 1 : s
        }
}
}
return {
}
}, S.prototype._computeArcArcIntersectInfo = function(t, e, n, o, r) {

for (var a = t[t.length - 1].distanceTo(e[0]), s = 0, l = t.length - 1, c = [], u = o / 2 - t.length / 2, p = 0; p  <=  Math.floor(r / 2) + 1; ++p)
for (var d = t.length - 1; d  >=  Math.floor(t.length / 2 - u); --d) {

    var f = t[d].distanceTo(e[p]);
    c.push({

        distance: f,
        index: p,
        indexLast: d
    }), f < a  &&  (a = f, s = p, l = d)
}
// Class: m
var m = function() {

    var o = [],
    r = [];
    o.push({

        path: [e[s], e[s + 1]],
        arcIntersectEndIndex: s + 1
    }), s > 0  &&  o.push({

    path: [e[s], e[s - 1]],
    arcIntersectEndIndex: s
}), r.push({

path: [t[l], t[l - 1]],
arcIntersectEndIndex: l - 1
}), l < t.length - 1  &&  r.push({

path: [t[l], t[l + 1]],
arcIntersectEndIndex: l
});
for (var a = 0; a < o.length; ++a)
for (var c = 0; c < r.length; ++c) {

    var u = o[a].path,
    p = r[c].path,
    d = new i.Line3(u[0], u[1]),
    f = new i.Line3(p[0], p[1]),
    m = h.getIntersection(d, f, !0, !0);
    if (m) {

        var g = (new i.Vector3).subVectors(n, m).cross((new i.Vector3).subVectors(e[1], e[0])).normalize().cross((new i.Vector3).subVectors(m, n)).normalize();
        return {

            intersectPt: m,
            crossPlane: (new i.Plane).setFromNormalAndCoplanarPoint(g, m),
            arcIntersectEndIndex: o[a].arcIntersectEndIndex,
            arcIntersectEndIndexLast: r[c].arcIntersectEndIndex
        }
}
}
},
g = m();
if (g) return g;
c.sort((function(t, e) {

    return t.distance - e.distance
}));
for (var v = 1; v < c.length / 2; ++v)
if (s = c[v].index, l = c[v].indexLast, g = m()) return g;
return {
}
}, S.prototype.cutLightSlotSegments = function(t, e, n, o) {

var r = this,
i = function(t, e) {

    for (var n = 0; n < t[0].length; ++n)
    if (u.isTheSamePlane(t[0][n].pathPlane, e)) return n;
    return -1
},
a = t.unionedFaceDatas,
s = t.subFaceDataSet,
l = e.unionedFaceDatas,
h = e.subFaceDataSet,
p = void 0;
! function d() {

    for (var f = p ? p.thisCutRetryCnt : 0, m = p ? p.nextCutRetryCnt : 0, g = s.length - 1 - f, v = m, y = s[g][0].needAddSmoothEdge, b = h[v][0].needAddSmoothEdge, x = a.length > 0 ? a.length : l.length, w = !1, P = !1, E = function(p) {

        var d = void 0,
        g = !0,
        v = void 0,
        x = !0,
        E = void 0,
        S = void 0,
        D = !0,
        k = void 0,
        M = void 0,
        _ = 0;
        if (a.length > 0) {

            var C = a[p].data;
            if (null  ==  a[p].path1IsFurtherPath) {

                var I = C[0][C[0].length - 1].distanceTo(n[n.length - 1]),
                N = C[1][C[1].length - 1].distanceTo(n[n.length - 1]);
                _ = I > N ? I : N, a[p].path1IsFurtherPath = I > N, a[p].cutOffsetValue = _
            } else _ = a[p].cutOffsetValue;
        a[p].path1IsFurtherPath ? (d = C[0], S = (k = a[p].retriedFurtherPath ? a[p].retriedFurtherPath : C[1])[k.length - 1], g = !0) : (d = C[1], S = (k = a[p].retriedFurtherPath ? a[p].retriedFurtherPath : C[0])[k.length - 1], g = !1)
    } else {

    var T = i(s, l[p].pathPlane),
    R = s[0][T].data,
    L = R[3].distanceTo(n[1]),
    O = R[2].distanceTo(n[1]);
    L > O ? (d = [R[0], R[3]], k = [R[1], R[2]], S = R[2], _ = L) : (d = [R[1], R[2]], k = [R[0], R[3]], S = R[3], _ = O)
}
if (l.length > 0) {

    var A = l[p].data;
    if (null  ==  l[p].path1IsFurtherPath) {

        var z = A[0][0].distanceTo(o[0]),
        B = A[1][0].distanceTo(o[0]);
        _ = z > B ? z : B, l[p].path1IsFurtherPath = z > B, l[p].cutOffsetValue = _
    }
l[p].path1IsFurtherPath ? (v = A[0], E = (M = l[p].retriedFurtherPath ? l[p].retriedFurtherPath : A[1])[0].clone().add(S).multiplyScalar(.5), D = c.isPointEqual(E, S), x = !0) : (v = A[1], E = (M = l[p].retriedFurtherPath ? l[p].retriedFurtherPath : A[0])[0].clone().add(S).multiplyScalar(.5), D = c.isPointEqual(E, S), x = !1)
} else {

var F = i(h, a[p].pathPlane),
V = h[0][F].data;
V[0].distanceTo(o[0]) > V[1].distanceTo(o[0]) ? (v = [V[0], V[3]], M = [V[1], V[2]], E = V[1].clone().add(S).multiplyScalar(.5), D = c.isPointEqual(E, S)) : (v = [V[1], V[2]], M = [V[0], V[3]], E = V[0].clone().add(S).multiplyScalar(.5), D = c.isPointEqual(E, S))
}
var j = void 0,
H = d.length - 2,
U = 1;
if (d  &&  v)
if (y  &&  b) {

    var G = r._computeArcArcIntersectInfo(d, v, E, s.length + 1, h.length + 1);
    j = G.crossPlane, H = G.arcIntersectEndIndexLast, U = G.arcIntersectEndIndex
} else if (y  &&  !b) {

var W = r._computeLineArcIntersectInfo(v, d, E, s.length + 1, !1);
j = W.crossPlane, H = W.arcIntersectEndIndex
} else if (!y  &&  b) {

var Y = r._computeLineArcIntersectInfo(d, v, E, h.length + 1, !0);
j = Y.crossPlane, U = Y.arcIntersectEndIndex
}
if (!j) return !y  &&  d[d.length - 1].distanceTo(d[d.length - 2]) < 2 * _ ? (s[s.length - 1 - f].forEach((function(t) {

    t.data.forEach((function(e) {

        (c.isPointEqual(e, d[d.length - 1])  ||  c.isPointEqual(e, d[d.length - 2]))  &&  (t.isRemoved = !0)
    }))
})), 2  ==  d.length ? (t.isTinySegment = !0, a.length > 0  &&  (a[p].isRemoved = !0, l[p].firstPathIsOffset = g)) : d.length > 2 ? (d.pop(), a.length > 0  &&  (a[p].retriedFurtherPath  ||  (a[p].retriedFurtherPath = k.slice()), a[p].retriedFurtherPath.pop()), D  ||  k.pop(), w = !0) : w = !1) : !b  &&  v[0].distanceTo(v[1]) < 2 * _  &&  (h[0 + m].forEach((function(t) {

t.data.forEach((function(e) {

    (c.isPointEqual(e, v[0])  ||  c.isPointEqual(e, v[1]))  &&  (t.isRemoved = !0)
}))
})), 2  ==  v.length ? (e.isTinySegment = !0, l.length > 0  &&  (l[p].isRemoved = !0, l[p].firstPathIsOffset = x)) : v.length > 2 ? (v.shift(), l.length > 0  &&  (l[p].retriedFurtherPath  ||  (l[p].retriedFurtherPath = M.slice()), l[p].retriedFurtherPath.shift()), D  ||  M.shift(), P = !0) : P = !1), "continue";
var J = k.length - 2,
X = 1,
q = void 0;
if (k  &&  M  &&  !D)
if (y  &&  b) {

    var Z = r._computeArcArcIntersectInfo(k, M, E, s.length + 1, h.length + 1);
    q = Z.crossPlane, J = Z.arcIntersectEndIndexLast, X = Z.arcIntersectEndIndex
} else if (y  &&  !b) {

var K = r._computeLineArcIntersectInfo(M, k, E, s.length + 1, !1);
q = K.crossPlane, J = K.arcIntersectEndIndex
} else if (!y  &&  b) {

var Q = r._computeLineArcIntersectInfo(k, M, E, h.length + 1, !0);
q = Q.crossPlane, X = Q.arcIntersectEndIndex
}
if (j) {

    y  &&  function() {

        for (var t = s.length + 1 - d.length, e = function(e) {

            s[e].forEach((function(n) {

                for (var o = !1, r = 0; r < n.data.length; ++r) {

                    var i = n.data[r];
                    if (c.isPointEqual(i, d[e - t])  ||  c.isPointEqual(i, d[e - t - 1])) {

                        o = !0;
                        break
                    }
            }
        o  &&  (n.isRemoved = !0)
    }))
}, n = s.length - 1; n > H + t; --n) e(n);
if (q) {

    t = s.length + 1 - k.length;
    // Class: o
var o = function(e) {

        s[e].forEach((function(n) {

            for (var o = !1, r = 0; r < n.data.length; ++r) {

                var i = n.data[r];
                if (c.isPointEqual(i, k[e - t])  ||  c.isPointEqual(i, k[e - t - 1])) {

                    o = !0;
                    break
                }
        }
    o  &&  (n.isRemoved = !0)
}))
};
for (n = s.length - 1; n > J + t; --n) o(n)
}
}();
var $, tt = void 0;
if ($ = u.lineSegmentIntersectPlane(d[H], d[H + 1], j), a.length > 0) {

    var et = a[p];
    if (q  &&  (tt = u.lineSegmentIntersectPlane(k[J], k[J + 1], q)), $) {

        var nt = et.smoothPointsSet;
        if (g) {

            var ot = H + 1;
            et.data[0][ot].x = $.x, et.data[0][ot].y = $.y, et.data[0][ot].z = $.z;
            for (var rt = et.data[0].length - 1 - ot, it = 0; it < rt; ++it) et.data[0].pop(), nt[0][nt[0].length - 1].pop();
            if (tt) {

                ot = J + 1, et.data[1][ot].x = tt.x, et.data[1][ot].y = tt.y, et.data[1][ot].z = tt.z, rt = et.data[1].length - 1 - ot;
                for (var at = 0; at < rt; ++at) et.data[1].pop(), nt[1][nt[1].length - 1].pop()
            }
    } else {

    var st = H + 1;
    et.data[1][st].x = $.x, et.data[1][st].y = $.y, et.data[1][st].z = $.z;
    for (var lt = et.data[1].length - 1 - st, ct = 0; ct < lt; ++ct) et.data[1].pop(), nt[1][nt[1].length - 1].pop();
    if (tt) {

        st = J + 1, et.data[0][st].x = tt.x, et.data[0][st].y = tt.y, et.data[0][st].z = tt.z, lt = et.data[0].length - 1 - st;
        for (var ut = 0; ut < lt; ++ut) et.data[0].pop(), nt[0][nt[0].length - 1].pop()
    }
}
}
} else d[1].x = $.x, d[1].y = $.y, d[1].z = $.z;
if (b) {

    for (var ht = function(t) {

        h[t].forEach((function(e) {

            for (var n = !1, o = 0; o < e.data.length; ++o) {

                var r = e.data[o];
                if (c.isPointEqual(r, v[t])  ||  c.isPointEqual(r, v[t + 1])) {

                    n = !0;
                    break
                }
        }
    n  &&  (e.isRemoved = !0)
}))
}, pt = 0; pt < U - 1; ++pt) ht(pt);
if (q) {

    var dt = function(t) {

        h[t].forEach((function(e) {

            for (var n = !1, o = 0; o < e.data.length; ++o) {

                var r = e.data[o];
                if (c.isPointEqual(r, M[t])  ||  c.isPointEqual(r, M[t + 1])) {

                    n = !0;
                    break
                }
        }
    n  &&  (e.isRemoved = !0)
}))
};
for (pt = 0; pt < X - 1; ++pt) dt(pt)
}
}
if (l.length > 0) {

    var ft = l[p];
    if ($) {

        var mt = ft.smoothPointsSet;
        if (x) {

            var gt = U - 1;
            ft.data[0][gt].x = $.x, ft.data[0][gt].y = $.y, ft.data[0][gt].z = $.z;
            for (var vt = gt, yt = 0; yt < vt; ++yt) ft.data[0].shift(), mt[0][0].shift();
            if (tt) {

                gt = X - 1, ft.data[1][gt].x = tt.x, ft.data[1][gt].y = tt.y, ft.data[1][gt].z = tt.z, vt = gt;
                for (var bt = 0; bt < vt; ++bt) ft.data[1].shift(), mt[1][0].shift()
            }
    } else {

    var xt = U - 1;
    ft.data[1][xt].x = $.x, ft.data[1][xt].y = $.y, ft.data[1][xt].z = $.z;
    for (var wt = xt, Pt = 0; Pt < wt; ++Pt) ft.data[1].shift(), mt[1][0].shift();
    if (tt) {

        xt = X - 1, ft.data[0][xt].x = tt.x, ft.data[0][xt].y = tt.y, ft.data[0][xt].z = tt.z, wt = xt;
        for (var Et = 0; Et < wt; ++Et) ft.data[0].shift(), mt[0][0].shift()
    }
}
}
} else v[0].x = $.x, v[0].y = $.y, v[0].z = $.z
}
}, S = 0; S < x; ++S) E(S);
(w  ||  P)  &&  (p = p  ||  {

    thisCutRetryCnt: 0,
    nextCutRetryCnt: 0
}, w  &&  p.thisCutRetryCnt++, P  &&  p.nextCutRetryCnt++, d())
}(), a.forEach((function(t) {

delete t.retriedFurtherPath
})), l.forEach((function(t) {

delete t.retriedFurtherPath
}))
}, S.prototype.cutOnSweptConnections = function(t, e, n, o) {

if (!(t.faceDataSet.length < 2))
for (var r = 0; r < t.faceDataSet.length; ++r) {

    // Class: i
var i = function(e) {

        var n = e + 1;
        return n > t.faceDataSet.length - 1  &&  (n = o ? 0 : -1), n
    },
a = i(r);
if (-1  ==  a) break;
var s = t.faceDataSet[r],
l = t.faceDataSet[a],
c = e.pathSet[r].path,
u = e.pathSet[a].path;
if (!s.isTinySegment) {

    if (l.isTinySegment) {

        var h = i(a);
        if (-1  ==  h) break;
        l = t.faceDataSet[h], u = e.pathSet[h].path
    }
if (this.cutLightSlotSegments(s, l, c, u), l.isTinySegment) {

    var p = i(a);
    - 1  !=  p  &&  (l = t.faceDataSet[p], u = e.pathSet[p].path, this.cutLightSlotSegments(s, l, c, u), r++)
}
}
}
}, S.prototype.sortLightSlotSweepResults = function(t, e) {

var n = [];
t.sideFaceDatas.forEach((function(t) {

    t.data = [t.data], n.push(t)
}));
for (var o = {
}, r = 0; r < t.faceDataSet.length; ++r) {

var i = t.faceDataSet[r].unionedFaceDatas;
if (i.length > 0) {

    for (var a = 0; a < i.length; ++a) o[a] = {

        plane: i[a].pathPlane,
        smoothPointsSet: [],
        normal: i[a].normal,
        pathId: i[a].pathId,
        path1Set: [],
        path2Set: []
    };
break
}
}
for (var l = Object.keys(o), c = function(e) {

    var r = t.faceDataSet[e].unionedFaceDatas;
    if (r.length > 0)
    for (var i = 0; i < r.length; ++i) r[i].isRemoved ? r[i].firstPathIsOffset ? o[i].path2Set.push(r[i].data[1]) : o[i].path1Set.push(r[i].data[0]) : (o[i].path1Set.push(r[i].data[0]), o[i].path2Set.push(r[i].data[1]), o[i].smoothPointsSet = o[i].smoothPointsSet.concat(r[i].smoothPointsSet[0]), o[i].smoothPointsSet = o[i].smoothPointsSet.concat(r[i].smoothPointsSet[1]));
    t.faceDataSet[e].subFaceDataSet.forEach((function(t) {

        0  ==  r.length ? t.forEach((function(t) {

            for (var e = !1, r = 0; r < l.length; ++r) {

                var i = l[r];
                if (u.isTheSamePlane(o[i].plane, t.pathPlane)) {

                    o[i].path1Set.push([t.data[0], t.data[3]]), o[i].path2Set.push([t.data[1], t.data[2]]), e = !0;
                    break
                }
        }
    e  ||  (t.data = [t.data], n.push(t))
})) : t.forEach((function(t) {

t.data = [t.data], n.push(t)
}))
}))
}, h = 0; h < t.faceDataSet.length; ++h) c(h);
return Object.values(o).forEach((function(t) {

    for (var e = [], n = [], o = 0; o < t.path1Set.length; ++o)
    if (0  !=  o) {

        var r = _.flatten(t.path1Set[o]);
        r.shift(), e = e.concat(r)
    } else e = _.flatten(t.path1Set[o]);
for (var i = 0; i < t.path2Set.length; ++i)
if (0  !=  i) {

    var a = _.flatten(t.path2Set[i]);
    a.shift(), n = n.concat(a)
} else n = _.flatten(t.path2Set[i]);
t.connectedLoop1 = e, t.connectedLoop2 = n
})), Object.values(o).forEach((function(t) {

var o = [];
if (e) {

    var r = t.connectedLoop1,
    i = t.connectedLoop2,
    a = s.projection2DPaths(t.plane, [r, i]),
    l = a[0],
    c = a[1],
    u = p.getPolygonBoundingBox(l),
    h = p.getPolygonBoundingBox(c);
    o = u.area > h.area ? [t.connectedLoop1, t.connectedLoop2] : [t.connectedLoop2, t.connectedLoop1]
} else o = t.connectedLoop1, t.connectedLoop2.reverse(), o = [o = t.connectedLoop1.concat(t.connectedLoop2)];
n.push({

    data: o,
    normal: t.normal,
    pathPlane: t.plane,
    smoothPointsSet: t.smoothPointsSet,
    pathId: t.pathId
})
})), n
}, S.prototype.getPolypathsSet = function(t, e, n, o, r, a, l) {

if (n.length < 2  ||  r.length < 2) return M;
var c, h = S.isPathClosed(r),
f = (new i.Vector3).subVectors(n[1], n[0]).normalize(),
m = (new i.Vector3).subVectors(o.end, o.start).normalize(),
g = f.clone().cross(m).normalize(),
v = n[1].clone().add(n[0]).multiplyScalar(.5);
v.add(g.multiplyScalar(.01));
var y = p.getPlaneFromPolygon(n),
b = y.projectPoint(v),
x = p.projection2DPaths(y, [
    [b]
])[0][0],
w = p.projection2DPaths(y, [n])[0];
c = p.isPointInPolygon2D(x, w);
var P = new d,
E = p.getPlaneFromPolygon(r);
if (this.targetDocument.isLightSlotDocument()) {

    var D = this.getSplitPathSegments(r, a, l);
    this.setupConnectionInfo(t, D, e, E);
    var k = this.createSweepPathsWithoutCut(D, t, e, n, E, P, c, h);
    return this.cutOnSweptConnections(k, D, E, h), this.sortLightSlotSweepResults(k, h)
}
for (var M = this.createSweptPaths(t, e, n, r, a, E, P, c, l), _ = 0; _ < M.length; ++_) {

    var C = [],
    I = M[_].data;
    if (C.push([I]), I.length < 3) M[_].data = [I];
    else {

        (E = p.getPlaneFromPolygon(I)).xRay = I[0].clone().sub(I[1]).normalize();
        var N = function(t, e) {

            if (t.length < 3  ||  e.length < 3) return !1;
            for (var n = 0, o = 0; o < t.length; ++o)
            for (var r = 0; r < e.length; ++r)
            if (t[o].distanceTo(e[r]) < 1e-5) {

                n++;
                break
            }
        var i = p.getPlaneFromPolygon(t),
        a = p.getPlaneFromPolygon(e);
        return u.isTheSamePlane(i, a)  &&  n > 0
    },
T = [],
R = function(t) {

    T.push([
        [t[0], t[3]],
        [t[1], t[2]]
    ])
};
M[_].isSmoothEdge  &&  R(M[_].data);
for (var L = _ + 1; L < M.length; ++L) {

    for (var O = M[L].data, A = !1, z = 0; z < C.length; ++z)
    if (N(O, C[z][0])) {

        C.push([O]), A = !0;
        break
    }
A  &&  (M[L].isSmoothEdge  &&  R(O), M.splice(L, 1))
}
if (C.length > 1) {

    var B = new Map,
    F = function(t) {

        return t.x.toString() + ", " + t.y.toString()
    },
V = s.toPath2ds(E, C);
s.toClipperPrecision(V);
for (var j = 0; j < V.length; j++)
for (var H = V[j][0], U = 0; U < H.length; ++U) B.set(F(H[U]), C[j][0][U]);
var G = s.unionPaths(V),
W = [];
for (j = 0; j < G.length; j++) {

    var Y = G[j],
    J = [];
    for (U = 0; U < Y.length; ++U) {

        var X = new i.Vector3(Y[U].X, Y[U].Y, 0),
        q = B.get(F(X));
        q  &&  J.push(q)
    }
W.push(J)
}
M[_].data = W, M[_].lineSegmentIndices = void 0, M[_].smoothEdges = T, M[_].normal = M[_].normal
} else M[_].data = [M[_].data]
}
}
return M
}, S.prototype._canSweep = function(t, e, n) {

if (null  ==  t  ||  this.profile.length < 3) return {

    flag: !1,
    errorCode: "Profile is Invalid"
};
var o = S.isPathClosed(e),
r = a.findClosestSegment(t, e, o),
s = (new i.Vector3).subVectors(r.end, r.start).normalize(),
l = p.getPlaneFromPolygon(t);
return Math.abs(l.distanceToPoint(new i.Vector3) - l.distanceToPoint(s)) < 1e-5 ? {

    flag: !1,
    errorCode: "Profile is parallel to the closest segment."
} : {

flag: !0,
errorCode: ""
}
}, S.prototype._sweep = function(t, e, n, o, r, i, a) {

return this.getPolypathsSet(t, e, n, o, r, i, a)
}, S.prototype.setProfile = function(t) {

this.profile = t
}, S.prototype.get2DProfile = function(t, e, n) {

if (null  !=  t  &&  null  !=  e) {

    var o = (new i.Vector3).subVectors(e.end, e.start).normalize(),
    r = (new i.Plane).setFromNormalAndCoplanarPoint(o, e.closestPoint),
    a = p.getPlaneFromPolygon(e.path);
    if (!a  &&  n) {

        var s = n.getSegmentSubPath(e.indices);
        s  &&  s.length > 0  &&  (a = s[0].polyPlane.plane.clone())
    }
var l = D(o, a.normal),
c = function(t, e, n, o, r) {

    var a = [],
    s = new i.Matrix4;
    s.set(n.x, o.x, r.x, 0, n.y, o.y, r.y, 0, n.z, o.z, r.z, 0, 0, 0, 0, 1);
    for (var l = (new i.Matrix4).getInverse(s), c = 0; c < t.length; c++) {

        var u = (new i.Vector3).subVectors(t[c], e).applyMatrix4(l);
        a.push(u)
    }
return a
}(P(t, o, r), e.closestPoint, l.vx, l.vy, l.vz);
return c
}
}, S.prototype._sweepPaths = function(t, e, n, o, a, s, l) {

for (var u = this, h = arguments.length > 7  &&  void 0  ! ==   arguments[7] ? arguments[7] : void 0, d = [], m = function() {

    v = s[g], y = t.getSegmentSubPath(v), b = y[0].polyPlane;
    var r = h  &&  h.length   == =  a.length ? h[g] : void 0;
    if (x = u._sweep(t, e, n, o, a[g], s[g], l)) {

        if (w = [], u.targetDocument.isLightSlotDocument()) return x.forEach((function(t) {

            if (!t.isRemoved) {

                var e = t.pathPlane,
                n = void 0;
                n = c.isNormalParallel(e.normal, b.plane.normal.clone()) ? b.xRay.clone() : (new i.Vector3).crossVectors(e.normal, b.plane.normal.clone()), c.isNormalOpposite(t.normal, e.normal)  &&  (e.normal = t.normal, e.constant = -e.constant);
                var o = r ? r + ":sweep_path" + g + t.pathId : ":sweep_path" + g + t.pathId,
                a = new f(n, e, t.data, e.normal, {

                    userDefinedId: o
                });
            a.needAddSmoothEdge = t.needAddSmoothEdge, a.smoothPointsSet = t.smoothPointsSet, w.push(a)
        }
})), {

v: w
};
for (P = 0; P < x.length; P++) {

    E = x[P].data, S = x[P].lineSegmentIndices, D = x[P].smoothEdges, k = x[P].smoothSegmentInfo, M = !1, S  &&  l.forEach((function(t) {

        t.get(S[0], S[1])  &&  t.get(S[0], S[1]).smooth  &&  (M = !0)
    }));
for (var m = 0; m < E.length  &&  !(_ = p.getPlaneFromPolygon(E[m])); m++);
if (_) {

    C = c.isNormalParallel(_.normal, b.plane.normal.clone()), I = C ? b.xRay.clone() : (new i.Vector3).crossVectors(_.normal, b.plane.normal.clone()), c.isNormalOpposite(x[P].normal, _.normal)  &&  (_.normal = x[P].normal, _.constant = -_.constant);
    var T = r ? r + ":sweep_path" + g + x[P].pathId : void 0;
    (N = new f(I, _, E, _.normal, {

        userDefinedId: T
    })).isSmoothFace = M, N.smoothEdges = D, N.smoothSegmentInfo = k, w.push(N)
}
}
}
d.push(w)
}, g = 0; g < a.length; g++) {

var v, y, b, x, w, P, E, S, D, k, M, _, C, I, N, T = m();
if ("object"   == =  (void 0   == =  T ? "undefined" : r(T))) return T.v
}
return d
}, S.prototype._handleForSweepOnSmoothPaths = function(t, e, n, o) {

if (n  &&  e  &&  e.isSmoothFace) {

    var r = e.paths,
    i = function(e) {

        var n = [];
        return e.forEach((function(e) {

            var o = t.verticeMap.contains(e);
            void 0  ! ==   o  &&  n.push(o)
        })), n
},
a = i(e.paths[0]);
if (a.length   == =  e.paths[0].length) {

    // Class: c
var c = function(e) {

        var n = [];
        return e.forEach((function(e) {

            n.push(t.vertices[e])
        })), n
}(a);
n.paths.forEach((function(t) {

    var u = t.projectTo2dPath(n.plane),
    h = s.projection2DPaths(n.plane, c);
    (t.getSegmentSubPath(a)  ||  l.pathContainsPath(u, h, void 0))  &&  (t.customData.isSmoothFace = !0, t.customData.smoothEdge = t.getIndices()[0].slice(), t.customData.smoothEdge.pop(), t.customData.smoothSegmentInfo = e.smoothSegmentInfo, function(t) {

        var e = i(r[0]);
        if (e.length   == =  t.customData.smoothEdge.length  &&  4   == =  e.length) {

            var n = [e[0], e[3]],
            a = [e[1], e[2]],
            s = function(t, e) {

                return t[0]   == =  e[0]  &&  t[1]   == =  e[1]  ||  t[0]   == =  e[1]  &&  t[1]   == =  e[0]
            },
        l = [t.customData.smoothEdge[0], t.customData.smoothEdge[1]];
        if (!s(l, n)  &&  !s(l, a)) {

            var c = [t.customData.smoothEdge[3], t.customData.smoothEdge[0], t.customData.smoothEdge[1], t.customData.smoothEdge[2]];
            t.customData.smoothEdge = c
        }
    o.add(t.customData.smoothEdge[0], t.customData.smoothEdge[1], {

        smooth: !0,
        smoothSegmentInfo: t.customData.smoothSegmentInfo
    }), o.add(t.customData.smoothEdge[2], t.customData.smoothEdge[3], {

    smooth: !0,
    smoothSegmentInfo: t.customData.smoothSegmentInfo
})
}
}(t))
}))
}
}
}, S.prototype.getSweepPointsByPath = function(t, e, n, o, r) {

r  ||  (r = [t]);
var i = a.findClosestSegment(r, e, S.isPathClosed(e));
i.path = e, i.indices = n;
var s = this.get2DProfile([t], i, o);
return this.getPointsSet(o, s, e, i.indices).map((function(t) {

    return t[0]
}))
}, S.prototype.sweepAPI = function(t, e, n, o) {

var r, l = this;
if (o  &&  o.selectItems ? r = S.getSelectedPathInfo(n, o.selectItems) : o  &&  o.polyPaths ? r = S.getPathInfoByPolyPaths(o.polyPaths) : o  &&  o.pathsSet  &&  (r = o.pathsSet), r  &&  t  &&  e  &&  n) {

    var c = [];
    t.forEach((function(t) {

        c.push(t.clone())
    }));
var u, h = r.pointsSet,
p = r.indicesSet,
d = r.smoothMaps,
f = r.userDefinedIds;
if (o  &&  o.segStart  &&  o.segEnd  &&  o.segClosestPt)
for (var v = 0; v < h.length; v++) u = {

    start: o.segStart.clone(),
    end: o.segEnd.clone(),
    closestPoint: o.segClosestPt.clone(),
    path: h[v],
    indices: p[v]
};
else {

    var y = 1 / 0;
    for (v = 0; v < h.length; v++) {

        var b = a.findClosestSegment(t, h[v], S.isPathClosed(h[v]));
        b.distance < y  &&  (y = b.distance, (u = b).path = h[v], u.indices = p[v])
    }
}
if (n.removePath(e.polyPlane, e), u) {

    var x = n.getSegmentSubPath(u.indices);
    if (x  &&  !(x.length < 1)) {

        x[0].polyPlane.cleanUp();
        var w = this.get2DProfile(c, u, n),
        P = [];
        for (v = 0; v < p.length; ++v) {

            var E = p[v],
            D = n.getSegmentSubPath(E);
            P = P.concat(D)
        }
    this.targetDocument = o.targetDocument  ||  n;
    var k = this._sweepPaths(n, w, c, u, h, p, d, f);
    if (this.targetDocument.isLightSlotDocument()) k.forEach((function(t) {

        if (N = l.targetDocument.addFaceData(t, m.AddFaceOperationEnum.none, {

            independent: !0,
            noCheckPath: !0,
            noEdgeConnectionMap: !0
        }), t.needAddSmoothEdge) {

        var e = N.paths[0];
        e.customData.smoothEdge = e.getIndices()[0].slice(), e.customData.smoothEdge.shift(), e.customData.isSmoothFace = !0
    } else if (t.smoothPointsSet) {

    var n = new g;
    t.smoothPointsSet.forEach((function(t) {

        for (var e = i.Math.generateUUID(), o = 0; o < t.length - 1; o++) {

            var r = l.targetDocument.verticeMap.contains(t[o]),
            a = l.targetDocument.verticeMap.contains(t[o + 1]);
            null  !=  r  &&  null  !=  a  &&  n.add(r, a, {

                smooth: !0,
                smoothSegmentInfo: {

                    segmentId: e
                }
        })
}
})), N.paths[0].markSmoothSegmentWithMap(n)
}
}));
else {

    var M = [],
    _ = new g,
    C = this.targetDocument;
    for (v = 0; k  &&  v < k.length; v++)
    for (var I = 0; I < k[v].length; I++) {

        for (var N, T = k[v][I], R = null, L = 0; L < P.length; ++L) {

            var O = P[L].polyPlane,
            A = O.plane.normal.clone().normalize(),
            z = T.plane.normal.clone().normalize();
            if (z.clone().sub(A).length() < .001  &&  Math.abs(T.plane.constant - O.plane.constant) < .001  ||  z.clone().add(A).length() < .001  &&  Math.abs(T.plane.constant + O.plane.constant) < .001) {

                var B = s.projection2DPaths(O.plane, T.paths),
                F = P[L].polyPath.projectTo2dPath(O.plane);
                if (s.hasInterSection(B, F)) {

                    R = P[L];
                    break
                }
        }
}
N = R ? C.addFaceData(T, m.AddFaceOperationEnum.doSubstract) : C.addFaceData(T, m.AddFaceOperationEnum.doUnion), M.push(N), this._handleForSweepOnSmoothPaths(C, T, N, _)
}
M.forEach((function(t) {

    t.markSmoothSegmentWithMap(_)
}))
}
}
}
}
}
}, function(t, e, n) {

var o = n(100),
r = (n(27).Recorder, function(t, e, n) {

    var r = t,
    i = e;
    "undefined"  !=  typeof window ? (CircuitsRecorder  &&  CircuitsRecorder.storeException(r, i), o.ajax({

        url: "/errors/log",
        type: "POST",
        data: {

            error: {

                url: document.URL,
                circuits_message: r,
                error_type: i.type,
                error_message: i.message,
                error_stack: i.stack,
                snapshot: n
            }
    },
beforeSend: function(t) {

    t.setRequestHeader("X-CSRF-Token", o('meta[name="csrf-token"]').attr("content"))
},
success: function(t) {
},
error: function(t, e, n) {

    console.error(i.stack)
}
}), "local.circuits.io"  ==  window.location.hostname  &&  console.error(e.stack)) : console.error(e.stack)
});
"undefined"  !=  typeof window  &&  (window.logError = r), t.exports = r
}, function(t, e, n) {

"use strict";
var o = n(29),
r = n(0),
i = n(7),
a = n(16),
s = n(3),
l = (n(21), n(1)),
c = n(24),
u = n(12),
h = function(t) {

    o.call(this, t), this.displaySettings.groupMesh = !0, this.displaySettings.showEdge = !1
};
h.Class = "HswLightBandDocument", h.HswLightBandDocumentVersion = "0.2", h.migrate = function(t, e) {

    o.migrate(t, e), h._migrateTo01(t, e), h._migrateTo02(t, e)
}, h.migrateTree = function(t, e) {

o.migrateTree(t, e)
}, i.registerModel(h.Class, h), h._migrateTo01 = function(t, e) {

void 0   == =  t.HswLightBandDocumentVersion  &&  (t.Class = h.Class, t.docId = s.uuid(), t.displaySettings.groupMesh = !0, t.displaySettings.showEdge = !1, t.HswLightBandDocumentVersion = "0.1")
}, h._migrateTo02 = function(t, e) {

"0.1"   == =  t.HswLightBandDocumentVersion  &&  (t.customData  &&  t.customData.refPaths  &&  e.parentDoc  &&  t.customData.refPaths.forEach((function(t) {

    t.startPoint  &&  t.startIndex  &&  t.startIndex  >=  0  &&  t.startIndex < e.parentDoc.vertices.length  &&  (t.startPoint = e.parentDoc.vertices[t.startIndex]), t.endPoint  &&  t.endIndex  &&  t.endIndex  >=  0  &&  t.endIndex < e.parentDoc.vertices.length  &&  (t.endPoint = e.parentDoc.vertices[t.endIndex])
})), t.HswLightBandDocumentVersion = "0.2")
}, (h.prototype = Object.create(o.prototype)).constructor = h, t.exports = h, h.prototype.cleanUp = function(t) {

this.parent  &&  this.parent.editor  &&  o.prototype.cleanUp.call(this, t)
}, h.prototype.isLightbandDocument = function() {

return !0
}, h.prototype._recreatingLightBand = function() {

var t = n(33),
e = this.customData,
o = this.docId,
r = this.parent;
r.removeChildDocument(o);
var i = r.getRootDocument(),
a = t.createLightBand(i.editor, r, e.refPaths, e.flipped, !1);
a ? r.renameChildDocument(a.docId, o) : c.error({

    msg: "Failed to create light band doc on cleanup."
})
}, h.prototype.fromJSON = function(t, e) {

h.migrate(t, e), o.prototype.fromJSON.call(this, t, e)
}, h._verticesToVector3ForPath = function(t) {

var e = t.startPoint,
n = t.endPoint;
e  &&  (t.startPoint = new THREE.Vector3(e.x, e.y, e.z)), n  &&  (t.endPoint = new THREE.Vector3(n.x, n.y, n.z))
}, h.prototype.cloneCustomData = function() {

function t(t) {

    var e = Object.assign({
    }, t);
return h._verticesToVector3ForPath(e), e
}
var e = Object.assign({
}, this.customData);
return e.refPaths  &&  (e.refPaths = e.refPaths.map((function(e) {

    return o = t(n = e), n.prevPath  &&  (o.prevPath = t(n.prevPath)), n.nextPath  &&  (o.nextPath = t(n.nextPath)), o;
    var n, o
}))), e
}, h.prototype.toJSON = function(t) {

var e = o.prototype.toJSON.call(this, t);
return e.HswLightBandDocumentVersion = h.HswLightBandDocumentVersion, e.Class = h.Class, e
}, h.prototype.applyMatrix = function(t) {

// Class: e
var e = function(e) {

    var n;
    e  &&  (e.startPoint  &&  ((n = new THREE.Vector3(e.startPoint.x, e.startPoint.y, e.startPoint.z)).applyMatrix4(t), this.verticeMap.toFixed(n), e.startPoint = n), e.endPoint  &&  ((n = new THREE.Vector3(e.endPoint.x, e.endPoint.y, e.endPoint.z)).applyMatrix4(t), this.verticeMap.toFixed(n), e.endPoint = n))
}.bind(this);
if (this.customData  &&  this.customData.refPaths)
for (var n = 0; n < this.customData.refPaths.length; n++) {

    var r = this.customData.refPaths[n];
    e(r), r.prevPath  &&  e(r.prevPath), r.nextPath  &&  e(r.nextPath)
}
o.prototype.applyMatrix.call(this, t)
}, h.prototype.getDisplaySettings = function(t) {

if (!t) return this.displaySettings;
var e = {
};
return _.extend(e, t), e.faceRenderOrder = r.RENDER_ORDER.LIGHTBAND_FACE, e.edgeRenderOrder = r.RENDER_ORDER.LIGHTBAND_EDGE, e.facePriority = r.RAYCAST_PRIORITY.LIGHTBNAD_PLANE, e.edgePriority = r.RAYCAST_PRIORITY.LIGHTBAND_EDGE, e.showFace = !0, _.extend(e, this.displaySettings), e
}, h.prototype.getGraphicsData = function(t, e, r, i) {

var s = o.prototype.getGraphicsData.call(this, t, e, !1, i);
if (t  &&  s.faces.forEach((function(t) {

    t  &&  t.sketchModelData  &&  (t.sketchModelData.type = a.MeshType.Lightband)
})), !this.isTemp) {

var l = new h;
l.docId = this.docId, l.setFastCompute(!0), l.isTemp = !0;
var c = 3;
switch (this.getRootDocument().unit) {

    case "m":
    c = .03;
    break;
    case "mm":
    c = 30
}
if (s.faces.length > 0) {

    for (var p = 0; p < this.polyPlanes.length; p++)
    for (var d = this.polyPlanes[p], f = 0; f < d.length; f++) {

        var m = d.get(f),
        g = m.get3DPath(),
        v = (new THREE.Plane).copy(m.polyPlane.plane);
        v.normal.dot(m.targetNormal) < 0  &&  v.negate();
        var y = new u(m.polyPlane.xRay, v, g, m.targetNormal, m.customData),
        b = l.addFaceData(y, void 0, {

            independent: !0
        });
    if (b) try {

        var x = b.get(0),
        w = new(n(51))(l);
        w.selectedPaths = [x], w.doExtrusionWithValue(c, {

            needNotMerge: !0
        })
} catch (t) {
}
}
var P = l.getGraphicsData(t, e, r, i);
P  &&  (s.faces[0].auxiliaryFacesForPick = P.faces)
}
}
return s
}, h.prototype.onDependencyChanged = function(t, e) {

if (t  &&  e  &&  this.parent  ==  t) {

    var n = void 0,
    o = e.verticesChangedMap,
    r = e.indicesChangedMap;
    r ? n = this._updateCustomDataByReplacedIndices(r) : o  &&  (n = e.fromApplyMatrix ? {

        isChanged: !0
    } : this._updateCustomDataByReplacedVertices(o)), n  &&  !n.isRemoved ? n.isChanged  &&  this._recreatingLightBand() : this.parent.removeChildDocument(this.docId)
}
}, h.prototype._updateCustomDataByReplacedIndices = function(t) {

var e = !1,
n = !1,
o = this.customData.refPaths;
if (o  &&  !(o.length  <=  0)) {

    for (var r = 0; r < o.length; r++) {

        var i = o[r],
        a = this._updatePathByReplacedIndices(t, i);
        if (e = e  ||  a.isRemoved, n = n  ||  a.isChanged, e) break
    }
return {

    isRemoved: e,
    isChanged: n
}
}
}, h.prototype._updatePathByReplacedIndices = function(t, e) {

var n = !1,
o = !1,
r = this._updateAtomPathByReplacedIndices(t, e);
return n = n  ||  r.isRemoved, o = o  ||  r.isChanged, e.prevPath  &&  (r = this._updateAtomPathByReplacedIndices(t, e.prevPath), n = n  ||  r.isRemoved, o = o  ||  r.isChanged), e.nextPath  &&  (r = this._updateAtomPathByReplacedIndices(t, e.nextPath), n = n  ||  r.isRemoved, o = o  ||  r.isChanged), {

    isRemoved: n,
    isChanged: o
}
}, h.prototype._updateAtomPathByReplacedIndices = function(t, e) {

var n = this.parent,
o = e.startIndex,
r = e.endIndex,
i = t[o],
a = t[r],
s = !1,
c = !1;
if (void 0   == =  i  ||  void 0   == =  a) s = !0;
else {

    e.startIndex = i, e.endIndex = a;
    var u = n.vertices[i],
    h = n.vertices[a],
    p = e.startPoint;
    p  &&  l.isPointEqual(u, p)  ||  (c = !0, e.startPoint = u.clone());
    var d = e.endPoint;
    d  &&  l.isPointEqual(h, d)  ||  (c = !0, e.endPoint = h.clone())
}
return {

    isRemoved: s,
    isChanged: c
}
}, h.prototype._updateCustomDataByReplacedVertices = function(t) {

this.parent;
var e = !1,
n = !1,
o = this.customData.refPaths;
if (o  &&  !(o.length  <=  0)) {

    for (var r = 0; r < o.length; r++) {

        var i = o[r],
        a = this._updatePathByReplacedVertices(t, i);
        e = e  ||  a.isRemoved, n = n  ||  a.isChanged
    }
return {

    isRemoved: e,
    isChanged: n
}
}
}, h.prototype._updatePathByReplacedVertices = function(t, e) {

var n = !1,
o = !1,
r = this._updateAtomPathByReplacedVertices(t, e);
return n = n  ||  r.isRemoved, o = o  ||  r.isChanged, e.prevPath  &&  (r = this._updateAtomPathByReplacedVertices(t, e.prevPath), n = n  ||  r.isRemoved, o = o  ||  r.isChanged), e.nextPath  &&  (r = this._updateAtomPathByReplacedVertices(t, e.nextPath), n = n  ||  r.isRemoved, o = o  ||  r.isChanged), {

    isRemoved: n,
    isChanged: o
}
}, h.prototype._updateAtomPathByReplacedVertices = function(t, e) {

var n = this.parent,
o = !1,
r = !1,
i = e.startPoint,
a = e.endPoint;
if (!i  ||  !a) return {

    isRemoved: o,
    isChanged: r
};
var s = t.getVertexData(i, "target");
if (s) {

    l.isPointEqual(i, s)  ||  (r = !0, e.startPoint = s.clone());
    var c = n.verticeMap.contains(s);
    e.startIndex  ! ==   c  &&  (e.startIndex = c)
} else void 0   == =  (p = n.verticeMap.contains(i)) ? o = !0 : e.startIndex  ! ==   p  &&  (e.startIndex = p);
var u = t.getVertexData(a, "target");
if (u) {

    l.isPointEqual(a, u)  ||  (r = !0, e.endPoint = u.clone());
    var h = n.verticeMap.contains(u);
    h  ! ==   e.endIndex  &&  (e.endIndex = h)
} else {

var p;
void 0   == =  (p = n.verticeMap.contains(a)) ? o = !0 : e.endIndex  ! ==   p  &&  (e.endIndex = p)
}
return {

    isRemoved: o,
    isChanged: r
}
}, h.prototype.getReferencedVertices = function() {

var t = this.getReferencedIndices();
if (!t) return t;
var e = t[this.parent].map((function(t) {

    return this.parent.vertices[t]
})),
n = new Map;
return n.set(this.parent, e), n
}, h.prototype.getReferencedIndices = function() {

var t = this.customData;
if (t  &&  this.parent  &&  t.refPaths) {

    var e = new Set;
    t.refPaths.forEach((function(t) {

        e.add(t.startIndex), e.add(t.endIndex)
    }));
var n = [];
e.forEach((function(t) {

    n.push(t)
}));
var o = new Map;
return o.set(this.parent, n), o
}
}, h.prototype.onBeforeAddedInDocument = function(t) {

if (this.parent   == =  t) return !0;
if (!this.customData  ||  !this.customData.refPaths) return !0;
var e = !0;
return this.customData.refPaths.forEach(function(n) {

    var o = this._updatePathByDocument(n, t);
    e = e  &&  o
}.bind(this)), e
}, h.prototype._updatePathByDocument = function(t, e) {

var n = !0,
o = this._updateAtomPathByDocument(t, e);
return n = n  &&  o, t.prevPath  &&  (o = this._updateAtomPathByDocument(t.prevPath, e), n = n  &&  o), t.nextPath  &&  (o = this._updateAtomPathByDocument(t.nextPath, e), n = n  &&  o), n
}, h.prototype._updateAtomPathByDocument = function(t, e) {

var n = t.startPoint,
o = t.endPoint;
if (!n  ||  !o) return !1;
var r = e.verticeMap.contains(n),
i = e.verticeMap.contains(o);
return void 0  ! ==   r  &&  void 0  ! ==   i  &&  (t.startIndex = r, t.endIndex = i, !0)
}
}, function(t, e, n) {

"use strict";
var o = n(42),
r = n(7),
i = n(3),
a = n(1),
s = n(14),
l = n(16),
c = function(t) {

    o.call(this, t)
};
c.Class = "HswLightSlotDocument", c.HswLightSlotDocumentVersion = "0.2", (c.prototype = Object.create(o.prototype)).constructor = c, c.prototype.fromJSON = function(t, e) {

    var n;
    (c.migrate(t, e), o.prototype.fromJSON.call(this, t, e), t.selectedPathData)  &&  (this.selectedPathData = {
    }, this.selectedPathData.pointsSet = t.selectedPathData.pointsSet.map((function(t) {

    return t.map((function(t) {

        return new THREE.Vector3(t.x, t.y, t.z)
    }))
})), n = t.selectedPathData.smoothMaps.map((function(t) {

return (new s).fromJSON(t, e)
})), this.selectedPathData.indicesSet = t.selectedPathData.indicesSet, this.selectedPathData.smoothMaps = n);
this.polyId = t.polyId
}, r.registerModel(c.Class, c), c.prototype.toJSON = function(t) {

var e = o.prototype.toJSON.call(this, t);
return this.selectedPathData  &&  (e.selectedPathData = {
}, e.selectedPathData.smoothMaps = this.selectedPathData.smoothMaps.map((function(t) {

return t.toJSON()
})), e.selectedPathData.pointsSet = this.selectedPathData.pointsSet, e.selectedPathData.indicesSet = this.selectedPathData.indicesSet), e.polyId = this.polyId, e.HswLightSlotDocumentVersion = c.HswLightSlotDocumentVersion, e.Class = c.Class, e
}, c.prototype.setMaterialData = function(t) {

for (var e = 0; e < this.polyPlanes.length; e++)
for (var n = this.polyPlanes[e], o = 0; o < n.length; o++) n.get(o).customData.fpMaterialData = t;
this.customData.materialData = t
}, c.prototype.getGraphicsData = function(t, e, n, r) {

var i = this,
a = o.prototype.getGraphicsData.call(this, t, e, n, r);
return t  &&  (a.faces.forEach((function(t) {

    t  &&  t.sketchModelData  &&  t.sketchModelData.documentId  ==  i.docId  &&  (t.sketchModelData.type = l.MeshType.LightSlot)
})), a.edges.forEach((function(t) {

t  &&  t.sketchModelData  &&  t.sketchModelData.documentId  ==  i.docId  &&  (t.sketchModelData.type = l.MeshType.LightSlot)
}))), a
}, c.prototype.cleanUp = function(t) {

this.parent  &&  this.parent.editor  &&  o.prototype.cleanUp.call(this, t)
}, c.prototype.isLightSlotDocument = function() {

return !0
}, c.migrate = function(t, e) {

o.migrate(t, e), c._migrateTo01(t, e), c._migrateTo02(t, e)
}, c.migrateTree = function(t, e) {

o.migrateTree(t, e)
}, c._migrateTo01 = function(t, e) {

void 0   == =  t.HswLightSlotDocumentVersion  &&  (t.Class = c.Class, t.docId = i.uuid(), t.HswLightSlotDocumentVersion = "0.1")
}, c._migrateTo02 = function(t, e) {

"0.1"   == =  t.HswLightSlotDocumentVersion  &&  (t.HswLightSlotDocumentVersion = "0.2")
}, c.prototype.onDependencyChanged = function(t, e) {

if (t  &&  e  &&  this.selectedPathData  &&  this.parent  ==  t) {

    var n = void 0,
    o = (e.verticesChangedMap, e.indicesChangedMap);
    o  &&  (n = this._getReplacedInfoByIndices(o, !0))  &&  (n.newIndices.length  &&  (this.selectedPathData.indicesSet = n.newIndices), n.newVertices.length  &&  (this.selectedPathData.pointsSet = n.newVertices))
}
}, c.prototype._getReplacedInfoByIndices = function(t, e) {

var o = n(52);
if (this.selectedPathData) {

    var r = this.selectedPathData.indicesSet,
    i = this.selectedPathData.pointsSet;
    if (i  &&  !(i.length  <=  0)  ||  i  &&  !(i.length  <=  0)) {

        var s = [],
        l = [],
        c = !1,
        u = !1;
        if (r  &&  r.length > 0)
        for (var h = 0; h < r.length; h++) {

            for (var p = r[h], d = [], f = [], m = 0; m < p.length; m++) {

                var g = t[p[m]];
                if (void 0   == =  g  &&  (c = !0, e)) break;
                d.push(g);
                var v = this.parent.vertices[g];
                if (f.push(v.clone()), u  ||  g   == =  p[m]  ||  (u = !0), !u  &&  i  &&  i.length > 0) {

                    var y = i[h][m],
                    b = new THREE.Vector3(y.x, y.y, y.z);
                    a.isPointEqual(b, v)  ||  (u = !0)
                }
        }
    l.push(d), s.push(f)
} else s = i.map((function(t) {

return t.map((function(t) {

    return new THREE.Vector3(t.x, t.y, t.z)
}))
})), l = o.getPathIndices(this.parent, s), u = !0;
return {

    someRemoved: c,
    someChanged: u,
    newVertices: s,
    newIndices: l
}
}
}
}, t.exports = c
}, function(t, e, n) {

"use strict";
n(5);
var o = n(3),
r = function(t) {

    this.document = t, this.segmentId = o.uuid()
};
r.isTheSameSegment = function(t, e) {

    t = t  &&  "string"  ==  typeof t ? JSON.parse(t) : t, e = e  &&  "string"  ==  typeof e ? JSON.parse(e) : e;
    var n = !0;
    return null  !=  t  &&  null  !=  t.segmentId  &&  null  !=  e  &&  null  !=  e.segmentId  &&  (n = t.segmentId   == =  e.segmentId), n
}, r.prototype.isTheSameSegment = function(t) {

var e = t;
return t instanceof r  &&  (e = t.toJSON()), r.isTheSameSegment(this.toJSON(), e)
}, r.prototype.toJSON = function() {

return {

    segmentId: this.segmentId
}
}, t.exports = r
}, function(t, e, n) {

"use strict";
var o = n(3),
r = n(5),
i = n(12),
a = n(22),
s = n(0),
l = n(7),
c = n(2),
u = n(10),
h = n(21),
p = n(86),
d = n(14),
f = (n(90), n(91)),
m = n(4),
g = n(19),
v = n(18),
y = n(1),
b = n(6),
x = n(16),
w = n(94),
P = n(11),
E = n(23),
S = n(113),
D = P.instance,
k = n(20),
M = (n(48).Collections.HashMap, n(48).Collections.HashMap, n(57)),
_ = n(40),
C = function t(e) {

    this.vertices = [], this.polyPlanes = [], this.guideLines = [], this.backgroundContents = [], this.verticeMap = new a(this.vertices), this.docId = e  ||  o.uuid(), this.docId = this.docId.split("/").join("_"), this.version = t.SketchDocumentVersion, this.onDocumentChangeCallback = void 0, this.updatePersistantDataHandler = void 0, this.coordinateSystem = {

        upNormal: new r.Vector3(0, 1, 0),
        xRay: new r.Vector3(1, 0, 0),
        yRay: new r.Vector3(0, 0, 1)
    }, this.children = {
}, this.displaySettings = {

visible: !0,
groupMesh: !1,
showEdge: !0
}, this.meshDisplaySettings = {
}, this.customData = {
}, this.editor = void 0, this.parent = void 0, this.isActive = !1, this.isDuringFastComputation = !1, this.needsRendering = !1, this.sharedEdgeRelationMap = {
}
};

function I(t, e, n, o) {

    var r = new u(e.plane, t, e.xRay);
    return r.addNewPath3d(e.paths, e.targetNormal, e.customData, n, o), r
}

function N(t, e, n) {

    return t.addNewPath3d(e.paths, e.targetNormal, e.customData, n), t
}
t.exports = C, C.Class = "SketchDocument", C.SketchDocumentVersion = "0.7", C.migrate = function(t, e) {

    t  &&  (null  ==  t.originalSketchDocumentVersion  &&  (t.originalSketchDocumentVersion = t.SketchDocumentVersion), (e = e  ||  {
    }).originalVersion = t.SketchDocumentVersion, C._migrateTo01(t, e), C._migrateTo02(t, e), C._migrateTo03(t, e), C._migrateTo04(t, e), C._migrateTo05(t, e), C._migrateTo06(t, e), C._migrateTo07(t, e))
}, C._migrateTo01 = function(t, e) {

void 0   == =  t.SketchDocumentVersion  &&  (t.Class = C.Class, t.SketchDocumentVersion = "0.1")
}, C._migrateTo02 = function(t, e) {

"0.1"   == =  t.SketchDocumentVersion  &&  (t.displaySettings = {

    visible: !0,
    groupMesh: !1,
    showEdge: !0
}, void 0  ! ==   t.visible  &&  (t.displaySettings.visible = t.visible), void 0  ! ==   t.showEdges  &&  (t.displaySettings.showEdge = t.showEdges), void 0  ! ==   t.groupMeshes  &&  (t.displaySettings.groupMesh = t.groupMeshes), void 0  ! ==   t.editable  &&  delete t.editable, t.SketchDocumentVersion = "0.2")
}, C._migrateTo03 = function(t, e) {

if ("0.2"   == =  t.SketchDocumentVersion) {

    var n = w.getAllPolyPathsFromDocJson(t),
    o = new Map,
    r = 1;
    n.forEach((function(t) {

        var e = o.get(t.id);
        e  ||  (e = [], o.set(t.id, e)), e.push(t), r = Math.max(r, Number(t.id))
    })), o.forEach((function(t, e) {

    if (!(t.length  <=  1))
    for (var n = 1; n < t.length; n++) t[n].id = String(++r)
})), t.SketchDocumentVersion = "0.3"
}
}, C._migrateTo04 = function(t, e) {

"0.3"   == =  t.SketchDocumentVersion  &&  (e.originalVersion  &&  e.originalVersion  >=  "0.1"  &&  C._fixDuplicatePolyPlanesDueCopyPaste(t), t.SketchDocumentVersion = "0.4")
}, C._migrateTo05 = function(t, e) {

"0.4"   == =  t.SketchDocumentVersion  &&  (t.SketchDocumentVersion = "0.5")
}, C._migrateTo06 = function(t, e) {

"0.5"   == =  t.SketchDocumentVersion  &&  (t.SketchDocumentVersion = "0.6")
}, C._migrateTo07 = function(t, e) {

"0.6"   == =  t.SketchDocumentVersion  &&  ("HswMoldingDocument"  !=  t.Class  &&  t.polyPlanes  &&  1  ==  e.fromLoad  &&  t.polyPlanes.forEach((function(e) {

    e.paths.forEach((function(e) {

        if (e.customData  &&  e.customData.fpMaterialData  &&  null  !=  e.customData.fpMaterialData.flipY  &&  e.subPaths.length > 0) {

            var n = e.subPaths[0];
            if (n.indices  &&  n.indices.length > 1) {

                var o = n.indices.map((function(e) {

                    var n = t.vertices[e];
                    return new r.Vector3(n[0], n[1], n[2])
                })),
            i = (new r.Vector3).subVectors(o[1], o[0]).normalize(),
            a = s.getReasonableXRay(new r.Vector3(e.targetNormal[0], e.targetNormal[1], e.targetNormal[2]), o);
            if (!y.isSameDirection(i, a)) {

                var l = a.angleTo(i);
                a.clone().cross(i) > 0  &&  (l = -l), e.customData.fpMaterialData.rotation = e.customData.fpMaterialData.rotation  ||  0, e.customData.fpMaterialData.rotation  +=  180 * l / Math.PI
            }
        e.customData.fpMaterialData.flipY = !e.customData.fpMaterialData.flipY
    }
}
}))
})), t.SketchDocumentVersion = "0.7")
}, C.migrateTree = function(t, e) {

if (t  &&  l.classMap[t.Class]) {

    l.classMap[t.Class].migrate(t, e);
    var n = {
    };
e  &&  k.extend(n, e), n.parentDoc = t, t.polyPlanes.forEach((function(t) {

    l.classMap[t.Class]  &&  l.classMap[t.Class].migrateTree(t, n)
}));
var o = t.children;
if (o) {

    var r = [];
    for (var i in o)
    if (-1  !=  i.indexOf("molding<")) {

        var a = i.replace("molding<", "").replace(">", "");
        (-1  !=  a.indexOf("molding<")  ||  o[a])  &&  r.push(i)
    }
for (var i in r.forEach((function(t) {

    delete o[t]
})), o) l.classMap[o[i].Class]  &&  l.classMap[o[i].Class].migrateTree(o[i], n)
}
}
}, C._fixDuplicatePolyPlanesDueCopyPaste = function(t) {

var e = [];
t.polyPlanes.forEach((function(t) {

    var n, o = t.plane.normal,
    i = new r.Vector3(o[0], o[1], o[2]),
    a = (new r.Plane).set(i, t.plane.constant),
    l = e.find((function(t) {

        return s.isTheSamePlane(t.plane, a)
    }));
l ? n = l.polyPlanes : (n = [], e.push({

    plane: a,
    polyPlanes: n
})), n.push(t)
})), e.forEach((function(e) {

if (!(e.polyPlanes.length  <=  1))
for (var n = e.polyPlanes[0], o = 1; o < e.polyPlanes.length; o++) {

    var r = e.polyPlanes[o];
    r.paths.forEach((function(t) {

        n.paths.push(t)
    }));
var i = t.polyPlanes.indexOf(r);
t.polyPlanes.splice(i, 1)
}
}))
}, l.registerModel(C.Class, C), C.prototype.setEditor = function(t) {

this.editor = t, t  &&  (this.coordinateSystem = t.coordinateSystem, this.coordinateSystem.yRay = t.coordinateSystem.xRay.clone().cross(t.coordinateSystem.upNormal).normalize())
}, C.prototype.getPolyPathByUserDefinedId = function(t) {

for (var e = this.getPolyPathes(!0), n = void 0, o = 0; o < e.length; ++o) {

    var r = e[o];
    if (r.customData.userDefinedId   == =  t) {

        n = r;
        break
    }
}
return n
}, C.prototype.getPolyPathById = function(t) {

for (var e = this.getPolyPathes(!0), n = void 0, o = 0; o < e.length; ++o) {

    var r = e[o];
    if (r.id   == =  t) {

        n = r;
        break
    }
}
return n
}, C.prototype.setAsActive = function() {

this.isActive = !0;
var t = this.getRootDocument();
t.isActive = t   == =  this, t.getAllChildDocuments().forEach((function(t) {

    t  ! ==   this  &&  (t.isActive = !1)
}), this)
}, C.prototype.getActiveDocument = function() {

var t = this.getRootDocument();
if (t.isActive) return t;
for (var e = t.getAllChildDocuments(), n = 0; n < e.length; ++n) {

    var o = e[n];
    if (o.isActive) return o
}
return this.getRootDocument()
}, C.prototype.getRootDocument = function() {

return this.parent ? this.parent.getRootDocument() : this
}, C.prototype.createMesh = function(t, e, n) {

this.meshDisplaySettings = t, this.sortSmoothPaths().forEach((function(t) {

    for (var e = s.getChainedPolyPaths(t), n = !1, o = 0; o < e.length; ++o)
    if (e[o].needsRendering) {

        n = !0;
        break
    }
n  &&  e.forEach((function(t) {

    t.needsRendering = !0
}))
}), this);
var o = this.getDisplaySettings(t);
return o.groupMesh ? this.createGroupMesh(o, e, n) : this.createUngroupMesh(o, e, n)
}, C.prototype.setFastCompute = function(t) {

for (var e in this.isDuringFastComputation = t, this.children) this.children[e].setFastCompute(t)
}, C.prototype.createContentMesh = function(t, e, n, o) {

var r = {

    addedMeshes: {
    },
updatedMeshes: {
},
removedMeshes: {
},
unchangedMeshes: {
}
};
for (var i in this.children) {

    var a = this.children[i],
    s = a.createContentMesh(t, e, n, o);
    s  &&  (r.addedMeshes = Object.assign(r.addedMeshes, s.addedMeshes), r.updatedMeshes = Object.assign(r.updatedMeshes, s.updatedMeshes), r.removedMeshes = Object.assign(r.removedMeshes, s.removedMeshes), r.unchangedMeshes = Object.assign(r.unchangedMeshes, s.unchangedMeshes), delete n[l = a.getGraphicsPath()])
}
for (var l in n) {

    var c = l.split("/").length,
    u = this.getGraphicsPath(),
    h = u.split("/").length;
    0   == =  l.indexOf(u)  &&  c - h  ==  1  &&  (r.removedMeshes[l] = n[l], delete n[l])
}
return r
}, C.prototype.createUngroupMesh = function(t, e, n) {

var o = {

    addedMeshes: {
    },
updatedMeshes: {
},
removedMeshes: {
},
unchangedMeshes: {
}
};
if (!t.visible) return o;
for (var r = n  &&  !0   == =  n.forceRendering, i = 0; i < this.polyPlanes.length; i++)
for (var a = this.polyPlanes[i], s = 0; s < a.length; s++) {

    var l = a.get(s),
    c = l.getGraphicsPath();
    if (l.needsRendering  ||  r) {

        var u, h = function() {

            f = l.createMesh(t);
            var n = l.createMixPaintMesh(t),
            r = l.getMixGraphicPaths();
            if (!f) return l.needsRendering = !1, "continue";
            n  &&  n.length  &&  r  &&  r.length  &&  (n.forEach((function(t, n) {

                var i = [];
                t  &&  t.faceMesh  &&  (t.faceMesh.parentFaceMesh = f.faceMesh, i.push(t.faceMesh)), i.length  &&  (null  !=  e[r[n]] ? o.updatedMeshes[r[n]] = i : o.addedMeshes[r[n]] = i)
            })), r.forEach((function(t) {

            delete e[t]
        }))), u = [], f.faceMesh  &&  (n  &&  n.length  &&  (f.faceMesh.parentBgMesh = !0, f.faceMesh.childMeshes = [], n.forEach((function(t) {

        t  &&  t.faceMesh  &&  f.faceMesh.childMeshes.push(t.faceMesh)
    }))), u.push(f.faceMesh)), f.edgeMesh  &&  u.push(f.edgeMesh), null  !=  e[c] ? o.updatedMeshes[c] = u : o.addedMeshes[c] = u
}();
if ("continue"   == =  h) continue
} else if (e[c]) {

o.unchangedMeshes[c] = e[c];
var p = l.getMixGraphicPaths();
p  &&  p.length  &&  p.forEach((function(t) {

    o.unchangedMeshes[t] = e[t], delete e[t]
}))
}
delete e[c], l.needsRendering = !1
}
if (this.needsRendering = !1, this.getRootDocument()   == =  this) {

    for (i = 0; i < this.guideLines.length; i++) {

        var d = this.guideLines[i];
        c = d.getGraphicsPath(), null  !=  e[c]  &&  (n  ||  (n = new Object), n.dashSize = e[c][0].material.dashSize, n.gapSize = e[c][0].material.gapSize);
        var f = d.createMesh(t, n);
        d.needsRendering  ||  r ? null  !=  e[c] ? o.updatedMeshes[c] = [f.mesh] : o.addedMeshes[c] = [f.mesh] : e[c]  &&  (o.unchangedMeshes[c] = e[c]), delete e[c], d.needsRendering = !1
    }
for (i = 0; i < this.backgroundContents.length; i++) {

    var m = this.backgroundContents[i];
    c = m.getGraphicsPath(), f = m.createMesh(t, n), m.needsRendering ? null  !=  e[c] ? o.updatedMeshes[c] = [f.mesh] : o.addedMeshes[c] = [f.mesh] : e[c]  &&  (o.unchangedMeshes[c] = e[c]), delete e[c], m.needsRendering = !1
}
}
for (var g in this.children) {

    var v = this.children[g],
    y = v.createMesh(t, e, n);
    y  &&  (o.addedMeshes = Object.assign(o.addedMeshes, y.addedMeshes), o.updatedMeshes = Object.assign(o.updatedMeshes, y.updatedMeshes), o.removedMeshes = Object.assign(o.removedMeshes, y.removedMeshes), o.unchangedMeshes = Object.assign(o.unchangedMeshes, y.unchangedMeshes), c = v.getGraphicsPath(), delete e[c])
}
for (var c in e) {

    var b = c.split("/").length,
    x = this.getGraphicsPath(),
    w = x.split("/").length;
    0  ! ==   c.indexOf(x)  ||  b - w  !=  1  &&  b  ! ==   w  ||  (o.removedMeshes[c] = e[c], delete e[c])
}
return o
}, C.prototype.createGroupMesh = function(t, e, n) {

var o = {

    addedMeshes: {
    },
updatedMeshes: {
},
removedMeshes: {
},
unchangedMeshes: {
}
};
if (!t.visible) return o;
var r = n  &&  !0   == =  n.forceRendering;
r = !(!r  &&  !this.needsRendering);
var i = this.getPolyPathes(!0, !0);
if (!r)
for (var a = 0; a < i.length; a++)
if ((p = i[a]).needsRendering) {

    r = !0;
    break
}
var s = this.getGraphicsPath(),
l = [],
c = [],
u = [],
h = [];
if (!0   == =  r)
for (a = 0; a < i.length; a++) {

    var p;
    (p = i[a]).needsRendering = !1;
    var d = p.document.getDisplaySettings(t),
    f = p.createMesh(d);
    f  &&  (f.faceMesh  &&  (f.faceMesh.sketchModelData.isBackgroundObject ? u.push(f.faceMesh) : l.push(f.faceMesh)), f.edgeMesh  &&  (f.edgeMesh.sketchModelData.isBackgroundObject ? h.push(f.edgeMesh) : c.push(f.edgeMesh)))
} else if (e[s]  &&  (o.unchangedMeshes[s] = e[s], this.parent  &&  this.parent.isTextDocument()  &&  this.parent.textXRay  &&  null  !=  this.customData.textOffset  &&  null  !=  this.customData.initialTextOffset)) {

var m = this.parent.textXRay.clone().normalize().multiplyScalar(this.customData.textOffset - this.customData.initialTextOffset);
e[s].forEach((function(t) {

    t.position.copy(m)
}))
}
var g = [];
if (l.length > 0  &&  this.groupMeshes(g, l, !0, !1, t), c.length > 0  &&  this.groupMeshes(g, c, !1, !1, t), u.length > 0  &&  this.groupMeshes(g, u, !0, !0, t), h.length > 0  &&  this.groupMeshes(g, h, !1, !0, t), this.needsRendering = !1, r)
for (var s in e[s] ? o.updatedMeshes[s] = g : o.addedMeshes[s] = g, e) {

    var v = s.split("/").length,
    y = this.getGraphicsPath(),
    b = y.split("/").length;
    0  ! ==   s.indexOf(y)  ||  v - b  !=  1  &&  v  ! ==   b  ||  (o.removedMeshes[s] = e[s], delete e[s])
}
var w = {

    model: this,
    document: this,
    materialId: "group.content",
    isBackgroundObject: !1,
    type: x.MeshType.GroupContent
},
P = this.createContentMesh(w, t, e, n);
return o.addedMeshes = Object.assign(o.addedMeshes, P.addedMeshes), o.updatedMeshes = Object.assign(o.updatedMeshes, P.updatedMeshes), o.removedMeshes = Object.assign(o.removedMeshes, P.removedMeshes), o.unchangedMeshes = Object.assign(o.unchangedMeshes, P.unchangedMeshes), o
}, C.prototype.getDisplaySettings = function(t) {

if (!t) return this.displaySettings;
var e = {
};
return k.extend(e, t), e.faceRenderOrder = s.RENDER_ORDER.COMMON_FACE, e.edgeRenderOrder = s.RENDER_ORDER.COMMON_EDGE, e.facePriority = s.RAYCAST_PRIORITY.FOREGROUND_PLANE, e.edgePriority = s.RAYCAST_PRIORITY.FOREGROUND_EDGE, k.extend(e, this.displaySettings), e
}, C.prototype.getPolyPathFromSegments = function(t) {

for (var e = [], n = 0; n < this.polyPlanes.length; n++)
for (var o = this.polyPlanes[n], r = 0; r < o.length; r++)
for (var i = o.get(r), a = 0; a + 1 < t.length; a++) {

    var s = t[a],
    l = t[a + 1];
    null  !=  s  &&  null  !=  l  &&  i.contains(s, l)  &&  e.push(i)
}
for (var c in this.children) {

    var u = this.children[c].getPolyPathFromSegments(t);
    e = e.concat(u)
}
return e
}, C.prototype.getPolyPathes = function() {

for (var t = !(arguments.length > 0  &&  void 0  ! ==   arguments[0])  ||  arguments[0], e = arguments.length > 1  &&  void 0  ! ==   arguments[1]  &&  arguments[1], n = arguments.length > 2  &&  void 0  ! ==   arguments[2]  &&  arguments[2], o = [], r = {
}, i = 0; i < this.polyPlanes.length; i++)
for (var a = this.polyPlanes[i], s = 0; s < a.length; s++) {

    var l = a.get(s);
    r[l.id] = l, o.push(l)
}
if (t)
for (var c in this.children) {

    var u = this.children[c];
    if (e  ||  !u.isTextDocument()  &&  !u.isMoldingDocument()  &&  !u.isLightbandDocument()) {

        var h = u.getPolyPathes(t, e, n);
        (o = o.concat(h)).idMap  &&  n  &&  Object.assign(r, o.idMap)
    }
}
return n  &&  (o.idMap = r), o
}, C.prototype.getEditablePolyPathes = function() {

for (var t = [], e = 0; e < this.polyPlanes.length; e++)
for (var n = this.polyPlanes[e], o = 0; o < n.length; o++) {

    var r = n.get(o);
    t.push(r)
}
for (var i in this.children) {

    var a = this.children[i];
    if (!a.isGroupDocument()) {

        var s = a.getPolyPathes();
        t = t.concat(s)
    }
}
return t
}, C.prototype.groupMeshes = function(t, e, n, r, i) {

var a = this;
if (t  &&  e  &&  !(e.length  <=  0)) {

    var s = {
    },
l = !1;
for (var c in e.forEach((function(t) {

    var e = t.sketchModelData.materialId;
    s[e]  ||  (s[e] = []), s[e].push(t), t.visible  &&  (l = !0)
})), s) {

var u = s[c],
h = n ? P.FaceID.Group + c : P.LineID.Group + c,
p = o.mergeMesh(h, u, this, {

    visible: l
});
p  &&  p.forEach((function(e) {

    var o = n ? D.getFaceMaterial(h, {

        visible: e.material.visible
    }, {

    editor: a.editor  ||  a.parent.editor
}) : D.getLineMaterial(h, {

visible: e.material.visible
});
n  &&  i.showMaterial  ||  (e.material = o), e.sketchModelData = {

    model: a,
    document: a,
    materialId: h,
    isBackgroundObject: r,
    type: n ? x.MeshType.GroupFace : x.MeshType.GroupEdge
}, a.parent  &&  a.parent.isTextDocument()  &&  (e.sketchModelData.type = x.MeshType.Text), e.visible = l, t.push(e)
}))
}
}
}, C.prototype.createChildDocument = function(t, e) {

var o = n(30);
if (t.docId  &&  this.children[t.docId]) return this.children[t.docId];
var r = C.Class;
t.Class ? r = t.Class : "background"   == =  t.docId  &&  (r = o.Class);
var i = l.loadModel(r, t, e);
return i  &&  this.addChildDocument(i), i
}, C.prototype.getAllChildDocuments = function() {

var t = Object.values(this.children);
return t.forEach((function(e) {

    t = t.concat(e.getAllChildDocuments())
})), t
}, C.prototype.addChildDocument = function(t) {

if (t  &&  t.onBeforeAddedInDocument(this)) return this.children[t.docId] = t, t.parent = this, t.unit = this.unit, t.isDuringFastComputation  ||  (t.isDuringFastComputation = this.isDuringFastComputation), t.editor = this.editor, t
}, C.prototype.onBeforeAddedInDocument = function(t) {

return !0
}, C.prototype.renameChildDocument = function(t, e) {

t  &&  this.children[t]  &&  e  &&  null  ==  this.children[e]  &&  (this.children[e] = this.children[t], this.children[e].docId = e, this.children[t] = void 0, delete this.children[t])
}, C.prototype.getChildDocument = function(t) {

var e = arguments.length > 1  &&  void 0  ! ==   arguments[1]  &&  arguments[1],
n = null;
if (t  &&  (n = this.children[t]), !n  &&  e)
for (var o = Object.values(this.children), r = 0; r < o.length  &&  !(n = o[r].getChildDocument(t, e)); ++r);
return n
}, C.prototype.removeChildDocument = function(t) {

this.children[t]  &&  delete this.children[t]
}, C.prototype.createBackgroundDocument = function() {

var t = new(n(30));
return this.addChildDocument(t), t
}, C.prototype.isBackgroundDocument = function() {

return !1
}, C.prototype.isMoldingDocument = function() {

return !1
}, C.prototype.isLightbandDocument = function() {

return !1
}, C.prototype.isContentDocument = function() {

return !1
}, C.prototype.isGroupDocument = function() {

return !1
}, C.prototype.isLightSlotDocument = function() {

return !1
}, C.prototype.isTextDocument = function() {

return !1
}, C.prototype.getPolyplanesForProjection = function() {

var t = [];
for (var e in t = t.concat(this.polyPlanes), this.children) {

    var n = this.children[e].getPolyplanesForProjection();
    n  &&  n.length > 0  &&  (t = t.concat(n))
}
return t
}, C.prototype.getSnappingPlanes = function() {

var t = [],
e = this.polyPlanes;
for (var n in e.forEach((function(e) {

    e.paths.forEach((function(e) {

        e.isSnappingPlane()  &&  t.push(e)
    }))
})), this.children) {

var o = this.children[n].getSnappingPlanes();
o  &&  o.length > 0  &&  (t = t.concat(o))
}
return t
}, C.prototype.getBackgroundDocument = function() {

for (var t in this.children) {

    var e = this.children[t];
    if (e.isBackgroundDocument()) return e
}
}, C.prototype.removeBackgroundDocument = function() {

var t = this.getBackgroundDocument();
if (t) return this.removeChildDocument(t.docId)
}, C.prototype.removeAll = function() {

function t(t) {

    for (; t.length > 0;) {

        var e = t.pop();
        e.destroy  &&  e.destroy(), e = void 0
    }
}
t(this.vertices), t(this.polyPlanes), t(this.guideLines), this.verticeMap = new a(this.vertices), this.children = {
}, this.rebuildVertexMap(), this.sharedEdgeRelationMap = {
}
}, C.prototype.removePolyplaneByCustomData = function(t) {

for (var e = [], n = 0; n < this.polyPlanes.length; n++) this.polyPlanes[n].customData  ! ==   t  &&  e.push(this.polyPlanes[n]);
this.polyPlanes = e
}, C.prototype.createGuideLine = function(t, e, n) {

if (this.getRootDocument()   == =  this) {

    var o = new p(this, t, e, n);
    return this.guideLines.push(o), o
}
}, C.prototype.removeGuideLine = function(t) {

if (this.getRootDocument()   == =  this)
for (var e = 0; e < this.guideLines.length; ++e)
if (this.guideLines[e].id   == =  t) {

    this.guideLines.splice(e, 1);
    break
}
}, C.prototype.addFaceData = function(t, e, n, o) {

null  ==  e  &&  (e = u.AddFaceOperationEnum.doBoolean);
var r = n  &&  n.noCheckPath ? {

    noCheckPath: n.noCheckPath
} : void 0;
if (n  &&  !0   == =  n.independent) return (a = I(this, t, e, n)).customData = n.customData, n.noEdgeConnectionMap  ||  a.setUpEdgeConnectionMap(), this.polyPlanes.push(a), a;
var i = s.containsFace(this.polyPlanes, t);
if (i  >=  0  ||  o) {

    var a = o  ||  this.polyPlanes[i];
    if (n  &&  !0   == =  n.noSimplify  ||  this.isDuringFastComputation) {

        var l = h.create(this, a.plane, t.paths, t.targetNormal, r);
        return l  &&  (l.customData = t.customData, l.polyPlane = a, l.setUpEdgeConnectionMap(), a.add(l), this.dirtyPolyPathsByVertices(t.paths)), a
    }
return a = N(a, t, e), this.dirtyPolyPathsByVertices(t.paths), a
}
return (a = I(this, t, e, r)).setUpEdgeConnectionMap(), this.polyPlanes.push(a), this.dirtyPolyPathsByVertices(t.paths), a
}, C.prototype.addBackgroundData = function(t, e, n) {

null  ==  e  &&  (e = u.AddFaceOperationEnum.doBoolean);
var o = this.getBackgroundDocument();
if (o) {

    var r = s.containsFace(o.polyPlanes, t);
    if (r  >=  0) {

        var i = o.polyPlanes[r];
        if (n  &&  !0   == =  n.noSimplify) {

            var a = h.create(o, i.plane, t.paths, t.targetNormal);
            return a.customData = t.customData, i.add(a), i
        }
    return N(i, t, e)
}
return i = I(o, t, e), o.polyPlanes.push(i), i
}
}, C.prototype.containsPlane = function(t, e) {

var n = arguments.length > 2  &&  void 0  ! ==   arguments[2]  &&  arguments[2],
o = s.containsFace(this.polyPlanes, {

    plane: t
}, e);
if (o  >=  0) return this.polyPlanes[o];
if (n)
for (var r in this.children) {

    var i = this.children[r].containsPlane(t, e, n);
    if (i) return i
}
}, C.prototype.getAllContainedPlanes = function(t, e) {

var n = [],
o = s.getAllContainedFaces(this.polyPlanes, {

    plane: t
}, e);
for (var r in n = n.concat(o), this.children) {

    var i = this.children[r].getAllContainedPlanes(t, e);
    n = n.concat(i)
}
return n
}, C.prototype.filterPolyPathWithIndice = function(t) {

for (var e = [], n = 0; n < this.polyPlanes.length; n++) {

    var r = this.polyPlanes[n].filterPolyPathWithIndice(t);
    o.mergeUniqueArray(e, r)
}
return e
}, C.prototype.containsBackgroundPlane = function(t) {

var e = this.getBackgroundDocument();
if (e) {

    var n = s.containsFace(e.polyPlanes, {

        plane: t
    });
return n  >=  0 ? e.polyPlanes[n] : void 0
}
}, C.prototype.onPlanePolygonChanged = function(t, e) {

if (t.paths.length > 1) {

    var n = this.getPlanePolyPath(t, e);
    t.paths.splice(e, 1), t.tris.splice(e, 1);
    var o = new i(t.xRay, t.plane, n);
    this.addFaceData(o)
}
}, C.prototype.getPlanePolyPath = function(t, e) {

var n = [],
o = void 0,
r = [];
return this.loopPlanePolyPath(t, e, (function(t, e, i) {

    o  !=  e ? (o = e, r = [], n.push(r), r.push(t)) : r.push(t)
})), n
}, C.prototype.loopPlanePolyPath = function(t, e, n) {

for (var o = t.paths[e], r = 0; r < o.length; r++)
for (var i = o[r], a = 0; a < i.length; a++) {

    var s = i[a];
    n(this.vertices[s], r, a)
}
}, C.prototype.moveVertices = function(t) {

for (var e = arguments.length > 1  &&  void 0  ! ==   arguments[1]  &&  arguments[1], n = 0; n < this.vertices.length; n++) this.vertices[n].add(t);
if (e)
for (var o in this.children) this.children[o].moveVertices(t, e)
}, C.prototype.rebuildVertexMap = function() {

this.isDuringFastComputation  ||  (this.verticeMap = new a(this.vertices))
}, C.prototype.getVertexEdges = function(t) {

for (var e = arguments.length > 1  &&  void 0  ! ==   arguments[1]  &&  arguments[1], n = [], r = 0; r < this.polyPlanes.length; r++) {

    var i = this.polyPlanes[r].getVertexEdges(t);
    i  &&  o.mergeUniqueArray(n, i)
}
if (e) {

    var a = M.getVertexEdgesByIndex(t, this);
    n = n.concat(a)
}
return n
}, C.prototype.hasEdge = function(t, e) {

for (var n = 0; n < this.polyPlanes.length; n++)
if (this.polyPlanes[n].getAllEdgeSegment(t, e)) return !0;
return !1
}, C.prototype.getEdgeNormal = function(t, e) {

var n = this.vertices[t];
return this.vertices[e].clone().sub(n).normalize()
}, C.prototype.getVertexSharedCount = function(t) {

for (var e = 0, n = 0; n < this.polyPlanes.length; n++) e  +=  this.polyPlanes[n].getVertexCount(t);
return e
}, C.prototype.isSegmentSameDirection = function(t, e, n) {

var o = this.vertices[t],
r = this.vertices[e],
i = o.clone().sub(r).normalize();
return y.isNormalParallel(i, n)
}, C.prototype.getConnectedPolyPaths = function(t, e) {

var n = this;
if (t  &&  e  &&  t instanceof h) {

    var o = t.document;
    !o  ||  o.isBackgroundDocument()  ||  o.isContentDocument()  ||  o.isMoldingDocument()  ||  o.isLightbandDocument()  ||  t.getIndices().forEach((function(t) {

        for (var o = 0; o < t.length; ++o) {

            var r = o + 1  ! ==   t.length ? o + 1 : 0;
            n.getSubPathsWithTheSameEdge(t[o], t[r]).forEach((function(t) {

                e[t.polyPath.getGraphicsPath()]  ||  (e[t.polyPath.getGraphicsPath()] = t.polyPath, n.getConnectedPolyPaths(t.polyPath, e))
            }))
    }
}))
}
}, C.prototype.getSubPathsWithTheSameEdge = function(t, e) {

var n = [t, e].sort().join(", "),
o = this.sharedEdgeRelationMap[n];
return o ? Object.values(o) : []
}, C.prototype.getSegmentSubPath = function(t, e) {

if (2  ==  t.length  &&  e) return this.getSubPathsWithTheSameEdge(t[0], t[1]);
for (var n = [], r = 0; r < this.polyPlanes.length; r++) {

    var i = this.polyPlanes[r].getSegmentSubPath(t);
    i  &&  i.length > 0  &&  o.mergeUniqueArray(n, i)
}
return n
}, C.prototype.runDebugCheck = function() {

for (var t = 0; t < this.polyPlanes.length; t++) this.polyPlanes[t].debugCheck()
}, C.prototype.removePath3D = function(t, e) {

try {

    t.removeSamePath3d(e), this.onPlaneRemovedPath(t)
} catch (t) {

var n = {

    name: "webcad.log",
    action: "onError",
    data: {

        msg: "Error happened in SketchDocument/removePath3D: ",
        stack: t.stack
    },
webCADDocId: ""
};
_.postMessage(n), console.error("Failed to remove path, it might caused by wrong path3d.")
}
}, C.prototype.removePath = function(t, e) {

t.removeSamePath(e), this.onPlaneRemovedPath(t)
}, C.prototype.removePathByIndex = function(t, e) {

Array.isArray(e) ? t.removePathIds(e) : t.removePathId(e), this.onPlaneRemovedPath(t)
}, C.prototype.onPlaneRemovedPath = function(t) {

if (0  ==  t.length)
for (var e = 0; e < this.polyPlanes.length; e++)
if (this.polyPlanes[e]  ==  t) {

    this.polyPlanes.splice(e, 1).forEach((function(t) {

        t.removeFromEdgeConnectionMap()
    }));
break
}
}, C.prototype.updatePersistantData = function(t) {

if (t  &&  t.skipCleanUp  ||  (this.breakAllCommonEdges(t), this.cleanUp(t)), this.updatePersistantDataHandler) {

    var e = this.toJSON();
    this.updatePersistantDataHandler(e)
}
}, C.prototype.locatePolyPlaneByPoints = function(t, e) {

var n = this.locatePlaneByPoints(this.polyPlanes, t, e);
if (!n) {

    for (var o in this.children) {

        var r = this.children[o];
        if ("background"  !=  o  &&  (n = this.locatePlaneByPoints(r.polyPlanes, t, e))) break
    }
if (!n) {

    var i = this.getBackgroundDocument();
    i  &&  (n = this.locatePlaneByPoints(i.polyPlanes, t, e))
}
}
return n
}, C.prototype.locatePlaneByPoints = function(t, e, n) {

for (var o = 0; o < t.length; o++) {

    var r = t[o];
    if (s.planeContainsLine(r.plane, e, n)) return r
}
}, C.prototype.locatePlaneByIndices = function(t, e, n) {

var o = [];
o = o.concat(this.polyPlanes);
for (var r = [], i = 0; i < o.length; i++) {

    var a = o[i];
    a.getAllEdgeSegment(t, e)  &&  r.push(a)
}
for (var s in this.children) {

    var l = this.children[s].locatePlaneByIndices(t, e, n);
    r = r.concat(l)
}
return r
}, C.prototype.getPerpendicularEdges = function(t, e) {

for (var n = this.getVertexEdges(e), o = t.normal.clone().normalize(), r = [], i = 0; i < n.length; i++) {

    var a = this.vertices[e].clone().sub(this.vertices[n[i]]).normalize();
    y.isNormalParallel(o, a)  &&  r.push(n[i])
}
return r
}, C.prototype.removeEdge = function(t, e) {

var n = this.getSegmentSubPath([t, e]),
o = new Map;
n.forEach((function(t) {

    var e = t.polyPlane,
    n = o.get(e);
    n  ||  (n = [], o.set(e, n)), n.push(t)
})), o.forEach(function(t, e) {

if (1  ==  t.length) e.removePolyPath(t[0].polyPath);
else {

    for (var n = [], o = {
    }, r = new d, a = 0; a < t.length; a++) {

    var s = t[a].polyPath.get3DPath();
    n.push(s), this.removePath(t[a].polyPlane, t[a].polyPath), o = k.clone(o, t[a].polyPath.customData), t[a].smoothMap.copyTo(r)
}
new S(e.plane, [n[0]], n.slice(1), S.OperationType.UNION).execute({

    strictlySimple: !1
}).forEach(function(n) {

var a = new i(e.xRay, e.plane, n, t[0].polyPath.targetNormal, o);
this.addFaceData(a).markSmoothSegmentWithMap(r)
}.bind(this))
}
}.bind(this))
}, C.prototype.collectVertexEdgesInfo = function() {

for (var t = {
}, e = 0; e < this.polyPlanes.length; e++) this.polyPlanes[e].collectVertexEdgesInfo(t);
return t
}, C.prototype.getInnerPoints = function(t, e, n) {

for (var i = this.vertices[t], a = this.vertices[e], s = [], l = new r.Line3(i, a), c = 0; c < this.vertices.length; c++) {

    var u = this.vertices[c];
    c  !=  t  &&  c  !=  e  &&  b.isPointInsideLineSegment(u, l)  &&  s.push(c)
}
var h = [],
p = i.clone().sub(a).normalize();
for (c = 0; c < s.length; c++)
if (s[c]  !=  t  &&  s[c]  !=  e)
for (var d = s[c], f = (u = this.vertices[d], n  &&  n[d] ? n[d] : this.getVertexEdges(d)), m = 0; m < f.length; m++) {

    var g = f[m],
    v = this.vertices[g].clone().sub(u).normalize();
    y.isNormalParallel(v, p)  &&  o.mergeUniqueArray(h, [d])
}
return h
}, C.prototype.dirtyPolyPathsByVertices = function(t) {

if (!this.isDuringFastComputation) {

    t = k.flatten(t);
    var e = [];
    t.forEach((function(t) {

        var n = this.verticeMap.contains(t);
        void 0  ! ==   n  &&  e.push(n)
    }), this), this.dirtyPolyPathsByIndices(e)
}
}, C.prototype.dirtyPolyPathsByIndices = function(t) {

this.isDuringFastComputation  ||  (t = k.flatten(t), this.getPolyPathsContainIndices(t).forEach((function(t) {

    t  &&  t.polyPath  &&  (t.polyPath.dirty = !0)
})))
}, C.prototype.getPolyPathsContainIndices = function(t) {

for (var e = [], n = 0; n < this.polyPlanes.length; n++)
for (var o = this.polyPlanes[n], r = 0; r < o.length; r++) {

    var i = o.get(r),
    a = i.getIndices();
    k.countBy(k.flatten(a), (function(e) {

        return -1  ! ==   t.indexOf(e) ? "have" : "no"
    })).have  &&  e.push({

    polyPath: i,
    polyPlane: o
})
}
return e
}, C.prototype.findParentSegmentInDirection = function(t, e, n) {

var i = [],
a = this,
s = n.getVertexEdges(t);

function l(t, e) {

    for (var n = a.vertices[t], l = a.vertices[e], c = 0; c < s.length; c++)
    if (s[c]  !=  e) {

        var u = a.vertices[s[c]];
        b.isPointInsideLineSegment(l, new r.Line3(n, u))  &&  o.mergeUniqueArray(i, [s[c]])
    }
}
return l(t, e), l(e, t), i
}, C.prototype.getParallelPlane = function(t) {

for (var e = [], n = t.normal.normalize(), o = 0; o < this.polyPlanes.length; o++) {

    var r = this.polyPlanes[o];
    y.isNormalParallel(n, r.plane.normal.normalize())  &&  e.push(r)
}
return e
}, C.prototype.isInLineSegment = function(t, e, n) {

var o = this.vertices[t],
i = this.vertices[e],
a = this.vertices[n];
return b.isPointInsideLineSegment(a, new r.Line3(o, i))
}, C.prototype.findParentSegmengsWithSameVertex = function(t, e) {

var n = [],
i = this;

function a(t, e) {

    for (var a = i.getVertexEdges(t), s = i.vertices[t], l = i.vertices[e], c = 0; c < a.length; c++)
    if (a[c]  !=  e) {

        var u = i.vertices[a[c]];
        b.isPointInsideLineSegment(l, new r.Line3(s, u))  &&  o.mergeUniqueArray(n, [a[c]])
    }
}
return a(t, e), a(e, t), n
}, C.prototype.cleanUp = function(t) {

this.removeIdleInnerPoint(t);
for (var e = !1, n = 0; n < this.polyPlanes.length; n++) 0  ==  (d = this.polyPlanes[n]).length ? (this.polyPlanes.splice(n, 1).forEach((function(t) {

    t.removeFromEdgeConnectionMap()
})), n--, e = !0) : e = d.cleanUp(t)  ||  e;
var o = !1,
r = {
};
if (e) {

    var i = this.getAllUsedIndex(),
    s = [];
    i.sort((function(t, e) {

        return parseInt(t) > parseInt(e) ? 1 : -1
    }));
var l = new a(s);
for (n = 0; n < i.length; n++) {

    var c = i[n],
    u = this.vertices[i[n]];
    l.put(u);
    var h = l.contains(u);
    r[c] = h, c  !=  h  &&  (o = !0)
}
if (this.vertices = s, this.verticeMap = l, o) {

    var p = [];
    for (p = p.concat(this.polyPlanes), n = 0; n < p.length; n++) {

        var d;
        (d = p[n]).applyReplaceMap(r, t)
    }
}
}
for (var f in this.children) {

    var m = this.children[f];
    m.isBackgroundDocument()  ||  m.isTextDocument()  ||  m.cleanUp(t)
}
if (o  &&  (!t  ||  !t.skipDependents)) {

    var g = {

        indicesChangedMap: r
    };
this.updateDependents(g)
}
}, C.prototype.getAllUsedIndex = function() {

var t = {
},
e = [];
e = e.concat(this.polyPlanes);
for (var n = 0; n < e.length; n++) e[n].getAllUsedIndex(t);
var o = Object.keys(t),
r = M.getAllUsedIndices(this);
return (o = o.concat(Array.from(r))).sort(), o
}, C.prototype.removeIdleInnerPoint = function(t) {

for (var e = this.collectVertexEdgesInfo(), n = 0; n < this.polyPlanes.length; n++) this.polyPlanes[n].removeIdleInnerPoint(this, e, t)
}, C.prototype.breakAllCommonEdges = function(t) {

var e = this.collectVertexEdgesInfo(),
n = [];
n = n.concat(this.polyPlanes);
for (var o = 0; o < n.length; o++) n[o].breakAllCommonEdges(e, t)
}, C.prototype.insert = function(t, e, n) {

var o = [];
o = o.concat(this.polyPlanes);
for (var r = 0; r < o.length; r++) o[r].insert(t, e, n)
}, C.prototype.clearDirtyFlags = function() {

for (var t = 0; t < this.polyPlanes.length; t++) this.polyPlanes[t].clearDirtyFlags();
for (var e in this.children) this.children[e].clearDirtyFlags()
}, C.prototype.getSurffaceArea = function(t) {

function e(e) {

    for (var n = 0; t  &&  n < t.length; n++)
    if (s.isTheSamePlane(t[n], e.plane)) return !0;
    return !1
}
for (var n = 0, o = 0; o < this.polyPlanes.length; o++) {

    var r = this.polyPlanes[o];
    0  ==  e(r)  &&  (n  +=  Math.abs(r.getArea()))
}
return n
}, C.prototype.insertPoint = function(t) {

if (null  ==  this.verticeMap.contains(t)) {

    this.verticeMap.put(t);
    for (var e = 0; e < this.polyPlanes.length; e++) this.polyPlanes[e].insertPoint(this, t)
}
}, C.prototype.closePossiblePaths = function(t, e) {

var n = new f(this).searchMiniLoopsForSegments(t);
if (n.length  <=  0) return !1;
for (var o = s.findPolyPlaneFromSegmentInfos(this.editor.document, e), a = 0; a < n.length; a++) {

    var l = n[a],
    c = m.getPlaneFromPolygon(l[0]),
    u = this.containsPlane(c),
    p = o  &&  y.isNormalParallel(o.plane.normal, c.normal) ? o : u;
    if (!u  &&  p) {

        var d = p.plane;
        l = l.map((function(t) {

            return t.map((function(t) {

                var e = d.distanceToPoint(t);
                if (Math.abs(e) > 0) {

                    var n = e * d.normal.x,
                    o = e * d.normal.y,
                    i = e * d.normal.z,
                    a = {

                        x: t.x - n,
                        y: t.y - o,
                        z: t.z - i
                    },
                s = {

                    x: t.x + n,
                    y: t.y + o,
                    z: t.z + i
                },
            l = d.distanceToPoint(a),
            c = d.distanceToPoint(s),
            u = Math.abs(l) < Math.abs(c) ? new r.Vector3(a.x, a.y, a.z) : new r.Vector3(s.x, s.y, s.z);
            t.x = u.x, t.y = u.y, t.z = u.z
        }
    return t
}))
}))
}
if (p) {

    for (var b = v.worldToPlaneLocalMatrix(p.plane), x = l.map((function(t) {

        return t.map((function(t) {

            return t.clone().applyMatrix4(b)
        }))
})), w = p.getHolePaths(), P = [], E = [], S = 0; S < w.length; S++) {

var D = h.get3DPath(this, [w[S]]),
k = D.map((function(t) {

    return t.map((function(t) {

        return t.clone().applyMatrix4(b)
    }))
}));
g.pathContainsPath(x, k, void 0, !0)  &&  (P.push(D), E.push(k))
}
for (S = 0; S < P.length; S++) {

    for (var M = E[S], _ = !0, C = 0; C < P.length; C++)
    if (S  ! ==   C) {

        var I = E[C];
        if (g.pathContainsPath(I, M, void 0, !0)) {

            _ = !1;
            break
        }
}
_  &&  (l = l.concat(P[S]))
}
}
var N = i.createFrom3DPath(this, l);
o  &&  y.isNormalParallel(o.plane.normal, c.normal) ? this.addFaceData(N, void 0, void 0, o) : this.addFaceData(N)
}
return !0
}, C.prototype.getAllSmoothPolyPaths = function() {

for (var t = arguments.length > 0  &&  void 0  ! ==   arguments[0]  &&  arguments[0], e = [], n = 0; n < this.polyPlanes.length; n++)
for (var o = this.polyPlanes[n], r = 0; r < o.length; r++) {

    var i = o.get(r);
    !i.isSmoothFace()  ||  t  &&  !i.dirty  ||  e.push(i)
}
return e
}, C.prototype.applyMatrix = function(t) {

var e = [];
this.vertices.forEach((function(n) {

    var o = n.clone();
    n.applyMatrix4(t), y.isInvalidVertex(n)  &&  (n = o), o.target = n.clone(), e.push(o)
}));
var n = new a(e);
this.rebuildVertexMap();
var o = t.clone(),
r = o.elements;
r[12] = 0, r[13] = 0, r[14] = 0;
for (var i = 0; i < this.polyPlanes.length; i++) {

    var s = this.polyPlanes[i];
    if (0  !=  s.length) try {

        var l = s.get(0).getPlaneFromTriangle(this);
        if (l) {

            var c = s.xRay.clone().applyMatrix4(o).normalize();
            s.plane = l, s.xRay = c;
            for (var u = 0; u < s.length; u++) s.get(u).plane = l, s.get(u).targetNormal.applyMatrix4(o), this.parent  &&  this.parent.isTextDocument() ? s.get(u).needsRendering = !0 : s.get(u).reTriangulate()
        }
} catch (t) {

var h = {

    name: "webcad.log",
    action: "onError",
    data: {

        msg: "Error happened in SketchDocument/applyMatrix: ",
        stack: t.stack
    },
webCADDocId: ""
};
_.postMessage(h), console.error(t.stack)
}
}
for (var p in this.children) {

    var d = this.children[p];
    d.isBackgroundDocument()  ||  d.applyMatrix(t)
}
var f = {

    verticesChangedMap: n,
    fromApplyMatrix: !0
};
this.updateDependents(f)
}, C.prepare2DData = function(t) {

for (var e = new C, n = new u(new Plane(new r.Vector3(0, 0, 1), 0), e, new r.Vector3(1, 0, 0)), o = 0; o < t.length; o++) e.vertexMap.putArray(t[o], {

    fastPut: !0
});
var i = h.mapingToIndices(e, t),
a = new h(i, e, new r.Vector3(0, 0, 1));
n.add(a), e.polyPaths.push(n), e.breakAllCommonEdges();
var s = a.decoupleSelfInteraction(),
l = [];
for (o = 0; o < s.length; o++) l.push(s[o].get3DPath());
return l
}, C.prototype.cloneCustomData = function() {

return Object.assign({
}, this.customData)
}, C.prototype.toJSON = function(t) {

for (var e = this, n = [], o = 0; o < this.vertices.length; o++) {

    var r = this.vertices[o];
    n.push([r.x, r.y, r.z])
}
var i = [];
for (o = 0; o < this.polyPlanes.length; o++) {

    var a = this.polyPlanes[o];
    i.push(a.toJSON(t))
}
var s = [];
for (o = 0; o < this.guideLines.length; o++) {

    var l = this.guideLines[o];
    s.push(l.toJSON(t))
}
var c = {
};
for (var u in this.children) c[u] = this.children[u].toJSON(t);
return {

    Class: C.Class,
    SketchDocumentVersion: C.SketchDocumentVersion,
    vertices: n,
    polyPlanes: i,
    guideLines: s,
    children: c,
    docId: this.docId,
    isActive: this.isActive,
    isDuringFastComputation: this.isDuringFastComputation,
    displaySettings: Object.assign({
    }, this.displaySettings),
customData: this.cloneCustomData(),
coordinateSystem: {

    upNormal: [e.coordinateSystem.upNormal.x, e.coordinateSystem.upNormal.y, e.coordinateSystem.upNormal.z],
    xRay: [e.coordinateSystem.xRay.x, e.coordinateSystem.xRay.y, e.coordinateSystem.xRay.z]
}
}
}, C.prototype.fromJSON = function(t, e) {

if (!t) return this;
C.migrate(t, e), this.version = t.originalSketchDocumentVersion  ||  t.SketchDocumentVersion, this.removeAll();
var n = t.vertices;
if (n)
for (var o = 0; o < n.length; o++) {

    var i = new r.Vector3(n[o][0], n[o][1], n[o][2]);
    this.vertices.push(i)
}
this.rebuildVertexMap(), void 0  ! ==   t.docId  &&  (this.docId = t.docId), this.isDuringFastComputation = t.isDuringFastComputation  ||  !1, this.displaySettings = t.displaySettings  ||  {
}, this.customData = t.customData  ||  {
}, this.customData = this.cloneCustomData();
var a = t.polyPlanes;
if (a) {

    var s = {
    };
for (e  &&  k.extend(s, e), s.parentDoc = this, o = 0; o < a.length; o++) {

    var c = l.loadModel(u.Class, a[o], s);
    c.setUpEdgeConnectionMap(), c.document = this, this.polyPlanes.push(c)
}
}
var h = t.guideLines;
if (h)
for (s = {
}, e  &&  k.extend(s, e), s.parentDoc = this, o = 0; o < h.length; o++) {

var d = l.loadModel(p.Class, h[o], s);
d.document = this, this.guideLines.push(d)
}
this.isActive = t.isActive;
var f = t.children;
if (f)
for (var m in s = {
}, e  &&  k.extend(s, e), s.parentDoc = this, f) this.createChildDocument(f[m], s);
return this
}, C.prototype.toObjStr = function(t, e) {

return x.exportObj(this, t, e)
}, C.prototype.reset = function() {

var t = new C;
this.fromJSON(t.toJSON())
}, C.prototype.lineIntersectionPoints = function(t, e, n) {

var o = this.containsPlane(n);
if (o) {

    var r = t.clone(),
    i = e.clone();
    return this.verticeMap.toFixed(r), this.verticeMap.toFixed(i), o.lineIntersectionPoints(r, i)
}
}, C.prototype.getGraphicsPath = function() {

var t = this.docId,
e = this.getRootDocument();
!this.customData  ||  !this.customData.userDefinedId  ||  e  &&  e.editor  ||  (t = this.customData.userDefinedId);
for (var n = this.parent; n;) t = n.docId + "/" + t, n = n.parent;
return t
}, C.prototype.isEmpty = function(t) {

var e = !0,
n = this.getPolyPathes();
for (var o in this.vertices.length > 0  &&  n.length > 0  &&  (e = !1), this.children)
if (!this.children[o].isEmpty()) {

    e = !1;
    break
}
return e
}, C.prototype.getPolyPathByGraphicsPath = function(t) {

for (var e = 0; e < this.polyPlanes.length; e++)
for (var n = this.polyPlanes[e], o = 0; o < n.length; o++) {

    var r = n.get(o);
    if (r.getGraphicsPath()  ==  t) return r
}
for (var i in this.children) {

    var a = this.children[i].getPolyPathByGraphicsPath(t);
    if (a) return a
}
}, C.prototype.getGraphicsData = function(t, e, n, o) {

var r = {

    faces: [],
    edges: [],
    contents: []
},
i = !1;
if (o  &&  o.updatedIds) {

    r.updatedFaces = [], r.updatedEdges = [];
    for (var a = this.getGraphicsPath(), l = 0; l < o.updatedIds.length; ++l)
    if (a.includes(o.updatedIds[l])) {

        i = !0;
        break
    }
}
var c = this.getAllSmoothPolyPaths();
for (var u in c  &&  c.length > 0  &&  s.sortSmoothPaths(c, !0), this.polyPlanes.forEach((function(a) {

    a.paths.forEach((function(a) {

        var s = a.getGraphicsData(t, e, n, o);
        s  &&  (s.faceData  &&  (r.faces.push(s.faceData), o  &&  o.updatedIds  &&  i  &&  r.updatedFaces.push(s.faceData)), s.edgeData  &&  (r.edges.push(s.edgeData), o  &&  o.updatedIds  &&  i  &&  r.updatedEdges.push(s.edgeData)))
    }))
})), this.children) {

var h = this.children[u].getGraphicsData(t, e, n, o);
h  &&  (h.faces  &&  (r.faces = r.faces.concat(h.faces), o  &&  o.updatedIds  &&  h.updatedFaces  &&  h.updatedFaces.length > 0  &&  (r.updatedFaces = r.updatedFaces.concat(h.updatedFaces))), h.edges  &&  (r.edges = r.edges.concat(h.edges), o  &&  o.updatedIds  &&  h.updatedEdges  &&  h.updatedEdges.length > 0  &&  (r.updatedEdges = r.updatedEdges.concat(h.updatedEdges))), h.contents  &&  (r.contents = r.contents.concat(h.contents)))
}
return r
}, C.prototype.setCurrentMaterialAsDefault = function() {

for (var t in this.polyPlanes.forEach((function(t) {

    t.paths.forEach((function(t) {

        t.setCurrentMaterialAsDefault()
    }))
})), this.children) this.children[t].setCurrentMaterialAsDefault()
}, C.prototype.isCurrentMaterialDefault = function() {

for (var t = 0; t < this.polyPlanes.length; ++t)
for (var e = this.polyPlanes[t], n = 0; n < e.paths.length; ++n)
if (!e.paths[n].isCurrentMaterialDefault()) return !1;
for (var o in this.children)
if (!this.children[o].isCurrentMaterialDefault()) return !1;
return !0
}, C.prototype.rebuildVertexsPlane = function() {

var t = [],
e = [],
n = this.vertices,
o = {
};
this.polyPlanes.forEach((function(n, r) {

    var i = n.plane,
    a = null;
    t.find((function(t, e) {

        return !!s.isTheSamePlane(t, i)  &&  (a = e, !0)
    })) ? o[r] = a : (a = t.length, t.push(i)), e.length  <=  r  &&  e.push([]), n.paths.forEach((function(t, n) {

    t.subPaths.forEach((function(t, n) {

        e[r] = e[r].concat(t.indices)
    }))
}))
})), e.forEach((function(t, e, n) {

t.sort();
var o = [];
t.forEach((function(t) {

    0  !=  o.length  &&  o[o.length - 1]   == =  t  ||  o.push(t)
})), n[e] = o
})),
function() {

    var t = Object.keys(o);
    t.sort((function(t, e) {

        return e - t
    })), t.forEach(function(t) {

    var r = o[t],
    a = this.polyPlanes[t],
    s = this.polyPlanes[r],
    l = e[t],
    h = e[r],
    p = 0;
    l.forEach((function(t) {

        p = Math.max(a.plane.distanceToPoint(n[t]), p)
    })), h.forEach((function(t) {

    p = Math.max(a.plane.distanceToPoint(n[t]), p)
})), p > c.global.PLANE_DISTANCE_TOLERENCE  ||  (a.paths.forEach(function(t, e) {

if (t.isSmoothFace()) s.add(t);
else {

    var n = new d;
    t.subPaths.forEach((function(t) {

        t.smoothMap.copyTo(n)
    }));
var o = t.get3DPath(),
r = new i(s.plane.xRay, s.plane, o, t.targetNormal, t.customData);
N(s, r, u.AddFaceOperationEnum.doBoolean).markSmoothSegmentWithMap(n)
}
}.bind(this)), this.polyPlanes.splice(t, 1).forEach((function(t) {

t.removeFromEdgeConnectionMap()
})))
}.bind(this))
}.call(this)
}, C.prototype.sortSmoothPaths = function(t) {

var e = [];
return (t = t  ||  this.getAllSmoothPolyPaths())  &&  t.length > 0  &&  (e = s.sortSmoothPaths(t)), e
}, C.prototype.checkPlaneAndPoint = function() {

var t = this.vertices,
e = [],
n = [],
o = [];
this.polyPlanes.forEach((function(r, i) {

    var a = r.plane;
    n.push(a);
    var s = a.normal,
    l = function(t) {

        return e.find((function(e) {

            return e.vec.x   == =  t.x  &&  e.vec.y   == =  t.y  &&  e.vec.z   == =  t.z  ||  e.vec.x   == =  -t.x  &&  e.vec.y   == =  -t.y  &&  e.vec.z   == =  -t.z
        }))
}(s);
if (void 0   == =  l) e.push({

    vec: s,
    constants: [{

            constant: a.constant,
            index: i
        }]
});
else {

    var c = a.constant;
    l.vec.x   == =  -s.x  &&  (c  *=  -1), l.constants.push({

        constant: c,
        index: i
    }), l.constants.sort((function(t, e) {

    return t.constant - e.constant
}))
}
var u = r.paths.reduce((function(e, n, o) {

    var r = n.plane;
    r.constant  ! ==   a.constant  ||  r.normal.x  ! ==   a.normal.x  ||  r.normal.y  ! ==   a.normal.y  ||  (r.normal.z, a.normal.z);
    var s = n.subPaths.reduce((function(e, n) {

        var r = n.indices.map((function(e) {

            return {

                index: e,
                distance: a.distanceToPoint(t[e]),
                planeIndex: i,
                pathIndex: o
            }
    }));
return e.concat(r)
}), []);
return s.sort((function(t, e) {

    return e.distance - t.distance
})), e = e.concat(s)
}), []);
u.sort((function(t, e) {

    return e.distance - t.distance
})), o = o.concat(u)
})), o.sort((function(t, e) {

return e.distance - t.distance
})), JSON.stringify(o.slice(0, 5))
}, C.prototype.mergeDocument = function(t) {

if (t) {

    for (var e = {
    }, n = this.verticeMap, i = 0; i < t.vertices.length; i++) {

    var a = t.vertices[i],
    c = n.contains(a);
    null  !=  c ? e[i] = c : (this.vertices.push(a), e[i] = this.vertices.length - 1)
}
this.rebuildVertexMap();
var h = this.polyPlanes.slice();
for (var p in t.polyPlanes.forEach(function(t) {

    var n = s.containsFace(h, t);
    if (n < 0) {

        var o = l.clone(t);
        o.paths.forEach((function(t) {

            t.setId()
        })), o.document = this, o.applyReplaceMap(e), this.polyPlanes.push(o)
} else {

var i = h[n],
a = i.getSmoothPaths(),
c = a.map((function(t) {

    return t.data
})),
p = a.map((function(t) {

    return t.smoothSegmentInfo
})),
d = i.getCustomDataSmoothEdges(),
f = t.getSmoothPaths(),
v = f.map((function(t) {

    return t.data
})),
b = f.map((function(t) {

    return t.smoothSegmentInfo
})),
x = t.getCustomDataSmoothEdges(),
w = [],
P = [],
S = [],
D = [];
t.paths.forEach(function(t) {

    var e = t.get3DPath();
    D.push(e[0]), P.push(m.getPolygonBoundingBox3d(e[0])), S.push(t.segments), w.push({

        path3d: e,
        customData: t.customData,
        targetNormal: t.targetNormal
    })
}.bind(this)), new u.PolyPlaneClipper(i, w, i.plane.normal).execute(), i.paths.forEach((function(t) {

if (!t.segments) {

    var e = t.get3DPath()[0],
    n = m.getPolygonBoundingBox3d(e),
    o = [];
    P.forEach((function(t, e) {

        y.isPointEqual(new r.Vector3(t.center.x, t.center.y, t.center.z), new r.Vector3(n.center.x, n.center.y, n.center.z))  &&  E.nearlyEqual(t.square.maxX, n.square.maxX)  &&  E.nearlyEqual(t.square.minX, n.square.minX)  &&  E.nearlyEqual(t.square.maxY, n.square.maxY)  &&  E.nearlyEqual(t.square.minY, n.square.minY)  &&  E.nearlyEqual(t.square.maxZ, n.square.maxZ)  &&  E.nearlyEqual(t.square.minZ, n.square.minZ)  &&  o.push(e)
    })), o.forEach((function(n) {

    var o = S[n];
    if (o) {

        var r = D[n];
        g.areTheSame3dPath(r, e)  &&  (t.segments = o)
    }
}))
}
}));
var k = v.concat(c),
M = b.concat(p),
_ = s.createSmoothMapFromPath3ds(this, k, M);
i.markSmoothSegmentWithMap(_);
var C = x.concat(d),
I = s.createSmoothEdgeIndicesFromSmoothVertices(this, C);
i.markCustomDataSmoothEdge(I)
}
}.bind(this)), t.children) {

var d = t.children[p],
f = l.clone(d);
f.docId = o.uuid(), this.addChildDocument(f)
}
}
}, C.prototype.subtractDocument = function(t) {

if (t) {

    var e = this.polyPlanes.slice();
    t.polyPlanes.forEach(function(t) {

        var n = s.containsFace(e, t);
        if (!(n < 0)) {

            var o = e[n],
            r = o.getSmoothPaths(),
            a = r.map((function(t) {

                return t.data
            })),
        l = r.map((function(t) {

            return t.smoothSegmentInfo
        })),
    c = o.getCustomDataSmoothEdges(),
    h = t.getSmoothPaths(),
    p = h.map((function(t) {

        return t.data
    })),
d = h.map((function(t) {

    return t.smoothSegmentInfo
})),
f = t.getCustomDataSmoothEdges();
t.paths.forEach(function(e) {

    var n = e.get3DPath();
    e.customData  &&  e.customData.smoothEdge  &&  (e.customData.smoothEdge = []);
    var r = new i(t.xRay, t.plane, n, e.targetNormal, e.customData);
    N(o, r, u.AddFaceOperationEnum.doSubstract)
}.bind(this));
var m = p.concat(a),
g = d.concat(l),
v = s.createSmoothMapFromPath3ds(this, m, g);
o.markSmoothSegmentWithMap(v);
var y = f.concat(c),
b = s.createSmoothEdgeIndicesFromSmoothVertices(this, y);
o.markCustomDataSmoothEdge(b)
}
}.bind(this))
}
}, C.prototype.updateDependents = function(t) {

if (t)
for (var e in this.children) this.children[e].onDependencyChanged(this, t)
}, C.prototype.onDependencyChanged = function(t, e) {
}, C.prototype.getReferencedVertices = function() {
}, C.prototype.getReferencedIndices = function() {
}, C.prototype.getModelBounding = function(t) {

t = t  ||  new r.Matrix4;
var e = (new r.Box3).makeEmpty();
for (var n in this.vertices.forEach((function(n) {

    var o = n.clone();
    y.isInvalidVertex(o)  ||  (o.applyMatrix4(t), e.expandByPoint(o))
})), this.children) {

var o = this.children[n].getModelBounding(t);
e.union(o)
}
return e
}, C.prototype.validateBeforeSave = function() {

for (var t = !0, e = 0; e < this.vertices.length; ++e) {

    var n = this.vertices[e];
    if (y.isInvalidVertex(n)) {

        t = !1;
        break
    }
}
if (!t) return !1;
for (var o in this.children)
if (!this.children[o].validateBeforeSave()) {

    t = !1;
    break
}
return t
}, C.prototype.getModelBoundingNoContents = function(t) {

t = t  ||  new r.Matrix4;
var e = (new r.Box3).makeEmpty();
for (var n in this.vertices.forEach((function(n) {

    var o = n.clone();
    o.applyMatrix4(t), e.expandByPoint(o)
})), this.children) {

var o = this.children[n].getModelBoundingNoContents(t);
e.union(o)
}
return e
}, C.prototype.getRootDocument = function() {

return this.parent ? this.parent.getRootDocument() : this
}, C.prototype.isRootDocument = function() {

return this.getRootDocument()   == =  this
}, C.prototype.getAllTextDocuments = function() {

var t = [];
return Object.values(this.children).forEach((function(e) {

    e.isTextDocument() ? t.push(e) : t = t.concat(e.getAllTextDocuments())
})), t
}, C.prototype.getAllMoldingDocuments = function() {

var t = [];
return Object.values(this.children).forEach((function(e) {

    e.isMoldingDocument() ? t.push(e) : t = t.concat(e.getAllMoldingDocuments())
})), t
}, C.prototype.getAllLightSlotsDocuments = function() {

var t = [];
return Object.values(this.children).forEach((function(e) {

    e.isLightSlotDocument() ? t.push(e) : t = t.concat(e.getAllLightSlotsDocuments())
})), t
}, C.prototype.getAllLightBandsDocuments = function() {

var t = [];
return Object.values(this.children).forEach((function(e) {

    e.isLightbandDocument() ? t.push(e) : t = t.concat(e.getAllLightBandsDocuments())
})), t
}, C.prototype.hideAll = function(t) {

this.getPolyPathes(!0, !0).forEach((function(e) {

    t  &&  -1  ! ==   t.indexOf(e)  ||  (e.customData.visible = !1, e.needsRendering = !0)
}), this), this.getRootDocument().guideLines.forEach((function(e) {

t  &&  -1  ! ==   t.indexOf(e)  ||  e.show(!1)
})), this.getAllChildDocuments().filter((function(e) {

return e.isContentDocument()  &&  (!t  ||  -1   == =  t.indexOf(e))
})).forEach((function(e) {

t  &&  -1  ! ==   t.indexOf(e)  ||  (e.customData.visible = !1)
}))
}, C.prototype.showAll = function(t) {

this.getPolyPathes(!0, !0).forEach((function(e) {

    t  &&  -1  ! ==   t.indexOf(e)  ||  e.show(!0)
}), this), this.getRootDocument().guideLines.forEach((function(e) {

t  &&  -1  ! ==   t.indexOf(e)  ||  e.show(!0)
})), this.getAllChildDocuments().filter((function(e) {

return e.isContentDocument()  &&  (!t  ||  -1   == =  t.indexOf(e))
})).forEach((function(e) {

t  &&  -1  ! ==   t.indexOf(e)  ||  (e.customData.visible = !0)
}))
}, C.prototype.getAllHiddenObjects = function() {

var t = [];
return this.getPolyPathes(!0, !0).forEach((function(e) {

    !1   == =  e.customData.visible  &&  t.push(e)
}), this), this.getRootDocument().guideLines.forEach((function(e) {

!1   == =  e.customData.visible  &&  t.push(e)
})), this.getAllChildDocuments().filter((function(t) {

return t.isContentDocument()
})).forEach((function(e) {

!1   == =  e.customData.visible  &&  t.push(e)
})), t
}, C.prototype.onCameraChanged = function() {

var t = this,
e = [];
this.getRootDocument()  &&  this.getRootDocument().getBackgroundDocument()  &&  (this.getRootDocument().getBackgroundDocument().polyPlanes.forEach((function(t) {

    e = e.concat(t.paths)
})), this.backgroundContents.forEach((function(t) {

t.setContentHideByWall(!1)
})), e.forEach((function(e) {

var n = e.get3DPath(),
o = m.getPolygonBoundingBox3d(n[0]);
if (o) {

    var r = o.center;
    t.editor.cameraModel.position().clone().sub(r).normalize().dot(e.targetNormal) < 0  &&  e.dependentContents  &&  e.dependentContents.forEach((function(t) {

        t.setContentHideByWall(!0)
    }))
}
})))
}, C.prototype.showObjects = function(t) {

var e = this.getPolyPathes(!0, !0);
t.forEach((function(t) {

    var n = e.findIndex((function(e) {

        return t  &&  t instanceof h  &&  t.id   == =  e.id
    })); - 1  ! ==   n  &&  e[n].show(!0);
var o = this.getAllChildDocuments().filter((function(t) {

    return t.isContentDocument()
})),
r = o.findIndex((function(e) {

    return t  &&  t.isContentDocument  &&  t.isContentDocument()  &&  t.docId   == =  e.docId
})); - 1  ! ==   r  &&  (o[r].customData.visible = !0);
var i = this.getRootDocument(),
a = i.guideLines.findIndex((function(e) {

    return t  &&  t instanceof p  &&  t.id   == =  e.id
})); - 1  ! ==   a  &&  i.guideLines[a].show(!0)
}), this)
}, C.prototype.setShowAsPreview = function(t) {
}, C.prototype.mergeChildDocument = function() {

var t = this,
e = [];
for (var n in this.children) {

    var o = this.children[n];
    o.isBackgroundDocument()  ||  o.isMoldingDocument()  ||  o.isLightbandDocument()  ||  o.isContentDocument()  ||  o.isGroupDocument()  ||  (e.push(o), this.removeChildDocument(n))
}
e.forEach((function(e) {

    t.mergeDocument(e)
}))
}, C.prototype.getVertexFromIndex = function(t) {

if (t)
for (var e = 0; e < this.vertices.length; e++)
if (this.vertices[e].index  ==  t) return this.vertices[e]
}
}, function(t, e, n) {

"use strict";
var o, r, i, a, s = (a = 1, {

    postMessage: function(t) {

        if ("undefined"  !=  typeof window  &&  void 0  ! ==   window.document  &&  void 0  ! ==   window.document.location) {

            var e = decodeURIComponent(window.document.location.hash.replace(/^#/, "")),
            n = JSON.stringify(t);
            this._postMessage(n, e)
        }
},
_postMessage: function(t, e, n) {

    e  &&  (n = n  ||  parent, window.postMessage ? n.postMessage(t, e.replace(/([^:]+:\/\/[^\/]+).*/, "$1")) : e  &&  (n.location = e.replace(/#.*$/, "") + "#" + +new Date + a++ + "&" + t))
},
receiveMessage: function(t, e) {

    window.postMessage ? (t  &&  (i = function(n) {

        if ("string"  ==  typeof e  &&  n.origin  ! ==   e  ||  "[object Function]"   == =  Object.prototype.toString.call(e)  &&  !1   == =  e(n.origin)) return !1;
        t(n)
    }), window.addEventListener ? window[t ? "addEventListener" : "removeEventListener"]("message", i, !1) : window[t ? "attachEvent" : "detachEvent"]("onmessage", i)) : (o  &&  clearInterval(o), o = null, t  &&  (o = setInterval((function() {

    var e = document.location.hash,
    n = /^#?\d+&/;
    e  ! ==   r  &&  n.test(e)  &&  (r = e, t({

        data: e.replace(n, "")
    }))
}), 100)))
}
});
t.exports = s
}, function(t, e, n) {

"use strict";
var o = "function"  ==  typeof Symbol  &&  "symbol"  ==  typeof Symbol.iterator ? function(t) {

    return typeof t
} : function(t) {

return t  &&  "function"  ==  typeof Symbol  &&  t.constructor   == =  Symbol  &&  t  ! ==   Symbol.prototype ? "symbol" : typeof t
},
r = n(5),
i = n(0),
a = n(34),
s = n(1),
l = n(6),
c = n(21),
u = n(4),
h = n(15),
p = {
};
t.exports = p, p.getSelectedPoints = function(t) {

    var e = [],
    n = !1,
    o = [],
    s = !0;
    t.selection.items.forEach((function(a) {

        var l = a.object;
        if (l.sketchModelData.document  ! ==   t.document) return s = !1, void(o = []);
        if (s)
        if (l instanceof r.LineSegments) {

            var c = a.index,
            u = l.geometry;
            if (u instanceof r.BufferGeometry) {

                o = u.getIndex();
                var h = i.getPathSegment(l, c);
                if (h) {

                    var p = h[0],
                    d = h[1];
                    e.push({

                        v1: p,
                        v2: d
                    })
            }
    }
} else if (l instanceof r.Mesh) {

var f = l.sketchModelData.model;
(o = f.getIndices()[0]).polyPath = f, n = !0
}
}));
var l = [];
if (o  &&  o.length > 0)
if (n) l.push(o);
else
for (var c = a.sortSegments(e), u = 0; u < c.length; u++) {

    var h = c[u];
    for ((o = []).push(h.v1); h;) o.push(h.v2), h = h.next;
    l.push(o)
}
return {

    indicesSet: l
}
}, p.getSelectedFacePoints = function(t, e) {

var n = !1,
o = [];
e instanceof r.Mesh  &&  (o = e.sketchModelData.model.getIndices()[0], n = !0);
var i = [];
if (o  &&  o.length > 0)
if (n) i.push(o);
else
for (var s = a.sortSegments([]), l = 0; l < s.length; l++) {

    var c = s[l];
    for ((o = []).push(c.v1); c;) o.push(c.v2), c = c.next;
    i.push(o)
}
return {

    indicesSet: i
}
}, p.getPathsByItems = function(t, e) {

var n = arguments.length > 2  &&  void 0  ! ==   arguments[2]  &&  arguments[2],
o = [],
s = !1,
l = t.document,
u = [],
h = [],
p = [];
if (e.forEach((function(t) {

    var e = t.object,
    a = e.sketchModelData.model;
    if (a instanceof c)
    if (e instanceof r.LineSegments) {

        var l = t.index,
        h = i.getPathSegment(e, l);
        if (h) {

            var d = h[0],
            f = h[1];
            if (o.push({

                v1: d,
                v2: f
            }), ! function(t, e) {

            for (var n = !1, o = 0; o < u.length; ++o) {

                var r = u[o].get(t, e);
                n = r  &&  r.smooth
            }
        return n
    }(d, f))
for (var m = 0; m < a.length; ++m) {

    var g = a.get(m).smoothMap;
    if (g) {

        var v = g.get(d, f);
        v  &&  1  ==  v.smooth  &&  u.push(g)
    }
}
}
} else if (e instanceof r.Mesh) {

var y = e.sketchModelData,
b = y.model.getIndices();
if (p = n ? y.model.getIndices() : [y.model.getIndices()[0]], s = !0, 1   == =  b.length) {

    var x = y.model.get(0);
    x.smoothMap  &&  u.push(x.smoothMap)
} else if (b.length > 1)
for (var w = 0; w < b.length; ++w) {

    var P = y.model.get(w);
    P.smoothMap  &&  u.push(P.smoothMap)
}
}
})), s) p.forEach((function(t) {

for (var e = [], n = 0; n < t.length; n++) {

    var o = l.verticeMap.vertices[t[n]].clone();
    e.push(o)
}
h.push(e)
}));
else
for (var d = a.sortSegments(o), f = 0; f < d.length; f++) {

    var m = d[f],
    g = [],
    v = [],
    y = l.verticeMap.vertices[m.v1].clone();
    for (g.push(y), v.push(m.v1); m;) y = l.verticeMap.vertices[m.v2].clone(), g.push(y), v.push(m.v2), m = m.next;
    h.push(g), p.push(v)
}
return {

    indicesSet: p,
    pointsSet: h,
    smoothMaps: u
}
}, p.validateLineSegment = function(t, e, n) {

if (t  &&  !e  ||  0   == =  e.length) return !0;
// Class: o
var o = function(t, e) {

    for (var n = 0, o = t.length; n < o; n++)
    for (var r = 0, i = e.length; r < i; r++)
    if (t[n]  ==  e[r]) return !0;
    return !1
},
r = void 0,
a = [],
s = function(t) {

    return !r  &&  (a.length  >=  3  &&  (r = u.getPlaneFromPolygon(a)), !r)  ||  h.isPointliesInPlane(t, r)
},
l = function(t) {

    var n = t,
    r = {

        error: !0,
        alreadyContains: !1
    };
if (!n.object  ||  null  ==  n.index) return r;
var l = i.getPathSegment(n.object, n.index);
l.sort();
for (var c = i.getLineSegment(n.object.geometry, n.index).position, u = 0; u < c.length; ++u) {

    if (!s(c[u])) return r;
    a.push(c[u])
}
for (var h = !1, p = n.polyPathId, d = 0; d < e.length; ++d) {

    var f = e[d],
    m = f.polyPathId;
    if (null  !=  p  &&  null  !=  m  &&  p  !=  m) return r;
    if (!f.object  ||  null  ==  f.index) return r;
    c = i.getLineSegment(f.object.geometry, f.index).position;
    for (var g = 0; g < c.length; ++g) {

        if (!s(c[g])) return r;
        a.push(c[g])
    }
var v = i.getPathSegment(f.object, f.index);
if (v.sort(), l[0]   == =  v[0]  &&  l[1]   == =  v[1]) return {

    error: !1,
    alreadyContains: !0
};
o(v, l)  &&  (h = !0)
}
return h ? {

    error: !1,
    alreadyContains: !1
} : r
};
if (t) {

    var c = l(t);
    return c.error  &&  n(), !c.error  &&  !c.alreadyContains
}
for (var p = 0; p < e.length; ++p)
if (l(e[p]).error) return n(), !1;
return !0
}, p.getItemPathData = function(t) {

return null  !=  t.indices ? [t.indices[0], t.indices[t.indices.length - 1]] : t.object  &&  null  !=  t.index ? i.getPathSegment(t.object, t.index) : void 0
}, p.getItemPolyPathId = function(t, e) {

if (null  !=  t.indices) {

    if (t.indices[0]   == =  e) return t.startPolyPathId;
    if (t.indices[t.indices.length - 1]   == =  e) return t.endPolyPathId
} else if (t.object  &&  null  !=  t.index) return t.polyPathId
}, p.getItemPathNormal = function(t, e) {

if (null  !=  t.indices) {

    if (t.indices[0]   == =  e) return t.startPathNormal;
    if (t.indices[t.indices.length - 1]   == =  e) return t.endPathNormal
} else if (t.object  &&  null  !=  t.index) return t.pathNormal
}, p.getConnectedLineItems = function(t, e) {

var n = arguments.length > 2  &&  void 0  ! ==   arguments[2] ? arguments[2] : void 0,
o = {

    hasSameItem: !1,
    connectedItems: []
};
if (!t  ||  !e  ||  0   == =  e.length) return o;
var r = p.getItemPathData(t),
i = null  !=  t.indices ? t.indices.slice().sort().join(", ") : "";
if (!r) return o;
r.sort();
for (var a = 0; a < e.length; ++a) {

    var s = e[a],
    l = p.getItemPathData(s);
    if (l) {

        l.sort();
        var c = null  !=  s.indices ? s.indices.slice().sort().join(", ") : "";
        r[0]   == =  l[0]  &&  p.getItemPolyPathId(t, r[0])   == =  p.getItemPolyPathId(s, l[0])  &&  r[1]   == =  l[1]  &&  p.getItemPolyPathId(t, r[1])   == =  p.getItemPolyPathId(s, l[1])  &&  i   == =  c ? o.hasSameItem = !0 : (r.includes(l[0])  ||  r.includes(l[1]))  &&  (!n  ||  n  &&  n(t, s))  &&  o.connectedItems.push(s)
    }
}
return o
}, p.getConnectedInfo = function(t, e, n) {

var o = arguments.length > 3  &&  void 0  ! ==   arguments[3] ? arguments[3] : void 0,
r = p.getConnectedLineItems(t, e, o),
i = {

    start: void 0,
    end: void 0
};
if (r.hasSameItem) return i;
var a = r.connectedItems.map((function(t) {

    if (null  !=  t.indices) return Array.from(new Set(t.indices)).sort().join(", ") + "_" + t.startPolyPathId;
    var e = null  !=  t.index ? "_" + t.index : "";
    return t.object.uuid + "/" + t.polyPathId + e
})),
s = {

    start: [],
    end: []
},
l = p.getItemPathData(t);
if (!l) return i;
var c = l[0],
u = l[1];
return Object.values(n).forEach((function(t) {

    if (t  &&  t.itemIds  &&  t.indices) {

        var e = t.itemIds;
        (a.includes(e[0])  ||  a.includes(e[e.length - 1]))  &&  (t.indices[0]   == =  c  ||  t.indices[t.indices.length - 1]   == =  c ? s.start.push(t) : t.indices[0]  ! ==   u  &&  t.indices[t.indices.length - 1]  ! ==   u  ||  s.end.push(t))
    }
})), i.start = s.start.length > 0 ? s.start[0] : void 0, i.end = s.end.length > 0 ? s.end[0] : void 0, s.start.length > 1  &&  s.start.forEach((function(e) {

!e.polyPathIds  ||  e.polyPathIds[0]  ! ==   p.getItemPolyPathId(t, c)  &&  e.polyPathIds[e.polyPathIds.length - 1]  ! ==   p.getItemPolyPathId(t, c)  ||  (i.start = e)
})), s.end.length > 1  &&  s.end.forEach((function(e) {

!e.polyPathIds  ||  e.polyPathIds[0]  ! ==   p.getItemPolyPathId(t, u)  &&  e.polyPathIds[e.polyPathIds.length - 1]  ! ==   p.getItemPolyPathId(t, u)  ||  (i.end = e)
})), i
}, p.lineIntersectionPoint = function(t, e, n, o) {

var i = n.clone().sub(o).normalize(),
a = new r.Ray(n, i),
c = new r.Ray(n, i.clone().negate()),
u = e.clone().sub(t).clone().cross(i).normalize().multiplyScalar(10),
h = (new r.Plane).setFromCoplanarPoints(t, e, u),
p = a.intersectPlane(h)  ||  c.intersectPlane(h);
if (p) {

    if (l.isPointOnLineSegment(p, new r.Line3(t, e))) return p;
    var d = (new r.Vector3).subVectors(p, t).normalize(),
    f = (new r.Vector3).subVectors(p, e).normalize();
    return s.isNormalSameDirection(d, f) ? p : void 0
}
}, p.selectedSingleFace = function(t, e) {

var n = !1,
o = t.selection.items;
return 1   == =  o.size()  &&  o.forEach((function(t) {

    var o = t.object;
    o  &&  o instanceof r.Mesh  &&  o.sketchModelData  &&  (!o.sketchModelData.isBackgroundObject  ||  e  &&  e.canBeBackgroundObject)  &&  o.sketchModelData.model instanceof c  &&  (n = !0)
})), n
}, p.quaternionToAxisAngle = function(t) {

var e = new r.Vector3,
n = t.clone();
return n.normalize(), e.x = n.x, e.y = n.y, e.z = n.z, e.normalize(), {

    axis: e,
    rad: 2 * Math.acos(n.w)
}
}, p.getGroupPolyPathByPoints = function(t, e) {

var n = t.getPolyPathes(),
i = [];
if (e.forEach((function(e) {

    var n = t.verticeMap.contains(new r.Vector3(e.x, e.y, e.z));
    void 0  ! ==   n  &&  i.push(n)
})), i.length   == =  e.length)
for (// Class: a
var a = function(t) {

    var e = _.flatten(n[t].getIndices());
    if (!i.filter((function(t) {

        return !e.includes(t)
    })).length) return {

    v: n[t]
}
}, s = 0; s < n.length; ++s) {

var l = a(s);
if ("object"   == =  (void 0   == =  l ? "undefined" : o(l))) return l.v
}
}
}, function(t, e, n) {

"use strict";
var o = n(29),
r = n(7),
i = n(0),
a = n(16),
s = function(t) {

    o.call(this, t), this.displaySettings.groupMesh = !0, this.displaySettings.showEdge = !0
};
s.Class = "HswSketchGroupDocument", s.HswSketchGroupDocumentVersion = "0.2", s.migrate = function(t, e) {

    o.migrate(t, e), void 0   == =  t.HswSketchGroupDocumentVersion  &&  (t.Class = s.Class, t.displaySettings.groupMesh = !0, t.displaySettings.showEdge = !0, t.HswSketchGroupDocumentVersion = "0.1"), "0.1"   == =  t.HswSketchGroupDocumentVersion  &&  (Object.values(t.children).forEach((function(e) {

        "SketchBackgroundDocument"   == =  e.Class  &&  delete t.children[e.docId]
    })), t.HswSketchGroupDocumentVersion = "0.2"), t.HswSketchGroupDocumentVersion = s.HswSketchGroupDocumentVersion
}, s.migrateTree = function(t, e) {

o.migrateTree(t, e)
}, r.registerModel(s.Class, s), (s.prototype = Object.create(o.prototype)).constructor = s, t.exports = s, s.prototype.fromJSON = function(t, e) {

s.migrate(t, e), o.prototype.fromJSON.call(this, t, e)
}, s.prototype.isGroupDocument = function() {

return !0
}, s.prototype.isTextDocument = function() {

return this.parent ? this.parent.isTextDocument() : this.customData  &&  null  !=  this.customData.textString  &&  null  !=  this.customData.textFont
}, s.prototype.toJSON = function(t) {

var e = o.prototype.toJSON.call(this, t);
return e.HswSketchGroupDocumentVersion = s.HswSketchGroupDocumentVersion, e.Class = s.Class, e
}, s.prototype.getDisplaySettings = function(t) {

if (!t) return this.displaySettings;
var e = {
};
return _.extend(e, t), e.faceRenderOrder = i.RENDER_ORDER.GROUP_FACE, e.edgeRenderOrder = i.RENDER_ORDER.GROUP_EDGE, e.facePriority = i.RAYCAST_PRIORITY.GROUP_PLANE, e.edgePriority = i.RAYCAST_PRIORITY.GROUP_EDGE, _.extend(e, this.displaySettings), e
}, s.prototype.getGraphicsData = function(t, e, n, r) {

var i = o.prototype.getGraphicsData.call(this, t, e, n, r);
return t  &&  (i.faces.forEach((function(t) {

    t  &&  t.sketchModelData  &&  t.sketchModelData.type  ! ==   a.MeshType.Molding  &&  t.sketchModelData.type  ! ==   a.MeshType.Lightband  &&  t.sketchModelData.type  ! ==   a.MeshType.LightSlot  &&  (t.sketchModelData.type = a.MeshType.GroupFace)
})), i.edges.forEach(function(t) {

t  &&  t.sketchModelData  &&  t.sketchModelData.type  ! ==   a.MeshType.Molding  &&  t.sketchModelData.type  ! ==   a.MeshType.Lightband  &&  t.sketchModelData.type  ! ==   a.MeshType.LightSlot  &&  (t.sketchModelData.type = a.MeshType.GroupEdge)
}.bind(this))), i
}
}, function(t, e, n) {

"use strict";
var o = n(5),
r = n(3),
i = n(14),
a = n(7),
s = n(6),
l = n(38),
c = n(1),
u = n(4),
h = n(57),
p = function(t, e) {

    this.indices = [], this.addIndices(t), this.polyPath = e, this.smoothMap = new i
};
p.Class = "PolySubPath", p.PolySubPathVersion = "0.1", p.migrate = function(t, e) {

    void 0   == =  t.PolySubPathVersion  &&  (t.Class = p.Class), t.PolySubPathVersion = p.PolySubPathVersion
}, a.registerModel(p.Class, p), t.exports = p;
var d = n(0);
p.prototype.__defineGetter__("loopLength", (function() {

    return this.indices.length > 0  &&  this.indices[0]  ==  this.indices[this.indices.length - 1] ? this.indices.length - 1 : this.indices.length
})), p.prototype.__defineGetter__("length", (function() {

return this.indices.length
})), p.prototype.getIndex = function(t) {

var e = this.loopLength  ||  0;
if (t < (e = e > 0 ? e : 0)  &&  t  >=  0) return t;
if (t < 0) {

    for (; t < 0  &&  e > 0;) t  +=  e;
    return t
}
for (; t > e - 1  &&  e > 0;) t  -=  e;
return t
}, p.prototype.get = function(t) {

return t = this.getIndex(t), this.indices[t]
}, p.prototype.get3DPath = function(t) {

for (var e = [], n = this.length, o = 0; o < n; o++) {

    var r = this.get(o),
    i = this.get((o + 1) % n),
    a = this.isSmoothSegment(r, i),
    s = t.vertices[r];
    s.isSmooth = a, e.push(s)
}
return e
}, p.prototype.getExtendSegment = function(t, e) {

for (var n = this.loopLength, o = 0; o < n; o++)
if (this.get(o)  ==  t  &&  this.get(o + 1)  ==  e) return [this.get(o - 1), this.get(o + 2)]
}, p.prototype.isExtensionLine = function(t, e, n, r) {

for (var i = (new o.Vector3).subVectors(e, n).normalize(), a = this.loopLength, s = void 0, l = 0; l < a; l++) {

    var u = t.vertices[this.get(l)],
    h = t.vertices[this.get(l + 1)],
    p = t.vertices[this.get(l - 1)],
    d = (new o.Vector3).subVectors(h, u).normalize(),
    f = (new o.Vector3).subVectors(p, u).normalize();
    if (c.isPointEqual(e, u)) {

        if (c.isSameDirection(i, d, r)) {

            s = {

                direction: d
            };
        break
    }
if (c.isSameDirection(i, f, r)) {

    s = {

        direction: f
    };
break
}
}
}
return s
}, p.prototype.hasExtendSegmentOnDirection = function(t, e, n, o) {

var r, i = this.getExtendSegment(e, n);
return i ? ((r = {
})[e] = t.isSegmentSameDirection(e, i[0], o), r[n] = t.isSegmentSameDirection(n, i[1], o), r) : !!(i = this.getExtendSegment(n, e))  &&  ((r = {
})[e] = t.isSegmentSameDirection(e, i[1], o), r[n] = t.isSegmentSameDirection(n, i[0], o), r)
}, p.prototype.addIndices = function(t) {

if (t)
for (var e = 0; e < t.length; e++) this.indices.push(t[e])
}, p.prototype.isTheSamePath = function(t, e) {

return d.isTheSampePolygon(this, t, e)
}, p.prototype.containIndice = function(t) {

for (var e = 0; e < this.length; e++)
if (t  ==  this.get(e)) return !0;
return !1
}, p.prototype.containIndices = function(t) {

var e = this,
n = t  &&  t.length > 0;
return t.forEach((function(t) {

    e.containIndice(t)  ||  (n = !1)
})), n
}, p.prototype.getIndicePostion = function(t) {

for (var e = 0; e < this.length; e++)
if (t  ==  this.get(e)) return e
}, p.prototype.containSegments = function(t) {

var e = this.indices.indexOf(t[0]);
if (-1  !=  e) {

    for (var n = !1, o = t.length, r = 0; r < o; r++)
    if (t[r]  !=  this.get(e + r)) {

        n = !0;
        break
    }
if (n) {

    n = !1;
    for (var i = 0; - 1  !=  e  &&  i < o; i++)
    if (t[i]  !=  this.get(e - i)) {

        n = !0;
        break
    }
if (n) return;
return n ? void 0 : {

    result: !0,
    normalLoop: !1
}
}
return {

    result: !0,
    normalLoop: !0
}
}
}, p.prototype.filletSegments = function(t, e, n) {

var o = this.containSegments(e);
if (o) {

    this.removeFromEdgeConnectionMap();
    for (var r = [], i = o.normalLoop ? this.indices.indexOf(e[0]) : this.indices.indexOf(e[e.length - 1]), a = 0; a < this.loopLength; a++) r.push(this.get(i + a));
    var s = r.join(", "),
    l = o.normalLoop ? e.join(", ") : e.slice().reverse().join(", "),
    c = n.slice();
    e[0]  ! ==   c[0]  &&  c.unshift(e[0]), e[e.length - 1]  ! ==   c[c.length - 1]  &&  c.push(e[e.length - 1]);
    for (var u = o.normalLoop ? c.join(", ") : c.reverse().join(", "), h = s.replace(l, u).split(", "), p = 0; p < h.length; p++) h[p] = Number(h[p]);
    h.push(h[0]), this.indices = h, this.markSmoothSegment(t, o.normalLoop ? n : n.slice().reverse()), this.setUpEdgeConnectionMap()
}
}, p.prototype.insert = function(t, e, n) {

for (var o = 0; o < this.length; o++)
if (this.get(o)  ==  t) {

    if (this.get(o + 1)  ==  e) return this.removeFromEdgeConnectionMap(), this.indices.splice(o + 1, 0, n), this.setUpEdgeConnectionMap(), !0;
    if (this.get(o - 1)  ==  e) return this.removeFromEdgeConnectionMap(), 0  ==  o ? this.indices.splice(this.loopLength, 0, n) : this.indices.splice(o, 0, n), this.setUpEdgeConnectionMap(), !0
}
return !1
}, p.prototype.insertPoint = function(t, e) {

this.removeFromEdgeConnectionMap();
for (var n = 0; n < this.loopLength; n++) {

    var r = this.get(n),
    i = this.get(n + 1),
    a = t.vertices[r],
    l = t.vertices[i];
    if (s.isPointInsideLineSegment(e, new o.Line3(a, l))) {

        var c = t.verticeMap.contains(e);
        this.insert(r, i, c)
    }
}
return this.setUpEdgeConnectionMap(), []
}, p.prototype.applySplit = function(t) {

this.removeFromEdgeConnectionMap();
for (var e = 0; e < this.loopLength; e++) {

    var n = this.indices[e];
    null  !=  t[n]  &&  0  ==  this.containSegments([n, t[n]])  &&  (this.indices[e] = t[n])
}
this.setUpEdgeConnectionMap()
}, p.prototype.applyReplaceMap = function(t) {

this.removeFromEdgeConnectionMap(), r.applyReplaceMap(this.indices, t), this.smoothMap.applyReplaceMap(t, this.indices), this.setUpEdgeConnectionMap()
}, p.prototype.closePath = function() {

return this.removeFromEdgeConnectionMap(), this.length > 2  &&  this.get(0)  !=  this.get(this.length - 1)  &&  this.indices.push(this.get(0)), this.setUpEdgeConnectionMap(), this
}, p.prototype.getVertexEdges = function(t) {

var e = [],
n = this.indices.indexOf(t);
return n < 0  ||  (e.push(this.get(n + 1)), e.push(this.get(n - 1))), e
}, p.prototype.collectVertexEdgesInfo = function(t) {

for (var e = 0; e < this.length; e++) {

    var n = [];
    n.push(this.get(e + 1)), n.push(this.get(e - 1)), t[this.get(e)] ? r.mergeUniqueArray(t[this.get(e)], n) : t[this.get(e)] = n
}
}, p.prototype.contains = function(t) {

return null  !=  this.getVertexPosition(t)
}, p.prototype.getVertexPosition = function(t) {

for (var e = 0; e < this.length; e++)
if (this.get(e)  ==  t) return e
}, p.prototype.getSlicedPaths = function(t) {

var e = [],
n = t[0],
o = t[t.length - 1],
r = this.getVertexPosition(n),
i = this.getVertexPosition(o);

function a(e) {

    if (e[e.length - 1]  ==  t[0])
    for (u = 1; u < t.length - 1; u++) e.push(t[u]);
    else
    for (u = t.length - 2; u > 0; u--) e.push(t[u])
}
if (null  !=  r  &&  null  !=  i) {

    var s = [],
    l = Math.min(r, i),
    c = Math.max(r, i);
    if (c - l  ==  1) s = t;
    else {

        for (var u = l; u  <=  c; u++) s.push(this.get(u));
        a(s)
    }
var h = [];
for (u = 0; u  <=  this.loopLength - (c - l); u++) h.push(this.get(c + u));
a(h);
var d = new p(s),
f = new p(h);
d.closePath(), f.closePath(), e.push(d), e.push(f)
}
return e
}, p.prototype.removeIdleInnerPoint = function(t, e) {

this.removeInnerCircle(), this.removeFromEdgeConnectionMap();
for (var n = 0; n < this.loopLength; n++) {

    var r = this.get(n),
    i = this.get(n + 1),
    a = this.get(n + 2);
    if ((e  &&  e[i] ? e[i] : t.getVertexEdges(i)).length < 3) {

        var l = t.vertices[r],
        c = t.vertices[i],
        u = t.vertices[a],
        p = s.isPointOnLineSegment(c, new o.Line3(l, u)),
        d = Array.from(h.getAllUsedIndices(t));
        if (p  &&  !d.includes(i)) {

            var f = this.getIndex(n + 1);
            this.indices.splice(f, 1), n = 0
        }
}
}
this.setUpEdgeConnectionMap(), this.closePath()
}, p.prototype.containsOverlapSegment = function(t, e, n) {

var r = this.polyPath ? this.polyPath.document : t;
if (r  ||  (r = t), !r  ||  !t) return !1;
for (var i = t.vertices[e], a = t.vertices[n], l = {
}, c = 0, u = 0; c < 2  &&  u < this.loopLength; u++) {

var h = this.get(u),
p = this.get(u + 1),
d = r.vertices[h],
f = r.vertices[p],
m = new o.Line3(d, f),
g = s.getPositionType(i, m),
v = s.getPositionType(a, m),
y = s.isPositionTypeOnLineSegment(g),
b = s.isPositionTypeOnLineSegment(v);
y  &&  null  ==  l[e]  &&  (l[e] = {

    position: g,
    edge: [h, p]
}, c++), b  &&  null  ==  l[n]  &&  (l[n] = {

position: v,
edge: [h, p]
}, c++)
}
return c < 2 ? void 0 : l
}, p.prototype.validate = function(t) {

var e = !0;
if (!t) return this.loopLength > 2;
for (var n = 0; n < this.loopLength; ++n)(this.get(n) < 0  ||  this.get(n) > t.vertices.length - 1)  &&  (e = !1);
if (!e  ||  this.loopLength  <=  2) return !1;
var o = this.get3DPath(t);
return !!u.getPlaneFromPolygon(o)
}, p.prototype.markSmoothSegment3D = function(t, e, n) {

n  ||  (n = new l(t));
for (var o = 0; o < e.length - 1; o++) {

    var r = e[o],
    i = e[o + 1],
    a = t.verticeMap.contains(r),
    s = t.verticeMap.contains(i);
    null  !=  a  &&  null  !=  s  &&  this.smoothMap.add(a, s, {

        smooth: !0,
        smoothSegmentInfo: n.toJSON()
    })
}
}, p.prototype.markSmoothSegment = function(t, e, n) {

n  ||  (n = new l(t));
for (var o = 0; o < e.length - 1; o++) {

    var r = e[o],
    i = e[o + 1];
    null  !=  r  &&  null  !=  i  &&  this.smoothMap.add(r, i, {

        smooth: !0,
        smoothSegmentInfo: n.toJSON()
    })
}
}, p.prototype.isSmoothSegment = function(t, e) {

if (!this.smoothMap) return !1;
var n = this.smoothMap.get(t, e);
return n  &&  n.smooth
}, p.prototype.markSmoothSegmentWithMap = function(t) {

for (var e = 0; e < this.length - 1; e++) {

    var n = this.get(e),
    o = this.get(e + 1);
    if (null  !=  n  &&  null  !=  o) {

        var r = t.get(n, o);
        r  &&  this.smoothMap.add(n, o, r)
    }
}
}, p.prototype.decoupleSelfInteraction = function() {

for (var t = {
}, e = void 0, n = 0; n < this.loopLength; n++) {

var o = this.get(n);
null  ==  t[o] ? t[o] = [n] : (t[o].push(n), (null  ==  e  ||  e[0] > t[o][0])  &&  (e = t[o]))
}
if (e) {

    var r = e[0],
    i = e[e.length - 1],
    a = _.clone(this.indices),
    s = a.splice(r, i - r);
    return s.shift(), [a, s]
}
return [_.clone(this.indices)]
}, p.prototype.fromJSON = function(t, e) {

return p.migrate(t, e), this.indices = [], this.addIndices(t.indices), t.smoothMap  &&  (this.smoothMap = a.loadModel(i.Class, t.smoothMap, e)), this
}, p.prototype.toJSON = function(t) {

return {

    Class: this.Class,
    PolySubPathVersion: this.PolySubPathVersion,
    indices: this.indices.slice(),
    smoothMap: this.smoothMap.toJSON()
}
}, p.prototype.removeInnerCircle = function() {

this.removeFromEdgeConnectionMap();
for (var t = 0; t < this.loopLength; t++) this.get(t)  ==  this.get(t + 2)  &&  (t + 1 + 2 > this.length ? (this.indices.splice(t + 1, 1), this.indices.splice(0, 1)) : this.indices.splice(t + 1, 2), t  -=  1);
for (t = 0; t < this.loopLength; t++) this.get(t)  ==  this.get(t + 1)  &&  (this.indices.splice(t, 1), t  -=  1);
this.setUpEdgeConnectionMap()
}, p.prototype.hasCircleCenter = function() {

return void 0  ! ==   this.getCircleCenter()
}, p.prototype.getPolyPlane = function() {

return this.polyPlane ? this.polyPlane : this.polyPath ? this.polyPath.polyPlane : void 0
}, p.prototype.setUpEdgeConnectionMap = function() {

if (this.polyPath  &&  this.polyPath.document  &&  !this.polyPath.document.isTextDocument()  &&  !this.polyPath.document.isMoldingDocument()  &&  !(this.length  <=  2  ||  this.get(0)  !=  this.get(this.length - 1)))
for (var t = this.polyPath, e = this.polyPath.document, n = this.indices.slice().join(", "), o = 0; o < this.loopLength; o++) {

    var r = [this.get(o), this.get(o + 1)].sort().join(", ");
    this.polyPlane = t.polyPlane, e.sharedEdgeRelationMap[r]  ||  (e.sharedEdgeRelationMap[r] = {
    }), e.sharedEdgeRelationMap[r][n] = this
}
}, p.prototype.removeFromEdgeConnectionMap = function() {

if (this.polyPath  &&  this.polyPath.document  &&  !this.polyPath.document.isTextDocument()  &&  !this.polyPath.document.isMoldingDocument())
for (var t = this.polyPath, e = this.polyPath.document, n = this.indices.slice().join(", "), o = 0; o < this.loopLength; o++) {

    var r = [this.get(o), this.get(o + 1)].sort().join(", ");
    this.polyPath = t, t  &&  (this.polyPlane = t.polyPlane), e.sharedEdgeRelationMap[r]  &&  delete e.sharedEdgeRelationMap[r][n]
}
}, p.prototype.getCircleCenter = function(t) {

if (this.loopLength > 2  &&  this.smoothMap.length()   == =  this.loopLength) {

    var e = this.get3DPath(t),
    n = u.getPolygonBoundingBox3d(e);
    return new o.Vector3(n.center.x, n.center.y, n.center.z)
}
}, p.prototype.getRelativeIndices = function(t) {

if (!this.loopLength  ||  !t  ||  !t.length) return [];
for (var e = new Map, n = this.indices, o = 0; o < this.loopLength; o++) e.set(n[o], o);
var r = [];
return t.forEach((function(t) {

    null  !=  e.get(t)  &&  r.push(e.get(t))
})), r.length  !=  t.length ? [] : r
}, p.prototype.getWorldPos3d = function(t, e) {

var n = this.get3DPath(t),
r = this.polyPath.plane,
i = d.projection2DPaths(r, [n]);
if (0  ! ==   i.length) {

    // Class: a
var a = function(t, e) {

        var n = (new o.Box3).makeEmpty();
        e.forEach((function(t) {

            n.expandByPoint(t)
        }));
    var r = n.max.x - n.min.x,
    i = n.max.y - n.min.y,
    a = n.min.x + r * t.x,
    s = n.min.y + i * t.y;
    return new o.Vector3(a, s, 0)
}(e, i[0]);
return a ? d.projection3DPoint(r, a) : void 0
}
}, p.prototype.getSmoothIndices = function() {

if (this.loopLength) {

    for (var t = new Map, e = this.indices, n = 0; n < this.loopLength; n++) t.set(e[n], n);
    var o = [],
    r = Object.keys(this.smoothMap);
    for (var i in r) {

        var a, s, c = r[i],
        u = c.split(", "),
        h = t.get(parseInt(u[0])),
        p = t.get(parseInt(u[1])),
        d = this.smoothMap[c].smoothSegmentInfo;
        null  !=  h  &&  null  !=  p  &&  (h < p ? (a = h, s = p) : (a = p, s = h), s   == =  this.loopLength - 1  &&  0   == =  a ? o.push({

            s,
            e: a,
            smoothSegmentInfo: d
        }) : o.push({

        s: a,
        e: s,
        smoothSegmentInfo: d
    }))
}
if (o.sort((function(t, e) {

    return t.s - e.s
})), e = [], 0   == =  o.length) return e;
var f = [o[0].s],
m = o[0].e,
g = o[0].smoothSegmentInfo;
for (n = 1; n < o.length; n++) {

    var v = o[n];
    v.s  ! ==   m  ||  v.smoothSegmentInfo  &&  !l.isTheSameSegment(v.smoothSegmentInfo, g) ? ((f.length > 1  ||  0   == =  e.length)  &&  (f.push(m), e.push({

        data: f,
        smoothSegmentInfo: g
    })), f = [v.s], m = v.e, g = v.smoothSegmentInfo) : (f.push(v.s), m = v.e)
}
return f.length > 0  &&  (0  ! ==   m  ||  0   == =  e.length  ||  e[0].smoothSegmentInfo  &&  !l.isTheSameSegment(e[0].smoothSegmentInfo, g) ? (f.push(m), e.push({

    data: f,
    smoothSegmentInfo: g
})) : e[0].data = f.concat(e[0].data)), e
}
}, p.prototype.getSmoothPaths = function(t) {

var e = t.vertices,
n = this.indices,
o = this.getSmoothIndices(),
r = [];
return o.forEach((function(t) {

    var o = [];
    t.data.forEach((function(t) {

        o.push(e[n[t]])
    })), r.push({

    data: o,
    smoothSegmentInfo: t.smoothSegmentInfo
})
})), r
}, p.prototype.destroy = function() {

this.removeFromEdgeConnectionMap(), this.indices = void 0, this.smoothMap = void 0, this.document = void 0, this.polyPath = void 0, this.polyPlane = void 0
}
}, function(t, e, n) {

var o, r, i, a, s;
o = n(87), r = n(58).utf8, i = n(88), a = n(58).bin, (s = function(t, e) {

    t.constructor  ==  String ? t = e  &&  "binary"   == =  e.encoding ? a.stringToBytes(t) : r.stringToBytes(t) : i(t) ? t = Array.prototype.slice.call(t, 0) : Array.isArray(t)  ||  (t = t.toString());
    for (var n = o.bytesToWords(t), l = 8 * t.length, c = 1732584193, u = -271733879, h = -1732584194, p = 271733878, d = 0; d < n.length; d++) n[d] = 16711935 & (n[d] << 8 | n[d] >>> 24) | 4278255360 & (n[d] << 24 | n[d] >>> 8);
    n[l >>> 5] |= 128 << l % 32, n[14 + (l + 64 >>> 9 << 4)] = l;
    var f = s._ff,
    m = s._gg,
    g = s._hh,
    v = s._ii;
    for (d = 0; d < n.length; d  +=  16) {

        var y = c,
        b = u,
        x = h,
        w = p;
        c = f(c, u, h, p, n[d + 0], 7, -680876936), p = f(p, c, u, h, n[d + 1], 12, -389564586), h = f(h, p, c, u, n[d + 2], 17, 606105819), u = f(u, h, p, c, n[d + 3], 22, -1044525330), c = f(c, u, h, p, n[d + 4], 7, -176418897), p = f(p, c, u, h, n[d + 5], 12, 1200080426), h = f(h, p, c, u, n[d + 6], 17, -1473231341), u = f(u, h, p, c, n[d + 7], 22, -45705983), c = f(c, u, h, p, n[d + 8], 7, 1770035416), p = f(p, c, u, h, n[d + 9], 12, -1958414417), h = f(h, p, c, u, n[d + 10], 17, -42063), u = f(u, h, p, c, n[d + 11], 22, -1990404162), c = f(c, u, h, p, n[d + 12], 7, 1804603682), p = f(p, c, u, h, n[d + 13], 12, -40341101), h = f(h, p, c, u, n[d + 14], 17, -1502002290), c = m(c, u = f(u, h, p, c, n[d + 15], 22, 1236535329), h, p, n[d + 1], 5, -165796510), p = m(p, c, u, h, n[d + 6], 9, -1069501632), h = m(h, p, c, u, n[d + 11], 14, 643717713), u = m(u, h, p, c, n[d + 0], 20, -373897302), c = m(c, u, h, p, n[d + 5], 5, -701558691), p = m(p, c, u, h, n[d + 10], 9, 38016083), h = m(h, p, c, u, n[d + 15], 14, -660478335), u = m(u, h, p, c, n[d + 4], 20, -405537848), c = m(c, u, h, p, n[d + 9], 5, 568446438), p = m(p, c, u, h, n[d + 14], 9, -1019803690), h = m(h, p, c, u, n[d + 3], 14, -187363961), u = m(u, h, p, c, n[d + 8], 20, 1163531501), c = m(c, u, h, p, n[d + 13], 5, -1444681467), p = m(p, c, u, h, n[d + 2], 9, -51403784), h = m(h, p, c, u, n[d + 7], 14, 1735328473), c = g(c, u = m(u, h, p, c, n[d + 12], 20, -1926607734), h, p, n[d + 5], 4, -378558), p = g(p, c, u, h, n[d + 8], 11, -2022574463), h = g(h, p, c, u, n[d + 11], 16, 1839030562), u = g(u, h, p, c, n[d + 14], 23, -35309556), c = g(c, u, h, p, n[d + 1], 4, -1530992060), p = g(p, c, u, h, n[d + 4], 11, 1272893353), h = g(h, p, c, u, n[d + 7], 16, -155497632), u = g(u, h, p, c, n[d + 10], 23, -1094730640), c = g(c, u, h, p, n[d + 13], 4, 681279174), p = g(p, c, u, h, n[d + 0], 11, -358537222), h = g(h, p, c, u, n[d + 3], 16, -722521979), u = g(u, h, p, c, n[d + 6], 23, 76029189), c = g(c, u, h, p, n[d + 9], 4, -640364487), p = g(p, c, u, h, n[d + 12], 11, -421815835), h = g(h, p, c, u, n[d + 15], 16, 530742520), c = v(c, u = g(u, h, p, c, n[d + 2], 23, -995338651), h, p, n[d + 0], 6, -198630844), p = v(p, c, u, h, n[d + 7], 10, 1126891415), h = v(h, p, c, u, n[d + 14], 15, -1416354905), u = v(u, h, p, c, n[d + 5], 21, -57434055), c = v(c, u, h, p, n[d + 12], 6, 1700485571), p = v(p, c, u, h, n[d + 3], 10, -1894986606), h = v(h, p, c, u, n[d + 10], 15, -1051523), u = v(u, h, p, c, n[d + 1], 21, -2054922799), c = v(c, u, h, p, n[d + 8], 6, 1873313359), p = v(p, c, u, h, n[d + 15], 10, -30611744), h = v(h, p, c, u, n[d + 6], 15, -1560198380), u = v(u, h, p, c, n[d + 13], 21, 1309151649), c = v(c, u, h, p, n[d + 4], 6, -145523070), p = v(p, c, u, h, n[d + 11], 10, -1120210379), h = v(h, p, c, u, n[d + 2], 15, 718787259), u = v(u, h, p, c, n[d + 9], 21, -343485551), c = c + y >>> 0, u = u + b >>> 0, h = h + x >>> 0, p = p + w >>> 0
    }
return o.endian([c, u, h, p])
})._ff = function(t, e, n, o, r, i, a) {

var s = t + (e & n | ~e & o) + (r >>> 0) + a;
return (s << i | s >>> 32 - i) + e
}, s._gg = function(t, e, n, o, r, i, a) {

var s = t + (e & o | n & ~o) + (r >>> 0) + a;
return (s << i | s >>> 32 - i) + e
}, s._hh = function(t, e, n, o, r, i, a) {

var s = t + (e ^ n ^ o) + (r >>> 0) + a;
return (s << i | s >>> 32 - i) + e
}, s._ii = function(t, e, n, o, r, i, a) {

var s = t + (n ^ (e | ~o)) + (r >>> 0) + a;
return (s << i | s >>> 32 - i) + e
}, s._blocksize = 16, s._digestsize = 16, t.exports = function(t, e) {

if (void 0  ! ==   t) {

    var n = o.wordsToBytes(s(t, e));
    return e  &&  e.asBytes ? n : e  &&  e.asString ? a.bytesToString(n) : o.bytesToHex(n)
}
}
}, function(t, e, n) {

var o, r = {
}.hasOwnProperty;
o = function(t) {

    function e(t) {

        e.__super__.constructor.call(this), this.depthTest = !1, this.depthWrite = !1, this.transparent = !0, this.dashSize = .8, this.gapSize = .4, this.setValues(t)
    }
return function(t, e) {

    for (var n in e) r.call(e, n)  &&  (t[n] = e[n]);

    function o() {

        this.constructor = t
    }
o.prototype = e.prototype, t.prototype = new o, t.__super__ = e.prototype
}(e, t), e
}(n(28).LineDashedMaterial), t.exports = o
}, function(t, e, n) {

"use strict";
var o = n(1),
r = n(19),
i = n(6),
a = n(22),
s = n(3),
l = n(60),
c = n(93),
u = n(4),
h = function(t, e, n, o) {

    this.document = t, this.polyPaths = e  ||  [], this.face3ds = n, this.to2dMatrix = o, this.to3dMatrix = (new THREE.Matrix4).getInverse(o), this.polyPathTo2dMap = new Map, this.face3dTo2dMap = new Map, this.intersects = this._getIntersectPaths(), this.restoringMap = this._buildRestoringVertexMap()
};
h.prototype._getPolyPathsAllIndices = function() {

    var t = new Set;
    this.polyPaths.forEach((function(e) {

        e.subPaths.forEach((function(e) {

            e.indices.forEach((function(e) {

                t.add(e)
            }))
    }))
}));
var e = [];
return t.forEach((function(t) {

    e.push(t)
})), e
}, h.prototype._buildRestoringVertexMap = function() {

var t = [],
e = new Set;
return this.polyPaths.forEach(function(n) {

    var o = n.subPaths.map(function(n) {

        return n.indices.map(function(n) {

            var o = this.document.vertices[n],
            i = r.vertex3dTo2dForClipper(o, this.to2dMatrix);
            return i.docIndex = n, e.has(n)  ||  (e.add(n), t.push(i)), i
        }.bind(this))
}.bind(this));
this.polyPathTo2dMap.set(n, o)
}.bind(this)), this.face3ds.forEach(function(e, n) {

var o = e.map(function(e, o) {

    return e.map(function(e, i) {

        var a = r.vertex3dTo2dForClipper(e, this.to2dMatrix);
        return a.faceInfo = {

            faceIndex: n,
            pathIndex: o,
            vertexIndex: i
        }, t.push(a), a
}.bind(this))
}.bind(this));
this.face3dTo2dMap.set(e, o)
}.bind(this)), new a(t, a.DimensionType.D_2D)
}, h.prototype._getIntersectPaths = function() {

var t = new c(10),
e = this.polyPaths.map(function(t) {

    return t.subPaths.map(function(t) {

        return t.indices.map(function(t) {

            var e = this.document.vertices[t],
            n = r.vertex3dTo2dForClipper(e, this.to2dMatrix);
            return n.docIndex = t, n
        }.bind(this))
}.bind(this))
}.bind(this)),
n = this.face3ds.map(function(t, e) {

    return t.map(function(t, n) {

        return t.map(function(t, o) {

            var i = r.vertex3dTo2dForClipper(t, this.to2dMatrix);
            return i.faceInfo = {

                faceIndex: e,
                pathIndex: n,
                vertexIndex: o
            }, i
    }.bind(this))
}.bind(this))
}.bind(this));
e.forEach(function(e, n) {

    var o = r.simplifyPath(e.slice(0));
    if (o.length > 0) {

        var i = u.getPolygonBoundingBox(o[0][0]);
        i.path = o, i.index = n, i.AABB = new l(i.square.minX, i.square.minY, i.square.minZ, i.square.maxX, i.square.maxY, i.square.maxZ), t.insertObject(i)
    }
}.bind(this));
var o = [];
return n.forEach(function(e) {

    var n = r.simplifyPath(e.slice(0));
    if (n.length > 0) {

        var i = u.getPolygonBoundingBox(n[0][0]);
        i.AABB = new l(i.square.minX, i.square.minY, i.square.minZ, i.square.maxX, i.square.maxY, i.square.maxZ), o = t.queryOverlaps(i)
    }
}.bind(this)), o = o.map(function(t) {

return t.index
}.bind(this))
}, h.prototype.restoreFace3ds = function(t) {

var e = [],
n = (t = t.map((function(t) {

    return t.map((function(t) {

        return t.map((function(t) {

            return new THREE.Vector3(t.x, t.y, 0)
        }))
}))
}))).map(function(t, n) {

return t.map(function(t, o) {

    return t.map(function(t, r) {

        var i = void 0,
        a = this.restoringMap.nearestVertex(t);
        if (a)
        if (void 0  ! ==   a.docIndex) i = this.document.vertices[a.docIndex].clone();
        else {

            var s = a.faceInfo;
            i = this.face3ds[s.faceIndex][s.pathIndex][s.vertexIndex]
        }
    else i = t.clone().applyMatrix4(this.to3dMatrix), e.push({

        faceIndex: n,
        pathIndex: o,
        vertexIndex: r
    });
return i
}.bind(this))
}.bind(this))
}.bind(this));
return e.length > 0  &&  this._restoreMissedVertices(n, t, e), n
}, h.prototype._restoreMissedVertices = function(t, e, n) {

var o = this._buildVertexMapForFace2ds(e);
n.forEach(function(n) {

    this._restoreMissedVertex(t, e, n, o)
}.bind(this))
}, h.prototype._buildVertexMapForFace2ds = function(t) {

var e = [];
return t.forEach((function(t, n) {

    t.forEach((function(t, o) {

        t.forEach((function(t, r) {

            var i = t.clone();
            i.faceInfo = {

                faceIndex: n,
                pathIndex: o,
                vertexIndex: r
            }, e.push(i)
    }))
}))
})), new a(e, a.DimensionType.D_2D)
}, h.prototype._restoreMissedVertex = function(t, e, n, o) {

var r = t[n.faceIndex][n.pathIndex],
a = r[n.vertexIndex],
s = e[n.faceIndex][n.pathIndex],
l = s[n.vertexIndex],
c = this.restoringMap.nearestVertex(l, 1);
if (c) r[n.vertexIndex] = c.target3d;
else {

    var u = this._getConnectedVertices(s, n.vertexIndex),
    h = u[0],
    p = u[1],
    d = this._searchOriginalEdge(e, a, l, h, o),
    f = this._searchOriginalEdge(e, a, l, p, o);
    if (!(d.length  <=  0  ||  f.length  <=  0)) {

        var m = new THREE.Line3(d[0], d[1]),
        g = new THREE.Line3(f[0], f[1]),
        v = i.getIntersection(m, g);
        v  &&  (r[n.vertexIndex] = v, l.target3d = v, this.restoringMap.put(l))
    }
}
}, h.prototype._searchOriginalEdge = function(t, e, n, o, r) {

var i = this.restoringMap.nearestVertices(o, 10),
a = [];
if ((i = i.filter((function(t) {

    return void 0  ! ==   t.faceInfo  ||  void 0  ! ==   t.docIndex
}))).length > 0)
for (var s = 0; s < i.length; s++) {

    var l = i[s];
    if ((a = this._getOriginalEdge(e, l)).length > 0) break
} else
for (var c = o.clone().sub(n).normalize(), u = this._searchQualifiedStartVertices(t, o, c, r), h = 0; h < u.length  &&  !((a = this._getOriginalEdge(e, u[h])).length > 0); h++);
return a
}, h.prototype._getOriginalEdge = function(t, e) {

var n = void 0,
r = void 0;
if (void 0  ! ==   e.docIndex) {

    var i = this.document.vertices,
    a = (n = i[e.docIndex], t.clone().sub(n)),
    s = this._getVertexEdgesFromPolyPaths(e.docIndex).find(function(t) {

        var e = i[t].clone().sub(n);
        return o.isSameDirection(a, e)
    }.bind(this));
void 0  ! ==   s  &&  (r = i[s])
} else {

var l = this.face3ds[e.faceInfo.faceIndex][e.faceInfo.pathIndex];
n = l[e.faceInfo.vertexIndex], a = t.clone().sub(n), r = this._getConnectedVertices(l, e.faceInfo.vertexIndex).find(function(t) {

    var e = t.clone().sub(n);
    return o.isSameDirection(a, e)
}.bind(this))
}
return r ? [n, r] : []
}, h.prototype._searchQualifiedStartVertices = function(t, e, n, r) {

for (var i, a = r.nearestVertices(e, 10), s = 0; s < a.length; s++) {

    var l = a[s];
    if (l  ! ==   e) {

        var c = l.faceInfo,
        u = t[c.faceIndex][c.pathIndex];
        if (i = this._getConnectedVertices(u, c.vertexIndex).find((function(t) {

            var r = t.clone().sub(e).normalize();
            return !!o.isNormalSameDirection(r, n)
        }))) break
}
}
if (!i) return [];
var h = this.restoringMap.nearestVertices(i, 10).filter((function(t) {

    return void 0  ! ==   t.faceInfo  ||  void 0  ! ==   t.docIndex
}));
return h.length > 0 ? h : this._searchQualifiedStartVertices(t, i, n, r)
}, h.prototype._getVertexEdgesFromPolyPaths = function(t) {

var e = [];
return this.polyPaths.forEach((function(n) {

    var o = n.getVertexEdges(t);
    o  &&  s.mergeUniqueArray(e, o)
})), e
}, h.prototype._getConnectedVertices = function(t, e) {

var n = o.isPointEqual(t[0], t[t.length - 1]),
r = (e - 1 + t.length) % t.length;
n  &&  r   == =  t.length - 1  &&  r--;
var i = (e + 1) % t.length;
return n  &&  0  ==  i  &&  i++, [t[r], t[i]]
}, t.exports = h
}, function(t, e, n) {

"use strict";
var o = n(29),
r = n(0),
i = n(7),
a = n(16),
s = (n(3), n(1)),
l = (n(24), n(3), n(11).instance, n(70)),
c = n(0),
u = n(17),
h = n(43),
p = n(31),
d = n(30),
f = 0,
m = 1,
g = 2,
v = 3,
y = 4,
b = [{

        type: m,
        strings: ["kitchen cabinet/cbnt handle type 0", "kitchen cabinet/cbnt handle type 1"]
    }, {

    type: g,
    strings: ["basin/single basin - on top of others"]
}, {

type: v,
strings: ["appliance/others", "build element/air-conditioning vent"]
}, {

type: y,
strings: ["200 - on the floor", "build element/column", "build element/railing"]
}],
x = function(t) {

    var e = f;
    return b.forEach((function(n) {

        -1  !=  n.strings.indexOf(t)  &&  (e = n.type)
    })), e
},
w = function(t) {

    o.call(this, t), this.displaySettings.groupMesh = !0, this.displaySettings.showEdge = !1, this.position = new THREE.Vector3(0, 0, 0), this.rotation = new THREE.Quaternion, this.scale = new THREE.Vector3(100, 100, 100), this._showAsPreview = !1
};
w.Class = "HswContentDocument", w.HswContentDocumentVersion = "0.1", w.migrate = function(t, e) {

    o.migrate(t, e)
}, w.migrateTree = function(t, e) {

o.migrateTree(t, e)
}, i.registerModel(w.Class, w), (w.prototype = Object.create(o.prototype)).constructor = w, t.exports = w, w.prototype.cleanUp = function(t) {

this.parent  &&  this.parent.editor  &&  o.prototype.cleanUp.call(this, t)
}, w.prototype.initByMeta = function(t) {

var e = {
};
e.seekId = t.id, e.variationId = t.variationId  ||  e.seekId, e.XLength = t.XLength, e.YLength = t.YLength, e.ZLength = t.ZLength, e.topView = t.top, e.model3d = t.model3d, e.modelTexture = t.modelTexture, e.metadata = t, this.customData.entity = e, this._initModelData(), this._updateModelBounding()
}, w.prototype._initModelData = function() {

var t = this.getEntity();
x(t.metadata.contentType), this._modelTranform = function(t) {

    var e = new THREE.Matrix4;
    if ("dfe19c00-1e7b-4a11-8423-d98e59c9038d"  ==  t.metadata.id) {

        (a = new THREE.Vector3(0, 1, 0)).setLength(-t.ZLength / 2);
        var n = (new THREE.Matrix4).makeTranslation(a.x, a.y, a.z),
        o = (new THREE.Quaternion).setFromAxisAngle(s.getUnitVector3("x"), -Math.PI / 2);
        return e.makeRotationFromQuaternion(o), e.multiply(n), e
    }
if ("6f8e2463-f7e2-4807-b12d-ab29878c5439"  ==  t.metadata.id) return (a = new THREE.Vector3(0, 0, 1)).setLength(.2 * -t.YLength), e.makeTranslation(a.x, a.y, a.z), e;
if ("8c199e5e-5e5e-4449-9589-3b37ad4ec2b7"  ==  t.metadata.id) return (a = new THREE.Vector3(0, 0, 1)).setLength(.25 * -t.YLength), e.makeTranslation(a.x, a.y, a.z), e;
if ("1a93cff4-d15e-4d54-81db-961626053dc3"  ==  t.metadata.id) {

    o = (new THREE.Quaternion).setFromAxisAngle(s.getUnitVector3("z"), -Math.PI);
    var r = (new THREE.Quaternion).setFromAxisAngle(s.getUnitVector3("x"), Math.PI / 2);
    return o.multiply(r), e.makeRotationFromQuaternion(o), (a = new THREE.Vector3(0, 1, 0)).setLength(.43 * -t.ZLength), n = (new THREE.Matrix4).makeTranslation(a.x, a.y, a.z), e.multiply(n), e
}
if ("7c932853-53ab-40f1-a78e-2025c98e9660"  ==  t.metadata.id) return o = (new THREE.Quaternion).setFromAxisAngle(s.getUnitVector3("z"), -Math.PI), r = (new THREE.Quaternion).setFromAxisAngle(s.getUnitVector3("x"), Math.PI / 2), o.multiply(r), e.makeRotationFromQuaternion(o), (a = new THREE.Vector3(0, 1, 0)).setLength(t.ZLength / 2), a.add({

    x: 0,
    y: 0,
    z: .33 * t.YLength
}), n = (new THREE.Matrix4).makeTranslation(a.x, a.y, a.z), e.multiply(n), e;
var i = x(t.metadata.contentType);
if (i   == =  m)(a = new THREE.Vector3(0, 0, 1)).setLength(t.YLength / 2), e.makeTranslation(a.x, a.y, a.z);
else if (i   == =  y) o = (new THREE.Quaternion).setFromAxisAngle(s.getUnitVector3("z"), -Math.PI / 2), r = (new THREE.Quaternion).setFromAxisAngle(s.getUnitVector3("x"), Math.PI / 2), o.multiply(r), e.makeRotationFromQuaternion(o), (a = new THREE.Vector3(0, 1, 0)).setLength(t.ZLength / 2), n = (new THREE.Matrix4).makeTranslation(a.x, a.y, a.z), e.multiply(n);
else if (i   == =  g) o = (new THREE.Quaternion).setFromAxisAngle(s.getUnitVector3("x"), Math.PI / 2), e.makeRotationFromQuaternion(o), (a = new THREE.Vector3(0, 1, 0)).setLength(t.ZLength / 2 - .025), n = (new THREE.Matrix4).makeTranslation(a.x, a.y, a.z), e.multiply(n);
else {

    var a;
    (a = new THREE.Vector3(0, 0, 1)).setLength(t.YLength / 2), e.makeTranslation(a.x, a.y, a.z)
}
return e
}(t), this._modelTranformInv = (new THREE.Matrix4).getInverse(this._modelTranform)
}, w.prototype.getModelBounding = function(t) {

var e = t ? t.clone() : new THREE.Matrix4,
n = new THREE.Matrix4;
n.compose(this.position, this.rotation, this.scale), e.multiply(n);
var o = this._modelBounding.clone();
return o.applyMatrix4(e), o
}, w.prototype.getModelBoundingNoContents = function(t) {

var e = new THREE.Box3;
return e.makeEmpty(), e
}, w.prototype._updateModelBounding = function() {

this._modelBounding = new THREE.Box3;
var t = this.getEntity();
this._modelBounding.setFromCenterAndSize(new THREE.Vector3(0, 0, 0), new THREE.Vector3(t.XLength, t.ZLength, t.YLength)), this._modelBounding.applyMatrix4(this._modelTranform)
}, w.prototype.getEntity = function() {

return this.customData.entity
}, w.prototype.setShowAsPreview = function(t) {

this._showAsPreview = t
}, w.prototype.isShowAsPreview = function() {

return this._showAsPreview
}, w.prototype.getModelToViewMatrix = function() {

var t = new THREE.Matrix4;
return t.compose(this.position, this.rotation, this.scale), t.multiply(this._modelTranform), t
}, w.prototype.setFromViewMatrix = function(t) {

var e = t.clone();
e.multiply(this._modelTranformInv), e.decompose(this.position, this.rotation, this.scale)
}, w.prototype.moveToPosition = function(t) {

this.setPosition(t), this.updateSnapPlane()
}, w.prototype.setPosition = function(t) {

this.position.copy(t)
}, w.prototype.adjustApplianceDefaultRotation = function() {

var t = this.getCurrentYDir(),
e = s.getUnitVector3("z"),
n = this.getCurrentUpDir(),
o = new THREE.Vector3;
if (o.crossVectors(e, n), o.crossVectors(n, o.clone()), !(o.length() < 1e-4)) {

    o.normalize();
    var r = s.angleTo(o, t, n),
    i = new THREE.Quaternion;
    i.setFromAxisAngle(n, -r), i.multiply(this.rotation), this.rotation.copy(i)
}
}, w.prototype.initPosAndDir = function(t, e) {

this.setPosition(t), this.setNewUpDir(e);
var n = this.getEntity();
x(n.metadata.contentType)   == =  v  &&  this.adjustApplianceDefaultRotation(), this.updateSnapPlane()
}, w.prototype.updateTempNodePosAndDir = function(t, e) {

this.position.copy(t), this.setNewUpDir(e), this.contentDisplay  &&  this.contentDisplay.update()
}, w.prototype.isAttached = function() {

return !!this.customData.indicesSet
}, w.prototype.getCurrentYDir = function() {

var t = new THREE.Vector3(0, 1, 0);
return t.applyQuaternion(this.rotation), t
}, w.prototype.getCurrentUpDir = function() {

var t = new THREE.Vector3(0, 0, 1);
return t.applyQuaternion(this.rotation), t
}, w.prototype.getSelectMesh = function() {

if (this.contentDisplay) return this.contentDisplay.getSelectMesh()
}, w.prototype.setNewUpDir = function(t) {

var e = this.getCurrentUpDir(),
n = new THREE.Quaternion;
n.setFromUnitVectors(e, t), n.multiply(this.rotation), this.rotation.copy(n), this.contentDisplay  &&  this.contentDisplay.update()
}, w.prototype.setNewYDir = function(t) {

var e = this.getCurrentYDir(),
n = new THREE.Quaternion;
n.setFromUnitVectors(e, t), n.multiply(this.rotation), this.rotation.copy(n), this.contentDisplay  &&  this.contentDisplay.update()
}, w.prototype.getRotation = function() {

return this.rotation.clone()
}, w.prototype.setRotation = function(t) {

this.rotation.copy(t), this.contentDisplay  &&  this.contentDisplay.update()
}, w.prototype.getWorkplane = function() {

var t = this.getCurrentUpDir(),
e = this.position.clone(),
n = new THREE.Plane;
return n.setFromNormalAndCoplanarPoint(t, e), {

    plane: n,
    original: e,
    normal: t
}
}, w.prototype.commiteChange = function() {

this.updateSnapPlane()
}, w.prototype.getContentCenter = function() {

return this.position.clone()
}, w.prototype.getScale = function() {

return this.scale.clone()
}, w.prototype.fromJSON = function(t, e) {

if (w.migrate(t, e), o.prototype.fromJSON.call(this, t, e), t.customData  &&  t.customData.entity) {

    this.customData.entity = Object.assign({
    }, t.customData.entity), this._initModelData();
var n = new THREE.Matrix4;
n.fromArray(this.customData.entity.transformArray), this.setFromViewMatrix(n), this._updateModelBounding()
}
if (this.customData  &&  this.customData.pointsSet) {

    var r = this.customData.pointsSet.map((function(t) {

        return new THREE.Vector3(t.x, t.y, t.z)
    }));
this.customData.pointsSet = r
}
}, w.prototype.toJSON = function(t) {

this.customData.entity.transformArray = this.getModelToViewMatrix().toArray();
var e = o.prototype.toJSON.call(this, t);
return e.HswContentDocumentVersion = w.HswContentDocumentVersion, e.Class = w.Class, e
}, w.prototype.cloneCustomData = function() {

function t(t) {

    var e = Object.assign({
    }, t);
return w._verticesToVector3ForPath(e), e
}
var e = Object.assign({
}, this.customData);
return e.refPaths  &&  (e.refPaths = e.refPaths.map((function(e) {

    return o = t(n = e), n.prevPath  &&  (o.prevPath = t(n.prevPath)), n.nextPath  &&  (o.nextPath = t(n.nextPath)), o;
    var n, o
}))), e
}, w.prototype.getSnapResultByDoc = function(t, e) {

// Class: n
var n = function(t, e) {

    var n, o, r = [
        [t]
    ];
return e.forEach((function(e) {

    var i = c.getPlane(e.get3DPath());
    if (i  &&  e.plane) {

        var a = Math.abs(i.distanceToPoint(t));
        if (a < 1e-4) {

            var s = c.projection2DPaths(e.plane, r),
            l = e.projectTo2dPath(e.plane);
            (function(t, e) {

                if (e.length < 1) return !1;
                var n = e[0];
                if (!c.pathContainsPath([n], t, u.SCALE_FACTOR)) return !1;
                for (var o = 1; o < e.length; o++) {

                    var r = e[o];
                    if (c.pathContainsPath([r], t, u.SCALE_FACTOOR)) return !1
                }
            return !0
        })(s, l)  &&  (!o  ||  a < o)  &&  (n = {

        snapPath: e,
        polyPath2ds: l,
        point2d: s[0][0]
    }, o = a)
}
}
})), n
},
o = [],
r = [];
t.getPolyPathes().forEach((function(t) {

    t.document instanceof d ? r.push(t) : o.push(t)
}));
var i = n(this.getContentCenter(), o);
if (i  &&  i.snapPath) {

    var a = i.snapPath.getIndices()[0],
    l = i.snapPath.plane.normal;
    return i.snapPath.targetNormal  &&  (l = i.snapPath.targetNormal), l = s.adjustNormal(l, e), this.setNewUpDir(l), {

        snapDocId: i.snapPath.document.docId,
        indiceSet: a.slice(0),
        pointsSet: function(t, e) {

            var n = [];
            return e.forEach((function(e) {

                n.push(t.vertices[e].clone())
            })), n
    }(i.snapPath.document, a),
relativePos: function(t, e) {

    var n = (new THREE.Box3).makeEmpty();
    e.forEach((function(t) {

        n.expandByPoint(t)
    }));
var o = n.max.x - n.min.x,
r = n.max.y - n.min.y;
return {

    x: (t.x - n.min.x) / o,
    y: (t.y - n.min.y) / r
}
}(i.point2d, i.polyPath2ds[0])
}
}(i = n(this.getContentCenter(), r))  &&  i.snapPath  &&  (i.snapPath.targetNormal  &&  (l = i.snapPath.plane.normal, l = i.snapPath.targetNormal), l = s.adjustNormal(l, e), this.setNewUpDir(l))
}, w.prototype.updateSnapPlaneByDoc = function(t) {

var e = this.getSnapResultByDoc(t, this.getCurrentUpDir());
this._setSnapResult(e)
}, w.prototype.updateSnapPlane = function(t) {

var e = this.parent;
if (e) {

    var n = this.getSnapResultByDoc(e, t  ||  this.getCurrentUpDir());
    this._setSnapResult(n)
}
}, w.prototype._setSnapResult = function(t) {

t ? (this.customData.indicesSet = t.indiceSet, this.customData.pointsSet = t.pointsSet, this.customData.relativePos = t.relativePos, this.customData.snapDocId = t.snapDocId) : (this.customData.indicesSet = void 0, this.customData.pointsSet = void 0, this.customData.relativePos = void 0, this.customData.snapDocId = void 0)
};
var P = function(t, e, n, o, r, i) {

    var a, s = {
    },
l = t.getSegmentSubPath(e);
return l  &&  0  !=  l.length ? (l.forEach((function(s) {

    if (s.polyPath.length > 0  &&  s.polyPath.get(0).containSegments(e))
    if (2  ==  e.length  &&  n  &&  o) {

        var l = e[0],
        c = e[1],
        u = MoldingToolUtil.getProfileCordinateByEdge(s, n, o, t, l, c, r);
        s.cordinate = u, i  &&  !MoldingToolUtil.checkMoldingConnectCorrectlyByPathData(t, s, i, e)  ||  (a = s)
    } else a = s
})), s = a) : s
};
w.prototype.mapToNewPositionPolypath = function(t) {

    n(8);
    var e = this.parent,
    o = P(e, t);
    if (o  &&  o instanceof h  &&  this.customData.relativePos) {

        var r = o.getWorldPos3d(e, this.customData.relativePos);
        this.moveToPosition(r)
    } else this.updateSnapPlane()
}, w.prototype.applyMatrix = function(t) {

var e = this.getModelToViewMatrix();
e.multiplyMatrices(t, e.clone()), this.setFromViewMatrix(e), this.customData  &&  this.customData.pointsSet  &&  (this.customData.pointsSet = p.applyMatrixToPointsSet(this, this.customData.pointsSet, t)), o.prototype.applyMatrix.call(this, t), this.contentDisplay  &&  this.contentDisplay.update()
}, w.prototype.isContentDocument = function() {

return !0
}, w.prototype.getDisplaySettings = function(t) {

if (!t) return this.displaySettings;
var e = {
};
return _.extend(e, t), e.faceRenderOrder = r.RENDER_ORDER.LIGHTBAND_FACE, e.edgeRenderOrder = r.RENDER_ORDER.LIGHTBAND_EDGE, e.facePriority = r.RAYCAST_PRIORITY.LIGHTBNAD_PLANE, e.edgePriority = r.RAYCAST_PRIORITY.LIGHTBAND_EDGE, e.showFace = !0, _.extend(e, this.displaySettings), e
}, w.prototype.getGraphicsData = function(t, e, n, r) {

var i = o.prototype.getGraphicsData.call(this, t, e, !1, r);
i.contents = [];
var a = {

    meshKey: this.docId,
    data: this.getEntity()
};
return i.contents.push(a), i
}, w.prototype.onDependencyChanged = function(t, e) {

if (t  &&  e  &&  this.parent  ==  t)
if (this.customData.snapDocId   == =  t.docId) {

    var n = void 0,
    o = e.verticesChangedMap,
    r = e.indicesChangedMap;
    r ? n = this._getReplacedInfoByIndices(r, !0) : o  &&  (n = e.fromApplyMatrix ? {

        someChanged: !1,
        someRemoved: !1,
        newVertices: this.customData.pointsSet,
        newIndices: this.customData.indicesSet
    } : this._getReplacedInfoByVertices(o, !0)), n  &&  n.someChanged  &&  n.newIndices ? this.mapToNewPositionPolypath(n.newIndices) : this.updateSnapPlane()
} else this.customData.snapDocId  ||  this.updateSnapPlane()
}, w.prototype._getReplacedInfoByIndices = function(t, e) {

var o = n(8),
r = this.customData.indicesSet,
i = this.customData.pointsSet;
if (r  &&  !(r.length  <=  0)  ||  i  &&  !(i.length  <=  0)) {

    var a = [],
    l = [],
    c = !1,
    u = !1;
    if (r  &&  r.length > 0)
    for (var h = 0; h < r.length; h++) {

        var p = r[h],
        d = t[p];
        if (void 0   == =  d  &&  (c = !0, e)) break;
        l.push(d);
        var f = this.parent.vertices[d];
        if (a.push(f.clone()), u  ||  d   == =  p  ||  (u = !0), !u  &&  i  &&  i.length > 0) {

            var m = i[h],
            g = new THREE.Vector3(m.x, m.y, m.z);
            s.isPointEqual(g, f)  ||  (u = !0)
        }
} else a = i.map((function(t) {

return new THREE.Vector3(t.x, t.y, t.z)
})), l = o.getPathIndices(this.parent, a), u = !0;
return {

    someRemoved: c,
    someChanged: u,
    newVertices: a,
    newIndices: l
}
}
}, w.prototype._getReplacedInfoByVertices = function(t, e) {

var o = n(8),
r = this.customData.pointsSet;
if (r  &&  !(r.length  <=  0)) {

    for (var i = [], a = [], l = !1, c = !0, u = 0; u < r.length; u++) {

        var h = r[u],
        p = t.getVertexData(r[u], "target");
        if (p) i.push(p.clone()), c  ||  s.isPointEqual(h, p)  ||  (c = !0);
        else if (null  ==  this.parent.verticeMap.contains(h)) {

            if (l = !0, e) break
        } else i.push(h.clone())
}
if (!(l  &&  e  ||  (a = o.getPathIndices(this.parent, i), c))) {

    var d = this.customData.indices;
    c = !d  ||  d.length  !=  a.length  ||  d.some((function(t, e) {

        return t  !=  a[e]
    }))
}
return {

    someRemoved: l,
    someChanged: c,
    newVertices: i,
    newIndices: a
}
}
}, w.prototype.onBeforeAddedInDocument = function(t) {

if (this.parent   == =  t) return !0;
var e = this.customData;
if (!e  ||  !e.pointsSet) return !0;
if (this.customData.docId   == =  t.docId) return !0;
var n = [],
o = !1;
return e.pointsSet.forEach(function(e) {

    var r = t.verticeMap.contains(e);
    null  !=  r ? n.push(r) : o = !0
}.bind(this)), o ? (this._setSnapResult(void 0), !0) : (this.customData.indicesSet = n, !0)
}, w.prototype.getModelSpaceBounding = function() {

return this._modelBounding
}, w.prototype.createContentMesh = function(t, e, n, o) {

var r, i = {

    addedMeshes: {
    },
updatedMeshes: {
},
removedMeshes: {
},
unchangedMeshes: {
}
},
a = this.getGraphicsPath(),
s = n[a];
s  &&  s.length > 0  &&  (r = s[0].contentDisplay), this.contentDisplay  ||  (t.contentDocument = this, r ? (this.contentDisplay = r, this.contentDisplay.setModelData(t, this)) : this.contentDisplay = new l(t, this), this.contentDisplay.update()), this.contentDisplay  &&  this.contentDisplay.setDisplayMode(e);
var c = this.contentDisplay.node;
c.visible = null  ==  this.customData.visible  ||  this.customData.visible;
var u = [c];
return r ? i.unchangedMeshes[a] = u : i.addedMeshes[a] = u, i
}, w.prototype.createMesh = function(t, e, n) {

var o, r = {

    addedMeshes: {
    },
updatedMeshes: {
},
removedMeshes: {
},
unchangedMeshes: {
}
},
i = this.getGraphicsPath(),
s = e[i];
if (s  &&  s.length > 0  &&  (o = s[0].contentDisplay), !this.contentDisplay) {

    var c = {

        model: this,
        document: this,
        materialId: "group.content",
        isBackgroundObject: !1,
        contentDocument: this,
        type: a.MeshType.Content
    };
o ? (this.contentDisplay = o, this.contentDisplay.setModelData(c, this)) : this.contentDisplay = new l(c, this), this.contentDisplay.update()
}
this.contentDisplay  &&  this.contentDisplay.setDisplayMode(t);
var u = this.contentDisplay.node;
u.visible = null  ==  this.customData.visible  ||  this.customData.visible;
var h = [u];
return o ? r.unchangedMeshes[i] = h : r.addedMeshes[i] = h, r
}
}, function(t, e, n) {

t.exports = n(13), t.exports.jsonExtend = n(32), t.exports.Shareable = n(61).Shareable, t.exports.Undoable = n(103).Undoable, t.exports.VersionRoot = n(64).VersionRoot, t.exports.Versioned = n(9).Versioned, t.exports.Collections = n(26), t.exports.StateMachine = n(65), t.exports.GuiEvents = n(27).GuiEvents, t.exports.GuiEvent = n(27).GuiEvent, t.exports.Recorder = n(27).Recorder, t.exports.Clipboard = n(63), t.exports.extendInteractionModel = n(66).extendInteractionModel, t.exports.AbstractInteractionModel = n(66).AbstractInteractionModel, t.exports.Controller = n(104), t.exports.Appendable = n(105), t.exports.KeyCode = n(106).KeyCode, t.exports.NameManager = n(69).NameManager, t.exports.Model = n(67), t.exports.Root = n(107), t.exports.dejsonify = n(9).dejsonify, t.exports.dejsonify_construct = n(9).dejsonify_construct, t.exports.dejsonify_helper = n(9).dejsonify_helper, t.exports.logError = n(35), t.exports.versions = n(9)
}, function(t, e, n) {

var o = n(25);
o.HashMap = function(t) {

    this._content = {
    }, this._size = 0, this._hash = null  !=  t ? t : o.getHash
}, o.HashMap.prototype.getData = function() {

var t = {
};
return t.content = this._content, t.size = this._size, t
}, o.HashMap.prototype.setData = function(t) {

this._content = t.content, this._size = t.size
}, o.HashMap.prototype.copy = function() {

var t = new o.HashMap(this._hash);
return this.forEach((function(e, n) {

    t.put(e, n)
})), t
}, o.HashMap.Pair = function(t, e) {

this.key = t, this.val = e
}, o.HashMap.prototype.put = function(t, e) {

var n = this._hash(t);
null  ==  this._content[n] ? (this._content[n] = new o.HashMap.Pair(t, e), this._size++) : this._content[n] = new o.HashMap.Pair(t, e)
}, o.HashMap.prototype.putAll = function(t) {

for (var e in t._content) {

    var n = t._content[e];
    this.put(n.key, n.val)
}
}, o.HashMap.prototype.get = function(t) {

if (null  ==  t) return null;
var e = this._hash(t);
return null  ==  this._content[e] ? null : this._content[e].val
}, o.HashMap.prototype.getPair = function(t) {

if (null  ==  t) return null;
var e = this._hash(t);
return null  ==  this._content[e] ? null : this._content[e]
}, o.HashMap.prototype.remove = function(t) {

if (null  !=  t) {

    var e = this._hash(t);
    null  !=  this._content[e]  &&  (delete this._content[e], this._size--)
}
}, o.HashMap.prototype.removeValue = function(t) {

this.removeWhere((function(e, n) {

    return n  ==  t
}))
}, o.HashMap.prototype.removeWhere = function(t) {

var e = this;
this.forEach((function(n, o) {

    t(n, o)  &&  e.remove(n)
}))
}, o.HashMap.prototype.removeAll = function(t) {

var e = this;
return (void 0   == =  t ? e.copy() : t).forEach((function(t) {

    e.remove(t)
})), e
}, o.HashMap.prototype.size = function() {

return this._size
}, o.HashMap.prototype.empty = function() {

return 0   == =  this._size
}, o.HashMap.prototype.contains = function(t) {

if (null  ==  t) return !1;
var e = this._hash(t);
return void 0  ! ==   this._content[e]
}, o.HashMap.prototype.containsAll = function(t) {

var e = this,
n = !0;
return t.forEach((function(t) {

    e.contains(t)  ||  (n = !1)
})), n
}, o.HashMap.prototype.forEach = function(t) {

for (var e in this._content) {

    var n = this._content[e];
    t(n.key, n.val)
}
}, o.HashMap.prototype.forEachPair = function(t) {

var e = new o.HashMap;
o.HashMap.prototype.forEach.call(this, (function(n, r) {

    e.put(n, r), o.HashMap.prototype.forEach.call(e, (function(e, o) {

        t(n, r, e, o)
    }))
}))
}, o.HashMap.prototype.getIndex = function(t) {

var e = 0;
for (var n in this._content) {

    var o = this._content[n];
    if (e   == =  t) return o.val;
    e++
}
return null
}, o.HashMap.prototype.getMax = function(t) {

var e;
for (var n in this._content) e ? t(this._content[n].val, e)  &&  (e = this._content[n].val) : e = this._content[n].val;
return e
}, o.HashMap.prototype.getKeysForValue = function(t) {

var e = [];
return this.forEach((function(n, o) {

    o  ==  t  &&  e.push(n)
})), e
}, o.HashMap.prototype.getAllKeys = function() {

var t = [];
return this.forEach((function(e, n) {

    t.push(e)
})), t
}, o.HashMap.prototype.values = function() {

var t = [];
for (var e in this._content) t.push(this._content[e].val);
return t
}, o.HashMap.prototype.keys = function() {

var t = [];
for (var e in this._content) t.push(e);
return t
}, o.HashMap.prototype.toJSON = function() {

var t = {
};
for (var e in this._content) t[this._content[e].key] = this._content[e].val;
return t
}, o.HashMap.prototype.addFromJSON = function(t) {

for (var e in t) this.put(e, t[e])
}, t.exports = o.HashMap
}, function(t, e, n) {

"use strict";
var o = n(28),
r = {
},
i = n(4),
a = n(15);
r.findClosestSegment = function(t, e) {

    for (var n = !(arguments.length > 2  &&  void 0  ! ==   arguments[2])  ||  arguments[2], r = !(arguments.length > 3  &&  void 0  ! ==   arguments[3])  ||  arguments[3], s = new o.Vector3, l = 0; l < t.length; l++) s.add(t[l]);
    s.divideScalar(t.length);
    var c, u, h, p = 1 / 0,
    d = n ? e.length : e.length - 1,
    f = i.getPlaneFromPolygon(t);
    for (l = 0; l < d; l++) {

        var m = (l + 1) % e.length,
        g = new o.Line3(e[l], e[m]);
        if (!(r  &&  f  &&  a.isLineParallelToPlane(f, e[l], e[m]))) {

            var v = g.closestPointToPoint(s, !0),
            y = v.distanceToSquared(s);
            y < p  &&  (c = v, p = y, u = e[l].clone(), h = e[m].clone())
        }
}
return {

    closestPoint: c,
    start: u,
    end: h,
    center: s,
    distance: Math.sqrt(p)
}
}, r.pnpoly = function(t, e) {

var n, o, r = e.length,
i = t.x,
a = t.y,
s = 0;
for (n = 0, o = r - 1; n < r; o = n++) e[n].y > a  !=  e[o].y > a  &&  i < (e[o].x - e[n].x) * (a - e[n].y) / (e[o].y - e[n].y) + e[n].x  &&  (s = !s);
return s
}, r.PointInPolygon = function(t, e) {

return ClipperLib.Clipper.PointInPolygon(t, e)
}, r.offsetPolys = function(t, e, n, o, r, i) {

null  ==  i  &&  (i = ClipperLib.EndType.etClosedPolygon), e  ||  (e = SCALE_FACTOR), ClipperLib.JS.ScaleUpPaths(t, e);
var a = new ClipperLib.ClipperOffset(o, r);
a.AddPaths(t, ClipperLib.JoinType.jtMiter, i);
var s = new ClipperLib.Paths;
return a.Execute(s, n * e), ClipperLib.JS.ScaleDownPaths(s, e), s
}, t.exports = r
}, function(t, e, n) {

"use strict";
var o = "function"  ==  typeof Symbol  &&  "symbol"  ==  typeof Symbol.iterator ? function(t) {

    return typeof t
} : function(t) {

return t  &&  "function"  ==  typeof Symbol  &&  t.constructor   == =  Symbol  &&  t  ! ==   Symbol.prototype ? "symbol" : typeof t
},
r = (n(20), n(5)),
i = n(0),
a = n(14),
s = n(12),
l = n(10),
c = n(21),
u = n(3),
h = n(1),
p = n(4),
d = n(6),
f = n(2),
m = function(t, e) {

    this.document = t, this.editor = e, this.selectedPaths = [], this.cleanUp()
};
m.prototype.cleanUp = function() {

    this.isExtrusion = !1, this.selectedPaths = [], this.selectedPath = void 0, this.extrutionSideWallAdded = !1, this.movingFaces = [], this.movingFace = void 0, this.topPlaneOption = {
    }
}, m.prototype.doExtrusion = function(t, e) {

this.extrutionSideWallAdded ? this.moveExtrutionFaces(t) : (this.extrutionSideWallAdded = !0, this.addExtrutionFaces(t, e))
}, m.prototype.doExtrusionWithValue = function(t, e) {

if (this.selectedPaths  &&  !(this.selectedPaths.length  <=  0)) {

    Math.abs(t) < f.global.DISTANCE_TOLERENCE  &&  (t = t < 0 ? -i.EXTRUSION_TOLERENCE / 30 : i.EXTRUSION_TOLERENCE / 30);
    var n = i.EXTRUSION_TOLERENCE,
    o = this.selectedPaths[0].polyPlane.plane.normal.clone().multiplyScalar(n);
    this.doExtrusion(o);
    var r = this.selectedPaths[0].polyPlane.plane.normal.clone().multiplyScalar(t - n);
    this.doExtrusion(r), e  &&  e.needNotMerge ? this.document  &&  this.document.cleanUp({

        updateDirtyOnly: !0
    }) : this.mergeMovingFaces()
}
}, m.prototype.addExtrudedFace = function(t) {

if (this.selectedPaths  &&  !(this.selectedPaths.length  <=  0)) {

    Math.abs(t) < f.global.DISTANCE_TOLERENCE  &&  (t = t < 0 ? -i.EXTRUSION_TOLERENCE / 30 : i.EXTRUSION_TOLERENCE / 30);
    var e = this.selectedPaths[0],
    n = e.get3DPath(),
    o = e.polyPlane.plane.clone();
    o.xRay = e.polyPlane.plane.xRay;
    for (var a = this.document, l = [], c = e.getIndices(), u = e.polyPlane.plane.normal.clone().multiplyScalar(t), h = {
    }, p = 0, d = n.length; p < d; p++) {

    for (var m = [], g = 0, v = (k = n[p]).length; g < v; g++) {

        var y = k[g].clone().add(u);
        m.push(y)
    }
l.push(m)
}
if (!(l.length < 1)) {

    var b = (new r.Plane).setFromNormalAndCoplanarPoint(o.normal, l[0][0]);
    b.xRay = o.xRay;
    for (var x = e.customData.userDefinedId, w = x ? x + "<bottomFace>" : void 0, P = new s(o.xRay, b, l, o.normal, {

        userDefinedId: w,
        needNotClipper: e.customData.needNotClipper
    }), E = a.addFaceData(P, void 0), S = (E.get(0), h = {
}, 0), D = l.length; S < D; S++)
for (var k, M = 0, _ = (k = l[S]).length; M < _; M++) {

    var C = a.verticeMap.contains(k[M]);
    h[c[S][M]] = C
}
e.targetNormal.negate(), e.reTriangulate(), this.markSmoothMapForNewMovingFace(E, e, h)
}
}
}, m.prototype.checkSideFaceNormals = function(t) {

var e = this.document;
if (t  &&  this.editor  &&  this.editor.documentMesh)
if (1   == =  t.movingPath.length) {

    var n = void 0;
    if (t.sidePolyPaths.length > 0  &&  (n = t.sidePolyPaths[0].get(0)), n) {

        var o = n.indices.slice();
        o.pop();
        var i = o.filter((function(e) {

            return !t.movingPoints.includes(e)
        })),
    a = e.getSegmentSubPath(i);
    if (a  &&  a.length > 1) {

        for (var s = void 0, l = 0; l < a.length; ++l) {

            var c = a[l];
            if (c.polyPath  &&  !n.isTheSamePath(c)  &&  !c.isTheSamePath(c.polyPath.get(0))) {

                s = c;
                break
            }
    }
if (s) {

    var u = !0;
    if (t.sidePolyPaths.forEach((function(e) {

        e.get(0).indices.forEach((function(e) {

            s.indices.includes(e)  ||  t.movingPoints.includes(e)  ||  (u = !1)
        }))
})), u  &&  t.movingPolyPath) {

var h = e.vertices[s.indices[0]],
d = e.vertices[t.movingPoints[0]],
f = (new r.Vector3).subVectors(d, h).normalize().dot(t.movingPolyPath.targetNormal) < 0,
m = !1,
g = (new r.Vector3).addVectors(e.vertices[i[0]], e.vertices[i[1]]).multiplyScalar(.5),
v = t.movingPolyPath.get3DPath()[0],
y = p.getPolygonBoundingBox3d(v);
if (y) {

    var b = (new r.Vector3).subVectors(y.center, g).normalize(),
    x = t.sidePolyPaths[0].targetNormal.dot(b) > 0;
    m = f ? !x : x
}
m  &&  t.sidePolyPaths.forEach((function(t) {

    t.targetNormal.negate()
}))
}
}
}
}
} else if (t.movingPath.length > 1)
for (// Class: w
var w = function(n) {

    var o = t.movingPath[n],
    i = t.sidePolyPaths.filter((function(t) {

        return t.get(0).indices.filter((function(t) {

            return o.includes(t)
        })).length > 1
})),
a = o.map((function(t) {

    return e.vertices[t]
})),
s = p.getPolygonBoundingBox3d(a);
if (i.length > 1) {

    var l = i[0],
    c = l.get3DPath()[0],
    u = p.getPolygonBoundingBox3d(c);
    if (u  &&  s) {

        var h = (new r.Vector3).subVectors(u.center, s.center).normalize().dot(t.movingPolyPath.targetNormal) < 0,
        d = l.get(0).indices.filter((function(t) {

            return o.includes(t)
        }));
    if (d.length > 1) {

        var f = (new r.Vector3).addVectors(e.vertices[d[0]], e.vertices[d[1]]).multiplyScalar(.5),
        m = (new r.Vector3).subVectors(s.center, f).normalize(),
        g = l.targetNormal.dot(m) > 0;
        (h ? !g : g)  &&  i.forEach((function(t) {

            t.targetNormal.negate()
        }))
}
}
}
}, P = 1; P < t.movingPath.length; ++P) w(P)
}, m.prototype.mergeMovingFaces = function() {

if (this.document  &&  this.movingFaces  &&  !(this.movingFaces.length  <=  0)) {

    var t = this.document;
    if (!this.document.isDuringFastComputation) {

        t.breakAllCommonEdges({

            updateDirtyOnly: !0
        });
    var e = [];
    this.movingFaces.forEach((function(n) {

        for (var o = 0; 0  ==  n.needDuplicateFace  &&  o < n.holeIndices.length; o++) {

            var r = t.vertices[n.holeIndices[o]],
            l = i.pointProject(r, n.originPlane, t.coordinateSystem);
            t.vertices[n.holeIndices[o]] = l
        }
    var u = new a;
    n.face.copySmoothMap(u);
    var h = [],
    p = [];
    u.forEach((function(e, n) {

        h.push([t.vertices[e], t.vertices[n]]), p.push(u[u.key(parseInt(e), parseInt(n))].smoothSegmentInfo)
    })), n.movingPolyPath.isEditing = !1;
var d = c.get3DPath(t, n.movingPath);
t.removePolyplaneByCustomData(this.topPlaneOption.customData);
var m = n.movingPlane;
(m = this.calculatePlaneFromPaths(d)  ||  m).xRay = n.movingPlane.xRay;
var g = new s(n.face.xRay, m, d, n.originPathNormal, Object.assign({
}, n.movingPolyPath.customData)),
v = t.addFaceData(g);
e.push({

    polyPlane: v,
    smoothEdgePoints: h,
    smoothSegmentInfos: p
}), this.checkSideFaceNormals(n);
for (var y = [], b = 0; b < n.sidePolyPaths.length; b++) {

    var x = n.sidePolyPaths[b];
    x.isEditing = !1;
    var w = t.containsPlane(x.plane),
    P = x.get3DPath();
    x.projectTo2dPath(w.plane), w.removePolyPath(x);
    var E = [];
    w.paths.forEach((function(t) {

        Math.abs(t.getArea()) < f.global.DISTANCE_TOLERENCE  &&  E.push(t)
    })), E.forEach((function(t) {

    w.removePolyPath(t)
}));
var S = x.getArea();
if (Math.abs(S) > f.global.DISTANCE_TOLERENCE) {

    var D = new s(w.xRay, w.plane, P, x.targetNormal, Object.assign({
    }, x.customData));
y.push(D)
}
}
for (b = 0; b < y.length; b++) t.addFaceData(y[b])
}), this), t.runDebugCheck(), t.cleanUp({

updateDirtyOnly: !0
}), e.forEach((function(e) {

var n = i.createSmoothMapFromPath3ds(t, e.smoothEdgePoints, e.smoothSegmentInfos);
e.polyPlane.markSmoothSegmentWithMap(n)
}), this)
}
}
}, m.prototype.calculatePlaneFromPaths = function(t) {

if (t[0]  &&  t[0].length  >=  3) {

    var e = [t[0][0]],
    n = 0,
    o = t[0].reduce((function(t, o, r) {

        var i = o.distanceTo(e[0]);
        return i > n ? (n = i, r) : t
    }), 0);
if (0   == =  o  ||  n < f.global.DISTANCE_TOLERENCE) return null;
e.push(t[0][o]), n = 0;
var i = new r.Line3(e[0], e[1]),
a = t[0].reduce((function(t, e, o) {

    var r = i.closestPointToPoint(e);
    return r > n ? (n = r, o) : t
}), 0);
if (0   == =  a  ||  n < f.global.DISTANCE_TOLERENCE) return null;
e.push(t[0][a]);
var s = new r.Plane;
return s.setFromCoplanarPoints(e[0], e[1], e[2]), s
}
return null
}, m.prototype.moveExtrutionFaces = function(t) {

if (this.movingFaces) {

    var e = [];
    this.movingFaces.forEach((function(n) {

        var o = n.movingPoints;
        n.face, n.movingPolyPath.needsRendering = !0, n.movingPlane.translate(t);
        for (var r = 0; r < o.length; r++) {

            var i = o[r]; - 1   == =  e.indexOf(i)  &&  (this.document.verticeMap.moveVertex(i, t), e.push(i))
        }
    if (!this.document.isDuringFastComputation) {

        var a = n.sidePolyPaths;
        for (r = 0; r < a.length; r++) {

            var s = a[r];
            s.reTriangulate(s.plane, s.targetNormal)
        }
}
}), this), this.editor  &&  this.editor.documentMesh.onDocumentChanged(void 0, !0)
}
}, m.prototype.adjustSelectedPath = function(t, e) {

if (!e.isSmoothFace())
for (var n = this.document, o = 0; o < e.length; o++)
for (var r = e.get(o), i = 0; i < r.loopLength; i++) {

    var a = r.get(i),
    s = r.get(i + 1);
    if (!r.isSmoothSegment(a, s)  &&  !r.isSmoothSegment(s, a)) {

        var l = n.vertices[a],
        c = n.vertices[s],
        u = n.getInnerPoints(a, s),
        h = {
        };
    h[s] = c.distanceTo(l);
    for (var p = 0; p < u.length; p++) {

        var d = n.vertices[u[p]].distanceTo(l),
        f = m(h, d);
        f  >=  0  &&  (r.insert(a, f, u[p]), h[u[p]] = d)
    }
}
}

function m(t, e) {

    var n = void 0,
    o = -1;
    for (var r in t) t.hasOwnProperty(r)  &&  t[r] > e  &&  (null  ==  n  ||  e < n)  &&  (o = r, n = e);
    return o
}
}, m.prototype.getExtrusionPath3dInfo = function(t, e, n) {

for (var o = e.get3DPath(), r = t.plane.clone(), i = this.document, a = [], s = 0, l = o.length; s < l; s++) {

    for (var c = o[s], u = [], h = 0, p = c.length; h < p; h++) {

        var d = c[h].clone().add(n);
        u.push(d)
    }
a.push(u)
}
var f = t.isPathAHole3D(o);
return {

    edgeMap: this.buildEdgeMap(o, a, i, n.clone().normalize(), r, f),
    path3dOrigin: o,
    path3dTarget: a,
    isHole: f
}
}, m.prototype.addExtrutionFaces = function(t) {

this.isExtrusion = !0;
var e = this.selectedPaths;
this.movingFaces = [], e.forEach((function(e) {

    var n = this,
    i = e.polyPlane,
    c = i.plane.clone(),
    h = e   == =  this.selectedPath,
    p = e.targetNormal.clone(),
    f = e.customData.userDefinedId,
    m = e.customData.needNotClipper,
    g = this.document,
    v = (wt = this.getExtrusionPath3dInfo(i, e, t)).edgeMap,
    y = wt.path3dOrigin,
    b = wt.path3dTarget,
    x = wt.isHole,
    w = i.plane.clone().translate(t);
    (w = this.calculatePlaneFromPaths(b)  ||  w).xRay = i.xRay;
    for (var P = [], E = [], S = {
    }, D = {
}, k = [], M = [], _ = {
}, C = 0, I = y.length; C < I; C++) {

var N = y[C],
T = e.get(C);
g.rebuildVertexMap();
for (var R = [], L = 0  ==  C ? "outerface" : "holeface" + (C - 1), O = 0, A = N.length - 1; O < A; O++) R.push({

    length: y[C][O].distanceTo(y[C][O + 1]),
    index: O
});
for (var z = function(t, o) {

    ft = R[t].index, V = b[C][ft], j = b[C][ft + 1], H = y[C][ft + 1], U = y[C][ft];
    var a = void 0,
    h = void 0,
    p = g.verticeMap,
    x = p.vertices;
    if (a = x  &&  x.includes(H)  &&  null  !=  H.index ? H.index : p.contains(H), h = x  &&  x.includes(U)  &&  null  !=  U.index ? U.index : p.contains(U), G = (new r.Plane).setFromCoplanarPoints(V, j, H), !(ot = v.get(a, h))) return {

        v: void 0
    };
if (ot  &&  1  ==  ot.needAddSideWall) {

    W = i.plane.normal.clone().normalize().cross(G.normal), Y = H.clone().sub(U), J = i.plane.normal.clone().cross(Y).normalize().negate(), X = new s(W, G, [
        [V, j, H, U, V]
    ], J, {

    userDefinedId: f ? f + "<" + L + "|sideFace-" + t + ">" : void 0,
    needNotClipper: m
}), q = g.addFaceData(X, l.AddFaceOperationEnum.none, {

noSimplify: !0
});
var w = void 0,
I = void 0;
w = x  &&  x.includes(V)  &&  null  !=  V.index ? V.index : p.contains(V), I = x  &&  x.includes(j)  &&  null  !=  j.index ? j.index : p.contains(j), q.movingIndex = [
    [w, I, a, h, w]
], n.document.isDuringFastComputation ? (wt = q.isPathMatchOutline([
[V, j, H, U, V]
]), K = T.smoothMap.get(a, h), wt  &&  K  &&  1  ==  K.smooth  &&  ((Q = q.get(wt.pathIndex)).customData.isSmoothFace = !0, Q.customData.smoothEdge = [h, a, I, w], Q.customData.smoothSegmentInfo = K.smoothSegmentInfo)) : (Z = g.getSegmentSubPath(q.movingIndex[0])[0], K = T.smoothMap.get(a, h), Z  &&  Z.polyPath  &&  (u.mergeUniqueArray(k, [Z.polyPath]), u.mergeUniqueArray(E, [Z.polyPath]), K  &&  1  ==  K.smooth  &&  (Z.polyPath.customData.isSmoothFace = !0, Z.polyPath.customData.smoothEdge = [h, a, I, w], Z.polyPath.customData.smoothSegmentInfo = K.smoothSegmentInfo))), S[a] = I, S[h] = w, P.push(q), C > 0  &&  (_[a] = I, _[h] = w)
} else ot  &&  1  ==  ot.need2DUnion ? (rt = ot.polyPlane, $ = rt.getAllOverlapSegments(g, a, h), tt = n.needSplitPoint(a, g, e, c.normal, D, ot), Object.values(v.getEdges(a)).forEach((function(t) {

t.needAddSideWall  &&  (tt = !0)
})), et = n.needSplitPoint(h, g, e, c.normal, D, ot), Object.values(v.getEdges(h)).forEach((function(t) {

t.needAddSideWall  &&  (et = !0)
})), nt = [], $.forEach((function(t) {

var e = t.polyPath,
n = a,
o = h,
r = !1;
if (tt) {

    (l = t[a]).position  ==  d.PositionType.BETWEEN  &&  e.insert(l.edge[0], l.edge[1], a), g.verticeMap.put(j);
    var i = g.verticeMap.contains(j);
    if (e.insert(a, h, i)) D[n = i] = a;
    else {

        var s = e.findChildSegmentsWithVertex(a, h, g);
        s  &&  e.insert(a, s, i)  &&  (D[n = i] = a)
    }
_[a] = n, S[a] = n, r = !0
}
if (et) {

    var l;
    if ((l = t[h]).position  ==  d.PositionType.BETWEEN) {

        var c = l.edge[0]  ==  n  ||  l.edge[0]  ==  a ? l.edge[1] : l.edge[0];
        e.insert(n, c, h)
    }
g.verticeMap.put(V);
var u = g.verticeMap.contains(V);
if (e.insert(n, h, u)) D[o = u] = h;
else {

    var p = e.findChildSegmentsWithVertex(h, a, g);
    p  &&  e.insert(p, h, u)  &&  (D[o = u] = h)
}
_[h] = o, S[h] = o, r = !0
}
r  &&  e.reTriangulate(), nt.push(e)
}), n), g.rebuildVertexMap(), u.mergeUniqueArray(k, nt), u.mergeUniqueArray(E, nt)) : (ot = v.get(a, h), (rt = ot.polyPlane)  &&  (it = rt.getAllOverlapSegments(g, a, h)).length > 0  &&  (at = it[0], (st = at.polyPath).polyPlane = rt, u.mergeUniqueArray(E, [st]), it.forEach((function(t) {

(st = t.polyPath).polyPlane = rt, u.mergeUniqueArray(M, [st])
}), n)))
}, B = 0, F = R.length; B < F; B++) {

var V, j, H, U, G, W, Y, J, X, q, Z, K, Q, $, tt, et, nt, ot, rt, it, at, st, lt = z(B);
if ("object"   == =  (void 0   == =  lt ? "undefined" : o(lt))) return lt.v
}
}
for (var ct = {
}, ut = [], ht = 0; ht < e.length; ht++) {

for (var pt = e.get(ht), dt = [], ft = 0; ft < pt.loopLength; ft++) {

    var mt = pt.get(ft);
    if (!g.isDuringFastComputation  &&  this.needSplitPoint(mt, g, e, c.normal, D)  ||  null  !=  S[mt]  &&  S[mt]  !=  mt) {

        g.verticeMap.put(b[ht][ft]);
        var gt = g.verticeMap.contains(b[ht][ft]);
        if (mt  ==  gt) continue;
        ct[mt] = gt, S[mt] = gt, dt.push(gt)
    } else y[ht][ft].add(t), S[mt] = mt, dt.push(mt)
}
ut.push(dt)
}
g.rebuildVertexMap(), this.splitPoints(M, ct), this.splitPointOnExtendedConnection(v, ct, g, k), this.topPlaneOption = {

    independent: !0,
    customData: "ExtrutionTemporaryPlane"
};
var vt = i,
yt = e;
if (this.needAddBottomFace(v)  &&  0  ==  x) {

    var bt = f ? f + "<bottomFace>" : void 0,
    xt = new s(i.xRay, w, b, p, {

        userDefinedId: bt,
        needNotClipper: m
    });
yt = (vt = g.addFaceData(xt, void 0, this.topPlaneOption)).get(0), e.targetNormal.negate(), e.reTriangulate(), this.markSmoothMapForNewMovingFace(vt, e, S)
} else {

var wt, Pt = new a;
i.copySmoothMap(Pt), g.removePath(i, e.closePath()), xt = new s(i.xRay, w, b, p, Object.assign({
}, e.customData)), vt = g.addFaceData(xt, void 0, this.topPlaneOption), (wt = vt.isPathMatchOutline(b)) ? e = vt.get(wt.pathIndex) : e.applyReplaceMap(ct), Pt.applyReplaceMap(S), vt.markSmoothSegmentWithMap(Pt), yt = vt.get(0)
}
var Et = [];
for (var mt in S) S.hasOwnProperty(mt)  &&  Et.push(S[mt]);
yt  &&  (yt.needsRendering = !0, yt.isEditing = !0), E.forEach((function(t) {

    t.needsRendering = !0, t.isEditing = !0
}));
var St = {

    face: vt,
    selectedPath: e,
    path3d: b,
    movingPlane: w,
    movingPoints: Et,
    movingPath: ut,
    movingPolyPath: yt,
    sideWalls: P,
    originPlane: c,
    originXRay: i.xRay,
    holeIndices: [],
    sidePolyPaths: E,
    originPathNormal: p
};
this.movingFaces.push(St), h  &&  (this.movingFace = St)
}), this), this.editor  &&  this.editor.documentMesh.onDocumentChanged()
}, m.prototype.markSmoothMapForNewMovingFace = function(t, e, n) {

var o = new a;
e.copySmoothMap(o), o.applyReplaceMap(n), t.markSmoothSegmentWithMap(o)
}, m.prototype.buildEdgeMap = function(t, e, n, o, i, s) {

var l = new a,
c = n.containsPlane(i);

function u(t, e, n, o) {

    for (var r = 0, i = o.length; r < i; r++) t.push([e, n, o[r]])
}
for (var h = 0, p = t.length; h < p; h++)
for (var d = 0, f = t[h].length - 1; d < f; d++) {

    var m = e[h][d + 1],
    g = t[h][d + 1],
    v = t[h][d],
    y = void 0,
    b = void 0,
    x = n.verticeMap.vertices;
    y = x  &&  x.includes(g)  &&  null  !=  g.index ? g.index : n.verticeMap.contains(g), b = x  &&  x.includes(v)  &&  null  !=  v.index ? v.index : n.verticeMap.contains(v);
    var w = (new r.Plane).setFromCoplanarPoints(g, v, m),
    P = n.containsPlane(w);
    if (P) {

        var E = {

            polyPlane: P
        };
    E[y] = 0, E[b] = 0, E.connection = [], E.edge = [y, b];
    var S = n.getPerpendicularEdges(i, y);
    E[y] = S.length, u(E.connection, b, y, S);
    var D = n.getPerpendicularEdges(i, b);
    E[b] = D.length, u(E.connection, y, b, D), E.overlapSegments = P.getAllOverlapSegments(n, y, b), l.add(y, b, E)
} else l.add(y, b, {

polyPlane: !1
});
var k = n.getSegmentSubPath([y, b]),
M = 0;
k  &&  (M  +=  k.length);
var _ = n.findParentSegmengsWithSameVertex(y, b);
M  +=  _.length, l.add(y, b, {

    shared: M,
    overlapEdges: _,
    level: h
})
}
return this.analyzeEdgeMap(l, t, o, s, c), l
}, m.prototype.getPerpendicularEdgeCount = function(t, e) {

var n = 0;
for (var o in t)
if (t.hasOwnProperty(o)) {

    var r = t[o];
    r[e]  &&  (n  +=  r[e])
}
return n
}, m.prototype.analyzeEdgeMap = function(t, e, n, o, r) {

for (var i = this.document, a = 0, s = e.length; a < s; a++)
for (var l = 0, c = e[a].length - 1; l < c; l++) {

    var u = e[a][l + 1],
    h = e[a][l],
    p = void 0,
    d = void 0,
    f = i.verticeMap,
    m = f.vertices;
    p = m  &&  m.includes(u)  &&  null  !=  u.index ? u.index : f.contains(u), d = m  &&  m.includes(h)  &&  null  !=  h.index ? h.index : f.contains(h);
    var g = this.needAddSideWall(t, p, d, a, o, r),
    v = this.need2DUnion(t, p, d, i, n);
    t.add(p, d, {

        needAddSideWall: g,
        need2DUnion: v
    })
}
}, m.prototype.needAddSideWall = function(t, e, n, o, r, a) {

var s = t.get(e, n),
l = this.document;
if (0  ==  s.polyPlane) return !0;
if (a.getAllEdgeSegment(e, n).length > 1) return !0;
for (var c = 0; c < l.polyPlanes.length; c++) {

    var u = l.polyPlanes[c];
    if (!i.isTheSamePlane(a.plane, u.plane)  &&  !i.isTheSamePlane(s.polyPlane.plane, u.plane)  &&  u.getAllEdgeSegment(e, n).length > 0) return !0
}
var h = s.polyPlane.getAllEdgeSegment(e, n);
return r ? !(h  &&  h.length > 1) : o > 0 ? !(h  &&  h.length > 1)  &&  (!h  ||  1  !=  h.length  ||  this.needAddBottomFace(t)) : !(h  &&  s.shared  <=  h.length + 1)
}, m.prototype.need2DUnion = function(t, e, n, o, r) {

var i = t.get(e, n);
if (i.overlapSegments  &&  0  ! ==   i.overlapSegments.length) {

    var a = i.polyPlane.getSegmentSubPath([e, n]);
    if (a  &&  a.length > 0) {

        for (var s = !1, l = 0; l < a.length; l++) {

            var c = a[l].hasExtendSegmentOnDirection(o, e, n, r);
            if (!c[e]  ||  !c[n]) {

                s = !0;
                break
            }
    }
return s
}
return !0
}
return !1
}, m.prototype.needSplitPoint = function(t, e, n, o, r, i) {

var a = e.getVertexEdges(t),
s = e.vertices[t];
o = o.normalize();
for (var l = 0; l < a.length; l++) {

    var c = a[l];
    if (r  &&  null  !=  r[c]  &&  (c = r[c]), !n.getSegmentSubPath([t, c])) {

        if (i) {

            var u = i.edge[0]  ==  t ? i.edge[1] : i.edge[0];
            if (e.isInLineSegment(t, c, u)) continue
        }
    var p = e.vertices[c].clone().sub(s).normalize();
    if (0  ==  h.isNormalParallel(o, p)) return !0
}
}
if (i  &&  i.overlapSegments)
for (var f = 0; f < i.overlapSegments.length; ++f)
if (i.overlapSegments[f][t]  &&  i.overlapSegments[f][t].position  ==  d.PositionType.BETWEEN) return !0;
return !1
}, m.prototype.needAddBottomFace = function(t) {

var e = !0;
for (var n in t) t.hasOwnProperty(n)  &&  0  ==  t[n].level  &&  (e = e  &&  1  ==  t[n].shared);
return e
}, m.prototype.splitPoints = function(t, e) {

for (var n = 0; n < t.length; n++) {

    var o = t[n],
    r = o.polyPlane.faceContainsPath(o);
    if (r) {

        var i = o.polyPlane.get(r.pathIndex);
        i.applyReplaceMap(e), i.isSmoothFace()  &&  (i.leftChain  &&  (i.leftChain.needsRendering = !0), i.rightChain  &&  (i.rightChain.needsRendering = !0))
    }
}
}, m.prototype.splitPointOnExtendedConnection = function(t, e, n, o) {

function r(t) {

    for (var e = 0; e < o.length; e++)
    if (t  ==  o[e]) return !0;
    return !1
}

function i(t) {

    for (var e = 0; e < o.length; e++) {

        var n = o[e].getSegmentSubPath(t);
        if (n  &&  n.length > 0) return !0
    }
return !1
}
for (var a in t)
if (t.hasOwnProperty(a)) {

    var s = t[a];
    if (null  !=  s.edge  &&  (null  !=  e[s.edge[0]]  ||  null  !=  e[s.edge[1]]))
    for (var l in s.connection) {

        var c = s.connection[l],
        u = n.getSegmentSubPath(c);
        for (a = 0; u  &&  a < u.length; a++) {

            var h = u[a];
            if (h  &&  0  ==  r(h.polyPath)  &&  0  ==  i(s.edge)) {

                h.applySplit(e);
                var p = h.polyPath;
                p.reTriangulate(p.plane, p.targetNormal)
            }
    }
}
}
}, t.exports = m
}, function(t, e, n) {

"use strict";
var o = n(5),
r = n(0),
i = n(12),
a = n(10),
s = n(17),
l = n(41),
c = n(33),
u = n(8),
h = n(37),
p = n(36),
d = n(2),
f = n(34),
m = n(6),
g = n(1),
v = n(4),
y = n(44),
b = {

    LightSlotDocId: "hsw.lightslot",
    shouldEnabled: function(t) {

        var e = l.getSelectedPoints(t);
        return !(1  ! ==   e.indicesSet.length  ||  e.indicesSet[0].length < 2)
    },
checkLightSlotsCanConnect: function(t, e) {

    var n = t.selectedPathData.indicesSet[0],
    r = e.indices,
    i = t.customData.pathNormal,
    a = t.customData.pathNormalLast,
    s = e.pathNormal;
    if (!(n  &&  r  &&  a  &&  i  &&  s)) return !1;
    var l = i,
    c = [],
    u = [];
    n[0]   == =  r[0] ? (c = [n[0], n[1]], u = [r[0], r[1]]) : n[0]   == =  r[r.length - 1] ? (c = [n[0], n[1]], u = [r[r.length - 1], r[r.length - 2]]) : n[n.length - 1]   == =  r[0] ? (l = a, c = [n[n.length - 1], n[n.length - 2]], u = [r[0], r[1]]) : n[n.length - 1]   == =  r[r.length - 1]  &&  (l = a, c = [n[n.length - 1], n[n.length - 2]], u = [r[r.length - 1], r[r.length - 2]]);
    var h = c.map((function(e) {

        return t.parent.vertices[e]
    })),
p = u.map((function(e) {

    return t.parent.vertices[e]
}));
if (l  &&  s) {

    var d = Math.min(h[1].distanceTo(h[0]), p[1].distanceTo(p[0])) / 100,
    f = new o.Line3(h[0].clone().add(l.clone().normalize().multiplyScalar(d)), h[1].clone().add(l.clone().normalize().multiplyScalar(d))),
    g = new o.Line3(p[0].clone().add(s.clone().normalize().multiplyScalar(d)), p[1].clone().add(s.clone().normalize().multiplyScalar(d))),
    v = m.getIntersection(f, g),
    y = v  &&  m.isPointOnLineSegment(v, f),
    b = v  &&  m.isPointOnLineSegment(v, g);
    return v  &&  y   == =  b
}
return !1
},
isLightSlotMesh: function(t) {

    return t.sketchModelData.document  &&  (t.sketchModelData.document instanceof h  ||  function t(e) {

        if (e.parent) {

            if (e.parent instanceof h) return !0;
            t(e.parent)
        }
    return !1
}(t.sketchModelData.document))
},
selectLightSlot: function(t, e) {

    var n = t.document.getChildDocument(e);
    n  &&  t.selection.selectDocument(n, !0)
},
isLightSLotSelected: function(t) {

    var e = t.selection.items;
    if (e.size()  <=  0) return !1;
    var n = !0;
    return e.forEach((function(t) {

        if (n) {

            var e = t.object;
            b.isLightSlotMesh(e)  ||  (n = !1)
        }
})), n
},
getSelectedLightSlots: function(t) {

    var e = [],
    n = {
    };
return t.selection.items.forEach((function(t) {

    var o = t.object;
    if (b.isLightSlotMesh(o)) {

        var r = o.sketchModelData.document;
        null  ==  n[r.docId]  &&  (n[r.docId] = r, e.push(r))
    }
})), e
},
getLightSlotsFromDocument: function(t) {

    var e = [];
    for (var n in t.children) {

        var o = t.children[n];
        o instanceof h  &&  e.push(o), o.children  &&  Object.values(o.children).length > 0  &&  (e = lightslots.concat(b.getLightSlotsFromDocument(o)))
    }
return e
},
getPathIndices: function(t, e) {

    var n = [];
    return e.forEach((function(e) {

        var r = t.verticeMap.contains(new o.Vector3(e.x, e.y, e.z));
        void 0  ! ==   r  &&  n.push(r)
    })), n
},
getLightBandSweptProfilePath: function(t, e, n, o, r, i, a) {

    if (n < 2) return [];
    for (var s = t.getPolyPathes(), l = void 0, c = void 0, u = "sweep_profile" + e, h = "sweep_profile" + (e - 1), p = 0; p < s.length; ++p) {

        var d = s[p];
        if (d.customData.userDefinedId  &&  d.customData.userDefinedId.includes(u) ? l = d : d.customData.userDefinedId  &&  d.customData.userDefinedId.includes(h)  &&  (c = d), l  &&  c) break
    }
var f = l;
if (o  &&  c  &&  g.isNormalParallel(o.targetNormal, c.targetNormal)) f = c;
else if (!o)
if (n.length > 2) {

    var m = v.getPolygonNormal(n);
    f = m  &&  g.isNormalParallel(m, c.targetNormal) ? c : i ? l : c
} else f = i ? l : c;
if (a.sweepPolyPath = f, !f) return [];
var y = f.get3DPath(),
b = f.getIndices();
if (r) return y[0];
var x = y[0],
w = b[0];
x.pop(), w.pop();
var P = 2  ==  n.length ? [x[0], x[3]] : x.slice(0, x.length / 2),
E = 2  ==  n.length ? [w[0], w[3]] : [w[0], w[1]],
S = t.getSegmentSubPath(E);
return 2  ==  S.length  &&  ((S[0].polyPath.customData.userDefinedId  &&  S[0].polyPath.customData.userDefinedId.includes(u) ? S[1].polyPath.customData.userDefinedId.includes(h) : S[0].polyPath.customData.userDefinedId  &&  S[0].polyPath.customData.userDefinedId.includes(h)  &&  S[1].polyPath.customData.userDefinedId.includes(u))  ||  (P = 2  ==  n.length ? [x[1], x[2]] : x.slice(x.length / 2))), P
},
_createLightBand: function(t, e, n, o, r, i) {

    if (t) {

        var a = f.isPathClosed(e),
        s = {
        },
    l = b.getLightBandSweptProfilePath(t, i, e, o, a, r, s),
    h = u.getPathIndices(t, l);
    if (!h  ||  h.length < 2) return;
    a  &&  h[0]  !=  h[h.length - 1]  &&  h.push(h[0]);
    var d = void 0;
    s.sweepPolyPath  &&  (d = [s.sweepPolyPath]);
    var m = c.getSelectedPaths(h, d),
    g = new p;
    t.docId  &&  (g.docId = y(t.docId).substr(0, 10)), t.addChildDocument(g), n.lightBandDoc = c.createLightBand(void 0, t, m, !1, !1, g)
}
},
getExpectedNormal: function(t, e) {

    if (!e) return t.targetNormal;
    var n = e.camera.position,
    o = t.getBoundingCenter(),
    r = n.clone().sub(o).normalize(),
    i = t.targetNormal.clone();
    return i.dot(r) < 0  &&  i.negate(), i
},
getPolyPath: function(t, e) {

    var n = void 0;
    return t.document.polyPlanes.forEach((function(t) {

        t.paths.forEach((function(t) {

            t.id  !=  e  ||  (n = t)
        }))
})), n
},
generatSingleSlot: function(t, e, n, l, c, p, m, v, y) {

    if (t) {

        var x = t.selectedPathData;
        if (x) {

            var w = t.polyId ? b.getPolyPath(p, t.polyId) : t.polyPath,
            P = void 0;
            !t  ||  t.lightSlotDoc  ||  t.docId  ||  (t.lightSlotDoc = new h, !e  &&  p  &&  p.document.addChildDocument(t.lightSlotDoc));
            var E = (P = t.docId ? t : t.lightSlotDoc).getAllMoldingDocuments();
            P.removeAll(), P.unit = p.document.unit;
            for (// Class: S
var S = function(e) {

                var u = x.indicesSet[e],
                h = function(t) {

                    return t.map((function(t) {

                        return t.map((function(t) {

                            var e = p.document.vertices[t];
                            if (e) return new o.Vector3(e.x, e.y, e.z)
                        }))
                }))
        }(x.indicesSet)[e],
    E = p.document.getSegmentSubPath(u),
    S = (new o.Vector3).addVectors(h[1], h[0]).multiplyScalar(.5),
    D = w;
    if (u.length  >=  2  &&  E.length)
    if (D  &&  !g.isNormalParallel(D.targetNormal, (new o.Vector3).subVectors(h[1], h[0]).normalize())  ||  (D = E[0].polyPath), 1   == =  E.length) {

        if (c)
        for (var k = p.document.getSegmentSubPath([u[0], u[1]]), M = 0; M < k.length; ++M) {

            var _ = k[M];
            if (!_.polyPath.isTheSamePath(D, p.document)  &&  _.polyPath.length > 0  &&  _.polyPath.contains(u[0], u[1])) {

                D = _.polyPath;
                break
            }
    }
} else if (E.length > 1  &&  c)
for (var C = 0; C < E.length; ++C) {

    var I = E[C];
    if (!I.polyPath.isTheSamePath(D, p.document)  &&  I.polyPath.length > 0) {

        D = I.polyPath;
        break
    }
}
if (D) {

    var N = D.targetNormal.clone().normalize(),
    T = 100 * d.global.DISTANCE_TOLERENCE,
    R = S.clone(),
    L = function(t, e) {

        var n = [R = (new o.Vector3).addVectors(R, e).multiplyScalar(.5), e],
        i = r.projection2DPaths(t.plane, [n]),
        a = t.get3DPath(),
        l = r.projection2DPaths(t.plane, a);
        return r.pathContainsPath(l, i, 100 * s.SCALE_FACTOR)
    };
!w  ||  m  ||  c  ||  y  ||  (N = t.pathNormal  ||  b.getExpectedNormal(D));
var O = h[1].clone().sub(h[0]).normalize().clone().cross(N);
L(D, S.clone().add(O.clone().multiplyScalar(T)))  ||  O.negate();
var A = !1;
if (y  &&  (g.isSameDirection(y, O)  &&  O.negate(), !c  &&  g.isNormalParallel(N, y)  &&  g.isPerpendicular(O, y)  ||  c  &&  g.isPerpendicular(N, y)  &&  g.isNormalParallel(O, y)))
for (var z = O.clone().negate(), B = N.clone().negate(), F = N.clone(), V = p.document.getSegmentSubPath([u[0], u[1]]), j = 0; j < V.length; ++j) {

    var H = V[j];
    if (!H.polyPath.isTheSamePath(D, p.document)  &&  H.polyPath.length > 0  &&  H.polyPath.contains(u[0], u[1])) {

        var U = H.polyPath,
        G = S.clone().add(B.clone().multiplyScalar(100 * T)),
        W = S.clone().add(F.clone().multiplyScalar(100 * T));
        if (L(U, G)) {

            N = z, O = B, A = !0;
            break
        }
    if (L(U, W)) {

        N = z, O = F, A = !0;
        break
    }
}
}
var Y = new o.Ray(new o.Vector3, N),
J = new o.Ray(new o.Vector3, O),
X = [];
n.forEach((function(t) {

    X.push(Y.at(t.x).clone().add(J.at(t.y)).add(S))
})), !P.polyId  &&  w  &&  (P.polyId = w.id);
var q = i.createFrom3DPath(p.document, [X], {
}, N),
Z = P.addFaceData(q, a.AddFaceOperationEnum.none, {

    independent: !0,
    noCheckPath: !0,
    noEdgeConnectionMap: !0
}),
K = Z.faceContainsPath3d([X]),
Q = void 0;
K  &&  (Q = Z.get(K.pathIndex));
var $ = "";
(-1  !=  P.docId.indexOf("manual")  ||  P.customData.isGenerateCeilingLightSlot)  &&  ($ = P.docId), Q  &&  (new f).sweepAPI(X, Q, p.document, {

    segStart: h[0],
    segEnd: h[1],
    segClosestPt: S,
    pathsSet: {

        pointsSet: [h],
        indicesSet: [u],
        smoothMaps: x.smoothMaps,
        userDefinedIds: $ ? [$] : void 0
    },
targetDocument: P
}), v  &&  !t.isDuringFastComputation  &&  b._createLightBand(P, h, t, w, c  ||  A, l)
}
}, D = 0; D < x.indicesSet.length; D++) S(D);
return E  &&  E.length > 0  &&  t.isDuringFastComputation  &&  (P.cleanUp(), E.forEach((function(t) {

    t  &&  P.addChildDocument(t)
}))), E  &&  E.length > 0  &&  !t.isDuringFastComputation  &&  (P.cleanUp(), E.forEach((function(t) {

u.createMolding(P, t, t.customData.indicesSet, t.customData.indicesSet, t.customData.materialData, t.customData.profileData, t.customData.flip, t.customData.flipNormal)  &&  P.addChildDocument(t)
}))), P
}
}
},
updateSize: function(t, e, n, o, r) {

    var i = this.getSelectedLightSlots(t);
    return i.forEach((function(i) {

        var a = e,
        s = i.customData.hasLightBand,
        l = i.customData.flip,
        c = i.customData.backgroundFaceNormal;
        i.customData.lightBandPosIndex = n, i.customData.profile2D = a, i.customData.width = o, i.customData.height = r, b.generatSingleSlot(i, !1, a, n, l, t, !0, s, c)
    })), i
},
flipLightSlot: function(t) {

    var e = this.getSelectedLightSlots(t);
    return e.forEach((function(e) {

        var n = e.customData.profile2D,
        o = e.customData.lightBandPosIndex,
        r = e.customData.hasLightBand,
        i = !e.customData.flip;
        b.generatSingleSlot(e, !1, n, o, i, t, !0, r), e.customData.flip = i
    })), e
},
createLightBandFromDocument: function(t, e) {

    var n = t,
    o = n.customData.lightBandPosIndex,
    r = n.customData.profile2D,
    i = n.customData.flip,
    a = n.customData.backgroundFaceNormal;
    b.generatSingleSlot(t, !1, r, o, i, e, !0, !0, a)
},
showLightBand: function(t, e) {

    var n = this.getSelectedLightSlots(t);
    return n.forEach((function(n) {

        var o = c.getLightBandsFromDocument(n);
        e ? (b.createLightBandFromDocument(n, t), n.customData.hasLightBand = !0) : (o.forEach((function(t) {

            t  &&  t.docId  &&  n.removeChildDocument(t.docId)
        })), n.customData.hasLightBand = !1)
})), t.documentMesh.onDocumentChanged({

forceRendering: !0
}), n
}
};
t.exports = b
}, function(t, e, n) {

"use strict";
Object.defineProperty(e, "__esModule", {

    value: !0
}), e.Tesselator = e.DEFAULT_OPTIONS = e.GLU_TESS_WINDING_ABS_GEQ_TWO = e.GLU_TESS_WINDING_NEGATIVE = e.GLU_TESS_WINDING_POSITIVE = e.GLU_TESS_WINDING_NONZERO = e.GLU_TESS_WINDING_ODD = e.GL_TRIANGLE_FAN = e.GL_TRIANGLE_STRIP = e.GL_TRIANGLES = e.GL_LINE_LOOP = void 0;
// Class: o
// Class: o
var o = function(t, e) {

    if (Array.isArray(t)) return t;
    if (Symbol.iterator in Object(t)) return function(t, e) {

        var n = [],
        o = !0,
        r = !1,
        i = void 0;
        try {

            for (var a, s = t[Symbol.iterator](); !(o = (a = s.next()).done)  &&  (n.push(a.value), !e  ||  n.length  ! ==   e); o = !0);
        } catch (t) {

        r = !0, i = t
    } finally {

    try {

        !o  &&  s.return  &&  s.return()
    } finally {

    if (r) throw i
}
}
return n
}(t, e);
throw new TypeError("Invalid attempt to destructure non-iterable instance")
},
r = function() {

    function t(t, e) {

        for (var n = 0; n < e.length; n++) {

            var o = e[n];
            o.enumerable = o.enumerable  ||  !1, o.configurable = !0, "value" in o  &&  (o.writable = !0), Object.defineProperty(t, o.key, o)
        }
}
return function(e, n, o) {

    return n  &&  t(e.prototype, n), o  &&  t(e, o), e
}
}();
e.run = function() {

    var t = arguments.length > 0  &&  void 0  ! ==   arguments[0] ? arguments[0] : g,
    e = new v(t.vertexSize).run(t);
    return t.boundaryOnly ? e : e.map(y)
};
var i = n(78),
a = n(54),
s = i.primitiveType.GL_LINE_LOOP,
l = i.primitiveType.GL_TRIANGLES,
c = i.primitiveType.GL_TRIANGLE_STRIP,
u = i.primitiveType.GL_TRIANGLE_FAN;
e.GL_LINE_LOOP = s, e.GL_TRIANGLES = l, e.GL_TRIANGLE_STRIP = c, e.GL_TRIANGLE_FAN = u;
var h = i.windingRule.GLU_TESS_WINDING_ODD,
p = i.windingRule.GLU_TESS_WINDING_NONZERO,
d = i.windingRule.GLU_TESS_WINDING_POSITIVE,
f = i.windingRule.GLU_TESS_WINDING_NEGATIVE,
m = i.windingRule.GLU_TESS_WINDING_ABS_GEQ_TWO;
e.GLU_TESS_WINDING_ODD = h, e.GLU_TESS_WINDING_NONZERO = p, e.GLU_TESS_WINDING_POSITIVE = d, e.GLU_TESS_WINDING_NEGATIVE = f, e.GLU_TESS_WINDING_ABS_GEQ_TWO = m;
var g = e.DEFAULT_OPTIONS = {

    polygons: [],
    holes: [],
    windingRule: d,
    boundaryOnly: !1,
    normal: null,
    autoWinding: !0
},
v = e.Tesselator = function(t) {

    function e() {

        var t = arguments.length > 0  &&  void 0  ! ==   arguments[0] ? arguments[0] : 2;
        ! function(t, e) {

            if (!(t instanceof e)) throw new TypeError("Cannot call a class as a function")
        }(this, e);
    // Class: n
var n = function(t, e) {

        if (!t) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
        return !e  ||  "object"  !=  typeof e  &&  "function"  !=  typeof e ? t : e
    }(this, (e.__proto__  ||  Object.getPrototypeOf(e)).call(this));
return n._vsize = t, n._current = [], n._out = [], n._primitiveType = 0, n.gluTessCallback(i.gluEnum.GLU_TESS_VERTEX_DATA, n._vertex), n.gluTessCallback(i.gluEnum.GLU_TESS_BEGIN, n._begin), n.gluTessCallback(i.gluEnum.GLU_TESS_END, n._end), n.gluTessCallback(i.gluEnum.GLU_TESS_ERROR, n._error), n.gluTessCallback(i.gluEnum.GLU_TESS_COMBINE, n._combine), n.gluTessCallback(i.gluEnum.GLU_TESS_EDGE_FLAG, n._edge), n
}
return function(t, e) {

    if ("function"  !=  typeof e  &&  null  ! ==   e) throw new TypeError("Super expression must either be null or a function, not " + typeof e);
    t.prototype = Object.create(e  &&  e.prototype, {

        constructor: {

            value: t,
            enumerable: !1,
            writable: !0,
            configurable: !0
        }
}), e  &&  (Object.setPrototypeOf ? Object.setPrototypeOf(t, e) : t.__proto__ = e)
}(e, t), r(e, [{

    key: "start",
    value: function(t, e) {

        this._current = [], this._out = [], this.gluTessBeginPolygon();
        var n = !0,
        o = !1,
        r = void 0;
        try {

            for (var i, a = t[Symbol.iterator](); !(n = (i = a.next()).done); n = !0) {

                var s = i.value;
                this.gluTessBeginContour();
                var l = !0,
                c = !1,
                u = void 0;
                try {

                    for (var h, p = s[Symbol.iterator](); !(l = (h = p.next()).done); l = !0) {

                        var d = h.value;
                        this.gluTessVertex(d, d)
                    }
            } catch (t) {

            c = !0, u = t
        } finally {

        try {

            !l  &&  p.return  &&  p.return()
        } finally {

        if (c) throw u
    }
}
this.gluTessEndContour()
}
} catch (t) {

o = !0, r = t
} finally {

try {

    !n  &&  a.return  &&  a.return()
} finally {

if (o) throw r
}
}
var f = !0,
m = !1,
g = void 0;
try {

    for (var v, y = e[Symbol.iterator](); !(f = (v = y.next()).done); f = !0) {

        var b = v.value;
        this.gluTessBeginContour();
        var x = !0,
        w = !1,
        P = void 0;
        try {

            for (var E, S = b[Symbol.iterator](); !(x = (E = S.next()).done); x = !0) {

                var D = E.value;
                this.gluTessVertex(D, D)
            }
    } catch (t) {

    w = !0, P = t
} finally {

try {

    !x  &&  S.return  &&  S.return()
} finally {

if (w) throw P
}
}
this.gluTessEndContour()
}
} catch (t) {

m = !0, g = t
} finally {

try {

    !f  &&  y.return  &&  y.return()
} finally {

if (m) throw g
}
}
this.gluTessEndPolygon()
}
}, {

key: "run",
value: function() {

    var t = arguments.length > 0  &&  void 0  ! ==   arguments[0] ? arguments[0] : g,
    e = Object.assign({
    }, g, t),
n = e.polygons,
r = e.holes,
s = e.autoWinding,
l = e.boundaryOnly;
if (!n  ||  !n.length) throw new Error("need at least a single polygon");
s  &&  (n = n.filter((function(t) {

    return Math.abs((0, a.area)(t)) > 0
})).map((function(t) {

return (0, a.is_cw)(t)  &&  t.reverse(), t
})), r = r.filter((function(t) {

return Math.abs((0, a.area)(t)) > 0
})).map((function(t) {

return (0, a.is_ccw)(t)  &&  t.reverse(), t
})));
var c = e.normal ? e.normal : (0, a.normal)(n[0], !0),
u = o(c, 3),
h = u[0],
p = u[1],
d = u[2];
return this.gluTessNormal(h, p, d), this.gluTessProperty(i.gluEnum.GLU_TESS_BOUNDARY_ONLY, l), this.gluTessProperty(i.gluEnum.GLU_TESS_WINDING_RULE, e.windingRule), this.start(n, r), this._out
}
}, {

key: "_begin",
value: function(t) {

    this._primitiveType = t, this._current = []
}
}, {

key: "_end_fan",
value: function() {

    for (var t = this._current.shift(), e = this._current.shift(); this._current.length;) {

        var n = this._current.shift();
        this._out.push(t, e, n), e = n
    }
}
}, {

key: "_end_strip",
value: function() {

    for (var t = this._current.shift(), e = this._current.shift(); this._current.length;) {

        var n = this._current.shift();
        this._out.push(t, e, n), t = e, e = n
    }
}
}, {

key: "_end",
value: function() {

    switch (this._primitiveType) {

        case u:
        this._end_fan();
        break;
        case c:
        this._end_strip();
        break;
        default:
        this._out.push(this._current)
    }
}
}, {

key: "_vertex",
value: function(t) {

    this._current.push(t)
}
}, {

key: "_edge",
value: function() {
}
}, {

key: "_error",
value: function(t) {

    console.error("error number: " + t)
}
}, {

key: "_combine",
value: function(t, e, n) {

    for (var o = 0; o < 4; ++o)
    if (!e[o]) {

        e[o] = new Array(this._vsize);
        for (var r = 0; r < this._vsize; ++r) e[o][r] = 0
    }
for (var i = new Array(this._vsize), a = 0; a < this._vsize; ++a) i[a] = e[0][a] * n[0] + e[1][a] * n[1] + e[2][a] * n[2] + e[3][a] * n[3];
return i
}
}]), e
}(i.GluTesselator);

function y(t) {

    for (var e = [], n = 0; n < t.length; n  +=  3) e.push([t[n], t[n + 1], t[n + 2]]);
    return e
}
}, function(t, e, n) {

"use strict";
Object.defineProperty(e, "__esModule", {

    value: !0
}), e.WINDING_CW = e.WINDING_CCW = e.WINDING_UNKNOWN = void 0;
var o = function(t, e) {

    if (Array.isArray(t)) return t;
    if (Symbol.iterator in Object(t)) return function(t, e) {

        var n = [],
        o = !0,
        r = !1,
        i = void 0;
        try {

            for (var a, s = t[Symbol.iterator](); !(o = (a = s.next()).done)  &&  (n.push(a.value), !e  ||  n.length  ! ==   e); o = !0);
        } catch (t) {

        r = !0, i = t
    } finally {

    try {

        !o  &&  s.return  &&  s.return()
    } finally {

    if (r) throw i
}
}
return n
}(t, e);
throw new TypeError("Invalid attempt to destructure non-iterable instance")
};
e.ccw = function(t, e, n) {

    return (e[0] - t[0]) * (n[1] - t[1]) - (n[0] - t[0]) * (e[1] - t[1])
}, e.normal = u, e.area = h, e.centroid = function(t) {

var e = t.reduce((function(e, n, r) {

    var i = o(e, 2),
    a = i[0],
    s = i[1],
    l = t[r + 1]  ||  t[0],
    c = n[0] * l[1] - l[0] * n[1];
    return [a + (n[0] + l[0]) * c, s + (n[1] + l[1]) * c]
}), [0, 0]),
n = o(e, 2),
r = n[0],
i = n[1],
a = h(t);
return 0  ! ==   r  &&  (r  /=  6 * Math.abs(a)), 0  ! ==   i  &&  (i  /=  6 * Math.abs(a)), a < 0  &&  (r = -r, i = -i), [r, i]
}, e.is_ccw = p, e.is_cw = d, e.winding = function(t) {

var e = arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : null,
n = h(t, e);
return n < 0 ? c : n > 0 ? l : s
}, e.bounds = f, e.ensure_cw = m, e.ensure_ccw = g, e.triangulate = function(t, e) {

if (!t  ||  t.length < 3) return t;
var n = f(t);
e = e.filter((function(t) {

    var e = f(t);
    return !(e.xMin > n.xMax  ||  e.yMin > n.yMax  ||  e.xMax < n.xMin  ||  e.yMax < n.yMin)
}));
var o = {

    polygons: [t],
    holes: e
};
return r.run(o).reduce((function(t, e) {

    return t.concat(e)
}), [])
}, e.subtract = function() {

for (var t = arguments.length, e = Array(t), n = 0; n < t; n++) e[n] = arguments[n];
var o = {

    polygons: [g(e[0])],
    holes: e.slice(1).map((function(t) {

        return m(t)
    })),
boundaryOnly: !0,
autoWinding: !1
};
return r.run(o)
}, e.union = function() {

for (var t = arguments.length, e = Array(t), n = 0; n < t; n++) e[n] = arguments[n];
var o = {

    polygons: e.map((function(t) {

        return g(t)
    })),
boundaryOnly: !0,
autoWinding: !1
};
return r.run(o)
}, e.intersection = function(t, e) {

var n = {

    polygons: [g(t), g(e)],
    boundaryOnly: !0,
    windingRule: r.GLU_TESS_WINDING_ABS_GEQ_TWO,
    autoWinding: !1
};
return r.run(n)
};
var r = a(n(53)),
i = a(n(79));

function a(t) {

    if (t  &&  t.__esModule) return t;
    var e = {
    };
if (null  !=  t)
for (var n in t) Object.prototype.hasOwnProperty.call(t, n)  &&  (e[n] = t[n]);
return e.default = t, e
}
var s = e.WINDING_UNKNOWN = 0,
l = e.WINDING_CCW = 1,
c = e.WINDING_CW = 2;

function u(t) {

    var e = arguments.length > 1  &&  void 0  ! ==   arguments[1]  &&  arguments[1];
    if (t.length < 3) return null;
    var n = t.map((function(t) {

        return t.length  >=  3 ? t : [t[0], t[1], 0]
    }));
if (!e) {

    var r = o(n, 3),
    a = r[0],
    s = r[1],
    l = r[2],
    c = i.subtract(s, a),
    u = i.subtract(l, a),
    h = i.normalize(i.cross(c, u));
    if (!h.some((function(t) {

        return isNaN(t)
    }))) return h;
if (3   == =  t.length) return null
}
var p = [0, 0, 0];
return n.forEach((function(e, o) {

    var r = n[(o + 1) % t.length];
    p[0] = p[0] + (e[1] - r[1]) * (e[2] + r[2]), p[1] = p[1] + (e[2] - r[2]) * (e[0] + r[0]), p[2] = p[2] + (e[0] - r[0]) * (e[1] + r[1])
})), (p = i.normalize(p)).some((function(t) {

return isNaN(t)
})) ? null : p
}

function h(t) {

    var e = arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : null;
    if (t.length < 3) return 0;
    if (t[0].length < 3) return t.reduce((function(e, n, o) {

        var r = t[o + 1]  ||  t[0];
        return e + n[0] * r[1] - r[0] * n[1]
    }), 0) / 2;
var n = t.length,
o = e  ||  u(t),
r = [0, 0, 0];
if (!o) return 0;
for (var a = 0; a < n; ++a) {

    var s = t[a],
    l = t[(a + 1) % n];
    r = i.add(r, i.cross(s, l))
}
return i.dot(r, o) / 2
}

function p(t) {

    return h(t, arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : null) > 0
}

function d(t) {

    return h(t, arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : null) < 0
}

function f(t) {

    var e = [Number.MAX_VALUE, Number.MAX_VALUE],
    n = [-Number.MAX_VALUE, -Number.MAX_VALUE];
    return t.forEach((function(t) {

        for (var o = 0; o < Math.min(3, t.length); ++o) e[o] = Math.min(e[o], t[o]), n[o] = Math.max(n[o], t[o])
    })), {

    xMin: e[0],
    yMin: e[1],
    xMax: n[0],
    yMax: n[1]
}
}

function m(t) {

    return p(t, arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : null)  &&  t.reverse(), t
}

function g(t) {

    return d(t, arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : null)  &&  t.reverse(), t
}
}, function(t, e, n) {

var o, r, i = function(t, e) {

    return function() {

        return t.apply(e, arguments)
    }
},
a = {
}.hasOwnProperty;
o = function(t) {

    function e(t) {

        this.vertices = t, this.clone = i(this.clone, this), this.updateLineDistancesIfNeeded = i(this.updateLineDistancesIfNeeded, this), this.updateLineDistances = i(this.updateLineDistances, this), this.updateVertices = i(this.updateVertices, this), e.__super__.constructor.call(this), this.dynamic = !0, this.updateVertices()
    }
return function(t, e) {

    for (var n in e) a.call(e, n)  &&  (t[n] = e[n]);

    function o() {

        this.constructor = t
    }
o.prototype = e.prototype, t.prototype = new o, t.__super__ = e.prototype
}(e, t), e.prototype.updateVertices = function() {

var t, e;
return (t = this.attributes.position)  ||  (e = new Float32Array(3 * this.vertices.length), t = new r.BufferAttribute(e, 3), this.addAttribute("position", t)), t.copyVector3sArray(this.vertices), t.needsUpdate = !0
}, e.prototype.updateLineDistances = function() {

var t, e, n, o, i, a, s, l;
for ((t = this.attributes.lineDistance)  ||  (a = new Float32Array(this.vertices.length), t = new r.BufferAttribute(a, 1), this.addAttribute("lineDistance", t)), t.needsUpdate = !0, n = 0, (e = t.array)[0] = 0, l = [], o = i = 1, s = this.vertices.length; 1  <=  s ? i < s : i > s; o = 1  <=  s ? ++i : --i) n  +=  this.vertices[o].distanceTo(this.vertices[o - 1]), l.push(e[o] = n);
return l
}, e.prototype.updateLineDistancesIfNeeded = function() {

if (this.attributes.lineDistance) return this.updateLineDistances()
}, e.prototype.clone = function() {

return new e(this.vertices)
}, e
}((r = n(28)).BufferGeometry), t.exports = o
}, function(t, e, n) {

"use strict";

function o(t, e) {

    var n = new Image;
    n.src = t, n.onload = function() {

        e(this.width, this.height)
    }
}
var r = {

    getMeshMaterialData: function(t) {

        var e = t.getGraphicsData(!0, !0, !0);
        if (e) {

            var n = e.faceData;
            if (n  &&  n.customData  &&  n.customData.fpMaterialData) return n.customData.fpMaterialData
        }
},
updateFaceMeshMaterial: function(t, e, n) {

    if (e) {

        var o = e.materialData;
        if (o)
        if (o.textureURI) {

            var i = o.isCustomized  &&  (o.offsetX  !=  n.offsetX  ||  o.offsetY  !=  n.offsetY),
            a = n.map  &&  (o.offsetX  !=  n.map.offset.x  ||  o.offsetY  !=  n.map.offset.y);
            (o.textureURI  !=  n.textureURI  ||  o.tileSize_x  !=  n.originalTileSizeX  ||  o.tileSize_y  !=  n.originalTileSizeY  ||  a  ||  i)  &&  r.assignMaterialTexture(t, o, n).then((function(i) {

                n.textureURI = o.textureURI, n.originalTileSizeX = o.tileSize_x, n.originalTileSizeY = o.tileSize_y, n.needsUpdate = !0, r.updateMeshMaterialProperties(t, o, n), e.editor.invalidate()
            }))
    } else n.color.set(o.color), n.needsUpdate = !0, r.updateMeshMaterialProperties(t, o, n), e.editor.invalidate()
}
},
replaceUrl: function(t) {

    var e = t.slice(0);
    if (!(e  &&  e.length  &&  e.includes("http")  &&  e.includes("s3"))) return t;
    var n = "alpha",
    o = "uat",
    r = "prod";
    e.includes(n) ? r = n : e.includes(o)  &&  (r = o);
    var i = "jr-" + r + "-pim-products.oss-cn-beijing.aliyuncs.com",
    a = "jr-" + r + "-cms-assets.oss-cn-beijing.aliyuncs.com",
    s = "/Asset/",
    l = "/material/",
    c = e.slice(0, e.indexOf("://")),
    u = e;
    return e.includes("/i/") ? u = c + "://" + i + e.slice(e.indexOf("/i/")) : e.includes(s) ? u = c + "://" + a + e.slice(e.indexOf(s)) : e.includes(l)  &&  (u = c + "://" + a + e.slice(e.indexOf(l))), u
},
assignMaterialTexture: function(t, e, n) {

    if (!e) return Promise.reject();
    var i = 1 / e.tileSize_x,
    a = 1 / e.tileSize_y,
    s = e.offsetX,
    l = e.offsetY,
    c = {

        textureURI: e.textureURI,
        repeatX: i,
        repeatY: a,
        offsetX: s,
        offsetY: l,
        wrap: e.wrap  ||  THREE.RepeatWrapping
    },
u = function(t) {

    t.image  &&  t.image.xRelease  &&  (t.image.xRelease(), t.image = void 0, t.onUpdate = void 0)
},
h = e.textureURI;
if (!h) return Promise.reject();
var p = r.replaceUrl(h);
if (e.isCustomized) {

    var d = "generated"  ! ==   e.seekId ? e.seekId + e.textureURI : void 0;
    return p = r.replaceUrl(h), ResourceManager.getInstance().load(p, "textureimage", {

        cacheKey: d
    }).then((function(o) {

    r.updateMeshMaterialProperties(t, e, n);
    for (var i = 512, a = 0, s = 0, l = t.geometry.attributes.uv.array, u = 0; u < l.length; u  +=  2) a = Math.max(a, Math.abs(l[u])), s = Math.max(s, Math.abs(l[u + 1]));
    c.repeatX = 1 / a, c.repeatY = 1 / s;
    var h = Math.round(a * i),
    p = Math.round(s * i);
    h = Math.max(1, h), p = Math.max(1, p);
    var d = Math.round(e.tileSize_x * i),
    f = Math.round(e.tileSize_y * i),
    m = e.offsetX,
    g = e.offsetY;
    n.offsetX = m, n.offsetY = g;
    var v = function(t, e, n, o, r, i, a) {

        var s = ObjectPool.getInstance().get("Canvas");
        s.width = t, s.height = e;
        var l = s.getContext("2d");
        l.fillStyle = "rgb(255, 255, 255)", l.fillRect(0, 0, t, e);
        var c = (t - i) / 2 - n * (t + i) / 2,
        u = (e - a) / 2 + o * (e + a) / 2;
        return l.drawImage(r, c, u, i, a), s
    }(h, p, m, g, o, d, f);
return v  !=  o  &&  o.xRelease(), v
})).then((function(t) {

var r = new THREE.Texture(t);
r.wrapS = r.wrapT = c.wrap, r.repeat.set(c.repeatX, c.repeatY), r.anisotropy = 1, r.needsUpdate = !0, r.addEventListener("dispose", u.bind(null, r));
var i = n.map;
return i  &&  i.xRelease(), n instanceof THREE.ShaderMaterial ? o(p, (function(t, o) {

    var i = new THREE.Matrix3;
    i.setUvTransform(r.offset.x, r.offset.y, r.repeat.x, r.repeat.y, r.rotation, r.center.x, r.center.y), n.uniforms.uvMat.value = i  ||  r.matrix, n.uniforms.uvTransform.value = i  ||  r.matrix, n.uniforms.textureSize2d.value = new THREE.Vector2(t, o), n.setFrontTextureMap(r), n.setBackTextureMap(r), n.setFrontColor(e.color  ||  16777215), n.setBackColor(e.color  ||  16777215)
})) : n.map = r, n.color.set(e.color  ||  16777215), n.needsUpdate = !0, makeRefCounted(r).xAddRef(), Promise.resolve(r)
}))
}
return ResourceManager.getInstance().load(p, "contenttexture", c).then((function(t) {

    var r = n.map;
    if (r  &&  r.xRelease(), n instanceof THREE.ShaderMaterial) {

        o(p, (function(t, e) {

            n.uniforms.textureSize2d.value = new THREE.Vector2(t, e)
        }));
    var i = new THREE.Matrix3;
    i.setUvTransform(t.offset.x, t.offset.y, t.repeat.x, t.repeat.y, t.rotation, t.center.x, t.center.y), n.uniforms.uvMat.value = i  ||  t.matrix, n.uniforms.uvTransform.value = i  ||  t.matrix, n.uniforms.adsorption.value = !0, n.setFrontTextureMap(t), n.setBackTextureMap(t), n.setFrontColor(e.color  ||  16777215), n.setBackColor(e.color  ||  16777215)
} else n.map = t;
return n.color.set(e.color  ||  16777215), n.needsUpdate = !0, n.transparent = !!h  &&  h.includes(".png"), Promise.resolve(t)
})).catch((function(t) {

throw t
}))
},
rotateAround: function(t, e, n) {

    var o = Math.cos(n),
    r = Math.sin(n),
    i = t.x - e.x,
    a = t.y - e.y;
    return t.x = i * o - a * r + e.x, t.y = i * r + a * o + e.y, t
},
updateMeshMaterialProperties: function(t, e, n) {

    if (t.geometry) {

        var o = t.geometry.attributes.uv.array;
        if (null  ==  t.MaterialRotation  &&  (t.MaterialRotation = 0), null  !=  e.rotation  &&  e.rotation  !=  t.MaterialRotation) {

            var i = !1;
            null  ==  t.geometry.originalUvs  &&  (t.geometry.originalUvs = [], i = !0), t.MaterialRotation = e.rotation;
            for (var a = 0; a < o.length;) {

                var s = {
                };
            i  &&  (t.geometry.originalUvs.push(o[a]), t.geometry.originalUvs.push(o[a + 1])), s.x = t.geometry.originalUvs[a], s.y = t.geometry.originalUvs[a + 1], r.rotateAround(s, {

                x: 0,
                y: 0
            }, Math.PI * e.rotation / 180), o[a] = s.x, o[a + 1] = s.y, a  +=  2
    }
t.geometry.dispose()
}
if (null  ==  t.flipX  &&  (t.flipX = !1), e.flipX  !=  t.flipX) {

    for (a = 0; a < o.length;) o[a] = -o[a], t.geometry.originalUvs  &&  (t.geometry.originalUvs[a] = -t.geometry.originalUvs[a]), a  +=  2;
    t.flipX = e.flipX, t.geometry.dispose()
}
if (null  ==  t.flipY  &&  (t.flipY = !0), e.flipY  !=  t.flipY) {

    for (a = 0; a < o.length;) o[a + 1] = -o[a + 1], t.geometry.originalUvs  &&  (t.geometry.originalUvs[a + 1] = -t.geometry.originalUvs[a + 1]), a  +=  2;
    t.flipY = e.flipY, t.geometry.dispose()
}
var l = 1 / e.tileSize_x,
c = 1 / e.tileSize_y;
!n.map  ||  e.isCustomized  ||  l  ==  n.map.repeat.x  &&  c  ==  n.map.repeat.y  ||  (n.map.repeat.set(l, c), n.needsUpdate = !0), e.isCustomized  ||  !n.map  ||  e.offsetX  ==  n.map.offset.x  &&  e.offsetY  ==  n.map.offset.y  ||  (n.map.offset.set(e.offsetX, e.offsetY), n.needsUpdate = !0)
}
}
};
t.exports = r
}, function(t, e, n) {

"use strict";
var o = n(0),
r = n(5),
i = n(11),
a = n(1),
s = n(15),
l = n(4),
c = function() {

    function t() {

        ! function(t, e) {

            if (!(t instanceof e)) throw new TypeError("Cannot call a class as a function")
        }(this, t), this.pointList = [], this.pointListMap = new Map, this.lineMesh = void 0, this.lineMeshMap = new Map
}
return t.instance = function() {

    return t._instance  ||  (t._instance = new t), t._instance
}, t.prototype.getPointList = function() {

return this.pointList
}, t.prototype.getPointListMap = function() {

return this.pointListMap
}, t.prototype.getLineMesh = function() {

return this.lineMesh
}, t.prototype.getLineMeshMap = function() {

return this.lineMeshMap
}, t.prototype.addPoint = function(t) {

this.pointList.push(t)
}, t.prototype.removePoint = function() {

this.pointList.pop()
}, t.prototype.cleanUpPointList = function() {

this.pointList = []
}, t.prototype.getAllUsedIndices = function(t) {

var e = new Set;
return Object.values(this.pointListMap).forEach((function(n) {

    n.forEach((function(n) {

        e.add(t.verticeMap.contains(n))
    }))
})), e
}, t.prototype.getVertexEdgesByIndex = function(t, e) {

var n = e.vertices[t];
return this.getVertexEdges(n).map((function(t) {

    return e.verticeMap.contains(t)
})).filter((function(t) {

return null  !=  t
}))
}, t.prototype.getVertexEdges = function(t) {

var e = [];
return this.pointListMap.forEach((function(n, o) {

    if (n.length > 1)
    for (var r = 0; r < n.length; ++r) {

        var i = n[r].filtered  ||  n[r].point;
        if (a.isPointEqual(i, t)) {

            var s = 0   == =  r ? n.length - 1 : r - 1,
            l = (r + 1) % n.length,
            c = n[s].filtered  ||  n[s].point;
            if (e.push(c), l  ! ==   s) {

                var u = n[l].filtered  ||  n[l].point;
                e.push(u)
            }
    }
}
})), e
}, t.prototype.updatePointListMap = function(t) {

this.mergeLines(t);
var e, n = r.Math.generateUUID(),
o = this.lineMesh;
(e = this.pointList.slice()).length > 1  &&  (this.pointListMap.set(n, e), this.lineMeshMap.set(n, o)), this.cleanUpPointList(), this.lineMesh = void 0
}, t.prototype.deleteLineMesh = function(t, e) {

t.scene.remove(this.lineMeshMap.get(e)), r.disposeMesh(this.lineMeshMap.get(e)), this.lineMeshMap.delete(e), this.pointListMap.delete(e)
}, t.prototype.mergeLines = function(t) {

if (this.pointList.length < 2) return !1;
if (!t.getSnappingTolerance()) return !1;
var e = void 0,
n = this.pointListMap,
o = Array.isArray(n),
r = 0;
for (n = o ? n : n[Symbol.iterator]();;) {

    var i;
    if (o) {

        if (r  >=  n.length) break;
        i = n[r++]
    } else {

    if ((r = n.next()).done) break;
    i = r.value
}
var s = i,
l = s[0],
c = s[1];
a.isPointEqual(this.getAssignPointByIndex(c, c.length - 1), this.getAssignPointByIndex(this.pointList, 0)) ? ((e = this.pointList.slice()).shift(), e = c.concat(e), this.deleteLineMesh(t, l), this.pointList = e) : a.isPointEqual(this.getAssignPointByIndex(c, 0), this.getAssignPointByIndex(this.pointList, this.pointList.length - 1)) ? ((e = this.pointList.slice()).pop(), e = e.concat(c), this.deleteLineMesh(t, l), this.pointList = e) : a.isPointEqual(this.getAssignPointByIndex(c, 0), this.getAssignPointByIndex(this.pointList, 0)) ? ((e = this.pointList.slice()).shift(), c.reverse(), e = c.concat(e), this.deleteLineMesh(t, l), this.pointList = e) : a.isPointEqual(this.getAssignPointByIndex(c, c.length - 1), this.getAssignPointByIndex(this.pointList, this.pointList.length - 1))  &&  ((e = this.pointList.slice()).pop(), e.reverse(), e = c.concat(e), this.deleteLineMesh(t, l), this.pointList = e)
}
this.drawPointLines(t)
}, t.prototype.getClosePointPath = function(t) {

for (var e = [], n = 0; n < t.length; n++) e.push(this.getAssignPointByIndex(t, n));
return e
}, t.prototype.checkIsClosedFace = function(t) {

if (this.pointList.length < 2) return !1;
if (!t.getSnappingTolerance()) return !1;
var e = !1,
n = void 0,
o = void 0,
r = void 0,
i = this.pointListMap,
c = Array.isArray(i),
u = 0;
for (i = c ? i : i[Symbol.iterator]();;) {

    var h;
    if (c) {

        if (u  >=  i.length) break;
        h = i[u++]
    } else {

    if ((u = i.next()).done) break;
    h = u.value
}
var p = h,
d = p[0],
f = p[1];
if (a.isPointEqual(this.getAssignPointByIndex(f, 0), this.getAssignPointByIndex(this.pointList, this.pointList.length - 1))  &&  a.isPointEqual(this.getAssignPointByIndex(f, f.length - 1), this.getAssignPointByIndex(this.pointList, 0))) {

    if ((o = this.pointList.slice()).shift(), o = f.concat(o), r = this.getClosePointPath(o), (n = l.getPlaneFromPolygon(r))  &&  s.isPathOnPlane(n, r)) {

        this.deleteLineMesh(t, d), this.cleanUpPointList(), this.pointList = o, e = !0;
        break
    }
} else if (a.isPointEqual(this.getAssignPointByIndex(f, 0), this.getAssignPointByIndex(this.pointList, 0))  &&  a.isPointEqual(this.getAssignPointByIndex(f, f.length - 1), this.getAssignPointByIndex(this.pointList, this.pointList.length - 1))  &&  ((o = this.pointList.slice()).pop(), o.reverse(), o = f.concat(o), r = this.getClosePointPath(o), n = l.getPlaneFromPolygon(r))) {

this.deleteLineMesh(t, d), this.cleanUpPointList(), this.pointList = o, e = !0;
break
}
}
return e
}, t.prototype.getAssignPointByIndex = function(t, e) {

return t[e].filtered  ||  t[e].point
}, t.prototype.getPointByIndex = function(t) {

return this.pointList[t].filtered  ||  this.pointList[t].point
}, t.prototype.getPointList3d = function() {

var t = [];
if (this.pointList)
for (var e = 0; e < this.pointList.length; e++) {

    var n = this.getPointByIndex(e);
    t.push(n)
}
return t
}, t.prototype.drawPointLines = function(t) {

if (this.destoryLineMesh(t), this.pointList.length > 1) {

    var e = this.getPointList3d(),
    n = o.getLineMesh(e, i.LineID.Indicator);
    n.meshInfo = {

        points: e.slice(),
        document: void 0,
        isStrip: !0,
        isSnap: !0
    }, n.renderOrder = 5, t.scene.add(n), this.lineMesh = n
}
}, t.prototype.destoryAllLineMesh = function(t) {

if (this.pointListMap.size > 0  &&  this.pointListMap.clear(), this.lineMeshMap.size > 0) {

    var e = this.lineMeshMap,
    n = Array.isArray(e),
    o = 0;
    for (e = n ? e : e[Symbol.iterator]();;) {

        var i;
        if (n) {

            if (o  >=  e.length) break;
            i = e[o++]
        } else {

        if ((o = e.next()).done) break;
        i = o.value
    }
var a = i,
s = (a[0], a[1]);
t.scene.remove(s), r.disposeMesh(s)
}
this.lineMeshMap.clear()
}
this.destoryLineMesh(t)
}, t.prototype.destoryLineMesh = function(t) {

this.lineMesh  &&  (t.scene.remove(this.lineMesh), r.disposeMesh(this.lineMesh), this.lineMesh = void 0)
}, t
}();
t.exports = new c
}, function(t, e) {

var n = {

    utf8: {

        stringToBytes: function(t) {

            return n.bin.stringToBytes(unescape(encodeURIComponent(t)))
        },
    bytesToString: function(t) {

        return decodeURIComponent(escape(n.bin.bytesToString(t)))
    }
},
bin: {

    stringToBytes: function(t) {

        for (var e = [], n = 0; n < t.length; n++) e.push(255 & t.charCodeAt(n));
        return e
    },
bytesToString: function(t) {

    for (var e = [], n = 0; n < t.length; n++) e.push(String.fromCharCode(t[n]));
    return e.join("")
}
}
};
t.exports = n
}, function(t, e, n) {

"use strict";
t.exports = {

    ShowEdge: 2,
    ShowFace: 4,
    ShowBackground: 8,
    ShowAttachFaceColor: 16,
    ShowCeilingReferenceLine: 32,
    ShowMaterial: 64,
    ShowOpeningPocket: 128,
    ShowBackgroundContent: 256
}
}, function(t, e, n) {

"use strict";
var o = n(2),
r = function(t, e, n, o, r, i) {

    this.minX = arguments[0] ? arguments[0] : 0, this.minY = arguments[1] ? arguments[1] : 0, this.minZ = arguments[2] ? arguments[2] : 0, this.maxX = arguments[3] ? arguments[3] : 0, this.maxY = arguments[4] ? arguments[4] : 0, this.maxZ = arguments[5] ? arguments[5] : 0, this.surfaceArea = this._calculateSurfaceArea()
};
r.prototype._calculateSurfaceArea = function() {

    return 2 * (this.getWidth() * this.getHeight() + this.getWidth() * this.getDepth() + this.getHeight() * this.getDepth())
}, r.prototype.overlaps = function(t, e) {

if (!t) return !1;
var n = o.global.DISTANCE_TOLERENCE;
return e ? this.maxX - t.minX > -n  &&  this.minX - t.maxX < n  &&  this.maxY - t.minY > -n  &&  this.minY - t.maxY < n : this.maxX - t.minX > -n  &&  this.minX - t.maxX < n  &&  this.maxY - t.minY > -n  &&  this.minY - t.maxY < n  &&  this.maxZ - t.minZ > -n  &&  this.minZ - t.maxZ < n
}, r.prototype.contains = function(t) {

return !!t  &&  t.minX  >=  this.minX  &&  t.maxX  <=  this.maxX  &&  t.minY  >=  this.minY  &&  t.maxY  <=  this.minY  &&  t.minZ  >=  this.minZ  &&  t.maxZ  <=  maxZ
}, r.prototype.merge = function(t) {

return t ? new r(Math.min(this.minX, t.minX), Math.min(this.minY, t.minY), Math.min(this.minZ, t.minZ), Math.max(this.maxX, t.maxX), Math.max(this.maxY, t.maxY), Math.max(this.maxZ, t.maxZ)) : this
}, r.prototype.intersection = function(t) {

return t ? new r(Math.max(this.minX, t.minX), Math.max(this.minY, t.minY), Math.max(this.minZ.other.minZ), Math.min(this.maxX, t.maxX), Math.min(this.maxY, t.maxY), Math.min(this.minZ, t.minZ)) : this
}, r.prototype.getWidth = function() {

return this.maxX - this.minX
}, r.prototype.getHeight = function() {

return this.maxY - this.minY
}, r.prototype.getDepth = function() {

return this.maxZ - this.minZ
}, t.exports = r
}, function(t, e, n) {

n(9).dejsonify_helper;
var o = n(9).dejsonify_construct,
r = n(9).dejsonify,
i = n(35),
a = n(101),
s = {

    makeShareable: function() {

        this.shareJsDoc = null, this.previous_diff_string = null
    },
openShareJsDoc: function(t, e, n, o) {

    window.adsk  &&  window.adsk.collaboration  &&  window.adsk.collaboration.SharedDoc ? window.adsk.collaboration.SharedDoc.openAndSubscribe(e.collection, t, e, n, o) : console.error("ADSK collaboration API not loaded.")
},
attachShareJsDoc: function() {

    this.shareJsDoc = window.adsk.collaboration.SharedDoc
},
initShareJsDoc: function() {

    var t = this;
    if (this.shareJsDoc) {

        var e = this.data.jsonify();
        if (e.undo = [], e.redo = [], e.users = {
        }, this.shareJsDoc.afterUpdate = function(e, n) {

        n  &&  t.stateUpdated(e)
    }, t.model.connection  &&  (this.shareJsDoc.beforeUpdate = function(e, n) {

    t.model.connection("saving")
}, this.shareJsDoc.onConnected = function() {

t.model.connection("ok")
}, this.shareJsDoc.onConnectionError = function(e) {

t.model.connection("error")
}), this.shareJsDoc.init(e), !$.isEmptyObject(this.shareJsDoc.snapshot())) {

var n = this.shareJsDoc.get(["undo"]);
n.length > 20  &&  this.shareJsDoc.set(["undo"], n.slice(n.length - 20)), this.undoStack = this.shareJsDoc.get(["undo"]).map((function(t) {

    return JSON.parse(t)
})), this.redoStack = this.shareJsDoc.get(["redo"]).map((function(t) {

return JSON.parse(t)
}))
}
this.shareJsDoc.set(["users", this.shareJsDoc.document.connection.id], {

    name: $(".username_holder").text(),
    last_active: Date.now()
});
// Class: o
var o = function() {

    setTimeout((function() {

        t.validateShareJSCorrectness(), o()
    }), 1e4)
};
o()
}
},
validateShareJSCorrectness: function() {

    if (this.shareJsDoc  &&  this.shareJsDoc.snapshot()  &&  0  ==  this.recordDepth) {

        var t = JSON.parse(JSON.stringify(this.shareJsDoc.snapshot()));
        delete t.users, delete t.undo, delete t.redo, delete t.runHeavies;
        var e = this.data.jsonify(),
        n = function(t) {

            if (null  !=  t  &&  (void 0  ! ==   t.$idref  &&  delete t.$class, "object"  ==  typeof t))
            for (var e in t) n(t[e])
        };
    n(e), n(t);
    var o = a.create({

        objectHash: function(t) {

            return JSON.stringify(t)
        }
}).diff(t, e);
if (o) {

    var r = JSON.stringify(o);
    r  ! ==   this.previous_diff_string  &&  i("ShareJS", {

        type: "no_deobf",
        message: "divergence",
        stack: r
    }), this.previous_diff_string = r
}
}
},
shareRunHeavies: function() {

    this.shareJsDoc  &&  this.shareJsDoc.set(["runHeavies"], "--")
},
shareAddUndo: function(t, e) {

    if (this.shareJsDoc)
    for (this.shareJsDoc.push(["undo"], JSON.stringify(t)); this.shareJsDoc.get(["undo"]).length > e;) this.shareJsDoc.remove(["undo", 0])
},
sharePopUndo: function() {

    if (this.shareJsDoc) {

        var t = this.shareJsDoc.get(["undo"]).length;
        this.shareJsDoc.remove(["undo", t - 1])
    }
},
shareAddRedo: function(t, e) {

    if (this.shareJsDoc) {

        var n = this.shareJsDoc.get(["redo"]);
        for (this.shareJsDoc.push(["redo"], JSON.stringify(t)); n.length > e;) this.shareJsDoc.remove(["redo", 0])
    }
},
sharePopRedo: function() {

    if (this.shareJsDoc) {

        var t = this.shareJsDoc.get(["redo"]).length;
        this.shareJsDoc.remove(["redo", t - 1])
    }
},
shareClearRedo: function() {

    this.shareJsDoc  &&  this.shareJsDoc.set(["redo"], [])
},
createPath: function(t, e) {

    for (var n = 1; n  <=  t.length; n++) void 0   == =  this.shareJsDoc.get(t.slice(0, n))  &&  (e ? this.shareJsDoc.set(t.slice(0, n), []) : this.shareJsDoc.set(t.slice(0, n), {
    }))
},
shareRecording: function(t) {

    var e, n, o, r, i, a;
    if (this.shareJsDoc)
    for (var s = 0; s < t.length; s++) {

        var l = t[s];
        switch (l[0]) {

            case "change":
            "parent"  ! ==   l[2]  &&  (r = l[4], o = l[5], this.createPath(o), null   == =  r ? this.shareJsDoc.remove(o) : this.shareJsDoc.set(o, r));
            break;
            case "shadow":
            e = this.objectMap.get(l[1]), n = l[4], o = l[5], this.createPath(o);
            var c = n();
            null  !=  c  &&  "object"  ==  typeof c  &&  c.getData ? ((e = c.getData()).$id = c.versions_id, e.$class = c.constructor.prototype.$class, this.shareJsDoc.set(o, e)) : this.shareJsDoc.set(o, c);
            break;
            case "add":
            r = l[3], o = l[4], this.createPath(o), i = r.$id ? r.$id : r.$idref, o.push(i), this.shareJsDoc.set(o, r);
            break;
            case "remove":
            r = l[3], o = l[4], i = r.$id ? r.$id : r.$idref, o.push(i), this.shareJsDoc.remove(o);
            break;
            case "swap":
            i = (r = l[3]).$id ? r.$id : r.$idref;
            var u = l[6],
            h = l[7];
            u.push(i), h.push(i), this.shareJsDoc.set(h, r), this.shareJsDoc.remove(u);
            break;
            case "add_list":
            a = l[3], r = l[4], o = l[5], this.createPath(o, !0), o.push(a), this.shareJsDoc.insert(o, r);
            break;
            case "remove_list":
            a = l[3], (o = l[5]).push(a), this.shareJsDoc.remove(o);
            break;
            case "put":
            var p = l[3];
            r = l[4], o = l[6], this.createPath(o), o.push(p), null   == =  r ? this.shareJsDoc.remove(o) : this.shareJsDoc.set(o, r);
            break;
            case "remove_map":
            p = l[3] instanceof Array ? l[3] : [l[3]], (o = l[5]).push(p), this.shareJsDoc.remove(o)
        }
}
},
stateUpdated: function(t) {

    var e = this,
    n = e.logging;
    e.logging = !1, t  &&  t.forEach((function(t) {

        if ("redo"   == =  t.p[0]) t.li ? e.redoStack.splice(t.p[1], 0, JSON.parse(t.li)) : t.oi  &&  "object"  !=  typeof t.oi ? e.redoStack.splice(t.p[1], 0, JSON.parse(t.oi)) : t.ld ? e.redoStack.splice(t.p[1], 1) : t.od  &&  (e.redoStack = []);
        else if ("undo"   == =  t.p[0]) t.li ? e.undoStack.splice(t.p[1], 0, JSON.parse(t.li)) : t.oi  &&  "object"  !=  typeof t.oi ? e.undoStack.splice(t.p[1], 0, JSON.parse(t.oi)) : t.ld  &&  e.undoStack.splice(t.p[1], 1);
        else if ("runHeavies"   == =  t.p[0]) e.runHeavies(e.heavy_order);
        else if ("highlight"   == =  t.p[0]) t.oi  &&  e.collaborativeModel.highlightSelectedNodes(t.oi.selectedNodes);
        else {

            for (var n, i = e.data, a = 0; a < t.p.length - 1; a++) n = i, i = "HashSet"   == =  i.$class ? e.objectMap.get(t.p[a]) : "HashMap"   == =  i.$class  ||  "List"   == =  i.$class ? i.get(t.p[a]) : "function"  ==  typeof i ? i().getMemberByName ? i().getMemberByName(t.p[a]) : i()[t.p[a]] : i.getMemberByName ? i.getMemberByName(t.p[a]) : i[t.p[a]];
            if (!i  ||  null  ! ==   t.oi  &&  (null  ==  t.od  ||  !("object"  !=  typeof t.od  ||  Object.keys(t.od).length > 0)  ||  null  !=  t.oi  &&  ("object"  !=  typeof t.oi  ||  Object.keys(t.oi).length > 0)))
            if (i  &&  null  !=  t.oi  &&  ("object"  !=  typeof t.oi  ||  Object.keys(t.oi).length > 0)) o(t.oi, e), s = r(t.oi, e), "HashSet"   == =  i.$class ? i.add(s) : "List"   == =  i.$class ? i.add(s, t.p[a]) : "HashMap"   == =  i.$class ? i.put(t.p[a], s) : "function"  ==  typeof i ? i().getMemberByName ? i().getMemberByName(t.p[a])(s) : i()[t.p[a]](s) : i.getMemberByName ? "function"  ==  typeof(l = i.getMemberByName(t.p[a])) ? l(s, !0) : l = s : "function"  ==  typeof(l = i[t.p[a]]) ? l(s) : l = s;
            else if (i  &&  null  !=  t.li  &&  ("object"  !=  typeof t.li  ||  Object.keys(t.li).length > 0)) {

                o(t.li, e);
                var s = r(t.li, e);
                i.add(s, t.p[a])
            } else i  &&  null  !=  t.ld  &&  ("object"  !=  typeof t.ld  ||  Object.keys(t.ld).length > 0) ? i.remove(t.p[a]) : i  &&  null  !=  t.si  &&  null  !=  t.sd ? n[t.p[a - 1]] = i.slice(0, t.p[a]) + t.si + i.slice(t.p[a] + t.sd.length) : i  &&  null  !=  t.si ? n[t.p[a - 1]] = i.slice(0, t.p[a]) + t.si + i.slice(t.p[a]) : i  &&  null  !=  t.sd  &&  (n[t.p[a - 1]] = i.slice(0, t.p[a]) + i.slice(t.p[a] + t.sd.length));
        else if ("HashSet"   == =  i.$class) i.isReference()  &&  i.isOwner()  &&  e.objectMap.get(t.p[a]).parent()  ! ==   n ? (e.objectMap.get(t.p[a]), i.old_remove(e.objectMap.get(t.p[a]))) : (e.objectMap.get(t.p[a]), i.remove(e.objectMap.get(t.p[a])));
        else if ("List"   == =  i.$class) i.remove(t.p[a]);
        else if ("HashMap"   == =  i.$class) i.remove(t.p[a]);
        else if ("function"  ==  typeof i) i().getMemberByName ? i().getMemberByName(t.p[a])(null) : i()[t.p[a]](null);
        else if (i.getMemberByName) {

            var l = i.getMemberByName(t.p[a]);
            "function"  ==  typeof l ? l(null) : l = null
        } else "function"  ==  typeof(l = i[t.p[a]]) ? l(null) : l = null
}
})), e.logging = n
},
updateHighlightedNodes: function(t) {

    this.shareJsDoc.set(["highlight"], {

        selectedNodes: t
    })
},
setCollaborativeModel: function(t) {

    this.collaborativeModel = t
}
};
t.exports.Shareable = s
}, function(t, e, n) {

var o = n(25),
r = n(13).inherit,
i = n(32);
o.HashSet = function(t) {

    o.HashMap.apply(this, arguments)
}, o.HashSet.prototype = r(o.HashMap.prototype), o.HashSet.prototype.constructor = o.HashSet, o.HashSet.prototype.copy = function() {

var t = new o.HashSet(this._hash);
return this.forEach((function(e) {

    t.add(e)
})), t
}, o.HashSet.prototype.add = function(t) {

this.contains(t)  ||  o.HashMap.prototype.put.call(this, t, t)
}, o.HashSet.prototype.addAll = function(t) {

var e = this;
if (t instanceof o.HashSet) t.forEach((function(t) {

    e.add(t)
}));
else if (t instanceof o.HashMap) t.forEach((function(t, n) {

    e.add(n)
}));
else if (t instanceof Array)
for (var n = 0; n < t.length; n++) this.add(t[n])
}, o.HashSet.prototype.removeAll = function(t) {

var e = this;
return (void 0   == =  t ? e.copy() : t).forEach((function(t) {

    e.remove(t)
})), e
}, o.HashSet.prototype.removeWhere = function(t) {

var e = this;
this.forEach((function(n) {

    t(n)  &&  e.remove(n)
}))
}, o.HashSet.prototype.pop = function() {

for (var t in this._content) {

    var e = this._content[t].val;
    return this.remove(e), e
}
return null
}, o.HashSet.prototype.getIndex = function(t) {

return o.HashMap.prototype.getIndex.call(this, t)
}, o.HashSet.prototype.forEach = function(t) {

o.HashMap.prototype.forEach.call(this, (function(e, n) {

    t(n, n)
}))
}, o.HashSet.prototype.collect = function(t) {

var e = new o.HashSet;
return this.forEach((function(n) {

    e.add(t(n))
})), e
}, o.HashSet.prototype.filter = function(t) {

var e = new o.HashSet;
return this.forEach((function(n) {

    t(n)  &&  e.add(n)
})), e
}, o.HashSet.prototype.reduce = function(t) {

var e = null;
return this.forEach((function(n) {

    e = null   == =  e ? n : t(e, n)
})), e
}, o.HashSet.prototype.forEachPair = function(t) {

o.HashMap.prototype.forEachPair.call(this, (function(e, n, o, r) {

    t(n, r)
}))
}, o.HashSet.prototype.getMin = function(t) {

var e = null,
n = null;
return this.forEach((function(o) {

    (null   == =  e  ||  t(o) < e)  &&  (e = t(o), n = o)
})), n
}, o.HashSet.prototype.getMax = function(t) {

return this.getMin((function(e) {

    return -t(e)
}))
}, i(101, "HashSet", o.HashSet, (function(t, e) {

var n = new this;
for (var o in t.content) {

    var r = t.content[o];
    n.put(fromJSON(r.key, e), fromJSON(r.val, e))
}
return n
})), t.exports = o.HashSet
}, function(t, e, n) {

var o = n(26),
r = function() {

    this.clipboard = new o.HashSet
};
r.copyPasteObject = function(t, e, n) {

    this.object = t, this.collection = e, this.subElements = [n]
}, r.prototype.copyFromCollection = function(t, e) {

var n = new o.HashMap;
t.forEach((function(t) {

    if (!e  ||  e(t)) {

        var o = t.getViableElement();
        if (o) {

            var i = n.get(o.element);
            if (i) i.subElements.push(o.path);
            else {

                var a = o.element.clone(),
                s = o.element.getPath();
                s.pop(), n.put(o.element, new r.copyPasteObject(a, s, o.path))
            }
    } else console.warn("following object in selection is not copyable beceause no viable parent is found:", t)
}
})), this.copyReferences(n), this.clipboard.addAll(n)
}, r.prototype.size = function() {

return this.clipboard.size()
}, r.prototype.paste = function(t) {

var e = new o.HashMap;
this.clipboard.forEach((function(t) {

    var n = t.object.clone();
    e.put(t.object, new r.copyPasteObject(n))
})), this.copyReferences(e);
var n = new o.HashSet;
return this.clipboard.forEach((function(o) {

    var r = e.get(o.object).object,
    i = t.findByPath(o.collection);
    i.isSet() ? i.add(r) : i.isList() ? i.push(r) : console.warn("Cannot add copied item to a collection that is not a list or a set"), r.isLife()  &&  o.subElements.forEach((function(t) {

        n.add(r.findByPath(t))
    }))
})), n
}, r.prototype.copyReferences = function(t) {

function e(n, o) {

    function r(e) {

        var n, o = e  &&  e.getViableElement();
        if (o) {

            var r = t.get(o.element);
            r  &&  (n = r.object.findByPath(o.path))
        }
    return n
}
n  &&  o  &&  n.memberMap.forEach((function(t, n) {

    if (n.isReference())
    if (n.isVal()  &&  "parent"  !=  n._name())
    if (n.isOwner()) e(n(), o.getMemberByName(t)());
    else {

        var i = r(n());
        i  &&  o.setMember(t, i)
    }
else if (n.isSet()) {

    var a = o.getMemberByName(t),
    s = 0;
    n.forEach((function(t) {

        if (n.isOwner()) e(t, a.getIndex(s));
        else {

            var o = r(t);
            o  &&  a.add(o)
        }
    s++
}))
} else if (n.isList()) {

var l = o.getMemberByName(t);
n.forEach((function(t, o) {

    if (n.isOwner()) e(o, l.get(t));
    else {

        var i = r(o);
        i  &&  l.push(i)
    }
}))
} else if (n.isMap()) {

var c = o.getMemberByName(t);
n.forEach((function(t, o) {

    if (n.isOwner()) e(o, c.get(t));
    else {

        var i = r(o);
        i  &&  c.put(t, i)
    }
}))
}
}))
}
t.forEach((function(t, n) {

    e(t, n.object)
}))
}, t.exports = r
}, function(t, e, n) {

var o = n(32),
r = n(26),
i = n(35),
a = (n(9).dejsonify, n(9).dejsonify_helper),
s = n(9).dejsonify_construct,
l = {

    uid: function() {

        var t = "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (function(t) {

            var e = 16 * Math.random() | 0;
            return ("x"  ==  t ? e : 3 & e | 8).toString(16)
        }));
    return (new Date).getTime().toString(16) + "-" + (l.uid_counter++).toString(16) + "-" + t
},
isUid: function(t) {

    var e = t.match(/[a-fA-F0-9]{
        11
    }-[a-fA-F0-9]+-[a-fA-F0-9]{
    8
}-[a-fA-F0-9]{
4
}-4[a-fA-F0-9]{
3
}-[a-fA-F0-9]{
4
}-[a-fA-F0-9]{
12
}/g);
return !(!e  ||  1  !=  e.length)
},
register_local_id: function(t) {

    var e = t.split("_")[0],
    n = parseInt(t.split("_")[1]);
    e  ||  (e = "Unknown"), n  >=  this.get_next_local_id(e)  &&  this.nextLocalIdMap.put(e, n + 1)
},
get_local_id: function(t) {

    var e = o.classMap.get(t.constructor);
    return [e, this.get_next_local_id(e)].join("_")
},
get_next_local_id: function(t) {

    t  ||  (t = "Unknown");
    var e = this.nextLocalIdMap.get(t);
    return null  ==  e  &&  (e = 0, this.nextLocalIdMap.put(t, e)), e
},
rec: function() {

    this.recordDepth  +=  1, 1  ==  this.recordDepth  &&  (this.redoStack = [], this.recording = [], this.changemap = new r.HashMap, this.logging = !0)
},
stopRec: function(t, e) {

    var n = this;
    if (t  &&  window.console.log("CANCEL REC"), t  &&  this.recordDepth > 1  &&  (this.recordDepth = 1, i("Cancel Rec", new Error("Canceling recording should never happen!"))), this.recordDepth > 0  &&  (this.recordDepth  -=  1, 0  ==  this.recordDepth)) {

        if (this.runHeavies(this.heavy_order), this.logging = !1, !e)
        for (this.undoStack.push(this.recording); this.undoStack.length > 20;) this.undoStack.shift();
        this.makeShareable  &&  !e  &&  (this.shareClearRedo(), this.sharerecording = this.recording.filter((function(t) {

            return n.data.memberMap.contains(t[t.length - 1][0])
        })), this.shareRecording(this.sharerecording), this.shareAddUndo(this.sharerecording, 20), this.shareRunHeavies())
}
},
cancelRec: function() {

    this.runHeavies(this.heavy_order), this.rewind(this.recording), this.runHeavies(this.heavy_order), this.logging = !1, this.recordDepth = 0
},
recShareOnly: function() {

    this.recordDepth  +=  1, 1  ==  this.recordDepth  &&  (this.recording = [], this.changemap = new r.HashMap, this.logging = !0)
},
stopRecShareOnly: function() {

    this.recordDepth > 0  &&  (this.recordDepth  -=  1, 0  ==  this.recordDepth  &&  (this.logging = !1, this.makeShareable  &&  this.shareRecording(this.recording)))
},
initVersionRoot: function() {

    this.objectMap = new r.HashMap, this.localIdMap = new r.HashMap, this.nextLocalIdMap = new r.HashMap, this.logging = !1, this.undoSharing = !1, this.recordDepth = 0, this.undoStack = [], this.redoStack = [], this.recording = [], this.heavys = new r.HashMap, this.versioned = !0, this.changemap = new r.HashMap, this.data = null
},
attachData: function(t) {

    this.data = t, this.data.parent(this)
},
log: function(t) {

    if (this.logging  ||  this.undoSharing)
    if ("change"   == =  t[0]  ||  "shadow"   == =  t[0]) {

        var e = this.changemap.get(t[0] + "_" + t[1] + "_" + t[2]),
        n = this.recording[e];
        n ? n[4] = t[4] : (this.changemap.put(t[0] + "_" + t[1] + "_" + t[2], this.recording.length), this.recording.push(t))
    } else this.recording.push(t)
},
undo: function() {

    if (this.undoStack.length > 0) {

        var t = this.undoStack.pop();
        if (t) {

            for (this.makeShareable  &&  (this.undoSharing = !0, this.recording = [], this.changemap = new r.HashMap), this.rewind(t), this.makeShareable  &&  (this.shareRecording(this.recording), this.undoSharing = !1), this.redoStack.push(t); this.redoStack.length > 20;) this.redoStack.shift();
            this.runHeavies(this.heavy_order), this.makeShareable  &&  (this.sharePopUndo(), this.shareAddRedo(t, 20), this.shareRunHeavies())
        }
}
},
redo: function() {

    var t = this.redoStack.pop();
    if (t) {

        for (this.makeShareable  &&  (this.undoSharing = !0, this.recording = [], this.changemap = new r.HashMap), this.play(t), this.makeShareable  &&  (this.shareRecording(this.recording), this.undoSharing = !1), this.undoStack.push(t); this.undoStack.length > 20;) this.undoStack.shift();
        this.runHeavies(this.heavy_order), this.makeShareable  &&  (this.sharePopRedo(), this.shareAddUndo(t, 20), this.shareRunHeavies())
    }
},
isRoot: function() {

    return !0
},
isLife: function() {

    return !0
},
isViable: function() {

    return !1
},
rewind: function(t) {

    this.logging = !1;
    for (var e = t.length - 1; e  >=  0; e--) switch ((o = t[e])[0]) {

        case "add_list":
        case "shadow":
        break;
        case "change":
        case "remove":
        case "add":
        case "swap":
        s(o[3], this);
        break;
        case "remove_list":
        case "remove_map":
        s(o[4], this);
        break;
        case "put":
        s(o[5], this)
    }
var n = new r.HashMap;
for (e = t.length - 1; e  >=  0; e--) {

    var o;
    switch ((o = t[e])[0]) {

        case "change":
        (i = this.objectMap.get(o[1]).getMemberByName(o[2]))(a(o[3], this));
        break;
        case "shadow":
        break;
        case "add":
        var i = this.objectMap.get(o[1]).getMemberByName(o[2]),
        l = o[3];
        l.$id ? (c = this.objectMap.get(l.$id)) ? n.put(l.$id, c) : c = n.get(l.$id) : (c = this.objectMap.get(l.$idref)) ? n.put(l.$idref, c) : c = n.get(l.$idref), c  ||  console.error("Tried to remove unfound object during undo"), i.remove(c);
        break;
        case "remove":
        i = this.objectMap.get(o[1]).getMemberByName(o[2]);
        var c = a(o[3], this);
        i.add(c);
        break;
        case "swap":
        var u = this.objectMap.get(o[1]).getMemberByName(o[2]),
        h = this.objectMap.get(o[4]).getMemberByName(o[5]);
        (c = (c = o[3]).$id ? this.objectMap.get(c.$id) : this.objectMap.get(c.$idref))  ||  console.error("Tried to swap unfound object during undo"), h.swap(c, u);
        break;
        case "add_list":
        i = this.objectMap.get(o[1]).getMemberByName(o[2]);
        var p = o[3];
        i.remove(p);
        break;
        case "remove_list":
        i = this.objectMap.get(o[1]).getMemberByName(o[2]), p = o[3], i.add(a(o[4], this), p);
        break;
        case "put":
        i = this.objectMap.get(o[1]).getMemberByName(o[2]);
        var d = o[3];
        (c = a(o[5], this)) ? i.put(d, c): i.remove(d);
        break;
        case "remove_map":
        i = this.objectMap.get(o[1]).getMemberByName(o[2]), d = o[3], c = a(o[4], this), i.put(d, c)
    }
}
this.logging = !0
},
play: function(t) {

    this.logging = !1;
    for (var e = t.length - 1; e  >=  0; e--) switch ((n = t[e])[0]) {

        case "shadow":
        case "remove_map":
        break;
        case "remove":
        case "add":
        case "swap":
        case "remove_list":
        s(n[3], this);
        case "change":
        case "add_list":
        case "put":
        s(n[4], this)
    }
for (e = 0; e < t.length; e++) {

    var n;
    switch ((n = t[e])[0]) {

        case "change":
        (o = this.objectMap.get(n[1]).getMemberByName(n[2]))(r = a(n[4], this));
        break;
        case "shadow":
        break;
        case "add":
        var o = this.objectMap.get(n[1]).getMemberByName(n[2]),
        r = a(n[3], this);
        o.add(r);
        break;
        case "remove":
        o = this.objectMap.get(n[1]).getMemberByName(n[2]), (r = (r = n[3]).$id ? this.objectMap.get(r.$id) : this.objectMap.get(r.$idref))  ||  console.error("Tried to remove unfound object during redo"), o.remove(r);
        break;
        case "swap":
        var i = this.objectMap.get(n[1]).getMemberByName(n[2]),
        l = this.objectMap.get(n[4]).getMemberByName(n[5]);
        (r = (r = n[3]).$id ? this.objectMap.get(r.$id) : this.objectMap.get(r.$idref))  ||  console.error("Tried to swat unfound object during redo"), i.swap(r, l);
        break;
        case "add_list":
        o = this.objectMap.get(n[1]).getMemberByName(n[2]);
        var c = n[3];
        if (n[4]  &&  o.isReference()) {

            var u = a(n[4], this);
            o.add(u, c)
        } else o.add(n[4], c);
    break;
    case "remove_list":
    o = this.objectMap.get(n[1]).getMemberByName(n[2]), c = n[3], o.remove(c);
    break;
    case "put":
    o = this.objectMap.get(n[1]).getMemberByName(n[2]);
    var h = n[3];
    r = a(n[4], this), o.put(h, r);
    break;
    case "remove_map":
    o = this.objectMap.get(n[1]).getMemberByName(n[2]), h = n[3], r = o.get(h), o.remove(h)
}
}
this.logging = !0
},
scheduleHeavy: function(t, e, n, o, i) {

    if (this.heavys.contains(t)) var a = this.heavys.get(t);
    else a = new r.HashMap, this.heavys.put(t, a);
    a.put(i, [e, n, o])
},
runHeavies: function(t) {

    for (var e = 0; e < t.length; e++) {

        var n = t[e];
        this.heavys.contains(n)  &&  (this.heavys.get(n).forEach((function(t, e) {

            e[0].apply(e[1], e[2])
        })), this.heavys.remove(n))
}
},
runAllHeavies: function(t) {

    var e = this;
    this.heavys.forEach((function(t, n) {

        e.runHeavies(t)
    })), this.heavys.empty()
},
getVersioned: function(t) {

    return this.objectMap.get(t)
},
findByPath: function(t) {

    if (this.data) return this.data.findByPath(t)
},
uid_counter: 0
};
t.exports.VersionRoot = l
}, function(t, e, n) {

var o = n(26),
r = n(27).GuiEvent,
i = n(27).GuiEvents,
a = n(13).inherit,
s = function(t, e, n) {

    this.recorder = null, this._state = "idle", this.state = function(t) {

        if (void 0   == =  t) return this._state;
        this._state = t
    }, this.viewState = t, t  &&  t(this.state()), e  &&  (this.recorder = e, this.recorder.setStatemachine(this)), this.scope = n  ||  "", this.parent = null, this.appendedSM = new o.HashMap, this.regExpAppends = new o.HashMap, this.stateCollection = new o.HashMap, this.transitionList = new o.HashMap, this.regExpTransitions = new o.HashSet, this.eventActions = new o.HashMap, this.regExpEventActions = new o.HashSet, this.eventQueue = new o.Fifo, this.constructor.guiEvents  &&  i.addEvents(this.constructor.guiEvents), this.DEBUG = !1
};
s.DEBUG = !1, s.CIRCULAR = "_CircularTransition_", t.exports = s, s.State = function(t, e) {

    this.name = e, this.originalName = e, this.originalSM = t, this.outTransitions = new o.HashSet, this.inTransitions = new o.HashSet, this.eventActions = new o.HashSet
}, s.prototype.getStateObj = function(t) {

if (t.constructor  ==  s.State) return t;
var e = this.stateCollection.get(t);
return e  ||  (e = new s.State(this, t), this.addStateObj(e)), e
}, s.prototype.addStateObj = function(t) {

this.stateCollection.put(t.name, t), this.regExpTransitions.forEach((function(e) {

    e.checkState(t)
})), this.regExpEventActions.forEach((function(e) {

e.checkState(t)
})), this.regExpAppends.forEach((function(e, n) {

n.checkState(t)
}))
}, s.prototype.setState = function(t) {

var e = t.constructor  ==  s.State ? t.name : t;
this.state(e), this.viewState  &&  this.viewState(e)
}, s.prototype.state_eq = function(t) {

return t.constructor  ==  s.State  &&  (t = t.name), this.state()  ==  t
}, s.prototype.removeState = function(t) {

var e = null;
t.constructor  ==  s.State ? e = t : this.stateCollection.contains(t)  &&  (e = this.getStateObj(t)), e  &&  (this.stateCollection.removeValue(e), e.outTransitions.forEach((function(t) {

    t.remove()
})), e.inTransitions.forEach((function(t) {

t.remove()
})), e.eventActions.forEach((function(t) {

t.remove()
})), this.parent  &&  this.parent.removeState(e))
}, (s.Transition = function(t, e, n, o, r, i, a) {

var l = this;
if (this.originalSM = t, this.from = t.getStateObj(e), this.from.outTransitions.add(this), this.to = n  ==  s.CIRCULAR ? this.from : t.getStateObj(n), this.to.inTransitions.add(this), this.condition = o, this.scope = null  !=  a ? a : this.originalSM.scope, this.actions = r  &&  r.constructor  ==  Array ? r : [r], this.originalSM.viewState) {

    var c = this.to.originalName;
    this.actions.push((function() {

        l.originalSM.viewState(c)
    }))
}
this.id = "", i  &&  (console.assert(!t.transitionList.contains(i), "'" + i + "' transition already exist in stateMachine"), this.id = i, t.transitionList.put(i, this))
}).prototype.addActionBefore = function(t) {

t  &&  this.actions.unshift(t)
}, s.Transition.prototype.addActionAfter = function(t) {

t  &&  this.actions.push(t)
}, s.Transition.prototype.isActive = function(t) {

return t.scope().match(this.scope.substring(0, t.scope().length))  &&  this.condition(t)
}, s.Transition.prototype.execute = function(t) {

for (var e in this.actions) {

    var n = this.actions[e];
    n  &&  n(t)
}
}, s.Transition.prototype.remove = function() {

this.to  &&  this.to.inTransitions.remove(this), this.to = null, this.from  &&  this.from.outTransitions.remove(this), this.from = null
}, s.Transition.prototype.reMap = function(t, e) {

t  &&  t  !=  this.from  &&  (this.from = t, t.outTransitions.add(this)), e  &&  e  !=  this.to  &&  (this.to = e, e.inTransitions.add(this))
}, s.prototype.getTransition = function(t) {

return this.transitionList.get(t)
}, (s.RegExpTransition = function(t, e, n, r, i, a, s) {

var l = this;
this.originalSM = t, this.regex = e, this.to = n, this.condition = r, this.scope = s, this.action = i, this.id = a, this.nr = 0, this.addedTransitions = new o.HashSet, this.originalSM.regExpTransitions.add(this), t.stateCollection.forEach((function(t, e) {

    l.checkState(e)
}))
}).prototype.checkState = function(t) {

if (t.name.match(this.regex)) {

    var e = new s.Transition(this.originalSM, t, this.to, this.condition, this.action, this.id ? this.id + this.nr++ : null, this.scope);
    this.addedTransitions.add(e)
}
}, s.RegExpTransition.prototype.remove = function() {

this.addedTransitions.forEach((function(t) {

    t.remove()
})), this.addedTransitions.removeAll(), this.originalSM.regExpTransitions.remove(this)
}, s.RegExpTransition.prototype.addActionBefore = function(t) {

this.addedTransitions.forEach((function(e) {

    e.addActionBefore(t)
}))
}, s.RegExpTransition.prototype.addActionAfter = function(t) {

this.addedTransitions.forEach((function(e) {

    e.addActionAfter(t)
}))
}, s.prototype.addTransition = function(t, e, n, o, r, i) {

if (console.assert(!this.parent, "This statemachine is already merged: unable to add transition"), t.constructor  ==  RegExp) var a = new s.RegExpTransition(this, t, e, n, o, r, i);
else a = new s.Transition(this, t, e, n, o, r, i);
return a
}, s.prototype.removeTransition = function(t) {

if (t.constructor  ==  s.Transition) transitionToRemove = t.remove();
else {

    var e = this.transitionList.get(t);
    e  &&  e.remove()
}
t.id  &&  this.transitionList.remove(t.id)
}, (s.EventAction = function(t, e, n, o, r, i) {

this.originalSM = t, this.from = t.getStateObj(e), this.from.eventActions.add(this), this.condition = n, this.scope = null  !=  i ? i : this.originalSM.scope, this.actions = o  &&  o.constructor  ==  Array ? o : [o], this.id = "", r  &&  (console.assert(!t.eventActions.contains(r), "'" + r + "' eventAction already exist in stateMachine"), this.id = r, t.eventActions.put(r, this))
}).prototype = a(s.Transition.prototype), s.EventAction.prototype.constructor = s.EventAction, s.EventAction.prototype.remove = function() {

this.from  &&  this.from.eventActions.remove(this), this.from = null
}, s.EventAction.prototype.reMap = function(t) {

t  &&  t  !=  this.from  &&  (this.from = t, t.eventActions.add(this))
}, s.prototype.getEventAction = function(t) {

return this.eventActions.get(t)
}, (s.RegExpEventAction = function(t, e, n, r, i, a) {

var s = this;
this.originalSM = t, this.regex = e, this.condition = n, this.scope = a, this.action = r, this.id = i, this.nr = 0, this.addedEventActions = new o.HashSet, this.originalSM.regExpEventActions.add(this), t.stateCollection.forEach((function(t, e) {

    s.checkState(e)
}))
}).prototype.checkState = function(t) {

if (t.name.match(this.regex)) {

    var e = new s.EventAction(this.originalSM, t, this.condition, this.action, this.id ? this.id + this.nr++ : null, this.scope);
    this.addedEventActions.add(e)
}
}, s.RegExpEventAction.prototype.remove = function() {

this.addedEventActions.forEach((function(t) {

    t.remove()
})), this.addedEventActions.removeAll(), this.originalSM.regExpEventActions.remove(this)
}, s.RegExpEventAction.prototype.addActionBefore = function(t) {

this.addedEventActions.forEach((function(e) {

    e.addActionBefore(t)
}))
}, s.RegExpEventAction.prototype.addActionAfter = function(t) {

this.addedEventActions.forEach((function(e) {

    e.addActionAfter(t)
}))
}, s.prototype.addEventAction = function(t, e, n, o, r) {

if (console.assert(!this.parent, "This statemachine is already merged: unable to add EventAction"), t.constructor  ==  RegExp) var i = new s.RegExpEventAction(this, t, e, n, o, r);
else i = new s.EventAction(this, t, e, n, o, r);
return i
}, s.prototype.removeEventAction = function(t) {

if (t.constructor  ==  s.EventAction) eventActionToRemove = t.remove();
else {

    var e = this.eventActions.get(t);
    e  &&  e.remove()
}
t.id  &&  this.eventActions.remove(t.id)
}, s.prototype.append = function(t, e, n, o, r, i, a) {

var l = this;
if (n.constructor  !=  RegExp) {

    console.assert(!e.parent, "This statemachine is already merged: unable to merge again"), console.assert(!this.appendedSM.contains(t), "There is already a substatemachine appended with key '" + t + "'"), a  ||  (a = "idle");
    var c = e.getStateObj(a),
    u = this.getStateObj(n),
    h = r  ==  s.CIRCULAR ? u : this.getStateObj(r);
    e.parent = this, e.mergeState = c, this.appendedSM.put(t, e), e.stateCollection.forEach((function(e, n) {

        n  !=  c  &&  (n.name = t + " - " + n.name, l.addStateObj(n))
    })), c.outTransitions.forEach((function(t) {

    t.addActionBefore(o), t.reMap(u, null)
})), c.inTransitions.forEach((function(t) {

t.addActionAfter(i), t.reMap(null, h)
})), c.eventActions.forEach((function(t) {

t.addActionBefore(o), t.reMap(u)
}))
} else {

console.assert("function"  ==  typeof e, "RegExp append expects a statemachine creator function instead of a statemachine instance!");
var p = new s.RegExpAppend(this, t, e, n, o, r, i, a);
this.regExpAppends.put(t, p)
}
}, s.prototype.removeSubSM = function(t) {

var e = this,
n = this.appendedSM.get(t);
if (n) {

    var o = n.mergeState;
    n.stateCollection.forEach((function(t, n) {

        n  !=  o  &&  e.removeState(n)
    })), o.outTransitions.forEach((function(t) {

    t.remove()
})), o.inTransitions.forEach((function(t) {

t.remove()
})), o.eventActions.forEach((function(t) {

t.remove()
})), this.appendedSM.remove(t), n.parent = null
}
var r = this.regExpAppends.get(t);
r  &&  (r.remove(), this.regExpAppends.remove(t))
}, (s.RegExpAppend = function(t, e, n, o, r, i, a, s) {

var l = this;
this.originalSM = t, this.key = e, this.statemachineCreator = n, this.enterRegExp = o, this.enter_func = r, this.exit = i, this.exit_func = a, this.merge = s, this.nr = 0, t.stateCollection.copy().forEach((function(t, e) {

    l.checkState(e)
}))
}).prototype.checkState = function(t) {

t.name.match(this.enterRegExp)  &&  t.originalSM  !=  this.newSubSM  &&  (this.newSubSM = this.statemachineCreator(), this.originalSM.append("_" + this.key + "_" + this.nr++, this.newSubSM, t, this.enter_func, this.exit, this.exit_func, this.merge))
}, s.RegExpAppend.prototype.remove = function() {

for (var t = 0; t < this.nr; t++) this.originalSM.removeSubSM("_" + this.key + "_" + t)
}, s.prototype.handle = function(t) {

var e = t.constructor  ==  r ? t : new r(t);
if (this.recorder  &&  this.recorder.record(e, this.editor), !this.recorder  ||  !this.recorder.playing) {

    if (this.parent) this.parent.handle(e);
    else if (this.eventQueue.enqueue(e), !this.busy) {

        for (this.busy = !0; this.eventQueue.length > 0;) e = this.eventQueue.dequeue(), this.handleTransition(e);
        this.busy = !1
    }
return !1
}
}, s.prototype.logError = function(t, e) {

throw e
}, s.prototype.handleTransition = function(t) {

var e = this.stateCollection.get(this.state());
if (e) {

    var n = [];
    e.eventActions.forEach((function(e) {

        e.isActive(t)  &&  n.push(e)
    }));
var o = [];
e.outTransitions.forEach((function(e) {

    e.isActive(t)  &&  o.push(e)
})), console.assert(o.length  <=  1, "More than 1 active transition!!!!");
try {

    for (var r in n) n[r].execute(t);
    1  ==  o.length  &&  (o[0].execute(t), this.setState(o[0].to)), 0  ==  o.length  &&  0  ==  n.length  ||  this.afterHandle(t)
} catch (t) {

this.logError("StateMachine Error", t);
try {

    this.root.cancelRec()
} catch (t) {

this.logError("StateMachine CancelRec Error", t)
}
if (s.DEBUG  ||  this.DEBUG) throw t
}
if (0  !=  o.length  &&  (o.length > 1  ||  s.DEBUG  ||  o[0].originalSM.DEBUG)) {

    if (this.prevTransition  &&  o[0]  ==  this.prevTransition[0]  &&  o[1]  ==  this.prevTransition[1]);
    else {

        for (r = 0; r < o.length; r++) t.type().name  ||  t.type(), o[r].from.name, o[r].to.name, o[r].id;
        for (r = 0; r < n.length; r++) t.type().name  ||  t.type(), n[r].from.name, n[r].id
    }
this.prevTransition = o
}
}
}, s.prototype.afterHandle = function(t) {
}, s.prototype.defineGuiEvents = function(t) {

for (var e in t) i[e] = t[e]
}, s.prototype.createJSON = function() {

var t = {

    nodes: {
    },
links: []
};
return this.stateCollection.forEach((function(e, n) {

    var o = e.split(" - "),
    r = o[o.length - 1];
    t.nodes[e] = {

        name: r,
        group: o.length
    }, n.outTransitions.forEach((function(e) {

    t.links.push({

        source: e.from.name,
        target: e.to.name,
        value: e.id
    })
})), n.eventActions.forEach((function(e) {

t.links.push({

    source: e.from.name,
    value: e.id
})
}))
})), JSON.stringify(t)
}
}, function(t, e, n) {

var o = n(9).Versioned,
r = n(13).extend;
t.exports.extendInteractionModel = function(t, e) {

    function n(t) {

        return function() {

            return this.data[t].apply(this.data, arguments)
        }
}
for (var o in e.prototype) "function"  !=  typeof e.prototype[o]  ||  e.prototype[o].isExtendedFunction  ||  e.prototype[o]  ==  e.prototype.constructor  ||  e.prototype[o]  ==  e.prototype.initialize  ||  (t.prototype[o] = n(o), t.prototype[o].isExtendedFunction = !0)
};
// Class: i
var i = function(t, e) {

    this.root = t, this.data = e, this.makeVersioned(t), console.assert(null  !=  e), this.infocus = this.value("infocus", !1, !1, !0), this.selected = this.value("interactionSelected", !1, !1, !0)
};
r(i, o), t.exports.AbstractInteractionModel = i, i.prototype.getViableElement = function() {

    if (this.data) {

        var t = this.data.getViableElement();
        return t ? {

            element: t.element,
            path: t.path.concat(["__interactionModel"])
        } : null
}
return null
}, i.prototype.initialize = function() {
}, i.prototype.setSelected = function(t) {

this.selected(t)
}, i.prototype.setFocus = function(t) {

this.infocus(t)
}
}, function(t, e, n) {

var o = n(9).Versioned,
r = n(68),
i = n(13).extend,
a = function(t) {

    this.root = t, this.makeVersioned(t), this.makeTreeNode(), this.submodel = this.map("submodel", !0, !0), this.children = this.submodel, this.scope = this.value("scope", "", !1, !0)
};
i(a, o), i(a, r), t.exports = a
}, function(t, e, n) {

var o = n(26),
r = {

    makeTreeNode: function(t) {

        this._parent = null, this.children = new o.HashMap
    },
findUpstream: function(t) {

    if (console.assert(null  !=  t), this.parent()) {

        switch (typeof t) {

            case "string":
            if (this.children.contains(t)) return this.children.get(t);
            break;
            case "function":
            if (this.parent() instanceof t  ||  this.parent().constructor  ==  t) return this.parent()
        }
    return this.parent().findUpstream(t)
}
},
findDownstream: function(t, e) {

    var n = e  ||  [];
    return this.children.forEach((function(e, o) {

        switch (typeof t) {

            case "string":
            e  ==  t  &&  n.push(o);
            case "function":
            (o instanceof t  ||  o.constructor  ==  t)  &&  n.push(o)
        }
    o.findDownstream(t, n)
})), n
},
parent: function(t) {

    if (!t) return this._parent;
    this._parent = t
}
};
t.exports = r
}, function(t, e) {

// Class: n
var n = function() {

    this.names = {
    }
};
t.exports.NameManager = n, n.prototype.getName = function(t, e) {

    var n;
    if (this.names[t]  ||  (this.names[t] = []), e)
    if (this.names[t][e])
    if ($.isNumeric(e)) {

        for (var o = parseInt(e); this.names[t][o];) o++;
        n = o
    } else {

    for (o = 1; this.names[t][e + o];) o++;
    n = e + o
}
else n = e;
else {

    for (o = 1; this.names[t][o];) o++;
    n = o
}
return this.registerName(t, n.toString(10)), n.toString()
}, n.prototype.registerName = function(t, e) {

"LABEL"  !=  t  &&  "LABELNO"  !=  t  &&  (this.names[t]  ||  (this.names[t] = []), this.names[t][e] = !0)
}, n.prototype.removeName = function(t, e) {

"LABEL"  !=  t  &&  "LABELNO"  !=  t  &&  this.names[t]  &&  this.names[t][e]  &&  delete this.names[t][e]
}, n.prototype.empty = function() {

this.names = {
}
}, n.prototype.getState = function() {

return JSON.parse(JSON.stringify(this.names))
}, n.prototype.setState = function(t) {

this.names = t
};
// Class: o
var o = function() {

    this.ids = [], this.lastid = 0
};
o.prototype.getId = function() {

    return this.lastid++, this.ids.push(this.lastid), this.lastid
}, o.prototype.registerId = function(t) {

return -1  ==  this.ids.indexOf(t)  &&  (this.ids.push(t), t > this.lastid  &&  (this.lastid = t), !0)
}
}, function(t, e, n) {

"use strict";
THREE = n(28), n(11).instance, n(45);
var o = n(3),
r = (n(11), n(71)),
i = n(72),
a = function(t, e) {

    this.sketchModelData = t, this.contentDoc = e, this._faceMode = !0, this._materialMode = !1, this._notAttachedColor = c.notAttaced
};
a.prototype.constructor = a;
var s, l, c = {

    CONTENT_MODEL_TRANSPARENT_GROUPS: ["shadow", "transparent", "glass", "cutout", "plant"],
    CONTENT_MODEL_SHADOW_GROUP: "shadow",
    CONTENT_MODEL_HIDDEN_GROUPS: ["env", "mask"],
    CONTENT_PRELOADED_BOX_COLOR: 13816530,
    CONTENT_PRELOADED_BOX_OPACITY: .85,
    CONTENT_PRELOADED_FAILED_BOX_COLOR: 13816530,
    CONTENT_PRELOADED_FAILED_BOX_OPACITY: .9,
    planeDefault: 13684944,
    planeSelected: 9748703,
    planeHovered: 12571108,
    notAttaced: 16767673
},
u = function(t, e) {

    return Math.abs(t) < e
};
a.prototype.getEntity = function() {

    return this.contentDoc.getEntity()
}, a.prototype.getContentDoc = function() {

return this.contentDoc
}, a.prototype.updateVisibility = function() {

var t = this,
e = !0;
!1   == =  this.getContentDoc().customData.visible  &&  (e = !1), this.node  &&  this.node.traverse((function(n) {

    n.visible = e, n  &&  n.visible  &&  n.wireFrameMesh  &&  (t._materialMode ? n.remove(n.wireFrameMesh) : n.add(n.wireFrameMesh))
}))
}, a.prototype.setDisplayMode = function(t) {

this._faceMode = t.showFace, this._materialMode = t.showMaterial, this.updateMatrial(), this.updateVisibility()
}, a.prototype._applyModel = function(t) {

var e = this.meshes = this._sortModelMeshes(t),
n = this.getEntity(),
o = this._getMeshesBounding(e),
r = o.getSize(),
i = !!e.bakedShadowMesh;
this._hasShadow = i;
var a = 1,
s = 1,
l = 1;
u(r.y)  ||  (l = n.ZLength / r.y), u(r.x)  ||  (a = n.XLength / r.x), u(r.z)  ||  (s = n.YLength / r.z);
var c = o.getCenter().multiplyScalar(-1),
h = new THREE.Matrix4;
this.contentDoc.isBackgroundObject  ||  h.makeTranslation(c.x * a, c.y * l, c.z * s);
var p = (new THREE.Matrix4).makeScale(a, l, s);
h.multiply(p), e.all.forEach((function(t) {

    var e = t.geometry;
    if (void 0   == =  e.appliedMatrix  &&  (e.applyMatrix(h), e.boundingBox instanceof THREE.Box3  &&  e.computeBoundingBox(), e.appliedMatrix = !0), t.selectable = !0, t.priority = 1, this.contentDoc.isBackgroundObject) {

        var n = new THREE.EdgesGeometry(t.geometry),
        o = new THREE.LineBasicMaterial({

            color: 10526880,
            linewidth: 1
        }),
    r = new THREE.LineSegments(n, o);
    this._materialMode  ||  t.add(r), t.wireFrameMesh = r
}
}), this), e.hidden.forEach((function(e) {

t.remove(e)
}), this), i  &&  t.remove(e.bakedShadowMesh), this._modelNode = t, o.translate(c), this._preLoadBox  &&  this.node.remove(this._preLoadBox), this.node.add(this._modelNode), this.updateInfo()
}, a.prototype.getSelectMesh = function() {

return this.meshes  &&  this.meshes.all  &&  this.meshes.all.length ? this.meshes.all[0] : this._preLoadBox ? this._preLoadBox : void 0
}, a.prototype.setModelData = function(t, e) {

this.sketchModelData = t, this.contentDoc = e, this.updateInfo()
}, a.prototype.updateInfo = function() {

if (this.node) {

    this.node.sketchModelData = this.sketchModelData, this.node.contentDisplay = this;
    var t = this;
    this.node.traverse((function(e) {

        e.sketchModelData = t.sketchModelData, e.contentDisplay = t
    }))
}
}, a.prototype.update = function() {

this.node  ||  (this._createPreloadedBox(), this.node.selectable = !0, this._load(), this.updateInfo());
var t = this.getContentDoc();
this.setMatrix(t.getModelToViewMatrix()), this.updateMatrial()
}, a.prototype.setMatrix = function(t) {

var e = this.node;
e.matrix.copy(t), e.matrix.decompose(e.position, e.quaternion, e.scale), e.updateMatrixWorld(!0), this.boundingBox  &&  this.boundingBox.applyMatrix4(t)
}, a.prototype._applyMaterialAll = function(t) {

this._modelNode  &&  this._modelNode.traverse((function(e) {

    e instanceof THREE.Mesh  &&  (e.material = t)
}))
}, a.prototype._createHighlightFaceMesh = function(t) {

this._modelNode  &&  this._modelNode.children.forEach((function(e) {

    var n;
    e instanceof THREE.Mesh  &&  ((n = e.highlight) ? n.material  ! ==   t  &&  (n.material = t) : (t.transparent = !0, t.opacity = .6, (n = new THREE.Mesh(e.geometry, t)).renderOrder = e.renderOrder + 1, e.highlight = n, e.add(n)))
}))
}, a.prototype._removeHighlightFaceMesh = function() {

this._modelNode  &&  this._modelNode.children.forEach((function(t) {

    t.remove(t.highlight), t.highlight = null
}))
}, a.prototype._applyDefaultMaterial = function() {

this._applyMaterialAll(this._getPreLoadingFailedMaterial())
}, a.prototype.updateMatrial = function() {

var t = this._status,
e = this.getContentDoc();
this._materialMode ? e.isShowAsPreview() ? (this._removeHighlightFaceMesh(), this._applyMaterialAll(this._getPreviewMaterial())) : (this._applyTexture(), "Selected"   == =  t  ||  "Hovered"   == =  t  ||  this._removeHighlightFaceMesh()) : this._faceMode ? (this._removeHighlightFaceMesh(), e.isShowAsPreview() ? this._applyMaterialAll(this._getPreviewMaterial()) : "Selected"   == =  t  ||  "Hovered"   == =  t  ||  (e.isAttached() ? this._applyMaterialAll(this._getPreLoadingFailedMaterial()) : this._applyMaterialAll(this._getNotAttachedMaterial()))) : (this._removeHighlightFaceMesh(), this._applyMaterialAll(this._getWirframeMaterial()))
}, a.prototype.setNotAttachedColor = function(t) {

this._notAttachedColor = t
}, a.prototype._updateHightlightBox = function() {

if (!this._selectedMaterial) {

    var t = new THREE.LineMaterial({

        color: 1931708,
        linewidth: 1.5,
        resolution: new THREE.Vector2(window.innerWidth, window.innerHeight)
    });
this._selectedMaterial = t
}
if (!this._hoverdMaterial) {

    var e = new THREE.LineMaterial({

        color: 1931708,
        linewidth: 1.5,
        resolution: new THREE.Vector2(window.innerWidth, window.innerHeight)
    });
this._hoverdMaterial = e
}
var n = this.node,
r = (this.getContentDoc(), this.highlightBox);
if (!r) {

    var i = this.getEntity(),
    a = i.XLength,
    s = i.YLength,
    l = i.ZLength,
    c = new THREE.Box3;
    c.setFromCenterAndSize(new THREE.Vector3(0, 0, 0), new THREE.Vector3(a, l, s)), (r = o.createDashedBoxMesh(c, {

        blodLine: !0
    })).selectable = !1, this.highlightBox = r
}
if (r) {

    var u = this._status;
    "Hovered"   == =  u ? r.material = this._hoverdMaterial : "Selected"   == =  u  &&  (r.material = this._selectedMaterial), "Hovered"   == =  u  ||  "Selected"   == =  u ? r.parent  ||  n.add(r) : n.remove(r)
}
}, a.prototype.highlight = function(t) {

this._status = t, this._updateHightlightBox(), this.updateMatrial()
}, a.prototype._loadModel = function() {

var t = this.getEntity(),
e = t.model3d;
return e ? (e = e.replace("model-fc.obj", "model-fc.gz"), ResourceManager.getInstance().load(e, "contentmodel", {

    key: t.variationId
}).then(function(t) {

this._applyModel(t), this.updateMatrial(), this.contentDoc.isBackgroundObject  &&  !this.contentDoc.isTerminateRemoved()  &&  (this.contentDoc.isLoading = !1, i.instance.modelLoaded(!0, this.node.uuid))
}.bind(this)).catch(function() {

if (this.contentDoc.isBackgroundObject  &&  !this.contentDoc.isTerminateRemoved()  &&  i.instance.modelLoaded(!1, this.node.uuid), this._modelNode) {

    var t = this._getPreLoadingFailedMaterial();
    this._modelNode.traverse((function(e) {

        e instanceof THREE.Mesh  &&  (e.material = t)
    }))
}
}.bind(this))) : (this._preLoadBox  &&  this.node.remove(this._preLoadBox), void(this.contentDoc.isBackgroundObject  &&  !this.contentDoc.isTerminateRemoved()  &&  i.instance.modelLoaded(!0, this.node.uuid)))
}, a.prototype.GradientPhongMaterial = function() {

return new THREE.MeshPhongMaterial({

    color: c.CONTENT_PRELOADED_BOX_COLOR,
    opacity: c.CONTENT_PRELOADED_BOX_OPACITY,
    transparent: !0
})
}, a.prototype.getUnitBoxGeometry = function() {

return s  ||  (s = new THREE.BoxGeometry(1, 1, 1)), s
}, a.prototype._getPreLoadingFailedMaterial = function() {

return l  ||  (l = new THREE.MeshPhongMaterial({

    color: c.planeDefault,
    opacity: c.CONTENT_PRELOADED_FAILED_BOX_OPACITY,
    transparent: !0,
    side: THREE.DoubleSide
})), l
}, a.prototype._getHoveMaterial = function() {

var t;
return function() {

    return t  ||  (t = new THREE.MeshPhongMaterial({

        color: c.planeHovered,
        opacity: c.CONTENT_PRELOADED_FAILED_BOX_OPACITY,
        transparent: !0,
        side: THREE.DoubleSide
    })), t
}
}(), a.prototype._getSelectedMaterial = function() {

var t;
return function() {

    return t  ||  (t = new THREE.MeshPhongMaterial({

        color: c.planeSelected,
        opacity: c.CONTENT_PRELOADED_FAILED_BOX_OPACITY,
        transparent: !0,
        side: THREE.DoubleSide
    })), t
}
}(), a.prototype._getPreviewMaterial = function() {

var t;
return function() {

    return t  ||  (t = new THREE.MeshPhongMaterial({

        color: 14853961,
        opacity: c.CONTENT_PRELOADED_FAILED_BOX_OPACITY,
        transparent: !0,
        side: THREE.DoubleSide
    })), t
}
}(), a.prototype._getNotAttachedMaterial = function() {

var t;
return function() {

    return t  ||  (t = new THREE.MeshPhongMaterial({

        color: this._notAttachedColor,
        opacity: 1,
        transparent: !1,
        side: THREE.DoubleSide
    })), t
}
}(), a.prototype._getWirframeMaterial = function() {

var t;
return function() {

    return t  ||  (t = new THREE.MeshBasicMaterial({

        color: 9474192,
        wireframe: !0,
        transparent: !0
    })), t
}
}(), a.prototype._createPreloadedBox = function() {

if (!this.node) {

    var t = this.getEntity(),
    e = new THREE.Object3D,
    n = this.GradientPhongMaterial(this.context),
    o = t.XLength,
    r = t.YLength,
    i = t.ZLength,
    a = this.getUnitBoxGeometry();
    a.computeBoundingBox(), this.boundingBox = a.boundingBox.clone();
    var s = new THREE.Mesh(a, n);
    s.scale.set(o, i, r), this.contentDoc.isBackgroundObject  &&  (s.position.y = .5 * i);
    var l = new THREE.Matrix4;
    l.compose(s.position, new THREE.Quaternion, s.scale), this.boundingBox.applyMatrix4(l), e.add(s), s.selectable = !1, this._preLoadBox = s, this.node = e
}
}, a.prototype._load = function() {

"undefined"  ==  typeof Image  &&  "undefined"  ==  typeof XMLHttpRequest  ||  (this._loadModel(), this._loadTexture(), this._applyDefaultMaterial())
}, a.prototype._isEncryptedTextureUrl = function(t) {

return t.includes("-fc.png")
}, a.prototype._loadTexture = function() {

var t = this.getEntity(),
e = t.modelTexture;
if (!e) return Promise.reject("missing textureUrl");
e = e.replace("model-i.png", "model-fc.png");
var n = this._isEncryptedTextureUrl(e);
return t.variationId, ResourceManager.getInstance().load(e, "contenttexture").then(function(t) {

    this._texture  &&  this._texture.xRelease(), this._texture = t, this._isTextureEncrypted = n, this.updateMatrial()
}.bind(this)).catch(function(t) {
}.bind(this))
}, a.prototype._getPreLoadingFailedMaterial = function() {

var t;
return function() {

    return t  ||  (t = new THREE.MeshPhongMaterial({

        color: c.CONTENT_PRELOADED_FAILED_BOX_COLOR,
        opacity: c.CONTENT_PRELOADED_FAILED_BOX_OPACITY,
        transparent: !0,
        side: THREE.DoubleSide
    })), t
}
}(), a.prototype._applyTexture = function() {

if (this._texture  &&  this.meshes  &&  this._modelNode  &&  this._materialMode) {

    var t = this.meshes,
    e = this._texture;
    t.all.forEach((function(t) {

        t.material = this._createMaterial(t.material.side, e)
    }), this), t.transparent.forEach((function(t) {

    t.material.transparent = !0
}), this)
}
}, a.prototype._createMaterial = function(t, e) {

var n;
return this._isTextureEncrypted ? ((n = r()).map = e, n.uniforms.map.value = e) : (n = new THREE.MeshLambertMaterial).map = e, n.side = t, n
}, a.prototype._getMeshesBounding = function(t) {

var e = new THREE.Box3;
return t.all.filter((function(e) {

    return e  ! ==   t.bakedShadowMesh  &&  !t.hidden.includes(e)
})).forEach((function(t) {

t.geometry.computeBoundingBox();
var n = t.geometry.boundingBox;
e.expandByPoint(n.min), e.expandByPoint(n.max)
})), e
}, a.prototype._sortModelMeshes = function(t) {

var e, n = [],
o = [],
r = [];
return t.traverse((function(t) {

    if (t instanceof THREE.Mesh) {

        n.push(t);
        var i = t.name.toLowerCase();
        i   == =  c.CONTENT_MODEL_SHADOW_GROUP  &&  (e = t), c.CONTENT_MODEL_HIDDEN_GROUPS.forEach((function(e) {

            o.includes(t)  ||  i   == =  e  &&  o.push(t)
        })), c.CONTENT_MODEL_TRANSPARENT_GROUPS.forEach((function(e) {

        r.includes(t)  ||  i.includes(e)  &&  r.push(t)
    }))
}
})), {

bakedShadowMesh: e,
transparent: r,
hidden: o,
all: n
}
}, t.exports = a
}, function(t, e, n) {

"use strict";
// Class: o
var o = function() {

    ["#ifdef USE_MAP", "vec4 texelColor = texture2D( map, vUv );
        ", "texelColor.brg = texelColor.rgb;
        ", "texelColor.r = 1.0 - texelColor.r;
        ", "texelColor.g = 1.0 - texelColor.g;
        ", "texelColor.b = 1.0 - texelColor.b;
        ", "texelColor.xyz = inputToLinear( texelColor.xyz );
        ", "diffuseColor  *=  texelColor;
        ", "#endif"].join("\n");
    var t = null,
    e = null;
    return function() {

        t  ||  (t = THREE.ShaderLib.lambert, e = ["uniform vec3 diffuse;", "uniform vec3 emissive;", "uniform float opacity;", "varying vec3 vLightFront;", "#ifdef DOUBLE_SIDED", " varying vec3 vLightBack;", "#endif", "#include <common>", "#include <packing>", "#include <dithering_pars_fragment>", "#include <color_pars_fragment>", "#include <uv_pars_fragment>", "#include <uv2_pars_fragment>", "#include <map_pars_fragment>", "#include <alphamap_pars_fragment>", "#include <aomap_pars_fragment>", "#include <lightmap_pars_fragment>", "#include <emissivemap_pars_fragment>", "#include <envmap_pars_fragment>", "#include <bsdfs>", "#include <lights_pars>", "#include <fog_pars_fragment>", "#include <shadowmap_pars_fragment>", "#include <shadowmask_pars_fragment>", "#include <specularmap_pars_fragment>", "#include <logdepthbuf_pars_fragment>", "#include <clipping_planes_pars_fragment>", "varying highp vec3 vWorldPosition;", "vec3 inputToLinear( in vec3 a ) {
                ", "\t#ifdef GAMMA_INPUT", "return pow( a, vec3( float( GAMMA_FACTOR ) ) );
                ", "#else", "return a;
                ", "#endif", "
            }", "void main() {
            ", " #include <clipping_planes_fragment>", " vec4 diffuseColor = vec4( diffuse, opacity );
            ", " ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
            ", " vec3 totalEmissiveRadiance = emissive;
            ", " #include <logdepthbuf_fragment>", "#ifdef USE_MAP", "vec4 texelColor = texture2D( map, vUv );
            ", "texelColor.brg = texelColor.rgb;
            ", "texelColor.r = 1.0 - texelColor.r;
            ", "texelColor.g = 1.0 - texelColor.g;
            ", "texelColor.b = 1.0 - texelColor.b;
            ", "texelColor.xyz = inputToLinear( texelColor.xyz );
            ", "diffuseColor  *=  texelColor;
            ", "#endif", " #include <color_fragment>", " #include <alphamap_fragment>", " #include <alphatest_fragment>", " #include <specularmap_fragment>", " #include <emissivemap_fragment>", " reflectedLight.indirectDiffuse = getAmbientLightIrradiance( ambientLightColor );
            ", " #include <lightmap_fragment>", " reflectedLight.indirectDiffuse  *=  BRDF_Diffuse_Lambert( diffuseColor.rgb );
            ", " #ifdef DOUBLE_SIDED", " reflectedLight.directDiffuse = ( gl_FrontFacing ) ? vLightFront : vLightBack;
            ", " #else", " reflectedLight.directDiffuse = vLightFront;
            ", " #endif", " reflectedLight.directDiffuse  *=  BRDF_Diffuse_Lambert( diffuseColor.rgb ) * getShadowMask();
            ", " #include <aomap_fragment>", " vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
            ", " #include <envmap_fragment>", " gl_FragColor = vec4( outgoingLight, diffuseColor.a );
            ", " #include <tonemapping_fragment>", " #include <encodings_fragment>", " #include <fog_fragment>", " #include <premultiplied_alpha_fragment>", " #include <dithering_fragment>", "
        }"].join("\n"));
var n = THREE.UniformsUtils.clone(t.uniforms);
return new THREE.ShaderMaterial({

    uniforms: n,
    vertexShader: t.vertexShader,
    fragmentShader: e,
    lights: !0,
    fog: !0
})
}
}();
t.exports = o
}, function(t, e, n) {

"use strict";
var o = n(40),
r = function() {

    this.totalCount = 0, this.loadedCount = 0, this.failedCount = 0, this.loadedIdMap = {
    }, this.loading = !1
};
r.prototype.startLoading = function(t) {

    this.totalCount = t, this.loadedCount = 0, this.loadedIdMap = {
    }, this.failedCount = 0, t > 0  &&  (this.loading = !0, o.postMessage({

    name: "modeling",
    action: "startLoadingContents",
    data: {
    }
}))
}, r.prototype.modelLoaded = function(t, e) {

if (!this.loadedIdMap[e]  &&  (t ? this.loadedCount++ : this.failedCount++, this.loadedIdMap[e] = !0, this.loadedCount + this.failedCount  ==  this.totalCount  &&  this.loading)) {

    var n = {

        name: "modeling",
        action: "endLoadingContents",
        data: {

            succeed: 0  ==  this.failedCount
        }
};
o.postMessage(n), this.loading = !1
}
}, r.prototype.terminate = function() {

o.postMessage({

    name: "modeling",
    action: "ternimateLoadingContents",
    data: {
    }
}), this.loading = !1
}, r.instance = new r, t.exports = r
}, function(t, e, n) {

t.exports = n(74)
}, function(t, e, n) {

"use strict";
var o = n(75),
r = n(0),
i = n(33),
a = n(52),
s = n(8),
l = n(115),
c = n(24),
u = n(14),
h = n(38),
p = n(29),
d = (n(30), n(31)),
f = n(42),
m = n(36),
g = n(37),
v = (n(116), n(12)),
y = (n(39), n(10)),
b = n(21),
x = n(51),
w = n(34),
P = n(2),
E = n(19),
S = n(4),
D = n(1),
k = n(15),
M = n(118),
C = (n(119), n(50)),
I = n(3),
N = n(22),
T = {

    GeLib: M,
    Version: .2
};
t.exports = T;
var R = {

    addFaceByPathData: function(t, e) {

        var n = e.paths;
        if (n) {

            if (e.arcInfo) {

                var o = [];
                e.customData = e.customData  ||  {
                };
            for (var i = 0; i < n.length; ++i) {

                var a = n[i],
                l = 0  ==  i,
                c = r.getDiscretedPathsByArcInfo(t, a, e.plane, e.arcInfo, l);
                o.push(c.discretedPath), e.smoothDatas ? e.smoothDatas = e.smoothDatas.concat(c.smoothDatas) : e.smoothDatas = c.smoothDatas
            }
        n = o
    }
var u = e.targetNormal  ||  e.plane.normal;
u  &&  (u = s.toTHREEVector3(u), e.plane.normal = u), n = n.map((function(t) {

    return t.map((function(t) {

        return s.toTHREEVector3(t)
    }))
}));
var h = new v(s.toTHREEVector3(e.xRay), e.plane, n, u, e.customData),
p = t.addFaceData(h, void 0, e.planeOption);
return T.markSmoothSegment(t, p, e.smoothDatas), {

    polyPlane: p,
    paths: n
}
}
},
cachedWebCADSketchDocumentMap: {
},
clearCacheInterval: 3e5,
getSketchDocumentByJSON: function(t) {

    if (t  &&  t.cachedID  &&  R.cachedWebCADSketchDocumentMap[t.cachedID]) return R.cachedWebCADSketchDocumentMap[t.cachedID];
    if (t) {

        var e = new p(t.docId),
        n = t.apiVersion  ||  0;
        return e.fromJSON(t, {

            apiVersion: n,
            fromLoad: null  !=  t.SketchDocumentVersion
        }), e.setFastCompute(t.isDuringFastComputation), e.apiVersion = n, t.cachedID = I.uuid(), t.contentType  &&  (e.customData.contentType = t.contentType), R.cachedWebCADSketchDocumentMap[t.cachedID] = e, R._clearCacheTimer  ||  (R._clearCacheTimer = setTimeout((function() {

        clearTimeout(R._clearCacheTimer), R._clearCacheTimer = void 0, R.cachedWebCADSketchDocumentMap = {
        }
}), R.clearCacheInterval)), e
}
},
_areFaceMeshNamesSame: function(t) {

    if (t.length < 2) return !0;
    for (var e = t[0], n = 1; n < t.length; ++n)
    if (t[n]  !=  e) return !1;
    return !0
},
createRelativeIndicesCustomData: function(t, e, n) {

    var o = n.faceMeshName,
    i = n.validateNormal,
    a = n.faceMeshNames,
    s = n.validateNormals,
    l = {

        polyPathIds: [],
        userDefinedIds: [],
        pathNormals: [],
        relativeIndices: [],
        polyPathNormalNegates: [],
        smoothMaps: []
    };
a  &&  a.length > 0  &&  R._areFaceMeshNamesSame(a)  &&  (o = a[0]);
// Class: c
var c = function(e, n) {

    var o = e ? e.getRelativeIndices(n).indicesAppendSubPath : [],
    r = e;
    if (!o  ||  0  ==  o.length) {

        var i = t.getSegmentSubPath(n);
        i  &&  i.length > 0  &&  (o = i[0].polyPath.getRelativeIndices(n).indicesAppendSubPath, r = i[0].polyPath)
    }
return {

    relativeIndices: o,
    polyPath: r
}
},
h = function(t, n, o) {

    for (var i = {

        relativeIndices: [],
        polyPathIds: [],
        userDefinedIds: [],
        pathNormals: [],
        isGivenPolyPathUsed: !0
    }, a = r.getChainedPolyPaths(t), s = n; s < n + a.length; ++s) {

    for (var l = void 0, u = 0; u < a.length; ++u) {

        var h = a[u],
        p = h.getIndices()[0];
        if (p.includes(e[s])  &&  p.includes(e[s + 1])) {

            l = h;
            break
        }
}
var d = c(l, [e[s], e[s + 1]]),
f = d.relativeIndices;
if (f  &&  2  ==  f.length  &&  (0  ==  s ? i.relativeIndices = f : i.relativeIndices.push(f[1])), l) {

    i.polyPathIds.push(l.id);
    var m = l.customData ? l.customData.userDefinedId : void 0;
    i.userDefinedIds.push(m), i.pathNormals.push(o ? l.targetNormal.clone().negate() : l.targetNormal.clone())
} else {

i.isGivenPolyPathUsed = !1, i.polyPathIds.push(d.polyPath.id);
var g = d.polyPath.customData ? d.polyPath.customData.userDefinedId : void 0;
i.userDefinedIds.push(g), i.pathNormals.push(d.polyPath.targetNormal.clone())
}
}
return i
};
if (o) {

    for (var p = t.getPolyPathes(!0), d = void 0, f = !1, m = 0; m < p.length; ++m) {

        var g = p[m];
        if (g.getGraphicsPath()   == =  o) {

            d = g, i  &&  (i = new THREE.Vector3(i.x, i.y, i.z), g.isSmoothFace()  &&  (i = (new THREE.Vector3).subVectors(i, g.getBoundingCenter())), f = d.targetNormal.dot(i.clone().normalize()) < 0);
            break
        }
}
if (d)
if (d.isSmoothFace()) {

    r.sortSmoothPaths(p.filter((function(t) {

        return t.isSmoothFace()
    })));
for (var v = r.getChainedPolyPaths(d), y = 0; y < e.length - 1; ++y) {

    for (var b = void 0, x = 0; x < v.length; ++x) {

        var w = v[x],
        P = w.getIndices()[0];
        if (P.includes(e[y])  &&  P.includes(e[y + 1])) {

            b = w;
            break
        }
}
var E = c(b, [e[y], e[y + 1]]),
S = E.relativeIndices;
if (S  &&  2  ==  S.length  &&  (0  ==  y ? l.relativeIndices = S : l.relativeIndices.push(S[1])), b) {

    l.polyPathIds.push(b.id);
    var D = b.customData ? b.customData.userDefinedId : void 0;
    l.userDefinedIds.push(D), l.pathNormals.push(f ? b.targetNormal.clone().negate() : b.targetNormal.clone()), f  &&  l.polyPathNormalNegates.push(!0)
} else {

l.pathNormals.push(E.polyPath.targetNormal.clone()), l.polyPathIds.push(E.polyPath.id);
var k = E.polyPath.customData ? E.polyPath.customData.userDefinedId : void 0;
l.userDefinedIds.push(k)
}
}
t.getSegmentSubPath([e[0], e[1]]).forEach((function(t) {

    var n = t.smoothMap.get(e[0], e[1]);
    n  &&  n.smooth  &&  l.smoothMaps.push(t.smoothMap)
}))
} else {

var M = c(d, e);
l.relativeIndices = M.relativeIndices;
for (var _ = 0; _ < e.length; ++_) {

    l.polyPathIds.push(M.polyPath.id);
    var C = M.polyPath.customData ? M.polyPath.customData.userDefinedId : void 0;
    l.userDefinedIds.push(C), M.polyPath  ==  d  &&  f ? (l.polyPathNormalNegates.push(!0), l.pathNormals.push(M.polyPath.targetNormal.clone().negate())) : l.pathNormals.push(M.polyPath.targetNormal.clone())
}
var I = new u;
d.copySmoothMap(I), l.smoothMaps.push(I)
}
} else if (a  &&  a.length  <=  e.length - 1)
for (var N = t.getPolyPathes(!0), T = 0, L = !1, O = 0; O < a.length; ++O)
for (var A = a[O], z = 0; z < N.length; ++z) {

    var B = N[z],
    F = !1;
    if (s  &&  s[O]) {

        var V = new THREE.Vector3(s[O].x, s[O].y, s[O].z);
        B.isSmoothFace()  &&  (V = (new THREE.Vector3).subVectors(V, B.getBoundingCenter())), F = B.targetNormal.dot(V.clone().normalize()) < 0
    }
if (B.getGraphicsPath()   == =  A) {

    if (B.isSmoothFace()) {

        L  ||  (r.sortSmoothPaths(N.filter((function(t) {

            return t.isSmoothFace()
        }))), L = !0);
    var j = h(B, T, F);
    l.relativeIndices = l.relativeIndices.concat(j.relativeIndices), l.polyPathIds = l.polyPathIds.concat(j.polyPathIds), l.userDefinedIds = l.userDefinedIds.concat(j.userDefinedIds), l.pathNormals = l.pathNormals.concat(j.pathNormals);
    for (var H = 0; H < j.polyPathIds.length; ++H) l.polyPathNormalNegates.push(j.isGivenPolyPathUsed  &&  F);
    t.getSegmentSubPath([e[T], e[T + 1]]).forEach((function(t) {

        var n = t.smoothMap.get(e[0], e[1]);
        n  &&  n.smooth  &&  l.smoothMaps.push(t.smoothMap)
    })), T  +=  0  ==  T ? j.relativeIndices.length - 1 : j.relativeIndices.length
} else {

var U = [e[T], e[T + 1]],
G = c(B, U);
if (0  ==  l.relativeIndices.length) l.relativeIndices = G.relativeIndices;
else {

    var W = G.relativeIndices;
    W  &&  2  ==  W.length  &&  l.relativeIndices.push(W[1])
}
l.polyPathIds.push(G.polyPath.id);
var Y = G.polyPath.customData ? G.polyPath.customData.userDefinedId : void 0;
l.userDefinedIds.push(Y), G.polyPath  ==  B  &&  F ? l.pathNormals.push(G.polyPath.targetNormal.clone().negate()) : l.pathNormals.push(G.polyPath.targetNormal.clone());
var J = new u;
G.polyPath.copySmoothMap(J), l.smoothMaps.push(J), l.polyPathNormalNegates.push(G.polyPath  ==  B  &&  F), T++
}
break
}
}
return l
}
};
T.migrateJSON = function(t, e) {

    if (!t) return t;
    (e = e  ||  {
    }).fromLoad = !0;
try {

    p.migrateTree(t, e)
} catch (t) {

var n = {

    errorCode: "WebCAD Model API exception on migrateJSON.",
    stack: t.stack
};
c.error(n)
}
return delete t.cachedID, R.cachedWebCADSketchDocumentMap = {
}, t
}, T.migrateAPIVersion = function(t, e) {
}, T.migrateMoldingParameters = function(t, e) {
}, T.migrateLightSlotParameters = function(t, e) {
}, T.clearCachedDocuments = function() {

R.cachedWebCADSketchDocumentMap = {
}
}, T.transformJSON = function(t, e, n) {

if (!t) return t;
var o = t;
try {

    var r = R.getSketchDocumentByJSON(t);
    n  &&  r.applyMatrix(n), r.updateTopOffsetBounding(), (o = r.toJSON()).cachedID = t.cachedID
} catch (t) {

var i = {

    errorCode: "WebCAD Model API exception on fromJSON.",
    stack: t.stack
};
c.error(i)
}
return o
}, T.addMoldings = function(t, e) {

if (!t  ||  !e  ||  e.length  <=  0) return t;
var n = t;
try {

    var o = R.getSketchDocumentByJSON(t);
    e.forEach((function(t) {

        T._addMoldingInternal(o, t.path, t.wholePath, t.profileData, {

            flip: t.bFlip,
            flipVertical: t.bFlipNormal,
            keepProfileCordinate: t.bKeepProfileCordinate
        })
})), (n = o.toJSON()).cachedID = t.cachedID
} catch (t) {

var r = {

    errorCode: "WebCAD Model API exception on addMoldings.",
    stack: t.stack
};
c.error(r)
}
return n
}, T._getPointsByRelativeIndices = function(t, e) {

var n = [];
e = e  ||  [];
for (var o = 0; o < e.length; ++o) {

    var r = e[o].split("$");
    if (3  ==  r.length) {

        var i = t.getPolyPathByUserDefinedId(r[0]);
        if (i) {

            var a = i.get(r[1]);
            if (!a) return [];
            n.push(t.vertices[a.indices[r[2]]])
        }
}
}
return n
}, T._addMoldingInternal = function(t, e, n, o, r) {

var i = r.flip  ||  !1,
a = r.flipVertical  ||  !1,
l = r.keepProfileCordinate  ||  !1,
c = r.moldingId,
u = r.moldingDoc,
h = r.faceMeshName,
p = r.faceMeshNames,
f = _.clone(o.data  ||  o);
null  ==  f.considerYRayNegate  &&  (f.considerYRayNegate = o.considerYRayNegate), null  ==  f.profileWidth  &&  (f.profileWidth = f.profileSizeX), null  ==  f.profileHeight  &&  (f.profileHeight = f.profileSizeY), o.materialData  &&  (o.textureUrl  ||  o.textureURI ? o.materialData.textureUrl = o.textureUrl  ||  o.textureURI : o.materialData.textureUrl = o.materialData.textureUrl  ||  o.materialData.textureURI), o.materialData  &&  (o.normalTextureUrl  ||  o.normalTexture ? (o.materialData.normalTextureUrl = o.normalTextureUrl  ||  o.normalTexture, o.materialData.normalTexture = o.materialData.normalTextureUrl) : (o.materialData.normalTextureUrl = o.materialData.normalTextureUrl  ||  o.materialData.normalTexture, o.materialData.normalTexture = o.materialData.normalTextureUrl)), null  !=  o.flip  &&  (i = o.flip), null  !=  o.flipVertical ? a = o.flipVertical : null  !=  f.flipVertical  &&  (a = f.flipVertical), null  !=  o.flipHorizontal  &&  (f.flipHorizontal = o.flipHorizontal), null  !=  o.keepProfileCordinate ? f.keepProfileCordinate = o.keepProfileCordinate : null  ==  f.keepProfileCordinate  &&  (f.keepProfileCordinate = l);
var m = s.getPathIndices(t, e, P.global.VECTOR_EQUAL_TOLERANCE, !0),
g = s.getPathIndices(t, n, P.global.VECTOR_EQUAL_TOLERANCE, !0),
v = "";
if (h) {

    var y = h.split("/");
    y.pop(), v = y.pop()
} else if (p) {

var b = p[0].split("/");
b.pop(), v = b.pop()
}
if (v) {

    var x = t.getChildDocument(v, !0);
    x  &&  (t = x, m = s.getPathIndices(x, e, P.global.VECTOR_EQUAL_TOLERANCE, !0), g = s.getPathIndices(x, n, P.global.VECTOR_EQUAL_TOLERANCE, !0), m.length  !=  e.length  &&  r.relativeIndices  &&  r.relativeIndices.length  ==  e.length  &&  (e = T._getPointsByRelativeIndices(x, r.relativeIndices), g = m = s.getPathIndices(x, e, P.global.VECTOR_EQUAL_TOLERANCE)))
} else m.length  !=  e.length  &&  r.relativeIndices  &&  r.relativeIndices.length  ==  e.length  &&  (e = T._getPointsByRelativeIndices(t, r.relativeIndices), g = m = s.getPathIndices(t, e, P.global.VECTOR_EQUAL_TOLERANCE, !0));
if (!u  &&  c) {

    var w = c;
    w.includes("molding<")  ||  (w = "molding<" + c + ">"), u = new d(w), t.addChildDocument(u), u.customData.userDefinedId = c
}
if (r  &&  (r.faceMeshName  ||  r.faceMeshNames)) {

    var E = R.createRelativeIndicesCustomData(t, m, r);
    u.customData.relativeIndices = E.relativeIndices, u.customData.polyPathIds = E.polyPathIds, u.customData.userDefinedIds = E.userDefinedIds, u.customData.polyPathNormalNegates = E.polyPathNormalNegates, u.customData.faceMeshName = r.faceMeshName, u.customData.faceMeshNames = r.faceMeshNames, u.customData.validateNormal = r.validateNormal, u.customData.validateNormals = r.validateNormals
}
return s.createMolding(t, u, m, g, o.materialData, f, i, a), u
}, T._getMoldingParametersByDoc = function(t) {

return {

    path: t.customData.pointsSet,
    wholePath: t.customData.pointsSet,
    materialData: t.customData.fpMaterialData  ||  t.customData.materialData,
    profileData: _.clone(t.customData.profileData),
    flip: t.customData.flip,
    flipNormal: !!t.customData.flipNormal,
    flipVertical: !!t.customData.flipNormal,
    flipHorizontal: !!t.customData.profileData  &&  !!t.customData.profileData.flipHorizontal,
    relativeIndices: t.customData.relativeIndices  ||  [],
    options: {

        relativeIndices: t.customData.relativeIndices  ||  [],
        faceMeshName: t.customData.faceMeshName,
        faceMeshNames: t.customData.faceMeshNames,
        validateNormal: t.customData.validateNormal,
        validateNormals: t.customData.validateNormals,
        moldingId: t.docId
    },
error: -1
}
}, T.getMoldingParameters = function(t, e) {

if (!t) return {

    error: "Moldng not found."
};
try {

    var n = R.getSketchDocumentByJSON(t).getChildDocument(e, !0);
    return n  &&  n.vertices.length > 0 ? T._getMoldingParametersByDoc(n) : {

        error: "Moldng not found."
    }
} catch (t) {

var o = {

    errorCode: "WebCAD Model API exception on getMoldingParameters.",
    stack: t.stack
};
c.error(o)
}
}, T.recreateMoldingByParameters = function(t, e) {

if (!t) return {

    error: "Moldng not found."
};
var n = t;
try {

    var o = R.getSketchDocumentByJSON(t),
    r = o.getChildDocument(e, !0),
    i = r.customData,
    a = [],
    s = i.relativeIndices  ||  [];
    if (i.polyPathIds = [], s.length > 0)
    for (var l = 0; l < s.length; ++l) {

        var u = s[l].split("$");
        if (3  ==  u.length) {

            var h = r.getPolyPathByUserDefinedId(u[0]);
            if (h) {

                var p = h.get(u[1]);
                p  &&  (i.polyPathIds.push(h.id), a.push(r.parent.vertices[p.indices[u[2]]]))
            }
    }
} else a = r.customData.pointsSet;
T._addMoldingInternal(r.parent, a, a, i.profileData, {

    flip: i.flip,
    flipVertical: i.flipNormal,
    moldingDoc: r
}), (n = o.toJSON()).cachedID = t.cachedID
} catch (t) {

var d = {

    errorCode: "WebCAD Model API exception on recreateMoldingByParameters.",
    stack: t.stack
};
c.error(d)
}
return n
}, T.reconstructAllReconstructiveMoldings = function(t, e, n, o) {

if (!e  ||  !t) return t;
n = n  ||  [], o = o  ||  [];
var r = t;
try {

    var i = R.getSketchDocumentByJSON(e).getAllMoldingDocuments().filter((function(t) {

        return t.customData  &&  t.customData.relativeIndices
    })),
a = R.getSketchDocumentByJSON(t);
i.forEach((function(t) {

    var e = Object.assign({
    }, t.customData),
r = [],
i = e.relativeIndices;
e.polyPathIds = [];
for (var s = a, l = 0; l < i.length; ++l) {

    var c = i[l].split("$");
    if (3  ==  c.length) {

        var u = a.getPolyPathByUserDefinedId(c[0]);
        if (u) {

            s = u.document;
            var h = u.get(c[1]);
            h  &&  (l > 0  &&  t.customData.polyPathIds.length > 0  &&  e.polyPathIds.push(u.id), r.push(s.vertices[h.indices[c[2]]]))
        }
}
}
var p = s.getChildDocument(t.docId, !0);
if (p) n.push(p.docId);
else {

    var f = new d(t.docId);
    f.customData = e, e.profileData = {

        data: e.profileData,
        materialData: e.materialData
    }, T._addMoldingInternal(s, r, r, e.profileData, {

    flip: e.flip,
    flipVertical: e.flipNormal,
    faceMeshName: e.faceMeshName,
    faceMeshNames: e.faceMeshNames,
    validateNormal: e.validateNormal,
    validateNormals: e.validateNormals,
    moldingDoc: f
}), f.isEmpty() ? o.push(t.docId) : (s.addChildDocument(f), n.push(f.docId))
}
})), (r = a.toJSON()).cachedID = t.cachedID
} catch (t) {

var s = {

    errorCode: "WebCAD Model API exception on reconstructAllReconstructiveMoldings.",
    stack: t.stack
};
c.error(s)
}
return r
}, T.reconstructAllReconstructiveLightSlots = function(t, e, n, o) {

if (!e  ||  !t) return t;
n = n  ||  [], o = o  ||  [];
var r = t;
try {

    var i = R.getSketchDocumentByJSON(e).getAllLightSlotsDocuments().filter((function(t) {

        return t.customData  &&  t.customData.relativeIndices
    })),
a = R.getSketchDocumentByJSON(t);
i.forEach((function(t) {

    for (var e = Object.assign({
    }, t.customData), r = [], i = [], s = e.relativeIndices, l = a, c = "", u = void 0, h = void 0, p = 0; p < s.length; ++p) {

    var d = s[p].split("$");
    if (3  ==  d.length) {

        var f = a.getPolyPathByUserDefinedId(d[0]);
        if (f) {

            0   == =  p ? (c = f.id, u = f.targetNormal.clone()) : p   == =  s.length - 1  &&  (h = f.targetNormal.clone()), l = f.document;
            var m = f.get(d[1]);
            m  &&  m.indices[d[2]]  &&  (r.push(l.vertices[m.indices[d[2]]]), i.push(m.indices[d[2]]))
        }
}
}
if (!l.getChildDocument(t.docId, !0)  &&  r.length > 0  &&  u  &&  h) {

    var v = new g(t.docId);
    v.customData = e, v.polyId = c, v.pathNormal = u, v.pathNormalLast = h, v.selectedPathData = {

        indicesSet: [i],
        pointsSet: [r],
        smoothMaps: t.selectedPathData.smoothMaps
    };
var y = {

    flip: t.customData.flip,
    hasLightBand: t.customData.hasLightBand,
    width: t.customData.width,
    height: t.customData.height,
    blockWidth: t.customData.blockWidth,
    blockHeight: t.customData.blockHeight,
    backgroundFaceNormal: t.customData.backgroundFaceNormal
};
if (T._addLightSlotInternal(l, r, i, y, {

    lightSlotId: t.docId,
    relativeIndices: t.customData.relativeIndices,
    faceMeshName: t.customData.faceMeshName,
    faceMeshNames: t.customData.faceMeshNames
}, v), v.isEmpty()) o.push(t.docId), Object.keys(t.children).forEach((function(t) {

n.push(t)
}));
else {

    l.addChildDocument(v);
    var b = t.getFPMaterialData();
    v.setFPMaterialData(b), n.push(v.docId), Object.keys(v.children).forEach((function(t) {

        n.push(t)
    }))
}
} else n.push(t.docId), Object.keys(t.children).forEach((function(t) {

n.push(t)
}))
})), (r = a.toJSON()).cachedID = t.cachedID
} catch (t) {

var s = {

    errorCode: "WebCAD Model API exception on reconstructAllReconstructiveLightSlots.",
    stack: t.stack
};
c.error(s)
}
return r
}, T.reconstructAllReconstructiveLightBands = function(t, e, n, o) {

if (!e  ||  !t) return t;
n = n  ||  [], o = o  ||  [];
var r = t;
try {

    var i = R.getSketchDocumentByJSON(e).getAllLightBandsDocuments().filter((function(t) {

        return t.customData  &&  t.customData.relativeIndices
    })),
a = R.getSketchDocumentByJSON(t);
i.forEach((function(t) {

    var e = Object.assign({
    }, t.customData),
r = [],
i = [],
s = e.relativeIndices;
e.polyPathIds = [];
for (var l = a, c = 0; c < s.length; ++c) {

    var u = s[c].split("$");
    if (3  ==  u.length) {

        var h = a.getPolyPathByUserDefinedId(u[0]);
        if (h) {

            l = h.document;
            var p = h.get(u[1]);
            if (p) {

                c > 0  &&  t.customData.polyPathIds.length > 0  &&  e.polyPathIds.push(h.id);
                var d = p.indices[u[2]];
                r.push(l.vertices[d]), i.push(d)
            }
    }
}
}
var f = l.getChildDocument(t.docId, !0);
if (f) n.push(f.docId);
else {

    var g = new m(t.docId);
    g.customData = e;
    var v = T._getLightBandParametersByDoc(t);
    T._addLightBandInternal(l, r, i, v.parameters, v.options, g), g.isEmpty() ? o.push(t.docId) : (l.addChildDocument(g), n.push(g.docId))
}
})), (r = a.toJSON()).cachedID = t.cachedID
} catch (t) {

var s = {

    errorCode: "WebCAD Model API exception on reconstructAllReconstructiveLightBands.",
    stack: t.stack
};
c.error(s)
}
return r
}, T.reconstructOriginChildren = function(t, e) {

try {

    var n = [],
    o = [],
    r = T.reconstructAllReconstructiveLightSlots(t, e, n, o);
    return r = T.reconstructAllReconstructiveMoldings(r, e, n, o), {

        webCADDocument: r = T.reconstructAllReconstructiveLightBands(r, e, n, o),
        reconstructedIds: n,
        reconstrucFailedIds: o
    }
} catch (t) {

var i = {

    errorCode: "WebCAD Model API exception on reconstructOriginChildren.",
    stack: t.stack
};
c.error(i)
}
return {

    webCADDocument: t,
    reconstructedIds: []
}
}, R._getClonedId = function(t, e) {

if (!t) return {

    resultId: e,
    existedCnt: -1
};
var n = e + "-cloned";
n.endsWith(">")  &&  (n = e.substr(0, e.length - 1) + "-cloned>");
var o = t.getRootDocument(),
r = o.getChildDocument(n, !0);
if (!r) return {

    resultId: n,
    existedCnt: -1
};
for (var i = 1; r;) {

    if (!(r = o.getChildDocument(n + "-" + i, !0))) {

        n = n + "-" + i;
        break
    }
i++
}
return {

    resultId: n,
    existedCnt: i
}
}, R._cloneGroupChildrenOnAffectedGroup = function(t, e, n, o) {

if (t  &&  n) {

    var r = t.getRootDocument(),
    i = t.getAllLightSlotsDocuments().filter((function(t) {

        if (t.customData  &&  t.customData.relativeIndices  &&  t.customData.relativeIndices.length > 0) {

            var n = t.customData.relativeIndices[0].split("$");
            return 3  ==  n.length  &&  !!n[0].includes("bottomFace")  &&  parseInt(n[1]) - 1  ==  e
        }
    return !1
})),
a = t.getAllMoldingDocuments().filter((function(t) {

    if (t.customData  &&  t.customData.relativeIndices  &&  t.customData.relativeIndices.length > 0) {

        var n = t.customData.relativeIndices[0].split("$");
        return 3  ==  n.length  &&  (parseInt(n[1]) - 1  ==  e  ||  !n[0].includes("bottomFace"))
    }
return !1
})),
s = t.getAllLightBandsDocuments().filter((function(t) {

    if (t.customData  &&  t.customData.relativeIndices  &&  t.customData.relativeIndices.length > 0) {

        var n = t.customData.relativeIndices[0].split("$");
        return 3  ==  n.length  &&  (parseInt(n[1]) - 1  ==  e  ||  !n[0].includes("bottomFace"))
    }
return !1
})),
l = n,
c = {
},
u = function(e, r) {

    for (var i = [], a = [], s = [], u = "", h = [], p = void 0, d = void 0, f = void 0, m = "", g = 0; g < e.length; ++g) {

        var v = e[g].split("$"),
        y = v.slice(),
        b = t.getPolyPathByUserDefinedId(v[0]),
        x = !1;
        b  &&  b.document  &&  (m = b.document.docId, c[m]  &&  (x = !0, y[0] = y[0].replace(m, c[m]))), y[0] = y[0].replace("_" + t.docId, "_" + n.docId), x  ||  (y[1] = o + 1), s.push(y.join("$"));
        var w = n.getPolyPathByUserDefinedId(y[0]);
        w  &&  (0   == =  g ? (u = w.id, p = w.targetNormal.clone()) : g   == =  e.length - 1  &&  (d = w.targetNormal.clone()), g > 0  &&  h.push(w.id), l = w.document, (f = w.get(y[1]))  &&  (i.push(l.vertices[f.indices[y[2]]]), a.push(f.indices[y[2]])))
    }
return r  &&  r.faceMeshName  &&  (t.docId  !=  n.docId  &&  (r.faceMeshName = r.faceMeshName.replace(new RegExp(t.docId, "g"), n.docId)), m  &&  c[m]  &&  (r.faceMeshName = r.faceMeshName.replace(new RegExp(m, "g"), c[m]))), {

    points: i,
    indices: a,
    clonedRelativeIndices: s,
    polyPathId: u,
    polyPathIds: h,
    pathNormal: p,
    pathNormalLast: d,
    subPath: f
}
};
i.forEach((function(e) {

    var o = Object.assign({
    }, e.customData),
i = o.relativeIndices,
a = u(i, o),
s = a.points,
h = a.indices,
p = a.clonedRelativeIndices,
d = a.subPath;
o.relativeIndices = p;
var f = R._getClonedId(r, e.docId).resultId,
m = new g(f);
m.customData = o, m.polyId = a.polyPathId, m.pathNormal = a.pathNormal, m.pathNormalLast = a.pathNormalLast, m.selectedPathData = {

    indicesSet: [h],
    pointsSet: [s],
    smoothMaps: d ? [d.smoothMap] : e.selectedPathData.smoothMaps
}, c[e.docId] = f;
var v = {

    flip: e.customData.flip,
    hasLightBand: e.customData.hasLightBand,
    width: e.customData.width,
    height: e.customData.height,
    blockWidth: e.customData.blockWidth,
    blockHeight: e.customData.blockHeight,
    backgroundFaceNormal: e.customData.backgroundFaceNormal
};
if (T._addLightSlotInternal(l, s, h, v, {

    lightSlotId: f,
    relativeIndices: p
}, m), m.vertices.length > 0) {

l.addChildDocument(m);
var y = e.getFPMaterialData(),
b = new Map;
y.forEach((function(o, r) {

    var i = r.replace(new RegExp(e.docId, "g"), f).replace(new RegExp(t.docId + "/", "g"), n.docId + "/");
    b.set(i, o)
})), m.setFPMaterialData(b)
}
})), a.forEach((function(t) {

var e = Object.assign({
}, t.customData),
n = e.relativeIndices,
o = u(n, e),
i = o.points,
a = o.clonedRelativeIndices;
e.polyPathIds = o.polyPathIds, e.relativeIndices = a;
var s = R._getClonedId(r, t.docId),
c = s.resultId;
if (e.userDefinedId) {

    var h = s.existedCnt;
    e.userDefinedId = e.userDefinedId + "-cloned", h > 0  &&  (e.userDefinedId = e.userDefinedId + "-" + h)
}
if (!l.getChildDocument(c, !0)) {

    var p = new d(c);
    p.customData = e, e.profileData = {

        data: e.profileData,
        materialData: e.materialData
    }, T._addMoldingInternal(l, i, i, e.profileData, {

    flip: e.flip,
    flipVertical: e.flipNormal,
    moldingDoc: p
}), p.vertices.length > 0  &&  l.addChildDocument(p)
}
})), s.forEach((function(t) {

var e = Object.assign({
}, t.customData),
n = e.relativeIndices,
o = u(n, e),
i = o.points,
a = o.clonedRelativeIndices;
e.polyPathIds = o.polyPathIds, e.relativeIndices = a;
var s = R._getClonedId(r, t.docId),
c = s.resultId;
if (e.userDefinedId) {

    var h = s.existedCnt;
    e.userDefinedId = e.userDefinedId + "-cloned", h > 0  &&  (e.userDefinedId = e.userDefinedId + "-" + h)
}
if (!l.getChildDocument(c, !0)) {

    var p = new m(c);
    p.customData = e;
    var d = T._getLightBandParametersByDoc(p);
    T._addLightBandInternal(l, i, o.indices, d.parameters, d.options, p), p.vertices.length > 0  &&  l.addChildDocument(p)
}
}))
}
}, T.cloneGroupChildren = function(t, e, n, o) {

if (!t  ||  !e  ||  !n) return t;
var r = t;
try {

    var i = R.getSketchDocumentByJSON(t),
    a = i.getChildDocument(e, !0),
    s = i.getChildDocument(n, !0),
    l = void 0;
    o  &&  o.sourceAffectedId  &&  (l = i.getChildDocument(o.sourceAffectedId, !0));
    var u = void 0;
    if (o  &&  o.copiedAffectedId  &&  (u = i.getChildDocument(o.copiedAffectedId, !0)), !a  ||  !s) return t;
    for (var h = a.getPolyPathes(!1), p = s.getPolyPathes(!1), f = "", v = "", y = 0; y < h.length; ++y) !h[y].customData.userDefinedId  ||  h[y].customData.userDefinedId.includes("<")  ||  h[y].customData.userDefinedId.includes(":")  ||  (f = h[y].customData.userDefinedId);
    for (var b = 0; b < p.length; ++b) !p[b].customData.userDefinedId  ||  p[b].customData.userDefinedId.includes("<")  ||  p[b].customData.userDefinedId.includes(":")  ||  (v = p[b].customData.userDefinedId);
    var x = a.getAllMoldingDocuments().filter((function(t) {

        return t.customData  &&  t.customData.relativeIndices
    })),
w = a.getAllLightSlotsDocuments().filter((function(t) {

    return t.customData  &&  t.customData.relativeIndices
})),
P = a.getAllLightBandsDocuments().filter((function(t) {

    return t.customData  &&  t.customData.relativeIndices
}));
if (l  &&  u) try {

    R._cloneGroupChildrenOnAffectedGroup(l, o.sourceAffecteHoleIdx, u, o.copiedAffectedHoleIdx)
} catch (t) {
}
var E = {
};
w.forEach((function(t) {

    var o = Object.assign({
    }, t.customData),
r = [],
a = [],
l = o.relativeIndices,
c = [],
u = s,
h = "",
p = void 0,
d = void 0,
m = t.docId,
y = R._getClonedId(i, m).resultId;
E[m] = y;
for (var b = 0; b < l.length; ++b) {

    var x = l[b];
    c.push(x.replace(f, v));
    var w = x.split("$");
    if (3  ==  w.length) {

        var P = w[0];
        P = P.replace(f, v);
        var S = s.getPolyPathByUserDefinedId(P);
        if (S) {

            0   == =  b ? (h = S.id, p = S.targetNormal.clone()) : b   == =  l.length - 1  &&  (d = S.targetNormal.clone()), u = S.document;
            var D = S.get(w[1]);
            D  &&  (r.push(u.vertices[D.indices[w[2]]]), a.push(D.indices[w[2]]))
        }
}
}
if (o.relativeIndices = c, !u.getChildDocument(y, !0)) {

    var k = new g(y);
    k.customData = o;
    for (var M = k.customData.faceMeshName; M  &&  M.includes(e);) M = M.replace(e, n);
    k.customData.faceMeshName = M, k.polyId = h, k.pathNormal = p, k.pathNormalLast = d, k.selectedPathData = {

        indicesSet: [a],
        pointsSet: [r],
        smoothMaps: t.selectedPathData.smoothMaps
    };
var _ = {

    flip: t.customData.flip,
    hasLightBand: t.customData.hasLightBand,
    width: t.customData.width,
    height: t.customData.height,
    blockWidth: t.customData.blockWidth,
    blockHeight: t.customData.blockHeight,
    backgroundFaceNormal: t.customData.backgroundFaceNormal
};
if (T._addLightSlotInternal(u, r, a, _, {

    lightSlotId: y,
    relativeIndices: c
}, k), k.vertices.length > 0) {

u.addChildDocument(k);
var C = t.getFPMaterialData(),
I = new Map;
C.forEach((function(o, r) {

    var i = r.replace(new RegExp(f, "g"), v).replace(new RegExp(t.docId, "g"), y).replace(new RegExp(e + "/", "g"), n + "/");
    I.set(i, o)
})), k.setFPMaterialData(I)
}
}
})), x.forEach((function(t) {

var o = Object.assign({
}, t.customData),
r = [],
a = o.relativeIndices,
l = [];
o.polyPathIds = [];
var c = t.docId,
u = R._getClonedId(i, c),
h = u.resultId;
if (o.userDefinedId) {

    var p = u.existedCnt;
    o.userDefinedId = o.userDefinedId + "-cloned", p > 0  &&  (o.userDefinedId = o.userDefinedId + "-" + p)
}
var m = t.parent,
g = s;
E[m.docId]  &&  (g = s.getChildDocument(E[m.docId], !0));
for (var y = 0; y < a.length; ++y) {

    var b = a[y].replace(f, v);
    E[m.docId]  &&  (b = b.replace(m.docId, E[m.docId])), l.push(b.replace(f, v));
    var x = b.split("$");
    if (3  ==  x.length) {

        var w = x[0];
        w = w.replace(f, v);
        var P = g.getPolyPathByUserDefinedId(w);
        if (P) {

            g = P.document;
            var S = P.get(x[1]);
            S  &&  (y > 0  &&  t.customData.polyPathIds.length > 0  &&  o.polyPathIds.push(P.id), r.push(g.vertices[S.indices[x[2]]]))
        }
}
}
if (o.relativeIndices = l, !g.getChildDocument(h, !0)) {

    var D = new d(h);
    D.customData = o;
    var k = D.customData.faceMeshName;
    k = k.replace(new RegExp(e, "g"), n), E[m.docId]  &&  (k = k.replace(new RegExp(m.docId, "g"), E[m.docId])), D.customData.faceMeshName = k, o.profileData = {

        data: o.profileData,
        materialData: o.materialData
    }, T._addMoldingInternal(g, r, r, o.profileData, {

    flip: o.flip,
    flipVertical: o.flipNormal,
    moldingDoc: D
}), D.vertices.length > 0  &&  g.addChildDocument(D)
}
})), P.forEach((function(t) {

var o = Object.assign({
}, t.customData),
r = [],
a = [],
l = o.relativeIndices,
c = [];
o.polyPathIds = [];
var u = t.docId,
h = R._getClonedId(i, u),
p = h.resultId;
if (o.userDefinedId) {

    var d = h.existedCnt;
    o.userDefinedId = o.userDefinedId + "-cloned", d > 0  &&  (o.userDefinedId = o.userDefinedId + "-" + d)
}
var g = t.parent,
y = s;
E[g.docId]  &&  (y = s.getChildDocument(E[g.docId], !0));
for (var b = 0; b < l.length; ++b) {

    var x = l[b].replace(f, v);
    E[g.docId]  &&  (x = x.replace(g.docId, E[g.docId])), c.push(x.replace(f, v));
    var w = x.split("$");
    if (3  ==  w.length) {

        var P = w[0];
        P = P.replace(f, v);
        var S = y.getPolyPathByUserDefinedId(P);
        if (S) {

            y = S.document;
            var D = S.get(w[1]);
            D  &&  (b > 0  &&  t.customData.polyPathIds.length > 0  &&  o.polyPathIds.push(S.id), r.push(y.vertices[D.indices[w[2]]]), a.push(D.indices[w[2]]))
        }
}
}
if (o.relativeIndices = c, !y.getChildDocument(p, !0)) {

    var k = new m(p);
    k.customData = o;
    var M = k.customData.faceMeshName;
    M = M.replace(new RegExp(e, "g"), n), E[g.docId]  &&  (M = M.replace(new RegExp(g.docId, "g"), E[g.docId])), k.customData.faceMeshName = M;
    var _ = T._getLightBandParametersByDoc(k);
    T._addLightBandInternal(y, r, a, _.parameters, _.options, k), k.vertices.length > 0  &&  y.addChildDocument(k)
}
})), (r = i.toJSON()).cachedID = t.cachedID
} catch (t) {

var S = {

    errorCode: "WebCAD Model API exception on cloneGroupChildren.",
    stack: t.stack
};
c.error(S)
}
return r
}, T.editMolding = function(t, e, n, o, r) {

if (!t  ||  !e  ||  !n) return t;
var i = t;
try {

    var a = R.getSketchDocumentByJSON(t),
    s = a.getChildDocument(e, !0);
    if (s) {

        var l = s.customData.pointsSet,
        u = s.customData.profileData.keepProfileCordinate;
        T._addMoldingInternal(s.parent, l, l, n, {

            flip: o,
            flipVertical: r,
            keepProfileCordinate: u,
            moldingDoc: s
        }), (i = a.toJSON()).cachedID = t.cachedID
}
} catch (t) {

var h = {

    errorCode: "WebCAD Model API exception on editMolding.",
    stack: t.stack
};
c.error(h)
}
return i
}, T.removeMolding = function(t, e) {

if (!t) return t;
var n = t;
try {

    var o = R.getSketchDocumentByJSON(t),
    r = o.getChildDocument(e, !0);
    r  &&  r.parent  &&  (r.parent.removeChildDocument(r.docId), (n = o.toJSON()).cachedID = t.cachedID)
} catch (t) {

var i = {

    errorCode: "WebCAD Model API exception on removeMolding.",
    stack: t.stack
};
c.error(i)
}
return n
}, T.addMolding = function(t, e, n, o, r, i, a) {

var s = arguments.length > 7  &&  void 0  ! ==   arguments[7] ? arguments[7] : void 0,
l = arguments.length > 8  &&  void 0  ! ==   arguments[8] ? arguments[8] : void 0;
if (!t  ||  !e  ||  e.length  <=  0  ||  !o) return t;
var u = t;
try {

    var h = R.getSketchDocumentByJSON(t);
    if (s  &&  h.getChildDocument(s, !0)) return t;
    T._addMoldingInternal(h, e, n, o, {

        flip: r,
        flipVertical: i,
        keepProfileCordinate: a,
        moldingId: s,
        faceMeshName: l ? l.faceMeshName : void 0,
        validateNormal: l ? l.validateNormal : void 0,
        faceMeshNames: l ? l.faceMeshNames : void 0,
        validateNormals: l ? l.validateNormals : void 0
    }), (u = h.toJSON()).cachedID = t.cachedID
} catch (t) {

var p = {

    errorCode: "WebCAD Model API exception on addMolding.",
    stack: t.stack
};
c.error(p)
}
return u
}, T.addMoldingV2 = function(t, e, n, o) {

var r = {

    webCADDocument: t,
    moldingId: "",
    relativeIndices: []
};
if (!t  ||  !n  ||  !o) return r;
try {

    var i = R.getSketchDocumentByJSON(t);
    if ((!e  ||  !e.path)  &&  o.relativeIndices  &&  o.relativeIndices.length > 0) {

        var a = o.relativeIndices[0].split("$")[0],
        s = i.getPolyPathByUserDefinedId(a);
        if (s) {

            var l = s.document;
            e = {

                path: T._getPointsByRelativeIndices(l, o.relativeIndices)
            }
    }
}
if (e.wholePath  ||  (e.wholePath = e.path), o.moldingId) {

    var u = i.getChildDocument(o.moldingId, !0);
    if (u) return r.moldingId = u.docId, r.relativeIndices = u.customData.relativeIndices, r.isValid = u.vertices.length > 0, r
}
var h = i;
if (o.parentId) {

    var p = i.getChildDocument(o.parentId, !0);
    p  &&  (h = p)
}
var d = T._addMoldingInternal(h, e.path, e.wholePath, n, o);
r.webCADDocument = i.toJSON(), r.webCADDocument.cachedID = t.cachedID, r.moldingId = d.docId, r.relativeIndices = d.customData.relativeIndices, r.isValid = d.vertices.length > 0
} catch (t) {

var f = {

    errorCode: "WebCAD Model API exception on addMoldingV2.",
    stack: t.stack
};
c.error(f)
}
return r
}, T.canMoldingsConnect = function(t, e, n) {

if (!e  ||  !n  ||  n.points.length < 2  ||  !n.validateNormal  ||  !n.faceMeshName) return !1;
var o = !1;
try {

    var r = R.getSketchDocumentByJSON(t).getChildDocument(e, !0);
    if (r) {

        var i = s.getPathIndices(r.parent, n.points, P.global.VECTOR_EQUAL_TOLERANCE);
        i  &&  i.length  ==  n.points.length  &&  (n.indices = i, o = s.checkMoldingsCanConnect(r, n))
    }
} catch (t) {

var a = {

    errorCode: "WebCAD Model API exception on canMoldingsConnect.",
    stack: t.stack
};
c.error(a), o = !1
}
return o
}, T.getAllMoldingsMetaData = function(t) {

if (!t) return [];
var e = [];
try {

    e = R.getSketchDocumentByJSON(t).getAllMoldingDocuments().map((function(t) {

        var e = T._getMoldingParametersByDoc(t);
        return e.profile = _.clone(t.customData.profileData), e
    }))
} catch (t) {

var n = {

    errorCode: "WebCAD Model API exception on getAllMoldingDocuments.",
    stack: t.stack
};
c.error(n)
}
return e
}, T.exportMoldings = function(t, e, n, o) {

var r = [];
try {

    var i = R.getSketchDocumentByJSON(t);
    r = s.generateMoldingsExportData(i, e, n, o)
} catch (t) {

var a = {

    errorCode: "WebCAD Model API exception on exportMoldings.",
    stack: t.stack
};
c.error(a), r = []
}
return r
}, T.offsetPath = function(t, e, n) {

var o = [];
if (!(t  &&  e  &&  e.plane  &&  e.path)) return o;
try {

    var i = R.getSketchDocumentByJSON(t),
    a = r.projection2DPaths(e.plane, [e.path], i.coordinateSystem);
    o = C.offsetPolys([a[0]], P.global.CLIPPER_SCALE_FACTOR, n, 200, .25, ClipperLib.EndType.etClosedPolygon), o = r.projection3DPaths(e.plane, o)[0]
} catch (t) {

var s = {

    errorCode: "WebCAD Model API exception on offsetPath.",
    stack: t.stack
};
c.error(s)
}
return o
}, T.addPath = function(t, e) {

if (!(t  &&  e  &&  e.xRay  &&  e.plane  &&  e.paths)) return t;
var n = t;
try {

    var o = R.getSketchDocumentByJSON(t);
    R.addFaceByPathData(o, e), (n = o.toJSON()).cachedID = t.cachedID
} catch (t) {

var r = {

    errorCode: "WebCAD Model API exception on addPath.",
    stack: t.stack
};
c.error(r)
}
return n
}, T.addPaths = function(t, e) {

if (!t  ||  !e) return t;
var n = t;
try {

    var o = R.getSketchDocumentByJSON(t);
    e.forEach((function(t) {

        R.addFaceByPathData(o, t)
    })), (n = o.toJSON()).cachedID = t.cachedID
} catch (t) {

var r = {

    errorCode: "WebCAD Model API exception on addPaths.",
    stack: t.stack
};
c.error(r)
}
return n
}, T.markSmoothSegment = function(t, e, n) {

!e  ||  !n  ||  n.length  <=  0  ||  n.forEach((function(n) {

    var o = b.mapingToIndices(e.document, [n]),
    r = o[0].slice();
    r.pop();
    for (var i = e.getSegmentSubPath(r), a = 0; a < i.length; a++) i[a].markSmoothSegment(t, o[0])
}))
}, T.getSweepPointsByPath = function(t, e, n) {

if (!e  ||  !n) return [];
var o = [];
try {

    var r = R.getSketchDocumentByJSON(t),
    i = s.getPathIndices(r, n, P.global.VECTOR_EQUAL_TOLERANCE);
    o = (new w).getSweepPointsByPath(e, n, i, r)
} catch (t) {

var a = {

    errorCode: "WebCAD Model API exception on getSweepPointsByPath.",
    stack: t.stack
};
c.error(a)
}
return o
}, T.filletPath = function(t, e) {

return S.getFilletPathFromPath3d(t, void 0, e)
}, T.createCirclePath = function(t, e, n, o, r) {

return S.createCirclePath(t, e, n, o, r)
}, T.setFastCompute = function(t, e) {

if (!t) return t;
try {

    var n = R.getSketchDocumentByJSON(t);
    n.setFastCompute(e), result = n.toJSON(), result.cachedID = t.cachedID
} catch (t) {

var o = {

    errorCode: "WebCAD Model API exception on setFastCompute.",
    stack: t.stack
};
c.error(o)
}
return result
}, T.extrudePath = function(t, e, n) {

var o = arguments.length > 3  &&  void 0  ! ==   arguments[3]  &&  arguments[3];
if (!(t  &&  e  &&  e.xRay  &&  e.plane  &&  e.paths)) return t;
var r = t;
try {

    var i = R.getSketchDocumentByJSON(t),
    a = R.addFaceByPathData(i, e),
    s = a.paths,
    l = a.polyPlane;
    if (l  &&  s) {

        var u = l.isPathMatchOutline(s);
        if (u) {

            var h = l.paths[u.pathIndex],
            p = new x(i);
            p.selectedPaths = [h], o ? p.addExtrudedFace(n) : p.doExtrusionWithValue(n, {

                needNotMerge: !0
            })
    }
}(r = i.toJSON()).cachedID = t.cachedID
} catch (t) {

var d = {

    errorCode: "WebCAD Model API exception on extrudePath.",
    stack: t.stack
};
c.error(d)
}
return r
}, T.isSketchPathNeedUpdate = function(t, e, n, o) {

if (!(t  &&  e  &&  o  &&  e.paths)) return !0;
try {

    var r = t;
    r instanceof p  ||  (r = R.getSketchDocumentByJSON(t));
    var i = r.getChildDocument(o, !0);
    if (i) {

        if (Math.abs(n - i.customData.extrusionValue) > 100 * P.global.EQUAL_TOLERANCE) return !0;
        var a = i.customData.sketchPathData,
        s = !0,
        l = !0;
        if (a) {

            var u = a.paths,
            h = e.paths,
            d = a.deltaVector  ||  new THREE.Vector3,
            f = e.deltaVector  ||  new THREE.Vector3;
            if (u.length  ==  h.length)
            for (var m = 0; m < u.length; ++m) {

                var g = u[m],
                v = h[m];
                if (g.length  !=  v.length) {

                    s = !1;
                    break
                }
            for (var y = 0; y < g.length; ++y) {

                var b = (new THREE.Vector3).subVectors(g[y], d),
                x = (new THREE.Vector3).subVectors(v[y], f);
                if (!D.isPointEqual(b, x)) {

                    s = !1;
                    break
                }
        }
    if (!s) break
} else s = !1;
var w = a.arcInfo,
E = e.arcInfo;
if (w  ||  E)
if (w  &&  E  &&  w.length  ==  E.length)
for (var S = 0; S < w.length; ++S) {

    var k = w[S],
    M = E[S],
    _ = (new THREE.Vector3).subVectors(k.start, d),
    C = (new THREE.Vector3).subVectors(M.start, f),
    I = (new THREE.Vector3).subVectors(k.end, d),
    N = (new THREE.Vector3).subVectors(M.end, f),
    T = (new THREE.Vector3).subVectors(k.center, d),
    L = (new THREE.Vector3).subVectors(M.center, f);
    if (!D.isPointEqual(_, C)  ||  !D.isPointEqual(I, N)  ||  !D.isPointEqual(T, L)  ||  Math.abs(k.radius - M.radius) < 100 * P.global.EQUAL_TOLERANCE) {

        l = !1;
        break
    }
} else l = !1
}
return !s  ||  !l
}
} catch (t) {

var O = {

    errorCode: "WebCAD Model API exception on isSketchPathChanged.",
    stack: t.stack
};
c.error(O)
}
return !0
}, T.migrateRelativeIndiciesForOriginDocument = function(t, e, n, o) {

if (t  &&  t.customData.polyPath3ds  &&  t.customData.sketchPathData  &&  !(t.customData.polyPath3ds.length < 1)  &&  n  &&  !(n.length < 1)) {

    var r = t.getAllMoldingDocuments().filter((function(t) {

        return t.customData  &&  t.customData.relativeIndices
    })),
i = t.getAllLightSlotsDocuments().filter((function(t) {

    return t.customData  &&  t.customData.relativeIndices
})),
a = t.getAllLightBandsDocuments().filter((function(t) {

    return t.customData  &&  t.customData.relativeIndices
}));
if (r.length > 0  ||  i.length > 0  ||  a.length > 0  ||  o) {

    for (var s = {
    }, l = t.customData.sketchPathData, c = 0; c < l.arcInfo.length; ++c)
for (var u = l.arcInfo[c], h = u.id, p = 0; p < e.arcInfo.length; ++p) {

    var d = e.arcInfo[p],
    f = d.id;
    f  ==  h  &&  (s[f] = {

        segments: d.segments,
        originalSegments: u.segments,
        arcInfo: d,
        originalArcInfo: u
    })
}
var m = S.getPolygonBoundingBox3d(t.customData.polyPath3ds[0]),
g = S.getPolygonBoundingBox3d(n[0]),
v = new N;
e.arcInfo.forEach((function(t) {

    var e = t.start;
    g  &&  (e = (new THREE.Vector3).subVectors(e, g.center)), e.arcId = t.id, v.put(e)
}));
for (var y = [], b = 0; b < n.length; ++b) {

    var x = n[b].slice();
    x.pop();
    for (var w = new N, E = 0; E < x.length; ++E) {

        var D = x[E];
        g  &&  (D = (new THREE.Vector3).subVectors(D, g.center)), w.put(D);
        var k = v.contains(D, P.global.VECTOR_EQUAL_TOLERANCE);
        if (null  !=  k) {

            var M = v.vertices[k].arcId;
            s[M]  &&  (s[M].startIndex = E, s[M].subPathIdx = b)
        }
}
y.push(w)
}
var _ = new N;
l.arcInfo.forEach((function(t) {

    var e = t.start;
    m  &&  (e = (new THREE.Vector3).subVectors(e, m.center)), e.arcId = t.id, _.put(e)
}));
for (var C = [], I = [], T = !1, R = 0; R < t.customData.polyPath3ds.length; ++R) {

    var L = {
    },
O = {
},
A = t.customData.polyPath3ds[R];
if (y[R])
for (var z = 0; z < A.length; ++z) {

    var B = A[z];
    m  &&  (B = (new THREE.Vector3).subVectors(B, m.center));
    var F = y[R].contains(B, P.global.VECTOR_EQUAL_TOLERANCE);
    null  !=  F  &&  (L[z] = F, z  !=  F  &&  (T = !0));
    var V = _.contains(B, P.global.VECTOR_EQUAL_TOLERANCE);
    if (null  !=  V  &&  null  !=  v.vertices[V]) {

        var j = s[v.vertices[V].arcId];
        if (j) {

            var H = j.originalSegments,
            U = j.segments;
            H  !=  U  &&  (T = !0), j.subPathIdx  ==  R  &&  (O[z] = {

                originalSegments: H,
                segments: U,
                startIndex: j.startIndex
            })
    }
}
}
C.push(L), I.push(O)
}
if (!T) return;
var G = function(t) {

    var e = ">",
    n = t;
    if (t.includes("-cloned")) {

        var o = t.lastIndexOf("-cloned");
        o > t.lastIndexOf("sideFace-")  &&  (e = t.substr(o), n = t.substr(0, o))
    }
var r = n.substr(n.lastIndexOf("-") + 1);
r = ">"  ==  e ? parseInt(r.substr(0, r.length - 1)) : parseInt(r);
var i = 0,
a = "holeface";
if (n.includes(a)) {

    var s = n.indexOf(a),
    l = n.lastIndexOf("|");
    i = parseInt(n.substr(s + 8, l - s)) + 1
}
return {

    subfix: e,
    index: r,
    subPathIdx: i,
    prefix: n.substr(0, n.lastIndexOf("-") + 1)
}
},
W = function(e, n) {

    var o = e,
    r = e.split("$"),
    i = function(t, i) {

        var a = parseInt(r[1]);
        if (i  &&  (a = i.subPathIdx), C[a]  &&  null  !=  C[a][t]) {

            var s = C[a][t];
            if (i) {

                var l = r.slice();
                l[0] = i.prefix + s + i.subfix, o = l.join("$")
            } else {

            var c = r.slice();
            c[2] = s, o = c.join("$")
        }
}
if (I[a]  &&  null  !=  I[a][t]) {

    var u = I[a][t];
    u.originalSegments  !=  u.segments  &&  (n[e] = {

        startIndex: t,
        migratedStartIndex: u.startIndex,
        originalSegments: u.originalSegments,
        segments: u.segments,
        sideFaceInfo: i
    })
}
};
if (3  ==  r.length) {

    var a = r[0],
    s = t.getPolyPathByUserDefinedId(a);
    if (s  &&  s.document  ==  t)
    if (a.includes("sideFace-")) {

        var l = G(a);
        i(l.index, l)
    } else i(parseInt(r[2]))
}
return o
},
Y = function(t, e) {

    for (var n = [], o = 0; o < t.length;) {

        var r = t[o];
        if (null  !=  e[r]) {

            var i = e[r],
            a = r.split("$");
            if (3  !=  a.length) return t;
            for (var s = a[0], l = parseInt(a[2]), c = s.includes("sideFace-"), u = i.sideFaceInfo, h = void 0, p = 0; p  <=  i.segments; ++p) {

                if (c  &&  u) {

                    var d = a.slice(),
                    f = i.migratedStartIndex + p;
                    if (d[0] = u.prefix + f + u.subfix, migratedRelativeIndex = d.join("$"), n.push(d.join("$")), 0  ==  p) {

                        var m = a.slice(),
                        g = u.index + 1;
                        m[0] = u.prefix + g + u.subfix, h = m.join("$")
                    }
            } else {

            var v = a.slice();
            if (v[2] = l + p, n.push(v.join("$")), 0  ==  p) {

                var y = a.slice();
                y[2] = l + 1, h = y.join("$")
            }
    }
0  !=  p  ||  !h  ||  t.includes(h)  ||  o++
}
o  +=  i.originalSegments + 1
} else n.push(r), o++
}
return n
},
J = function(t) {

    if (t  &&  t.includes("sideFace-")) {

        var e = G(t);
        if (e) {

            var n = e.subPathIdx,
            o = e.index;
            return C[n]  &&  null  !=  C[n][o]  &&  (o = C[n][o]), e.prefix + o + e.subfix
        }
}
return t
};
if (r.forEach((function(t) {

    var e = [],
    n = {
    };
t.customData.relativeIndices.forEach((function(t) {

    e.push(W(t, n))
})), Object.keys(n).length > 0  &&  (e = Y(e, n)), t.customData.relativeIndices = e, delete t.customData.validateNormal, delete t.customData.validateNormals, t.customData.faceMeshName  &&  (t.customData.faceMeshName = J(t.customData.faceMeshName)), t.customData.faceMeshNames  &&  (t.customData.faceMeshNames = t.customData.faceMeshNames.map((function(t) {

return J(t)
})))
})), i.forEach((function(t) {

var e = [],
n = {
};
t.customData.relativeIndices.forEach((function(t) {

    e.push(W(t, n))
})), Object.keys(n).length > 0  &&  (e = Y(e, n)), t.customData.relativeIndices = e, delete t.customData.validateNormal, delete t.customData.validateNormals, t.customData.faceMeshName  &&  (t.customData.faceMeshName = J(t.customData.faceMeshName)), t.customData.faceMeshNames  &&  (t.customData.faceMeshNames = t.customData.faceMeshNames.map((function(t) {

return J(t)
})))
})), a.forEach((function(t) {

var e = [],
n = {
};
t.customData.relativeIndices.forEach((function(t) {

    e.push(W(t, n))
})), Object.keys(n).length > 0  &&  (e = Y(e, n)), t.customData.relativeIndices = e, delete t.customData.validateNormal, delete t.customData.validateNormals, t.customData.faceMeshName  &&  (t.customData.faceMeshName = J(t.customData.faceMeshName)), t.customData.faceMeshNames  &&  (t.customData.faceMeshNames = t.customData.faceMeshNames.map((function(t) {

return J(t)
})))
})), o) {

var X = new Map;
o.forEach((function(e, n) {

    if (n.split("/").includes(t.docId)) {

        var o = J(n);
        X.set(o, e)
    } else X.set(n, e)
})), o.clear(), X.forEach((function(t, e) {

o.set(e, t)
}))
}
}
}
}, T.extrudePathAsGroupBody = function(t, e, n) {

var o = arguments.length > 3  &&  void 0  ! ==   arguments[3] ? arguments[3] : void 0,
r = arguments.length > 4  &&  void 0  ! ==   arguments[4] ? arguments[4] : void 0,
i = arguments.length > 5  &&  void 0  ! ==   arguments[5] ? arguments[5] : void 0;
if (!(t  &&  e  &&  e.xRay  &&  e.plane  &&  e.paths)) return t;
var a = {

    webCADDocument: t,
    groupId: ""
};
try {

    var s = R.getSketchDocumentByJSON(t),
    l = !1,
    u = void 0,
    h = void 0;
    if (r  &&  (h = R.getSketchDocumentByJSON(r), !T.isSketchPathNeedUpdate(h, e, n, o)  &&  (u = h.getChildDocument(o, !0)))) {

        var p = u.customData.sketchPathData,
        d = new THREE.Vector3,
        m = e.deltaVector  ||  new THREE.Vector3;
        p  &&  p.deltaVector  &&  (d = p.deltaVector), s.addChildDocument(u);
        var g = (new THREE.Vector3).subVectors(m, d);
        u.moveVertices(g, !0), l = !0, p.deltaVector = m, p.paths.forEach((function(t) {

            t.forEach((function(t) {

                (t = new THREE.Vector3(t.x, t.y, t.z)).add(g)
            }))
    }))
}
if (!l) {

    u = new f, o ? (u = s.getChildDocument(o, !0)) ? u.removeAll() : (u = new f(o), s.addChildDocument(u)) : s.addChildDocument(u), u.customData.sketchPathData = {

        paths: e.paths,
        arcInfo: e.arcInfo,
        deltaVector: e.deltaVector  ||  new THREE.Vector3
    }, u.customData.extrusionValue = n;
var v = R.addFaceByPathData(u, e).polyPlane;
if (v  &&  v.paths.length > 0) {

    var y = v.paths[0],
    b = y.get3DPath();
    if (h) {

        var w = h.getChildDocument(o, !0);
        T.migrateRelativeIndiciesForOriginDocument(w, e, b, i)
    }
u.customData.polyPath3ds = b;
var P = new x(u);
P.selectedPaths = [y], P.doExtrusionWithValue(n, {

    needNotMerge: !0
})
}
}
a.webCADDocument = s.toJSON(), a.isUpdated = !l, a.webCADDocument.cachedID = t.cachedID, a.groupId = u.docId
} catch (t) {

var E = {

    errorCode: "WebCAD Model API exception on extrudePathAsGroupBody.",
    stack: t.stack
};
c.error(E)
}
return a
}, T.tagUpdatedSketchGroupIds = function(t, e, n) {

if (!(t  &&  e  &&  n  &&  t.customData)) return {
};
try {

    if (t  &&  t.children  &&  e  &&  e.children) {

        var o = t.customData.cachedData;
        if (o) {

            e = o.originalDocumentJSON;
            for (var r = o.updatedIds  ||  [], i = 0; i < n.length; ++i) r.includes(n[i])  ||  r.push(n[i]);
            o.updatedIds = r
        } else o = {

        updatedIds: n
    }, t.customData.cachedData = o;
for (var a = [], s = Object.keys(t.children), l = Object.keys(e.children), u = 0; u < l.length; ++u) s.includes(l[u])  ||  a.push(l[u]);
o.removedIds = a, o.removedAffectedIds = [];
var h = R.getSketchDocumentByJSON(e);
a.forEach((function(t) {

    h.getChildDocument(t, !0).getAllChildDocuments().forEach((function(t) {

        o.removedAffectedIds.push(t.docId)
    }))
}))
}
} catch (t) {

var p = {

    errorCode: "WebCAD Model API exception on tagUpdatedSketchGroupIds.",
    stack: t.stack
};
c.error(p)
}
return t.customData.cachedData
}, T.sweepProfileByPath = function(t, e, n) {

if (!(t  &&  e  &&  e.xRay  &&  e.plane  &&  e.paths  &&  n  &&  n.xRay  &&  n.plane  &&  n.paths)) return t;
var o = t;
try {

    var r = R.getSketchDocumentByJSON(t),
    i = function(t) {

        if (t) {

            var e = t.paths,
            n = t.polyPlane;
            if (n  &&  e) {

                var o = n.isPathMatchOutline(e);
                if (o) return n.paths[o.pathIndex]
            }
    }
},
a = R.addFaceByPathData(r, n),
s = R.addFaceByPathData(r, e);
(new w).sweepAPI(e.paths[0], i(s), r, {

    polyPaths: [i(a)]
}), R.addFaceByPathData(r, n), (o = r.toJSON()).cachedID = t.cachedID
} catch (t) {

var l = {

    errorCode: "WebCAD Model API exception on extrudePath.",
    stack: t.stack
};
c.error(l)
}
return o
}, T.createLightSlot = function(t, e, n, o) {

var r = arguments.length > 4  &&  void 0  ! ==   arguments[4] ? arguments[4] : {
};
if (!t  ||  !e) return t;
var i = t;
try {

    var a = R.getSketchDocumentByJSON(t),
    s = 1;
    "m"  ==  a.unit  &&  (s = .01);
    var p = a;
    if (r.parentId) {

        var d = a.getChildDocument(r.parentId, !0);
        d  &&  (p = d)
    }
var f = 15 * s,
m = 8 * s,
g = 2 * s,
v = 4 * s,
y = [{

        x: 0,
        y: 0
    }, {

    x: f,
    y: 0
}, {

x: f,
y: m
}, {

x: f - g,
y: m
}, {

x: f - g,
y: m - v
}, {

x: 0,
y: m - v
}],
b = new u,
x = new h(p);
n  &&  n.forEach((function(t) {

    if (t.length > 2)
    for (var e = 0; e < t.length - 1; e++) {

        var n = p.verticeMap.contains(t[e]),
        o = p.verticeMap.contains(t[e + 1]);
        b.add(n, o, {

            smooth: !0,
            smoothSegmentInfo: x
        })
}
})), l.generateLightSlot(p, e, y, b, o, r.lightSlotId, r.slotMoldingId), (i = a.toJSON()).cachedID = t.cachedID
} catch (t) {

var w = {

    errorCode: "WebCAD Model API exception on createLightSlot.",
    stack: t.stack
};
c.error(w)
}
return i
}, T._addLightSlotInternal = function(t, e, n, o, r) {

var i = arguments.length > 5  &&  void 0  ! ==   arguments[5] ? arguments[5] : void 0,
l = 1;
"m"  ==  t.unit  &&  (l = .01);
var c = (o.width  ||  15) * l,
u = (o.height  ||  8) * l,
h = (o.blockWidth  ||  2) * l,
p = (o.blockHeight  ||  2) * l,
d = [{

        x: 0,
        y: 0
    }, {

    x: c,
    y: 0
}, {

x: c,
y: u
}, {

x: c - h,
y: u
}, {

x: c - h,
y: p
}, {

x: 0,
y: p
}],
f = 4;
u  <=  2 * l  &&  (f = 2, d = [{

        x: 0,
        y: 0
    }, {

    x: c,
    y: 0
}, {

x: c,
y: h
}, {

x: 0,
y: h
}]);
var m = null  !=  i;
i  ||  (i = new g(r.lightSlotId), t.addChildDocument(i), i.selectedPathData = {

    indicesSet: [n],
    pointsSet: [e],
    smoothMaps: []
}), n.length  !=  e.length  &&  r  &&  r.relativeIndices  &&  r.relativeIndices.length  ==  e.length  &&  (e = T._getPointsByRelativeIndices(t, r.relativeIndices), n = s.getPathIndices(t, e, P.global.VECTOR_EQUAL_TOLERANCE, !0), i.selectedPathData.indicesSet = [n], i.selectedPathData.pointsSet = [e]);
var v = void 0,
y = void 0;
if (r  &&  (r.faceMeshName  ||  r.faceMeshNames) ? (v = void 0, y = void 0) : r  &&  i.customData  &&  (i.customData.faceMeshName  ||  i.customData.faceMeshNames)  &&  (i.customData.faceMeshName  &&  (v = i.customData.faceMeshName), i.customData.faceMeshNames  &&  (y = i.customData.faceMeshNames)), v ? r.faceMeshName = v : y  &&  (r.faceMeshNames = y), r  &&  (r.faceMeshName  ||  r.faceMeshNames)) {

    var b = R.createRelativeIndicesCustomData(t, n, r);
    i.customData.relativeIndices = b.relativeIndices, i.polyId = b.polyPathIds[0], i.pathNormal = b.pathNormals[0], i.pathNormalLast = b.pathNormals[b.pathNormals.length - 1], i.selectedPathData.smoothMaps = b.smoothMaps
}
var x = a.generatSingleSlot(i, !1, d, f, !!o.flip, {

    document: t
}, m, !!o.hasLightBand, o.backgroundFaceNormal);
return x.selectedPathData = i.selectedPathData, x.customData = _.extend(x.customData, {

    width: c / l,
    height: u / l,
    blockWidth: h / l,
    blockHeight: p / l,
    hasLightBand: !!o.hasLightBand,
    pathNormal: x.pathNormal,
    pathNormalLast: x.pathNormalLast,
    flip: !!o.flip,
    backgroundFaceNormal: o.backgroundFaceNormal,
    validateNormal: r.validateNormal,
    validateNormals: r.validateNormals
}), r.faceMeshName ? x.customData.faceMeshName = r.faceMeshName : r.faceMeshNames  &&  (x.customData.faceMeshNames = r.faceMeshNames), x
}, T.createLightSlotV2 = function(t, e, n) {

var o = arguments.length > 3  &&  void 0  ! ==   arguments[3] ? arguments[3] : {
},
r = {

    webCADDocument: t,
    lightSlotId: "",
    relativeIndices: []
};
if (!t) return r;
try {

    var i = R.getSketchDocumentByJSON(t);
    if ((!e  ||  !e.path)  &&  o.relativeIndices  &&  o.relativeIndices.length > 0) {

        var a = o.relativeIndices[0].split("$")[0],
        l = i.getPolyPathByUserDefinedId(a);
        if (l) {

            var u = l.document;
            e = {

                path: T._getPointsByRelativeIndices(u, o.relativeIndices)
            }
    }
}
var h = "",
p = i;
if (o.faceMeshName) {

    var d = o.faceMeshName.split("/");
    d.pop(), h = d.pop()
} else if (o.faceMeshNames) {

var f = o.faceMeshNames[0].split("/");
f.pop(), h = f.pop()
}
if (h) {

    var m = i.getChildDocument(h, !0);
    m  &&  (p = m)
}
var g = e.path,
v = s.getPathIndices(p, g, P.global.VECTOR_EQUAL_TOLERANCE, !0),
y = T._addLightSlotInternal(p, g, v, n, o);
r.webCADDocument = i.toJSON(), r.webCADDocument.cachedID = t.cachedID, r.lightSlotId = y.docId, r.relativeIndices = y.customData.relativeIndices, r.isValid = y.vertices.length > 0
} catch (t) {

var b = {

    errorCode: "WebCAD Model API exception on createLightSlotV2.",
    stack: t.stack
};
c.error(b)
}
return r
}, T.canLightSlotsConnect = function(t, e, n) {

if (!e  ||  !n  ||  n.points.length < 2  ||  !n.validateNormal  ||  !n.faceMeshName) return !1;
var o = !1;
try {

    var r = R.getSketchDocumentByJSON(t),
    i = r.getChildDocument(e, !0);
    if (i) {

        var l = s.getPathIndices(i.parent, n.points, P.global.VECTOR_EQUAL_TOLERANCE);
        if (l  &&  l.length  ==  n.points.length) {

            n.indices = l;
            var u = R.createRelativeIndicesCustomData(r, l, n);
            u  &&  u.pathNormals.length > 0  &&  (n.pathNormal = u.pathNormals[0]), o = a.checkLightSlotsCanConnect(i, n)
        }
}
} catch (t) {

var h = {

    errorCode: "WebCAD Model API exception on canLightSlotsConnect.",
    stack: t.stack
};
c.error(h), o = !1
}
return o
}, T.getAllLightSlotsMetaData = function(t) {

if (!t) return [];
var e = [];
try {

    e = R.getSketchDocumentByJSON(t).getAllLightSlotsDocuments().map((function(t) {

        return T._getLightSlotParametersByDoc(t)
    }))
} catch (t) {

var n = {

    errorCode: "WebCAD Model API exception on getAllLightSlotsMetaData.",
    stack: t.stack
};
c.error(n)
}
return e
}, T._getLightSlotParametersByDoc = function(t) {

return {

    path: t.selectedPathData.pointsSet[0],
    parameters: {

        flip: !!t.customData.flip,
        hasLightBand: !!t.customData.hasLightBand,
        width: t.customData.width,
        height: t.customData.height,
        blockWidth: t.customData.blockWidth,
        blockHeight: t.customData.blockHeight,
        backgroundFaceNormal: t.customData.backgroundFaceNormal
    },
options: {

    lightSlotId: t.docId,
    relativeIndices: t.customData.relativeIndices,
    faceMeshName: t.customData.faceMeshName,
    faceMeshNames: t.customData.faceMeshNames,
    validateNormal: t.customData.validateNormal,
    validateNormals: t.customData.validateNormals
},
error: -1
}
}, T.getLightSlotParameters = function(t, e) {

if (!t) return {

    error: "LightSlot not found."
};
try {

    var n = R.getSketchDocumentByJSON(t).getChildDocument(e, !0);
    return n  &&  n.vertices.length > 0 ? T._getLightSlotParametersByDoc(n) : {

        error: "LightSlot not found."
    }
} catch (t) {

var o = {

    errorCode: "WebCAD Model API exception on getLightSlotParameters.",
    stack: t.stack
};
c.error(o)
}
return {

    error: "LightSlot not found."
}
}, T.setDocumentParameters = function(t, e) {

var n = arguments.length > 2  &&  void 0  ! ==   arguments[2] ? arguments[2] : {
},
o = t;
if (!t) return o;
try {

    var r = R.getSketchDocumentByJSON(t),
    i = r.getChildDocument(e, !0);
    if (!i) return {

        error: "LightSlot not found."
    };
for (var a in n) i.customData.hasOwnProperty(a)  &&  (i.customData[a] = n[a]);
(o = r.toJSON()).cachedID = t.cachedID
} catch (t) {

var s = {

    errorCode: "WebCAD Model API exception on setLightSlotParameters.",
    stack: t.stack
};
c.error(s)
}
return o
}, T.editLightSlot = function(t, e, n) {

var o = t;
if (!t  ||  !e  ||  !n) return t;
try {

    var r = R.getSketchDocumentByJSON(t),
    i = r.getChildDocument(e, !0);
    i.isDuringFastComputation = t.isDuringFastComputation;
    var a = i.customData.relativeIndices  ||  [],
    s = i;
    if (a.length > 0)
    for (var l = [], u = [], h = 0; h < a.length; ++h) {

        var p = a[h].split("$");
        if (3  ==  p.length) {

            var d = i.parent.getPolyPathByUserDefinedId(p[0]);
            if (d) {

                var f = d.get(p[1]);
                f  &&  (u.push(f.indices[p[2]]), l.push(i.parent.vertices[f.indices[p[2]]]))
            }
    }
}
var m = {

    flip: null  !=  n.flip ? n.flip : i.customData.flip,
    hasLightBand: null  !=  n.hasLightBand ? n.hasLightBand : i.customData.hasLightBand,
    width: null  !=  n.width ? n.width : i.customData.width,
    height: null  !=  n.height ? n.height : i.customData.height,
    blockWidth: null  !=  n.blockWidth ? n.blockWidth : i.customData.blockWidth,
    blockHeight: null  !=  n.blockHeight ? n.blockHeight : i.customData.blockHeight,
    backgroundFaceNormal: null  !=  n.backgroundFaceNormal ? n.backgroundFaceNormal : i.customData.backgroundFaceNormal
},
g = i.getFPMaterialData();
T._addLightSlotInternal(i.parent, i.selectedPathData.pointsSet[0], i.selectedPathData.indicesSet[0], m, {

    lightSlotId: i.docId,
    relativeIndices: i.customData.relativeIndices
}, s), i.setFPMaterialData(g), (o = r.toJSON()).cachedID = t.cachedID
} catch (t) {

var v = {

    errorCode: "WebCAD Model API exception on editLightSlot.",
    stack: t.stack
};
c.error(v)
}
return o
}, T._getLightBandParametersByDoc = function(t) {

var e = i.getIndicesFromRefPathSet(t.customData.refPaths);
return {

    parameters: {

        flip: !!t.customData.flipped
    },
path: e.points,
options: {

    lightBandId: t.docId,
    relativeIndices: t.customData.relativeIndices,
    faceMeshName: t.customData.faceMeshName,
    faceMeshNames: t.customData.faceMeshNames
},
error: -1
}
}, T.getLightBandParameters = function(t, e) {

if (!t) return {

    error: "LightBand not found."
};
try {

    var n = R.getSketchDocumentByJSON(t).getChildDocument(e, !0);
    return n  &&  n.vertices.length > 0 ? T._getLightBandParametersByDoc(n) : {

        error: "LightBand not found."
    }
} catch (t) {

var o = {

    errorCode: "WebCAD Model API exception on getLightBandParameters.",
    stack: t.stack
};
c.error(o)
}
return {

    error: "LightBand not found."
}
}, T.getAllLightBandsMetaData = function(t) {

if (!t) return [];
var e = [];
try {

    e = R.getSketchDocumentByJSON(t).getAllLightBandsDocuments().map((function(t) {

        return T._getLightBandParametersByDoc(t)
    }))
} catch (t) {

var n = {

    errorCode: "WebCAD Model API exception on getAllLightBandsMetaData.",
    stack: t.stack
};
c.error(n)
}
return e
}, T.canLightBandsConnect = function(t, e, n) {

if (!e  ||  !n  ||  n.points.length < 2  ||  !n.validateNormal  ||  !n.faceMeshName) return !1;
var o = !1;
try {

    var r = R.getSketchDocumentByJSON(t).getChildDocument(e, !0);
    if (r) {

        var a = s.getPathIndices(r.parent, n.points, P.global.VECTOR_EQUAL_TOLERANCE);
        a  &&  a.length  ==  n.points.length  &&  (n.indices = a, o = i.canLightBandsConnect(r, n))
    }
} catch (t) {

var l = {

    errorCode: "WebCAD Model API exception on canMoldingsConnect.",
    stack: t.stack
};
c.error(l), o = !1
}
return o
}, T._addLightBandInternal = function(t, e, n, o, r) {

var a = arguments.length > 5  &&  void 0  ! ==   arguments[5] ? arguments[5] : void 0;
a  ||  (a = new m(r.lightBandId), t.addChildDocument(a)), n.length  !=  e.length  &&  r  &&  r.relativeIndices  &&  r.relativeIndices.length  ==  e.length  &&  (e = T._getPointsByRelativeIndices(t, r.relativeIndices), n = s.getPathIndices(t, e, P.global.VECTOR_EQUAL_TOLERANCE, !0));
var l = void 0,
c = void 0;
if (r  &&  (r.faceMeshName  ||  r.faceMeshNames) ? (l = void 0, c = void 0) : r  &&  a.customData  &&  (a.customData.faceMeshName  ||  a.customData.faceMeshNames)  &&  (a.customData.faceMeshName  &&  (l = a.customData.faceMeshName), a.customData.faceMeshNames  &&  (c = a.customData.faceMeshNames)), l ? r.faceMeshName = l : c  &&  (r.faceMeshNames = c), r  &&  (r.faceMeshName  ||  r.faceMeshNames)) {

    var u = R.createRelativeIndicesCustomData(t, n, r);
    a.customData.relativeIndices = u.relativeIndices, a.customData.polyPathIds = u.polyPathIds, a.customData.polyPathNormalNegates = u.polyPathNormalNegates
}
var h = i.getSelectedPaths(n, void 0, a.customData.polyPathIds, a.customData.polyPathNormalNegates),
p = i.createLightBand(void 0, t, h, o.flip, !1, a);
return p  &&  (p.customData = _.extend(p.customData, {

    flipped: !!o.flip,
    validateNormal: r.validateNormal,
    validateNormals: r.validateNormals
}), r.faceMeshName ? p.customData.faceMeshName = r.faceMeshName : r.faceMeshNames  &&  (p.customData.faceMeshNames = r.faceMeshNames), 0  ==  p.vertices.length  &&  t.removeChildDocument(p)), p
}, T.createLightBandV2 = function(t, e, n) {

var o = arguments.length > 3  &&  void 0  ! ==   arguments[3] ? arguments[3] : {
},
r = {

    webCADDocument: t,
    lightBandId: "",
    relativeIndices: []
};
if (!t) return r;
try {

    var i = R.getSketchDocumentByJSON(t);
    if ((!e  ||  !e.path)  &&  o.relativeIndices  &&  o.relativeIndices.length > 0) {

        var a = o.relativeIndices[0].split("$")[0],
        l = i.getPolyPathByUserDefinedId(a);
        if (l) {

            var u = l.document;
            e = {

                path: T._getPointsByRelativeIndices(u, o.relativeIndices)
            }
    }
}
var h = "",
p = i;
if (o.faceMeshName) {

    var d = o.faceMeshName.split("/");
    d.pop(), h = d.pop()
} else if (o.faceMeshNames) {

var f = o.faceMeshNames[0].split("/");
f.pop(), h = f.pop()
}
if (h) {

    var m = i.getChildDocument(h, !0);
    m  &&  (p = m)
}
var g = e.path,
v = s.getPathIndices(p, g, P.global.VECTOR_EQUAL_TOLERANCE, !0),
y = T._addLightBandInternal(p, g, v, n, o);
r.webCADDocument = i.toJSON(), r.webCADDocument.cachedID = t.cachedID, r.lightBandId = y.docId, r.relativeIndices = y.customData.relativeIndices, r.isValid = y.vertices.length > 0
} catch (t) {

var b = {

    errorCode: "WebCAD Model API exception on createLightBandV2.",
    stack: t.stack
};
c.error(b)
}
return r
}, T.editLightBand = function(t, e, n) {

var o = t;
if (!t  ||  !e  ||  !n) return t;
try {

    var r = R.getSketchDocumentByJSON(t),
    a = r.getChildDocument(e, !0),
    s = {

        flip: null  !=  n.flip ? n.flip : a.customData.flipped
    },
l = i.getIndicesFromRefPathSet(a.customData.refPaths),
u = {

    relativeIndices: a.customData.relativeIndices  ||  [],
    faceMeshName: a.customData.faceMeshName,
    faceMeshNames: a.customData.faceMeshNames  ||  [],
    validateNormal: a.customData.validateNormal,
    validateNormals: a.customData.validateNormals  ||  []
};
T._addLightBandInternal(a.parent, l.points, l.indices, s, u, a), (o = r.toJSON()).cachedID = t.cachedID
} catch (t) {

var h = {

    errorCode: "WebCAD Model API exception on editLightBand.",
    stack: t.stack
};
c.error(h)
}
return o
}, T.addLightBand = function(t, e, n, o) {

if (!t  ||  !e) return t;
null  ==  o  &&  (o = {
});
var r = t;
try {

    var a = R.getSketchDocumentByJSON(t),
    l = a;
    if (o.parentId) {

        var u = a.getChildDocument(o.parentId, !0);
        u  &&  (l = u)
    }
var h = s.getPathIndices(l, e, P.global.VECTOR_EQUAL_TOLERANCE, !0),
p = i.getSelectedPaths(h);
i.createLightBand(void 0, l, p, n), (r = a.toJSON()).cachedID = t.cachedID
} catch (t) {

var d = {

    errorCode: "WebCAD Model API exception on addLightBand.",
    stack: t.stack
};
c.error(d)
}
return r
}, T.generateLightBandObjStr = function(t, e) {

var n = "";
try {

    var o = R.getSketchDocumentByJSON(t);
    n = (n = i.generateLightBandObjStr(o, e)).map((function(t) {

        return t.objStr
    }))
} catch (t) {

var r = {

    errorCode: "WebCAD Model API exception on generateLightBandObjStr.",
    stack: t.stack
};
c.error(r), n = ""
}
return n
}, T.generateLightBandObjStrV2 = function(t, e) {

var n = "";
try {

    var o = R.getSketchDocumentByJSON(t);
    n = i.generateLightBandObjStr(o, e)
} catch (t) {

var r = {

    errorCode: "WebCAD Model API exception on generateLightBandObjStr.",
    stack: t.stack
};
c.error(r), n = ""
}
return n
}, T.generateLightBandOverallLength = function(t) {

var e = 0;
try {

    var n = R.getSketchDocumentByJSON(t);
    e = i.generateLightBandOverallLength(n)
} catch (t) {

var o = {

    errorCode: "WebCAD Model API exception on generateLightBandOverallLength.",
    stack: t.stack
};
c.error(o), e = 0
}
return e
}, T.generateLightBandProjection = function(t, e) {

var n = [];
try {

    var o = R.getSketchDocumentByJSON(t);
    n = i.generateLightBandProjection(o, e)
} catch (t) {

var r = {

    errorCode: "WebCAD Model API exception on generateLightBandProjection.",
    stack: t.stack
};
c.error(r), n = []
}
return n
}, T.getGraphicsData = function(t, e, n) {

if (t) {

    var o = {
    };
try {

    var r = R.getSketchDocumentByJSON(t),
    i = t.customData.cachedData;
    i  &&  ((n = n  ||  {
    }).updatedIds = i.updatedIds), o = r.getGraphicsData(!0, !0, e, n), i  &&  (o.removedGroupDocIds = i.removedIds, delete t.customData.cachedData)
} catch (t) {

var a = {

    errorCode: "WebCAD Model API exception on getGraphicsData.",
    stack: t.stack
};
c.error(a)
}
return o
}
}, T.updateGraphicsDataByChild = function(t, e, n, o) {

if (t) {

    var r = e;
    try {

        var i = T.getChildGraphicsData(t, n, o),
        a = R.getSketchDocumentByJSON(t).getChildDocument(n, !0);
        if (a  &&  i) {

            var s = [a.docId];
            a.getAllChildDocuments().forEach((function(t) {

                s.push(t.docId)
            }));
        var l = new Map,
        u = new Map;
        e.faces.forEach((function(t, e) {

            !t.sketchModelData  ||  t.sketchModelData.documentId  &&  s.includes(t.sketchModelData.documentId)  ||  l.set(e, t)
        })), i.faces.forEach((function(t, e) {

        l.set(t.meshKey, t)
    })), e.edges.forEach((function(t, e) {

    !t.sketchModelData  ||  t.sketchModelData.documentId  &&  s.includes(t.sketchModelData.documentId)  ||  u.set(e, t)
})), i.edges.forEach((function(t, e) {

u.set(t.meshKey, t)
})), r.faces = l, r.edges = u
} else {

var h = new Map,
p = new Map;
e.faces.forEach((function(t, e) {

    t.sketchModelData  &&  t.sketchModelData.documentId  !=  n  &&  !e.includes(n)  &&  h.set(e, t)
})), e.edges.forEach((function(t, e) {

t.sketchModelData  &&  t.sketchModelData.documentId  !=  n  &&  !e.includes(n)  &&  p.set(e, t)
})), r.faces = h, r.edges = p
}
} catch (t) {

var d = {

    errorCode: "WebCAD Model API exception on updateGraphicsDataByChild.",
    stack: t.stack
};
c.error(d)
}
}
}, T.getAffectedChildIds = function(t, e) {

var n = arguments.length > 2  &&  void 0  ! ==   arguments[2]  &&  arguments[2],
o = [];
if (!t) return o;
try {

    var r = R.getSketchDocumentByJSON(t).getChildDocument(e, !0);
    r  &&  (n ? r.getAllChildDocuments().forEach((function(t) {

        o.push(t.docId)
    })) : Object.values(r.children).forEach((function(t) {

    o.push(t.docId)
})))
} catch (t) {

var i = {

    errorCode: "WebCAD Model API exception on getAffectedChildIds.",
    stack: t.stack
};
c.error(i)
}
return o
}, T.getChildGraphicsData = function(t, e, n) {

if (t) {

    var o = {
    };
try {

    o = R.getSketchDocumentByJSON(t).getChildDocument(e, !0).getGraphicsData(!0, !0, n)
} catch (t) {

var r = {

    errorCode: "WebCAD Model API exception on getChildGraphicsData.",
    stack: t.stack
};
c.error(r)
}
return o
}
}, T.removeChildDocument = function(t, e) {

if (!t  ||  !e) return t;
var n = t;
try {

    var o = R.getSketchDocumentByJSON(t),
    r = e;
    e.docId  &&  (r = e.docId), o.getChildDocument(r, !0).parent.removeChildDocument(r), (n = o.toJSON()).cachedID = t.cachedID
} catch (t) {

var i = {

    errorCode: "WebCAD Model API exception on removeChildDocument.",
    stack: t.stack
};
c.error(i)
}
return n
}, T.setMoldingMaterialData = function(t, e, n) {

if (!t) return t;
var o = t;
try {

    var r = R.getSketchDocumentByJSON(t),
    i = r.getChildDocument(e, !0);
    i  &&  i.setMaterialData(n), (o = r.toJSON()).cachedID = t.cachedID
} catch (t) {

var a = {

    errorCode: "WebCAD Model API exception on setMoldingMaterialData.",
    stack: t.stack
};
c.error(a)
}
return o
}, T.getMoldingMaterialData = function(t, e) {

if (!t) return t;
try {

    var n = R.getSketchDocumentByJSON(t).getChildDocument(e, !0);
    return n ? n.customData.fpMaterialData  ||  n.customData.materialData : void 0
} catch (t) {

var o = {

    errorCode: "WebCAD Model API exception on getMoldingMaterialData.",
    stack: t.stack
};
c.error(o)
}
}, T.setFPMaterialData = function(t, e, n, o) {

if (!t) return t;
var r = t;
n = n  ||  {
};
try {

    var i = R.getSketchDocumentByJSON(t);
    i.setFPMaterialData(e, n), (r = i.toJSON()).cachedID = t.cachedID
} catch (t) {

var a = {

    errorCode: "WebCAD Model API exception on setFPMaterialData.",
    stack: t.stack
};
c.error(a)
}
return r
}, T.setCurrentMaterialAsDefault = function(t) {

if (!t) return t;
var e = t;
try {

    var n = R.getSketchDocumentByJSON(t);
    n.setCurrentMaterialAsDefault(), (e = n.toJSON()).cachedID = t.cachedID
} catch (t) {

var o = {

    errorCode: "WebCAD Model API exception on setCurrentMaterialsAsDefault.",
    stack: t.stack
};
c.error(o)
}
return e
}, T.isCurrentMaterialDefault = function(t) {

var e = !0;
if (!t) return e;
try {

    e = R.getSketchDocumentByJSON(t).isCurrentMaterialDefault()
} catch (t) {

var n = {

    errorCode: "WebCAD Model API exception on isCurrentMaterialDefault.",
    stack: t.stack
};
c.error(n)
}
return e
}, T.export2DProjection = function(t, e, n) {

var r;
try {

    var i = R.getSketchDocumentByJSON(t);
    r = new o(i).generate(e, n)
} catch (t) {

var a = {

    errorCode: "WebCAD Model API exception on export2DProjection.",
    stack: t.stack
};
c.error(a), r = void 0
}
return r
}, T.getSurffaceArea = function(t, e) {

var n = 0;
try {

    n = R.getSketchDocumentByJSON(t).getSurffaceArea(e)
} catch (t) {

var o = {

    errorCode: "WebCAD Model API exception on getSurffaceArea.",
    stack: t.stack
};
c.error(o), n = 0
}
return n
}, T.createPreloadBoxDocument = function(t, e, n) {

var o = {
};
try {

    var r = new p,
    i = [];
    i.push(new THREE.Vector3(-t / 2, -e / 2, 0)), i.push(new THREE.Vector3(t / 2, -e / 2, 0)), i.push(new THREE.Vector3(t / 2, e / 2, 0)), i.push(new THREE.Vector3(-t / 2, e / 2, 0)), i.push(new THREE.Vector3(-t / 2, -e / 2, 0));
    var a = R.addFaceByPathData(r, {

        xRay: (new THREE.Vector3).subVectors(i[1], i[0]),
        plane: (new THREE.Plane).setFromCoplanarPoints(i[0], i[1], i[2]),
        paths: [i]
    }),
s = a.paths,
l = a.polyPlane;
if (l  &&  s) {

    var u = l.faceContainsPath3d(s);
    if (u) {

        var h = l.paths[u.pathIndex],
        d = new x(r);
        d.selectedPaths = [h], d.doExtrusionWithValue(n), r.getPolyPathes().forEach((function(t) {

            t.validateTargetNormal()
        }))
}
}
o = r.toJSON()
} catch (t) {

var f = {

    errorCode: "WebCAD Model API exception on createPreloadBoxDocument.",
    stack: t.stack
};
c.error(f)
}
return o
}, T.migrateIndexMaterialDatas = function(t, e, n) {

if (!t  ||  !e  ||  !n  ||  e.length  ! ==   n.length) return t;
var o = t;
try {

    for (var r = R.getSketchDocumentByJSON(t), i = T.createFaceList(r), a = 0; a < e.length; a++) {

        var s = e[a],
        l = n[a];
        if ("string"  ==  typeof s)
        for (var u in r.children) {

            var h = r.children[u];
            h.docId  ==  s  &&  (h.customData.fpMaterialData = l)
        } else {

        var p = i[s];
        if (void 0   == =  p) continue;
        p.forEach((function(t) {

            t.customData.fpMaterialData = l
        }))
}
}(o = r.toJSON()).cachedID = t.cachedID
} catch (t) {

var d = {

    errorCode: "WebCAD Model API exception on migrateIndexMaterialDatas.",
    stack: t.stack
};
c.error(d)
}
return o
}, T.createFaceList = function(t) {

var e = {
};
try {

    for (var n = 0, o = t.polyPlanes, i = [], a = 0; a < o.length; a++)
    for (var s = o[a], l = 0; l < s.length; l++) {

        var u = s.get(l);
        u.isSmoothFace() ? (u.polyPlane = s, i.push(u)) : ((d = e[n]  ||  []).push(u), e[n] = d, n++)
    }
// Class: h
var h = function(t) {

    for (var e = []; t.length > 0;) {

        var n = t.pop(),
        o = r.getAllConnectedSmoothFace(t, n);
        e.push(o)
    }
return e
}(i);
for (l = 0; l < h.length; l++) {

    var p = h[l],
    d = e[n]  ||  [];
    do {

        d.push(p), p = p.rightChain
    } while (null  !=  p);
e[n] = d, n++
}
} catch (t) {

var f = {

    errorCode: "WebCAD Model API exception on createFaceList.",
    stack: t.stack
};
c.error(f), e = {
}
}
return e
}, T.lineIntersectionPoints = function(t, e, n, o, r) {

var i = void 0;
try {

    var a = new p;
    a.fromJSON(t), e  &&  a.applyMatrix(e), i = a.lineIntersectionPoints(n, o, r)
} catch (t) {

var s = {

    errorCode: "WebCAD Model API exception on lineIntersectionPoints.",
    stack: t.stack
};
c.error(s)
}
return i
}, T.setMoldingMaterialData = function(t, e, n) {

if (!t) return t;
var o = t;
try {

    var r = R.getSketchDocumentByJSON(t),
    i = r.getChildDocument(e, !0);
    i  &&  i.setMaterialData(n), (o = r.toJSON()).cachedID = t.cachedID
} catch (t) {

var a = {

    errorCode: "WebCAD Model API exception on setMoldingMaterialData.",
    stack: t.stack
};
c.error(a)
}
return o
}, T.validateBodyFaceNormals = function(t) {

if (!t) return t;
var e = t;
try {

    var n = R.getSketchDocumentByJSON(t);
    n.getPolyPathes().forEach((function(t) {

        t.validateTargetNormal()
    })), (e = n.toJSON()).cachedID = t.cachedID
} catch (t) {

var o = {

    errorCode: "WebCAD Model API exception on validateBodyFaceNormals.",
    stack: t.stack
};
c.error(o)
}
return e
}, T.getConsistentFaceIds = function(t, e) {

var n = !(arguments.length > 2  &&  void 0  ! ==   arguments[2])  ||  arguments[2];
if (!t) return t;
var o = [];
try {

    var r = R.getSketchDocumentByJSON(t),
    i = r.getPolyPathes(!0),
    a = r.getPolyPathByGraphicsPath(e);
    if (!a) return o;
    i.forEach((function(t) {

        var r = t.getGraphicsPath(),
        i = t.document;
        if (r  ! ==   e  &&  D.isSameDirection(t.targetNormal, a.targetNormal)  &&  t.plane  &&  a.plane  &&  k.isTheSamePlane(t.plane, a.plane)  &&  (!n  ||  i.isLightSlotDocument())) {

            for (var s = !1, l = 0; l < t.length; ++l) {

                for (var c = t.get(l), u = 0; u < a.length; ++u) {

                    for (var h = a.get(u), p = 0; p < h.indices.length - 1  &&  !(s = s  ||  c.containsOverlapSegment(a.document, h.indices[p], h.indices[p + 1])); ++p);
                    if (s) break
                }
            if (s) break
        }
    s  &&  o.push(t.getGraphicsPath())
}
}))
} catch (t) {

var s = {

    errorCode: "WebCAD Model API exception on getConsistentFaceIds.",
    stack: t.stack
};
c.error(s)
}
return o
}, T.getMoldingMaterialData = function(t, e) {

if (!t) return t;
try {

    var n = R.getSketchDocumentByJSON(t).getChildDocument(e, !0);
    return n ? n.customData.fpMaterialData  ||  n.customData.materialData : void 0
} catch (t) {

var o = {

    errorCode: "WebCAD Model API exception on getMoldingMaterialData.",
    stack: t.stack
};
c.error(o)
}
}, T.getPathsOnPlane = function(t, e, n, o, r) {

var i = new p;
if (i.fromJSON(t), e  &&  i.applyMatrix(e), r  &&  r.searchChildren) {

    var a = i.getAllContainedPlanes(n, o),
    s = [];
    return a.forEach((function(t) {

        s = s.concat(t.get3DPaths(r))
    })), s
}
var l = i.containsPlane(n, o);
return l ? l.get3DPaths(r) : []
}, T.getSegmentSubPath = function(t, e, n) {

if (t  &&  !(e.length < 2)  &&  n) {

    var o = new p;
    o.fromJSON(t);
    var r = o.getChildDocument(n, !0);
    r  ||  (r = o);
    var i = s.getPathIndices(r, e, P.global.VECTOR_EQUAL_TOLERANCE);
    if (i) {

        for (var a = r.getSegmentSubPath(i), l = a.map((function(t) {

            if (t  &&  t.polyPath) return t.polyPath.getGraphicsPath()
        })), c = new Map, u = 0; u < l.length; ++u) {

        var h = void 0;
        a[u]  &&  a[u].polyPath  &&  a[u].polyPath.polyPlane  &&  a[u].polyPath.polyPlane.plane  &&  (h = a[u].polyPath.polyPlane.plane.normal), c.set(l[u], h)
    }
return c
}
}
}, T.setSnappingPlanes = function(t, e) {

if (!t) return t;
var n = t;
try {

    var o = R.getSketchDocumentByJSON(t);
    o.setSnappingPlanes(e), (n = o.toJSON()).cachedID = t.cachedID
} catch (t) {

var r = {

    errorCode: "WebCAD Model API exception on setSnappingPlanes.",
    stack: t.stack
};
c.error(r)
}
return n
}, T.setSnappingPlanesByPlane = function(t, e) {

if (!t) return t;
var n = t;
try {

    var o = R.getSketchDocumentByJSON(t);
    o.setSnappingPlanesByPlane(e), (n = o.toJSON()).cachedID = t.cachedID
} catch (t) {

var r = {

    errorCode: "WebCAD Model API exception on setSnappingPlanesByPlane.",
    stack: t.stack
};
c.error(r)
}
return n
}, T.getMaterialData = function(t) {

var e = {
};
try {

    var n = R.getSketchDocumentByJSON(t),
    o = T.createFaceList(n);
    for (var r in o) e[r] = o[r][0].customData.materialId
} catch (t) {

var i = {

    errorCode: "WebCAD Model API exception on getMaterialData.",
    stack: t.stack
};
c.error(i), e = {
}
}
return e
}, T.getUVConsistentInfo = function(t, e) {

var n = {
};
try {

    if (!e  ||  e.length  <=  0) return n;
    var o = R.getSketchDocumentByJSON(t),
    i = e[0],
    a = o.getPolyPathByGraphicsPath(i);
    if (a) {

        var s = [];
        s.push(a);
        for (var l = 1; l < e.length; l++) {

            var u = o.getPolyPathByGraphicsPath(e[l]);
            u  &&  u.document  ==  a.document  &&  s.push(u)
        }
    n = r.getUVConsistentInfo(o, s)
}
} catch (t) {

var h = {

    errorCode: "WebCAD Model API exception on getUVConsistentInfo.",
    stack: t.stack
};
c.error(h), n = {
}
}
return n
}, T.exportObj = function(t, e) {

var n = "";
try {

    n = R.getSketchDocumentByJSON(t).toObjStr(e)
} catch (t) {

var o = {

    errorCode: "WebCAD Model API exception on exportObj.",
    stack: t.stack
};
c.error(o), n = ""
}
return n
}, T.cleanUpWebCADDocument = function(t, e, n) {

var o = {

    documentJSON: t
};
if (!t) return o;
try {

    var r = R.getSketchDocumentByJSON(t),
    i = n / 180 * Math.PI;
    (p = new THREE.Quaternion).setFromAxisAngle(new THREE.Vector3(0, 0, 1), -i);
    var a = new THREE.Vector3(e.x, e.y, e.z),
    s = new THREE.Vector3(1, 1, 1),
    l = new THREE.Matrix4;
    l.compose(a, p, s), P.global.setByUnit("m"), r.unit = "m", r.applyMatrix(l), r.cleanUp();
    var u = new THREE.Matrix4,
    h = new THREE.Matrix4;
    h.makeRotationZ(i), u = h.clone();
    var p, d = r.getModelBounding(u),
    f = d.center(),
    m = d.size(),
    g = new THREE.Matrix4;
    g.setPosition(new THREE.Vector3(-f.x, -f.y, -f.z + .5 * m.z)), u.multiplyMatrices(g, u), r.applyMatrix(u), (p = new THREE.Quaternion).setFromAxisAngle(new THREE.Vector3(0, 0, 1), -i), f.applyQuaternion(p), o.x = f.x, o.y = f.y, o.z = f.z - .5 * m.z, o.XLength = m.x, o.YLength = m.y, o.ZLength = m.z, o.documentJSON = r.toJSON(), o.documentJSON.cachedID = t.cachedID
} catch (t) {

var v = {

    errorCode: "WebCAD Model API exception on migrateToRemoveInvalidPolyPaths.",
    stack: t.stack
};
c.error(v)
}
return o
}, T.createSnappingOBJ = function(t) {

try {

    var e = R.getSketchDocumentByJSON(t).getSnappingPlanes();
    if (!e  ||  e.length  <=  0) return;
    var n = new p;
    n.isDuringFastComputation = t.isDuringFastComputation;
    for (var o = [], r = 0, i = e.length; r < i; r++) {

        var a = e[r],
        s = a.get3DPath(),
        l = new v(a.polyPlane.xRay, a.polyPlane.plane, s, a.targetNormal, a.customData);
        o.push(l)
    }
var u = o.length;
if (u > 0)
for (var h = 0; h < u; h++) l = o[h], n.addFaceData(l, y.AddFaceOperationEnum.none, {

    noSimplify: !0,
    noCheckPath: !0
});
return n.toObjStr(!1, !0).replace(/\t/g, "")
} catch (t) {

var d = {

    errorCode: "WebCAD Model API exception on createSnappingOBJ.",
    stack: t.stack
};
return void c.error(d)
}
}, T.getSnappingFaces = function(t) {

return R.getSketchDocumentByJSON(t).getSnappingPlanes().map((function(t) {

    var e = t.get3DPath();
    return e.normal = t.polyPlane.plane.normal.clone(), e
}))
}, T.mergeFaces = function(t, e) {

return E.mergeFaces(t, e)
}, T.unionFaces = function(t, e) {

return E.unionFaces(t, e)
}, T.subtractFaces = function(t, e) {

return E.subtractFaces(t, e)
}, T.intersectFaces = function(t, e) {

return E.intersectFaces(t, e)
}, T.getContours = function(t) {

return E.getContours(t, P.global.CLIPPER_SCALE_FACTOR)
}, T.getFacesArea = function(t) {

return E.getFacesArea(t, P.global.CLIPPER_SCALE_FACTOR)
}, T.pathContainsPath = function(t, e, n) {

return E.pathContainsPath(t, e, void 0, n)
}
}, function(t, e, n) {

"use strict";
var o = n(20),
r = n(5),
i = (n(10), n(0)),
a = (n(2), n(19)),
s = n(1),
l = n(4),
c = (n(18), n(17)),
u = (new r.Plane).setFromNormalAndCoplanarPoint(new r.Vector3(0, 0, 1), new r.Vector3);
u.xRay = new r.Vector3(1, 0, 0);
// Class: h
var h = function(t) {

    this.document = t
};
h.prototype._round = function(t) {

    return Math.round(1e3 * t) / 1e3
}, h.prototype.generate = function(t, e) {

var n = this,
h = (t = t  ||  u).normal,
p = t.coplanarPoint(),
d = this.document.getPolyplanesForProjection(),
f = [],
m = [],
g = new Map,
v = void 0,
y = e  &&  e.bodyFaceName;
y  &&  (v = this.document.getPolyPathByGraphicsPath(y));
var b = {
};
v  &&  this.document.getConnectedPolyPaths(v, b);
var x = Object.values(b).map((function(t) {

    return t.getGraphicsPath()
}));
d.forEach((function(t) {

    var e = t.paths.filter((function(t) {

        return !1  ! ==   t.customData.visible
    }));
if (t  &&  !(e.length  <=  0))
if (!t.plane  ||  !s.isNormalParallel(h, t.plane.normal, .001)  ||  1   == =  e.length  &&  e[0].isSmoothFace()) {

    !t.plane  ||  s.isNormalPerpendicular(h, t.plane.normal, .001)  ||  1   == =  e.length  &&  e[0].isSmoothFace()  ||  m.push(t);
    for (var n = e, o = 0, r = n.length; o < r; o++) {

        var i = n[o];
        if (i.isSmoothFace()) {

            var a = g.get(i.document);
            a  ||  (a = [], g.set(i.document, a)), a.push(i)
        }
}
} else f.push(t)
}));
var w = [];
g.forEach((function(t, e) {

    var n = new Set;
    i.sortSmoothPaths(t.slice(), !0);
    for (var o = 0, r = t.length; o < r; o++) {

        var a = t[o];
        if (!n.has(a)) {

            var s = a.getGraphicsPath();
            if (!y  ||  x.includes(s)) {

                var l = i.getChainedPolyPaths(a);
                l.forEach((function(t) {

                    n.add(t)
                })), w.push(l)
        }
}
}
}));
var P = function(e, n) {

    var o = {
    };
o.graphicsPath = n.polyPath.getGraphicsPath();
var r = i.getSmoothEdgeSet(n.polyPath),
a = [];
return r.forEach((function(n) {

    var o = [];
    n.forEach((function(t) {

        o.push(e.document.vertices[t])
    }));
var r = i.projection2DPaths(t, [o]);
r = i.simplifyPath(r, c.SCALE_FACTOR), a.push(r[0])
})), o.isCopyPath = !1, delete n.polyPath, o.paths = n, o.smoothEdgeSet = a, o
},
E = f.map((function(e) {

    var o = {
    };
o.plane = e.plane;
var r = e.get(0);
if (r) {

    var i = r.get3DPath();
    if (i.length > 0) {

        var a = i[0][0];
        o.distanceWithDirection = t.distanceToPoint(a)
    }
}
o.distance = null  !=  o.distanceWithDirection ? Math.abs(o.distanceWithDirection) : Math.abs(e.plane.distanceToPoint(p)), o.distance = n._round(o.distance);
var s = [],
l = {
};
y  &&  (l.bodyFaceNames = x);
for (var c = e.getProjectedPaths(t, l), u = 0; u < c.length; u++) {

    var h = c[u];
    s.push(P(e, h))
}
return o.paths = s, o.isLightSlot = !!e.document  &&  e.document.isLightSlotDocument(), o.isLightBand = !!e.document  &&  e.document.isLightbandDocument(), o.isMolding = !!e.document  &&  e.document.isMoldingDocument(), o.docId = e.document ? e.document.docId : "", o
})),
S = m.map((function(e) {

    var o = {
    };
o.plane = e.plane;
var r = 0,
i = 0,
a = void 0;
e.paths.forEach((function(t) {

    var e = t.get3DPath();
    if (!a  &&  e.length > 0) {

        var n = l.getPolygonBoundingBox3d(e[0]);
        n  &&  (a = n.center)
    }
e.forEach((function(t) {

    t.forEach((function(t) {

        i  +=  t.z, r++
    }))
}))
})), o.distance = r > 0 ? i / r : 0, o.distance = n._round(o.distance), o.distanceWithDirection = t.distanceToPoint(a);
var s = [],
c = {
};
y  &&  (c.bodyFaceNames = x);
for (var u = e.getProjectedPaths(t, c), h = 0; h < u.length; h++) {

    var p = u[h];
    s.push(P(e, p))
}
return o.paths = s, o.isLightSlot = !!e.document  &&  e.document.isLightSlotDocument(), o.isLightBand = !!e.document  &&  e.document.isLightbandDocument(), o.isMolding = !!e.document  &&  e.document.isMoldingDocument(), o.docId = e.document ? e.document.docId : "", o
}));
E = E.concat(S);
// Class: D
var D = function(t) {

    return t.reduce((function(t, e) {

        return t.concat(e)
    }), [])
},
k = [];
w.forEach((function(e) {

    var o = [],
    i = 0,
    s = 0,
    l = [],
    c = !1,
    u = !1,
    h = !1,
    p = "";
    if (e.forEach((function(e) {

        var n = e.projectTo2dPath(t);
        a.simplifyPath(n).forEach((function(t) {

            o.push(t)
        })), e.document  &&  (c = e.document.isMoldingDocument(), u = e.document.isLightSlotDocument(), h = e.document.isLightbandDocument(), p = e.document.docId), e.get3DPath().forEach((function(t) {

        t.forEach((function(t) {

            i  +=  t.z, s++
        }))
}))
})), !(0   == =  s  ||  o.length  <=  0)) {

var d = {

    strictlySimple: !1,
    subjectFillType: ClipperLib.PolyFillType.pftNonZero,
    clipFillType: ClipperLib.PolyFillType.pftNonZero
},
f = a.doBoolean(o[0], D(o.slice(1)), ClipperLib.ClipType.ctUnion, d);
if (!(f.length  <=  0)) {

    var m = i / s,
    g = new r.Vector3(0, 0, m),
    v = Math.abs(t.distanceToPoint(g));
    v = n._round(v), k.push({

        distance: v,
        isCurveSurface: !0,
        isCopyPath: l.length   == =  e.length,
        isMolding: c,
        isLightBand: h,
        isLightSlot: u,
        docId: p,
        paths: [{

                paths: f[0],
                graphicsPath: e.length > 0 ? e[0].getGraphicsPath() : ""
            }]
})
}
}
})), E = E.concat(k), E = o.sortBy(E, (function(t) {

return -t.distance
}));
for (var M = [], _ = 0, C = (E = o.filter(E, (function(t) {

    return t  &&  t.paths  &&  t.paths.length > 0
}))).length; _ < C; _++) {

var I = E[_];
if (void 0  ! ==   I) {

    I.area = 0;
    for (var N = I.paths, T = N.reduce((function(t, e) {

        return t.push(e.paths), t
    }), []), R = 0, L = N.length; R < L; R++) {

    var O = N[R];
    O.paths.length > 0  &&  (I.area  +=  n._round(Math.abs(i.areaOfPath2d(O.paths))))
}
M = M.length  <=  0 ? a.doBoolean(T[0], D(T.slice(1)), ClipperLib.ClipType.ctUnion, {

    strictlySimple: !1
}) : a.doBoolean(D(T), D(M), ClipperLib.ClipType.ctUnion, {

strictlySimple: !1
})
}
}
E = o.sortBy(E, "distance"), (E = o.filter(E, (function(t) {

    return t  &&  t.paths.length > 0
}))).forEach((function(t) {

var e = t.paths,
n = [],
o = [];
e.forEach((function(t) {

    if (t.length > 0  &&  n.push(t[0]), t.length > 1)
    for (var e = 1, r = t.length; e < r; e++) o.push(t[e])
})), t.normalPathBounds = i.boundsOfPath2d(n, 1), t.normalPathPerimeter = i.perimeterOfPath2d(n, !0, 1), t.holePathBounds = i.boundsOfPath2d(o, 1), t.holePathPerimeter = i.perimeterOfPath2d(o, !0, 1)
})), E = E.map((function(t) {

return o.pick(t, "distance", "paths", "area", "normalPathBounds", "normalPathPerimeter", "holePathBounds", "holePathPerimeter", "isMolding", "isLightSlot", "isLightBand", "docId", "distanceWithDirection", "isCurveSurface")
}));
var A = JSON.parse(JSON.stringify(E));
return A.unioned = M, A
}, t.exports = h
}, function(t, e, n) {

"use strict";

function o(t, e, n, o, r) {

    var i, a, s, l = 0;
    for (i = e, a = n - o; i < n; i  +=  o) l  +=  (t[a] - t[i]) * (t[i + 1] + t[a + 1]), a = i;
    if (r   == =  l > 0)
    for (i = e; i < n; i  +=  o) s = y(i, s);
    else
    for (i = n - o; i  >=  e; i  -=  o) s = y(i, s);
    return s
}

function r(t, e, n) {

    if (!e) return e;
    n  ||  (n = e);
    var o, r = e;
    do {

        if (o = !1, r.steiner  ||  !f(t, r.i, r.next.i)  &&  0  ! ==   d(t, r.prev.i, r.i, r.next.i)) r = r.next;
        else {

            if (b(r), (r = n = r.prev)   == =  r.next) return null;
            o = !0
        }
} while (o  ||  r  ! ==   n);
return n
}

function i(t, e, n, o, c, h, p, d) {

    if (e) {

        d  ||  void 0   == =  c  ||  function(t, e, n, o, r) {

            var i = e;
            do {

                null   == =  i.z  &&  (i.z = u(t[i.i], t[i.i + 1], n, o, r)), i.prevZ = i.prev, i.nextZ = i.next, i = i.next
            } while (i  ! ==   e);
        i.prevZ.nextZ = null, i.prevZ = null,
        function(t) {

            var e, n, o, r, i, a, s, l, c = 1;
            do {

                for (n = t, t = null, i = null, a = 0; n;) {

                    for (a++, o = n, s = 0, e = 0; e < c  &&  (s++, o = o.nextZ); e++);
                    for (l = c; s > 0  ||  l > 0  &&  o;) 0   == =  s ? (r = o, o = o.nextZ, l--) : 0  ! ==   l  &&  o ? n.z  <=  o.z ? (r = n, n = n.nextZ, s--) : (r = o, o = o.nextZ, l--) : (r = n, n = n.nextZ, s--), i ? i.nextZ = r : t = r, r.prevZ = i, i = r;
                    n = o
                }
            i.nextZ = null, c  *=  2
        } while (a > 1)
}(i)
}(t, e, c, h, p);
for (var f, m, g = e; e.prev  ! ==   e.next;)
if (f = e.prev, m = e.next, a(t, e, c, h, p)) n.push(f.i / o), n.push(e.i / o), n.push(m.i / o), b(e), e = m.next, g = m.next;
else if ((e = m)   == =  g) {

    d ? 1   == =  d ? i(t, e = s(t, e, n, o), n, o, c, h, p, 2) : 2   == =  d  &&  l(t, e, n, o, c, h, p) : i(t, r(t, e), n, o, c, h, p, 1);
    break
}
}
}

function a(t, e, n, o, r) {

    var i = e.prev.i,
    a = e.i,
    s = e.next.i,
    l = t[i],
    c = t[i + 1],
    h = t[a],
    p = t[a + 1],
    d = t[s],
    f = t[s + 1],
    m = l * p - c * h,
    g = l * f - c * d,
    v = m - g - (d * p - f * h);
    if (v  <=  0) return !1;
    var y, b, x, w, P, E, S, D = f - c,
    k = l - d,
    M = c - p,
    _ = h - l;
    if (void 0  ! ==   n) {

        var C = l > h ? l > d ? l : d : h > d ? h : d,
        I = c > p ? c > f ? c : f : p > f ? p : f,
        N = u(l < h ? l < d ? l : d : h < d ? h : d, c < p ? c < f ? c : f : p < f ? p : f, n, o, r),
        T = u(C, I, n, o, r);
        for (S = e.nextZ; S  &&  S.z  <=  T;)
        if (y = S.i, S = S.nextZ, y  ! ==   i  &&  y  ! ==   s  &&  (w = D * (b = t[y]) + k * (x = t[y + 1]) - g)  >=  0  &&  (P = M * b + _ * x + m)  >=  0  &&  (E = v - w - P)  >=  0  &&  (w  &&  P  ||  w  &&  E  ||  P  &&  E)) return !1;
        for (S = e.prevZ; S  &&  S.z  >=  N;)
        if (y = S.i, S = S.prevZ, y  ! ==   i  &&  y  ! ==   s  &&  (w = D * (b = t[y]) + k * (x = t[y + 1]) - g)  >=  0  &&  (P = M * b + _ * x + m)  >=  0  &&  (E = v - w - P)  >=  0  &&  (w  &&  P  ||  w  &&  E  ||  P  &&  E)) return !1
    } else
for (S = e.next.next; S  ! ==   e.prev;)
if (y = S.i, S = S.next, (w = D * (b = t[y]) + k * (x = t[y + 1]) - g)  >=  0  &&  (P = M * b + _ * x + m)  >=  0  &&  (E = v - w - P)  >=  0  &&  (w  &&  P  ||  w  &&  E  ||  P  &&  E)) return !1;
return !0
}

function s(t, e, n, o) {

    var r = e;
    do {

        var i = r.prev,
        a = r.next.next;
        i.i  ! ==   a.i  &&  m(t, i.i, r.i, r.next.i, a.i)  &&  g(t, i, a)  &&  g(t, a, i)  &&  d(t, i.i, r.i, a.i)  &&  d(t, i.i, r.next.i, a.i)  &&  (n.push(i.i / o), n.push(r.i / o), n.push(a.i / o), b(r), b(r.next), r = e = a), r = r.next
    } while (r  ! ==   e);
return r
}

function l(t, e, n, o, a, s, l) {

    var c = e;
    do {

        for (var u = c.next.next; u  ! ==   c.prev;) {

            if (c.i  ! ==   u.i  &&  p(t, c, u)) {

                var h = v(c, u);
                return c = r(t, c, c.next), h = r(t, h, h.next), i(t, c, n, o, a, s, l), void i(t, h, n, o, a, s, l)
            }
        u = u.next
    }
c = c.next
} while (c  ! ==   e)
}

function c(t, e, n) {

    if (n = function(t, e, n) {

        var o, r, i, a = n,
        s = e.i,
        l = t[s],
        c = t[s + 1],
        u = -1 / 0;
        do {

            if (r = a.i, i = a.next.i, c  <=  t[r + 1]  &&  c  >=  t[i + 1]) {

                var h = t[r] + (c - t[r + 1]) * (t[i] - t[r]) / (t[i + 1] - t[r + 1]);
                h  <=  l  &&  h > u  &&  (u = h, o = t[r] < t[i] ? a : a.next)
            }
        a = a.next
    } while (a  ! ==   n);
if (!o) return null;
var p, d, f, m, v, y, b = t[o.i],
x = t[o.i + 1],
w = l * x - c * b,
P = l * c - c * u,
E = c - c,
S = l - u,
D = c - x,
k = b - l,
M = w - P - (u * x - c * b),
_ = M  <=  0 ? -1 : 1,
C = o,
I = 1 / 0;
for (a = o.next; a  ! ==   C;) p = t[a.i], d = t[a.i + 1], (f = l - p)  >=  0  &&  p  >=  b  &&  (m = (E * p + S * d - P) * _)  >=  0  &&  (v = (D * p + k * d + w) * _)  >=  0  &&  M * _ - m - v  >=  0  &&  ((y = Math.abs(c - d) / f) < I  ||  y   == =  I  &&  p > b)  &&  g(t, a, e)  &&  (o = a, I = y), a = a.next;
return o
}(t, e, n), n) {

var o = v(n, e);
r(t, o, o.next)
}
}

function u(t, e, n, o, r) {

    return (t = 1431655765 & ((t = 858993459 & ((t = 252645135 & ((t = 16711935 & ((t = 32767 * (t - n) / r) | t << 8)) | t << 4)) | t << 2)) | t << 1)) | (e = 1431655765 & ((e = 858993459 & ((e = 252645135 & ((e = 16711935 & ((e = 32767 * (e - o) / r) | e << 8)) | e << 4)) | e << 2)) | e << 1)) << 1
}

function h(t, e) {

    var n = e,
    o = e;
    do {

        t[n.i] < t[o.i]  &&  (o = n), n = n.next
    } while (n  ! ==   e);
return o
}

function p(t, e, n) {

    return e.next.i  ! ==   n.i  &&  e.prev.i  ! ==   n.i  &&  ! function(t, e, n, o) {

        var r = e;
        do {

            var i = r.i,
            a = r.next.i;
            if (i  ! ==   n  &&  a  ! ==   n  &&  i  ! ==   o  &&  a  ! ==   o  &&  m(t, i, a, n, o)) return !0;
            r = r.next
        } while (r  ! ==   e);
    return !1
}(t, e, e.i, n.i)  &&  g(t, e, n)  &&  g(t, n, e)  &&  function(t, e, n, o) {

var r = e,
i = !1,
a = (t[n] + t[o]) / 2,
s = (t[n + 1] + t[o + 1]) / 2;
do {

    var l = r.i,
    c = r.next.i;
    t[l + 1] > s  !=  t[c + 1] > s  &&  a < (t[c] - t[l]) * (s - t[l + 1]) / (t[c + 1] - t[l + 1]) + t[l]  &&  (i = !i), r = r.next
} while (r  ! ==   e);
return i
}(t, e, e.i, n.i)
}

function d(t, e, n, o) {

    var r = (t[n + 1] - t[e + 1]) * (t[o] - t[n]) - (t[n] - t[e]) * (t[o + 1] - t[n + 1]);
    return r > 0 ? 1 : r < 0 ? -1 : 0
}

function f(t, e, n) {

    return t[e]   == =  t[n]  &&  t[e + 1]   == =  t[n + 1]
}

function m(t, e, n, o, r) {

    return d(t, e, n, o)  ! ==   d(t, e, n, r)  &&  d(t, o, r, e)  ! ==   d(t, o, r, n)
}

function g(t, e, n) {

    return -1   == =  d(t, e.prev.i, e.i, e.next.i) ? -1  ! ==   d(t, e.i, n.i, e.next.i)  &&  -1  ! ==   d(t, e.i, e.prev.i, n.i) : -1   == =  d(t, e.i, n.i, e.prev.i)  ||  -1   == =  d(t, e.i, e.next.i, n.i)
}

function v(t, e) {

    var n = new x(t.i),
    o = new x(e.i),
    r = t.next,
    i = e.prev;
    return t.next = e, e.prev = t, n.next = r, r.prev = n, o.next = n, n.prev = o, i.next = o, o.prev = i, o
}

function y(t, e) {

    var n = new x(t);
    return e ? (n.next = e.next, n.prev = e, e.next.prev = n, e.next = n) : (n.prev = n, n.next = n), n
}

function b(t) {

    t.next.prev = t.prev, t.prev.next = t.next, t.prevZ  &&  (t.prevZ.nextZ = t.nextZ), t.nextZ  &&  (t.nextZ.prevZ = t.prevZ)
}

function x(t) {

    this.i = t, this.prev = null, this.next = null, this.z = null, this.prevZ = null, this.nextZ = null, this.steiner = !1
}
t.exports = function(t, e, n) {

    n = n  ||  2;
    var a, s, l, u, p, d, f, m = e  &&  e.length,
    g = m ? e[0] * n : t.length,
    v = r(t, o(t, 0, g, n, !0)),
    y = [];
    if (!v) return y;
    if (m  &&  (v = function(t, e, n, i) {

        var a, s, l, u, p, d = [];
        for (a = 0, s = e.length; a < s; a++) l = e[a] * i, u = a < s - 1 ? e[a + 1] * i : t.length, (p = o(t, l, u, i, !1))   == =  p.next  &&  (p.steiner = !0), (p = r(t, p))  &&  d.push(h(t, p));
        for (d.sort((function(e, n) {

            return t[e.i] - t[n.i]
        })), a = 0; a < d.length; a++) c(t, d[a], n), n = r(t, n, n.next);
    return n
}(t, e, v, n)), t.length > 80 * n) {

a = l = t[0], s = u = t[1];
for (var b = n; b < g; b  +=  n)(p = t[b]) < a  &&  (a = p), (d = t[b + 1]) < s  &&  (s = d), p > l  &&  (l = p), d > u  &&  (u = d);
f = Math.max(l - a, u - s)
}
return i(t, v, y, n, a, s, f), y
}
}, function(t, e, n) {

"use strict";
Object.defineProperty(e, "__esModule", {

    value: !0
}), e.tesselator = e.polygon = void 0;
var o = i(n(53)),
r = i(n(54));

function i(t) {

    if (t  &&  t.__esModule) return t;
    var e = {
    };
if (null  !=  t)
for (var n in t) Object.prototype.hasOwnProperty.call(t, n)  &&  (e[n] = t[n]);
return e.default = t, e
}
e.polygon = r, e.tesselator = o, "undefined"  !=  typeof window  &&  (window.PolygonTools = {

    polygon: r,
    tesselator: o,
    version: window.polygon_tools_version  ||  "",
    build: window.polygon_tools_rev  ||  ""
})
}, function(t, e, n) {

"use strict";
var o;

function r(t, e) {

    return t.b   == =  e.b  &&  t.a   == =  e.a
}

function i(t, e) {

    return t.b < e.b  ||  t.b   == =  e.b  &&  t.a  <=  e.a
}

function a(t, e, n) {

    var o = e.b - t.b,
    r = n.b - e.b;
    return 0 < o + r ? o < r ? e.a - t.a + o / (o + r) * (t.a - n.a) : e.a - n.a + r / (o + r) * (n.a - t.a) : 0
}

function s(t, e, n) {

    var o = e.b - t.b,
    r = n.b - e.b;
    return 0 < o + r ? (e.a - n.a) * o + (e.a - t.a) * r : 0
}

function l(t, e) {

    return t.a < e.a  ||  t.a   == =  e.a  &&  t.b  <=  e.b
}

function c(t, e, n) {

    var o = e.a - t.a,
    r = n.a - e.a;
    return 0 < o + r ? o < r ? e.b - t.b + o / (o + r) * (t.b - n.b) : e.b - n.b + r / (o + r) * (n.b - t.b) : 0
}

function u(t, e, n) {

    var o = e.a - t.a,
    r = n.a - e.a;
    return 0 < o + r ? (e.b - n.b) * o + (e.b - t.b) * r : 0
}

function h(t) {

    return i(t.b.a, t.a)
}

function p(t) {

    return i(t.a, t.b.a)
}

function d(t, e, n, o) {

    return (t = 0 > t ? 0 : t)  <=  (n = 0 > n ? 0 : n) ? 0   == =  n ? (e + o) / 2 : e + t / (t + n) * (o - e) : o + n / (t + n) * (e - o)
}

function f(t) {

    var e = b(t.b);
    return w(e, t.c), w(e.b, t.c), P(e, t.a), e
}

function m(t, e) {

    var n = !1,
    o = !1;
    t  ! ==   e  &&  (e.a  ! ==   t.a  &&  (o = !0, S(e.a, t.a)), e.d  ! ==   t.d  &&  (n = !0, D(e.d, t.d)), x(e, t), o  ||  (w(e, t.a), t.a.c = t), n  ||  (P(e, t.d), t.d.a = t))
}

function g(t) {

    var e = t.b,
    n = !1;
    t.d  ! ==   t.b.d  &&  (n = !0, D(t.d, t.b.d)), t.c   == =  t ? S(t.a, null) : (t.b.d.a = et(t), t.a.c = t.c, x(t, et(t)), n  ||  P(t, t.d)), e.c   == =  e ? (S(e.a, null), D(e.d, null)) : (t.d.a = et(e), e.a.c = e.c, x(e, et(e))), E(t)
}

function v(t) {

    var e = b(t),
    n = e.b;
    return x(e, t.e), e.a = t.b.a, w(n, e.a), e.d = n.d = t.d, e = e.b, x(t.b, et(t.b)), x(t.b, e), t.b.a = e.a, e.b.a.c = e.b, e.b.d = t.b.d, e.f = t.f, e.b.f = t.b.f, e
}

function y(t, e) {

    var n = !1,
    o = b(t),
    r = o.b;
    return e.d  ! ==   t.d  &&  (n = !0, D(e.d, t.d)), x(o, t.e), x(r, e), o.a = t.b.a, r.a = e.a, o.d = r.d = t.d, t.d.a = r, n  ||  P(o, t.d), o
}

function b(t) {

    var e = new tt,
    n = new tt,
    o = t.b.h;
    return n.h = o, o.b.h = e, e.h = t, t.b.h = n, e.b = n, e.c = e, e.e = n, n.b = e, n.c = n, n.e = e
}

function x(t, e) {

    var n = t.c,
    o = e.c;
    n.b.e = e, o.b.e = t, t.c = o, e.c = n
}

function w(t, e) {

    var n = e.f,
    o = new ot(e, n);
    n.e = o, e.f = o, n = o.c = t;
    do {

        n.a = o, n = n.c
    } while (n  ! ==   t)
}

function P(t, e) {

    var n = e.d,
    o = new $(e, n);
    n.b = o, e.d = o, o.a = t, o.c = e.c, n = t;
    do {

        n.d = o, n = n.e
    } while (n  ! ==   t)
}

function E(t) {

    var e = t.h;
    t = t.b.h, e.b.h = t, t.b.h = e
}

function S(t, e) {

    var n = t.c,
    o = n;
    do {

        o.a = e, o = o.c
    } while (o  ! ==   n);
n = t.f, (o = t.e).f = n, n.e = o
}

function D(t, e) {

    var n = t.a,
    o = n;
    do {

        o.d = e, o = o.e
    } while (o  ! ==   n);
n = t.d, (o = t.b).d = n, n.b = o
}

function k(t) {

    var e = 0;
    return Math.abs(t[1]) > Math.abs(t[0])  &&  (e = 1), Math.abs(t[2]) > Math.abs(t[e])  &&  (e = 2), e
}
var M = 4e150;

function _(t, e) {

    t.f  +=  e.f, t.b.f  +=  e.b.f
}

function C(t, e, n) {

    return t = t.a, e = e.a, n = n.a, e.b.a   == =  t ? n.b.a   == =  t ? i(e.a, n.a) ? 0  >=  s(n.b.a, e.a, n.a) : 0  <=  s(e.b.a, n.a, e.a) : 0  >=  s(n.b.a, t, n.a) : n.b.a   == =  t ? 0  <=  s(e.b.a, t, e.a) : (e = a(e.b.a, t, e.a))  >=  (t = a(n.b.a, t, n.a))
}

function I(t) {

    t.a.i = null;
    var e = t.e;
    e.a.c = e.c, e.c.a = e.a, t.e = null
}

function N(t, e) {

    g(t.a), t.c = !1, t.a = e, e.i = t
}

function T(t) {

    var e = t.a.a;
    do {

        t = mt(t)
    } while (t.a.a   == =  e);
return t.c  &&  (N(t, e = y(ft(t).a.b, t.a.e)), t = mt(t)), t
}

function R(t, e, n) {

    var o = new dt;
    return o.a = n, o.e = J(t.f, e.e, o), n.i = o
}

function L(t, e) {

    switch (t.s) {

        case 100130:
        return 0  !=  (1 & e);
        case 100131:
        return 0  ! ==   e;
        case 100132:
        return 0 < e;
        case 100133:
        return 0 > e;
        case 100134:
        return 2  <=  e  ||  -2  >=  e
    }
return !1
}

function O(t) {

    var e = t.a,
    n = e.d;
    n.c = t.d, n.a = e, I(t)
}

function A(t, e, n) {

    for (t = e, e = e.a; t  ! ==   n;) {

        t.c = !1;
        var o = ft(t),
        r = o.a;
        if (r.a  ! ==   e.a) {

            if (!o.c) {

                O(t);
                break
            }
        N(o, r = y(e.c.b, r.b))
    }
e.c  ! ==   r  &&  (m(et(r), r), m(e, r)), O(t), e = o.a, t = o
}
return e
}

function z(t, e, n, o, r, i) {

    var a = !0;
    do {

        R(t, e, n.b), n = n.c
    } while (n  ! ==   o);
for (null   == =  r  &&  (r = ft(e).a.b.c);
(n = (o = ft(e)).a.b).a   == =  r.a;) n.c  ! ==   r  &&  (m(et(n), n), m(et(r), n)), o.f = e.f - n.f, o.d = L(t, o.f), e.b = !0, !a  &&  j(t, e)  &&  (_(n, r), I(e), g(r)), a = !1, e = o, r = n;
e.b = !0, i  &&  U(t, e)
}

function B(t, e, n, o, r) {

    var i = [e.g[0], e.g[1], e.g[2]];
    e.d = null, e.d = t.o  &&  t.o(i, n, o, t.c)  ||  null, null   == =  e.d  &&  (r ? t.n  ||  (Q(t, 100156), t.n = !0) : e.d = n[0])
}

function F(t, e, n) {

    var o = [null, null, null, null];
    o[0] = e.a.d, o[1] = n.a.d, B(t, e.a, o, [.5, .5, 0, 0], !1), m(e, n)
}

function V(t, e, n, o, r) {

    var i = Math.abs(e.b - t.b) + Math.abs(e.a - t.a),
    a = Math.abs(n.b - t.b) + Math.abs(n.a - t.a),
    s = r + 1;
    o[r] = .5 * a / (i + a), o[s] = .5 * i / (i + a), t.g[0]  +=  o[r] * e.g[0] + o[s] * n.g[0], t.g[1]  +=  o[r] * e.g[1] + o[s] * n.g[1], t.g[2]  +=  o[r] * e.g[2] + o[s] * n.g[2]
}

function j(t, e) {

    var n = ft(e),
    o = e.a,
    a = n.a;
    if (i(o.a, a.a)) {

        if (0 < s(a.b.a, o.a, a.a)) return !1;
        if (r(o.a, a.a)) {

            if (o.a  ! ==   a.a) {

                n = t.e;
                var l = o.a.h;
                if (0  <=  l) {

                    var c = (n = n.b).d,
                    u = n.e,
                    h = n.c,
                    p = h[l];
                    c[p] = c[n.a], h[c[p]] = p, p  <=  --n.a  &&  (1  >=  p  ||  i(u[c[p >> 1]], u[c[p]]) ? ht(n, p) : pt(n, p)), u[l] = null, h[l] = n.b, n.b = l
                } else
            for (n.c[-(l + 1)] = null; 0 < n.a  &&  null   == =  n.c[n.d[n.a - 1]];) --n.a;
            F(t, et(a), o)
        }
} else v(a.b), m(o, et(a)), e.b = n.b = !0
} else {

if (0 > s(o.b.a, a.a, o.a)) return !1;
mt(e).b = e.b = !0, v(o.b), m(et(a), o)
}
return !0
}

function H(t, e) {

    var n = ft(e),
    o = e.a,
    h = n.a,
    p = o.a,
    f = h.a,
    g = o.b.a,
    y = h.b.a,
    b = new ot;
    if (s(g, t.a, p), s(y, t.a, f), p   == =  f  ||  Math.min(p.a, g.a) > Math.max(f.a, y.a)) return !1;
    if (i(p, f)) {

        if (0 < s(y, p, f)) return !1
    } else if (0 > s(g, f, p)) return !1;
var x, w, P = g,
E = p,
S = y,
D = f;
if (i(P, E)  ||  (x = P, P = E, E = x), i(S, D)  ||  (x = S, S = D, D = x), i(P, S)  ||  (x = P, P = S, S = x, x = E, E = D, D = x), i(S, E) ? i(E, D) ? (0 > (x = a(P, S, E)) + (w = a(S, E, D))  &&  (x = -x, w = -w), b.b = d(x, S.b, w, E.b)) : (0 > (x = s(P, S, E)) + (w = -s(P, D, E))  &&  (x = -x, w = -w), b.b = d(x, S.b, w, D.b)) : b.b = (S.b + E.b) / 2, l(P, E)  ||  (x = P, P = E, E = x), l(S, D)  ||  (x = S, S = D, D = x), l(P, S)  ||  (x = P, P = S, S = x, x = E, E = D, D = x), l(S, E) ? l(E, D) ? (0 > (x = c(P, S, E)) + (w = c(S, E, D))  &&  (x = -x, w = -w), b.a = d(x, S.a, w, E.a)) : (0 > (x = u(P, S, E)) + (w = -u(P, D, E))  &&  (x = -x, w = -w), b.a = d(x, S.a, w, D.a)) : b.a = (S.a + E.a) / 2, i(b, t.a)  &&  (b.b = t.a.b, b.a = t.a.a), P = i(p, f) ? p : f, i(P, b)  &&  (b.b = P.b, b.a = P.a), r(b, p)  ||  r(b, f)) return j(t, e), !1;
if (!r(g, t.a)  &&  0  <=  s(g, t.a, b)  ||  !r(y, t.a)  &&  0  >=  s(y, t.a, b)) {

    if (y   == =  t.a) return v(o.b), m(h.b, o), o = ft(e = T(e)).a, A(t, ft(e), n), z(t, e, et(o), o, o, !0), !0;
    if (g   == =  t.a) {

        v(h.b), m(o.e, et(h)), f = (p = n = e).a.b.a;
        do {

            p = mt(p)
        } while (p.a.b.a   == =  f);
    return p = ft(e = p).a.b.c, n.a = et(h), z(t, e, (h = A(t, n, null)).c, o.b.c, p, !0), !0
}
return 0  <=  s(g, t.a, b)  &&  (mt(e).b = e.b = !0, v(o.b), o.a.b = t.a.b, o.a.a = t.a.a), 0  >=  s(y, t.a, b)  &&  (e.b = n.b = !0, v(h.b), h.a.b = t.a.b, h.a.a = t.a.a), !1
}
return v(o.b), v(h.b), m(et(h), o), o.a.b = b.b, o.a.a = b.a, o.a.h = it(t.e, o.a), o = o.a, h = [0, 0, 0, 0], b = [p.d, g.d, f.d, y.d], o.g[0] = o.g[1] = o.g[2] = 0, V(o, p, g, h, 0), V(o, f, y, h, 2), B(t, o, b, h, !0), mt(e).b = e.b = n.b = !0, !1
}

function U(t, e) {

    for (var n = ft(e);;) {

        for (; n.b;) e = n, n = ft(n);
        if (!e.b  &&  (n = e, null   == =  (e = mt(e))  ||  !e.b)) break;
        e.b = !1;
        var o, r = e.a,
        a = n.a;
        if (o = r.b.a  ! ==   a.b.a) t: {

            var l = ft(o = e),
            c = o.a,
            u = l.a,
            h = void 0;
            if (i(c.b.a, u.b.a)) {

                if (0 > s(c.b.a, u.b.a, c.a)) {

                    o = !1;
                    break t
                }
            mt(o).b = o.b = !0, h = v(c), m(u.b, h), h.d.c = o.d
        } else {

        if (0 < s(u.b.a, c.b.a, u.a)) {

            o = !1;
            break t
        }
    o.b = l.b = !0, h = v(u), m(c.e, u.b), h.b.d.c = o.d
}
o = !0
}
if (o  &&  (n.c ? (I(n), g(a), a = (n = ft(e)).a) : e.c  &&  (I(e), g(r), r = (e = mt(n)).a)), r.a  ! ==   a.a)
if (r.b.a   == =  a.b.a  ||  e.c  ||  n.c  ||  r.b.a  ! ==   t.a  &&  a.b.a  ! ==   t.a) j(t, e);
else if (H(t, e)) break;
r.a   == =  a.a  &&  r.b.a   == =  a.b.a  &&  (_(a, r), I(e), g(r), e = mt(n))
}
}

function G(t, e) {

    t.a = e;
    for (var n = e.c; null   == =  n.i;)
    if ((n = n.c)   == =  e.c) {

        n = t;
        var o = e;
        (c = new dt).a = o.c.b;
        var a = (h = n.f).a;
        do {

            a = a.a
        } while (null  ! ==   a.b  &&  !h.c(h.b, c, a.b));
    var l = ft(h = a.b),
    c = h.a;
    if (a = l.a, 0   == =  s(c.b.a, o, c.a)) r((c = h.a).a, o)  ||  r(c.b.a, o)  ||  (v(c.b), h.c  &&  (g(c.c), h.c = !1), m(o.c, c), G(n, o));
    else {

        var u = i(a.b.a, c.b.a) ? h : l;
        l = void 0, h.d  ||  u.c ? (l = u   == =  h ? y(o.c.b, c.e) : y(a.b.c.b, o.c).b, u.c ? N(u, l) : (c = n, (h = R(n, h, l)).f = mt(h).f + h.a.f, h.d = L(c, h.f)), G(n, o)) : z(n, h, o.c, o.c, null, !0)
    }
return
}
if (h = (c = ft(n = T(n.i))).a, (c = A(t, c, null)).c   == =  h) {

    c = (h = c).c, a = ft(n), l = n.a, u = a.a;
    var h, p = !1;
    l.b.a  ! ==   u.b.a  &&  H(t, n), r(l.a, t.a)  &&  (m(et(c), l), c = ft(n = T(n)).a, A(t, ft(n), a), p = !0), r(u.a, t.a)  &&  (m(h, et(u)), h = A(t, a, null), p = !0), p ? z(t, n, h.c, c, c, !0) : (o = i(u.a, l.a) ? et(u) : l, z(t, n, o = y(h.c.b, o), o.c, o.c, !1), o.b.i.c = !0, U(t, n))
} else z(t, n, c.c, h, h, !0)
}

function W(t, e) {

    var n = new dt,
    o = f(t.b);
    o.a.b = M, o.a.a = e, o.b.a.b = -M, o.b.a.a = e, t.a = o.b.a, n.a = o, n.f = 0, n.d = !1, n.c = !1, n.h = !0, n.b = !1, o = J(o = t.f, o.a, n), n.e = o
}

function Y(t) {

    this.a = new X, this.b = t, this.c = C
}

function J(t, e, n) {

    do {

        e = e.c
    } while (null  ! ==   e.b  &&  !t.c(t.b, e.b, n));
return t = new X(n, e.a, e), e.a.c = t, e.a = t
}

function X(t, e, n) {

    this.b = t  ||  null, this.a = e  ||  this, this.c = n  ||  this
}

function q() {

    this.d = Z, this.p = this.b = this.q = null, this.j = [0, 0, 0], this.s = 100130, this.n = !1, this.o = this.a = this.e = this.f = null, this.m = !1, this.c = this.r = this.i = this.k = this.l = this.h = null
}
var Z = 0;

function K(t, e) {

    if (t.d  ! ==   e)
    for (; t.d  ! ==   e;)
    if (t.d < e) switch (t.d) {

        case Z:
        Q(t, 100151), t.u(null);
        break;
        case 1:
        Q(t, 100152), t.t()
    } else switch (t.d) {

    case 2:
    Q(t, 100154), t.v();
    break;
    case 1:
    Q(t, 100153), t.w()
}
}

function Q(t, e) {

    t.p  &&  t.p(e, t.c)
}

function $(t, e) {

    this.b = t  ||  this, this.d = e  ||  this, this.a = null, this.c = !1
}

function tt() {

    this.h = this, this.i = this.d = this.a = this.e = this.c = this.b = null, this.f = 0
}

function et(t) {

    return t.b.e
}

function nt() {

    this.c = new ot, this.a = new $, this.b = new tt, this.d = new tt, this.b.b = this.d, this.d.b = this.b
}

function ot(t, e) {

    this.e = t  ||  this, this.f = e  ||  this, this.d = this.c = null, this.g = [0, 0, 0], this.h = this.a = this.b = 0
}

function rt() {

    this.c = [], this.d = null, this.a = 0, this.e = !1, this.b = new st
}

function it(t, e) {

    if (t.e) {

        var n, o = t.b,
        r = ++o.a;
        return 2 * r > o.f  &&  (o.f  *=  2, o.c = lt(o.c, o.f + 1)), 0   == =  o.b ? n = r : (n = o.b, o.b = o.c[o.b]), o.e[n] = e, o.c[n] = r, o.d[r] = n, o.h  &&  pt(o, r), n
    }
return o = t.a++, t.c[o] = e, -(o + 1)
}

function at(t) {

    if (0   == =  t.a) return ut(t.b);
    var e = t.c[t.d[t.a - 1]];
    if (0  ! ==   t.b.a  &&  i(ct(t.b), e)) return ut(t.b);
    do {

        --t.a
    } while (0 < t.a  &&  null   == =  t.c[t.d[t.a - 1]]);
return e
}

function st() {

    this.d = lt([0], 33), this.e = [null, null], this.c = [0, 0], this.a = 0, this.f = 32, this.b = 0, this.h = !1, this.d[1] = 1
}

function lt(t, e) {

    for (var n = Array(e), o = 0; o < t.length; o++) n[o] = t[o];
    for (; o < e; o++) n[o] = 0;
    return n
}

function ct(t) {

    return t.e[t.d[1]]
}

function ut(t) {

    var e = t.d,
    n = t.e,
    o = t.c,
    r = e[1],
    i = n[r];
    return 0 < t.a  &&  (e[1] = e[t.a], o[e[1]] = 1, n[r] = null, o[r] = t.b, t.b = r, 0 < --t.a  &&  ht(t, 1)), i
}

function ht(t, e) {

    for (var n = t.d, o = t.e, r = t.c, a = e, s = n[a];;) {

        var l = a << 1;
        l < t.a  &&  i(o[n[l + 1]], o[n[l]])  &&  (l  +=  1);
        var c = n[l];
        if (l > t.a  ||  i(o[s], o[c])) {

            n[a] = s, r[s] = a;
            break
        }
    n[a] = c, r[c] = a, a = l
}
}

function pt(t, e) {

    for (var n = t.d, o = t.e, r = t.c, a = e, s = n[a];;) {

        var l = a >> 1,
        c = n[l];
        if (0   == =  l  ||  i(o[c], o[s])) {

            n[a] = s, r[s] = a;
            break
        }
    n[a] = c, r[c] = a, a = l
}
}

function dt() {

    this.e = this.a = null, this.f = 0, this.c = this.b = this.h = this.d = !1
}

function ft(t) {

    return t.e.c.b
}

function mt(t) {

    return t.e.a.b
}(o = q.prototype).x = function() {

K(this, Z)
}, o.B = function(t, e) {

switch (t) {

    case 100142:
    return;
    case 100140:
    switch (e) {

        case 100130:
        case 100131:
        case 100132:
        case 100133:
        case 100134:
        return void(this.s = e)
    }
break;
case 100141:
return void(this.m = !!e);
default:
return void Q(this, 100900)
}
Q(this, 100901)
}, o.y = function(t) {

switch (t) {

    case 100142:
    return 0;
    case 100140:
    return this.s;
    case 100141:
    return this.m;
    default:
    Q(this, 100900)
}
return !1
}, o.A = function(t, e, n) {

this.j[0] = t, this.j[1] = e, this.j[2] = n
}, o.z = function(t, e) {

var n = e  ||  null;
switch (t) {

    case 100100:
    case 100106:
    this.h = n;
    break;
    case 100104:
    case 100110:
    this.l = n;
    break;
    case 100101:
    case 100107:
    this.k = n;
    break;
    case 100102:
    case 100108:
    this.i = n;
    break;
    case 100103:
    case 100109:
    this.p = n;
    break;
    case 100105:
    case 100111:
    this.o = n;
    break;
    case 100112:
    this.r = n;
    break;
    default:
    Q(this, 100900)
}
}, o.C = function(t, e) {

var n = !1,
o = [0, 0, 0];
K(this, 2);
for (var r = 0; 3 > r; ++r) {

    var i = t[r];
    - 1e150 > i  &&  (i = -1e150, n = !0), 1e150 < i  &&  (i = 1e150, n = !0), o[r] = i
}
n  &&  Q(this, 100155), null   == =  (n = this.q) ? m(n = f(this.b), n.b) : (v(n), n = n.e), n.a.d = e, n.a.g[0] = o[0], n.a.g[1] = o[1], n.a.g[2] = o[2], n.f = 1, n.b.f = -1, this.q = n
}, o.u = function(t) {

K(this, Z), this.d = 1, this.b = new nt, this.c = t
}, o.t = function() {

K(this, 1), this.d = 2, this.q = null
}, o.v = function() {

K(this, 2), this.d = 1
}, o.w = function() {

K(this, 1), this.d = Z;
var t = !1,
e = [c = this.j[0], n = this.j[1], a = this.j[2]];
if (0   == =  c  &&  0   == =  n  &&  0   == =  a) {

    for (var n = [-2e150, -2e150, -2e150], o = [2e150, 2e150, 2e150], a = [], l = [], c = (t = this.b.c).e; c  ! ==   t; c = c.e)
    for (var u = 0; 3 > u; ++u) {

        var d = c.g[u];
        d < o[u]  &&  (o[u] = d, l[u] = c), d > n[u]  &&  (n[u] = d, a[u] = c)
    }
if (c = 0, n[1] - o[1] > n[0] - o[0]  &&  (c = 1), n[2] - o[2] > n[c] - o[c]  &&  (c = 2), o[c]  >=  n[c]) e[0] = 0, e[1] = 0, e[2] = 1;
else {

    for (n = 0, o = l[c], a = a[c], l = [0, 0, 0], o = [o.g[0] - a.g[0], o.g[1] - a.g[1], o.g[2] - a.g[2]], u = [0, 0, 0], c = t.e; c  ! ==   t; c = c.e) u[0] = c.g[0] - a.g[0], u[1] = c.g[1] - a.g[1], u[2] = c.g[2] - a.g[2], l[0] = o[1] * u[2] - o[2] * u[1], l[1] = o[2] * u[0] - o[0] * u[2], l[2] = o[0] * u[1] - o[1] * u[0], (d = l[0] * l[0] + l[1] * l[1] + l[2] * l[2]) > n  &&  (n = d, e[0] = l[0], e[1] = l[1], e[2] = l[2]);
    0  >=  n  &&  (e[0] = e[1] = e[2] = 0, e[k(o)] = 1)
}
t = !0
}
for (l = k(e), c = this.b.c, n = (l + 1) % 3, a = (l + 2) % 3, l = 0 < e[l] ? 1 : -1, e = c.e; e  ! ==   c; e = e.e) e.b = e.g[n], e.a = l * e.g[a];
if (t) {

    for (e = 0, c = (t = this.b.a).b; c  ! ==   t; c = c.b)
    if (!(0  >=  (n = c.a).f))
    do {

        e  +=  (n.a.b - n.b.a.b) * (n.a.a + n.b.a.a), n = n.e
    } while (n  ! ==   c.a);
if (0 > e)
for (t = (e = this.b.c).e; t  ! ==   e; t = t.e) t.a = -t.a
}
for (this.n = !1, c = (e = this.b.b).h; c  ! ==   e; c = t) t = c.h, n = c.e, r(c.a, c.b.a)  &&  c.e.e  ! ==   c  &&  (F(this, n, c), g(c), n = (c = n).e), n.e   == =  c  &&  (n  ! ==   c  &&  (n  ! ==   t  &&  n  ! ==   t.b  ||  (t = t.h), g(n)), c  ! ==   t  &&  c  ! ==   t.b  ||  (t = t.h), g(c));
for (this.e = e = new rt, c = (t = this.b.c).e; c  ! ==   t; c = c.e) c.h = it(e, c);
for (function(t) {

    t.d = [];
    for (var e = 0; e < t.a; e++) t.d[e] = e;
    t.d.sort(function(t) {

        return function(e, n) {

            return i(t[e], t[n]) ? 1 : -1
        }
}(t.c)), t.e = !0,
function(t) {

    for (var e = t.a; 1  <=  e; --e) ht(t, e);
    t.h = !0
}(t.b)
}(e), this.f = new Y(this), W(this, -M), W(this, M); null  ! ==   (e = at(this.e));) {

for (;;) {

    t: if (c = this.e, 0   == =  c.a) t = ct(c.b);
    elseif (t = c.c[c.d[c.a - 1]], 0  ! ==   c.b.a  &&  (c = ct(c.b), i(c, t))) {

        t = c;
        break t
    }
if (null   == =  t  ||  !r(t, e)) break;
t = at(this.e),
F(this, e.c, t.c)
}
G(this, e)
}
for (this.a = this.f.a.a.b.a.a, e = 0; null  ! ==   (t = this.f.a.a.b);) t.h  ||  ++e, I(t);
for (this.f = null, (e = this.e).b = null, e.d = null, this.e = e.c = null, c = (e = this.b).a.b; c  ! ==   e.a; c = t) t = c.b, (c = c.a).e.e   == =  c  &&  (_(c.c, c), g(c));
if (!this.n) {

    if (e = this.b, this.m)
    for (c = e.b.h; c  ! ==   e.b; c = t) t = c.h, c.b.d.c  ! ==   c.d.c ? c.f = c.d.c ? 1 : -1 : g(c);
    else
    for (c = e.a.b; c  ! ==   e.a; c = t)
    if (t = c.b, c.c) {

        for (c = c.a; i(c.b.a, c.a); c = c.c.b);
        for (; i(c.a, c.b.a); c = c.e);
        for (n = c.c.b, a = void 0; c.e  ! ==   n;)
        if (i(c.b.a, n.a)) {

            for (; n.e  ! ==   c  &&  (h(n.e)  ||  0  >=  s(n.a, n.b.a, n.e.b.a));) n = (a = y(n.e, n)).b;
            n = n.c.b
        } else {

        for (; n.e  ! ==   c  &&  (p(c.c.b)  ||  0  <=  s(c.b.a, c.a, c.c.b.a));) c = (a = y(c, c.c.b)).b;
        c = c.e
    }
for (; n.e.e  ! ==   c;) n = (a = y(n.e, n)).b
} if (this.h  ||  this.i  ||  this.k  ||  this.l)
if (this.m) {

    for (t = (e = this.b).a.b; t  ! ==   e.a; t = t.b)
    if (t.c) {

        this.h  &&  this.h(2, this.c), c = t.a;
        do {

            this.k  &&  this.k(c.a.d, this.c), c = c.e
        } while (c  ! ==   t.a);
    this.i  &&  this.i(this.c)
}
} else {

for (e = this.b, t = !!this.l, c = !1, n = -1, a = e.a.d; a  ! ==   e.a; a = a.d)
if (a.c) {

    c  ||  (this.h  &&  this.h(4, this.c), c = !0), l = a.a;
    do {

        t  &&  n  ! ==   (o = l.b.d.c ? 0 : 1)  &&  (n = o, this.l  &&  this.l(!!n, this.c)), this.k  &&  this.k(l.a.d, this.c), l = l.e
    } while (l  ! ==   a.a)
}
c  &&  this.i  &&  this.i(this.c)
}
if (this.r) {

    for (c = (e = this.b).a.b; c  ! ==   e.a; c = t)
    if (t = c.b, !c.c) {

        a = (n = c.a).e, l = void 0;
        do {

            a = (l = a).e, l.d = null, null   == =  l.b.d  &&  (l.c   == =  l ? S(l.a, null) : (l.a.c = l.c, x(l, et(l))), (o = l.b).c   == =  o ? S(o.a, null) : (o.a.c = o.c, x(o, et(o))), E(l))
        } while (l  ! ==   n);
    n = c.d, (c = c.b).d = n, n.b = c
}
return this.r(this.b), void(this.c = this.b = null)
}
}
this.b = this.c = null
}, this.libtess = {

GluTesselator: q,
windingRule: {

    GLU_TESS_WINDING_ODD: 100130,
    GLU_TESS_WINDING_NONZERO: 100131,
    GLU_TESS_WINDING_POSITIVE: 100132,
    GLU_TESS_WINDING_NEGATIVE: 100133,
    GLU_TESS_WINDING_ABS_GEQ_TWO: 100134
},
primitiveType: {

    GL_LINE_LOOP: 2,
    GL_TRIANGLES: 4,
    GL_TRIANGLE_STRIP: 5,
    GL_TRIANGLE_FAN: 6
},
errorType: {

    GLU_TESS_MISSING_BEGIN_POLYGON: 100151,
    GLU_TESS_MISSING_END_POLYGON: 100153,
    GLU_TESS_MISSING_BEGIN_CONTOUR: 100152,
    GLU_TESS_MISSING_END_CONTOUR: 100154,
    GLU_TESS_COORD_TOO_LARGE: 100155,
    GLU_TESS_NEED_COMBINE_CALLBACK: 100156
},
gluEnum: {

    GLU_TESS_MESH: 100112,
    GLU_TESS_TOLERANCE: 100142,
    GLU_TESS_WINDING_RULE: 100140,
    GLU_TESS_BOUNDARY_ONLY: 100141,
    GLU_INVALID_ENUM: 100900,
    GLU_INVALID_VALUE: 100901,
    GLU_TESS_BEGIN: 100100,
    GLU_TESS_VERTEX: 100101,
    GLU_TESS_END: 100102,
    GLU_TESS_ERROR: 100103,
    GLU_TESS_EDGE_FLAG: 100104,
    GLU_TESS_COMBINE: 100105,
    GLU_TESS_BEGIN_DATA: 100106,
    GLU_TESS_VERTEX_DATA: 100107,
    GLU_TESS_END_DATA: 100108,
    GLU_TESS_ERROR_DATA: 100109,
    GLU_TESS_EDGE_FLAG_DATA: 100110,
    GLU_TESS_COMBINE_DATA: 100111
}
}, q.prototype.gluDeleteTess = q.prototype.x, q.prototype.gluTessProperty = q.prototype.B, q.prototype.gluGetTessProperty = q.prototype.y, q.prototype.gluTessNormal = q.prototype.A, q.prototype.gluTessCallback = q.prototype.z, q.prototype.gluTessVertex = q.prototype.C, q.prototype.gluTessBeginPolygon = q.prototype.u, q.prototype.gluTessBeginContour = q.prototype.t, q.prototype.gluTessEndContour = q.prototype.v, q.prototype.gluTessEndPolygon = q.prototype.w, t.exports = this.libtess
}, function(t, e, n) {

"use strict";

function o(t) {

    return Math.sqrt(t.slice(0, 3).reduce((function(t, e, n) {

        return t + e * e
    }), 0))
}

function r(t, e) {

    return t.slice(0, 3).map((function(t, n) {

        return t - e[n]
    }))
}
Object.defineProperty(e, "__esModule", {

    value: !0
}), e.cross = function(t, e) {

return t = 2   == =  t.length ? [t[0], t[1], 0] : t, e = 2   == =  e.length ? [e[0], e[1], 0] : e, [t[1] * e[2] - t[2] * e[1], t[2] * e[0] - t[0] * e[2], t[0] * e[1] - t[1] * e[0]]
}, e.length = o, e.dot = function(t, e) {

return t.reduce((function(t, n, o) {

    return t + n * e[o]
}), 0)
}, e.normalize = function(t) {

var e = o(t);
return t.slice(0, 3).map((function(t) {

    return t / e
}))
}, e.add = function(t, e) {

return t.slice(0, 3).map((function(t, n) {

    return t + e[n]
}))
}, e.subtract = r, e.sub = r
}, function(t, e, n) {

var o, r, i, a = {
}.hasOwnProperty;
i = n(28), o = n(81), r = function(t) {

    function e(t, n) {

        var r, i;
        this.update = (r = this.update, i = this, function() {

            return r.apply(i, arguments)
        }), e.__super__.constructor.apply(this, arguments), this.renderOrder = o.GIZMO_BASE_RENDER_ORDER
}
return function(t, e) {

    for (var n in e) a.call(e, n)  &&  (t[n] = e[n]);

    function o() {

        this.constructor = t
    }
o.prototype = e.prototype, t.prototype = new o, t.__super__ = e.prototype
}(e, t), e.prototype.update = function() {

return this.geometry.updateVertices(), this.geometry.updateLineDistancesIfNeeded(), this.geometry.computeBoundingSphere()
}, e
}(i.LineSegments), t.exports = r
}, function(t, e) {

t.exports = {

    BASE_RENDER_ORDER: -300,
    MESH_RENDER_ORDER: -200,
    GIZMO_BASE_RENDER_ORDER: 100
}
}, function(t, e, n) {

"use strict";
// Class: o
var o = function() {

    this.getMaterial = function(t) {
    }, this.getAllMaterialKeys = function() {
}, this.getAllMaterials = function() {
}
};
o.TypeInfo = function(t, e) {

    this.id = t, this.type = e
}, t.exports = o
}, function(t, e, n) {

"use strict";
var o = n(84),
r = {

    distance3dSqaure: function(t, e) {

        var n = t.x - e.x,
        o = t.y - e.y,
        r = t.z - e.z;
        return n * n + o * o + r * r
    },
distance2dSqaure: function(t, e) {

    var n = t.x - e.x,
    o = t.y - e.y;
    return n * n + o * o
},
createFor3dVertices: function(t) {

    return new o(t, r.distance3dSqaure, ["x", "y", "z"])
},
createFor2dVertices: function(t) {

    return new o(t, r.distance2dSqaure, ["x", "y"])
}
};
t.exports = r
}, function(t, e, n) {

"use strict";
var o = n(85),
r = function(t, e, n) {

    this.obj = t, this.left = null, this.right = null, this.parent = n, this.dimension = e
},
i = function(t, e, n) {

    this.distanceFunc = e, this.dimensions = n, Array.isArray(t) ? this.root = this._buildTree(t, 0, null, 0, t.length - 1) : this._loadTree(t)
};
i.prototype._buildTree = function(t, e, n, o, a) {

    if (t.length  <=  0  ||  o > a) return null;
    var s = this.dimensions,
    l = e % s.length;
    if (o   == =  a) return new r(t[o], l, n);
    var c = i._quickSelectMedian(t, (function(t, e) {

        var n = t[s[l]],
        o = e[s[l]];
        return n > o ? 1 : n < o ? -1 : 0
    }), o, a),
u = new r(t[c], l, n);
return u.left = this._buildTree(t, e + 1, u, o, c - 1), u.right = this._buildTree(t, e + 1, u, c + 1, a), u
}, i.prototype._loadTree = function(t) {

this.root = t,
function t(e) {

    e.left  &&  (e.left.parent = e, t(e.left)), e.right  &&  (e.right.parent = e, t(e.right))
}(this.root)
}, i.prototype.toJSON = function(t) {

t  ||  (t = this.root);
var e = new r(t.obj, t.dimension, null);
return t.left  &&  (e.left = this.toJSON(t.left)), t.right  &&  (e.right = this.toJSON(t.right)), e
}, i.prototype._innerSearch = function(t, e, n) {

if (!e) return n;
var o = this.dimensions[e.dimension];
return t[o] < e.obj[o] ? this._innerSearch(t, e.left, e) : this._innerSearch(t, e.right, e)
}, i.prototype.insert = function(t) {

var e = this._innerSearch(t, this.root, null);
if (null  ! ==   e) {

    var n = this.dimensions,
    o = new r(t, (e.dimension + 1) % n.length, e),
    i = n[e.dimension];
    t[i] < e.obj[i] ? e.left = o : e.right = o
} else this.root = new r(t, 0, null)
}, i.prototype._nodeSearch = function(t, e) {

if (null   == =  e) return null;
if (e.obj   == =  t) return e;
var n = this.dimensions[e.dimension];
return t[n] < e.obj[n] ? this._nodeSearch(t, e.left) : this._nodeSearch(t, e.right)
}, i.prototype._removeNode = function(t) {

var e, n, o, r = this.dimensions;

function i(t, e) {

    if (null   == =  t) return null;
    var n = r[e];
    if (t.dimension   == =  e) return null  ! ==   t.left ? i(t.left, e) : t;
    var o = t.obj[n],
    a = i(t.left, e),
    s = i(t.right, e),
    l = t;
    return null  ! ==   a  &&  a.obj[n] < o  &&  (l = a), null  ! ==   s  &&  s.obj[n] < l.obj[n]  &&  (l = s), l
}
if (null   == =  t.left  &&  null   == =  t.right) return null   == =  t.parent ? void(this.root = null) : (o = r[t.parent.dimension], void(t.obj[o] < t.parent.obj[o] ? t.parent.left = null : t.parent.right = null));
null  ! ==   t.right ? (n = (e = i(t.right, t.dimension)).obj, this._removeNode(e), t.obj = n) : (n = (e = i(t.left, t.dimension)).obj, this._removeNode(e), t.right = t.left, t.left = null, t.obj = n)
}, i.prototype.remove = function(t) {

var e = this._nodeSearch(t, this.root);
e  &&  this._removeNode(e)
}, i.prototype.nearest = function(t, e, n) {

var r = this.dimensions,
i = this.distanceFunc,
a = new o((function(t) {

    return -t[1]
}));

function s(t, n) {

    a.push([t, n]), a.size() > e  &&  a.pop()
}
if (n)
for (var l = 0; l < e; l  +=  1) a.push([null, n]);
this.root  &&  function n(o) {

    for (var l = r[o.dimension], c = {
    }, u = 0; u < r.length; u  +=  1) u   == =  o.dimension ? c[r[u]] = t[r[u]] : c[r[u]] = o.obj[r[u]];
var h, p, d = i(c, o.obj),
f = i(t, o.obj);
null  ! ==   o.right  ||  null  ! ==   o.left ? (n(h = null   == =  o.right ? o.left : null   == =  o.left ? o.right : t[l] < o.obj[l] ? o.left : o.right), (a.size() < e  ||  f < a.peek()[1])  &&  s(o, f), (a.size() < e  ||  Math.abs(d) < a.peek()[1])  &&  null  ! ==   (p = h   == =  o.left ? o.right : o.left)  &&  n(p)) : (a.size() < e  ||  f < a.peek()[1])  &&  s(o, f)
}(this.root);
var c = [];
for (l = 0; l < Math.min(e, a.content.length); l  +=  1) a.content[l][0]  &&  c.push([a.content[l][0].obj, a.content[l][1]]);
return c
}, i.prototype.balanceFactor = function() {

return function t(e) {

    return null   == =  e ? 0 : Math.max(t(e.left), t(e.right)) + 1
}(this.root) / (Math.log(function t(e) {

return null   == =  e ? 0 : t(e.left) + t(e.right) + 1
}(this.root)) / Math.log(2))
}, i._quickSelectMedian = function(t, e, n, o) {

for (var r = Math.floor((n + o) / 2), i = n, a = o; i < a;) {

    for (var s = i, l = a, c = t[Math.floor((s + l) / 2)]; s < l;)
    if (e(t[s], c) > -1) {

        var u = t[l];
        t[l] = t[s], t[s] = u, l--
    } else s++;
e(t[s], c) > 0  &&  s--, r  <=  s ? a = s : i = s + 1
}
return r
}, t.exports = i
}, function(t, e, n) {

"use strict";
// Class: o
var o = function(t) {

    this.content = [], this.scoreFunction = t
};
o.prototype.push = function(t) {

    this.content.push(t), this.bubbleUp(this.content.length - 1)
}, o.prototype.pop = function() {

var t = this.content[0],
e = this.content.pop();
return this.content.length > 0  &&  (this.content[0] = e, this.sinkDown(0)), t
}, o.prototype.peek = function() {

return this.content[0]
}, o.prototype.remove = function(t) {

for (var e = this.content.length, n = 0; n < e; n++)
if (this.content[n]  ==  t) {

    var o = this.content.pop();
    return void(n  !=  e - 1  &&  (this.content[n] = o, this.scoreFunction(o) < this.scoreFunction(t) ? this.bubbleUp(n) : this.sinkDown(n)))
}
throw new Error("Node not found.")
}, o.prototype.size = function() {

return this.content.length
}, o.prototype.bubbleUp = function(t) {

for (var e = this.content[t]; t > 0;) {

    var n = Math.floor((t + 1) / 2) - 1,
    o = this.content[n];
    if (!(this.scoreFunction(e) < this.scoreFunction(o))) break;
    this.content[n] = e, this.content[t] = o, t = n
}
}, o.prototype.sinkDown = function(t) {

for (var e = this.content.length, n = this.content[t], o = this.scoreFunction(n);;) {

    var r = 2 * (t + 1),
    i = r - 1,
    a = null;
    if (i < e) {

        var s = this.content[i],
        l = this.scoreFunction(s);
        l < o  &&  (a = i)
    }
if (r < e) {

    var c = this.content[r];
    this.scoreFunction(c) < (null  ==  a ? o : l)  &&  (a = r)
}
if (null  ==  a) break;
this.content[t] = this.content[a], this.content[a] = n, t = a
}
}, t.exports = o
}, function(t, e, n) {

"use strict";
var o = n(5),
r = n(0),
i = n(7),
a = (n(22), n(18), n(6), n(16)),
s = n(11),
l = s.instance,
c = n(1),
u = (n(23), n(2), n(3)),
h = function(t, e, n, o) {

    this.direction = n, this.document = t, this.id = u.uuid(), this.customData = {
    }, this.needsRendering = !0, e  &&  (this.initialPoint = e.clone()), o  &&  (this.normal = o.clone().normalize()), this.setPoint(e)
};
h.Class = "GuideLine", h.GuideLineVersion = "0.1", i.registerModel(h.Class, h), h.prototype.setPoint = function(t) {

    this.point = t, this.positions = [], t  &&  this.direction  &&  (this.positions.push(this.point.clone().add(this.direction.normalize().clone().multiplyScalar(5e3))), this.positions.push(this.point.clone().sub(this.direction.normalize().clone().multiplyScalar(5e3)))), this.needsRendering = !0
}, h.prototype.getGraphicsPath = function() {

var t = this.id,
e = this.document;
return e  &&  (t = e.getGraphicsPath() + "/" + t), t
}, h.prototype.getLineMaterialId = function(t, e) {

var n = s.LineID.GuideLine,
o = this.document;
return e  &&  !1   == =  e.isNormalGuideLine  &&  (c.isNormalParallel(o.coordinateSystem.xRay, this.direction) ? n = s.LineID.GuideLineX : c.isNormalParallel(o.coordinateSystem.yRay, this.direction) ? n = s.LineID.GuideLineY : c.isNormalParallel(o.coordinateSystem.upNormal, this.direction)  &&  (n = s.LineID.GuideLineZ)), n
}, h.prototype.getLine = function() {

if (this.positions  &&  2   == =  this.positions.length) return new o.Line3(this.positions[0], this.positions[1])
}, h.prototype.getGuidelinePlaneNormal = function() {

if (this.normal) return this.normal;
if (this.initialPoint) {

    var t = (new o.Plane).setFromCoplanarPoints(this.positions[0], this.positions[1], this.initialPoint);
    if (t.normal  &&  t.normal.length() > 0) return t.normal
}
}, h.prototype.applyMatrix = function(t) {

this.point.applyMatrix4(t), this.initialPoint.applyMatrix4(t), this.positions  &&  2   == =  this.positions.length  &&  (this.positions[0].applyMatrix4(t), this.positions[1].applyMatrix4(t), this.direction = this.positions[1].clone().sub(this.positions[0]).normalize()), this.needsRendering = !0
}, h.prototype.createMesh = function(t, e) {

if (t.visible) {

    var n = this.getLineMaterialId(t, e),
    i = e  ||  void 0,
    s = l.getLineMaterial(n, i),
    c = s.dashed,
    h = new o.BufferGeometry,
    p = new Uint32Array(2);
    p[0] = 0, p[1] = 1;
    for (var d, f = new Float32Array(3 * this.positions.length), m = 0; m < this.positions.length; m++) f[3 * m] = this.positions[m].x, f[3 * m + 1] = this.positions[m].y, f[3 * m + 2] = this.positions[m].z;
    if (h.addAttribute("position", new o.BufferAttribute(f.slice(0), 3)), h.setIndex(new o.BufferAttribute(p, 1)), c) {

        var g = h.getAttribute("position").array,
        v = new o.LineGeometry;
        if (v.setPositions(g), (d = new o.Line2(v, s)).computeLineDistances(), d.geometry.boundingBox = null, d.childDashLines = [], s.childDashMaterial  &&  s.childDashMaterial.dashed) {

            var y = u.createDashLineMeshFromVertices(h.attributes.position.array, void 0, s.childDashMaterial, h.sketchModelData);
            d.childDashLines.push(y), y.parentDashLine = d, y.selectable = !0, y.renderOrder = t.edgeRenderOrder  ||  r.RENDER_ORDER.COMMON_EDGE, y.visible = null  ==  this.customData.visible  ||  this.customData.visible, y.priority = r.RAYCAST_PRIORITY.GUIDELINE_EDGE, y.sketchModelData = {

                model: this,
                document: this.document,
                materialId: n,
                type: a.MeshType.GuideLine
            }
    }
} else d = new o.LineSegments(h, s);
return d  &&  (d.name = this.getGraphicsPath(), d.renderOrder = t.edgeRenderOrder  ||  r.RENDER_ORDER.COMMON_EDGE, d.priority = r.RAYCAST_PRIORITY.GUIDELINE_EDGE, d.selectable = !0, d.visible = null  ==  this.customData.visible  ||  this.customData.visible, d.sketchModelData = {

    model: this,
    document: this.document,
    materialId: n,
    type: a.MeshType.GuideLine
}), {

mesh: d,
meshKey: this.getGraphicsPath()
}
}
}, h.prototype.show = function(t) {

this.customData.visible = !!t, this.needsRendering = !0
}, h.prototype.fromJSON = function(t, e) {

return this.direction = new o.Vector3(t.direction.x, t.direction.y, t.direction.z), this.setPoint(new o.Vector3(t.point.x, t.point.y, t.point.z)), t.initialPoint  &&  (this.initialPoint = new o.Vector3(t.initialPoint.x, t.initialPoint.y, t.initialPoint.z)), t.normal  &&  (this.normal = new o.Vector3(t.normal.x, t.normal.y, t.normal.z)), this.id = t.id, this.customData = t.customData  ||  {
}, this
}, h.prototype.toJSON = function(t) {

var e = this,
n = void 0;
return e.customData  &&  (n = Object.assign({
}, e.customData)), {

Class: h.Class,
point: {

    x: this.point.x,
    y: this.point.y,
    z: this.point.z
},
initialPoint: this.initialPoint ? {

    x: this.initialPoint.x,
    y: this.initialPoint.y,
    z: this.initialPoint.z
} : void 0,
direction: {

    x: this.direction.x,
    y: this.direction.y,
    z: this.direction.z
},
normal: this.normal ? {

    x: this.normal.x,
    y: this.normal.y,
    z: this.normal.z
} : void 0,
customData: n,
id: e.id
}
}, t.exports = h
}, function(t, e) {

var n, o;
n = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", o = {

    rotl: function(t, e) {

        return t << e | t >>> 32 - e
    },
rotr: function(t, e) {

    return t << 32 - e | t >>> e
},
endian: function(t) {

    if (t.constructor  ==  Number) return 16711935 & o.rotl(t, 8) | 4278255360 & o.rotl(t, 24);
    for (var e = 0; e < t.length; e++) t[e] = o.endian(t[e]);
    return t
},
randomBytes: function(t) {

    for (var e = []; t > 0; t--) e.push(Math.floor(256 * Math.random()));
    return e
},
bytesToWords: function(t) {

    for (var e = [], n = 0, o = 0; n < t.length; n++, o  +=  8) e[o >>> 5] |= t[n] << 24 - o % 32;
    return e
},
wordsToBytes: function(t) {

    for (var e = [], n = 0; n < 32 * t.length; n  +=  8) e.push(t[n >>> 5] >>> 24 - n % 32 & 255);
    return e
},
bytesToHex: function(t) {

    for (var e = [], n = 0; n < t.length; n++) e.push((t[n] >>> 4).toString(16)), e.push((15 & t[n]).toString(16));
    return e.join("")
},
hexToBytes: function(t) {

    for (var e = [], n = 0; n < t.length; n  +=  2) e.push(parseInt(t.substr(n, 2), 16));
    return e
},
bytesToBase64: function(t) {

    for (var e = [], o = 0; o < t.length; o  +=  3)
    for (var r = t[o] << 16 | t[o + 1] << 8 | t[o + 2], i = 0; i < 4; i++) 8 * o + 6 * i  <=  8 * t.length ? e.push(n.charAt(r >>> 6 * (3 - i) & 63)) : e.push("=");
    return e.join("")
},
base64ToBytes: function(t) {

    t = t.replace(/[^A-Z0-9+\/]/gi, "");
    for (var e = [], o = 0, r = 0; o < t.length; r = ++o % 4) 0  !=  r  &&  e.push((n.indexOf(t.charAt(o - 1)) & Math.pow(2, -2 * r + 8) - 1) << 2 * r | n.indexOf(t.charAt(o)) >>> 6 - 2 * r);
    return e
}
}, t.exports = o
}, function(t, e) {

t.exports = function(t) {

    return !(null  ==  t  ||  !t.constructor  ||  "function"  !=  typeof t.constructor.isBuffer  ||  !t.constructor.isBuffer(t))
}
}, function(t, e, n) {

"use strict";
// Class: o
var o = function(t, e, n, o) {

    this.id = t, this.undoStack = [], this.redoStack = [], this.name = e, this.currentData = n, this.undoRedoHandler = o
};
o.Class = "Environment", o.prototype.undo = function() {

    var t = this.undoStack.pop();
    t  &&  (this.redoStack.push(t), this.undoRedoHandler  &&  (this.undoRedoHandler(t.pre), this.currentData = t.pre))
}, o.prototype.redo = function() {

var t = this.redoStack.pop();
t  &&  (this.undoStack.push(t), this.undoRedoHandler  &&  (this.undoRedoHandler(t.post), this.currentData = t.post))
}, o.prototype.commit = function(t) {

this.redoStack = [], this.undoStack.push({

    pre: this.currentData,
    post: t
}), this.currentData = t
}, t.exports = {

Environment: o,
EnvironmentNameEnum: {

    GroupEdit: "GroupEdit"
}
}
}, function(t, e, n) {

"use strict";
var o = n(0),
r = n(20),
i = n(14),
a = function() {
};

function s(t, e, n) {

    t.add(e, n, {

        visited: !0
    })
}

function l(t, e, n) {

    var o = t.get(e, n);
    return !(!o  ||  1  !=  o.visited)
}
a.prototype.getEdgeSet = function(t, e, n) {

    for (var o = t.getVertexEdges(e), r = 0; r < o.length; r++) o[r]  ==  n  &&  o.splice(r, 1);
    return o.origin = e, o
}, a.prototype.getEdgeSetOnPlane = function(t, e, n, r) {

for (var i = [], a = this.getEdgeSet(t, e, n), s = 0; s < a.length; s++) {

    n = a[s];
    var l = t.vertices[n];
    o.isPointOnPlane(r, l)  &&  i.push(n)
}
return i
}, a.prototype.resolveEdge = function(t, e, n) {

for (var o = e[0], a = e[e.length - 1], l = e[e.length - 2], c = this.getEdgeSet(t, a, l), u = new i; c.length > 0;) {

    var h = c.pop(),
    p = this.getPlaneFromSegments(t, e)  ||  this.findAPlane(t, o, a, h);
    if (p) {

        if ((d = r.clone(e)).push(h), h  ==  e[0]) {

            n.splice(0, n.length), n.push(d);
            break
        }
    s(u, a, h), this.findConnectedPathOnPlane(t, d, p, u, n)
} else {

var d;
(d = r.clone(e)).push(h), this.resolveEdge(t, d, n)
}
}
}, a.prototype.getPlaneFromSegments = function(t, e) {

if (e.length > 2)
for (var n = e[0], o = e[1], r = 2; r < e.length; r++) {

    var i = e[r],
    a = this.findAPlane(t, n, o, i);
    if (a) return a
}
}, a.prototype.findAPlane = function(t, e, n, r) {

var i = t.vertices[e],
a = t.vertices[n],
s = t.vertices[r];
return o.getPlane([
    [i, a, s]
])
}, a.prototype.findConnectedPathOnPlane = function(t, e, n, o, i) {

for (var a = e[e.length - 1], c = e[e.length - 2], u = this.getEdgeSetOnPlane(t, a, c, n); u  &&  u.length > 0;) {

    var h = u.pop();
    if (0  ==  l(o, a, h)) {

        var p = r.clone(e);
        p.push(h), s(o, a, h), h  ==  e[0] ? i.push(p) : this.findConnectedPathOnPlane(t, p, n, o, i)
    }
}
}, t.exports = a
}, function(t, e, n) {

"use strict";
var o = n(92),
r = n(23),
i = n(4),
a = n(1),
s = n(6),
l = n(18),
c = n(46),
u = n(19),
h = n(2),
p = function(t, e) {

    this.document = t, this.plane = e, this.validEdges = new Set, this.connectsMap = new Map, this.invalidEdges = new Set, this.root = void 0, this.outNode = void 0, this.toLocalMatrix = l.worldToPlaneLocalMatrix(e), this.sourceLines = []
};
p.prototype.search = function(t) {

    var e = this._search(t, !0),
    n = this._search(t, !1),
    o = [];
    return e  &&  o.push(e), n  &&  o.push(n), o
}, p.prototype._addNodeChild = function(t, e) {

var n = this.document.vertices[e].clone().applyMatrix4(this.toLocalMatrix),
o = t.addChild(e);
return o.vertex2d = n, o
}, p.prototype._initSegmentNodes = function(t) {

this.sourceLines = [], this.root = new o(t[0], null), this.root.vertex2d = this.document.vertices[this.root.data].clone().applyMatrix4(this.toLocalMatrix), this.root.processed = !0;
for (var e = this.root, n = 1; n < t.length; n++) {

    var r = this._addNodeChild(e, t[n]);
    r.processed = !0, this.sourceLines.push(new THREE.Line3(e.vertex2d, r.vertex2d)), this._addValidEdge(e.data, r.data), e = r
}
this.outNode = e
}, p.prototype._search = function(t, e) {

this.invalidEdges.clear(), this.validEdges.clear(), this._initSegmentNodes(t);
for (var n = this.outNode, o = void 0; n;) {

    if (n.processed = !0, n.data   == =  this.root.data) {

        this._addValidEdge(n.parent.data, n.data), o = n, n = void 0;
        break
    }
if (this._isQualifiedNode(n)) {

    if (!(r = this.connectsMap.get(n.data))) {

        var r, s = this.document.vertices[this.root.data],
        l = this.document.vertices[n.data];
        r = (r = this.document.getVertexEdges(n.data, !0)).filter(function(t) {

            var e = this.document.vertices[t],
            n = i.getPolygonNormal([s, l, e]);
            return !n  ||  a.isNormalParallel(n, this.plane.normal)
        }.bind(this)), this.connectsMap.set(n.data, r)
}
var c = [];
r.forEach(function(t) {

    t  ! ==   n.parent.data  &&  (this._isValidEdge(t, n.data)  ||  this._isInvalidEdge(n.data, t)  ||  c.push(t))
}.bind(this)), c.length  <=  0 ? (h = void 0, (u = this._removeMinimumBranch(n))  &&  (h = this._searchNearestNoneProcessedNode(u, !0, e)), n = h) : ((c = this._sortNextConnections(n, c)).forEach(function(t) {

this._addNodeChild(n, t)
}.bind(this)), this._addValidEdge(n.parent.data, n.data), n = e ? n.children[0] : n.children[n.children.length - 1])
} else {

var u, h = void 0;
(u = this._removeMinimumBranch(n))  &&  (h = this._searchNearestNoneProcessedNode(u, !0, e)), n = h
}
}
if (o) {

    var p = o.getAncestorChain(!0);
    return (p = p.reverse()).map((function(t) {

        return t.data
    }))
}
}, p.prototype._isQualifiedNode = function(t) {

return !t.searchAncestor(!1, (function(e) {

    return e.data   == =  t.data
}))  &&  !this._hasIntersectionWithSourceLines(t)
}, p.prototype._hasIntersectionWithSourceLines = function(t) {

if (t   == =  this.outNode  ||  t.parent   == =  this.outNode) return !1;
var e = t.parent.vertex2d,
n = t.vertex2d,
o = new THREE.Line3(e, n);
return this.sourceLines.some((function(t) {

    var i = s.isLeft2D(t.start, t.end, e) * s.isLeft2D(t.start, t.end, n);
    return !r.larger(i, 0)  &&  !!s.getIntersection(t, o, !0, !0)
}))
}, p.prototype._removeMinimumBranch = function(t) {

for (var e = t.getAncestorChain(!0, function(t) {

    return t.children.length  <=  1  &&  t  ! ==   this.outNode
}.bind(this)), n = 0; n < e.length - 1; n++) {

var o = e[n + 1],
r = e[n];
this._removeValidEdge(o.data, r.data), this._addInvalidEdge(o.data, r.data)
}
var i = e[e.length - 1],
a = i.parent;
return a  &&  (this._removeValidEdge(a.data, i.data), this._addInvalidEdge(a.data, i.data), a.removeChild(i)), a
}, p.prototype._searchNearestNoneProcessedNode = function(t, e, n) {

for (var o, r = e ? t : t.parent; r;) {

    if (n) {

        for (var i = 0; i < r.children.length; i++)
        if (!(a = r.children[i]).processed) {

            o = a;
            break
        }
} else
for (i = r.children.length - 1; i  >=  0; i--) {

    var a;
    if (!(a = r.children[i]).processed) {

        o = a;
        break
    }
}
if (o) break;
r = r.parent
}
return o
}, p.prototype._sortNextConnections = function(t, e) {

var n = this.document.vertices[t.parent.data],
o = this.document.vertices[t.data],
r = o.clone().sub(n).normalize(),
i = e.map(function(t) {

    var e = this.document.vertices[t].clone();
    return e.index = t, e
}.bind(this));
return i.forEach(function(t) {

    var e = t.clone().sub(o).normalize(),
    n = r.clone().cross(e),
    i = n.lengthSq(),
    s = r.dot(e);
    0   == =  i  ||  a.isSameDirection(n, this.plane.normal)  ||  (s = 2 - s), t.dot = s
}.bind(this)), i.sort((function(t, e) {

return t.dot < e.dot ? -1 : t.dot > e.dot ? 1 : 0
})), i.map((function(t) {

return t.index
}))
}, p.prototype._addValidEdge = function(t, e) {

var n = this._getEdgeText(t, e);
this.validEdges.add(n)
}, p.prototype._isValidEdge = function(t, e) {

var n = this._getEdgeText(t, e);
return this.validEdges.has(n)
}, p.prototype._removeValidEdge = function(t, e) {

var n = this._getEdgeText(t, e);
this.validEdges.delete(n)
}, p.prototype._addInvalidEdge = function(t, e) {

var n = this._getEdgeText(t, e);
this.invalidEdges.add(n)
}, p.prototype._isInvalidEdge = function(t, e) {

var n = this._getEdgeText(t, e);
return this.invalidEdges.has(n)
}, p.prototype._getEdgeText = function(t, e) {

return t + ", " + e
};
// Class: d
var d = function(t) {

    this.document = t
};
d.prototype.searchMiniLoopsForSegments = function(t) {

    if (!t  ||  t.length < 2) return [];
    var e = this.document.getVertexEdges(t[0], !0),
    n = this.document.getVertexEdges(t[t.length - 1], !0);
    if (e.length  <=  1  &&  n.length  <=  1) return [];
    var o = [];
    if (t.length  >=  3) {

        var r = t.map(function(t) {

            return this.document.vertices[t]
        }.bind(this)),
    a = i.getPlaneFromPolygon(r);
    a  &&  o.push(a)
}
if (o.length  <=  0) {

    var s = t[t.length - 2],
    l = t[t.length - 1],
    c = this.document.getVertexEdges(l, !0),
    u = c.indexOf(s);
    u  >=  0  &&  c.splice(u, 1), this._classifyConnectedVertices(s, l, c).forEach((function(t, e) {

        o.push(e)
    }))
}
var h = [];
return o.forEach(function(e) {

    var n = new p(this.document, e).search(t);
    n.length, this._extractMiniLoops(n, e).forEach((function(t) {

        h.push(t)
    }))
}.bind(this)), h
}, d.prototype._classifyConnectedVertices = function(t, e, n) {

var o = [],
r = new Set;
n.forEach(function(n) {

    this._getPlanes(t, e, n, r).forEach((function(t) {

        var e = o.find((function(e) {

            return a.isNormalParallel(e.normal, t.normal)
        }));
    e ? e.indices.push(n) : (t.indices = [n], o.push(t))
}))
}.bind(this));
var i = new Map;
return o.forEach((function(t) {

    i.set(t, t.indices)
})), i
}, d.prototype._getPlanes = function(t, e, n, o) {

o.add(t), o.add(e), o.add(n);
var r = this.document.vertices[t],
a = this.document.vertices[e],
s = this.document.vertices[n],
l = i.getPlaneFromPolygon([r, a, s]);
return l ? [l] : []
}, d.prototype._extractMiniLoops = function(t, e) {

function n(t) {

    return t.map((function(t) {

        return t.map((function(t) {

            return new ClipperLib.IntPoint(t.x, t.y)
        }))
}))
}
if (!t  ||  t.length  <=  0) return [];
var o = l.worldToPlaneLocalMatrix(e),
r = t.map(function(t) {

    return [t.map(function(t) {

            return this.document.vertices[t]
        }.bind(this))]
}.bind(this)),
i = new c(void 0, [], r, o),
a = r.map((function(t) {

    return i.face3dTo2dMap.get(t)
}));
a.forEach((function(t) {

    ClipperLib.JS.ScaleUpPaths(t, h.global.CLIPPER_SCALE_FACTOR)
}));
var s = [];
if ((a = a.filter((function(t) {

    return Math.abs(ClipperLib.JS.AreaOfPolygons(t))  >=  h.global.CLIPPER_MINI_AREA_SCALE
}))).length  >=  1) {

s.push(n(a[0]));
for (var p = 1; p < a.length; p++) {

    var d = [],
    f = a[p],
    m = !1;
    s.forEach(function(t) {

        var e = u.intersectFace(t, f, {

            scaleUpDown: !1
        });
    e.length > 0 ? (m = !0, e.forEach((function(t) {

        d.push(t)
    }))) : d.push(n(t))
}.bind(this)), m  ||  d.push(n(f)), s = d
}
}
return a.forEach((function(t) {

    ClipperLib.JS.ScaleDownPaths(t, h.global.CLIPPER_SCALE_FACTOR)
})), s.forEach((function(t) {

ClipperLib.JS.ScaleDownPaths(t, h.global.CLIPPER_SCALE_FACTOR)
})), s = i.restoreFace3ds(s)
}, t.exports = d
}, function(t, e, n) {

"use strict";
// Class: o
var o = function(t, e) {

    this.data = t, this.parent = e, this.children = []
};
o.prototype.addChild = function(t) {

    var e = new o(t, this);
    return this.children.push(e), e
}, o.prototype.removeChild = function(t) {

var e = this.children.indexOf(t);
e  >=  0  &&  this.children.splice(e, 1)
}, o.prototype.searchNode = function(t) {

var e = [];
if (o._breadthFirstTraverse(this, (function(n) {

    return n.data  ! ==   t  ||  (e.push(n), !1)
})), !(e.length  <=  0)) return e[0]
}, o.prototype.searchAncestor = function(t, e) {

for (var n = t ? this : this.parent; n;) {

    if (e(n)) return n;
    n = n.parent
}
}, o.prototype.getLeaves = function() {

var t = [];
return o._breadthFirstTraverse(this, (function(e) {

    return e.children.length  <=  0  &&  t.push(e), !0
})), t
}, o.prototype.getRoot = function() {

for (var t = this; t.parent;) t = t.parent;
return t
}, o.prototype.forEach = function(t) {

if ("function"  !=  typeof t) throw new TypeError("forEach() callback must be a function");
return o._breadthFirstTraverse(this, t), this
}, o.prototype.getAncestorChain = function(t, e) {

var n = [];
!t  ||  e  &&  !e(this)  ||  n.push(this);
for (var o = this.parent; o  &&  (!e  ||  e(o));) n.push(o), o = o.parent;
return n
}, o.prototype.getDescendantChains = function(t, e) {

if (t  &&  e  &&  !e(this)) return [];
var n = [];
t  &&  n.push(this);
var o = this.children.slice();
o.parentChain = n;
for (var r = [o], i = []; r.length > 0;) {

    var a = [];
    r.forEach((function(t) {

        t.forEach((function(n) {

            var o = t.parentChain.slice();
            if (e  &&  !e(n)) i.push(o);
            else if (o.push(n), n.children.length  <=  0) i.push(o);
            else {

                var r = n.children.slice();
                r.parentChain = o, a.push(r)
            }
    }))
})), r = a
}
return i
}, o._breadthFirstTraverse = function(t, e) {

for (var n = [t]; n.length > 0;) {

    for (var o = [], r = 0; r < n.length; r++) {

        var i = n[r];
        if (!e(i)) return;
        i.children.forEach((function(t) {

            o.push(t)
        }))
}
n = o
}
}, o._depthFirstTraverse = function(t, e) {

for (var n = [t]; n.length > 0;) {

    var o = n.shift();
    if (!e(o)) return;
    n = o.children.slice().concat(n)
}
}, t.exports = o
}, function(t, e, n) {

"use strict";
var o = n(60),
r = -1,
i = function() {

    this.AABB = new o, this.object = null, this.parentNodeIndex = r, this.leftNodeIndex = r, this.rightNodeIndex = r, this.nextNodeIndex = r
};
i.prototype.isLeaf = function() {

    return this.leftNodeIndex   == =  r
};
// Class: a
var a = function(t) {

    this._nodes = new Array(t), this._objectNodeIndexMap = new Map, this._rootNodeIndex = r, this._allocatedNodeCount = 0, this._nextFreeNodeIndex = 0, this._nodeCapacity = t, this._growthSize = t;
    for (var e = 0; e < t; e++) {

        var n = new i;
        n.nextNodeIndex = e + 1, this._nodes[e] = n
    }
this._nodes[t - 1].nextNodeIndex = r
};
a.prototype.allocateNode = function() {

    if (this._nextFreeNodeIndex   == =  r) {

        if (this._allocatedNodeCount  ! ==   this._nodeCapacity) return;
        this._nodeCapacity  +=  this._growthSize;
        var t = new Array(this._nodeCapacity - this._allocatedNodeCount);
        this._nodes = this._nodes.concat(t);
        for (var e = this._allocatedNodeCount; e < this._nodeCapacity; e++) {

            var n = new i;
            n.nextNodeIndex = e + 1, this._nodes[e] = n
        }
    this._nodes[this._nodeCapacity - 1].nextNodeIndex = r, this._nextFreeNodeIndex = this._allocatedNodeCount
}
e = this._nextFreeNodeIndex;
var o = this._nodes[e];
return o.parentNodeIndex = r, o.leftNodeIndex = r, o.rigtNodeIndex = r, this._nextFreeNodeIndex = o.nextNodeIndex, this._allocatedNodeCount++, e
}, a.prototype.deallocateNode = function(t) {

this._nodes[t].nextNodeIndex = this._nextFreeNodeIndex, this._nextFreeNodeIndex = t, this._allocatedNodeCount--
}, a.prototype.queryOverlaps = function(t) {

var e = [],
n = [],
o = t.AABB;
for (n.push(this._rootNodeIndex); n.length > 0;) {

    var i = n.pop();
    if (i  ! ==   r) {

        var a = this._nodes[i];
        a.AABB.overlaps(o, !0)  &&  a.object  ! ==   t  &&  (a.isLeaf() ? e.push(a.object) : (n.push(a.leftNodeIndex), n.push(a.rightNodeIndex)))
    }
}
return e
}, a.prototype._insertLeaf = function(t) {

if (this._nodes[t].parentNodeIndex   == =  r  &&  this._nodes[t].leftNodeIndex   == =  r  &&  this._nodes[t].rightNodeIndex   == =  r) {

    if (this._rootNodeIndex   == =  r) return void(this._rootNodeIndex = t);
    for (var e = this._rootNodeIndex, n = this._nodes[t]; !this._nodes[e].isLeaf();) {

        var o, i, a = this._nodes[e],
        s = a.leftNodeIndex,
        l = a.rightNodeIndex,
        c = this._nodes[s],
        u = this._nodes[l],
        h = a.AABB.merge(n.AABB),
        p = 2 * h.surfaceArea,
        d = 2 * (h.surfaceArea - a.AABB.surfaceArea);
        if (o = c.isLeaf() ? n.AABB.merge(c.AABB).surfaceArea + d : n.AABB.merge(c.AABB).surfaceArea - c.AABB.surfaceArea + d, i = u.isLeaf() ? n.AABB.merge(u.AABB).surfaceArea + d : n.AABB.merge(u.AABB).surfaceArea - u.AABB.surfaceArea + d, p < o  &&  p < i) break;
        e = o < i ? s : l
    }
var f = e,
m = this._nodes[f],
g = m.parentNodeIndex,
v = this.allocateNode(),
y = this._nodes[v];
if (y.parentNodeIndex = g, y.AABB = n.AABB.merge(m.AABB), y.leftNodeIndex = f, y.rightNodeIndex = t, n.parentNodeIndex = v, m.parentNodeIndex = v, g   == =  r) this._rootNodeIndex = v;
else {

    var b = this._nodes[g];
    b.leftNodeIndex   == =  f ? b.leftNodeIndex = v : b.rightNodeIndex = v
}
e = n.parentNodeIndex, this._fixUpwardsTree(e)
}
}, a.prototype._removeLeaf = function(t) {

if (t  ! ==   this._rootNodeIndex) {

    var e = this._nodes[t],
    n = e.parentNodeIndex,
    o = this._nodes[n],
    i = o.parentNodeIndex,
    a = o.leftNodeIndex   == =  t ? o.rightNodeIndex : o.leftNodeIndex;
    if (a  ! ==   r) {

        var s = this._nodes[a];
        if (i  ! ==   r) {

            var l = this._nodes[i];
            l.leftNodeIndex   == =  n ? l.leftNodeIndex = a : l.rightNodeIndex = siblingNodeInex, s.parentNodeIndex = i, this.deallocateNode(n), this._fixUpwardsTree(i)
        } else this._rootNodeIndex = a, s.parentNodeIndex = r, deallocatedNode(n);
    e.parentNodeIndex = r
}
} else this._rootNodeIndex = r
}, a.prototype._updateLeaf = function(t, e) {

var n = this._nodes[t];
n.AABB.contains(e)  ||  (this._removeLeaf(t), n.AABB = e, this._insertLeaf(t))
}, a.prototype._fixUpwardsTree = function(t) {

for (; t  ! ==   r;) {

    var e = this._nodes[t];
    if (e.leftNodeIndex   == =  r  ||  e.rightNodeIndex   == =  r) return;
    var n = this._nodes[e.leftNodeIndex],
    o = this._nodes[e.rightNodeIndex];
    e.AABB = n.AABB.merge(o.AABB), t = e.parentNodeIndex
}
}, a.prototype.insertObject = function(t) {

var e = this.allocateNode(),
n = this._nodes[e];
n.AABB = t.AABB, n.object = t, this._insertLeaf(e), this._objectNodeIndexMap.set(t, e)
}, a.prototype.removeObject = function(t) {

var e = this._objectNodeIndexMap.get(t);
this._removeLeaf(e), deallocateNode(e), this._objectNodeIndexMap.delete(t)
}, a.prototype.updateObject = function(t) {

var e = this._objectNodeIndexMap.get(t);
this._updateLeaf(e, t.AABB)
}, t.exports = a
}, function(t, e, n) {

"use strict";
var o = n(0),
r = {
},
i = n(6),
a = n(15);
r.containsPolyPlane = function(t, e) {

    var n;
    return r.breadthFirstTraverse(t, (function(t) {

        for (var r = !0, i = t.polyPlanes, a = 0; a < i.length; a++) {

            var s = i[a],
            l = s.plane;
            if (l  &&  o.isTheSamePlane(l, e)) {

                n = s, r = !1;
                break
            }
    }
return r
})), n
}, r.getAllPolyPathsFromDocJson = function(t) {

var e = [];
return r.breadthFirstTraverse(t, (function(t) {

    var n = t.polyPlanes;
    n  &&  n.forEach((function(t) {

        var n = t.paths;
        n  &&  n.forEach((function(t) {

            e.push(t)
        }))
}))
})), e
}, r.getAllPolyPaths = function(t) {

var e = [];
return r.breadthFirstTraverse(t, (function(n) {

    return t.getPolyPaths().forEach((function(t) {

        e.push(t)
    })), !0
})), e
}, r.getNearestVertex = function(t, e) {

var n = [];
if (r.breadthFirstTraverse(t, (function(t) {

    var o = t.verticeMap.nearestVertex(e);
    return o  &&  n.push({

        nearest: o,
        document: t
    }), !0
})), !(n.length  <=  0)) {

if (1  ==  n.length) return n[0];
var o = Number.MAX_VALUE,
i = void 0;
return n.forEach((function(t) {

    var n = t.nearest.distanceToSquared(e);
    n < o  &&  (i = t, o = n)
})), i
}
}, r.getAllCircleCenters = function(t) {

var e = [];
return r.breadthFirstTraverse(t, (function(t) {

    return t.polyPlanes.forEach((function(t) {

        t.getCircleCenters().forEach((function(t) {

            e.push(t)
        }))
})), !0
})), e
}, r.getAllPolygonCenters = function(t) {

var e = [];
return r.breadthFirstTraverse(t, (function(t) {

    return t.polyPlanes.forEach((function(t) {

        t.getPolygonCenters().forEach((function(t) {

            e.push(t)
        }))
})), !0
})), e
}, r.getAllGuideLineIntersectionPoints = function(t) {

var e = t.getRootDocument().guideLines,
n = [],
o = {
};
t.getEditablePolyPathes().forEach((function(t) {

    t.get3DPath().forEach((function(t) {

        for (var r = 0; r < t.length; ++r) {

            var a = r + 1 < t.length ? r + 1 : 0,
            s = new THREE.Line3(t[r], t[a]),
            l = t[r].toArray().join(", "),
            c = t[a].toArray().join(", "),
            u = l + "-" + c,
            h = c + "-" + l;
            if (!o[u]) {

                for (var p = 0; p < e.length; ++p) {

                    var d = e[p].getLine(),
                    f = i.getIntersection(d, s, !1, !0);
                    f  &&  (f.guideLine = e[p], n.push(f))
                }
            o[u] = !0, o[h] = !0
        }
}
}))
}));
for (var r = 0; r < e.length; ++r)
for (var a = r + 1; a < e.length; ++a) {

    var s = e[r].getLine(),
    l = e[a].getLine();
    if (s  &&  l) {

        var c = i.getIntersection(s, l);
        c  &&  (c.guideLine = e[r], n.push(c))
    }
}
return n
}, r.getAllPolyPathPointsOnThePlane = function(t, e) {

var n = [],
o = {
};
return e.getPolyplanesForProjection().forEach((function(e) {

    a.isTheSamePlane(e.plane, t)  &&  e.paths.forEach((function(t) {

        t.get3DPath().forEach((function(t) {

            for (var e = 0; e < t.length; ++e) {

                var r = e + 1 < t.length ? e + 1 : 0,
                i = t[e].clone().add(t[r]).multiplyScalar(.5);
                n.push(i);
                var a = t[e].toArray().join(", ");
                o[a]  ||  (o[a] = t[e]), n.push(t[e])
            }
    }))
}))
})), n
}, r.getAllPolyPathPoints = function(t, e) {

var n = [],
o = {
};
return t.getPolyplanesForProjection().forEach((function(t) {

    t.paths.forEach((function(t) {

        var r = t.get3DPath();
        e  &&  (t.isSmoothFace()  ||  t.getCircleCenters().length)  ||  r.forEach((function(t) {

            for (var e = 0; e < t.length; ++e) {

                var r = e + 1 < t.length ? e + 1 : 0,
                i = t[e].clone().add(t[r]).multiplyScalar(.5);
                n.push(i);
                var a = t[e].toArray().join(", ");
                o[a]  ||  (o[a] = t[e]), n.push(t[e])
            }
    }))
}))
})), n
}, r.getAllContentCenters = function(t) {

var e = n(47),
o = [];
return r.breadthFirstTraverse(t, (function(t) {

    if (t instanceof e) {

        var n = t.getContentCenter();
        o.push({

            center: n,
            doc: t
        })
}
return !0
})), o
}, r.breadthFirstTraverse = function(t, e) {

for (var n = [t]; n.length > 0;) {

    for (var o = [], r = 0; r < n.length; r++) {

        var i = n[r];
        if (i.isTextDocument  &&  i.isTextDocument()  ||  !e(i)) return;
        for (var a in i.children) o.push(i.children[a])
    }
n = o
}
}, r.depthFirstTraverse = function(t, e) {

for (var n = [t]; n.length > 0;) {

    var o = n.shift();
    if (!e(o)) return;
    var r = [];
    for (var i in o.children) r.push(o.children[i]);
    n = r.concat(n)
}
}, t.exports = r
}, function(t, e, n) {

var o = n(25);
o.Bins = function(t) {

    this._bins = new o.HashMap(t)
}, o.Bins.prototype.put = function(t, e) {

var n;
this._bins.contains(t) ? n = this._bins.get(t) : (n = new o.HashSet, this._bins.put(t, n)), n.add(e)
}, o.Bins.prototype.get = function(t) {

return this._bins.get(t)
}, o.Bins.prototype.forEach = function(t) {

this._bins.forEach(t)
}, t.exports = o.Bins
}, function(t, e, n) {

var o = n(25);
o.Fifo = function(t, e) {

    if (this.content = [], this.length = 0, this.size = void 0  ! ==   t ? t : Number.POSITIVE_INFINITY, void 0  ! ==   e)
    for (var n = 0; n < this.size; n++) this.enqueue(e)
}, o.Fifo.prototype.enqueue = function(t) {

if (this.content.unshift(t), this.content.length > this.size) var e = this.content.pop();
else e = null;
return this.length = this.content.length, e
}, o.Fifo.prototype.dequeue = function() {

if (0  ! ==   this.content.length) var t = this.content.pop();
else t = null;
return this.length = this.content.length, t
}, o.Fifo.prototype.read = function(t) {

return this.content[t]
}, o.Fifo.prototype.write = function(t, e) {

this.content[t] = e
}, t.exports = o.Fifo
}, function(t, e, n) {

var o = n(25),
r = n(49),
i = n(62);
o.Graph = function(t, e) {

    this.ehash = void 0  ! ==   e ? function(t) {

        return e(t.el0, t.el1)
    } : void 0, this._vertices = new r(t), this._edges = new i(this.ehash)
}, o.Graph.Vertex = function(t) {

this.element = t, this.edges = new i, this.fanout_ = new i, this.fanin_ = new i
}, o.Graph.Vertex.prototype.connectedVertices = function() {

var t = this,
e = new i;
return t.edges.forEach((function(n) {

    n.el0  ! ==   t ? e.add(n.el0) : n.el1  ! ==   t  &&  e.add(n.el1)
})), e
}, o.Graph.Vertex.prototype.fanout = function() {

return this.fanout_
}, o.Graph.Vertex.prototype.fanin = function() {

var t = this,
e = new i;
return t.edges.forEach((function(n) {

    n.el1   == =  t  &&  e.add(n.el0)
})), e
}, o.Graph.Edge = function(t, e, n, o) {

this.el0 = t, this.el1 = e, this.cost = n, this.data = o
}, o.Graph.Edge.prototype.other = function(t) {

return this.el0   == =  t ? this.el1 : this.el1   == =  t ? this.el0 : null
}, o.Graph.prototype.connectedVertices = function(t) {

return this._vertices.get(t).connectedVertices().collect((function(t) {

    return t.element
}))
}, o.Graph.prototype.addVertex = function(t) {

var e = new o.Graph.Vertex(t);
return this._vertices.contains(t)  ||  this._vertices.put(t, e), e
}, o.Graph.prototype.removeVertex = function(t) {

var e = this,
n = this._vertices.get(t);
n  &&  (n.edges.forEach((function(t) {

    e.removeEdge(t)
})), this._vertices.remove(t))
}, o.Graph.prototype.copyVertices = function(t) {

var e = this;
t.forEachVertex((function(t) {

    e.addVertex(t.element)
}))
}, o.Graph.prototype.vertices = function() {

var t = new i;
return this._vertices.forEach((function(e, n) {

    t.add(n.element)
})), t
}, o.Graph.prototype.forEachVertex = function(t) {

this._vertices.forEach((function(e, n) {

    t(n)
}))
}, o.Graph.prototype.fanout = function(t) {

return this._vertices.get(t).fanout()
}, o.Graph.prototype.forEachPair = function(t) {

var e = new i;
this._vertices.forEach((function(n, o) {

    e.forEach((function(e) {

        t(o, e)
    })), e.add(o)
}))
}, o.Graph.prototype.forEachEdge = function(t) {

this._edges.forEach(t)
}, o.Graph.prototype.addEdge = function(t, e, n, r) {

if (t   == =  e) return null;
var i = new o.Graph.Edge(this._vertices.get(t), this._vertices.get(e), n, r);
return this._vertices.get(t).edges.add(i), this._vertices.get(t).fanout_.add(i), this._vertices.get(e).edges.add(i), this._vertices.get(e).fanin_.add(i), this._edges.add(i), i
}, o.Graph.prototype.removeEdge = function(t) {

this.edges = new i, this.fanout_ = new i, this.fanin_ = new i, t.el0  &&  (t.el0.edges.remove(t), t.el0.fanout_.remove(t), t.el0.fanin_.remove(t)), t.el1  &&  (t.el1.edges.remove(t), t.el1.fanout_.remove(t), t.el1.fanin_.remove(t)), this._edges.remove(t)
}, o.Graph.prototype.connectedComponents = function() {

var t = new i,
e = new i,
n = new i;
return this.forEachVertex((function(r) {

    if (!t.contains(r)) {

        var a = new o.Graph;
        n.add(a);
        var s = new i;
        for (s.add(r), a.addVertex(r.element); !s.empty();) {

            var l = s.pop();
            t.add(l), l.edges.forEach((function(n) {

                e.contains(n)  ||  (a.addVertex(n.el0.element), a.addVertex(n.el1.element), a.addEdge(n.el0.element, n.el1.element), t.contains(n.el0)  ||  s.add(n.el0), t.contains(n.el1)  ||  s.add(n.el1), e.add(n))
            }))
    }
}
})), n
}, o.Graph.prototype.MinimumSpanningTree = function(t) {

var e = new i,
n = new i,
r = new i,
a = new o.Graph;
a.copyVertices(this), n.addAll(this._vertices);
var s = n.pop();
for (e.add(s), r.addAll(s.edges); n.size() > 0;) {

    var l = r.getMin((function(t) {

        return t.cost
    }));
a.addEdge(l.el0.element, l.el1.element, l.cost, l.data);
var c = null;
n.contains(l.el0) ? (c = l.el0, l.el1) : (c = l.el1, l.el0), n.remove(c), e.add(c), r.addAll(c.edges), r.removeWhere((function(t) {

    return !(!e.contains(t.el0)  ||  !e.contains(t.el1))
}))
}
return a
}, o.Graph.prototype.cycles = function(t) {

var e = this.connectedComponents(),
n = new i;
return e.forEach((function(t) {

    n.addAll(t.cycles_simple())
})), n
}, o.Graph.prototype.cycles_simple = function() {

var t = new i,
e = new i,
n = new o.Graph,
r = new o.Graph;
r.copyVertices(this), n.copyVertices(this);
var a = this._vertices.getIndex(0);
e.add(a),
function o(i) {

    i.edges.forEach((function(a) {

        if (!t.contains(a)) {

            t.add(a);
            var s = a.other(i);
            e.contains(s) ? n.addEdge(i.element, s.element) : (e.add(s), r.addEdge(i.element, s.element), o(s))
        }
}))
}(a);
var s = new i;
return n.forEachEdge((function(t) {

    var e = [],
    n = r._vertices.get(t.el0.element),
    o = r._vertices.get(t.el1.element),
    i = n;
    for (e.push(i.element); i  ! ==   o;) i = i.fanin().getIndex(0), e.push(i.element);
    s.add(e)
})), s
}, o.Graph.prototype.breathFirstPath = function(t, e) {

var n = this._vertices.get(t),
o = this._vertices.get(e),
r = [];
if (n  ==  o) return r.push(n), r.push(o), r;
var a = function t(e, n) {

    if (e.add(n), n   == =  o) return !0;
    var i = !1;
    return n.connectedVertices().forEach((function(n) {

        if (!e.contains(n)) {

            var o = t(e, n);
            o  &&  r.unshift(n), i |= o
        }
})), i
}(new i, n);
return a  &&  r.unshift(n), r
}, o.Graph.subGraph = function(t, e) {

this.color = e, this.graph = t, this.vertices = new r, this.edges = new i
}, o.Graph.prototype.getBiconnectedComponents = function() {

var t, e, n = this,
r = [],
i = [],
a = n._vertices.size(),
s = a + 1,
l = 0,
c = [];

function u(h) {

    if (h.bccIndex = r.push(h), h.bccIndex > 1  &&  i.push(h.bccIndex), h.connectedVertices().forEach((function(t) {

        if (t  !=  h)
        if (0   == =  t.bccIndex) i.push(h.bccIndex), t.prevVisited = h, u(t);
        else
        for (; h.bccIndex > 1  &&  t.bccIndex < i[i.length - 2];) i.pop(), i.pop()
    })), 1   == =  h.bccIndex)(t = r.pop()).bccIndex = a, t.color.push(l), e.vertices.put(t.element, t);
else if (h.bccIndex   == =  i[i.length - 1]) {

    for (i.pop(), i.pop(), a++, l = a - s, e = new o.Graph.subGraph(n, l), c.push(e); h.bccIndex  <=  r.length;)(t = r.pop()).bccIndex = a, t.color.push(l), e.vertices.put(t.element, t), null  ! ==   t.visitedBy  &&  (t.isArticulationPoint = !0, t.color.push(t.visitedBy), c[t.visitedBy].vertices.put(t.element, t));
    var p = t.prevVisited;
    null  ! ==   p.visitedBy  &&  (p.isArticulationPoint = !0, p.color.push(p.visitedBy), c[p.visitedBy].vertices.put(p.element, p)), p.visitedBy = l
}
}
return n.forEachVertex((function(t) {

    t.color = [], t.bccIndex = 0, t.isArticulationPoint = !1, t.visitedBy = null
})), n.forEachVertex((function(t) {

0   == =  t.bccIndex  &&  (0  ==  t.edges.size() ? (a++, l = a - s, e = new o.Graph.subGraph(n, l), c.push(e), t.bccIndex = a, t.color.push(l), e.vertices.put(t.element, t)) : u(t))
})), n.forEachEdge((function(t) {

var e = Math.min(t.el0.bccIndex, t.el1.bccIndex) - s;
t.color = e, c[e].edges.add(t)
})), c
}, t.exports = o.Graph
}, function(t, e, n) {

var o = n(25);
o.HeapItem = function(t, e) {

    this.obj = t, this.cost = e
}, o.Heap = function(t) {

this._content = [], this._comp = t ? this._less : this._more
}, o.Heap.prototype.empty = function() {

this._content = []
}, o.Heap.prototype.isEmpty = function() {

return 0   == =  this._content.length
}, o.Heap.prototype.size = function() {

return this._content.length
}, o.Heap.prototype.insert = function(t, e) {

this._content.push(new o.HeapItem(t, e)), this._swim(this._last())
}, o.Heap.prototype.push = function(t, e) {

this.insert(t, e)
}, o.Heap.prototype.top = function() {

return this.isEmpty() ? null : this._content[0].obj
}, o.Heap.prototype.pop = function() {

var t = this._last(),
e = this._content[0].obj;
return this._exch(0, t), this._content.splice(t, 1), this._sink(0), e
}, o.Heap.prototype._exch = function(t, e) {

var n = this._content[t];
this._content[t] = this._content[e], this._content[e] = n
}, o.Heap.prototype._last = function() {

return this._content.length - 1
}, o.Heap.prototype._swim = function(t) {

for (var e = t; e > 0  &&  this._comp(this._parent(e), e);) this._exch(this._parent(e), e), e = this._parent(e)
}, o.Heap.prototype._sink = function(t) {

for (var e = t; this._hasLeftChild(e);) {

    var n = this._leftChild(e);
    if (this._hasRightChild(e)  &&  this._comp(n, this._rightChild(e))  &&  (n = this._rightChild(e)), !this._comp(e, n)) break;
    this._exch(e, n), e = n
}
}, o.Heap.prototype._parent = function(t) {

return (t + 1 >> 1) - 1
}, o.Heap.prototype._hasLeftChild = function(t) {

return this._leftChild(t) < this.size()
}, o.Heap.prototype._leftChild = function(t) {

return 2 * (t + 1) - 1
}, o.Heap.prototype._hasRightChild = function(t) {

return this._rightChild(t) < this.size()
}, o.Heap.prototype._rightChild = function(t) {

return 2 * (t + 1)
}, o.Heap.prototype._less = function(t, e) {

return this._content[t].cost < this._content[e].cost
}, o.Heap.prototype._more = function(t, e) {

return this._content[t].cost > this._content[e].cost
}, t.exports = o.Heap
}, function(t, e, n) {

var o = n(25),
r = n(32);
o.List = function() {

    this._content = []
}, o.List.prototype.getData = function() {

var t = {
};
return t.content = this._content, t
}, o.List.prototype.setData = function(t) {

this._content = t.content
}, o.List.prototype.add = function(t, e) {

this._content.splice(e, 0, t)
}, o.List.prototype.addAll = function(t) {

var e = this;
t.forEach((function(t, n) {

    e.add(n, t)
}))
}, o.List.prototype.toArray = function() {

return this._content
}, o.List.prototype.push = function(t) {

this.add(t, this.size())
}, o.List.prototype.pop = function() {

this.size() > 0  &&  this.remove(this.size() - 1)
}, o.List.prototype.remove = function(t) {

this._content.splice(t, 1)
}, o.List.prototype.removeValue = function(t) {

var e = this.indexOf(t);
this.remove(e)
}, o.List.prototype.removeAll = function() {

for (; this._content.length > 0;) this.remove(0);
return this
}, o.List.prototype.get = function(t) {

var e;
return e = t  >=  0 ? t : this.size() + t, this._content[e]
}, o.List.prototype.last = function() {

return this._content[this._content.length - 1]
}, o.List.prototype.indexOf = function(t) {

return this._content.indexOf(t)
}, o.List.prototype.hasIndex = function(t) {

return t  >=  0  &&  t < this.size()
}, o.List.prototype.forEach = function(t) {

for (var e = 0; e < this._content.length; e++) t(e, this._content[e])
}, o.List.prototype.size = function() {

return this._content.length
}, r(102, "List", o.List, (function(t, e) {

for (var n = new this, o = 0; o < t.content.length; o++) {

    var r = t.content[o];
    n.add(fromJSON(r, e), o)
}
return n
})), t.exports = o.List
}, function(t, e) {

t.exports = n
}, function(t, e, n) {

! function(t, e) {

    "use strict";
    e = e  &&  e.hasOwnProperty("default") ? e.default : e;
    var n = "function"  ==  typeof Symbol  &&  "symbol"  ==  typeof Symbol.iterator ? function(t) {

        return typeof t
    } : function(t) {

    return t  &&  "function"  ==  typeof Symbol  &&  t.constructor   == =  Symbol  &&  t  ! ==   Symbol.prototype ? "symbol" : typeof t
},
o = function(t, e) {

    if (!(t instanceof e)) throw new TypeError("Cannot call a class as a function")
},
r = function() {

    function t(t, e) {

        for (var n = 0; n < e.length; n++) {

            var o = e[n];
            o.enumerable = o.enumerable  ||  !1, o.configurable = !0, "value" in o  &&  (o.writable = !0), Object.defineProperty(t, o.key, o)
        }
}
return function(e, n, o) {

    return n  &&  t(e.prototype, n), o  &&  t(e, o), e
}
}(),
i = function t(e, n, o) {

    null   == =  e  &&  (e = Function.prototype);
    var r = Object.getOwnPropertyDescriptor(e, n);
    if (void 0   == =  r) {

        var i = Object.getPrototypeOf(e);
        return null   == =  i ? void 0 : t(i, n, o)
    }
if ("value" in r) return r.value;
var a = r.get;
return void 0  ! ==   a ? a.call(o) : void 0
},
a = function(t, e) {

    if ("function"  !=  typeof e  &&  null  ! ==   e) throw new TypeError("Super expression must either be null or a function, not " + typeof e);
    t.prototype = Object.create(e  &&  e.prototype, {

        constructor: {

            value: t,
            enumerable: !1,
            writable: !0,
            configurable: !0
        }
}), e  &&  (Object.setPrototypeOf ? Object.setPrototypeOf(t, e) : t.__proto__ = e)
},
s = function(t, e) {

    if (!t) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
    return !e  ||  "object"  !=  typeof e  &&  "function"  !=  typeof e ? t : e
},
l = function() {

    function t(t, e) {

        var n = [],
        o = !0,
        r = !1,
        i = void 0;
        try {

            for (var a, s = t[Symbol.iterator](); !(o = (a = s.next()).done)  &&  (n.push(a.value), !e  ||  n.length  ! ==   e); o = !0);
        } catch (t) {

        r = !0, i = t
    } finally {

    try {

        !o  &&  s.return  &&  s.return()
    } finally {

    if (r) throw i
}
}
return n
}
return function(e, n) {

    if (Array.isArray(e)) return e;
    if (Symbol.iterator in Object(e)) return t(e, n);
    throw new TypeError("Invalid attempt to destructure non-iterable instance")
}
}(),
c = function(t) {

    if (Array.isArray(t)) {

        for (var e = 0, n = Array(t.length); e < t.length; e++) n[e] = t[e];
        return n
    }
return Array.from(t)
},
u = function() {

    function t(e) {

        o(this, t), this.selfOptions = e  ||  {
        }, this.pipes = {
    }
}
return r(t, [{

        key: "options",
        value: function(t) {

            return t  &&  (this.selfOptions = t), this.selfOptions
        }
}, {

key: "pipe",
value: function(t, e) {

    var n = e;
    if ("string"  ==  typeof t) {

        if (void 0   == =  n) return this.pipes[t];
        this.pipes[t] = n
    }
if (t  &&  t.name) {

    if (n = t, n.processor   == =  this) return n;
    this.pipes[n.name] = n
}
return n.processor = this, n
}
}, {

key: "process",
value: function(t, e) {

    var n = t;
    n.options = this.options();
    for (var o = e  ||  t.pipe  ||  "default", r = void 0, i = void 0; o;) void 0  ! ==   n.nextAfterChildren  &&  (n.next = n.nextAfterChildren, n.nextAfterChildren = null), "string"  ==  typeof o  &&  (o = this.pipe(o)), o.process(n), i = n, r = o, o = null, n  &&  n.next  &&  (n = n.next, o = i.nextPipe  ||  n.pipe  ||  r);
    return n.hasResult ? n.result : void 0
}
}]), t
}(),
h = function() {

    function t(e) {

        o(this, t), this.name = e, this.filters = []
    }
return r(t, [{

        key: "process",
        value: function(t) {

            if (!this.processor) throw new Error("add this pipe to a processor before using it");
            for (var e = this.debug, o = this.filters.length, r = t, i = 0; i < o; i++) {

                var a = this.filters[i];
                if (e  &&  this.log("filter: " + a.filterName), a(r), "object"   == =  (void 0   == =  r ? "undefined" : n(r))  &&  r.exiting) {

                    r.exiting = !1;
                    break
                }
        }!r.next  &&  this.resultCheck  &&  this.resultCheck(r)
}
}, {

key: "log",
value: function(t) {

    this.name
}
}, {

key: "append",
value: function() {

    var t;
    return (t = this.filters).push.apply(t, arguments), this
}
}, {

key: "prepend",
value: function() {

    var t;
    return (t = this.filters).unshift.apply(t, arguments), this
}
}, {

key: "indexOf",
value: function(t) {

    if (!t) throw new Error("a filter name is required");
    for (var e = 0; e < this.filters.length; e++)
    if (this.filters[e].filterName   == =  t) return e;
    throw new Error("filter not found: " + t)
}
}, {

key: "list",
value: function() {

    return this.filters.map((function(t) {

        return t.filterName
    }))
}
}, {

key: "after",
value: function(t) {

    var e = this.indexOf(t),
    n = Array.prototype.slice.call(arguments, 1);
    if (!n.length) throw new Error("a filter is required");
    return n.unshift(e + 1, 0), Array.prototype.splice.apply(this.filters, n), this
}
}, {

key: "before",
value: function(t) {

    var e = this.indexOf(t),
    n = Array.prototype.slice.call(arguments, 1);
    if (!n.length) throw new Error("a filter is required");
    return n.unshift(e, 0), Array.prototype.splice.apply(this.filters, n), this
}
}, {

key: "replace",
value: function(t) {

    var e = this.indexOf(t),
    n = Array.prototype.slice.call(arguments, 1);
    if (!n.length) throw new Error("a filter is required");
    return n.unshift(e, 1), Array.prototype.splice.apply(this.filters, n), this
}
}, {

key: "remove",
value: function(t) {

    var e = this.indexOf(t);
    return this.filters.splice(e, 1), this
}
}, {

key: "clear",
value: function() {

    return this.filters.length = 0, this
}
}, {

key: "shouldHaveResult",
value: function(t) {

    if (!1  ! ==   t) {

        if (!this.resultCheck) {

            var e = this;
            return this.resultCheck = function(t) {

                if (!t.hasResult) {

                    var n = new Error(e.name + " failed");
                    throw n.noResult = !0, n
                }
        }, this
}
} else this.resultCheck = null
}
}]), t
}(),
p = function() {

    function t() {

        o(this, t)
    }
return r(t, [{

        key: "setResult",
        value: function(t) {

            return this.result = t, this.hasResult = !0, this
        }
}, {

key: "exit",
value: function() {

    return this.exiting = !0, this
}
}, {

key: "switchTo",
value: function(t, e) {

    return "string"  ==  typeof t  ||  t instanceof h ? this.nextPipe = t : (this.next = t, e  &&  (this.nextPipe = e)), this
}
}, {

key: "push",
value: function(t, e) {

    return t.parent = this, void 0  ! ==   e  &&  (t.childName = e), t.root = this.root  ||  this, t.options = t.options  ||  this.options, this.children ? (this.children[this.children.length - 1].next = t, this.children.push(t)) : (this.children = [t], this.nextAfterChildren = this.next  ||  null, this.next = t), t.next = this, this
}
}]), t
}(),
d = "function"  ==  typeof Array.isArray ? Array.isArray : function(t) {

    return t instanceof Array
};

function f(t) {

    var e = /^\/(.*)\/([gimyu]*)$/.exec(t.toString());
    return new RegExp(e[1], e[2])
}

function m(t) {

    if ("object"  ! ==   (void 0   == =  t ? "undefined" : n(t))) return t;
    if (null   == =  t) return null;
    if (d(t)) return t.map(m);
    if (t instanceof Date) return new Date(t.getTime());
    if (t instanceof RegExp) return f(t);
    var e = {
    };
for (var o in t) Object.prototype.hasOwnProperty.call(t, o)  &&  (e[o] = m(t[o]));
return e
}
// Class: g
var g = function(t) {

    function e(t, n) {

        o(this, e);
        var r = s(this, (e.__proto__  ||  Object.getPrototypeOf(e)).call(this));
        return r.left = t, r.right = n, r.pipe = "diff", r
    }
return a(e, t), r(e, [{

        key: "setResult",
        value: function(t) {

            if (this.options.cloneDiffValues  &&  "object"   == =  (void 0   == =  t ? "undefined" : n(t))) {

                var e = "function"  ==  typeof this.options.cloneDiffValues ? this.options.cloneDiffValues : m;
                "object"   == =  n(t[0])  &&  (t[0] = e(t[0])), "object"   == =  n(t[1])  &&  (t[1] = e(t[1]))
            }
        return p.prototype.setResult.apply(this, arguments)
    }
}]), e
}(p),
v = function(t) {

    function e(t, n) {

        o(this, e);
        var r = s(this, (e.__proto__  ||  Object.getPrototypeOf(e)).call(this));
        return r.left = t, r.delta = n, r.pipe = "patch", r
    }
return a(e, t), e
}(p),
y = function(t) {

    function e(t) {

        o(this, e);
        var n = s(this, (e.__proto__  ||  Object.getPrototypeOf(e)).call(this));
        return n.delta = t, n.pipe = "reverse", n
    }
return a(e, t), e
}(p),
b = "function"  ==  typeof Array.isArray ? Array.isArray : function(t) {

    return t instanceof Array
},
x = function(t) {

    if (t.left  ! ==   t.right)
    if (void 0  ! ==   t.left)
    if (void 0  ! ==   t.right) {

        if ("function"  ==  typeof t.left  ||  "function"  ==  typeof t.right) throw new Error("functions are not supported");
        t.leftType = null   == =  t.left ? "null" : n(t.left), t.rightType = null   == =  t.right ? "null" : n(t.right), t.leftType   == =  t.rightType  &&  "boolean"  ! ==   t.leftType  &&  "number"  ! ==   t.leftType ? ("object"   == =  t.leftType  &&  (t.leftIsArray = b(t.left)), "object"   == =  t.rightType  &&  (t.rightIsArray = b(t.right)), t.leftIsArray   == =  t.rightIsArray ? t.left instanceof RegExp  &&  (t.right instanceof RegExp ? t.setResult([t.left.toString(), t.right.toString()]).exit() : t.setResult([t.left, t.right]).exit()) : t.setResult([t.left, t.right]).exit()) : t.setResult([t.left, t.right]).exit()
    } else t.setResult([t.left, 0, 0]).exit();
else {

    if ("function"  ==  typeof t.right) throw new Error("functions are not supported");
    t.setResult([t.right]).exit()
} else t.setResult(void 0).exit()
};
x.filterName = "trivial";
// Class: w
var w = function(t) {

    if (void 0  ! ==   t.delta) {

        if (t.nested = !b(t.delta), !t.nested)
        if (1  ! ==   t.delta.length)
        if (2  ! ==   t.delta.length) 3   == =  t.delta.length  &&  0   == =  t.delta[2]  &&  t.setResult(void 0).exit();
        else {

            if (t.left instanceof RegExp) {

                var e = /^\/(.*)\/([gimyu]+)$/.exec(t.delta[1]);
                if (e) return void t.setResult(new RegExp(e[1], e[2])).exit()
            }
        t.setResult(t.delta[1]).exit()
    }
else t.setResult(t.delta[0]).exit()
} else t.setResult(t.left).exit()
};
w.filterName = "trivial";
var P = function(t) {

    void 0  ! ==   t.delta ? (t.nested = !b(t.delta), t.nested  ||  (1  ! ==   t.delta.length ? 2  ! ==   t.delta.length ? 3   == =  t.delta.length  &&  0   == =  t.delta[2]  &&  t.setResult([t.delta[0]]).exit() : t.setResult([t.delta[1], t.delta[0]]).exit() : t.setResult([t.delta[0], 0, 0]).exit())) : t.setResult(t.delta).exit()
};

function E(t) {

    if (t  &&  t.children) {

        for (var e = t.children.length, n = void 0, o = t.result, r = 0; r < e; r++) void 0  ! ==   (n = t.children[r]).result  &&  ((o = o  ||  {
        })[n.childName] = n.result);
    o  &&  t.leftIsArray  &&  (o._t = "a"), t.setResult(o).exit()
}
}

function S(t) {

    if (!t.leftIsArray  &&  "object"   == =  t.leftType) {

        var e = void 0,
        n = void 0,
        o = t.options.propertyFilter;
        for (e in t.left) Object.prototype.hasOwnProperty.call(t.left, e)  &&  (o  &&  !o(e, t)  ||  (n = new g(t.left[e], t.right[e]), t.push(n, e)));
        for (e in t.right) Object.prototype.hasOwnProperty.call(t.right, e)  &&  (o  &&  !o(e, t)  ||  void 0   == =  t.left[e]  &&  (n = new g(void 0, t.right[e]), t.push(n, e)));
        t.children  &&  0  ! ==   t.children.length ? t.exit() : t.setResult(void 0).exit()
    }
}
P.filterName = "trivial", E.filterName = "collectChildren", S.filterName = "objects";
// Class: D
var D = function(t) {

    if (t.nested  &&  !t.delta._t) {

        var e = void 0,
        n = void 0;
        for (e in t.delta) n = new v(t.left[e], t.delta[e]), t.push(n, e);
        t.exit()
    }
};
D.filterName = "objects";
var k = function(t) {

    if (t  &&  t.children  &&  !t.delta._t) {

        for (var e = t.children.length, n = void 0, o = 0; o < e; o++) n = t.children[o], Object.prototype.hasOwnProperty.call(t.left, n.childName)  &&  void 0   == =  n.result ? delete t.left[n.childName] : t.left[n.childName]  ! ==   n.result  &&  (t.left[n.childName] = n.result);
        t.setResult(t.left).exit()
    }
};
k.filterName = "collectChildren";
var M = function(t) {

    if (t.nested  &&  !t.delta._t) {

        var e = void 0,
        n = void 0;
        for (e in t.delta) n = new y(t.delta[e]), t.push(n, e);
        t.exit()
    }
};

function _(t) {

    if (t  &&  t.children  &&  !t.delta._t) {

        for (var e = t.children.length, n = void 0, o = {
        }, r = 0; r < e; r++) o[(n = t.children[r]).childName]  ! ==   n.result  &&  (o[n.childName] = n.result);
    t.setResult(o).exit()
}
}
M.filterName = "objects", _.filterName = "collectChildren";
// Class: C
var C = function(t, e, n, o) {

    return t[n]   == =  e[o]
},
I = function(t, e, n, o) {

    var r = t.length,
    i = e.length,
    a = void 0,
    s = void 0,
    l = [r + 1];
    for (a = 0; a < r + 1; a++)
    for (l[a] = [i + 1], s = 0; s < i + 1; s++) l[a][s] = 0;
    for (l.match = n, a = 1; a < r + 1; a++)
    for (s = 1; s < i + 1; s++) n(t, e, a - 1, s - 1, o) ? l[a][s] = l[a - 1][s - 1] + 1 : l[a][s] = Math.max(l[a - 1][s], l[a][s - 1]);
    return l
},
N = function t(e, n, o, r, i, a) {

    if (0   == =  r  ||  0   == =  i) return {

        sequence: [],
        indices1: [],
        indices2: []
    };
if (e.match(n, o, r - 1, i - 1, a)) {

    var s = t(e, n, o, r - 1, i - 1, a);
    return s.sequence.push(n[r - 1]), s.indices1.push(r - 1), s.indices2.push(i - 1), s
}
return e[r][i - 1] > e[r - 1][i] ? t(e, n, o, r, i - 1, a) : t(e, n, o, r - 1, i, a)
},
T = {

    get: function(t, e, n, o) {

        var r = o  ||  {
        },
    i = I(t, e, n  ||  C, r),
    a = N(i, t, e, t.length, e.length, r);
    return "string"  ==  typeof t  &&  "string"  ==  typeof e  &&  (a.sequence = a.sequence.join("")), a
}
},
R = 3,
L = "function"  ==  typeof Array.isArray ? Array.isArray : function(t) {

    return t instanceof Array
},
O = "function"  ==  typeof Array.prototype.indexOf ? function(t, e) {

    return t.indexOf(e)
} : function(t, e) {

for (var n = t.length, o = 0; o < n; o++)
if (t[o]   == =  e) return o;
return -1
};

function A(t, e, n, o) {

    for (var r = 0; r < n; r++)
    for (var i = t[r], a = 0; a < o; a++) {

        var s = e[a];
        if (r  ! ==   a  &&  i   == =  s) return !0
    }
}

function z(t, e, o, r, i) {

    var a = t[o],
    s = e[r];
    if (a   == =  s) return !0;
    if ("object"  ! ==   (void 0   == =  a ? "undefined" : n(a))  ||  "object"  ! ==   (void 0   == =  s ? "undefined" : n(s))) return !1;
    var l = i.objectHash;
    if (!l) return i.matchByPosition  &&  o   == =  r;
    var c = void 0,
    u = void 0;
    return "number"  ==  typeof o ? (i.hashCache1 = i.hashCache1  ||  [], void 0   == =  (c = i.hashCache1[o])  &&  (i.hashCache1[o] = c = l(a, o))) : c = l(a), void 0  ! ==   c  &&  ("number"  ==  typeof r ? (i.hashCache2 = i.hashCache2  ||  [], void 0   == =  (u = i.hashCache2[r])  &&  (i.hashCache2[r] = u = l(s, r))) : u = l(s), void 0  ! ==   u  &&  c   == =  u)
}
var B = function(t) {

    if (t.leftIsArray) {

        var e = {

            objectHash: t.options  &&  t.options.objectHash,
            matchByPosition: t.options  &&  t.options.matchByPosition
        },
    n = 0,
    o = 0,
    r = void 0,
    i = void 0,
    a = void 0,
    s = t.left,
    l = t.right,
    c = s.length,
    u = l.length,
    h = void 0;
    for (c > 0  &&  u > 0  &&  !e.objectHash  &&  "boolean"  !=  typeof e.matchByPosition  &&  (e.matchByPosition = !A(s, l, c, u)); n < c  &&  n < u  &&  z(s, l, n, n, e);) r = n, h = new g(t.left[r], t.right[r]), t.push(h, r), n++;
    for (; o + n < c  &&  o + n < u  &&  z(s, l, c - 1 - o, u - 1 - o, e);) i = c - 1 - o, a = u - 1 - o, h = new g(t.left[i], t.right[a]), t.push(h, a), o++;
    var p = void 0;
    if (n + o  ! ==   c)
    if (n + o  ! ==   u) {

        delete e.hashCache1, delete e.hashCache2;
        var d = s.slice(n, c - o),
        f = l.slice(n, u - o),
        m = T.get(d, f, z, e),
        v = [];
        for (p = p  ||  {

            _t: "a"
        }, r = n; r < c - o; r++) O(m.indices1, r - n) < 0  &&  (p["_" + r] = [s[r], 0, 0], v.push(r));
    var y = !0;
    t.options  &&  t.options.arrays  &&  !1   == =  t.options.arrays.detectMove  &&  (y = !1);
    var b = !1;
    t.options  &&  t.options.arrays  &&  t.options.arrays.includeValueOnMove  &&  (b = !0);
    var x = v.length;
    for (r = n; r < u - o; r++) {

        var w = O(m.indices2, r - n);
        if (w < 0) {

            var P = !1;
            if (y  &&  x > 0)
            for (var E = 0; E < x; E++)
            if (z(d, f, (i = v[E]) - n, r - n, e)) {

                p["_" + i].splice(1, 2, r, R), b  ||  (p["_" + i][0] = ""), a = r, h = new g(t.left[i], t.right[a]), t.push(h, a), v.splice(E, 1), P = !0;
                break
            }
        P  ||  (p[r] = [l[r]])
    } else i = m.indices1[w] + n, a = m.indices2[w] + n, h = new g(t.left[i], t.right[a]), t.push(h, a)
}
t.setResult(p).exit()
} else {

for (p = p  ||  {

    _t: "a"
}, r = n; r < c - o; r++) p["_" + r] = [s[r], 0, 0];
t.setResult(p).exit()
}
else {

    if (c   == =  u) return void t.setResult(void 0).exit();
    for (p = p  ||  {

        _t: "a"
    }, r = n; r < u - o; r++) p[r] = [l[r]];
t.setResult(p).exit()
}
}
};
B.filterName = "arrays";
var F = {

    numerically: function(t, e) {

        return t - e
    },
numericallyBy: function(t) {

    return function(e, n) {

        return e[t] - n[t]
    }
}
},
V = function(t) {

    if (t.nested  &&  "a"   == =  t.delta._t) {

        var e = void 0,
        n = void 0,
        o = t.delta,
        r = t.left,
        i = [],
        a = [],
        s = [];
        for (e in o)
        if ("_t"  ! ==   e)
        if ("_"   == =  e[0]) {

            if (0  ! ==   o[e][2]  &&  o[e][2]  ! ==   R) throw new Error("only removal or move can be applied at original array indices, invalid diff type: " + o[e][2]);
            i.push(parseInt(e.slice(1), 10))
        } else 1   == =  o[e].length ? a.push({

        index: parseInt(e, 10),
        value: o[e][0]
    }) : s.push({

    index: parseInt(e, 10),
    delta: o[e]
});
for (e = (i = i.sort(F.numerically)).length - 1; e  >=  0; e--) {

    var l = o["_" + (n = i[e])],
    c = r.splice(n, 1)[0];
    l[2]   == =  R  &&  a.push({

        index: l[1],
        value: c
    })
}
var u = (a = a.sort(F.numericallyBy("index"))).length;
for (e = 0; e < u; e++) {

    var h = a[e];
    r.splice(h.index, 0, h.value)
}
var p = s.length,
d = void 0;
if (p > 0)
for (e = 0; e < p; e++) {

    var f = s[e];
    d = new v(t.left[f.index], f.delta), t.push(d, f.index)
}
t.children ? t.exit() : t.setResult(t.left).exit()
}
};
V.filterName = "arrays";
// Class: j
var j = function(t) {

    if (t  &&  t.children  &&  "a"   == =  t.delta._t) {

        for (var e = t.children.length, n = void 0, o = 0; o < e; o++) n = t.children[o], t.left[n.childName] = n.result;
        t.setResult(t.left).exit()
    }
};
j.filterName = "arraysCollectChildren";
var H = function(t) {

    if (t.nested) {

        if ("a"   == =  t.delta._t) {

            var e = void 0,
            n = void 0;
            for (e in t.delta) "_t"  ! ==   e  &&  (n = new y(t.delta[e]), t.push(n, e));
            t.exit()
        }
} else t.delta[2]   == =  R  &&  (t.newName = "_" + t.delta[1], t.setResult([t.delta[0], parseInt(t.childName.substr(1), 10), R]).exit())
};
H.filterName = "arrays";
var U = function(t, e, n) {

    if ("string"  ==  typeof e  &&  "_"   == =  e[0]) return parseInt(e.substr(1), 10);
    if (L(n)  &&  0   == =  n[2]) return "_" + e;
    var o = +e;
    for (var r in t) {

        var i = t[r];
        if (L(i))
        if (i[2]   == =  R) {

            var a = parseInt(r.substr(1), 10),
            s = i[1];
            if (s   == =  +e) return a;
            a  <=  o  &&  s > o ? o++ : a  >=  o  &&  s < o  &&  o--
        } else 0   == =  i[2] ? parseInt(r.substr(1), 10)  <=  o  &&  o++ : 1   == =  i.length  &&  r  <=  o  &&  o--
}
return o
};

function G(t) {

    if (t  &&  t.children  &&  "a"   == =  t.delta._t) {

        for (var e = t.children.length, n = void 0, o = {

            _t: "a"
        }, r = 0; r < e; r++) {

        var i = (n = t.children[r]).newName;
        void 0   == =  i  &&  (i = U(t.delta, n.childName, n.result)), o[i]  ! ==   n.result  &&  (o[i] = n.result)
    }
t.setResult(o).exit()
}
}
G.filterName = "arraysCollectChildren";
var W = function(t) {

    t.left instanceof Date ? (t.right instanceof Date ? t.left.getTime()  ! ==   t.right.getTime() ? t.setResult([t.left, t.right]) : t.setResult(void 0) : t.setResult([t.left, t.right]), t.exit()) : t.right instanceof Date  &&  t.setResult([t.left, t.right]).exit()
};

function Y(t, e) {

    return t(e = {

        exports: {
        }
}, e.exports), e.exports
}
W.filterName = "dates";
var J = Y((function(t) {

    function e() {

        this.Diff_Timeout = 1, this.Diff_EditCost = 4, this.Match_Threshold = .5, this.Match_Distance = 1e3, this.Patch_DeleteThreshold = .5, this.Patch_Margin = 4, this.Match_MaxBits = 32
    }
var n = -1,
o = 1,
r = 0;
e.prototype.diff_main = function(t, e, n, o) {

    void 0   == =  o  &&  (o = this.Diff_Timeout  <=  0 ? Number.MAX_VALUE : (new Date).getTime() + 1e3 * this.Diff_Timeout);
    var i = o;
    if (null  ==  t  ||  null  ==  e) throw new Error("Null input. (diff_main)");
    if (t  ==  e) return t ? [
        [r, t]
    ] : [];
void 0   == =  n  &&  (n = !0);
var a = n,
s = this.diff_commonPrefix(t, e),
l = t.substring(0, s);
t = t.substring(s), e = e.substring(s), s = this.diff_commonSuffix(t, e);
var c = t.substring(t.length - s);
t = t.substring(0, t.length - s), e = e.substring(0, e.length - s);
var u = this.diff_compute_(t, e, a, i);
return l  &&  u.unshift([r, l]), c  &&  u.push([r, c]), this.diff_cleanupMerge(u), u
}, e.prototype.diff_compute_ = function(t, e, i, a) {

var s;
if (!t) return [
    [o, e]
];
if (!e) return [
    [n, t]
];
var l = t.length > e.length ? t : e,
c = t.length > e.length ? e : t,
u = l.indexOf(c);
if (-1  !=  u) return s = [
    [o, l.substring(0, u)],
    [r, c],
    [o, l.substring(u + c.length)]
], t.length > e.length  &&  (s[0][0] = s[2][0] = n), s;
if (1  ==  c.length) return [
    [n, t],
    [o, e]
];
var h = this.diff_halfMatch_(t, e);
if (h) {

    var p = h[0],
    d = h[1],
    f = h[2],
    m = h[3],
    g = h[4],
    v = this.diff_main(p, f, i, a),
    y = this.diff_main(d, m, i, a);
    return v.concat([
        [r, g]
    ], y)
}
return i  &&  t.length > 100  &&  e.length > 100 ? this.diff_lineMode_(t, e, a) : this.diff_bisect_(t, e, a)
}, e.prototype.diff_lineMode_ = function(t, e, i) {

t = (d = this.diff_linesToChars_(t, e)).chars1, e = d.chars2;
var a = d.lineArray,
s = this.diff_main(t, e, !1, i);
this.diff_charsToLines_(s, a), this.diff_cleanupSemantic(s), s.push([r, ""]);
for (var l = 0, c = 0, u = 0, h = "", p = ""; l < s.length;) {

    switch (s[l][0]) {

        case o:
        u++, p  +=  s[l][1];
        break;
        case n:
        c++, h  +=  s[l][1];
        break;
        case r:
        if (c  >=  1  &&  u  >=  1) {

            s.splice(l - c - u, c + u), l = l - c - u;
            for (var d, f = (d = this.diff_main(h, p, !1, i)).length - 1; f  >=  0; f--) s.splice(l, 0, d[f]);
            l  +=  d.length
        }
    u = 0, c = 0, h = "", p = ""
}
l++
}
return s.pop(), s
}, e.prototype.diff_bisect_ = function(t, e, r) {

for (var i = t.length, a = e.length, s = Math.ceil((i + a) / 2), l = s, c = 2 * s, u = new Array(c), h = new Array(c), p = 0; p < c; p++) u[p] = -1, h[p] = -1;
u[l + 1] = 0, h[l + 1] = 0;
for (var d = i - a, f = d % 2  !=  0, m = 0, g = 0, v = 0, y = 0, b = 0; b < s  &&  !((new Date).getTime() > r); b++) {

    for (var x = -b + m; x  <=  b - g; x  +=  2) {

        for (var w = l + x, P = (M = x  ==  -b  ||  x  !=  b  &&  u[w - 1] < u[w + 1] ? u[w + 1] : u[w - 1] + 1) - x; M < i  &&  P < a  &&  t.charAt(M)  ==  e.charAt(P);) M++, P++;
        if (u[w] = M, M > i) g  +=  2;
        else if (P > a) m  +=  2;
        else if (f  &&  (D = l + d - x)  >=  0  &&  D < c  &&  -1  !=  h[D]  &&  M  >=  (S = i - h[D])) return this.diff_bisectSplit_(t, e, M, P, r)
    }
for (var E = -b + v; E  <=  b - y; E  +=  2) {

    for (var S, D = l + E, k = (S = E  ==  -b  ||  E  !=  b  &&  h[D - 1] < h[D + 1] ? h[D + 1] : h[D - 1] + 1) - E; S < i  &&  k < a  &&  t.charAt(i - S - 1)  ==  e.charAt(a - k - 1);) S++, k++;
    if (h[D] = S, S > i) y  +=  2;
    else if (k > a) v  +=  2;
    else if (!f) {

        var M;
        if ((w = l + d - E)  >=  0  &&  w < c  &&  -1  !=  u[w]  &&  (P = l + (M = u[w]) - w, M  >=  (S = i - S))) return this.diff_bisectSplit_(t, e, M, P, r)
    }
}
}
return [
    [n, t],
    [o, e]
]
}, e.prototype.diff_bisectSplit_ = function(t, e, n, o, r) {

var i = t.substring(0, n),
a = e.substring(0, o),
s = t.substring(n),
l = e.substring(o),
c = this.diff_main(i, a, !1, r),
u = this.diff_main(s, l, !1, r);
return c.concat(u)
}, e.prototype.diff_linesToChars_ = function(t, e) {

var n = [],
o = {
};

function r(t) {

    for (var e = "", r = 0, i = -1, a = n.length; i < t.length - 1;) {

        -1  ==  (i = t.indexOf("\n", r))  &&  (i = t.length - 1);
        var s = t.substring(r, i + 1);
        r = i + 1, (o.hasOwnProperty ? o.hasOwnProperty(s) : void 0  ! ==   o[s]) ? e  +=  String.fromCharCode(o[s]) : (e  +=  String.fromCharCode(a), o[s] = a, n[a++] = s)
    }
return e
}
return n[0] = "", {

    chars1: r(t),
    chars2: r(e),
    lineArray: n
}
}, e.prototype.diff_charsToLines_ = function(t, e) {

for (var n = 0; n < t.length; n++) {

    for (var o = t[n][1], r = [], i = 0; i < o.length; i++) r[i] = e[o.charCodeAt(i)];
    t[n][1] = r.join("")
}
}, e.prototype.diff_commonPrefix = function(t, e) {

if (!t  ||  !e  ||  t.charAt(0)  !=  e.charAt(0)) return 0;
for (var n = 0, o = Math.min(t.length, e.length), r = o, i = 0; n < r;) t.substring(i, r)  ==  e.substring(i, r) ? i = n = r : o = r, r = Math.floor((o - n) / 2 + n);
return r
}, e.prototype.diff_commonSuffix = function(t, e) {

if (!t  ||  !e  ||  t.charAt(t.length - 1)  !=  e.charAt(e.length - 1)) return 0;
for (var n = 0, o = Math.min(t.length, e.length), r = o, i = 0; n < r;) t.substring(t.length - r, t.length - i)  ==  e.substring(e.length - r, e.length - i) ? i = n = r : o = r, r = Math.floor((o - n) / 2 + n);
return r
}, e.prototype.diff_commonOverlap_ = function(t, e) {

var n = t.length,
o = e.length;
if (0  ==  n  ||  0  ==  o) return 0;
n > o ? t = t.substring(n - o) : n < o  &&  (e = e.substring(0, n));
var r = Math.min(n, o);
if (t  ==  e) return r;
for (var i = 0, a = 1;;) {

    var s = t.substring(r - a),
    l = e.indexOf(s);
    if (-1  ==  l) return i;
    a  +=  l, 0  !=  l  &&  t.substring(r - a)  !=  e.substring(0, a)  ||  (i = a, a++)
}
}, e.prototype.diff_halfMatch_ = function(t, e) {

if (this.Diff_Timeout  <=  0) return null;
var n = t.length > e.length ? t : e,
o = t.length > e.length ? e : t;
if (n.length < 4  ||  2 * o.length < n.length) return null;
var r = this;

function i(t, e, n) {

    for (var o, i, a, s, l = t.substring(n, n + Math.floor(t.length / 4)), c = -1, u = ""; - 1  !=  (c = e.indexOf(l, c + 1));) {

        var h = r.diff_commonPrefix(t.substring(n), e.substring(c)),
        p = r.diff_commonSuffix(t.substring(0, n), e.substring(0, c));
        u.length < p + h  &&  (u = e.substring(c - p, c) + e.substring(c, c + h), o = t.substring(0, n - p), i = t.substring(n + h), a = e.substring(0, c - p), s = e.substring(c + h))
    }
return 2 * u.length  >=  t.length ? [o, i, a, s, u] : null
}
var a, s, l, c, u, h = i(n, o, Math.ceil(n.length / 4)),
p = i(n, o, Math.ceil(n.length / 2));
return h  ||  p ? (a = p ? h  &&  h[4].length > p[4].length ? h : p : h, t.length > e.length ? (s = a[0], l = a[1], c = a[2], u = a[3]) : (c = a[0], u = a[1], s = a[2], l = a[3]), [s, l, c, u, a[4]]) : null
}, e.prototype.diff_cleanupSemantic = function(t) {

for (var e = !1, i = [], a = 0, s = null, l = 0, c = 0, u = 0, h = 0, p = 0; l < t.length;) t[l][0]  ==  r ? (i[a++] = l, c = h, u = p, h = 0, p = 0, s = t[l][1]) : (t[l][0]  ==  o ? h  +=  t[l][1].length : p  +=  t[l][1].length, s  &&  s.length  <=  Math.max(c, u)  &&  s.length  <=  Math.max(h, p)  &&  (t.splice(i[a - 1], 0, [n, s]), t[i[a - 1] + 1][0] = o, a--, l = --a > 0 ? i[a - 1] : -1, c = 0, u = 0, h = 0, p = 0, s = null, e = !0)), l++;
for (e  &&  this.diff_cleanupMerge(t), this.diff_cleanupSemanticLossless(t), l = 1; l < t.length;) {

    if (t[l - 1][0]  ==  n  &&  t[l][0]  ==  o) {

        var d = t[l - 1][1],
        f = t[l][1],
        m = this.diff_commonOverlap_(d, f),
        g = this.diff_commonOverlap_(f, d);
        m  >=  g ? (m  >=  d.length / 2  ||  m  >=  f.length / 2)  &&  (t.splice(l, 0, [r, f.substring(0, m)]), t[l - 1][1] = d.substring(0, d.length - m), t[l + 1][1] = f.substring(m), l++) : (g  >=  d.length / 2  ||  g  >=  f.length / 2)  &&  (t.splice(l, 0, [r, d.substring(0, g)]), t[l - 1][0] = o, t[l - 1][1] = f.substring(0, f.length - g), t[l + 1][0] = n, t[l + 1][1] = d.substring(g), l++), l++
    }
l++
}
}, e.prototype.diff_cleanupSemanticLossless = function(t) {

function n(t, n) {

    if (!t  ||  !n) return 6;
    var o = t.charAt(t.length - 1),
    r = n.charAt(0),
    i = o.match(e.nonAlphaNumericRegex_),
    a = r.match(e.nonAlphaNumericRegex_),
    s = i  &&  o.match(e.whitespaceRegex_),
    l = a  &&  r.match(e.whitespaceRegex_),
    c = s  &&  o.match(e.linebreakRegex_),
    u = l  &&  r.match(e.linebreakRegex_),
    h = c  &&  t.match(e.blanklineEndRegex_),
    p = u  &&  n.match(e.blanklineStartRegex_);
    return h  ||  p ? 5 : c  ||  u ? 4 : i  &&  !s  &&  l ? 3 : s  ||  l ? 2 : i  ||  a ? 1 : 0
}
for (var o = 1; o < t.length - 1;) {

    if (t[o - 1][0]  ==  r  &&  t[o + 1][0]  ==  r) {

        var i = t[o - 1][1],
        a = t[o][1],
        s = t[o + 1][1],
        l = this.diff_commonSuffix(i, a);
        if (l) {

            var c = a.substring(a.length - l);
            i = i.substring(0, i.length - l), a = c + a.substring(0, a.length - l), s = c + s
        }
    for (var u = i, h = a, p = s, d = n(i, a) + n(a, s); a.charAt(0)   == =  s.charAt(0);) {

        i  +=  a.charAt(0), a = a.substring(1) + s.charAt(0), s = s.substring(1);
        var f = n(i, a) + n(a, s);
        f  >=  d  &&  (d = f, u = i, h = a, p = s)
    }
t[o - 1][1]  !=  u  &&  (u ? t[o - 1][1] = u : (t.splice(o - 1, 1), o--), t[o][1] = h, p ? t[o + 1][1] = p : (t.splice(o + 1, 1), o--))
}
o++
}
}, e.nonAlphaNumericRegex_ = /[^a-zA-Z0-9]/, e.whitespaceRegex_ = /\s/, e.linebreakRegex_ = /[\r\n]/, e.blanklineEndRegex_ = /\n\r?\n$/, e.blanklineStartRegex_ = /^\r?\n\r?\n/, e.prototype.diff_cleanupEfficiency = function(t) {

for (var e = !1, i = [], a = 0, s = null, l = 0, c = !1, u = !1, h = !1, p = !1; l < t.length;) t[l][0]  ==  r ? (t[l][1].length < this.Diff_EditCost  &&  (h  ||  p) ? (i[a++] = l, c = h, u = p, s = t[l][1]) : (a = 0, s = null), h = p = !1) : (t[l][0]  ==  n ? p = !0 : h = !0, s  &&  (c  &&  u  &&  h  &&  p  ||  s.length < this.Diff_EditCost / 2  &&  c + u + h + p  ==  3)  &&  (t.splice(i[a - 1], 0, [n, s]), t[i[a - 1] + 1][0] = o, a--, s = null, c  &&  u ? (h = p = !0, a = 0) : (l = --a > 0 ? i[a - 1] : -1, h = p = !1), e = !0)), l++;
e  &&  this.diff_cleanupMerge(t)
}, e.prototype.diff_cleanupMerge = function(t) {

t.push([r, ""]);
for (var e, i = 0, a = 0, s = 0, l = "", c = ""; i < t.length;) switch (t[i][0]) {

    case o:
    s++, c  +=  t[i][1], i++;
    break;
    case n:
    a++, l  +=  t[i][1], i++;
    break;
    case r:
    a + s > 1 ? (0  ! ==   a  &&  0  ! ==   s  &&  (0  ! ==   (e = this.diff_commonPrefix(c, l))  &&  (i - a - s > 0  &&  t[i - a - s - 1][0]  ==  r ? t[i - a - s - 1][1]  +=  c.substring(0, e) : (t.splice(0, 0, [r, c.substring(0, e)]), i++), c = c.substring(e), l = l.substring(e)), 0  ! ==   (e = this.diff_commonSuffix(c, l))  &&  (t[i][1] = c.substring(c.length - e) + t[i][1], c = c.substring(0, c.length - e), l = l.substring(0, l.length - e))), 0   == =  a ? t.splice(i - s, a + s, [o, c]) : 0   == =  s ? t.splice(i - a, a + s, [n, l]) : t.splice(i - a - s, a + s, [n, l], [o, c]), i = i - a - s + (a ? 1 : 0) + (s ? 1 : 0) + 1) : 0  ! ==   i  &&  t[i - 1][0]  ==  r ? (t[i - 1][1]  +=  t[i][1], t.splice(i, 1)) : i++, s = 0, a = 0, l = "", c = ""
}
""   == =  t[t.length - 1][1]  &&  t.pop();
var u = !1;
for (i = 1; i < t.length - 1;) t[i - 1][0]  ==  r  &&  t[i + 1][0]  ==  r  &&  (t[i][1].substring(t[i][1].length - t[i - 1][1].length)  ==  t[i - 1][1] ? (t[i][1] = t[i - 1][1] + t[i][1].substring(0, t[i][1].length - t[i - 1][1].length), t[i + 1][1] = t[i - 1][1] + t[i + 1][1], t.splice(i - 1, 1), u = !0) : t[i][1].substring(0, t[i + 1][1].length)  ==  t[i + 1][1]  &&  (t[i - 1][1]  +=  t[i + 1][1], t[i][1] = t[i][1].substring(t[i + 1][1].length) + t[i + 1][1], t.splice(i + 1, 1), u = !0)), i++;
u  &&  this.diff_cleanupMerge(t)
}, e.prototype.diff_xIndex = function(t, e) {

var r, i = 0,
a = 0,
s = 0,
l = 0;
for (r = 0; r < t.length  &&  (t[r][0]  ! ==   o  &&  (i  +=  t[r][1].length), t[r][0]  ! ==   n  &&  (a  +=  t[r][1].length), !(i > e)); r++) s = i, l = a;
return t.length  !=  r  &&  t[r][0]   == =  n ? l : l + (e - s)
}, e.prototype.diff_prettyHtml = function(t) {

for (var e = [], i = /&/g, a = /</g, s = />/g, l = /\n/g, c = 0; c < t.length; c++) {

    var u = t[c][0],
    h = t[c][1].replace(i, "&amp;
    ").replace(a, "&lt;
    ").replace(s, "&gt;
    ").replace(l, "&para;
    <br>");
    switch (u) {

        case o:
        e[c] = '<ins style="background:#e6ffe6;
        ">' + h + "</ins>";
        break;
        case n:
        e[c] = '<del style="background:#ffe6e6;
        ">' + h + "</del>";
        break;
        case r:
        e[c] = "<span>" + h + "</span>"
    }
}
return e.join("")
}, e.prototype.diff_text1 = function(t) {

for (var e = [], n = 0; n < t.length; n++) t[n][0]  ! ==   o  &&  (e[n] = t[n][1]);
return e.join("")
}, e.prototype.diff_text2 = function(t) {

for (var e = [], o = 0; o < t.length; o++) t[o][0]  ! ==   n  &&  (e[o] = t[o][1]);
return e.join("")
}, e.prototype.diff_levenshtein = function(t) {

for (var e = 0, i = 0, a = 0, s = 0; s < t.length; s++) {

    var l = t[s][0],
    c = t[s][1];
    switch (l) {

        case o:
        i  +=  c.length;
        break;
        case n:
        a  +=  c.length;
        break;
        case r:
        e  +=  Math.max(i, a), i = 0, a = 0
    }
}
return e  +=  Math.max(i, a)
}, e.prototype.diff_toDelta = function(t) {

for (var e = [], i = 0; i < t.length; i++) switch (t[i][0]) {

    case o:
    e[i] = "+" + encodeURI(t[i][1]);
    break;
    case n:
    e[i] = "-" + t[i][1].length;
    break;
    case r:
    e[i] = "=" + t[i][1].length
}
return e.join("\t").replace(/%20/g, " ")
}, e.prototype.diff_fromDelta = function(t, e) {

for (var i = [], a = 0, s = 0, l = e.split(/\t/g), c = 0; c < l.length; c++) {

    var u = l[c].substring(1);
    switch (l[c].charAt(0)) {

        case "+":
        try {

            i[a++] = [o, decodeURI(u)]
        } catch (t) {

        throw new Error("Illegal escape in diff_fromDelta: " + u)
    }
break;
case "-":
case "=":
var h = parseInt(u, 10);
if (isNaN(h)  ||  h < 0) throw new Error("Invalid number in diff_fromDelta: " + u);
var p = t.substring(s, s  +=  h);
"="  ==  l[c].charAt(0) ? i[a++] = [r, p] : i[a++] = [n, p];
break;
default:
if (l[c]) throw new Error("Invalid diff operation in diff_fromDelta: " + l[c])
}
}
if (s  !=  t.length) throw new Error("Delta length (" + s + ") does not equal source text length (" + t.length + ").");
return i
}, e.prototype.match_main = function(t, e, n) {

if (null  ==  t  ||  null  ==  e  ||  null  ==  n) throw new Error("Null input. (match_main)");
return n = Math.max(0, Math.min(n, t.length)), t  ==  e ? 0 : t.length ? t.substring(n, n + e.length)  ==  e ? n : this.match_bitap_(t, e, n) : -1
}, e.prototype.match_bitap_ = function(t, e, n) {

if (e.length > this.Match_MaxBits) throw new Error("Pattern too long for this browser.");
var o = this.match_alphabet_(e),
r = this;

function i(t, o) {

    var i = t / e.length,
    a = Math.abs(n - o);
    return r.Match_Distance ? i + a / r.Match_Distance : a ? 1 : i
}
var a = this.Match_Threshold,
s = t.indexOf(e, n); - 1  !=  s  &&  (a = Math.min(i(0, s), a), -1  !=  (s = t.lastIndexOf(e, n + e.length))  &&  (a = Math.min(i(0, s), a)));
var l, c, u = 1 << e.length - 1;
s = -1;
for (var h, p = e.length + t.length, d = 0; d < e.length; d++) {

    for (l = 0, c = p; l < c;) i(d, n + c)  <=  a ? l = c : p = c, c = Math.floor((p - l) / 2 + l);
    p = c;
    var f = Math.max(1, n - c + 1),
    m = Math.min(n + c, t.length) + e.length,
    g = Array(m + 2);
    g[m + 1] = (1 << d) - 1;
    for (var v = m; v  >=  f; v--) {

        var y = o[t.charAt(v - 1)];
        if (g[v] = 0   == =  d ? (g[v + 1] << 1 | 1) & y : (g[v + 1] << 1 | 1) & y | (h[v + 1] | h[v]) << 1 | 1 | h[v + 1], g[v] & u) {

            var b = i(d, v - 1);
            if (b  <=  a) {

                if (a = b, !((s = v - 1) > n)) break;
                f = Math.max(1, 2 * n - s)
            }
    }
}
if (i(d + 1, n) > a) break;
h = g
}
return s
}, e.prototype.match_alphabet_ = function(t) {

for (var e = {
}, n = 0; n < t.length; n++) e[t.charAt(n)] = 0;
for (n = 0; n < t.length; n++) e[t.charAt(n)] |= 1 << t.length - n - 1;
return e
}, e.prototype.patch_addContext_ = function(t, e) {

if (0  !=  e.length) {

    for (var n = e.substring(t.start2, t.start2 + t.length1), o = 0; e.indexOf(n)  !=  e.lastIndexOf(n)  &&  n.length < this.Match_MaxBits - this.Patch_Margin - this.Patch_Margin;) o  +=  this.Patch_Margin, n = e.substring(t.start2 - o, t.start2 + t.length1 + o);
    o  +=  this.Patch_Margin;
    var i = e.substring(t.start2 - o, t.start2);
    i  &&  t.diffs.unshift([r, i]);
    var a = e.substring(t.start2 + t.length1, t.start2 + t.length1 + o);
    a  &&  t.diffs.push([r, a]), t.start1  -=  i.length, t.start2  -=  i.length, t.length1  +=  i.length + a.length, t.length2  +=  i.length + a.length
}
}, e.prototype.patch_make = function(t, i, a) {

var s, l;
if ("string"  ==  typeof t  &&  "string"  ==  typeof i  &&  void 0   == =  a) s = t, (l = this.diff_main(s, i, !0)).length > 2  &&  (this.diff_cleanupSemantic(l), this.diff_cleanupEfficiency(l));
else if (t  &&  "object"  ==  typeof t  &&  void 0   == =  i  &&  void 0   == =  a) l = t, s = this.diff_text1(l);
else if ("string"  ==  typeof t  &&  i  &&  "object"  ==  typeof i  &&  void 0   == =  a) s = t, l = i;
else {

    if ("string"  !=  typeof t  ||  "string"  !=  typeof i  ||  !a  ||  "object"  !=  typeof a) throw new Error("Unknown call format to patch_make.");
    s = t, l = a
}
if (0   == =  l.length) return [];
for (var c = [], u = new e.patch_obj, h = 0, p = 0, d = 0, f = s, m = s, g = 0; g < l.length; g++) {

    var v = l[g][0],
    y = l[g][1];
    switch (h  ||  v   == =  r  ||  (u.start1 = p, u.start2 = d), v) {

        case o:
        u.diffs[h++] = l[g], u.length2  +=  y.length, m = m.substring(0, d) + y + m.substring(d);
        break;
        case n:
        u.length1  +=  y.length, u.diffs[h++] = l[g], m = m.substring(0, d) + m.substring(d + y.length);
        break;
        case r:
        y.length  <=  2 * this.Patch_Margin  &&  h  &&  l.length  !=  g + 1 ? (u.diffs[h++] = l[g], u.length1  +=  y.length, u.length2  +=  y.length) : y.length  >=  2 * this.Patch_Margin  &&  h  &&  (this.patch_addContext_(u, f), c.push(u), u = new e.patch_obj, h = 0, f = m, p = d)
    }
v  ! ==   o  &&  (p  +=  y.length), v  ! ==   n  &&  (d  +=  y.length)
}
return h  &&  (this.patch_addContext_(u, f), c.push(u)), c
}, e.prototype.patch_deepCopy = function(t) {

for (var n = [], o = 0; o < t.length; o++) {

    var r = t[o],
    i = new e.patch_obj;
    i.diffs = [];
    for (var a = 0; a < r.diffs.length; a++) i.diffs[a] = r.diffs[a].slice();
    i.start1 = r.start1, i.start2 = r.start2, i.length1 = r.length1, i.length2 = r.length2, n[o] = i
}
return n
}, e.prototype.patch_apply = function(t, e) {

if (0  ==  t.length) return [e, []];
t = this.patch_deepCopy(t);
var i = this.patch_addPadding(t);
e = i + e + i, this.patch_splitMax(t);
for (var a = 0, s = [], l = 0; l < t.length; l++) {

    var c, u, h = t[l].start2 + a,
    p = this.diff_text1(t[l].diffs),
    d = -1;
    if (p.length > this.Match_MaxBits ? -1  !=  (c = this.match_main(e, p.substring(0, this.Match_MaxBits), h))  &&  (-1  ==  (d = this.match_main(e, p.substring(p.length - this.Match_MaxBits), h + p.length - this.Match_MaxBits))  ||  c  >=  d)  &&  (c = -1) : c = this.match_main(e, p, h), -1  ==  c) s[l] = !1, a  -=  t[l].length2 - t[l].length1;
    else if (s[l] = !0, a = c - h, p  ==  (u = -1  ==  d ? e.substring(c, c + p.length) : e.substring(c, d + this.Match_MaxBits))) e = e.substring(0, c) + this.diff_text2(t[l].diffs) + e.substring(c + p.length);
    else {

        var f = this.diff_main(p, u, !1);
        if (p.length > this.Match_MaxBits  &&  this.diff_levenshtein(f) / p.length > this.Patch_DeleteThreshold) s[l] = !1;
        else {

            this.diff_cleanupSemanticLossless(f);
            for (var m, g = 0, v = 0; v < t[l].diffs.length; v++) {

                var y = t[l].diffs[v];
                y[0]  ! ==   r  &&  (m = this.diff_xIndex(f, g)), y[0]   == =  o ? e = e.substring(0, c + m) + y[1] + e.substring(c + m) : y[0]   == =  n  &&  (e = e.substring(0, c + m) + e.substring(c + this.diff_xIndex(f, g + y[1].length))), y[0]  ! ==   n  &&  (g  +=  y[1].length)
            }
    }
}
}
return [e = e.substring(i.length, e.length - i.length), s]
}, e.prototype.patch_addPadding = function(t) {

for (var e = this.Patch_Margin, n = "", o = 1; o  <=  e; o++) n  +=  String.fromCharCode(o);
for (o = 0; o < t.length; o++) t[o].start1  +=  e, t[o].start2  +=  e;
var i = t[0],
a = i.diffs;
if (0  ==  a.length  ||  a[0][0]  !=  r) a.unshift([r, n]), i.start1  -=  e, i.start2  -=  e, i.length1  +=  e, i.length2  +=  e;
else if (e > a[0][1].length) {

    var s = e - a[0][1].length;
    a[0][1] = n.substring(a[0][1].length) + a[0][1], i.start1  -=  s, i.start2  -=  s, i.length1  +=  s, i.length2  +=  s
}
return 0  ==  (a = (i = t[t.length - 1]).diffs).length  ||  a[a.length - 1][0]  !=  r ? (a.push([r, n]), i.length1  +=  e, i.length2  +=  e) : e > a[a.length - 1][1].length  &&  (s = e - a[a.length - 1][1].length, a[a.length - 1][1]  +=  n.substring(0, s), i.length1  +=  s, i.length2  +=  s), n
}, e.prototype.patch_splitMax = function(t) {

for (var i = this.Match_MaxBits, a = 0; a < t.length; a++)
if (!(t[a].length1  <=  i)) {

    var s = t[a];
    t.splice(a--, 1);
    for (var l = s.start1, c = s.start2, u = ""; 0  ! ==   s.diffs.length;) {

        var h = new e.patch_obj,
        p = !0;
        for (h.start1 = l - u.length, h.start2 = c - u.length, ""  ! ==   u  &&  (h.length1 = h.length2 = u.length, h.diffs.push([r, u])); 0  ! ==   s.diffs.length  &&  h.length1 < i - this.Patch_Margin;) {

            var d = s.diffs[0][0],
            f = s.diffs[0][1];
            d   == =  o ? (h.length2  +=  f.length, c  +=  f.length, h.diffs.push(s.diffs.shift()), p = !1) : d   == =  n  &&  1  ==  h.diffs.length  &&  h.diffs[0][0]  ==  r  &&  f.length > 2 * i ? (h.length1  +=  f.length, l  +=  f.length, p = !1, h.diffs.push([d, f]), s.diffs.shift()) : (f = f.substring(0, i - h.length1 - this.Patch_Margin), h.length1  +=  f.length, l  +=  f.length, d   == =  r ? (h.length2  +=  f.length, c  +=  f.length) : p = !1, h.diffs.push([d, f]), f  ==  s.diffs[0][1] ? s.diffs.shift() : s.diffs[0][1] = s.diffs[0][1].substring(f.length))
        }
    u = (u = this.diff_text2(h.diffs)).substring(u.length - this.Patch_Margin);
    var m = this.diff_text1(s.diffs).substring(0, this.Patch_Margin);
    ""  ! ==   m  &&  (h.length1  +=  m.length, h.length2  +=  m.length, 0  ! ==   h.diffs.length  &&  h.diffs[h.diffs.length - 1][0]   == =  r ? h.diffs[h.diffs.length - 1][1]  +=  m : h.diffs.push([r, m])), p  ||  t.splice(++a, 0, h)
}
}
}, e.prototype.patch_toText = function(t) {

for (var e = [], n = 0; n < t.length; n++) e[n] = t[n];
return e.join("")
}, e.prototype.patch_fromText = function(t) {

var i = [];
if (!t) return i;
for (var a = t.split("\n"), s = 0, l = /^@@ -(\d+), ?(\d*) \+(\d+), ?(\d*) @@$/; s < a.length;) {

    var c = a[s].match(l);
    if (!c) throw new Error("Invalid patch string: " + a[s]);
    var u = new e.patch_obj;
    for (i.push(u), u.start1 = parseInt(c[1], 10), ""   == =  c[2] ? (u.start1--, u.length1 = 1) : "0"  ==  c[2] ? u.length1 = 0 : (u.start1--, u.length1 = parseInt(c[2], 10)), u.start2 = parseInt(c[3], 10), ""   == =  c[4] ? (u.start2--, u.length2 = 1) : "0"  ==  c[4] ? u.length2 = 0 : (u.start2--, u.length2 = parseInt(c[4], 10)), s++; s < a.length;) {

        var h = a[s].charAt(0);
        try {

            var p = decodeURI(a[s].substring(1))
        } catch (t) {

        throw new Error("Illegal escape in patch_fromText: " + p)
    }
if ("-"  ==  h) u.diffs.push([n, p]);
else if ("+"  ==  h) u.diffs.push([o, p]);
else if (" "  ==  h) u.diffs.push([r, p]);
else {

    if ("@"  ==  h) break;
    if (""  ! ==   h) throw new Error('Invalid patch mode "' + h + '" in: ' + p)
}
s++
}
}
return i
}, e.patch_obj = function() {

this.diffs = [], this.start1 = null, this.start2 = null, this.length1 = 0, this.length2 = 0
}, e.patch_obj.prototype.toString = function() {

for (var t, e = ["@@ -" + (0   == =  this.length1 ? this.start1 + ", 0" : 1  ==  this.length1 ? this.start1 + 1 : this.start1 + 1 + ", " + this.length1) + " +" + (0   == =  this.length2 ? this.start2 + ", 0" : 1  ==  this.length2 ? this.start2 + 1 : this.start2 + 1 + ", " + this.length2) + " @@\n"], i = 0; i < this.diffs.length; i++) {

    switch (this.diffs[i][0]) {

        case o:
        t = "+";
        break;
        case n:
        t = "-";
        break;
        case r:
        t = " "
    }
e[i + 1] = t + encodeURI(this.diffs[i][1]) + "\n"
}
return e.join("").replace(/%20/g, " ")
}, t.exports = e, t.exports.diff_match_patch = e, t.exports.DIFF_DELETE = n, t.exports.DIFF_INSERT = o, t.exports.DIFF_EQUAL = r
})),
X = 2,
q = 60,
Z = null,
K = function(t) {

    if (!Z) {

        var e = void 0;
        if ("undefined"  !=  typeof diff_match_patch) e = "function"  ==  typeof diff_match_patch ? new diff_match_patch : new diff_match_patch.diff_match_patch;
        else if (J) try {

            e = J  &&  new J
        } catch (t) {

        e = null
    }
if (!e) {

    if (!t) return null;
    var n = new Error("text diff_match_patch library not found");
    throw n.diff_match_patch_not_found = !0, n
}
Z = {

    diff: function(t, n) {

        return e.patch_toText(e.patch_make(t, n))
    },
patch: function(t, n) {

    for (var o = e.patch_apply(e.patch_fromText(n), t), r = 0; r < o[1].length; r++) o[1][r]  ||  (new Error("text patch failed").textPatchFailed = !0);
    return o[0]
}
}
}
return Z
},
Q = function(t) {

    if ("string"   == =  t.leftType) {

        var e = t.options  &&  t.options.textDiff  &&  t.options.textDiff.minLength  ||  q;
        if (t.left.length < e  ||  t.right.length < e) t.setResult([t.left, t.right]).exit();
        else {

            var n = K();
            if (n) {

                var o = n.diff;
                t.setResult([o(t.left, t.right), 0, X]).exit()
            } else t.setResult([t.left, t.right]).exit()
    }
}
};
Q.filterName = "texts";
var $ = function(t) {

    if (!t.nested  &&  t.delta[2]   == =  X) {

        var e = K(!0).patch;
        t.setResult(e(t.left, t.delta[0])).exit()
    }
};
$.filterName = "texts";
var tt = function(t) {

    var e = void 0,
    n = void 0,
    o = void 0,
    r = void 0,
    i = void 0,
    a = null,
    s = /^@@ +-(\d+), (\d+) +\+(\d+), (\d+) +@@$/;
    for (e = 0, n = (o = t.split("\n")).length; e < n; e++) {

        var l = (r = o[e]).slice(0, 1);
        "@"   == =  l ? (a = s.exec(r), o[e] = "@@ -" + a[3] + ", " + a[4] + " +" + a[1] + ", " + a[2] + " @@") : "+"   == =  l ? (o[e] = "-" + o[e].slice(1), "+"   == =  o[e - 1].slice(0, 1)  &&  (i = o[e], o[e] = o[e - 1], o[e - 1] = i)) : "-"   == =  l  &&  (o[e] = "+" + o[e].slice(1))
    }
return o.join("\n")
},
et = function(t) {

    t.nested  ||  t.delta[2]   == =  X  &&  t.setResult([tt(t.delta[0]), 0, X]).exit()
};
et.filterName = "texts";
// Class: nt
var nt = function() {

    function t(e) {

        o(this, t), this.processor = new u(e), this.processor.pipe(new h("diff").append(E, x, W, Q, S, B).shouldHaveResult()), this.processor.pipe(new h("patch").append(k, j, w, $, D, V).shouldHaveResult()), this.processor.pipe(new h("reverse").append(_, G, P, et, M, H).shouldHaveResult())
    }
return r(t, [{

        key: "options",
        value: function() {

            var t;
            return (t = this.processor).options.apply(t, arguments)
        }
}, {

key: "diff",
value: function(t, e) {

    return this.processor.process(new g(t, e))
}
}, {

key: "patch",
value: function(t, e) {

    return this.processor.process(new v(t, e))
}
}, {

key: "reverse",
value: function(t) {

    return this.processor.process(new y(t))
}
}, {

key: "unpatch",
value: function(t, e) {

    return this.patch(t, this.reverse(e))
}
}, {

key: "clone",
value: function(t) {

    return m(t)
}
}]), t
}(),
ot = "function"  ==  typeof Array.isArray ? Array.isArray : function(t) {

    return t instanceof Array
},
rt = "function"  ==  typeof Object.keys ? function(t) {

    return Object.keys(t)
} : function(t) {

var e = [];
for (var n in t) Object.prototype.hasOwnProperty.call(t, n)  &&  e.push(n);
return e
},
it = function(t) {

    return "_"   == =  t.substr(0, 1) ? t.slice(1) : t
},
at = function(t) {

    return "_t"   == =  t ? -1 : "_"   == =  t.substr(0, 1) ? parseInt(t.slice(1), 10) : parseInt(t, 10) + .1
},
st = function(t, e) {

    return at(t) - at(e)
},
lt = function() {

    function t() {

        o(this, t)
    }
return r(t, [{

        key: "format",
        value: function(t, e) {

            var n = {
            };
        return this.prepareContext(n), this.recurse(n, t, e), this.finalize(n)
    }
}, {

key: "prepareContext",
value: function(t) {

    t.buffer = [], t.out = function() {

        var t;
        (t = this.buffer).push.apply(t, arguments)
    }
}
}, {

key: "typeFormattterNotFound",
value: function(t, e) {

    throw new Error("cannot format delta type: " + e)
}
}, {

key: "typeFormattterErrorFormatter",
value: function(t, e) {

    return e.toString()
}
}, {

key: "finalize",
value: function(t) {

    var e = t.buffer;
    if (ot(e)) return e.join("")
}
}, {

key: "recurse",
value: function(t, e, n, o, r, i, a) {

    var s = e  &&  i ? i.value : n;
    if (void 0  ! ==   e  ||  void 0  ! ==   o) {

        var l = this.getDeltaType(e, i),
        c = "node"   == =  l ? "a"   == =  e._t ? "array" : "object" : "";
        void 0  ! ==   o ? this.nodeBegin(t, o, r, l, c, a) : this.rootBegin(t, l, c);
        try {

            (this["format_" + l]  ||  this.typeFormattterNotFound(t, l)).call(this, t, e, s, o, r, i)
        } catch (n) {

        this.typeFormattterErrorFormatter(t, n, e, s, o, r, i), "undefined"  !=  typeof console  &&  console.error  &&  console.error(n.stack)
    }
void 0  ! ==   o ? this.nodeEnd(t, o, r, l, c, a) : this.rootEnd(t, l, c)
}
}
}, {

key: "formatDeltaChildren",
value: function(t, e, n) {

    var o = this;
    this.forEachDeltaKey(e, n, (function(r, i, a, s) {

        o.recurse(t, e[r], n ? n[i] : void 0, r, i, a, s)
    }))
}
}, {

key: "forEachDeltaKey",
value: function(t, e, n) {

    var o = rt(t),
    r = "a"   == =  t._t,
    i = {
    },
a = void 0;
if (void 0  ! ==   e)
for (a in e) Object.prototype.hasOwnProperty.call(e, a)  &&  (void 0  ! ==   t[a]  ||  r  &&  void 0  ! ==   t["_" + a]  ||  o.push(a));
for (a in t)
if (Object.prototype.hasOwnProperty.call(t, a)) {

    var s = t[a];
    ot(s)  &&  3   == =  s[2]  &&  (i[s[1].toString()] = {

        key: a,
        value: e  &&  e[parseInt(a.substr(1))]
    }, !1  ! ==   this.includeMoveDestinations  &&  void 0   == =  e  &&  void 0   == =  t[s[1]]  &&  o.push(s[1].toString()))
}
r ? o.sort(st) : o.sort();
for (var l = 0, c = o.length; l < c; l++) {

    var u = o[l];
    if (!r  ||  "_t"  ! ==   u) {

        var h = r ? "number"  ==  typeof u ? u : parseInt(it(u), 10) : u,
        p = l   == =  c - 1;
        n(u, h, i[h], p)
    }
}
}
}, {

key: "getDeltaType",
value: function(t, e) {

    if (void 0   == =  t) return void 0  ! ==   e ? "movedestination" : "unchanged";
    if (ot(t)) {

        if (1   == =  t.length) return "added";
        if (2   == =  t.length) return "modified";
        if (3   == =  t.length  &&  0   == =  t[2]) return "deleted";
        if (3   == =  t.length  &&  2   == =  t[2]) return "textdiff";
        if (3   == =  t.length  &&  3   == =  t[2]) return "moved"
    } else if ("object"   == =  (void 0   == =  t ? "undefined" : n(t))) return "node";
return "unknown"
}
}, {

key: "parseTextDiff",
value: function(t) {

    for (var e = [], n = t.split("\n@@ "), o = 0, r = n.length; o < r; o++) {

        var i = n[o],
        a = {

            pieces: []
        },
    s = /^(?:@@ )?[-+]?(\d+), (\d+)/.exec(i).slice(1);
    a.location = {

        line: s[0],
        chr: s[1]
    };
for (var l = i.split("\n").slice(1), c = 0, u = l.length; c < u; c++) {

    var h = l[c];
    if (h.length) {

        var p = {

            type: "context"
        };
    "+"   == =  h.substr(0, 1) ? p.type = "added" : "-"   == =  h.substr(0, 1)  &&  (p.type = "deleted"), p.text = h.slice(1), a.pieces.push(p)
}
}
e.push(a)
}
return e
}
}]), t
}(),
ct = Object.freeze({

    default: lt
}),
ut = function(t) {

    function e() {

        return o(this, e), s(this, (e.__proto__  ||  Object.getPrototypeOf(e)).apply(this, arguments))
    }
return a(e, t), r(e, [{

        key: "typeFormattterErrorFormatter",
        value: function(t, e) {

            t.out('<pre class="jsondiffpatch-error">' + e + "</pre>")
        }
}, {

key: "formatValue",
value: function(t, e) {

    t.out("<pre>" + ht(JSON.stringify(e, null, 2)) + "</pre>")
}
}, {

key: "formatTextDiffString",
value: function(t, e) {

    var n = this.parseTextDiff(e);
    t.out('<ul class="jsondiffpatch-textdiff">');
    for (var o = 0, r = n.length; o < r; o++) {

        var i = n[o];
        t.out('<li><div class="jsondiffpatch-textdiff-location"><span class="jsondiffpatch-textdiff-line-number">' + i.location.line + '</span><span class="jsondiffpatch-textdiff-char">' + i.location.chr + '</span></div><div class="jsondiffpatch-textdiff-line">');
        for (var a = i.pieces, s = 0, l = a.length; s < l; s++) {

            var c = a[s];
            t.out('<span class="jsondiffpatch-textdiff-' + c.type + '">' + ht(decodeURI(c.text)) + "</span>")
        }
    t.out("</div></li>")
}
t.out("</ul>")
}
}, {

key: "rootBegin",
value: function(t, e, n) {

    var o = "jsondiffpatch-" + e + (n ? " jsondiffpatch-child-node-type-" + n : "");
    t.out('<div class="jsondiffpatch-delta ' + o + '">')
}
}, {

key: "rootEnd",
value: function(t) {

    t.out("</div>" + (t.hasArrows ? '<script type="text/javascript">setTimeout(' + pt.toString() + ", 10);
    <\/script>" : ""))
}
}, {

key: "nodeBegin",
value: function(t, e, n, o, r) {

    var i = "jsondiffpatch-" + o + (r ? " jsondiffpatch-child-node-type-" + r : "");
    t.out('<li class="' + i + '" data-key="' + n + '"><div class="jsondiffpatch-property-name">' + n + "</div>")
}
}, {

key: "nodeEnd",
value: function(t) {

    t.out("</li>")
}
}, {

key: "format_unchanged",
value: function(t, e, n) {

    void 0  ! ==   n  &&  (t.out('<div class="jsondiffpatch-value">'), this.formatValue(t, n), t.out("</div>"))
}
}, {

key: "format_movedestination",
value: function(t, e, n) {

    void 0  ! ==   n  &&  (t.out('<div class="jsondiffpatch-value">'), this.formatValue(t, n), t.out("</div>"))
}
}, {

key: "format_node",
value: function(t, e, n) {

    var o = "a"   == =  e._t ? "array" : "object";
    t.out('<ul class="jsondiffpatch-node jsondiffpatch-node-type-' + o + '">'), this.formatDeltaChildren(t, e, n), t.out("</ul>")
}
}, {

key: "format_added",
value: function(t, e) {

    t.out('<div class="jsondiffpatch-value">'), this.formatValue(t, e[0]), t.out("</div>")
}
}, {

key: "format_modified",
value: function(t, e) {

    t.out('<div class="jsondiffpatch-value jsondiffpatch-left-value">'), this.formatValue(t, e[0]), t.out('</div><div class="jsondiffpatch-value jsondiffpatch-right-value">'), this.formatValue(t, e[1]), t.out("</div>")
}
}, {

key: "format_deleted",
value: function(t, e) {

    t.out('<div class="jsondiffpatch-value">'), this.formatValue(t, e[0]), t.out("</div>")
}
}, {

key: "format_moved",
value: function(t, e) {

    t.out('<div class="jsondiffpatch-value">'), this.formatValue(t, e[0]), t.out('</div><div class="jsondiffpatch-moved-destination">' + e[1] + "</div>"), t.out('<div class="jsondiffpatch-arrow" style="position: relative;
    left: -34px;
    ">\n <svg width="30" height="60" style="position: absolute;
    display: none;
    ">\n <defs>\n <marker id="markerArrow" markerWidth="8" markerHeight="8"\n refx="2" refy="4"\n orient="auto" markerUnits="userSpaceOnUse">\n <path d="M1, 1 L1, 7 L7, 4 L1, 1" style="fill: #339;
    " />\n </marker>\n </defs>\n <path d="M30, 0 Q-10, 25 26, 50"\n style="stroke: #88f;
    stroke-width: 2px;
    fill: none;
    stroke-opacity: 0.5;
    marker-end: url(#markerArrow);
    "\n ></path>\n </svg>\n </div>'), t.hasArrows = !0
}
}, {

key: "format_textdiff",
value: function(t, e) {

    t.out('<div class="jsondiffpatch-value">'), this.formatTextDiffString(t, e[0]), t.out("</div>")
}
}]), e
}(lt);

function ht(t) {

    for (var e = t, n = [
        [/&/g, "&amp;"],
        [/</g, "&lt;"],
        [/>/g, "&gt;"],
        [/'/g, "&apos;"],
        [/"/g, "&quot;"]
    ], o = 0; o < n.length; o++) e = e.replace(n[o][0], n[o][1]);
return e
}
var pt = function(t) {

    var e = t  ||  document,
    n = function(t) {

        var e = t.textContent,
        n = t.innerText;
        return e  ||  n
    },
o = function(t, e) {

    for (var n = t.children, o = 0, r = n.length; o < r; o++) e(n[o], o)
};
! function(t, e, n) {

    for (var o = t.querySelectorAll(e), r = 0, i = o.length; r < i; r++) n(o[r])
}(e, ".jsondiffpatch-arrow", (function(t) {

var e = t.parentNode,
r = t.children,
i = t.style,
a = e,
s = r[0],
l = s.children[1];
s.style.display = "none";
var c = n(a.querySelector(".jsondiffpatch-moved-destination")),
u = a.parentNode,
h = void 0;
if (o(u, (function(t) {

    t.getAttribute("data-key")   == =  c  &&  (h = t)
})), h) try {

var p = h.offsetTop - a.offsetTop;
s.setAttribute("height", Math.abs(p) + 6), i.top = -8 + (p > 0 ? 0 : p) + "px";
var d = p > 0 ? "M30, 0 Q-10, " + Math.round(p / 2) + " 26, " + (p - 4) : "M30, " + -p + " Q-10, " + Math.round(-p / 2) + " 26, 4";
l.setAttribute("d", d), s.style.display = ""
} catch (t) {
}
}))
},
dt = function(t, e, n) {

    var o = e  ||  document.body,
    r = "jsondiffpatch-unchanged-",
    i = {

        showing: r + "showing",
        hiding: r + "hiding",
        visible: r + "visible",
        hidden: r + "hidden"
    },
a = o.classList;
if (a) {

    if (!n) return a.remove(i.showing), a.remove(i.hiding), a.remove(i.visible), a.remove(i.hidden), void(!1   == =  t  &&  a.add(i.hidden));
    !1   == =  t ? (a.remove(i.showing), a.add(i.visible), setTimeout((function() {

        a.add(i.hiding)
    }), 10)) : (a.remove(i.hiding), a.add(i.showing), a.remove(i.hidden));
var s = setInterval((function() {

    pt(o)
}), 100);
setTimeout((function() {

    a.remove(i.showing), a.remove(i.hiding), !1   == =  t ? (a.add(i.hidden), a.remove(i.visible)) : (a.add(i.visible), a.remove(i.hidden)), setTimeout((function() {

        a.remove(i.visible), clearInterval(s)
    }), n + 400)
}), n)
}
},
ft = function(t, e) {

    return dt(!1, t, e)
},
mt = void 0;

function gt(t, e) {

    return mt  ||  (mt = new ut), mt.format(t, e)
}
var vt = Object.freeze({

    showUnchanged: dt,
    hideUnchanged: ft,
    default: ut,
    format: gt
}),
yt = function(t) {

    function e() {

        o(this, e);
        var t = s(this, (e.__proto__  ||  Object.getPrototypeOf(e)).call(this));
        return t.includeMoveDestinations = !1, t
    }
return a(e, t), r(e, [{

        key: "prepareContext",
        value: function(t) {

            i(e.prototype.__proto__  ||  Object.getPrototypeOf(e.prototype), "prepareContext", this).call(this, t), t.indent = function(t) {

                this.indentLevel = (this.indentLevel  ||  0) + (void 0   == =  t ? 1 : t), this.indentPad = new Array(this.indentLevel + 1).join("&nbsp;
                &nbsp;
                ")
            }, t.row = function(e, n) {

            t.out('<tr><td style="white-space: nowrap;
            "><pre class="jsondiffpatch-annotated-indent" style="display: inline-block">'), t.out(t.indentPad), t.out('</pre><pre style="display: inline-block">'), t.out(e), t.out('</pre></td><td class="jsondiffpatch-delta-note"><div>'), t.out(n), t.out("</div></td></tr>")
        }
}
}, {

key: "typeFormattterErrorFormatter",
value: function(t, e) {

    t.row("", '<pre class="jsondiffpatch-error">' + e + "</pre>")
}
}, {

key: "formatTextDiffString",
value: function(t, e) {

    var n = this.parseTextDiff(e);
    t.out('<ul class="jsondiffpatch-textdiff">');
    for (var o = 0, r = n.length; o < r; o++) {

        var i = n[o];
        t.out('<li><div class="jsondiffpatch-textdiff-location"><span class="jsondiffpatch-textdiff-line-number">' + i.location.line + '</span><span class="jsondiffpatch-textdiff-char">' + i.location.chr + '</span></div><div class="jsondiffpatch-textdiff-line">');
        for (var a = i.pieces, s = 0, l = a.length; s < l; s++) {

            var c = a[s];
            t.out('<span class="jsondiffpatch-textdiff-' + c.type + '">' + c.text + "</span>")
        }
    t.out("</div></li>")
}
t.out("</ul>")
}
}, {

key: "rootBegin",
value: function(t, e, n) {

    t.out('<table class="jsondiffpatch-annotated-delta">'), "node"   == =  e  &&  (t.row("{
        "), t.indent()), "array"   == =  n  &&  t.row('"_t": "a", ', "Array delta (member names indicate array indices)")
    }
}, {

key: "rootEnd",
value: function(t, e) {

    "node"   == =  e  &&  (t.indent(-1), t.row("
}")), t.out("</table>")
}
}, {

key: "nodeBegin",
value: function(t, e, n, o, r) {

    t.row("&quot;
    " + e + "&quot;
    : {
        "), "node"   == =  o  &&  t.indent(), "array"   == =  r  &&  t.row('"_t": "a", ', "Array delta (member names indicate array indices)")
    }
}, {

key: "nodeEnd",
value: function(t, e, n, o, r, i) {

    "node"   == =  o  &&  t.indent(-1), t.row("
}" + (i ? "" : ", "))
}
}, {

key: "format_unchanged",
value: function() {
}
}, {

key: "format_movedestination",
value: function() {
}
}, {

key: "format_node",
value: function(t, e, n) {

    this.formatDeltaChildren(t, e, n)
}
}]), e
}(lt),
bt = function(t) {

    return '<pre style="display:inline-block">&quot;
    ' + t + "&quot;
    </pre>"
},
xt = {

    added: function(t, e, n, o) {

        var r = " <pre>([newValue])</pre>";
        return void 0   == =  o ? "new value" + r : "number"  ==  typeof o ? "insert at index " + o + r : "add property " + bt(o) + r
    },
modified: function(t, e, n, o) {

    var r = " <pre>([previousValue, newValue])</pre>";
    return void 0   == =  o ? "modify value" + r : "number"  ==  typeof o ? "modify at index " + o + r : "modify property " + bt(o) + r
},
deleted: function(t, e, n, o) {

    var r = " <pre>([previousValue, 0, 0])</pre>";
    return void 0   == =  o ? "delete value" + r : "number"  ==  typeof o ? "remove index " + o + r : "delete property " + bt(o) + r
},
moved: function(t, e, n, o) {

    return 'move from <span title="(position to remove at original state)">index ' + o + '</span> to <span title="(position to insert at final state)">index ' + t[1] + "</span>"
},
textdiff: function(t, e, n, o) {

    return "text diff" + (void 0   == =  o ? "" : "number"  ==  typeof o ? " at index " + o : " at property " + bt(o)) + ', format is <a href="https://code.google.com/p/google-diff-match-patch/wiki/Unidiff">a variation of Unidiff</a>'
}
},
wt = function(t, e) {

    var n = this.getDeltaType(e),
    o = xt[n],
    r = o  &&  o.apply(o, Array.prototype.slice.call(arguments, 1)),
    i = JSON.stringify(e, null, 2);
    "textdiff"   == =  n  &&  (i = i.split("\\n").join('\\n"+\n "')), t.indent(), t.row(i, r), t.indent(-1)
};
yt.prototype.format_added = wt, yt.prototype.format_modified = wt, yt.prototype.format_deleted = wt, yt.prototype.format_moved = wt, yt.prototype.format_textdiff = wt;
var Pt = void 0;

function Et(t, e) {

    return Pt  ||  (Pt = new yt), Pt.format(t, e)
}
var St = Object.freeze({

    default: yt,
    format: Et
}),
Dt = {

    add: "add",
    remove: "remove",
    replace: "replace",
    move: "move"
},
kt = function(t) {

    function e() {

        o(this, e);
        var t = s(this, (e.__proto__  ||  Object.getPrototypeOf(e)).call(this));
        return t.includeMoveDestinations = !0, t
    }
return a(e, t), r(e, [{

        key: "prepareContext",
        value: function(t) {

            i(e.prototype.__proto__  ||  Object.getPrototypeOf(e.prototype), "prepareContext", this).call(this, t), t.result = [], t.path = [], t.pushCurrentOp = function(t) {

                var e = t.op,
                n = t.value,
                o = {

                    op: e,
                    path: this.currentPath()
                };
            void 0  ! ==   n  &&  (o.value = n), this.result.push(o)
        }, t.pushMoveOp = function(t) {

        var e = this.currentPath();
        this.result.push({

            op: Dt.move,
            from: e,
            path: this.toPath(t)
        })
}, t.currentPath = function() {

return "/" + this.path.join("/")
}, t.toPath = function(t) {

var e = this.path.slice();
return e[e.length - 1] = t, "/" + e.join("/")
}
}
}, {

key: "typeFormattterErrorFormatter",
value: function(t, e) {

    t.out("[ERROR] " + e)
}
}, {

key: "rootBegin",
value: function() {
}
}, {

key: "rootEnd",
value: function() {
}
}, {

key: "nodeBegin",
value: function(t, e, n) {

    t.path.push(n)
}
}, {

key: "nodeEnd",
value: function(t) {

    t.path.pop()
}
}, {

key: "format_unchanged",
value: function() {
}
}, {

key: "format_movedestination",
value: function() {
}
}, {

key: "format_node",
value: function(t, e, n) {

    this.formatDeltaChildren(t, e, n)
}
}, {

key: "format_added",
value: function(t, e) {

    t.pushCurrentOp({

        op: Dt.add,
        value: e[0]
    })
}
}, {

key: "format_modified",
value: function(t, e) {

    t.pushCurrentOp({

        op: Dt.replace,
        value: e[1]
    })
}
}, {

key: "format_deleted",
value: function(t) {

    t.pushCurrentOp({

        op: Dt.remove
    })
}
}, {

key: "format_moved",
value: function(t, e) {

    var n = e[1];
    t.pushMoveOp(n)
}
}, {

key: "format_textdiff",
value: function() {

    throw new Error("Not implemented")
}
}, {

key: "format",
value: function(t, e) {

    var n = {
    };
return this.prepareContext(n), this.recurse(n, t, e), n.result
}
}]), e
}(lt),
Mt = function(t) {

    return t[t.length - 1]
},
_t = function(t, e) {

    return t.sort(e), t
},
Ct = function(t, e) {

    var n = parseInt(t, 10),
    o = parseInt(e, 10);
    return isNaN(n)  ||  isNaN(o) ? 0 : o - n
},
It = function(t) {

    return _t(t, (function(t, e) {

        var n = t.path.split("/"),
        o = e.path.split("/");
        return n.length  ! ==   o.length ? n.length - o.length : Ct(Mt(n), Mt(o))
    }))
},
Nt = function(t, e) {

    var n = Array(e.length + 1).fill().map((function() {

        return []
    }));
return t.map((function(t) {

    var n = e.map((function(e) {

        return e(t)
    })).indexOf(!0);
return n < 0  &&  (n = e.length), {

    item: t,
    position: n
}
})).reduce((function(t, e) {

return t[e.position].push(e.item), t
}), n)
},
Tt = function(t) {

    return "move"   == =  t.op
},
Rt = function(t) {

    return "remove"   == =  t.op
},
Lt = function(t) {

    var e = Nt(t, [Tt, Rt]),
    n = l(e, 3),
    o = n[0],
    r = n[1],
    i = n[2],
    a = It(r);
    return [].concat(c(a), c(o), c(i))
},
Ot = void 0,
At = function(t, e) {

    return Ot  ||  (Ot = new kt), Lt(Ot.format(t, e))
},
zt = function(t, e) {

    At(t, e)
},
Bt = Object.freeze({

    default: kt,
    partitionOps: Nt,
    format: At,
    log: zt
});

function Ft(t) {

    return e  &&  e[t]  ||  function() {

        for (var t = arguments.length, e = Array(t), n = 0;
        n < t;
        n++) e[n] = arguments[n];
        return e
    }
}
var Vt = {

    added: Ft("green"),
    deleted: Ft("red"),
    movedestination: Ft("gray"),
    moved: Ft("yellow"),
    unchanged: Ft("gray"),
    error: Ft("white.bgRed"),
    textDiffLine: Ft("gray")
},
jt = function(t) {

    function e() {

        o(this, e);
        var t = s(this, (e.__proto__  ||  Object.getPrototypeOf(e)).call(this));
        return t.includeMoveDestinations = !1, t
    }
return a(e, t), r(e, [{

        key: "prepareContext",
        value: function(t) {

            i(e.prototype.__proto__  ||  Object.getPrototypeOf(e.prototype), "prepareContext", this).call(this, t), t.indent = function(t) {

                this.indentLevel = (this.indentLevel  ||  0) + (void 0   == =  t ? 1 : t), this.indentPad = new Array(this.indentLevel + 1).join(" "), this.outLine()
            }, t.outLine = function() {

            this.buffer.push("\n" + (this.indentPad  ||  ""))
        }, t.out = function() {

        for (var t = arguments.length, e = Array(t), n = 0; n < t; n++) e[n] = arguments[n];
        for (var o = 0, r = e.length; o < r; o++) {

            var i = e[o].split("\n").join("\n" + (this.indentPad  ||  ""));
            this.color  &&  this.color[0]  &&  (i = this.color[0](i)), this.buffer.push(i)
        }
}, t.pushColor = function(t) {

this.color = this.color  ||  [], this.color.unshift(t)
}, t.popColor = function() {

this.color = this.color  ||  [], this.color.shift()
}
}
}, {

key: "typeFormattterErrorFormatter",
value: function(t, e) {

    t.pushColor(Vt.error), t.out("[ERROR]" + e), t.popColor()
}
}, {

key: "formatValue",
value: function(t, e) {

    t.out(JSON.stringify(e, null, 2))
}
}, {

key: "formatTextDiffString",
value: function(t, e) {

    var n = this.parseTextDiff(e);
    t.indent();
    for (var o = 0, r = n.length; o < r; o++) {

        var i = n[o];
        t.pushColor(Vt.textDiffLine), t.out(i.location.line + ", " + i.location.chr + " "), t.popColor();
        for (var a = i.pieces, s = 0, l = a.length; s < l; s++) {

            var c = a[s];
            t.pushColor(Vt[c.type]), t.out(c.text), t.popColor()
        }
    o < r - 1  &&  t.outLine()
}
t.indent(-1)
}
}, {

key: "rootBegin",
value: function(t, e, n) {

    t.pushColor(Vt[e]), "node"   == =  e  &&  (t.out("array"   == =  n ? "[" : "{
            "), t.indent())
        }
}, {

key: "rootEnd",
value: function(t, e, n) {

    "node"   == =  e  &&  (t.indent(-1), t.out("array"   == =  n ? "]" : "
}")), t.popColor()
}
}, {

key: "nodeBegin",
value: function(t, e, n, o, r) {

    t.pushColor(Vt[o]), t.out(n + ": "), "node"   == =  o  &&  (t.out("array"   == =  r ? "[" : "{
            "), t.indent())
        }
}, {

key: "nodeEnd",
value: function(t, e, n, o, r, i) {

    "node"   == =  o  &&  (t.indent(-1), t.out("array"   == =  r ? "]" : "
}" + (i ? "" : ", "))), i  ||  t.outLine(), t.popColor()
}
}, {

key: "format_unchanged",
value: function(t, e, n) {

    void 0  ! ==   n  &&  this.formatValue(t, n)
}
}, {

key: "format_movedestination",
value: function(t, e, n) {

    void 0  ! ==   n  &&  this.formatValue(t, n)
}
}, {

key: "format_node",
value: function(t, e, n) {

    this.formatDeltaChildren(t, e, n)
}
}, {

key: "format_added",
value: function(t, e) {

    this.formatValue(t, e[0])
}
}, {

key: "format_modified",
value: function(t, e) {

    t.pushColor(Vt.deleted), this.formatValue(t, e[0]), t.popColor(), t.out(" => "), t.pushColor(Vt.added), this.formatValue(t, e[1]), t.popColor()
}
}, {

key: "format_deleted",
value: function(t, e) {

    this.formatValue(t, e[0])
}
}, {

key: "format_moved",
value: function(t, e) {

    t.out(" == > " + e[1])
}
}, {

key: "format_textdiff",
value: function(t, e) {

    this.formatTextDiffString(t, e[0])
}
}]), e
}(lt),
Ht = void 0,
Ut = function(t, e) {

    return Ht  ||  (Ht = new jt), Ht.format(t, e)
};

function Gt(t, e) {

    Ut(t, e)
}
var Wt = Object.freeze({

    default: jt,
    format: Ut,
    log: Gt
}),
Yt = Object.freeze({

    base: ct,
    html: vt,
    annotated: St,
    jsonpatch: Bt,
    console: Wt
});

function Jt(t, e) {

    var n = void 0;
    return "string"  ==  typeof e  &&  (n = /^(\d{
        4
    })-(\d{
    2
})-(\d{
2
})T(\d{
2
}):(\d{
2
}):(\d{
2
})(?:\.(\d*))?(Z|([+-])(\d{
2
}):(\d{
2
}))$/.exec(e)) ? new Date(Date.UTC(+n[1], +n[2] - 1, +n[3], +n[4], +n[5], +n[6], +(n[7]  ||  0))) : e
}

function Xt(t) {

    return new nt(t)
}
var qt = void 0;

function Zt() {

    return qt  ||  (qt = new nt), qt.diff.apply(qt, arguments)
}

function Kt() {

    return qt  ||  (qt = new nt), qt.patch.apply(qt, arguments)
}

function Qt() {

    return qt  ||  (qt = new nt), qt.unpatch.apply(qt, arguments)
}

function $t() {

    return qt  ||  (qt = new nt), qt.reverse.apply(qt, arguments)
}

function te() {

    return qt  ||  (qt = new nt), qt.clone.apply(qt, arguments)
}
t.DiffPatcher = nt, t.formatters = Yt, t.console = Wt, t.create = Xt, t.dateReviver = Jt, t.diff = Zt, t.patch = Kt, t.unpatch = Qt, t.reverse = $t, t.clone = te, Object.defineProperty(t, "__esModule", {

    value: !0
})
}(e, n(102))
}, function(t, e) {
}, function(t, e) {

t.exports.Undoable = {

    makeUndoable: function(t) {

        var e = this;
        this.parent.onChange("undo", (function(t, n, o) {

            var r;
            if (o) {

                for (r = 0; r < e.members.length; r++) e.members[r].isShadow() ? e.members[r].isShared()  &&  e.members[r].onChange("undo", (function(t, n) {

                    e.logShadow(t, t)
                }), 100) : e.members[r].onChange("undo", (function(t, n, o) {

                e.logChange(t, n, o)
            }), 100);
        for (r = 0; r < e.shadows.length; r++) e.shadows[r].isShared()  &&  e.shadows[r].onChange("undo", (function(t, n) {

            e.logShadow(t, t)
        }), 100);
    for (r = 0; r < e.sets.length; r++) e.sets[r].onAdd("undo", (function(t, n) {

        e.logSetAdd(t, n)
    }), 100), e.sets[r].onRemove("undo", (function(t, n) {

    e.logSetRemove(t, n)
}), 100), e.sets[r].onSwap("undo", (function(t, n, o) {

e.logSetSwap(t, n, o)
}), 100);
for (r = 0; r < e.maps.length; r++) e.maps[r].onPut("undo", (function(t, n, o, r) {

    e.logMapPut(t, n, o, r)
}), 100), e.maps[r].onRemove("undo", (function(t, n, o) {

e.logMapRemove(t, n, o)
}), 100);
for (r = 0; r < e.lists.length; r++) e.lists[r].onAdd("undo", (function(t, n, o) {

    e.logListAdd(t, n, o)
}), 100), e.lists[r].onRemove("undo", (function(t, n, o) {

e.logListRemove(t, n, o)
}), 100)
}
}))
},
logChange: function(t, e, n) {

    var o = this;
    this.isLife()  &&  o.root.log(["change", o.getVersionsId(), t._name(), o.json_convert(t, e), o.json_convert(t, n), o.getPath(t)])
},
logShadow: function(t, e) {

    var n = this;
    this.isLife()  &&  n.root.log(["shadow", n.getVersionsId(), t._name(), null, e, n.getPath(t)])
},
logSetAdd: function(t, e) {

    var n = this;
    this.isLife()  &&  n.root.log(["add", n.getVersionsId(), t._name(), n.json_convert(t, e), n.getPath(t)])
},
logSetRemove: function(t, e) {

    var n = this;
    this.isLife()  &&  n.root.log(["remove", n.getVersionsId(), t._name(), n.json_convert(t, e), n.getPath(t)])
},
logSetSwap: function(t, e, n) {

    var o = this;
    this.isLife()  &&  o.root.log(["swap", o.getVersionsId(), t._name(), o.json_convert(t, e), n.getObj().getVersionsId(), n._name(), o.getPath(t), n.getObj().getPath(n)])
},
logMapPut: function(t, e, n, o) {

    var r = this;
    this.isLife()  &&  r.root.log(["put", r.getVersionsId(), t._name(), e, r.json_convert(t, n), r.json_convert(t, o), r.getPath(t)])
},
logMapRemove: function(t, e, n) {

    var o = this;
    this.isLife()  &&  o.root.log(["remove_map", o.getVersionsId(), t._name(), e, o.json_convert(t, n), o.getPath(t)])
},
logListAdd: function(t, e, n) {

    var o = this;
    this.isLife()  &&  o.root.log(["add_list", o.getVersionsId(), t._name(), e, o.json_convert(t, n), o.getPath(t)])
},
logListRemove: function(t, e, n) {

    var o = this;
    this.isLife()  &&  o.root.log(["remove_list", o.getVersionsId(), t._name(), e, o.json_convert(t, n), o.getPath(t)])
}
}
}, function(t, e, n) {

var o = n(32),
r = n(67),
i = n(65),
a = (n(27).GuiEvents, n(27).GuiEvent, n(35), n(26)),
s = n(68),
l = n(13).extend,
c = function() {

    this.makeTreeNode(), this._name = this.constructor.className, this.dataName = this.constructor.dataName, this.beforeLoadActions = new a.List, this.afterLoadActions = new a.List, c.DEBUG  &&  (this._name, this.constructor.dataName)
};
l(c, s), c.buildApp = function(t, e) {

    var n = new t.controller,
    o = n.load(t, e);
    return n.executeAfterBuild(), o
}, c.prototype.executeAfterBuild = function() {

this.children.forEach((function(t, e) {

    e.afterBuild(), e.executeAfterBuild()
}))
}, c.prototype.afterBuild = function() {
}, c.prototype.beforeLoad = function(t, e) {

var n = this;
return c.DEBUG  &&  (c.indent.repeat(this.level), this.name()), this.beforeLoadActions.forEach((function(t, e) {

    e(n)
})), console.assert(this.checkContract(this.parent()), "contract of extension " + this.name() + " not satisfied"), this.assignModelAndData()  &&  this.assignGuiHolder()
}, c.prototype.afterLoad = function(t, e) {

var n = this;
return c.DEBUG  &&  (c.indent.repeat(this.level), this.name()), this.afterLoadActions.forEach((function(t, e) {

    e(n)
})), this.appendToParentSM()
}, c.prototype.load = function(t, e, n) {

return this.level = null  ==  n ? 1 : n, 1  ==  this.level  &&  (this.rootStateMachine = this.stateMachine), this.container = e, !(null  ==  e  &&  (c.DEBUG  &&  (c.indent.repeat(this.level), this.name()), c.DI)  ||  (this.config = t, this.options = this.config  &&  this.config.options  ||  {
}, this.beforeLoad  &&  this.beforeLoad(this.config, e), this.loadExtensions  &&  this.loadExtensions(this.config, e, this.level), this.afterLoad  &&  this.afterLoad(this.config, e), 0))
}, c.prototype.loadExtensions = function(t, e, n) {

var r, i, a;
if (t  &&  t.hasOwnProperty("extensions"))
for (name in a = t.extensions)(i = a[name]).disabled  ||  (null  !=  i.controller ? (i.controller._name = name, null  ==  i.controller.dataName  &&  (i.controller.dataName = i.controller._name), this.data  &&  this.data.getAppendedData  &&  this.data.getAppendedData(i.controller.dataName)  &&  c.DI  &&  e.registerInstance(o.invClassMap.get(i.controller.dataName), this.data.getAppendedData(i.controller.dataName)), null  ==  (r = c.DI ? e.get(i.controller) : new i.controller).parent()  &&  r.parent(this), null  ==  r.root  &&  (r.root = this.root), r.rootStateMachine = this.rootStateMachine, r._name = name, this.children.put(name, r), i.name  &&  c.DI  &&  e.registerInstance(i.name, r), r.load  &&  r.load(i, e, n + 1)) : this.loadExtensions(i, e, n + 1))
}, c.prototype.assignGuiHolder = function() {

return this.getView() ? this.guiholder = this.getView().$el : this.parent()  &&  (this.guiholder = this.parent().guiholder), !0
}, c.prototype.assignModelAndData = function(t) {

if (1  ==  this.level) return !!this.root  &&  (this.root.data = this.data, this.root.model = this.model, this.data  &&  this.data.parent(this.root), !0);
var e;
if (null  ==  t  &&  (t = this.parent()), !t) return c.DEBUG  &&  (c.indent.repeat(this.level), this.name()), !1;
if (this.getModel()  &&  (this.getModel().scope(this.getPath()), this.getModel()  !=  t.getModel()  &&  t.getModel().submodel.put(this.name(), this.getModel())), t.data  &&  this.data  &&  (t.data.getAppendedData  &&  (e = t.data.getAppendedData(this.dataName)), this.data  ! ==   t.data  &&  !e)) {

    if (!t.data.appendData) return c.DEBUG  &&  c.indent.repeat(this.level), !1;
    t.data.appendData(this.dataName, this.data), c.DEBUG  &&  (c.indent.repeat(this.level), this.dataName)
}
return !0
}, c.prototype.appendToParentSM = function() {

return 1  !=  this.level  &&  (null  ==  this.autoAppendArgs  &&  (this.autoAppendArgs = ["idle", null, "idle", null, null], c.DEBUG  &&  (c.indent.repeat(this.level), this.name())), this.parent()  &&  this.parent().getStatemachine()  &&  this.getStatemachine() ? (t = (i = this.autoAppendArgs)[0], e = i[1], n = i[2], o = i[3], r = i[4], this.parent().getStatemachine().append(this.name(), this.getStatemachine(), t, e, n, o, r), !0) : (c.DEBUG  &&  (c.indent.repeat(this.level), this.name()), !1));
var t, e, n, o, r, i
}, c.prototype.name = function() {

return this._name
}, c.prototype.getStatemachine = function() {

return this.stateMachine  ||  (this.stateMachine = this.createStateMachine()), this.stateMachine
}, c.prototype.getModel = function() {

return this.model  ||  (this.model = this.createModel()), this.model
}, c.prototype.getView = function() {

return this.view  ||  (this.view = this.createView()), this.view
}, c.prototype.getPath = function() {

for (var t = this.name(), e = this.parent(); e;) t = e.name() + "/" + t, e = e.parent();
return t
}, c.prototype.name = function() {

return this._name
}, c.prototype.createStateMachine = function() {

return new i
}, c.prototype.createModel = function() {

return this.root ? new r(this.root) : null
}, c.prototype.createView = function() {
}, c.prototype.checkContract = function(t) {

return !0
}, c.prototype.addAfterLoadAction = function(t) {

this.afterLoadActions.push(t)
}, c.prototype.addBeforeLoadAction = function(t) {

this.beforeLoadActions.push(t)
}, c.indent = "--", String.prototype.repeat = function(t) {

if (t < 1) return "";
for (var e = "", n = this.valueOf(); t > 1;) 1 & t  &&  (e  +=  n), t > >=  1, n  +=  n;
return e + n
}, c.DEBUG = !1, c.DI = !1, t.exports = c
}, function(t, e) {

t.exports = {

    makeAppendable: function() {

        this.appendedData = this.map("attributes", !0, !0)
    },
appendData: function(t, e) {

    this.appendedData.put(t, e)
},
getAppendedData: function(t) {

    return this.appendedData.get(t)
}
}
}, function(t, e) {

var n = {

    toString: function() {

        function t(t) {

            switch (t) {

                case 8:
                return "backspace";
                case 9:
                return "tab";
                case 13:
                return "enter";
                case 18:
                return "alt";
                case 27:
                return "escape";
                case 32:
                return "space";
                case 46:
                return "delete";
                case 187:
                return "plus";
                case 189:
                return "minus";
                case 37:
                return "left";
                case 38:
                return "up";
                case 39:
                return "right";
                case 40:
                return "down";
                default:
                return String.fromCharCode(t).toLowerCase()
            }
    }
for (var e = [], n = 0; n < arguments.length; n++) e.push(t(arguments[n]));
return e.join("+")
}
};
t.exports.KeyCode = n
}, function(t, e, n) {

var o = n(64).VersionRoot,
r = n(9).Versioned,
i = n(61).Shareable,
a = n(69).NameManager,
s = n(13).extend,
l = function() {

    this.initVersionRoot(), this.heavy_order = [], this.data = null, this.dataLoader = null, this.model = null, this.initialize()
};
s(l, r), s(l, o), s(l, i), t.exports = l, l.prototype.initialize = function(t) {

    this.nameManager = new a
}, l.prototype.attachData = function(t) {

this.data = t, this.data.parent(this), this.dataRoot = this.data
}, l.prototype.attachDataLoader = function(t) {

this.dataLoader = t
}, l.prototype.attachModel = function(t) {

this.model = t, this.model.parent(this)
}, l.prototype.toJSON = function() {

return null
}
}, function(t, e, n) {

"use strict";
var o = n(16),
r = {

    textureOptionsMap: {
    },
textureCacheMap: {
},
loadingMap: {
},
assignMaterialTexture: function(t, e, n) {

    var i = r.textureOptionsMap[e];
    if (i) {

        var a = i.normalTextureUrl,
        s = e + "-normal",
        l = i.textureUrl,
        c = i.repeatX  ||  1,
        u = i.repeatY  ||  1;
        l  &&  (l  +=  l.indexOf("?") > 0 ? "&type=icon" : "?type=icon");
        var h = i.crossOrigin  ||  "",
        p = function(e, o, i) {

            if (e)
            if (r.textureCacheMap[o]  &&  r.textureCacheMap[o].url   == =  e) t[i] = r.textureCacheMap[o], t.needsUpdate = !0;
            else if (r.loadingMap[o]) r.loadingMap[o].push(t);
            else {

                var a = new THREE.TextureLoader;
                r.loadingMap[o] = [t], a.setCrossOrigin(h), a.load(e, (function(t) {

                    r.textureCacheMap[o] = t, t.url = e, t.wrapS = t.wrapT = THREE.RepeatWrapping, t.repeat.set(c, u), t.needsUpdate = !0, n  &&  n.editor  &&  n.editor.invalidate(), r.loadingMap[o].forEach((function(e) {

                        e[i] = t, e.needsUpdate = !0
                    })), r.loadingMap[o] = void 0, delete r.loadingMap[o]
            }))
    }
};
p(a, s, "normalMap"), n  &&  n.editor  &&  n.editor.documentMesh.isDisplayModeOn(o.DisplayMode.ShowMaterial)  &&  p(l, e, "map")
}
},
assignTwoSidedMaterialTexture: function(t, e, n, o) {

    var i = n.textureUrl,
    a = n.repeatX  ||  1,
    s = n.repeatY  ||  1,
    l = n.crossOrigin  ||  "",
    c = n.isBack  ||  !1,
    u = function(t, e) {

        c ? t.setBackTextureMap(e) : t.setFrontTextureMap(e)
    };
if (i)
if (r.textureCacheMap[e]  &&  r.textureCacheMap[e].url   == =  i) u(t, r.textureCacheMap[e]), t.needsUpdate = !0;
else if (r.loadingMap[e]) r.loadingMap[e].push(t);
else {

    var h = new THREE.TextureLoader;
    r.loadingMap[e] = [t], h.setCrossOrigin(l), h.load(i, (function(t) {

        r.textureCacheMap[e] = t, t.url = i, t.wrapS = t.wrapT = THREE.RepeatWrapping, t.repeat.set(a, s), t.needsUpdate = !0, o  &&  o.editor  &&  o.editor.invalidate(), r.loadingMap[e].forEach((function(e) {

            u(e, t), e.needsUpdate = !0
        })), r.loadingMap[e] = void 0, delete r.loadingMap[e]
}))
}
}
};
t.exports = r
}, function(t, e, n) {

"use strict";
n(34);
var o = n(5),
r = (n(0), n(12), n(10), n(17), n(3), n(1)),
i = (n(41), n(24)),
a = n(47),
s = n(110),
l = (n(45), n(21)),
c = {
};
t.exports = c, c.ContentDocId = "hsw.content", c.ContentFaceMaterialId = "group.content", c.createContent = function(t, e, n, o) {

    var s = void 0;
    if (!e  &&  t  &&  (e = t.document), e) try {

        var l = e.createChildDocument({

            Class: a.Class,
            unit: e.unit
        }, {

        parentDoc: e
    });
s = l.docId, l.initByMeta(n);
var c = o.position.clone();
c.sub(t.cameraModel.raycaster.ray.origin), c.normalize();
var u = r.adjustNormal(o.normal, c.negate());
return l.initPosAndDir(o.position, u), l
} catch (t) {

var h = {

    errorCode: "WebCAD exception on createContent.",
    stack: t.stack
};
return i.error(h), void(s  &&  sketchDocument.removeChildDocument(s))
}
}, c.createBackgroundContent = function(t, e, n) {

if (!e  &&  t  &&  (e = t.document), e) {

    var o = new s(e);
    if (n  &&  n.parentID  &&  ""  !=  n.parentID) return o.initializeByContent(n), o
}
}, c.shouldEnabled = function(t) {

var e = !1;
return t.selection.items.forEach((function(t) {

    if (t.point  &&  t.face  &&  t.face.normal) {

        var n = t.object;
        n  &&  n instanceof o.Mesh  &&  n.sketchModelData  &&  !n.sketchModelData.isBackgroundObject  &&  n.sketchModelData.model instanceof l  &&  (e = !0)
    }
})), e
}, c.selectContent = function(t, e) {

var n = t.document.getChildDocument(e);
n  &&  t.selection.selectDocument(n, !0)
}, c.isContentSelected = function(t) {

var e = !0,
n = new Set;
return t.selection.items.forEach((function(t) {

    var o = t.object;
    if (o  &&  o.sketchModelData  &&  o.sketchModelData.document)
    if (o.sketchModelData.document instanceof a) {

        var r = o.sketchModelData.document;
        n.add(r)
    } else e = !1
})), e  &&  1  ==  n.size
}, c.getSelectedContents = function(t) {

var e = new Set;
return t.selection.items.forEach((function(t) {

    var n = t.object;
    if (n.sketchModelData.document  &&  n.sketchModelData.document instanceof a) {

        var o = n.sketchModelData.document;
        o  &&  e.add(o)
    }
})), Array.from(e)
}, c.isContentObject = function(t) {

return !(!t  ||  !t.contentDisplay)
}, c.highlightContent = function(t, e) {

var n = t.contentDisplay;
n  &&  n.highlight(e)
}
}, function(t, e, n) {

"use strict";
var o = n(7),
r = n(16),
i = n(3),
a = n(1),
s = (n(15), n(24), i = n(3), n(11).instance, n(70)),
l = (n(0), n(71)),
c = n(111),
u = n(72),
h = function(t) {

    this.isBackgroundObject = !0, this.customData = {
    }, this.meshMap = {
}, this.entities = [], this.id = i.uuid(), this.document = t, this.needsRendering = !0
};
h.Class = "HswBackgroundContent", h.HswBackgroundContentVersion = "0.1", h.contentNearWallTolerance = .1, h.migrate = function(t, e) {
}, o.registerModel(h.Class, h), h.prototype.constructor = h, t.exports = h, h.prototype.initializeByContent = function(t) {

var e = this,
n = {
};
this.parentID = t.parentID;
var o = t.graphicsData;
o.meshDefs.forEach((function(t) {

    n[t.meshKey] = t
})), o.objects.forEach((function(t) {

if (t.mesh  &&  n[t.mesh])(o = {

    meshDef: n[t.mesh],
    meshObj: t
}).position = new THREE.Vector3(0, 0, 0), o.rotation = new THREE.Quaternion, o.scale = new THREE.Vector3(1, 1, 1), o.meshObj.matrixWorld ? (o.matrixWorld = (new THREE.Matrix4).fromArray(o.meshObj.matrixWorld.elements), o.matrixWorld.decompose(o.position, o.rotation, o.scale)) : (o.meshObj.position  &&  (o.position = new THREE.Vector3(o.meshObj.position[0], o.meshObj.position[1], o.meshObj.position[2])), o.meshObj.rotation  &&  (o.rotation = new THREE.Quaternion(o.meshObj.rotation[0], o.meshObj.rotation[1], o.meshObj.rotation[2], o.meshObj.rotation[3])), o.meshObj.scale  &&  (o.scale = new THREE.Vector3(o.meshObj.scale[0], o.meshObj.scale[1], o.meshObj.scale[2]))), e.entities.push(o);
else {

    var o, r = t;
    if ((o = {
    }).seekId = r.seekId, o.variationId = r.variationId  ||  o.seekId, r.XLength  &&  r.YLength  &&  r.ZLength) o.XLength = r.XLength, o.YLength = r.YLength, o.ZLength = r.ZLength;
else if (r.bounding) {

    var i = r.bounding;
    o.XLength = Math.abs(i[0] - i[3]) / 100, o.YLength = Math.abs(i[1] - i[4]) / 100, o.ZLength = Math.abs(i[2] - i[5]) / 100
}
if (o.model3d = r.model, o.modelTexture = "", r.material  &&  r.material.texture  &&  (o.modelTexture = r.material.texture), o.metadata = r, r.matrixWorld) o.position = new THREE.Vector3, o.rotation = new THREE.Quaternion, o.scale = new THREE.Vector3(1, 1, 1), r.matrixWorld = (new THREE.Matrix4).fromArray(r.matrixWorld.elements), r.matrixWorld.decompose(o.position, o.rotation, o.scale), o.scale = new THREE.Vector3(100 * o.scale.x, 100 * o.scale.y, 100 * o.scale.z);
else if (r.position  &&  r.rotation) {

    o.position = new THREE.Vector3(r.position[0], r.position[1], r.position[2]), o.rotation = new THREE.Quaternion(r.rotation[0], r.rotation[1], r.rotation[2], r.rotation[3]);
    var s = new THREE.Vector3(1, 1, 1);
    r.scale  &&  (s = new THREE.Vector3(r.scale[0], r.scale[1], Math.abs(r.scale[2]))), o.scale = new THREE.Vector3(100 * s.x, 100 * s.y, 100 * s.z)
} else o.position = new THREE.Vector3, o.rotation = new THREE.Quaternion, o.scale = new THREE.Vector3(1, 1, 1), log.error("content should have position information");
var l = new THREE.Matrix4,
c = (new THREE.Quaternion).setFromAxisAngle(a.getUnitVector3("x"), Math.PI / 2);
l.makeRotationFromQuaternion(c), o.modelToViewMatrix = new THREE.Matrix4, o.modelToViewMatrix.compose(o.position, o.rotation, o.scale), o.modelToViewMatrix.multiply(l), e.entities.push(o)
}
}))
}, h.prototype.getGraphicsPath = function() {

return this.id
}, h.prototype._getMeshDefMaterial = function(t, e) {

var o, r = t.material.texture;
r  &&  -1  !=  r.indexOf("res/wall_stucco")  &&  (r = n(112));
var i = e.showFace;
return e.showMaterial ? (r  &&  r.includes("-fc.png") ? (o = l()).color = new THREE.Color(t.material.color) : o = t.material.normalTexture ? c({

    radian: THREE.Math.degToRad(t  &&  t.material ? t.material.moldingMaterialRotation : 0),
    shininess: 60,
    diffuse: new THREE.Color(14737632),
    specular: new THREE.Color(16777215),
    polygonOffset: !1,
    polygonOffsetFactor: -.25,
    normalTileSizeX: t  &&  t.material  &&  t.material.override ? t.material.override.normalTileSizeX : void 0,
    normalTileSizeY: t  &&  t.material  &&  t.material.override ? t.material.override.normalTileSizeY : void 0,
    diffuseTileSizeX: t  &&  t.material  &&  t.material.override ? t.material.override.tileSize_x : void 0,
    diffuseTileSizeY: t  &&  t.material  &&  t.material.override ? t.material.override.tileSize_y : void 0
}) : c({

diffuse: t.material.color ? new THREE.Color(t.material.color) : new THREE.Color(16777215),
opacity: t.material.opacity ? t.material.opacity : 1,
side: THREE.DoubleSide,
normalTileSizeX: t  &&  t.material  &&  t.material.override ? t.material.override.normalTileSizeX : void 0,
normalTileSizeY: t  &&  t.material  &&  t.material.override ? t.material.override.normalTileSizeY : void 0,
diffuseTileSizeX: t  &&  t.material  &&  t.material.override ? t.material.override.diffuseTileSizeX : void 0,
diffuseTileSizeY: t  &&  t.material  &&  t.material.override ? t.material.override.diffuseTileSizeY : void 0
}), r  &&  ResourceManager.getInstance().load(r, "contenttexture", {

wrap: THREE.RepeatWrapping,
repeatX: t.customAttrs  &&  t.customAttrs.type  &&  t.customAttrs.type.includes("Cabinet")  &&  t.material.override ? 1 / t.material.override.tileSize_x : 1,
repeatY: t.customAttrs  &&  t.customAttrs.type  &&  t.customAttrs.type.includes("Cabinet")  &&  t.material.override ? 1 / t.material.override.tileSize_y : 1,
offsetX: t.customAttrs  &&  t.customAttrs.type  &&  t.customAttrs.type.includes("Cabinet")  &&  t.material.override ? t.material.override.offsetX : 0,
offsetY: t.customAttrs  &&  t.customAttrs.type  &&  t.customAttrs.type.includes("Cabinet")  &&  t.material.override ? t.material.override.offsetY : 0
}).then((function(t) {

return o.map = o.uniforms.map.value = t, o.needsUpdate = !0, o
})), t.material.normalTexture  &&  ResourceManager.getInstance().load(t.material.normalTexture, "contenttexture", {

wrap: THREE.RepeatWrapping
}).then((function(t) {

return o.normalMap = t, o.needsUpdate = !0, o
}))) : o = i ? new THREE.MeshPhongMaterial({

color: 16382457,
opacity: 1,
transparent: !1
}) : new THREE.MeshBasicMaterial({

color: 10526880,
wireframe: !0,
transparent: !0
}), o.side = THREE.DoubleSide, o
}, h.prototype.setContentHideByWall = function(t) {

this.node  &&  this.node.displaySettings  &&  (this.node.visible = this.node.displaySettings.showBackgroundContent  &&  !t, this.node.hiddenByCamera = t)
}, h.prototype.createMesh = function(t, e) {

var n = this,
o = this.getGraphicsPath();
this.node  ||  (this.node = new THREE.Object3D);
var i = {

    model: this,
    materialId: "group.content",
    isBackgroundObject: !0,
    type: r.MeshType.Content
};
this.node.sketchModelData = i;
var a = [];
this.document.getRootDocument().getBackgroundDocument().polyPlanes.forEach((function(t) {

    a = a.concat(t.paths)
}));
// Class: l
var l = function(t) {

    a.forEach((function(t) {

        t.customData.wallID  &&  t.customData.wallEdgeID  &&  (t.customData.wallID  ==  n.parentID  ||  t.customData.wallEdgeID  ==  n.parentID)  &&  (t.dependentContents  ||  (t.dependentContents = new Set), t.dependentContents.add(n))
    }))
};
return this.entities.forEach((function(e) {

    if (e.meshDef) {

        if (m = n.meshMap[e.meshDef.meshKey]) t  &&  n.node.displaySettings  &&  (t.showFace  !=  n.node.displaySettings.showFace  ||  t.showMaterial  !=  n.node.displaySettings.showMaterial)  &&  (m.geomMesh.material = n._getMeshDefMaterial(e.meshObj, t));
        else {

            var o = void 0;
            try {

                m = new THREE.Object3D;
                var r = new THREE.BufferGeometry;
                r.addAttribute("position", new THREE.Float32BufferAttribute(Object.values(e.meshDef.vertexPositions), 3)), r.addAttribute("normal", new THREE.Float32BufferAttribute(Object.values(e.meshDef.vertexNormals), 3)), r.addAttribute("uv", new THREE.Float32BufferAttribute(new Float32Array(Object.values(e.meshDef.vertexUVs)), 2)), r.setIndex(new THREE.Uint32BufferAttribute(Object.values(e.meshDef.faceIndices), 1)), r.computeBoundingBox(), o = new THREE.Mesh(r, n._getMeshDefMaterial(e.meshObj, t));
                var a = r.boundingBox.clone();
                m.add(o), m.geomMesh = o;
                var c = new THREE.Matrix4;
                c.compose(e.position, e.rotation, e.scale), m.matrix.copy(c), m.matrix.decompose(m.position, m.quaternion, m.scale), m.updateMatrixWorld(!0), a.applyMatrix4(c), l(), n.meshMap[e.meshDef.meshKey] = m;
                var h = new THREE.EdgesGeometry(o.geometry),
                p = new THREE.LineBasicMaterial({

                    color: 12895428,
                    linewidth: 1
                }),
            d = new THREE.LineSegments(h, p);
            o.add(d)
        } catch (t) {

        o = void 0
    }
o  &&  n.node.add(m)
}
u.instance.modelLoaded(!0, m.uuid)
} else if (!e.contentDisplay  &&  t.showBackgroundContent) {

var f = {

    getEntity: function() {

        return e
    }
};
f.isBackgroundObject = n.isBackgroundObject, f.isTerminateRemoved = function() {

    return n.terminateRemoved
}, f.getModelToViewMatrix = function() {

return e.modelToViewMatrix
}, f.isShowAsPreview = function() {

return !1
}, f.isAttached = function() {

return !1
}, f.isLoading = !0, f.customData = n.customData, e.contentDisplay = new s(i, f), e.contentDisplay.setNotAttachedColor(16382457), e.contentDisplay.update(), e.contentDisplay.setDisplayMode(t);
var m = e.contentDisplay.node;
n.node.add(m), e.contentDisplay.boundingBox  &&  l(e.contentDisplay.boundingBox)
} else e.contentDisplay  &&  t  &&  n.node.displaySettings  &&  (t.showFace  !=  n.node.displaySettings.showFace  ||  t.showMaterial  !=  n.node.displaySettings.showMaterial) ? (e.contentDisplay.setDisplayMode(t), e.contentDisplay.contentDoc.isLoading  ||  u.instance.modelLoaded(!0, e.contentDisplay.node.uuid)) : e.contentDisplay  &&  (e.contentDisplay.contentDoc.isLoading  ||  u.instance.modelLoaded(!0, e.contentDisplay.node.uuid))
})), this.node.visible = !!t.showBackgroundContent  &&  !this.node.hiddenByCamera, this.node.displaySettings = Object.assign({
}, t), {

mesh: this.node,
meshKey: o
}
}
}, function(t, e, n) {

"use strict";
var o, r, i = (o = ["#define PHONG", "varying vec3 vViewPosition;
    ", "#ifndef FLAT_SHADED", " varying vec3 vNormal;
    ", "#endif", "#include <common>", "#include <uv_pars_vertex>", "#include <uv2_pars_vertex>", "#include <displacementmap_pars_vertex>", "#include <envmap_pars_vertex>", "#include <color_pars_vertex>", "#include <fog_pars_vertex>", "#include <morphtarget_pars_vertex>", "#include <skinning_pars_vertex>", "#include <shadowmap_pars_vertex>", "#include <logdepthbuf_pars_vertex>", "#include <clipping_planes_pars_vertex>", "void main() {
        ", "#include <uv_vertex>", "#include <uv2_vertex>", "#include <color_vertex>", "#include <beginnormal_vertex>", "#include <morphnormal_vertex>", "#include <skinbase_vertex>", "#include <skinnormal_vertex>", "#include <defaultnormal_vertex>", "#ifndef FLAT_SHADED", "vNormal = normalize(transformedNormal);", "#endif", "#include <begin_vertex>", "#include <morphtarget_vertex>", "#include <skinning_vertex>", "#include <displacementmap_vertex>", "#include <project_vertex>", "#include <logdepthbuf_vertex>", "#include <clipping_planes_vertex>", "vViewPosition = - mvPosition.xyz;", "#include <worldpos_vertex>", "#include <envmap_vertex>", "#include <shadowmap_vertex>", "#include <fog_vertex>", "
    }"].join("\n"), r = ["#define PHONG", "uniform vec3 diffuse;", "uniform vec3 emissive;", "uniform vec3 specular;", "uniform float shininess;", "uniform float opacity;", "uniform float radian;", "uniform float normalTileSizeX;", "uniform float normalTileSizeY;", "uniform float diffuseTileSizeX;", "uniform float diffuseTileSizeY;", "uniform int flipNormalGreen;", "#include <common>", "#include <packing>", "#include <dithering_pars_fragment>", "#include <color_pars_fragment>", "#include <uv_pars_fragment>", "#include <uv2_pars_fragment>", "#include <map_pars_fragment>", "#include <alphamap_pars_fragment>", "#include <aomap_pars_fragment>", "#include <lightmap_pars_fragment>", "#include <emissivemap_pars_fragment>", "#include <envmap_pars_fragment>", "#include <gradientmap_pars_fragment>", "#include <fog_pars_fragment>", "#include <bsdfs>", "#include <lights_pars>", "#include <lights_phong_pars_fragment>", "#include <shadowmap_pars_fragment>", "#include <bumpmap_pars_fragment>", "#ifdef USE_NORMALMAP", "uniform sampler2D normalMap;", "uniform vec2 normalScale;", "vec3 perturbNormal2Arb( vec3 eye_pos, vec3 surf_norm ) {
    ", "mat2 scaleMat = mat2( 1.0 / normalTileSizeX, 0.0, 0.0, 1.0 / normalTileSizeY );", "vec2 sUv = vUv * scaleMat;", "vec3 q0 = vec3( dFdx( eye_pos.x ), dFdx( eye_pos.y ), dFdx( eye_pos.z ) );
    ", "vec3 q1 = vec3( dFdy( eye_pos.x ), dFdy( eye_pos.y ), dFdy( eye_pos.z ) );
    ", "vec2 st0 = dFdx( sUv.st );
    ", "vec2 st1 = dFdy( sUv.st );
    ", "vec3 S = normalize( q0 * st1.t - q1 * st0.t );
    ", "vec3 T = normalize( -q0 * st1.s + q1 * st0.s );
    ", "vec3 N = normalize( surf_norm );
    ", "vec3 mapN = texture2D( normalMap, sUv ).xyz * 2.0 - 1.0;
    ", "if(flipNormalGreen  ==  1){
        ", "mapN.y = -mapN.y;
        ", "
    }", "mapN.xy = normalScale * mapN.xy;
", "mat3 tsn = mat3( S, T, N );
", "return normalize( tsn * mapN );
", "
}", "#endif", "#include <specularmap_pars_fragment>", "#include <logdepthbuf_pars_fragment>", "#include <clipping_planes_pars_fragment>", "void main() {
", "#include <clipping_planes_fragment>", "vec4 diffuseColor = vec4(diffuse, opacity);
", "ReflectedLight reflectedLight = ReflectedLight(vec3(0.0), vec3(0.0), vec3(0.0), vec3(0.0));
", "vec3 totalEmissiveRadiance = emissive;
", "#include <logdepthbuf_fragment>", "#ifdef USE_MAP", "mat2 rotateMatrix = mat2(cos(radian), sin(radian), -sin(radian), cos(radian));
", "vec2 rvUv = vUv*rotateMatrix;
", "mat2 scaleMatrix = mat2(1.0 / diffuseTileSizeX, 0, 0, 1.0 / diffuseTileSizeY);
", "vec2 srvUv = rvUv*scaleMatrix;
", "vec4 texelColor = texture2D(map, srvUv);
", "texelColor = mapTexelToLinear(texelColor);
", "diffuseColor  *=  texelColor;
", "#endif", "#include <color_fragment>", "#include <alphamap_fragment>", "#include <alphatest_fragment>", "#include <specularmap_fragment>", "#include <normal_fragment>", "#include <emissivemap_fragment>", "#include <lights_phong_fragment>", "#include <lights_template>", "#include <aomap_fragment>", "vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
", "#include <envmap_fragment>", "gl_FragColor = vec4(outgoingLight, diffuseColor.a);
", "#include <tonemapping_fragment>", "#include <encodings_fragment>", "#include <fog_fragment>", "#include <premultiplied_alpha_fragment>", "#include <dithering_fragment>", "
}"].join("\n"), function(t) {

var e = THREE.UniformsUtils.merge([THREE.UniformsUtils.clone(THREE.ShaderLib.phong.uniforms), {

        radian: {

            value: t.radian  ||  0
        }
}, {

shininess: {

    value: t.shininess  ||  60
}
}, {

opacity: {

    value: t.opacity  ||  1
}
}, {

diffuse: {

    value: t.diffuse  ||  new THREE.Color(16777215)
}
}, {

specular: {

    value: t.specular  ||  new THREE.Color(16777215)
}
}, {

normalTileSizeX: {

    value: t.normalTileSizeX  ||  1
}
}, {

normalTileSizeY: {

    value: t.normalTileSizeY  ||  1
}
}, {

diffuseTileSizeX: {

    value: t.diffuseTileSizeX  ||  1
}
}, {

diffuseTileSizeY: {

    value: t.diffuseTileSizeY  ||  1
}
}, {

flipNormalGreen: {

    value: t.flipNormalGreen  ||  0
}
}]),
n = new THREE.ShaderMaterial({

    uniforms: e,
    vertexShader: o,
    fragmentShader: r,
    lights: !0
});
return n.isMeshPhongMaterial = !0, n.normalScale = t.normalScale  ||  new THREE.Vector2(1, 1), n.shininess = t.shininess  ||  60, n.specular = t.specular  ||  new THREE.Color(16777215), n.opacity = t.opacity  ||  1, n.depthWrite = t.depthWrite  ||  !0, n.depthTest = t.depthTest  ||  !0, n.polygonOffset = t.polygonOffset  ||  !1, n.polygonOffsetFactor = t.polygonOffsetFactor  ||  0, n.polygonOffsetUnits = t.polygonOffsetUnits  ||  0, n.opacity < 1  &&  (n.transparent = !0), n
});
t.exports = i
}, function(t, e, n) {

t.exports = n.p + "images/wall_stucco-6901ca.jpg"
}, function(t, e, n) {

"use strict";
var o = n(18),
r = n(19),
i = n(46),
a = function(t, e, n, r) {

    this.subjectFaces = e  ||  [], this.clipFaces = n  ||  [], this.operationType = r;
    var a = o.worldToPlaneLocalMatrix(t);
    this.clipCoordRestorer = new i(void 0, [], e.concat(n), a)
};
a.OperationType = {

    MERGE: "merge",
    UNION: "union",
    SUBTRACT: "subtract"
}, a.prototype.execute = function(t) {

var e = this.subjectFaces.map(function(t) {

    return this.clipCoordRestorer.face3dTo2dMap.get(t)
}.bind(this)),
n = this.clipFaces.map(function(t) {

    return this.clipCoordRestorer.face3dTo2dMap.get(t)
}.bind(this)),
o = [];
return this.operationType   == =  a.OperationType.MERGE ? o = r.mergeFaces(e, n, t) : this.operationType   == =  a.OperationType.UNION ? o = r.unionFaces(e, n, t) : this.operationType   == =  a.OperationType.SUBTRACT  &&  (o = r.subtractFaces(e, n, t)), this.clipCoordRestorer.restoreFace3ds(o)
}, t.exports = a
}, function(t, e, n) {

"use strict";

function o(t, e, n) {

    n = n  ||  2;
    var o, i, s, l, c, u, d, f = e  &&  e.length,
    g = f ? e[0] * n : t.length,
    v = r(t, 0, g, n, !0),
    y = [];
    if (!v  ||  v.next   == =  v.prev) return y;
    if (f  &&  (v = function(t, e, n, o) {

        var i, a, s, l = [];
        for (i = 0, a = e.length; i < a; i++)(s = r(t, e[i] * o, i < a - 1 ? e[i + 1] * o : t.length, o, !1))   == =  s.next  &&  (s.steiner = !0), l.push(m(s));
        for (l.sort(h), i = 0; i < l.length; i++) n = p(l[i], n);
        return n
    }(t, e, v, n)), t.length > 80 * n) {

    o = s = t[0], i = l = t[1];
    for (var b = n; b < g; b  +=  n)(c = t[b]) < o  &&  (o = c), (u = t[b + 1]) < i  &&  (i = u), c > s  &&  (s = c), u > l  &&  (l = u);
    d = 0  ! ==   (d = Math.max(s - o, l - i)) ? 32767 / d : 0
}
return a(v, y, n, o, i, d, 0), y
}

function r(t, e, n, o, r) {

    var i, a;
    if (r   == =  _(t, e, n, o) > 0)
    for (i = e; i < n; i  +=  o) a = D(i, t[i], t[i + 1], a);
    else
    for (i = n - o; i  >=  e; i  -=  o) a = D(i, t[i], t[i + 1], a);
    return a  &&  b(a, a.next)  &&  (k(a), a = a.next), a
}

function i(t, e) {

    if (!t) return t;
    e  ||  (e = t);
    var n, o = t;
    do {

        if (n = !1, o.steiner  ||  !b(o, o.next)  &&  0  ! ==   y(o.prev, o, o.next)) o = o.next;
        else {

            if (k(o), (o = e = o.prev)   == =  o.next) break;
            n = !0
        }
} while (n  ||  o  ! ==   e);
return e
}

function a(t, e, n, o, r, h, p) {

    if (t) {

        !p  &&  h  &&  function(t, e, n, o) {

            var r = t;
            do {

                0   == =  r.z  &&  (r.z = f(r.x, r.y, e, n, o)), r.prevZ = r.prev, r.nextZ = r.next, r = r.next
            } while (r  ! ==   t);
        r.prevZ.nextZ = null, r.prevZ = null,
        function(t) {

            var e, n, o, r, i, a, s, l, c = 1;
            do {

                for (n = t, t = null, i = null, a = 0; n;) {

                    for (a++, o = n, s = 0, e = 0; e < c  &&  (s++, o = o.nextZ); e++);
                    for (l = c; s > 0  ||  l > 0  &&  o;) 0  ! ==   s  &&  (0   == =  l  ||  !o  ||  n.z  <=  o.z) ? (r = n, n = n.nextZ, s--) : (r = o, o = o.nextZ, l--), i ? i.nextZ = r : t = r, r.prevZ = i, i = r;
                    n = o
                }
            i.nextZ = null, c  *=  2
        } while (a > 1)
}(r)
}(t, o, r, h);
for (var d, m, g = t; t.prev  ! ==   t.next;)
if (d = t.prev, m = t.next, h ? l(t, o, r, h) : s(t)) e.push(d.i / n | 0), e.push(t.i / n | 0), e.push(m.i / n | 0), k(t), t = m.next, g = m.next;
else if ((t = m)   == =  g) {

    p ? 1   == =  p ? a(t = c(i(t), e, n), e, n, o, r, h, 2) : 2   == =  p  &&  u(t, e, n, o, r, h) : a(i(t), e, n, o, r, h, 1);
    break
}
}
}

function s(t) {

    var e = t.prev,
    n = t,
    o = t.next;
    if (y(e, n, o)  >=  0) return !1;
    for (var r = e.x, i = n.x, a = o.x, s = e.y, l = n.y, c = o.y, u = r < i ? r < a ? r : a : i < a ? i : a, h = s < l ? s < c ? s : c : l < c ? l : c, p = r > i ? r > a ? r : a : i > a ? i : a, d = s > l ? s > c ? s : c : l > c ? l : c, f = o.next; f  ! ==   e;) {

        if (f.x  >=  u  &&  f.x  <=  p  &&  f.y  >=  h  &&  f.y  <=  d  &&  g(r, s, i, l, a, c, f.x, f.y)  &&  y(f.prev, f, f.next)  >=  0) return !1;
        f = f.next
    }
return !0
}

function l(t, e, n, o) {

    var r = t.prev,
    i = t,
    a = t.next;
    if (y(r, i, a)  >=  0) return !1;
    for (var s = r.x, l = i.x, c = a.x, u = r.y, h = i.y, p = a.y, d = s < l ? s < c ? s : c : l < c ? l : c, m = u < h ? u < p ? u : p : h < p ? h : p, v = s > l ? s > c ? s : c : l > c ? l : c, b = u > h ? u > p ? u : p : h > p ? h : p, x = f(d, m, e, n, o), w = f(v, b, e, n, o), P = t.prevZ, E = t.nextZ; P  &&  P.z  >=  x  &&  E  &&  E.z  <=  w;) {

        if (P.x  >=  d  &&  P.x  <=  v  &&  P.y  >=  m  &&  P.y  <=  b  &&  P  ! ==   r  &&  P  ! ==   a  &&  g(s, u, l, h, c, p, P.x, P.y)  &&  y(P.prev, P, P.next)  >=  0) return !1;
        if (P = P.prevZ, E.x  >=  d  &&  E.x  <=  v  &&  E.y  >=  m  &&  E.y  <=  b  &&  E  ! ==   r  &&  E  ! ==   a  &&  g(s, u, l, h, c, p, E.x, E.y)  &&  y(E.prev, E, E.next)  >=  0) return !1;
        E = E.nextZ
    }
for (; P  &&  P.z  >=  x;) {

    if (P.x  >=  d  &&  P.x  <=  v  &&  P.y  >=  m  &&  P.y  <=  b  &&  P  ! ==   r  &&  P  ! ==   a  &&  g(s, u, l, h, c, p, P.x, P.y)  &&  y(P.prev, P, P.next)  >=  0) return !1;
    P = P.prevZ
}
for (; E  &&  E.z  <=  w;) {

    if (E.x  >=  d  &&  E.x  <=  v  &&  E.y  >=  m  &&  E.y  <=  b  &&  E  ! ==   r  &&  E  ! ==   a  &&  g(s, u, l, h, c, p, E.x, E.y)  &&  y(E.prev, E, E.next)  >=  0) return !1;
    E = E.nextZ
}
return !0
}

function c(t, e, n) {

    var o = t;
    do {

        var r = o.prev,
        a = o.next.next;
        !b(r, a)  &&  x(r, o, o.next, a)  &&  E(r, a)  &&  E(a, r)  &&  (e.push(r.i / n | 0), e.push(o.i / n | 0), e.push(a.i / n | 0), k(o), k(o.next), o = t = a), o = o.next
    } while (o  ! ==   t);
return i(o)
}

function u(t, e, n, o, r, s) {

    var l = t;
    do {

        for (var c = l.next.next; c  ! ==   l.prev;) {

            if (l.i  ! ==   c.i  &&  v(l, c)) {

                var u = S(l, c);
                return l = i(l, l.next), u = i(u, u.next), a(l, e, n, o, r, s, 0), void a(u, e, n, o, r, s, 0)
            }
        c = c.next
    }
l = l.next
} while (l  ! ==   t)
}

function h(t, e) {

    return t.x - e.x
}

function p(t, e) {

    // Class: n
var n = function(t, e) {

        var n, o = e,
        r = t.x,
        i = t.y,
        a = -1 / 0;
        do {

            if (i  <=  o.y  &&  i  >=  o.next.y  &&  o.next.y  ! ==   o.y) {

                var s = o.x + (i - o.y) * (o.next.x - o.x) / (o.next.y - o.y);
                if (s  <=  r  &&  s > a  &&  (a = s, n = o.x < o.next.x ? o : o.next, s   == =  r)) return n
            }
        o = o.next
    } while (o  ! ==   e);
if (!n) return null;
var l, c = n,
u = n.x,
h = n.y,
p = 1 / 0;
o = n;
do {

    r  >=  o.x  &&  o.x  >=  u  &&  r  ! ==   o.x  &&  g(i < h ? r : a, i, u, h, i < h ? a : r, i, o.x, o.y)  &&  (l = Math.abs(i - o.y) / (r - o.x), E(o, t)  &&  (l < p  ||  l   == =  p  &&  (o.x > n.x  ||  o.x   == =  n.x  &&  d(n, o)))  &&  (n = o, p = l)), o = o.next
} while (o  ! ==   c);
return n
}(t, e);
if (!n) return e;
var o = S(n, t);
return i(o, o.next), i(n, n.next)
}

function d(t, e) {

    return y(t.prev, t, e.prev) < 0  &&  y(e.next, t, t.next) < 0
}

function f(t, e, n, o, r) {

    return (t = 1431655765 & ((t = 858993459 & ((t = 252645135 & ((t = 16711935 & ((t = (t - n) * r | 0) | t << 8)) | t << 4)) | t << 2)) | t << 1)) | (e = 1431655765 & ((e = 858993459 & ((e = 252645135 & ((e = 16711935 & ((e = (e - o) * r | 0) | e << 8)) | e << 4)) | e << 2)) | e << 1)) << 1
}

function m(t) {

    var e = t,
    n = t;
    do {

        (e.x < n.x  ||  e.x   == =  n.x  &&  e.y < n.y)  &&  (n = e), e = e.next
    } while (e  ! ==   t);
return n
}

function g(t, e, n, o, r, i, a, s) {

    return (r - a) * (e - s)  >=  (t - a) * (i - s)  &&  (t - a) * (o - s)  >=  (n - a) * (e - s)  &&  (n - a) * (i - s)  >=  (r - a) * (o - s)
}

function v(t, e) {

    return t.next.i  ! ==   e.i  &&  t.prev.i  ! ==   e.i  &&  ! function(t, e) {

        var n = t;
        do {

            if (n.i  ! ==   t.i  &&  n.next.i  ! ==   t.i  &&  n.i  ! ==   e.i  &&  n.next.i  ! ==   e.i  &&  x(n, n.next, t, e)) return !0;
            n = n.next
        } while (n  ! ==   t);
    return !1
}(t, e)  &&  (E(t, e)  &&  E(e, t)  &&  function(t, e) {

var n = t,
o = !1,
r = (t.x + e.x) / 2,
i = (t.y + e.y) / 2;
do {

    n.y > i  !=  n.next.y > i  &&  n.next.y  ! ==   n.y  &&  r < (n.next.x - n.x) * (i - n.y) / (n.next.y - n.y) + n.x  &&  (o = !o), n = n.next
} while (n  ! ==   t);
return o
}(t, e)  &&  (y(t.prev, t, e.prev)  ||  y(t, e.prev, e))  ||  b(t, e)  &&  y(t.prev, t, t.next) > 0  &&  y(e.prev, e, e.next) > 0)
}

function y(t, e, n) {

    return (e.y - t.y) * (n.x - e.x) - (e.x - t.x) * (n.y - e.y)
}

function b(t, e) {

    return t.x   == =  e.x  &&  t.y   == =  e.y
}

function x(t, e, n, o) {

    var r = P(y(t, e, n)),
    i = P(y(t, e, o)),
    a = P(y(n, o, t)),
    s = P(y(n, o, e));
    return r  ! ==   i  &&  a  ! ==   s  ||  !(0  ! ==   r  ||  !w(t, n, e))  ||  !(0  ! ==   i  ||  !w(t, o, e))  ||  !(0  ! ==   a  ||  !w(n, t, o))  ||  !(0  ! ==   s  ||  !w(n, e, o))
}

function w(t, e, n) {

    return e.x  <=  Math.max(t.x, n.x)  &&  e.x  >=  Math.min(t.x, n.x)  &&  e.y  <=  Math.max(t.y, n.y)  &&  e.y  >=  Math.min(t.y, n.y)
}

function P(t) {

    return t > 0 ? 1 : t < 0 ? -1 : 0
}

function E(t, e) {

    return y(t.prev, t, t.next) < 0 ? y(t, e, t.next)  >=  0  &&  y(t, t.prev, e)  >=  0 : y(t, e, t.prev) < 0  ||  y(t, t.next, e) < 0
}

function S(t, e) {

    var n = new M(t.i, t.x, t.y),
    o = new M(e.i, e.x, e.y),
    r = t.next,
    i = e.prev;
    return t.next = e, e.prev = t, n.next = r, r.prev = n, o.next = n, n.prev = o, i.next = o, o.prev = i, o
}

function D(t, e, n, o) {

    var r = new M(t, e, n);
    return o ? (r.next = o.next, r.prev = o, o.next.prev = r, o.next = r) : (r.prev = r, r.next = r), r
}

function k(t) {

    t.next.prev = t.prev, t.prev.next = t.next, t.prevZ  &&  (t.prevZ.nextZ = t.nextZ), t.nextZ  &&  (t.nextZ.prevZ = t.prevZ)
}

function M(t, e, n) {

    this.i = t, this.x = e, this.y = n, this.prev = null, this.next = null, this.z = 0, this.prevZ = null, this.nextZ = null, this.steiner = !1
}

function _(t, e, n, o) {

    for (var r = 0, i = e, a = n - o; i < n; i  +=  o) r  +=  (t[a] - t[i]) * (t[i + 1] + t[a + 1]), a = i;
    return r
}
t.exports = o, t.exports.default = o, o.deviation = function(t, e, n, o) {

    var r = e  &&  e.length,
    i = r ? e[0] * n : t.length,
    a = Math.abs(_(t, 0, i, n));
    if (r)
    for (var s = 0, l = e.length; s < l; s++) {

        var c = e[s] * n,
        u = s < l - 1 ? e[s + 1] * n : t.length;
        a  -=  Math.abs(_(t, c, u, n))
    }
var h = 0;
for (s = 0; s < o.length; s  +=  3) {

    var p = o[s] * n,
    d = o[s + 1] * n,
    f = o[s + 2] * n;
    h  +=  Math.abs((t[p] - t[f]) * (t[d + 1] - t[p + 1]) - (t[p] - t[d]) * (t[f + 1] - t[p + 1]))
}
return 0   == =  a  &&  0   == =  h ? 0 : Math.abs((h - a) / a)
}, o.flatten = function(t) {

for (var e = t[0][0].length, n = {

    vertices: [],
    holes: [],
    dimensions: e
}, o = 0, r = 0; r < t.length; r++) {

for (var i = 0; i < t[r].length; i++)
for (var a = 0; a < e; a++) n.vertices.push(t[r][i][a]);
r > 0  &&  (o  +=  t[r - 1].length, n.holes.push(o))
}
return n
}
}, function(t, e, n) {

"use strict";
var o = n(12),
r = n(0),
i = n(34),
a = (n(2), n(17)),
s = n(10),
l = n(8),
c = n(33),
u = n(31),
h = n(37),
p = {
};
t.exports = p, p.getSweptProfilePath = function(t, e, n, o, r) {

    for (var i = !(arguments.length > 5  &&  void 0  ! ==   arguments[5])  ||  arguments[5], a = t.getPolyPathes(), s = void 0, l = "sweep_profile" + e, c = 0; c < a.length; ++c) {

        var u = a[c];
        if (u.customData.userDefinedId  &&  u.customData.userDefinedId.includes(l)) {

            s = u;
            break
        }
}
if (!s) return [];
var h = s.get3DPath();
if (r) return i ? h[0] : h[1];
if (2  ==  n.length) {

    var p = h[0],
    d = p[0].distanceTo(n[0]),
    f = p[1].distanceTo(n[0]);
    return o ? d > f ? [p[0], p[3]] : [p[1], p[2]] : d < f ? [p[0], p[3]] : [p[1], p[2]]
}
var m = h[0];
m.pop();
var g = 1 / 0,
v = 1 / 0;
return n.forEach((function(t) {

    var e = m[0].distanceTo(t);
    e < g  &&  (g = e);
    var n = m[m.length - 1].distanceTo(t);
    n < v  &&  (v = n)
})), o ? g > v ? m.slice(0, m.length / 2) : m.slice(m.length / 2) : g < v ? m.slice(0, m.length / 2) : m.slice(m.length / 2)
}, p.generateLightSlot = function(t, e, n, d, f) {

var m = arguments.length > 5  &&  void 0  ! ==   arguments[5] ? arguments[5] : void 0,
g = arguments.length > 6  &&  void 0  ! ==   arguments[6] ? arguments[6] : void 0;
if (e  &&  t) {

    var v = [];
    if (e.forEach((function(e) {

        var n = t.verticeMap.contains(new THREE.Vector3(e.x, e.y, e.z));
        void 0  ! ==   n  &&  v.push(n)
    })), v.length  ==  e.length) {

    var y = new h(m);
    t.addChildDocument(y);
    var b = t.getSegmentSubPath(v),
    x = void 0,
    w = 0,
    P = 1,
    E = e.length - 1;
    if (d  &&  d.length  &&  E   == =  d.length()) x = (new THREE.Vector3).addVectors(e[0], e[1]).multiplyScalar(.5), w = 0, P = 1;
    else
    for (var S = 0; S < v.length - 1; ++S)
    if (!d  ||  !d.get(v[S], v[S + 1])) {

        x = (new THREE.Vector3).addVectors(e[S], e[S + 1]).multiplyScalar(.5), w = S, P = S + 1;
        break
    } var D = void 0;
if (v.length  >=  2  &&  b  &&  1   == =  b.length) {

    var k = b[0];
    D = k.polyPath;
    for (var M = t.getSegmentSubPath([v[w], v[P]]), C = 0; C < M.length; ++C) {

        var I = M[C];
        if (!I.polyPath.isTheSamePath(k.polyPath, t)  &&  I.polyPath.length > 0  &&  I.polyPath.get(0).containSegments([v[w], v[P]])) {

            D = I.polyPath;
            break
        }
}
}
if (D) {

    var N = D.targetNormal.clone().normalize(),
    T = x.clone(),
    R = 1 / a.SCALE_FACTOR * 100,
    L = function(t, e) {

        var n = [T, e],
        o = r.projection2DPaths(t.plane, [n]),
        i = t.get3DPath(),
        s = r.projection2DPaths(t.plane, i);
        return r.pathContainsPath(s, o, a.SCALE_FACTOR)
    };
if (!D.isTheSamePath(b[0].polyPath, t)) {

    var O = b[0],
    A = x.clone().add(N.clone().multiplyScalar(R));
    L(O.polyPath, A)  &&  N.negate()
}
var z = e[P].clone().sub(e[w]).normalize().clone().cross(N);
L(D, x.clone().add(z.clone().multiplyScalar(R)))  ||  z.negate();
var B = new THREE.Ray(new THREE.Vector3, N),
F = new THREE.Ray(new THREE.Vector3, z),
V = [];
n.forEach((function(t) {

    V.push(B.at(t.x).clone().add(F.at(t.y)).add(x))
}));
var j = o.createFrom3DPath(t, [V], {
}, N),
H = y.addFaceData(j, s.AddFaceOperationEnum.none, {

    noSimplify: !0
}),
U = H.faceContainsPath3d([V]),
G = void 0;
U  &&  (G = H.get(U.pathIndex)), G  &&  (new i).sweepAPI(V, G, t, {

    pathsSet: {

        pointsSet: [e],
        indicesSet: [v],
        smoothMaps: [d],
        userDefinedIds: m ? [m] : void 0
    },
targetDocument: y
});
var W = n.map((function(t) {

    return new THREE.Vector3(100 * t.x, 100 * t.y, 100 * t.z)
}));
y.customData = {

    width: 15,
    height: 8,
    flip: !0,
    hasLightBand: !0,
    profile2D: W,
    isLightSlot: !0,
    lightBandPosIndex: 4,
    isGenerateCeilingLightSlot: !0
}, y.selectedPathData = {

pointsSet: [e],
indicesSet: [v],
smoothMaps: [d]
},
function(t, e, n, o) {

    var r = i.isPathClosed(n),
    a = (new i, p.getSweptProfilePath(t, 4, n, !0, r, !1)),
    s = l.getPathIndices(t, a);
    if (s  &&  !(s.length < 2)) {

        r  &&  s[0]  !=  s[s.length - 1]  &&  s.push(s[0]);
        var u = c.getSelectedPaths(s);
        c.createLightBand(void 0, t, u, !1, !1)
    }
}(y, 0, e), f  &&  function(t, e, n, o, r) {

if (t) {

    var a = i.isPathClosed(n),
    s = (new i, p.getSweptProfilePath(t, 0, n, !0, a, !1)),
    c = l.getPathIndices(t, s);
    if (!c  ||  c.length < 2) return;
    a  &&  c[0]  !=  c[c.length - 1]  &&  c.push(c[0]);
    var h = _.clone(r.data);
    h.profileWidth = h.profileSizeX, h.profileHeight = h.profileSizeY, r.materialData  &&  (r.textureUrl  ||  r.textureURI ? r.materialData.textureUrl = r.textureUrl  ||  r.textureURI : r.materialData.textureUrl = r.materialData.textureUrl  ||  r.materialData.textureURI), r.materialData  &&  (r.normalTextureUrl  ||  r.normalTexture ? r.materialData.normalTextureUrl = r.normalTextureUrl  ||  r.normalTexture : r.materialData.normalTextureUrl = r.materialData.normalTextureUrl  ||  r.materialData.normalTexture);
    var d = null  ==  r.flip  ||  r.flip,
    f = null  !=  r.flipNormal  &&  r.flipNormal;
    null  ==  r.keepProfileCordinate  &&  (r.keepProfileCordinate = !0), null  ==  r.considerYRayNegate  &&  (r.considerYRayNegate = !0), h.keepProfileCordinate = r.keepProfileCordinate, h.considerYRayNegate = r.considerYRayNegate, h.yRayAsNormalDirection = r.yRayAsNormalDirection, null  !=  r.flipHorizontal  &&  (h.flipHorizontal = r.flipHorizontal);
    var v = void 0;
    (m  ||  g)  &&  (v = new u(g ? "molding<" + g + ">" : "molding<" + m + ">"), t.addChildDocument(v), v.customData.userDefinedId = g), l.createMolding(t, v, c, c, r.materialData, h, d, f)
}
}(y, 0, e, 0, f)
}
}
}
}
}, function(t, e, n) {

"use strict";
var o = n(42),
r = n(117),
i = n(0),
a = n(12),
s = n(51),
l = n(7),
c = n(2),
u = n(18),
h = n(16),
p = function(t) {

    function e(n) {

        ! function(t, e) {

            if (!(t instanceof e)) throw new TypeError("Cannot call a class as a function")
        }(this, e);
    // Class: o
var o = function(t, e) {

        if (!t) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
        return !e  ||  "object"  !=  typeof e  &&  "function"  !=  typeof e ? t : e
    }(this, t.call(this, n));
return o.textString = "", o.position = new THREE.Vector3, o.textXRay = new THREE.Vector3, o.textPlane = void 0, o.textWidth = 0, o.textHeight = 30, o.textThickness = 10, o.textWordSpace = 5, o.textSpace = 12, o.xScale = -1, o.yScale = -1, o.zScale = 1, o.textFont = "ph-r", o.boundingPoints = {

    boundLeftTop: new THREE.Vector3,
    boundLeftBottom: new THREE.Vector3,
    boundRightTop: new THREE.Vector3,
    boundRightBottom: new THREE.Vector3
}, o.setFastCompute(!0), o
}
return function(t, e) {

    if ("function"  !=  typeof e  &&  null  ! ==   e) throw new TypeError("Super expression must either be null or a function, not " + typeof e);
    t.prototype = Object.create(e  &&  e.prototype, {

        constructor: {

            value: t,
            enumerable: !1,
            writable: !0,
            configurable: !0
        }
}), e  &&  (Object.setPrototypeOf ? Object.setPrototypeOf(t, e) : t.__proto__ = e)
}(e, t), e.prototype.isTextDocument = function() {

return !0
}, e.prototype.isDefaultSettings = function() {

return Math.abs(this.textThickness - 10) < c.global.EQUAL_TOLERANCE  &&  Math.abs(this.textWordSpace - 5) < c.global.EQUAL_TOLERANCE  &&  Math.abs(this.textSpace - 12) < c.global.EQUAL_TOLERANCE  &&  Math.abs(this.textHeight - 30) < c.global.EQUAL_TOLERANCE
}, e.prototype.restoreAsDefaultSettings = function() {

var t = 12 / this.textSpace,
e = 30 / this.textHeight,
n = 10 / this.textThickness,
o = new THREE.Vector3(0, 0, 1),
r = new THREE.Vector3(0, 1, 0),
i = new THREE.Vector3(0, 0, 0),
a = this.textPlane.normal.clone(),
s = this.textPlane.normal.clone().cross(this.textXRay),
l = this.boundingPoints.boundLeftBottom.clone().add(this.boundingPoints.boundRightTop).multiplyScalar(.5),
c = u.getTranformMatrix([s, a, l], [r, o, i]),
h = (new THREE.Matrix4).getInverse(c),
p = (new THREE.Matrix4).compose(new THREE.Vector3, new THREE.Quaternion, new THREE.Vector3(t, e, n)),
d = (new THREE.Matrix4).multiplyMatrices(p, c),
f = (new THREE.Matrix4).multiplyMatrices(h, d);
this.applyMatrix(f)
}, e.prototype.setTextPlane = function(t, e, n) {

if (t  &&  e  &&  (this.textPlane = e.clone(), this.textXRay = n  ||  e.xRay, this.textXRay)) {

    var o = t.position.clone().sub(this.position).normalize();
    this.textPlane.normal.dot(o) < 0  &&  this.textPlane.normal.negate(), this.textXRay = this.textXRay.clone();
    var r = this.textPlane.normal.clone().cross(this.textXRay);
    o = t.up.clone().normalize(), r.dot(o) < 0  &&  this.textXRay.negate(), this.textPlane.xRay = this.textXRay
}
}, e.prototype.setTextPosition = function(t) {

this.position = t.clone()
}, e.prototype._getTextBoundingBox2D = function(t) {

var e = new THREE.Box2;
return t.forEach((function(t) {

    var n = [t.path];
    (n = n.concat(t.holes)).forEach((function(t) {

        t.forEach((function(t) {

            e.expandByPoint(t)
        }))
}))
})), e
}, e.prototype._getTextPathBoundingBox3D = function(t) {

var e = new THREE.Box3;
return t.forEach((function(t) {

    t.forEach((function(t) {

        t.forEach((function(t) {

            e.expandByPoint(t)
        }))
}))
})), e
}, e.prototype._getTextSVGPathInfo = function(t) {

if (t[this.textFont]) return r.svgToPaths2d(this.textFont + ":" + t.textString, t[this.textFont])
}, e.prototype._transformSubText = function(t, e) {

if (e  !=  t.customData.textOffset) {

    var n = this.textXRay.clone().normalize().multiplyScalar(e - t.customData.textOffset),
    o = (new THREE.Matrix4).makeTranslation(n.x, n.y, n.z);
    t.vertices.forEach((function(t) {

        t.applyMatrix4(o)
    })), t.rebuildVertexMap(), t.customData.textOffset = e, t.getPolyPathes().forEach((function(t) {

    t.needsRendering = !0
}))
}
}, e.prototype.getAllSnapPoints = function() {

var t = [];
return Object.values(this.children).forEach((function(e) {

    var n = e.getPolyPathes(),
    o = [];
    n.forEach((function(t) {

        if (!t.isSmoothFace()) {

            var e = _.flatten(t.getIndices()),
            n = t.getSmoothIndices(),
            r = [];
            n.forEach((function(t) {

                var e = t.data;
                r = r.concat(e)
            })), e.forEach((function(t) {

            r.includes(t)  ||  o.push(t)
        }))
}
})), (o = new Set(o)).forEach((function(n) {

t.push(e.vertices[n])
}))
})), t
}, e.prototype.applyMatrix = function(e) {

var n = this.boundingPoints.boundLeftBottom.clone(),
o = this.boundingPoints.boundLeftTop.clone(),
r = this.boundingPoints.boundRightBottom.clone(),
i = (this.boundingPoints.boundRightTop.clone(), this.boundingPoints.boundRightTop.clone().add(this.boundingPoints.boundLeftBottom).multiplyScalar(.5)),
a = i.clone().add(this.textPlane.normal.clone().normalize().multiplyScalar(this.textThickness));
this.boundingPoints.boundLeftBottom.applyMatrix4(e), this.boundingPoints.boundLeftTop.applyMatrix4(e), this.boundingPoints.boundRightBottom.applyMatrix4(e), this.boundingPoints.boundRightTop.applyMatrix4(e);
var s = this.boundingPoints.boundRightTop.clone().add(this.boundingPoints.boundLeftBottom).multiplyScalar(.5),
l = a.clone().applyMatrix4(e),
c = this.boundingPoints.boundLeftBottom.distanceTo(this.boundingPoints.boundRightBottom) / n.distanceTo(r),
u = this.boundingPoints.boundLeftBottom.distanceTo(this.boundingPoints.boundLeftTop) / n.distanceTo(o),
h = s.distanceTo(l) / i.distanceTo(a),
p = this.textWidth * c,
d = this.textHeight * u,
f = this.textThickness * h;
this.textWordSpace  *=  c, this.textSpace  *=  c, -1  ! ==   this.xScale  &&  (this.xScale  *=  c), this.textWidth = p, Object.values(this.children).forEach((function(t) {

    t.customData.textWidth  *=  c, t.customData.textOffset  *=  c, t.customData.initialTextOffset = t.customData.textOffset
})), -1  ! ==   this.yScale  &&  (this.yScale  *=  u), this.textHeight = d, this.textThickness = f, this.textXRay = this.boundingPoints.boundRightBottom.clone().sub(this.boundingPoints.boundLeftBottom).normalize(), this.textPlane.xRay = this.textXRay, this.textPlane.normal = l.clone().sub(s).normalize(), this.position = this.boundingPoints.boundLeftBottom.clone().add(this.boundingPoints.boundLeftTop).multiplyScalar(.5), t.prototype.applyMatrix.call(this, e)
}, e.prototype.getGraphicsData = function(e, n, o) {

var r = t.prototype.getGraphicsData.call(this, this, e, n, o);
return e  &&  (r.faces.forEach((function(t) {

    t  &&  t.sketchModelData  &&  t.sketchModelData.type  ! ==   h.MeshType.Molding  &&  t.sketchModelData.type  ! ==   h.MeshType.Lightband  &&  t.sketchModelData.type  ! ==   h.MeshType.LightSlot  &&  (t.sketchModelData.type = h.MeshType.Text)
})), r.edges.forEach(function(t) {

t  &&  t.sketchModelData  &&  t.sketchModelData.type  ! ==   h.MeshType.Molding  &&  t.sketchModelData.type  ! ==   h.MeshType.Lightband  &&  t.sketchModelData.type  ! ==   h.MeshType.LightSlot  &&  (t.sketchModelData.type = h.MeshType.Text)
}.bind(this))), r
}, e.prototype.updateText = function(t, e) {

var n = this;
if (this.textPlane  &&  this.parent  &&  this.textXRay) {

    this.textFont = e;
    var r = "",
    l = void 0,
    c = Object.values(this.children);
    if (-1   == =  this.yScale  ||  -1   == =  this.xScale) {

        for (var u = 0, h = 0; h < t.length; ++h) {

            var p = t[h];
            if (" "  ! ==   p.textString) {

                var d = this._getTextSVGPathInfo(p),
                f = this._getTextBoundingBox2D(d.shapePaths),
                m = Math.abs(f.max.y - f.min.y);
                u = Math.max(u, m)
            }
    }
this.yScale = this.textHeight / u, this.xScale = this.yScale
}
for (var g = [], v = 0, y = this.textPlane.normal.clone().cross(this.textXRay), b = function(e) {

    var u = t[e];
    if (r  +=  u.textString, " "   == =  u.textString) return v  +=  n.textSpace, "continue";
    for (var h = void 0, p = 0; p < c.length; ++p) {

        var d = c[p];
        if (d.customData.textString   == =  u.textString  &&  d.customData.textFont   == =  n.textFont  &&  !g.includes(d.docId)) {

            g.push(d.docId), h = d;
            break
        }
}
if (v  +=  0   == =  e ? 0 : n.textWordSpace, h) return n._transformSubText(h, v), v  +=  h.customData.textWidth, l  ||  (l = new THREE.Vector2(h.customData.boundCenter2d.x, h.customData.boundCenter2d.y).applyMatrix3((new THREE.Matrix3).scale(n.xScale, n.yScale))), "continue";
var f = n._getTextSVGPathInfo(u),
m = [];
if (f  &&  f.shapePaths) {

    var b = [],
    x = new THREE.Box2,
    P = new THREE.Box2;
    f.shapePaths.forEach((function(t) {

        var e = [t.path];
        e = e.concat(t.holes);
        var o = (new THREE.Matrix3).scale(n.xScale, n.yScale),
        r = new THREE.Box2;
        e = e.map((function(t) {

            return t.map((function(t) {

                P.expandByPoint(t);
                var e = new THREE.Vector2(t.x, t.y).applyMatrix3(o);
                return r.expandByPoint(e), e
            }))
    })), x.union(r);
var a = i.projection3DPaths(n.textPlane, e);
m.push(a);
var s = [];
if (t.smoothPath  &&  t.smoothPath.length > 0) {

    var l = t.smoothPath.map((function(t) {

        return t.map((function(t) {

            return new THREE.Vector2(t.x, t.y).applyMatrix3(o)
        }))
}));
s = i.projection3DPaths(n.textPlane, l)
}
b = b.concat(s)
}));
var E = n._getTextPathBoundingBox3D(m),
S = Math.abs(x.max.x - x.min.x);
l  ||  (l = x.center());
var D = y.clone().normalize().multiplyScalar(x.center().y - l.y),
k = n.position.clone().add(n.textXRay.clone().normalize().multiplyScalar(v + S / 2)).add(D).clone().sub(E.center()),
M = new o;
n.addChildDocument(M), M.setFastCompute(!0), m.forEach((function(t) {

    t.forEach((function(t) {

        return t.forEach((function(t) {

            t.add(k)
        }))
}));
var e = a.createFrom3DPath(n.parent, t, {
}, n.textPlane.normal);
M.addFaceData(e)
})), E.translate(k), b.forEach((function(t) {

t.forEach((function(t) {

    t.add(k)
}))
}));
var _ = i.createSmoothMapFromPath3ds(M, b),
C = M.getPolyPathes();
C.forEach((function(t) {

    t.markSmoothSegmentWithMap(_)
})), M.customData.textString = u.textString, M.customData.textFont = n.textFont, M.customData.textWidth = S, M.customData.textOffset = v, M.customData.initialTextOffset = v, M.customData.boundCenter2d = {

x: P.center().x,
y: P.center().y
}, (w = new s(M)).selectedPaths = C, w.doExtrusionWithValue(n.textThickness), v  +=  M.customData.textWidth
}
}, x = 0; x < t.length; ++x) {

var w;
b(x)
}
this.textWidth = v;
var P = this.position.clone(),
E = P.clone().add(y.clone().normalize().multiplyScalar(this.textHeight / 2)),
S = P.clone().add(y.clone().negate().normalize().multiplyScalar(this.textHeight / 2)),
D = E.clone().add(this.textXRay.clone().normalize().multiplyScalar(this.textWidth)),
k = S.clone().add(this.textXRay.clone().normalize().multiplyScalar(this.textWidth));
this.boundingPoints = {

    boundLeftTop: E,
    boundLeftBottom: S,
    boundRightTop: D,
    boundRightBottom: k
}, this.textString = r, c.filter((function(t) {

return !g.includes(t.docId)
})).forEach((function(t) {

n.removeChildDocument(t.docId), n.needsRendering = !0
}))
}
}, e.prototype.fromJSON = function(n, o) {

e.migrate(n, o), this.textString = n.textString, this.textWidth = n.textWidth, this.textHeight = n.textHeight, this.textSpace = n.textSpace, this.textWordSpace = n.textWordSpace, this.textThickness = n.textThickness, this.textFont = n.textFont, this.position = (new THREE.Vector3).copy(n.position), this.textXRay = (new THREE.Vector3).copy(n.textXRay);
var r = (new THREE.Vector3).copy(n.textPlane.normal);
this.textPlane = (new THREE.Plane).setFromNormalAndCoplanarPoint(r, this.position), this.textPlane.xRay = this.textXRay, this.boundingPoints.boundLeftTop = (new THREE.Vector3).copy(n.boundingPoints.boundLeftTop), this.boundingPoints.boundLeftBottom = (new THREE.Vector3).copy(n.boundingPoints.boundLeftBottom), this.boundingPoints.boundRightTop = (new THREE.Vector3).copy(n.boundingPoints.boundRightTop), this.boundingPoints.boundRightBottom = (new THREE.Vector3).copy(n.boundingPoints.boundRightBottom), this.xScale = n.xScale, this.yScale = n.yScale, this.zScale = n.zScale, t.prototype.fromJSON.call(this, n, o)
}, e.prototype.toJSON = function(n) {

var o = t.prototype.toJSON.call(this, n);
return o.HswTextDocumentVersion = e.HswTextDocumentVersion, o.Class = e.Class, o.textString = this.textString, o.position = {

    x: this.position.x,
    y: this.position.y,
    z: this.position.z
}, o.textXRay = {

x: this.textXRay.x,
y: this.textXRay.y,
z: this.textXRay.z
}, o.textPlane = {

normal: {

    x: this.textPlane.normal.x,
    y: this.textPlane.normal.y,
    z: this.textPlane.normal.z
}
}, o.boundingPoints = {
}, o.boundingPoints.boundLeftTop = {

x: this.boundingPoints.boundLeftTop.x,
y: this.boundingPoints.boundLeftTop.y,
z: this.boundingPoints.boundLeftTop.z
}, o.boundingPoints.boundLeftBottom = {

x: this.boundingPoints.boundLeftBottom.x,
y: this.boundingPoints.boundLeftBottom.y,
z: this.boundingPoints.boundLeftBottom.z
}, o.boundingPoints.boundRightTop = {

x: this.boundingPoints.boundRightTop.x,
y: this.boundingPoints.boundRightTop.y,
z: this.boundingPoints.boundRightTop.z
}, o.boundingPoints.boundRightBottom = {

x: this.boundingPoints.boundRightBottom.x,
y: this.boundingPoints.boundRightBottom.y,
z: this.boundingPoints.boundRightBottom.z
}, o.textWidth = this.textWidth, o.textHeight = this.textHeight, o.textSpace = this.textSpace, o.textWordSpace = this.textWordSpace, o.textThickness = this.textThickness, o.textFont = this.textFont, o.xScale = this.xScale, o.yScale = this.yScale, o.zScale = this.zScale, o.offsetDelta = "", o
}, e
}(o);
p.Class = "HswTextDocument", p.HswTextDocumentVersion = "0.1", p.migrate = function(t, e) {

    o.migrate(t, e), t.HswTextDocumentVersion = "0.1"
}, l.registerModel(p.Class, p), t.exports = p
}, function(t, e, n) {

"use strict";
var o = n(1),
r = n(0),
i = n(4),
a = {
};
t.exports = a, a.cachedSVGPath2d = {
}, a.isDigital = function(t) {

return t  >=  "0"  &&  t  <=  "9"
}, a.isAlpha = function(t) {

return !(!a.isUpperAlpha(t)  &&  !a.isLowerAlpha(t))
}, a.isUpperAlpha = function(t) {

return t  >=  "A"  &&  t  <=  "Z"
}, a.isLowerAlpha = function(t) {

return t  >=  "a"  &&  t  <=  "z"
}, a.isNumber = function(t) {

return "number"  ==  typeof t  &&  !Object.is(t, NaN)
}, a.preparePath = function(t) {

return t.map((function(t) {

    return {

        X: t.X  ||  t.x,
        Y: t.Y  ||  t.y
    }
}))
}, a.doSymmetry = function(t, e) {

if (!t  ||  t.length < 2  ||  !e  ||  e.length < 2) return t;
var n = new THREE.Vector2(t[0] - e[0], t[1] - e[1]);
if (!a.isNumber(n.x)  ||  !a.isNumber(n.y)) return t;
var o = n.length();
return n.normalize(), n.multiplyScalar(-o), [e[0] + n.x, e[1] + n.y]
}, a.cubicBezierCurvePoints = function(t, e, n, o, r, i, s, l, c) {

if (a.isNumber(t)  &&  a.isNumber(e)  &&  a.isNumber(n)  &&  a.isNumber(o)  &&  a.isNumber(r)  &&  a.isNumber(r)  &&  a.isNumber(s)  &&  a.isNumber(s)  &&  a.isNumber(c)) {

    var u = Math.pow(c, 2),
    h = Math.pow(c, 3),
    p = 1 - c,
    d = Math.pow(p, 2),
    f = Math.pow(p, 3);
    return [t * f + 3 * n * c * d + 3 * r * u * p + s * h, e * f + 3 * o * c * d + 3 * i * u * p + l * h]
}
}, a.QuadraticBezierCurvePoints = function(t, e, n, o, r, i, s) {

if (a.isNumber(t)  &&  a.isNumber(e)  &&  a.isNumber(n)  &&  a.isNumber(o)  &&  a.isNumber(r)  &&  a.isNumber(i)  &&  a.isNumber(s)) {

    var l = Math.pow(s, 2),
    c = 1 - s,
    u = Math.pow(c, 2);
    return [u * t + 2 * s * c * n + l * r, u * e + 2 * s * c * o + l * i]
}
}, a.doCubicBezierInterpolation = function(t, e, n, o, r, i, s, l, c, u, h) {

var p = [];
h = h  ||  {

    x: 1,
    y: 1
}, u = u  ||  {

left: 0,
top: 0
};
for (var d = 1; d < c; d++) {

    var f = a.cubicBezierCurvePoints(t, e, n, o, r, i, s, l, d / c);
    f  &&  f.length  &&  p.push({

        x: (u.left + f[0]) * h.x,
        y: (u.top + f[1]) * h.y
    })
}
return p
}, a.doQuadraticBezierInterpolation = function(t, e, n, o, r, i, s, l, c) {

var u = [];
c = c  ||  {

    x: 1,
    y: 1
}, l = l  ||  {

left: 0,
top: 0
};
for (var h = 1; h  <=  s; h++) {

    var p = a.QuadraticBezierCurvePoints(t, e, n, o, r, i, h / s);
    p  &&  p.length  &&  u.push({

        x: (l.left + p[0]) * c.x,
        y: (l.top + p[1]) * c.y
    })
}
return u
}, a.parse = function(t) {

if (t  &&  t.length) {

    for (var e = t.slice(), n = [], o = [], r = ["m", "M", "l", "L", "h", "H", "v", "V", "c", "C", "s", "S", "q", "Q", "t", "T", "a", "A", "z", "Z"], i = e.length, s = 0; s < i; s++)
    if (!a.isDigital(e[s]))
    if (r.includes(e[s])) {

        for (var l = e[s], c = s + 1, u = i; c < i; c++)
        if (r.includes(e[c])) {

            u = c;
            break
        }
    var h = e.slice(s + 1, u);
    s = u - 1;
    var p = [],
    d = String.fromCharCode(160);
    if (h  &&  h.length  &&  " "  !=  h) {

        var f = "";
        if (-1  !=  (h = h.trim()).indexOf(", ") ? f = ", " : -1  ==  h.indexOf(" ")  &&  -1  ==  h.indexOf(d)  ||  (f = -1  !=  h.indexOf(" ") ? " " : d), ""   == =  f  &&  -1  ! ==   h.indexOf("-")) p = h.split("-").filter((function(t) {

            return ""  ! ==   t
        })).map((function(t, e) {

        return 0  ! ==   e ? -parseFloat(t) : parseFloat(t)
    })), "-"   == =  h[0]  &&  (p[0] = -p[0]);
else if (""   == =  f  &&  a.isNumber(parseFloat(h))) p.push(parseFloat(h));
else
for (var m = h.split(f), g = 0, v = m.length; g < v; g++)
if (-1  ! ==   m[g].indexOf("-")) {

    var y = m[g].split("-").filter((function(t) {

        return ""  ! ==   t
    })).map((function(t, e) {

    return 0  ! ==   e ? -parseFloat(t) : parseFloat(t)
}));
"-"   == =  m[g][0]  &&  (y[0] = -y[0]), p = p.concat(y)
} else {

var b = parseFloat(m[g]);
a.isNumber(b) ? p.push(b) : console.warn("point number is not a value")
}
}
o.push({

    type: l,
    points: p
}), "z"  ! ==   l  &&  "Z"  ! ==   l  ||  (n.push(o), o = [])
} else a.isAlpha(e[s])  &&  console.warn("error svg path command type");
return n
}
}, a.toAbsolute = function(t) {

if (t  &&  t.length) {

    var e = t[0],
    n = {

        x: 0,
        y: 0
    };
("M"   == =  e.type  ||  "m"   == =  e.type)  &&  e.points  &&  e.points.length  >=  2  &&  (n.x = e.points[0], n.y = e.points[1]);
for (var o = 1, r = t.length; o < r; o++)
if (a.isLowerAlpha(t[o].type)) {

    if (t[o].type = t[o].type.toUpperCase(), t[o].points) {

        var i = 0,
        s = t[o].points.length;
        if (s  >=  2) {

            if ("C"   == =  t[o].type)
            for (; i + 5 < s; i  +=  6) t[o].points[i]  +=  n.x, t[o].points[i + 1]  +=  n.y, t[o].points[i + 2]  +=  n.x, t[o].points[i + 3]  +=  n.y, t[o].points[i + 4]  +=  n.x, t[o].points[i + 5]  +=  n.y, n.x = t[o].points[i + 4], n.y = t[o].points[i + 5];
            else if ("S"   == =  t[o].type  ||  "Q"   == =  t[o].type)
            for (; i + 3 < s; i  +=  4) t[o].points[i]  +=  n.x, t[o].points[i + 1]  +=  n.y, t[o].points[i + 2]  +=  n.x, t[o].points[i + 3]  +=  n.y, n.x = t[o].points[i + 2], n.y = t[o].points[i + 3];
            else if ("T"   == =  t[o].type)
            for (; i + 1 < s; i  +=  2) t[o].points[i]  +=  n.x, t[o].points[i + 1]  +=  n.y, n.x = t[o].points[i], n.y = t[o].points[i + 1];
            else
            for (; i < s; i++) t[o].points[i]  +=  i % 2  ==  0 ? n.x : n.y;
            n.x = null  !=  t[o].points[s - 2] ? t[o].points[s - 2] : n.x, n.y = null  !=  t[o].points[s - 1] ? t[o].points[s - 1] : n.y
        } else "V"   == =  t[o].type ? (t[o].points[0]  +=  n.y, n.y = a.isNumber(t[o].points[0]) ? t[o].points[0] : n.y) : "H"   == =  t[o].type  &&  (t[o].points[0]  +=  n.x, n.x = a.isNumber(t[o].points[0]) ? t[o].points[0] : n.x)
}
} else if (t[o].points)
if ("V"   == =  t[o].type  &&  t[o].points) n.y = a.isNumber(t[o].points[0]) ? t[o].points[0] : n.y;
else if ("H"   == =  t[o].type  &&  t[o].points) n.x = a.isNumber(t[o].points[0]) ? t[o].points[0] : n.x;
else if (t[o].points.length  >=  2) {

    var l = t[o].points.length;
    n.x = t[o].points[l - 2]  ||  n.x, n.y = t[o].points[l - 1]  ||  n.y
}
return t
}
}, a.updatePreInfo = function(t, e, n) {

if (!t) return e;
e = e  ||  {
};
var o = t.type,
r = t.points,
i = r.length,
s = function(t) {

    return !!(t  &&  2   == =  t.length  &&  a.isNumber(t[0])  &&  a.isNumber(t[1]))
};
switch (o) {

    case "M":
    case "L":
    i  >=  2  &&  (e.endPoint = [r[i - 2], r[i - 1]]), e.controlPoint = void 0, e.type = o;
    break;
    case "V":
    case "H":
    i  >=  1  &&  ("V"   == =  o ? (e.endPoint = e.endPoint  ||  [], e.endPoint = [e.endPoint[0]  ||  0, r[0]]) : "H"   == =  o  &&  (e.endPoint = e.endPoint  ||  [], e.endPoint = [r[0], e.endPoint[1]  ||  0])), e.controlPoint = void 0, e.type = o;
    break;
    case "Z":
    e = {
    };
break;
case "C":
i  >=  6  &&  (e.endPoint = [r[i - 2], r[i - 1]], e.controlPoint = [r[i - 4], r[i - 3]]), e.type = o;
break;
case "S":
if ("C"   == =  e.type  ||  "S"   == =  e.type) {

    var l = e.endPoint.slice(),
    c = e.controlPoint ? e.controlPoint.slice() : e.controlPoint;
    if (s(n)) e.controlPoint = n.slice();
    else if (s(l)  &&  s(c)) {

        var u = a.doSymmetry(c, l);
        e.controlPoint = u
    }
} else e.controlPoint = e.endPoint.slice();
i  >=  4  &&  (e.endPoint = [r[i - 2], r[i - 1]]), e.type = o;
break;
case "Q":
i  >=  4  &&  (e.endPoint = [r[i - 2], r[i - 1]], e.controlPoint = [r[i - 4], r[i - 3]]), e.type = o;
break;
case "T":
if ("Q"   == =  e.type  ||  "T"   == =  e.type) {

    var h = e.endPoint.slice(),
    p = e.controlPoint ? e.controlPoint.slice() : e.controlPoint;
    if (s(n)) e.controlPoint = n.slice();
    else if (s(h)  &&  s(p)) {

        var d = a.doSymmetry(p, h);
        e.controlPoint = d
    }
} else e.controlPoint = e.endPoint.slice();
i  >=  2  &&  (e.endPoint = [r[i - 2], r[i - 1]])
}
return e
}, a.svgToPaths2d = function(t, e, n, s) {

if (e  &&  e.length) {

    if (null  !=  t  &&  a.cachedSVGPath2d[t]) return a.cachedSVGPath2d[t];
    var l = a.parse(e);
    if (l  &&  l.length) {

        for (var c = 0, u = l.length; c < u; c++) l[c] = a.toAbsolute(l[c]);
        var h = {

            left: 0,
            top: 0
        };
    n  &&  n.length  &&  a.preparePath(n);
    for (var p = s  &&  a.isNumber(s.cubicInterCount)  &&  s.cubicInterCount < 24 ? s.cubicInterCount : 2, d = s  &&  a.isNumber(s.quadInterCount)  &&  s.quadInterCount < 24 ? s.quadInterCount : 2, f = s  &&  s.scale ? s.scale : {

        x: 1,
        y: 1
    }, m = [], g = [], v = {
}, y = new Map, b = [], x = [], w = "hole", P = "path", E = 0, S = l.length; E < S; E++) {

var D = l[E];
m = [], v = {
}, b = [];
for (var k = 0, M = D.length; k < M; k++) {

    var _ = D[k],
    C = _.type,
    I = _.points;
    if (C) {

        var N = v  &&  v.endPoint  &&  v.endPoint.length ? v.endPoint.slice() : v.endPoint,
        T = v  &&  v.controlPoint  &&  v.controlPoint.length ? v.controlPoint.slice() : v.controlPoint,
        R = v.type,
        L = void 0,
        O = void 0;
        N  &&  (O = N.length), T  &&  (L = T.length);
        var A = void 0;
        switch (C) {

            case "M":
            case "L":
            case "Z":
            if ("z"   == =  C  ||  "Z"   == =  C) {

                var z = m  &&  m.length ? m[0] : void 0,
                B = m  &&  m.length ? m[m.length - 1] : void 0;
                z  &&  B  &&  !o.isPointEqual(new THREE.Vector3(z.x, z.y, 0), new THREE.Vector3(B.x, B.y, 0))  &&  (I = D[0].points)
            }
        if (I  &&  I.length > 0)
        for (var F = 0, V = I.length; F + 1 < V; F  +=  2) {

            var j = I[F],
            H = I[F + 1];
            a.isNumber(j)  &&  a.isNumber(H)  &&  m.push({

                x: (h.left + j) * f.x,
                y: (h.top + H) * f.y
            })
    }
b.length > 2  &&  (x.push(b), b = []), v = a.updatePreInfo(_, v);
break;
case "H":
case "V":
I  &&  I.length > 0  &&  a.isNumber(I[0])  &&  ("H"   == =  C ? m.push({

    x: (h.left + I[0]) * f.x,
    y: (h.top + (2   == =  O ? N[1] : 0)) * f.y
}) : m.push({

x: (h.left + (2   == =  O ? N[0] : 0)) * f.x,
y: (h.top + I[0]) * f.y
})), v = a.updatePreInfo(_, v), b.length > 2  &&  (x.push(b), b = []);
break;
case "C":
if (R  &&  O  >=  2  &&  I  &&  I.length  >=  6)
for (var U = 0, G = I.length; U + 5 < G; U  +=  6) {

    var W = a.doCubicBezierInterpolation(N[0], N[1], I[U + 0], I[U + 1], I[U + 2], I[U + 3], I[U + 4], I[U + 5], p, h, f);
    m.length > 0  &&  (b.length < 1  ||  !o.isPointEqual(new THREE.Vector3(b[b.length - 1].x, b[b.length - 1].y, 0), new THREE.Vector3(m[m.length - 1].x, m[m.length - 1].y, 0)))  &&  b.push(m[m.length - 1]), b = b.concat(W), m = m.concat(W), N[0] = I[U + 4], N[1] = I[U + 5]
}
v = a.updatePreInfo(_, v);
break;
case "S":
if ("C"   == =  R  ||  "S"   == =  R ? O  >=  2  &&  (A = L  >=  2 ? a.doSymmetry(T, N) : N.slice()) : null  !=  R  &&  O  >=  2  &&  (A = N.slice()), A  &&  A.length  >=  2  &&  I  &&  I.length  >=  4) {

    for (var Y = [], J = 0, X = I.length; J + 3 < X; J  +=  4) {

        Y  &&  Y.length  >=  2  &&  (A = a.doSymmetry(Y, N));
        var q = a.doCubicBezierInterpolation(N[0], N[1], A[0], A[1], I[J + 0], I[J + 1], I[J + 2], I[J + 3], p, h, f);
        m.length > 0  &&  (b.length < 1  ||  !o.isPointEqual(new THREE.Vector3(b[b.length - 1].x, b[b.length - 1].y, 0), new THREE.Vector3(m[m.length - 1].x, m[m.length - 1].y, 0)))  &&  b.push(m[m.length - 1]), b = b.concat(q), m = m.concat(q), N[0] = I[J + 2], N[1] = I[J + 3], Y[0] = I[J + 0], Y[1] = I[J + 1]
    }
Y  &&  Y.length  >=  2  &&  (A = Y.slice())
}
v = a.updatePreInfo(_, v, A);
break;
case "Q":
if (R  &&  O  >=  2  &&  I  &&  I.length  >=  4)
for (var Z = 0, K = I.length; Z + 3 < K; Z  +=  4) {

    var Q = a.doQuadraticBezierInterpolation(N[0], N[1], I[Z + 0], I[Z + 1], I[Z + 2], I[Z + 3], d, h, f);
    m.length > 0  &&  (b.length < 1  ||  !o.isPointEqual(new THREE.Vector3(b[b.length - 1].x, b[b.length - 1].y, 0), new THREE.Vector3(m[m.length - 1].x, m[m.length - 1].y, 0)))  &&  b.push(m[m.length - 1]), b = b.concat(Q), m = m.concat(Q), N[0] = I[Z + 2], N[1] = I[Z + 3]
}
v = a.updatePreInfo(_, v);
break;
case "T":
if ("Q"   == =  R  ||  "T"   == =  R ? O  >=  2  &&  (A = L  >=  2 ? a.doSymmetry(T, N) : N.slice()) : null  !=  R  &&  O  >=  2  &&  (A = N.slice()), A  &&  A.length  >=  2  &&  I  &&  I.length  >=  2)
for (var $ = 0, tt = I.length; $ + 1 < tt; $  +=  2) {

    var et = a.doQuadraticBezierInterpolation(N[0], N[1], A[0], A[1], I[$ + 0], I[$ + 1], d, h, f);
    m.length > 0  &&  (b.length < 1  ||  !o.isPointEqual(new THREE.Vector3(b[b.length - 1].x, b[b.length - 1].y, 0), new THREE.Vector3(m[m.length - 1].x, m[m.length - 1].y, 0)))  &&  b.push(m[m.length - 1]), b = b.concat(et), m = m.concat(et), N[0] = I[$ + 0], N[1] = I[$ + 1], T = A.slice(0)
}
v = a.updatePreInfo(_, v, A)
}
} else console.warn("no svg path command type")
}
b.length > 2  &&  (x.push(b), b = []), m  &&  m.length  >=  3  &&  (m.geoType = r.isCounterClockwise([a.preparePath(m)]) ? P : w, g.push(m), y.set(g.length - 1, x))
}
g[0]  &&  g[0].geoType   == =  w  &&  g.reverse();
var nt = [],
ot = [],
rt = new Map,
it = new Map;
g.forEach((function(t, e) {

    t.geoType   == =  P ? (nt.push(t), y.has(e)  &&  rt.set(nt.length - 1, y.get(e))) : t.geoType   == =  w  &&  (ot.push(t), y.has(e)  &&  it.set(ot.length - 1, y.get(e)))
}));
for (var at = new Array(ot.length).fill(!1), st = [], lt = 0, ct = nt.length; lt < ct; lt++) {

    for (var ut = nt[lt], ht = rt.get(lt)  ||  [], pt = [], dt = 0, ft = ot.length; dt < ft; dt++) !at[dt]  &&  i.isPolygon2DInPolygon2D(ot[dt], ut)  &&  (pt.push(ot[dt]), ht = ht.concat(it.get(dt)  ||  []), at[dt] = !0);
    st.push({

        path: ut,
        holes: pt,
        smoothPath: ht
    })
}
for (var mt = 0, gt = ot.length; mt < gt; mt++)
if (!at[mt]  &&  ot[mt]) {

    ot[mt].geoType = P;
    for (var vt = it.get(mt)  ||  [], yt = [], bt = 0, xt = st.length; bt < xt; bt++) {

        var wt = st[bt];
        wt  &&  i.isPolygon2DInPolygon2D(wt.path, ot[mt])  &&  !wt.holes.length  &&  !1  ! ==   wt.valid  &&  (wt.path.geoType = w, vt = vt.concat(wt.smoothPath), yt.push(wt.path), wt.valid = !1)
    }
st.push({

    path: ot[mt],
    holes: yt,
    smoothPath: vt
})
}
var Pt = [];
st.forEach((function(t) {

    !1  ! ==   t.valid  &&  Pt.push(t)
}));
var Et = {

    shapePaths: Pt
};
return void 0  ! ==   t  &&  (a.cachedSVGPath2d[t] = Et), Et
}
}
}
}, function(t, e, n) {

"use strict";
var o = {

    Tolerance: n(2),
    MathUtils: n(23),
    VectorUtils: n(1),
    MatrixUtils: n(18),
    PlaneUtils: n(15),
    LineUtils: n(6)
};
t.exports = o
}, function(t, e, n) {

"use strict";
n(0), n(33), n(52), n(8), n(14), n(38), n(29), n(12), n(10), n(21), n(2), n(19), n(4), n(3);
var o = {
};
t.exports = o, o._migrateTo01 = function() {
}
}])
}, t.exports = o(n(283533), n(336612), n(544786))
}
