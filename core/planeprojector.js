/**
 * Module: PlaneProjector
 * Original ID: 59145
 * Exports: PlaneProjector, Line, Vec2, Rotate, Pi2, BoundingBox2D, AreaOfPolygon
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.getDistToLine = t.segmentSegmentIntersection = t.isSegmentInSideSegment = t.isPolygonInSidePolygon = t.getIntersectionInfo = t.lineLineIntersection = t.isPoint2dLeft = t.isParallel = t.rotatePointCW = t.lineLineAngleCCW = t.lineLineAngle = t.getAngleCCW = t.getAngleCW = t.getAngleHorizontaleCCW = t.getCrossValue = t.decomposeAxis = t.reverseCurve = t.transformCurve = t.transformCenterPoint = t.transformPoint = t.getDistance3 = t.getDistance = t.isSamePoint3 = t.isSamePoint = t.rectIntersection = t.PlaneProjector = t.Line = t.Vec2 = t.Rotate = t.standardAngle = t.modulo = t.clamp = t.toRadians = t.toDegrees = t.lerp = t.isValidPoint = t.randomInRange = t.random = t.roundToTolerance = t.roundToPowerOf2 = t.toPersistentPrecision = t.isZero = t.nearlyEquals = t.Pi2 = t.BoundingBox2D = t.isDef = t.isValidNumber = t.isNumber = t.defaultTolerance = t.precisionDigits = void 0,
t.isSegmentsProjectionOverlapped = t.isSamePolygon2D = t.isSamePolygon = t.isSamePolygonEx = t.scalePoint = t.pointLength = t.raySegmentIntersection = t.isPointOnPolygonEdge = t.isPointOnPolygon = t.isSegmentIntersectedWithPolygon = t.isPolygonOverlapped = t.isPathContainsPath = t.getClosestSegmentPoint = t.closestDistanceToSegment = t.closestPolygonToPoint = t.closestPointToPolygon = t.closestDistanceToPolygon3D = t.closestDistanceToPolygon = t.lineSegmentIntersection = t.getPointInPolygonWithHoles = t.isPointInPolygonWithHoles = t.isPointInPolygon = t.isLineSegmentIntersectPolygons = t.isLineSegmentInPolygonsOutline = t.isPathInPolygonWithHole = t.isLineSegmentInPolygonWithHole = t.isPointInPolygonWithHolesFast = t.isPointInPolygonFast = t.AreaOfPolygon = t.isPointInLineSegment = t.isClockwise = t.getMassProperties = t.getNearestParallelAngle = t.getPerpendicularIntersectExt = t.getPerpendicularIntersect = t.closestDistance = t.isPointOnLineSegment = t.isPointInLine = t.isSameLineSegment = t.isSameLine = t.getLerpPoint = t.getLerpNumber = t.isSegmentsConnected = t.getOverlappedRange = t.getOverlappedSegment = t.isSegmentsOverlapped = t.removeDuplicatePoints = t.isPointOnCurve = t.getClosetDistLineToPoint = t.getClosestDistLineToPoint = void 0,
t.cubicRoots = t.squareRoots = t.getCircleFromThreePoints = t.flip = t.splitConcavePolygon = t.simplifyPolygon = t.numberInRange = t.isPointIn = t.isPointInPoly = t.isPointInLoops = t.isPointOnSeg = t.getLineCurves = t.nearlyEqualsPoint = t.findDotsAtSegment = t.bezlen = t.base3 = t.getPlaneProjectionMatrix = t.getPolygonProjectionPlane = t.getCoordTransfMatrix = t.getDistancePointOnPath = t.getPointDistanceOnPath = t.getClosestPointOfSegment = t.polygonCenter = t.mergePaths = t.getCentralLineOfLineSegment = t.computeOutline = t.isPolygonInBound = t.getBounds = t.getPolygonPerimeter = t.checkIsRect = t.isPerpendicular = t.snapAngle = t.getLineAngle = t.isInRange = t.isPolygonInPolygonFast = t.isPolygonInPolygon = t.isPointInPath = t.isPolygonOnPolygon = t.isPointsOnSameSide = t.isSegmentsIncluded = t.isSameDirection = void 0;
const i = o(99876),
n = o(51976),
r = o(41861);

function a(e) {

    return "number"  ==  typeof e
}

function s(e) {

    return a(e)  &&  isFinite(e)
}
t.precisionDigits = 4,
t.defaultTolerance = Math.pow(.1, t.precisionDigits),
t.isNumber = a,
t.isValidNumber = s,
t.isDef = function (e) {

    return void 0  ! ==   e
};
class l {

    constructor(e, t, o, i) {

        this.min = new m(e, o),
        this.max = new m(t, i)
    }
get width() {

    return this.max.x - this.min.x
}
get height() {

    return this.max.y - this.min.y
}
get center() {

    const e = (this.max.x + this.min.x) / 2,
    t = (this.max.y + this.min.y) / 2;
    return new m(e, t)
}
static create(e, t, o, i) {

    return new l(e, t, o, i)
}
static getPolygon(e) {

    return {

        outer: [new m(e.min.x, e.min.y),
            new m(e.max.x, e.min.y),
            new m(e.max.x, e.max.y),
            new m(e.min.x, e.max.y)],
        holes: []
    }
}
static getBound(e) {

    let t = -1 / 0,
    o = -1 / 0,
    i = 1 / 0,
    n = 1 / 0;
    for (const r of e) {

        const {

            x: e,
            y: a
        } = r;
    e > t  &&  (t = e),
    a > o  &&  (o = a),
    e < i  &&  (i = e),
    a < n  &&  (n = a)
}
return l.create(i, t, n, o)
}
static isValid(e) {

    return !(e.max.y < e.min.y  ||  e.max.x < e.min.x)
}
static appendBound(e, t) {

    t.min.x < e.min.x  &&  (e.min.x = t.min.x),
    t.max.x > e.max.x  &&  (e.max.x = t.max.x),
    t.min.y < e.min.y  &&  (e.min.y = t.min.y),
    t.max.y > e.max.y  &&  (e.max.y = t.max.y)
}
static appendPoint(e, t) {

    const {

        x: o,
        y: i
    } = t;
o < e.min.x  &&  (e.min.x = o),
o > e.max.x  &&  (e.max.x = o),
i < e.min.y  &&  (e.min.y = i),
i > e.max.y  &&  (e.max.y = i)
}
}

function c(e, o, i) {

    return void 0   == =  i  &&  (i = t.defaultTolerance),
    Math.abs(e - o)  <=  (i  ||  1e-6)
}

function d(e) {

    return e  &&  s(e.x)  &&  s(e.y)  &&  (!e.hasOwnProperty("z")  ||  s(e.z))
}

function h(e, t, o) {

    return e + o * (t - e)
}

function u(e) {

    return 180 * e / Math.PI
}

function g(e) {

    return e * Math.PI / 180
}

function p(e, t, o) {

    return Math.min(Math.max(e, t), o)
}

function f(e, t) {

    const o = e % t;
    return o * t < 0 ? o + t : o
}
t.BoundingBox2D = l,
t.Pi2 = 2 * Math.PI,
t.nearlyEquals = c,
t.isZero = function (e, t) {

    return c(e, 0, t)
},
t.toPersistentPrecision = function (e) {

    return Number(e.toFixed(t.precisionDigits))
},
t.roundToPowerOf2 = function (e) {

    return Math.pow(2, Math.round(Math.log2(e)))
},
t.roundToTolerance = function (e, o) {

    return o = o  ||  t.defaultTolerance,
    Math.round(e / o) * o
},
t.random = function (e) {

    return e = e > 13 ? 13 : e,
    (new Date).getTime().toString().substring(13 - e)
},
t.randomInRange = function (e, t) {

    return Array.isArray(e)  &&  (t = e[1], e = e[0]),
    Math.random() * (t - e) + e
},
t.isValidPoint = d,
t.lerp = h,
t.toDegrees = u,
t.toRadians = g,
t.clamp = p,
t.modulo = f,
t.standardAngle = function (e) {

    return f(e, 360)
},
t.Rotate = function (e, t) {

    const o = Math.cos(t),
    i = Math.sin(t),
    n = e.x * o - e.y * i,
    r = e.y * o + e.x * i;
    return e.x = n,
    e.y = r,
    e
};
class m extends THREE.Vector2 {

    magnitude() {

        return this.length()
    }
subtract(e) {

    return this.sub(e)
}
invert() {

    return this.negate()
}
normalize() {

    return super.normalize()
}
squaredMagnitude() {

    return this.lengthSq()
}
scale(e) {

    return this.multiplyScalar(e)
}
rotate(e, t = {

    x: 0,
    y: 0
}) {

return this.rotateAround(t, e)
}
rotateDegrees(e, t = {

    x: 0,
    y: 0
}) {

return this.rotateAround(t, g(e))
}
static difference(e, t) {

    return new m(e.x - t.x, e.y - t.y)
}
static dot(e, t) {

    return m.fromCoordinate(e).dot(t)
}
static fromCoordinate(e) {

    return new m(e.x, e.y)
}
static rotateAroundPoint(e, t, o) {

    return m.fromCoordinate(e).rotateAround(t, o)
}
static distance(e, t) {

    const o = e.x - t.x,
    i = e.y - t.y;
    return Math.sqrt(o * o + i * i)
}
static equals(e, t) {

    return e  ==  t  ||  !(!e  ||  !t)  &&  c(e.x, t.x)  &&  c(e.y, t.y)
}
static sum(e, t) {

    return new m(e.x + t.x, e.y + t.y)
}
static sub(e, t) {

    return new m(e.x - t.x, e.y - t.y)
}
static lerp(e, t, o) {

    return new m(h(e.x, t.x, o), h(e.y, t.y, o))
}
cross(e) {

    return v(this, e)
}
}
t.Vec2 = m;
class y {

    constructor(e, t, o, i) {

        this.x0 = e,
        this.y0 = t,
        this.x1 = o,
        this.y1 = i,
        this.x0 = e,
        this.y0 = t,
        this.x1 = o,
        this.y1 = i
    }
getSegmentLengthSquared() {

    const e = this.x1 - this.x0,
    t = this.y1 - this.y0;
    return e * e + t * t
}
getSegmentLength() {

    return Math.sqrt(this.getSegmentLengthSquared())
}
getInterpolatedPoint(e) {

    return {

        x: h(this.x0, this.x1, e),
        y: h(this.y0, this.y1, e)
    }
}
getClosestPoint(e, t) {

    return this.getInterpolatedPoint(this.getClosestLinearInterpolation_(e, t))
}
getClosestLinearInterpolation_(e, t) {

    let o;
    void 0  ! ==   e.x  &&  void 0  ! ==   e.y ? (o = e.y, e = e.x) : o = t;
    const i = this.x0,
    n = this.y0,
    r = this.x1 - i,
    a = this.y1 - n;
    return ((Number(e) - i) * r + (Number(o) - n) * a) / this.getSegmentLengthSquared()
}
getClosestSegmentPoint(e, t) {

    return this.getInterpolatedPoint(p(this.getClosestLinearInterpolation_(e, t), 0, 1))
}
}

function _(e, o, i) {

    return e   == =  o  ||  !(!e  ||  !o)  &&  (i = i  ||  t.defaultTolerance, c(e.x, o.x, i)  &&  c(e.y, o.y, i))
}

function C(e, t, o) {

    return c(e.x, t.x, o)  &&  c(e.y, t.y, o)  &&  c(e.z, t.z, o)
}

function S(e, t) {

    if (!e  ||  !t) return NaN;
    const o = new THREE.Vector2(e.x, e.y),
    i = new THREE.Vector2(t.x, t.y);
    return o.distanceTo(i)
}

function P(e, t) {

    return e  &&  t ? GeLib.VectorUtils.toTHREEVector3(e).distanceTo(GeLib.VectorUtils.toTHREEVector3(t)) : NaN
}

function E(e, t) {

    const o = new THREE.Vector2(e.x, e.y).applyMatrix3(t);
    e.x = o.x,
    e.y = o.y
}

function M(e) {

    const t = e.elements;
    return {

        xAxis: new THREE.Vector2(t[0], t[1]),
        yAxis: new THREE.Vector2(t[3], t[4])
    }
}

function v(e, t) {

    return e.x * t.y - t.x * e.y
}

function b(e, t) {

    return u(Math.atan2(t.y - e.y, t.x - e.x))
}

function T(e, t, o, i) {

    return b(e, t) - b(o, i)
}

function x(e, t, o) {

    return m.rotateAroundPoint(m.fromCoordinate(t), e, -g(o))
}

function I(e, t, o, i, n) {

    return c((e.x - t.x) * (o.y - i.y) - (e.y - t.y) * (o.x - i.x), 0, n)
}

function w(e, t, o, i) {

    const n = 1 / ((e.x - t.x) * (o.y - i.y) - (e.y - t.y) * (o.x - i.x)),
    r = e.x * t.y - e.y * t.x,
    a = o.x * i.y - o.y * i.x,
    l = (r * (o.x - i.x) - (e.x - t.x) * a) * n,
    c = (r * (o.y - i.y) - (e.y - t.y) * a) * n;
    return s(l)  &&  s(c) ? {

        x: l,
        y: c
    } : null
}

function D(e, o, i, n, r = .001) {

    if (B(e, o, i, n, r = r  ||  t.defaultTolerance)) return !0;
    if (!A(e, o, i, n, r)) return !1;
    const a = F(i, n, e),
    s = F(i, n, o),
    l = 1 + r;
    return a > -r  &&  a < l  &&  s > -r  &&  s < l
}

function H(e, o, i, n, r = !0, a = t.defaultTolerance) {

    const s = w(e, o, i, n);
    if (!s) return null;
    const l = F(e, o, s),
    c = F(i, n, s);
    if (r) {

        if (l > -a  &&  l < 1 + a  &&  c > -a  &&  c < 1 + a) return s
    } else if (l > a  &&  l < 1 - a  &&  c > a  &&  c < 1 - a) return s;
return null
}

function O(e, o, i, n, r) {

    if (B(e, o, i, n, r = r  ||  t.defaultTolerance)) return !0;
    if (!A(e, o, i, n, r)) return !1;
    const a = F(i, n, e),
    s = F(i, n, o),
    l = F(e, o, i),
    c = F(e, o, n),
    d = 1 - r;
    return a > r  &&  a < d  ||  s > r  &&  s < d  ||  l > r  &&  l < d  ||  c > r  &&  c < d
}

function L(e, t, o, i) {

    const n = Math.max(e, o),
    r = Math.min(t, i);
    return n < r ? {

        start: n,
        end: r
    } : null
}

function F(e, t, o) {

    const i = W(o, e, t);
    return Math.abs(e.x - t.x) > Math.abs(e.y - t.y) ? (i.x - e.x) / (t.x - e.x) : (i.y - e.y) / (t.y - e.y)
}

function R(e, t, o) {

    return {

        x: h(e.x, t.x, o),
        y: h(e.y, t.y, o)
    }
}

function A(e, o, i, n, r) {

    return I(e, o, i, n, r = r  ||  t.defaultTolerance)  &&  U(e, i, n, r)
}

function B(e, o, i, n, r) {

    return _(e, i, r = r  ||  t.defaultTolerance)  &&  _(o, n, r)  ||  _(e, n, r)  &&  _(o, i, r)
}

function U(e, o, i, n) {

    return n = n  ||  t.defaultTolerance,
    k(e, o, i) < n
}

function k(e, t, o) {

    const i = W(e, t, o);
    return new y(i.x, i.y, e.x, e.y).getSegmentLength()
}

function W(e, t, o) {

    return new y(t.x, t.y, o.x, o.y).getClosestPoint(e.x, e.y)
}

function j(e, o, i, n) {

    if (!d(e)  ||  !d(o)  ||  !d(i)) {

        const e = "Math.isPointInLineSegment: invalid input points!",
        t = {

            errorStack: new Error(e),
            description: e,
            errorInfo: {

                function: "isPointInLineSegment"
            }
    };
return log.error(e, "HSCore.isPointInLineSegment", !0, t),
!1
}
n = n  ||  t.defaultTolerance;
const r = new y(o.x, o.y, i.x, i.y),
a = r.getClosestPoint(e.x, e.y);
if (!_(a, e, Math.abs(n))) return !1;
const s = -n / r.getSegmentLength(),
l = (new m).lerpVectors(o, i, s),
c = (new m).lerpVectors(i, o, s);
return Math.min(l.x, c.x)  <=  a.x  &&  Math.max(l.x, c.x)  >=  a.x  &&  Math.min(l.y, c.y)  <=  a.y  &&  Math.max(l.y, c.y)  >=  a.y
}

function z(e, t) {

    let o = !1;
    const i = t.length;
    for (let n = 0, r = i - 1; n < i; r = n++) t[n].y > e.y  !=  t[r].y > e.y  &&  e.x < (t[r].x - t[n].x) * (e.y - t[n].y) / (t[r].y - t[n].y) + t[n].x  &&  (o = !o);
    return o
}

function N(e, t, o = []) {

    let i = !1;
    for (const n of [t, ...o]) {

        const t = n.length;
        for (let o = 0, r = t - 1; o < t; r = o++) {

            const t = n[o],
            a = n[r];
            t.y > e.y  !=  a.y > e.y  &&  e.x < (a.x - t.x) * (e.y - t.y) / (a.y - t.y) + t.x  &&  (i = !i)
        }
}
return i
}

function V(e, t, o, i = []) {

    if (!N(e, o, i)) return !1;
    for (const n of [o, ...i]) {

        const o = n.length;
        for (let i = 0, r = o - 1; i < o; r = i++)
        if (H(e, t, n[i], n[r])) return !1
    }
return !0
}

function G(e, t, o = !1, i) {

    if (!d(e)) {

        const e = "Math.isPointInPolygon: invalid input point!",
        t = {

            errorStack: new Error(e),
            description: e,
            errorInfo: {

                function: "isPointInPolygon"
            }
    };
return log.error(e, "HSCore.isPointInPolygon", !0, t),
!1
}
if (!t  ||  t.length < 3) return !1;
o = o  ||  !1;
let n = !1,
r = t.length;
for (let a = 0, s = r - 1; a < r; s = a++) {

    if (j(e, t[s], t[a], i)) return o;
    t[a].y > e.y  !=  t[s].y > e.y  &&  e.x < (t[s].x - t[a].x) * (e.y - t[a].y) / (t[s].y - t[a].y) + t[a].x  &&  (n = !n)
}
return n
}

function Y(e, t) {

    if (!t) return;
    let o;
    for (let i = 0; i < t.length; i++) {

        const n = X(e, t[i], t[(i + 1) % t.length]);
        (void 0   == =  o  ||  n < o)  &&  (o = n)
    }
return o
}

function X(e, t, o) {

    return S(e, q(e, t, o))
}

function q(e, t, o) {

    return new y(t.x, t.y, o.x, o.y).getClosestSegmentPoint(e.x, e.y)
}

function Z(e, t, o, i, n = !0) {

    if (!o  ||  o.length < 3) return !1;
    for (let r = 0, a = o.length - 1; r < a; r++)
    if (H(e, t, o[r], o[r + 1], n, i)) return !0;
    return !1
}

function $(e, t, o, i = !0) {

    return !(!t  ||  0   == =  t.length)  &&  G(e, t, i, o)
}

function K(e, o, i, n = !0) {

    if (i = i  ||  t.defaultTolerance, e.length  ! ==   o.length) return !1;
    for (let t = 0; t < e.length; t++) {

        const r = e[t];
        let a = !1;
        for (let e = 0; e < o.length; e++) {

            const t = o[e];
            if (n  &&  _(r, t, i)  ||  !n  &&  C(r, t, i)) {

                a = !0;
                break
            }
    }
if (!a) return !1
}
return !0
}

function J(e) {

    if (!e.length) return;
    let t = e[0].x,
    o = e[0].x,
    i = e[0].y,
    n = e[0].y;
    for (let r = 1, a = e.length; r < a; ++r) e[r].x < t ? t = e[r].x : e[r].x > o  &&  (o = e[r].x),
    e[r].y < i ? i = e[r].y : e[r].y > n  &&  (n = e[r].y);
    return [t,
        i,
        o - t,
        n - i]
}

function Q(e, t) {

    const o = e.closestPointToPoint(t),
    i = e.closestPointToPointParameter(o);
    return GeLib.MathUtils.larger(i, 1) ? e.end : GeLib.MathUtils.smaller(i, 0) ? e.start : o
}

function ee(e, t) {

    const o = e.xDir  ||  (new THREE.Vector3).crossVectors(e.yDir, e.zDir),
    i = e.yDir  ||  (new THREE.Vector3).crossVectors(e.zDir, e.xDir),
    n = e.zDir  ||  (new THREE.Vector3).crossVectors(e.xDir, e.yDir),
    r = e.zeroPoint  ||  new THREE.Vector3(0, 0, 0),
    a = t.xDir  ||  (new THREE.Vector3).crossVectors(t.yDir, t.zDir),
    s = t.yDir  ||  (new THREE.Vector3).crossVectors(t.zDir, t.xDir),
    l = t.zDir  ||  (new THREE.Vector3).crossVectors(t.xDir, t.yDir),
    c = t.zeroPoint  ||  new THREE.Vector3(0, 0, 0);

    function d(e, t, o, i) {

        const n = new THREE.Matrix4;
        return n.set(e.x, e.y, e.z, 0, t.x, t.y, t.z, 0, o.x, o.y, o.z, 0, i.x, i.y, i.z, 1),
        n.transpose(),
        n
    }
const h = d(o, i, n, r),
u = d(a, s, l, c);
return (new THREE.Matrix4).multiplyMatrices(u, (new THREE.Matrix4).getInverse(h))
}

function te(e, t, o, i, n) {

    return e * (e * (-3 * t + 9 * o - 9 * i + 3 * n) + 6 * t - 12 * o + 6 * i) - 3 * t + 3 * o
}

function oe(e, o, i = t.defaultTolerance) {

    return e.distanceTo(o)  <=  i
}

function ie(e, t = !0) {

    const o = [];
    if (e.length < 3) return o;
    for (let t = 0; t < e.length - 1; t++) o.push(new THREE.LineCurve(e[t], e[t + 1]));
    return t  &&  !oe(o[o.length - 1].v2, o[0].v1)  &&  o.push(new THREE.LineCurve(o[o.length - 1].v2, o[0].v1)),
    o
}

function ne(e, o, i = t.defaultTolerance) {

    if (o instanceof THREE.LineCurve) {

        const t = e.distanceTo(o.v1);
        if (t  <=  i) return !0;
        const n = e.distanceTo(o.v2);
        return n  <=  i  ||  t + n  <=  o.getLength() + i
    }
if (o instanceof THREE.ArcCurve) {

    if (Math.abs(e.distanceTo(new THREE.Vector2(o.aX, o.aY)) - o.xRadius) > i) return !1;
    const n = i / o.xRadius;
    let r = Math.atan2(e.y - o.aY, e.x - o.aX);
    const a = o.aClockwise ? o.aEndAngle : o.aStartAngle,
    s = o.aClockwise ? o.aStartAngle : o.aEndAngle;
    return r = (r - a) % t.Pi2 + a,
    r < a  &&  (r  +=  t.Pi2),
    r  >=  a - n  &&  r  <=  s + n
}
return !1
}

function re(e, o, i = t.defaultTolerance) {

    if (!o.length) return !1;
    if (o.some((t => t.some((t => ne(e, t)))))) return !0;
    const n = o[0],
    r = o.slice(1);
    return ae(e, n, i)  &&  (!r.length  ||  r.every((t => !ae(e, t, i))))
}

function ae(e, o, i = t.defaultTolerance) {

    let n = 0;
    for (let t = 0; t < o.length; t++) {

        const r = o[t];
        if (r instanceof THREE.LineCurve) {

            const {

                v1: t,
                v2: o
            } = r;
        if (e.y > t.y  !=  e.y > o.y) {

            const i = (t.x - e.x) * (o.y - e.y) - (o.x - e.x) * (t.y - e.y);
            o.y > t.y  ==  i > 0  &&  (n  +=  1)
        }
} else if (r instanceof THREE.ArcCurve) {

const {

    xRadius: t,
    aY: o
} = r;
if (Math.abs(e.y - o) < t) {

    const a = Math.sqrt(Math.pow(t, 2) - Math.pow(e.y - o, 2));
    [a + e.x,
        -a + e.x].some((t => t > e.x  &&  ne(new THREE.Vector2(t, e.y), r, i)))  &&  (n  +=  1)
}
}
}
return n % 2  ==  1
}

function se(e, o = t.defaultTolerance) {

    if (e.length < 2) return e;
    let i = [],
    n = e[e.length - 1];
    for (const t of e) _(n, t, o)  ||  (i.push(t), n = t);
    if ((e = i).length < 3) return e;
    const r = e.length;
    i = [];
    for (let t = 0; t < r; t++) {

        const n = e[t];
        A(i.length > 0 ? i[i.length - 1] : e[0   == =  t ? r - 1 : t - 1], n, n, e[t < r - 1 ? t + 1 : (t + 1) % r], o)  ||  i.push(n)
    }
return i
}

function le(e, t, o, i) {

    const n = function (e, t, o, i) {

        let n;
        return i.some(((i, r, a) => {

            if (r  >=  o  &&  r < o + 2  ||  r < o  &&  o < r + 2) return !1;
            const s = r   == =  a.length - 1 ? a[0] : a[r + 1],
            l = H(e, t, i, s);
            return !!l  &&  (n = {

                intIndex: r,
                intPoint: new THREE.Vector2(l.x, l.y)
            }, !0)
    })),
n
}(e, t, o, i);
if (!n) return;
const {

    intIndex: r,
    intPoint: a
} = n,
s = [a.clone()],
l = [a.clone()];
if (r < o) {

    for (let e = r + 1; e  <=  o; e++) s.push(i[e].clone());
    for (let e = o; e < i.length; e++) l.push(i[e].clone());
    for (let e = 0; e  <=  r; e++) l.push(i[e].clone())
} else {

for (let e = r + 1; e < i.length; e++) s.push(i[e].clone());
for (let e = 0; e  <=  o; e++) s.push(i[e].clone());
for (let e = o; e  <=  r; e++) l.push(i[e].clone())
}
const c = se(s),
d = se(l);
return c.length < 3  ||  d.length < 3 ? void 0 : [c,
    d]
}

function ce(e, t) {

    const o = e[t];
    let i = 0   == =  t ? e[e.length - 1] : e[t - 1];
    i = o.clone().add(o.clone().sub(i).normalize().multiplyScalar(1e3));
    const n = le(i, o, t, e);
    let r = t   == =  e.length - 1 ? e[0] : e[t + 1];
    r = o.clone().add(o.clone().sub(r).normalize().multiplyScalar(1e3));
    const a = le(o, r, t, e);
    if (!n  &&  !a) return [e];
    if (n  &&  a) {

        const e = GeLib.PolygonUtils.getArea(n[0]),
        t = GeLib.PolygonUtils.getArea(n[1]),
        o = GeLib.PolygonUtils.getArea(a[0]),
        i = GeLib.PolygonUtils.getArea(a[1]);
        return Math.abs(Math.abs(e) - Math.abs(t)) < Math.abs(Math.abs(o) - Math.abs(i)) ? n : a
    }
return n  ||  a
}

function de(e, t, o) {

    if (0  ==  e) return 0  ==  t ? [] : [-o / t];
    const i = t * t - 4 * e * o;
    return i  >=  0 ? [(-t + Math.sqrt(i)) / 2 / e,
        (-t - Math.sqrt(i)) / 2 / e] : []
}
t.Line = y,
t.PlaneProjector = class {

    constructor(e, t, o) {

        this.dirX = GeLib.VectorUtils.toTHREEVector3(e).normalize(),
        this.dirY = GeLib.VectorUtils.toTHREEVector3(t).normalize(),
        this.zeroPoint = GeLib.VectorUtils.toTHREEVector3(o)
    }
to2D(e) {

    const t = GeLib.VectorUtils.toTHREEVector3(e).sub(this.zeroPoint);
    return {

        x: t.dot(this.dirX),
        y: t.dot(this.dirY)
    }
}
to3D(e) {

    return this.dirX.clone().multiplyScalar(e.x).add(this.dirY.clone().multiplyScalar(e.y)).add(this.zeroPoint)
}
},
t.rectIntersection = function (e, t) {

    const o = Math.max(e.left, t.left),
    i = Math.min(e.left + e.width, t.left + t.width);
    if (o  <=  i) {

        const r = Math.max(e.top, t.top),
        a = Math.min(e.top + e.height, t.top + t.height);
        if (r  <=  a) return new n.BrepBound(o, r, i - o, a - r)
    }
return null
},
t.isSamePoint = _,
t.isSamePoint3 = C,
t.getDistance = S,
t.getDistance3 = P,
t.transformPoint = E,
t.transformCenterPoint = function (e, t) {

    return new THREE.Vector2(e.x, e.y).applyMatrix3(t)
},
t.transformCurve = function (e, t) {

    const {

        xAxis: o,
        yAxis: n
    } = M(t),
a = o.length(),
s = !c(o.dot(n), 0)  ||  !c(a, n.length());
if (e instanceof i.LineSegment2d) E(e.start, t),
E(e.end, t);
else if (e instanceof i.Circle2d) {

    if (s) return void r.Logger.console.assert(!1, "圆暂不支持变换成椭圆！！！");
    E(e.center, t),
    e.radius  *=  a
} else if (e instanceof i.Arc2d) {

if (s) return void r.Logger.console.assert(!1, "圆弧暂不支持变换成椭圆弧！！！");
E(e.start, t),
E(e.end, t),
E(e.center, t),
e.radius  *=  a,
v(o, n) < 0  &&  (e.clockwise = !e.clockwise)
} else r.Logger.console.assert(!1, "不支持的类型!!!")
},
t.reverseCurve = function (e) {

    if (e instanceof i.LineSegment2d) {

        const t = e.start.clone();
        e.set(e.end, t)
    } else if (e instanceof i.Arc2d) {

    const t = e.start.clone();
    e.start.assign(e.end),
    e.end.assign(t),
    e.clockwise = !e.clockwise
} else e instanceof i.Circle2d  ||  r.Logger.console.assert(!1, "不支持的类型!!!")
},
t.decomposeAxis = M,
t.getCrossValue = v,
t.getAngleHorizontaleCCW = b,
t.getAngleCW = function (e, t, o) {

    const i = e.dot(t),
    n = o.dot((new THREE.Vector3).crossVectors(e, t));
    let r = -Math.atan2(n, i);
    return r < 0  &&  (r  +=  2 * Math.PI),
    r
},
t.getAngleCCW = function (e, t, o) {

    const i = e.dot(t),
    n = o.dot((new THREE.Vector3).crossVectors(e, t));
    let r = Math.atan2(n, i);
    return r < 0  &&  (r  +=  2 * Math.PI),
    r
},
t.lineLineAngle = function (e, t, o, i) {

    let n = Math.abs(T(e, t, o, i));
    for (; n > 180;) n  -=  180;
    return Math.min(n, Math.abs(180 - n))
},
t.lineLineAngleCCW = T,
t.rotatePointCW = x,
t.isParallel = I,
t.isPoint2dLeft = function (e, t, o) {

    const i = new m(o.x - t.x, o.y - t.y),
    n = new m(e.x - t.x, e.y - t.y);
    return i.cross(n) > 0
},
t.lineLineIntersection = w,
t.getIntersectionInfo = function (e, t) {

    let o;
    if (e instanceof THREE.Line3)
    if (t instanceof THREE.Line3) {

        if (o = GeLib.LineUtils.getIntersectionInfo2(e, t), o) o = {

            intersects: [o.intersect],
            thisParams: [o.param1],
            thatParams: [o.param2]
        };
    else if (GeLib.LineUtils.isSameLines(e, t, .001)) {

        const i = e.closestPointToPointParameter(t.start),
        n = e.closestPointToPointParameter(t.end);
        o = {

            intersects: [t.start,
                t.end],
            thisParams: [i,
                n],
            thatParams: [0,
                1]
        }
}
} else t instanceof THREE.ArcCurve  &&  (o = GeLib.ArcUtils.getArcLineIntersectionInfo(t, e), o  &&  (o = {

intersects: o.intersects,
thisParams: o.lineParams,
thatParams: o.arcParams
}));
else e instanceof THREE.ArcCurve  &&  (t instanceof THREE.Line3 ? (o = GeLib.ArcUtils.getArcLineIntersectionInfo(e, t), o  &&  (o = {

    intersects: o.intersects,
    thisParams: o.arcParams,
    thatParams: o.lineParams
})) : t instanceof THREE.ArcCurve  &&  (o = GeLib.ArcUtils.getArcArcIntersectionInfo(e, t), o  &&  (o = {

intersects: o.intersects,
thisParams: o.arc1Params,
thatParams: o.arc2Params
})));
return o
},
t.isPolygonInSidePolygon = function (e, t, o = !1) {

    return !e.some((e => !G(e, t, o)))
},
t.isSegmentInSideSegment = D,
t.segmentSegmentIntersection = H,
t.getDistToLine = (e, t) => GeLib.LineUtils.getClosestPointOfSegment(t, e).distanceTo(e),
t.getClosestDistLineToPoint = (e, o) => {

    let i,
    n;
    return o.forEach((o => {

        const r = (0, t.getDistToLine)(e, o);
        (void 0   == =  n  ||  r < n)  &&  (n = r, i = o)
    })),
i
},
t.getClosetDistLineToPoint = (e, o) => (r.Logger.console.error("use getClosestDistLineToPoint instead!"), (0, t.getClosestDistLineToPoint)(e, o)),
t.isPointOnCurve = function (e, t, o) {

    if (t instanceof THREE.ArcCurve) {

        if (GeLib.ArcUtils.isPointOnArc(t, e, o)) return !0
    } else if (t instanceof THREE.Line3  &&  GeLib.LineUtils.isPointOnLineSegment(e, t, o)) return !0;
return !1
},
t.removeDuplicatePoints = function (e, t) {

    const o = [];
    for (let i = 0, n = e.length; i < n; i++) {

        let r = !0;
        for (let o = i + 1; o < n; o++)
        if (_(e[i], e[o], t)) {

            r = !1;
            break
        }
    r  &&  o.push(e[i])
}
return o
},
t.isSegmentsOverlapped = O,
t.getOverlappedSegment = function (e, t, o, i, n = 0) {

    if (B(e, t, o, i, n)) return {

        start: e,
        end: t
    };
if (!A(e, t, o, i, n)) return null;
let r = F(e, t, o),
a = F(e, t, i);
r > a  &&  ([r, a] = [a, r]);
const s = L(0, 1, r, a);
return s ? {

    start: R(e, t, s.start),
    end: R(e, t, s.end)
} : null
},
t.getOverlappedRange = L,
t.isSegmentsConnected = function (e, o, i, n, r) {

    return !!A(e, o, i, n, r = r  ||  t.defaultTolerance)  &&  (_(e, i, r)  ||  _(e, n, r)  ||  _(o, i, r)  ||  _(o, n, r))
},
t.getLerpNumber = F,
t.getLerpPoint = R,
t.isSameLine = A,
t.isSameLineSegment = B,
t.isPointInLine = U,
t.isPointOnLineSegment = function (e, o, i, n) {

    return !(!_(e, o, n = n  ||  t.defaultTolerance)  &&  !_(e, i, n))  ||  !(k(e, o, i) > n)  &&  m.dot(m.difference(o, e), m.difference(i, e)) < 0
},
t.closestDistance = k,
t.getPerpendicularIntersect = W,
t.getPerpendicularIntersectExt = function (e, t, o) {

    if (t.arcInfo) {

        const o = t.arcInfo,
        i = (new THREE.Vector2).subVectors(e, o.center);
        return i.setLength(o.radius),
        (new THREE.Vector2).addVectors(o.center, i)
    }
return new y(t.x, t.y, o.x, o.y).getClosestPoint(e.x, e.y)
},
t.getNearestParallelAngle = function () {

    const e = function (e) {

        return (e %= 360) < 0  &&  (e  +=  360),
        e
    };
return function (t, o) {

    o = e(o);
    const i = Math.abs(e(t) - o);
    return i > 90  &&  i < 270  &&  (o  +=  180),
    o
}
}(),
t.getMassProperties = function () {

    let e,
    t,
    o;
    return function (i) {

        let n = 0,
        r = 0,
        a = 0;
        for (let s = 0, l = i.length; s < l; ++s) {

            const c = (s + 1) % l;
            e = i[s],
            t = i[c],
            o = e.x * t.y - t.x * e.y,
            r  +=  (e.x + t.x) * o,
            a  +=  (e.y + t.y) * o,
            n  +=  o
        }
    return [n / 2,
        r / (3 * n),
        a / (3 * n)]
}
}(),
t.isClockwise = function (e) {

    let t = 0,
    o = e.length;
    if (o < 3) return !1;
    let i = e;
    _(e[0], e[o - 1])  ||  (i = e.slice(), i.push(i[0]), o = i.length);
    for (let e = 0; e < o; e++) {

        const n = i[e],
        r = i[(e + 1) % o];
        t  +=  (r.x - n.x) * (r.y + n.y)
    }
return t > 0
},
t.isPointInLineSegment = j,
t.AreaOfPolygon = function (e) {

    let t,
    o,
    i = 0;
    if (!e  ||  e.length < 3) return i;
    const n = [e[0]];
    for (let i = 1, r = e.length; i < r; ++i) t = e[i],
    o = e[i - 1],
    _(t, o)  ||  n.push(t);
    if (n.length < 3) return i;
    const r = n.slice();
    _(r[0], r[r.length - 1])  ||  r.push(r[0]);
    let a = 0;
    for (let e = 0, n = r.length; e < n - 1; ++e) t = r[e],
    o = r[e + 1],
    a = t.x * o.y - o.x * t.y,
    i  +=  a;
    return i = Math.abs(i),
    i
},
t.isPointInPolygonFast = z,
t.isPointInPolygonWithHolesFast = N,
t.isLineSegmentInPolygonWithHole = V,
t.isPathInPolygonWithHole = function (e, t, o = []) {

    for (let i = 0; i < e.length - 1; i++)
    if (!V(e[i], e[i + 1], t, o)) return !1;
    return !0
},
t.isLineSegmentInPolygonsOutline = function (e, t, o) {

    for (const i of o) {

        const o = i.length;
        for (let n = 0, r = o - 1; n < o; r = n++)
        if (D(e, t, i[r], i[n])) return !0
    }
return !1
},
t.isLineSegmentIntersectPolygons = function (e, t, o) {

    for (const i of o) {

        const o = i.length;
        for (let n = 0, r = o - 1; n < o; r = n++)
        if (H(e, t, i[r], i[n])) return !0
    }
return !1
},
t.isPointInPolygon = G,
t.isPointInPolygonWithHoles = function (e, t, o, i, n) {

    if (!d(e)) {

        const e = "Math.isPointInPolygon: invalid input point!",
        t = {

            errorStack: new Error(e),
            description: e,
            errorInfo: {

                function: "isPointInPolygonWithHoles"
            }
    };
return log.error(e, "HSCore.isPointInPolygonWithHoles", !0, t),
!1
}
if (!t  ||  t.length < 3) return !1;
i = i  ||  !1;
let r = !1;
for (const a of [t, ...o]) {

    const t = a.length;
    for (let o = 0, s = t - 1; o < t; s = o++) {

        const t = a[o],
        l = a[s];
        if (j(e, l, t, n)) return i;
        t.y > e.y  !=  l.y > e.y  &&  e.x < (l.x - t.x) * (e.y - t.y) / (l.y - t.y) + t.x  &&  (r = !r)
    }
}
return r
},
t.getPointInPolygonWithHoles = function (e, t) {

    const o = new n.BrepBound;
    for (const i of [e, ...t])
    for (const e of i) o.appendPoint(e);
    const i = o.getCenter().y,
    r = [];
    for (const o of [e, ...t]) {

        const e = o.length;
        for (let t = 0, n = e - 1; t < e; n = t++) {

            const e = o[t],
            a = o[n];
            if (e.y > i  !=  a.y > i) {

                const t = (a.x - e.x) * (i - e.y) / (a.y - e.y) + e.x;
                r.push(t)
            }
    }
}
if (r.length % 2  ==  0) {

    r.sort(((e, t) => e - t));
    for (let e = 0; e < r.length; e  +=  2)
    if (r[e + 1] - r[e] > 0) return {

        x: (r[e + 1] + r[e]) / 2,
        y: i
    }
}
return null
},
t.lineSegmentIntersection = function (e, o, i, n, r) {

    r = r  ||  t.defaultTolerance;
    const a = w(e, o, i, n);
    if (!a) return;
    const s = F(i, n, a);
    return s > -r  &&  s < 1 + r ? a : void 0
},
t.closestDistanceToPolygon = Y,
t.closestDistanceToPolygon3D = function (e, t) {

    if (!t) return;
    let o;
    for (let i = 0; i < t.length; i++) {

        const n = t[i],
        r = t[(i + 1) % t.length];
        let a;
        a = C(n, r) ? P(n, e) : P(GeLib.LineUtils.getClosestPointOfSegment(GeLib.LineUtils.toTHREELine3(n, r), e), e),
        (void 0   == =  o  ||  a < o)  &&  (o = a)
    }
return o
},
t.closestPointToPolygon = function (e, t) {

    if (!t) return;
    let o,
    i;
    for (let n = 0; n < t.length; n++) {

        const r = q(e, t[n], t[(n + 1) % t.length]),
        a = S(e, r);
        (void 0   == =  o  ||  a < o)  &&  (o = a, i = r)
    }
return i
},
t.closestPolygonToPoint = function (e, t) {

    let o,
    i;
    for (const n of t) {

        const t = Y(e, n);
        (!o  ||  t < i)  &&  (o = n, i = t)
    }
return o
},
t.closestDistanceToSegment = X,
t.getClosestSegmentPoint = q,
t.isPathContainsPath = function (e, t, o) {

    let i = !0;
    for (let n = 0; n < t[0].length; n++) {

        const r = t[0][n];
        if (!$(r, e[0], o)) {

            i = !1;
            break
        }
    if (e  &&  e.length > 1) {

        let t = !1;
        for (let i = 1; i < e.length; i++)
        if ($(r, e[i], o)) {

            t = !0;
            break
        }
    if (1  ==  t) {

        i = !1;
        break
    }
}
}
return i
},
t.isPolygonOverlapped = function (e, t, o, i = !0, n = !0) {

    if (!e  ||  e.length < 3  ||  !t  ||  t.length < 3) return !1;
    const r = (e, t) => {

        for (let n = 0, r = e.length; n < r; n++)
        if ($(e[n], t, o, i)) return !0;
        return !1
    };
return r(e, t)  ||  r(t, e)  ||  ((e, t) => {

    for (let i = 0, r = e.length - 1; i < r; i++)
    if (Z(e[i], e[i + 1], t, o, n)) return !0;
    return !1
})(e, t)
},
t.isSegmentIntersectedWithPolygon = Z,
t.isPointOnPolygon = $,
t.isPointOnPolygonEdge = function (e, t, o) {

    if (!t  ||  0   == =  t.length) return !1;
    if (!t  ||  t.length < 3) return !1;
    const i = t.length;
    for (let n = 0, r = i - 1; n < i; r = n++)
    if (j(e, t[r], t[n], o)) return !0;
    return !1
},
t.raySegmentIntersection = function (e, o, i, n, r) {

    r = r  ||  t.defaultTolerance;
    const a = w(e, o, i, n);
    if (!a) return;
    const s = m.fromCoordinate(o).subtract(e).normalize(),
    l = m.fromCoordinate(a).subtract(e).normalize(),
    d = F(i, n, a);
    return c(s.x, l.x, r)  &&  c(s.y, l.y, r)  &&  d > -r  &&  d < 1 + r ? a : void 0
},
t.pointLength = function (e, t) {

    return new y(e.x, e.y, t.x, t.y).getSegmentLength()
},
t.scalePoint = function (e, t, o) {

    const i = new y(e.x, e.y, t.x, t.y),
    n = i.getSegmentLength();
    return c(n, 0) ? (assert(!1, "scale fail", "HSCore.Util"), e) : i.getInterpolatedPoint(o / n)
},
t.isSamePolygonEx = function (e, o, i) {

    i = i  ||  t.defaultTolerance;
    const n = function (e) {

        if (!e  ||  e.length < 2) return e;
        let t = [];
        t.push(e[0]);
        for (let o = 1; o < e.length; o++) _(e[o - 1], e[o], i)  ||  t.push(e[o]);
        return _(t[0], t[t.length - 1], i)  &&  (t = t.slice(0, t.length - 1)),
        t
    };
return K(e = n(e), o = n(o), i)
},
t.isSamePolygon = K,
t.isSamePolygon2D = function (e, o, i) {

    if (i = i  ||  t.defaultTolerance, e.length  ! ==   o.length) return !1;
    const n = e.length;
    if (n < 1) return !0;
    const r = (() => {

        for (let t = 0; t < n; t++)
        for (let r = 0; r < n; r++)
        if (_(e[t], o[r], i)) return {

            startIndex: t,
            startIndexOther: r
        }
})();
if (!r) return !1;
const {

    startIndex: a,
    startIndexOther: s
} = r;
for (let t = 1; t < n; t++)
if (!_(e[(a + t) % n], o[(s + t) % n], i)) return !1;
return !0
},
t.isSegmentsProjectionOverlapped = function (e, t, o, i) {

    const n = W(e, o, i),
    r = W(t, o, i),
    a = .01;
    return !!(_(n, o, a)  &&  _(r, i, a)  ||  _(n, i, a)  &&  _(r, o, a))  ||  O(n, r, o, i)
},
t.isSameDirection = function (e, o, i) {

    return i = i  ||  t.defaultTolerance,
    Math.abs(e.x * o.y - e.y * o.x) < i  &&  m.dot(e, o) > 0
},
t.isSegmentsIncluded = function (e, o, i, n, r) {

    return !!B(e, o, i, n, r = r  ||  t.defaultTolerance)  ||  !!A(e, o, i, n, r)  &&  (j(e, i, n, r)  &&  j(o, i, n, r)  ||  j(i, e, o, r)  &&  j(n, e, o, r))
},
t.isPointsOnSameSide = function (e, t, o, i) {

    const n = new m(i.y - o.y, o.x - i.x),
    r = new m(e.x - o.x, e.y - o.y),
    a = new m(t.x - o.x, t.y - o.y);
    return (n.x * r.x + n.y * r.y) * (n.x * a.x + n.y * a.y) > 0
},
t.isPolygonOnPolygon = function (e, t, o, i = !1) {

    if (!e  ||  e.length < 3  ||  !t  ||  t.length < 3) return !1;
    const n = (e, i) => {

        for (let n = 0, r = t.length; n < r; n++) {

            const a = H(e, i, t[n], t[(n + 1) % r], o);
            if (a  &&  !_(a, e, Math.abs(o))  &&  !_(a, i, Math.abs(o))) return !0
        }
    return !1
};
for (let r = 0, a = e.length; r < a; r++) {

    const s = e[r],
    l = e[(r + 1) % a];
    if (!$(s, t, o, i)) return !1;
    if (n(s, l)) return !1
}
return !0
},
t.isPointInPath = function (e, t, o) {

    const i = t.length;
    for (let n = 0, r = 1; n < i  &&  r < i; n++, r++)
    if (j(e, t[n], t[r], o)) return !0;
    return !1
},
t.isPolygonInPolygon = function (e, t, o) {

    if (!e  ||  e.length < 3  ||  !t  ||  t.length < 3) return !1;
    const i = (e, i) => {

        for (let n = 0, r = t.length - 1; n < r; n++)
        if (H(e, i, t[n], t[n + 1], o)) return !0;
        return !1
    };
for (let n = 0, r = e.length - 1; n < r; n++) {

    const r = e[n],
    a = e[n + 1];
    if (!G(r, t, !1, o)) return !1;
    if (i(r, a)) return !1
}
return !0
},
t.isPolygonInPolygonFast = function (e, t, o = []) {

    for (const i of e)
    if (!N(i, t, o)) return !1;
    for (const t of o)
    for (const o of t)
    if (z(o, e)) return !1;
    return !0
},
t.isInRange = function (e, o, i, n, r) {

    const a = r  ||  t.defaultTolerance;
    return e > (n ? o + a : o - a)  &&  e < (n ? i - a : i + a)
},
t.getLineAngle = function (e, t) {

    const o = t.y - e.y,
    i = t.x - e.x;
    if (0   == =  i) return e.y  >=  t.y ? 90 : 270;
    {

        const n = Math.atan(o / i),
        r = 180 * n / Math.PI;
        return n > 0 ? e.x > t.x ? r : r + 180 : e.x > t.x ? r + 360 : r + 180
    }
},
t.snapAngle = function (e, t, o) {

    let i = e;
    const n = t  ||  45,
    r = o  ||  10,
    a = e % n,
    s = Math.round(e / n);
    return Math.abs(a) < r  &&  (i = n * s),
    i
},
t.isPerpendicular = function (e, t, o, i, n) {

    const r = new m(t.x - e.x, t.y - e.y),
    a = new m(i.x - o.x, i.y - o.y);
    return r.normalize(),
    a.normalize(),
    c(m.dot(r, a), 0, n)
},
t.checkIsRect = function (e) {

    if (!e  ||  4  ! ==   e.length) return !1;
    const t = new THREE.Vector2(e[1].x, e[1].y).sub(new THREE.Vector2(e[0].x, e[0].y)).normalize(),
    o = new THREE.Vector2(e[2].x, e[2].y).sub(new THREE.Vector2(e[1].x, e[1].y)).normalize(),
    i = new THREE.Vector2(e[3].x, e[3].y).sub(new THREE.Vector2(e[2].x, e[2].y)).normalize(),
    n = new THREE.Vector2(e[0].x, e[0].y).sub(new THREE.Vector2(e[3].x, e[3].y)).normalize();
    return c(m.dot(t, o), 0)  &&  c(m.dot(o, i), 0)  &&  c(m.dot(i, n), 0)  &&  c(m.dot(n, t), 0)
},
t.getPolygonPerimeter = function (e) {

    let t = e;
    _(e[0], e[e.length - 1])  ||  (t = e.slice(0), t.push(t[0]));
    let o = 0;
    for (let e = 0; e < t.length - 1; e++) {

        const i = t[e],
        n = t[e + 1];
        o  +=  new y(i.x, i.y, n.x, n.y).getSegmentLength()
    }
return o
},
t.getBounds = J,
t.isPolygonInBound = function (e, t, o = .001) {

    const i = t[0],
    n = t[0] + t[2],
    r = t[1],
    a = t[1] + t[3],
    s = (e, t, i) => t - o < e  &&  e < i + o;
    for (const t of e)
    if (!s(t.x, i, n)  ||  !s(t.y, r, a)) return !1;
    return !0
},
t.computeOutline = function (e, t, o, i) {

    const n = {

        x: 0,
        y: 0
    },
r = x(n, {

    x: -t / 2,
    y: o / 2
}, i  ||  0).add(e),
a = x(n, {

    x: t / 2,
    y: o / 2
}, i  ||  0).add(e),
s = [];
return s[0] = r,
s[1] = {

    x: 2 * e.x - a.x,
    y: 2 * e.y - a.y
},
s[2] = {

    x: 2 * e.x - r.x,
    y: 2 * e.y - r.y
},
s[3] = a,
s
},
t.getCentralLineOfLineSegment = function (e, t) {

    const o = (new m).lerpVectors(e, t, .5),
    i = {

        x: t.x - e.x,
        y: t.y - e.y
    },
n = new m(i.y, -i.x);
return {

    from: o,
    to: o.clone().add(n)
}
},
t.mergePaths = function (e, t) {

    const o = e.slice(0);

    function i(e, t) {

        for (let o = 1, i = t.length; o < i; o++) e.push(t[o]);
        return e
    }
t = t  ||  _;
let n = o.length - 1;
for (; n > 0;) {

    let e = o[n],
    r = n--,
    a = n;
    for (; a  >=  0;) {

        const s = o[a];
        if (t(e[0], s[s.length - 1])) e = i(s, e);
        else {

            if (!t(e[e.length - 1], s[0])) {

                a--;
                continue
            }
        e = i(e, s)
    }
o.splice(r, 1),
r  <=  n  &&  n--,
o[a] = e,
r = a--
}
}
return o
},
t.polygonCenter = function (e) {

    if (e.length  <=  2) return;
    const t = e.map((function (e) {

        return e.x
    })),
o = e.map((function (e) {

    return e.y
}));
return [(Math.min.apply(null, t) + Math.max.apply(null, t)) / 2,
    (Math.min.apply(null, o) + Math.max.apply(null, o)) / 2]
},
t.getClosestPointOfSegment = Q,
t.getPointDistanceOnPath = function (e, t) {

    let o,
    i = Number.MAX_VALUE,
    n = 0,
    r = 0;
    const a = GeLib.VectorUtils.toTHREEVector3(e);
    for (let e = 0, s = t.length - 1; e < s; e++) {

        const s = GeLib.VectorUtils.toTHREEVector3(t[e]),
        l = GeLib.VectorUtils.toTHREEVector3(t[e + 1]),
        c = new THREE.Line3(s, l),
        d = Q(c, a),
        h = a.distanceToSquared(d);
        h < i  &&  (r = n + d.distanceTo(s), i = h, o = d),
        n  +=  c.distance()
    }
return {

    closestPoint: o,
    pointDistOfPath: r
}
},
t.getDistancePointOnPath = function (e, t) {

    let o = 0;
    for (let i = 0, n = e.length - 1; i < n; i++) {

        const n = GeLib.VectorUtils.toTHREEVector3(e[i]),
        r = GeLib.VectorUtils.toTHREEVector3(e[i + 1]),
        a = n.distanceTo(r);
        if (o  <=  t  &&  t < o + a) {

            const e = (new THREE.Vector3).subVectors(r, n).setLength(t - o);
            return (new THREE.Vector3).addVectors(n, e)
        }
    o  +=  a
}
},
t.getCoordTransfMatrix = ee,
t.getPolygonProjectionPlane = function (e) {

    if (!e  ||  e.length < 3) return;
    const t = e.map(GeLib.VectorUtils.toTHREEVector3),
    o = GeLib.PolygonUtils.getPlaneFromPolygon(t);
    if (!o) return;
    const i = o.normal,
    n = [
        [new THREE.Vector3(1, 0, 0),
            new THREE.Vector3(0, 1, 0)],
        [new THREE.Vector3(-1, 0, 0),
            new THREE.Vector3(0, -1, 0)],
        [new THREE.Vector3(0, 1, 0),
            new THREE.Vector3(-1, 0, 0)],
        [new THREE.Vector3(0, -1, 0),
            new THREE.Vector3(1, 0, 0)],
        [new THREE.Vector3(0, 0, 1),
            new THREE.Vector3(1, 0, 0)],
        [new THREE.Vector3(0, 0, -1),
            new THREE.Vector3(-1, 0, 0)]
    ].reduce(((e, t) => i.dot(e[0]) < i.dot(t[0]) ? t : e)),
r = (new THREE.Vector3).crossVectors(i, n[1]).cross(i);
return o.xRay = r,
o
},
t.getPlaneProjectionMatrix = function (e, t) {

    const o = e.normal;
    return ee({

        xDir: e.xRay  ||  new THREE.Vector3(1, 0, 0),
        zDir: o,
        zeroPoint: t  ||  new THREE.Vector3(0, 0, 0)
    }, {

    xDir: new THREE.Vector3(1, 0, 0),
    zDir: new THREE.Vector3(0, 0, 1),
    zeroPoint: new THREE.Vector3(0, 0, 0)
})
},
t.base3 = te,
t.bezlen = function (e, t, o, i, n, r, a, s, l) {

    null  ==  l  &&  (l = 1);
    let c = (l = l > 1 ? 1 : l < 0 ? 0 : l) / 2,
    d = [-.1252,
        .1252,
        -.3678,
        .3678,
        -.5873,
        .5873,
        -.7699,
        .7699,
        -.9041,
        .9041,
        -.9816,
        .9816],
    h = [.2491,
        .2491,
        .2335,
        .2335,
        .2032,
        .2032,
        .1601,
        .1601,
        .1069,
        .1069,
        .0472,
        .0472],
    u = 0;
    for (let l = 0; l < 12; l++) {

        const g = c * d[l] + c,
        p = te(g, e, o, n, a),
        f = te(g, t, i, r, s),
        m = p * p + f * f;
        u  +=  h[l] * Math.sqrt(m)
    }
return c * u
},
t.findDotsAtSegment = function (e, t, o, i, n, r, a, s, l) {

    const c = Math.pow;
    let d = 1 - l,
    h = c(d, 3),
    u = c(d, 2),
    g = l * l,
    p = g * l,
    f = h * e + 3 * u * l * o + 3 * d * l * l * n + p * a,
    m = h * t + 3 * u * l * i + 3 * d * l * l * r + p * s,
    y = e + 2 * l * (o - e) + g * (n - 2 * o + e),
    _ = t + 2 * l * (i - t) + g * (r - 2 * i + t),
    C = o + 2 * l * (n - o) + g * (a - 2 * n + o),
    S = i + 2 * l * (r - i) + g * (s - 2 * r + i),
    P = d * e + l * o,
    E = d * t + l * i,
    M = d * n + l * a,
    v = d * r + l * s,
    b = 90 - 180 * Math.atan2(y - C, _ - S) / Math.PI;
    return (y > C  ||  _ < S)  &&  (b  +=  180),
    {

        x: f,
        y: m,
        m: {

            x: y,
            y: _
        },
    n: {

        x: C,
        y: S
    },
start: {

    x: P,
    y: E
},
end: {

    x: M,
    y: v
},
alpha: b
}
},
t.nearlyEqualsPoint = oe,
t.getLineCurves = ie,
t.isPointOnSeg = ne,
t.isPointInLoops = re,
t.isPointInPoly = function (e, o, i = t.defaultTolerance) {

    return re(e, o.map((e => ie(e))), i)
},
t.isPointIn = ae,
t.numberInRange = function (e, t, o, i = !1) {

    return i ? e  >=  t  &&  e  <=  o : e > t  &&  e < o
},
t.simplifyPolygon = se,
t.splitConcavePolygon = function e(t) {

    if (t.length  <=  4) return [t];
    const o = function (e) {

        const t = [];
        return e.forEach(((e, o, i) => {

            const n = 0   == =  o ? i[i.length - 1] : i[o - 1],
            r = o   == =  i.length - 1 ? i[0] : i[o + 1],
            a = n.clone().sub(e).normalize().angle();
            let s = r.clone().sub(e).normalize().angle() - a;
            s < 0  &&  (s  +=  2 * Math.PI), s < Math.PI  &&  t.push(o)
        })),
    t
}(t);
if (0   == =  o.length) return [t];
if (1   == =  o.length) return ce(t, o[0]);
let i;
if (o.some((e => (i = ce(t, e), i  &&  2   == =  i.length))), i  &&  2   == =  i.length) {

    const t = e(i[0])  ||  [],
    o = e(i[1])  ||  [];
    return t.concat(o)
}
return [t]
},
t.flip = function (e, t) {

    if (!e) return;
    const o = J(e);
    if (o) {

        if (t) {

            const t = 2 * o[1] + o[3];
            return e.map((e => ({

                x: e.x,
                y: t - e.y
            })))
    } {

    const t = 2 * o[0] + o[2];
    return e.map((e => ({

        x: t - e.x,
        y: e.y
    })))
}
}
},
t.getCircleFromThreePoints = function (e, t, o) {

    const i = e.x,
    n = t.x,
    r = o.x,
    a = e.y,
    s = t.y,
    l = o.y,
    c = i - n,
    d = a - s,
    h = i - r,
    u = a - l,
    g = (i * i - n * n + (a * a - s * s)) / 2,
    p = (i * i - r * r + (a * a - l * l)) / 2,
    f = d * h - c * u;
    if (Math.abs(f) < 1e-5) return null;
    const y = {

        x: -(u * g - d * p) / f,
        y: -(c * p - h * g) / f
    };
return {

    center: y,
    radius: m.distance(y, e)
}
},
t.squareRoots = de,
t.cubicRoots = function (e, t, o, i) {

    if (0  ==  e) return de(t, o, i);
    const n = t * t - 3 * e * o,
    r = t * o - 9 * e * i;
    if (0  ==  n  &&  0  ==  r) return [-t / 3 / e];
    const a = r * r - 4 * n * (o * o - 3 * t * i);
    if (a > 0) {

        const o = n * t + 3 * e * (-r + Math.sqrt(a)) / 2,
        i = n * t + 3 * e * (-r - Math.sqrt(a)) / 2;
        return [(-t - (Math.cbrt(o) + Math.cbrt(i))) / 3 / e]
    }
if (0  ==  a) {

    const o = r / n;
    return [-t / e + o,
        -o / 2]
}
if (n > 0) {

    const o = (2 * n * t - 3 * e * r) / 2 / Math.sqrt(n * n * n);
    if (o < 1  &&  o > -1) {

        const i = Math.acos(o) / 3;
        return [(-t - 2 * Math.sqrt(n) * Math.cos(i)) / 3 / e,
            (-t + Math.sqrt(n) * (Math.cos(i) + Math.sqrt(3) * Math.sin(i))) / 3 / e,
            (-t + Math.sqrt(n) * (Math.cos(i) - Math.sqrt(3) * Math.sin(i))) / 3 / e]
    }
}
return []
}
}
