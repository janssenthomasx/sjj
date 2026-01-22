/**
 * Module: Arc
 * Original ID: 0
 * Exports: Arc, BOUNDARY, BooleanOperations, Box, CCW, CW, Circle, Distance, Edge, Errors, Face, INSIDE, Inversion, Line, Matrix, Multiline, ORIENTATION, OUTSIDE, PlanarSet, Point, Polygon, Ray, Relations, Segment, Utils, Vector, arc, box, circle, inversion, line, matrix, multiline, point, polygon, ray, ray_shoot, segment, vector
 */

function Arc(module, exports, require) {

    "use strict";
    n.cCW(t),
    n.d(t, "Arc", (function() {

        return arc
    }
)),
n.d(t, "BOUNDARY", (function() {

    return bOUNDARY
}
)),
n.d(t, "BooleanOperations", (function() {

    return booleanOperations
}
)),
n.d(t, "Box", (function() {

    return box
}
)),
n.d(t, "CCW", (function() {

    return cCW
}
)),
n.d(t, "CW", (function() {

    return cW
}
)),
n.d(t, "Circle", (function() {

    return $e
}
)),
n.d(t, "Distance", (function() {

    return distance
}
)),
n.d(t, "Edge", (function() {

    return edge
}
)),
n.d(t, "Errors", (function() {

    return errors
}
)),
n.d(t, "Face", (function() {

    return face
}
)),
n.d(t, "INSIDE", (function() {

    return iNSIDE
}
)),
n.d(t, "Inversion", (function() {

    return inversion
}
)),
n.d(t, "Line", (function() {

    return line
}
)),
n.d(t, "Matrix", (function() {

    return matrix
}
)),
n.d(t, "Multiline", (function() {

    return multiline
}
)),
n.d(t, "ORIENTATION", (function() {

    return oRIENTATION
}
)),
n.d(t, "OUTSIDE", (function() {

    return oUTSIDE
}
)),
n.d(t, "PlanarSet", (function() {

    return planarSet
}
)),
n.d(t, "Point", (function() {

    return point
}
)),
n.d(t, "Polygon", (function() {

    return polygon
}
)),
n.d(t, "Ray", (function() {

    return ray
}
)),
n.d(t, "Relations", (function() {

    return relations
}
)),
n.d(t, "Segment", (function() {

    return segment
}
)),
n.d(t, "Utils", (function() {

    return utils
}
)),
n.d(t, "Vector", (function() {

    return vector
}
)),
n.d(t, "arc", (function() {

    return arc
}
)),
n.d(t, "box", (function() {

    return box
}
)),
n.d(t, "circle", (function() {

    return circle
}
)),
n.d(t, "inversion", (function() {

    return inversion
}
)),
n.d(t, "line", (function() {

    return line
}
)),
n.d(t, "matrix", (function() {

    return matrix
}
)),
n.d(t, "multiline", (function() {

    return multiline
}
)),
n.d(t, "point", (function() {

    return point
}
)),
n.d(t, "polygon", (function() {

    return polygon
}
)),
n.d(t, "ray", (function() {

    return ray
}
)),
n.d(t, "ray_shoot", (function() {

    return ray_shoot
}
)),
n.d(t, "segment", (function() {

    return segment
}
)),
n.d(t, "vector", (function() {

    return vector
}
));
const cCW = !0
,
cW = !1
,
oRIENTATION = {

    CCW: -1,
    CW: 1,
    NOT_ORIENTABLE: 0
}
,
a = 2 * Math.PI
,
iNSIDE = 1
,
oUTSIDE = 0
,
bOUNDARY = 2;
var c = Object.freeze({

    CCW: cCW,
    CW: cW,
    ORIENTATION: oRIENTATION,
    PIx2: a,
    INSIDE: iNSIDE,
    OUTSIDE: oUTSIDE,
    BOUNDARY: bOUNDARY,
    CONTAINS: 3,
    INTERLACE: 4,
    OVERLAP_SAME: 1,
    OVERLAP_OPPOSITE: 2,
    NOT_VERTEX: 0,
    START_VERTEX: 1,
    END_VERTEX: 2
});
let u = 1e-6;
function p(e) {

    u = e
}
function d() {

    return u
}
function f(e) {

    return e < u  &&  e > -u
}
function g(e, t) {

    return e - t < u  &&  e - t > -u
}
function y(e, t) {

    return e - t > u
}
function m(e, t) {

    return e - t < -u
}
var utils = Object.freeze({

    setTolerance: p,
    getTolerance: d,
    DECIMALS: 3,
    EQ_0: f,
    EQ: g,
    GT: y,
    GE: function(e, t) {

        return e - t > -u
    },
LT: m,
LE: function(e, t) {

    return e - t < u
}
});
class w {

    static get ILLEGAL_PARAMETERS() {

        return new ReferenceError("Illegal Parameters")
    }
static get ZERO_DIVISION() {

    return new Error("Zero division")
}
static get UNRESOLVED_BOUNDARY_CONFLICT() {

    return new Error("Unresolved boundary conflict in boolean operation")
}
static get INFINITE_LOOP() {

    return new Error("Infinite loop")
}
}
var b,
errors = Object.freeze({

    default: w
});
let _ = {

    Utils: utils,
    Errors: w,
    Matrix: void 0,
    Planar_set: void 0,
    Point: void 0,
    Vector: void 0,
    Line: void 0,
    Circle: void 0,
    Segment: void 0,
    Arc: void 0,
    Box: void 0,
    Edge: void 0,
    Face: void 0,
    Ray: void 0,
    Ray_shooting: void 0,
    Multiline: void 0,
    Polygon: void 0,
    Distance: void 0,
    Inversion: void 0
};
for (b in c)
_[b] = c[b];
Object.defineProperty(_, "DP_TOL", {

    get: function() {

        return u
    },
set: function(e) {

    p(e)
}
});
class P {

    constructor(e, t) {

        this.first = e,
        this.last = t  ||  this.first
    }
static testInfiniteLoop(e) {

    let t = e
    ,
    n = e;
    do {

        if (t  !=  e  &&  t   == =  n)
        throw _.Errors.INFINITE_LOOP
    } while (t = t.next,
n = n.next.next,
t  !=  e)
}
get size() {

    let e = 0;
    for (var t of this)
    e++;
    return e
}
toArray(e, t) {

    let n = []
    ,
    cCW = e  ||  this.first
    ,
    cW = t  ||  this.last
    ,
    oRIENTATION = cCW;
    if (void 0   == =  oRIENTATION)
    return n;
    for (; n.push(oRIENTATION),
    oRIENTATION = oRIENTATION.next,
    oRIENTATION  ! ==   cW.next; )
    ;
    return n
}
append(e) {

    return this.isEmpty() ? this.first = e : (e.prev = this.last,
    this.last.next = e),
    this.last = e,
    this.last.next = void 0,
    this.first.prev = void 0,
    this
}
insert(e, t) {

    if (this.isEmpty())
    this.first = e,
    this.last = e;
    else if (null  ==  t)
    e.next = this.first,
    this.first.prev = e,
    this.first = e;
    else {

        let n = t.next;
        t.next = e,
        n  &&  (n.prev = e),
        e.prev = t,
        e.next = n,
        this.last   == =  t  &&  (this.last = e)
    }
return this.last.next = void 0,
this.first.prev = void 0,
this
}
remove(e) {

    return e   == =  this.first  &&  e   == =  this.last ? (this.first = void 0,
    this.last = void 0) : (e.prev  &&  (e.prev.next = e.next),
    e.next  &&  (e.next.prev = e.prev),
    e   == =  this.first  &&  (this.first = e.next),
    e   == =  this.last  &&  (this.last = e.prev)),
    this
}
isEmpty() {

    return void 0   == =  this.first
}
[Symbol.iterator]() {

    let e = void 0;
    return {

        next: ()=>(e = e ? e.next : this.first,
        {

            value: e,
            done: void 0   == =  e
        })
}
}
}
function x(e, t, n) {

    var cCW = n.length
    ,
    cW = e.shape.split(t);
    if (0  ! ==   cW.length) {

        var oRIENTATION = 0;
        let a = 0;
        g(oRIENTATION = null   == =  cW[0] ? 0 : (null   == =  cW[1] ? e.shape : cW[0]).length, 0)  &&  (a |= 1),
        g(oRIENTATION, e.shape.length)  &&  (a |= 2),
        oRIENTATION = 2 & a  &&  0   == =  e.next.arc_length ? 0 : e.arc_length + oRIENTATION,
        n.push({

            id: cCW,
            pt: t,
            arc_length: oRIENTATION,
            edge_before: e,
            edge_after: void 0,
            face: e.face,
            is_vertex: a
        })
}
}
function D(e) {

    e.int_points1_sorted = T(e.int_points1),
    e.int_points2_sorted = T(e.int_points2)
}
function T(e) {

    let t = new Map
    ,
    n = 0;
    for (var cCW of e)
    t.has(cCW.face)  ||  (t.set(cCW.face, n),
    n++);
    for (var cW of e)
    cW.faceId = t.get(cW.face);
    return e.slice().sort(O)
}
function O(e, t) {

    return e.faceId < t.faceId ? -1 : e.faceId > t.faceId ? 1 : e.arc_length < t.arc_length ? -1 : e.arc_length > t.arc_length ? 1 : 0
}
function M(e, t) {

    return t.slice().sort((t, n)=>e.coord(t.pt) < e.coord(n.pt) ? -1 : e.coord(t.pt) > e.coord(n.pt) ? 1 : 0)
}
function E(e) {

    if (!(e.int_points1.length < 2)) {

        let t,
        n,
        cCW,
        cW,
        oRIENTATION = !1;
        for (let a = 0; a < e.int_points1_sorted.length; a++)
        if (-1  ! ==   e.int_points1_sorted[a].id) {

            t = e.int_points1_sorted[a],
            n = e.int_points2[t.id];
            for (let iNSIDE = a + 1; iNSIDE < e.int_points1_sorted.length  &&  (cCW = e.int_points1_sorted[iNSIDE],
            g(cCW.arc_length, t.arc_length)); iNSIDE++)
            -1  ! ==   cCW.id  &&  (cW = e.int_points2[cCW.id],
            -1  ! ==   cW.id  &&  cCW.edge_before   == =  t.edge_before  &&  cCW.edge_after   == =  t.edge_after  &&  cW.edge_before   == =  n.edge_before  &&  cW.edge_after   == =  n.edge_after  &&  (cCW.id = -1,
            cW.id = -1,
            oRIENTATION = !0))
        }
    n = e.int_points2_sorted[0],
    t = e.int_points1[n.id];
    for (let a = 1; a < e.int_points2_sorted.length; a++) {

        let cCW = e.int_points2_sorted[a];
        if (-1  !=  cCW.id)
        if (-1  !=  n.id  &&  g(cCW.arc_length, n.arc_length)) {

            let cW = e.int_points1[cCW.id];
            cW.edge_before   == =  t.edge_before  &&  cW.edge_after   == =  t.edge_after  &&  cCW.edge_before   == =  n.edge_before  &&  cCW.edge_after   == =  n.edge_after  &&  (cW.id = -1,
            cCW.id = -1,
            oRIENTATION = !0)
        } else
    n = cCW,
    t = e.int_points1[n.id]
}
oRIENTATION  &&  (e.int_points1 = e.int_points1.filter(e=>0  <=  e.id),
e.int_points2 = e.int_points2.filter(e=>0  <=  e.id),
e.int_points1.forEach((e, t)=>e.id = t),
e.int_points2.forEach((e, t)=>e.id = t))
}
}
function I(e) {

    for (var t of e)
    t.edge_before.bvStart = void 0,
    t.edge_before.bvEnd = void 0,
    t.edge_before.bv = void 0,
    t.edge_before.overlap = void 0,
    t.edge_after.bvStart = void 0,
    t.edge_after.bvEnd = void 0,
    t.edge_after.bv = void 0,
    t.edge_after.overlap = void 0;
    for (var n of e)
    n.edge_before.bvEnd = bOUNDARY,
    n.edge_after.bvStart = bOUNDARY
}
function C(e, t) {

    for (var n of e)
    n.edge_before.setInclusion(t),
    n.edge_after.setInclusion(t)
}
function k(e, t, n) {

    let cCW,
    cW,
    oRIENTATION = 1;
    if (1  ==  e.length)
    return 1;
    cCW = e[t];
    for (let a = t + 1; a < e.length  &&  cCW.face  ==  n  &&  (cW = e[a],
    cW.pt.equalTo(cCW.pt)  &&  cW.edge_before   == =  cCW.edge_before  &&  cW.edge_after   == =  cCW.edge_after); a++)
    oRIENTATION++;
    return oRIENTATION
}
function j(e, t) {

    if (t) {

        for (var n of t) {

            let t = n.edge_before;
            var cCW;
            n.is_vertex = 0,
            t.shape.start  &&  t.shape.start.equalTo(n.pt)  &&  (n.is_vertex |= 1),
            t.shape.end  &&  t.shape.end.equalTo(n.pt)  &&  (n.is_vertex |= 2),
            1 & n.is_vertex ? (n.edge_before = t.prev,
            n.is_vertex = 2) : 2 & n.is_vertex  ||  (cCW = e.addVertex(n.pt, t),
            n.edge_before = cCW)
        }
    for (var cW of t)
    cW.edge_after = cW.edge_before.next
}
}
function F(e, t, n) {

    let cCW = e.edge_before
    ,
    cW = t.edge_after;
    (cCW.next = n).prev = cCW,
    n.next = cW,
    cW.prev = n
}
const {
    INSIDE: A,
    OUTSIDE: L,
    BOUNDARY: R,
    OVERLAP_SAME: H,
    OVERLAP_OPPOSITE: B
} = c
,
{
    START_VERTEX: W,
    END_VERTEX: N
} = c;
function z(e, t) {

    var [t] = Y(e, t.clone().reverse(), 3, !0);
    return t
}
function U(e, t) {

    var [t] = Y(e, t, 2, !0);
    return t
}
function J(e, t) {

    let[n,
        cCW] = Y(e, t, 2, !1)
    ,
    cW = [];
    for (var oRIENTATION of n.faces)
    cW = [...cW,
        ...[...oRIENTATION.edges].map(e=>e.shape)];
    let a = [];
    for (var iNSIDE of cCW.faces)
    a = [...a,
        ...[...iNSIDE.edges].map(e=>e.shape)];
    return [cW,
        a]
}
function V(e, t) {

    let[n] = Y(e, t, 3, !1)
    ,
    cCW = [];
    for (var cW of n.faces)
    cCW = [...cCW,
        ...[...cW.edges].map(e=>e.shape)];
    return cCW
}
function G(e, t) {

    let n = e.clone()
    ,
    cCW = t.clone()
    ,
    cW = Q(n, cCW);
    return D(cW),
    j(n, cW.int_points1_sorted),
    j(cCW, cW.int_points2_sorted),
    E(cW),
    D(cW),
    [cW.int_points1_sorted.map(e=>e.pt),
        cW.int_points2_sorted.map(e=>e.pt)]
}
function q(e, t, n, cCW) {

    var cW = X(e, n.int_points1)
    ,
    oRIENTATION = X(t, n.int_points2);
    for (Z(cW, t),
    Z(oRIENTATION, e),
    I(n.int_points1),
    I(n.int_points2),
    C(n.int_points1, t),
    C(n.int_points2, e); function(e, t, n, cCW, cW, oRIENTATION) {

        let a, iNSIDE, oUTSIDE, bOUNDARY = cCW.length, c = !1;
        for (let b = 0; b < bOUNDARY; b++) {

            var u = cCW[b];
            u.face  ! ==   a  &&  (iNSIDE = b,
            a = u.face);
            var p, d = b, f = k(cCW, b, a);
            p = d + f < bOUNDARY  &&  cCW[d + f].face   == =  a ? d + f : iNSIDE;
            var g = k(cCW, p, a);
            oUTSIDE = null;
            for (let e = p; e < p + g; e++) {

                var y = cCW[e];
                if (y.face   == =  a  &&  cW[y.id].face   == =  cW[u.id].face) {

                    oUTSIDE = y;
                    break
                }
        }
    if (null  ! ==   oUTSIDE) {

        let cCW = u.edge_after
        , a = oUTSIDE.edge_before;
        if (cCW.bv  ! ==   R  ||  a.bv  ==  R)
        if (cCW.bv  ==  R  ||  a.bv  ! ==   R) {

            if (cCW.bv   == =  R  &&  a.bv   == =  R  &&  cCW  !=  a  ||  cCW.bv   == =  A  &&  a.bv   == =  L  ||  cCW.bv   == =  L  &&  a.bv   == =  A) {

                let e = cCW.next;
                for (; e  !=  a; )
                e.bvStart = void 0,
                e.bvEnd = void 0,
                e.bv = void 0,
                e.setInclusion(t),
                e = e.next
            }
        if (cCW.bv  ! ==   R  ||  a.bv  ! ==   R  ||  cCW  ==  a) {

            if (cCW.bv   == =  A  &&  a.bv   == =  L  ||  cCW.bv   == =  L  &&  a.bv   == =  A) {

                let iNSIDE = cCW;
                for (; iNSIDE  !=  a; ) {

                    if (iNSIDE.bvStart   == =  cCW.bv  &&  iNSIDE.bvEnd   == =  a.bv) {

                        var [m, utils] = iNSIDE.shape.distanceTo(t);
                        if (m < 10 * _.DP_TOL) {

                            x(iNSIDE, utils.ps, n);
                            let cCW = n[n.length - 1];
                            if (cCW.is_vertex & W)
                            cCW.edge_after = iNSIDE,
                            cCW.edge_before = iNSIDE.prev,
                            iNSIDE.bvStart = R,
                            iNSIDE.bv = void 0,
                            iNSIDE.setInclusion(t);
                            else if (cCW.is_vertex & N)
                            cCW.edge_after = iNSIDE.next,
                            iNSIDE.bvEnd = R,
                            iNSIDE.bv = void 0,
                            iNSIDE.setInclusion(t);
                            else {

                                let e = t.addVertex(cCW.pt, iNSIDE);
                                cCW.edge_before = e,
                                cCW.edge_after = e.next,
                                e.setInclusion(t),
                                e.next.bvStart = R,
                                e.next.bvEnd = void 0,
                                e.next.bv = void 0,
                                e.next.setInclusion(t)
                            }
                        let a = t.findEdgeByPoint(utils.pe);
                        x(a, utils.pe, cW);
                        let oUTSIDE = cW[cW.length - 1];
                        if (oUTSIDE.is_vertex & W)
                        oUTSIDE.edge_after = a,
                        oUTSIDE.edge_before = a.prev;
                        else if (oUTSIDE.is_vertex & N)
                        oUTSIDE.edge_after = a.next;
                        else {

                            let n = cW.find(e=>e.edge_after   == =  a)
                            , cCW = t.addVertex(oUTSIDE.pt, a);
                            oUTSIDE.edge_before = cCW,
                            oUTSIDE.edge_after = cCW.next,
                            n  &&  (n.edge_after = cCW),
                            cCW.bvStart = void 0,
                            cCW.bvEnd = R,
                            cCW.bv = void 0,
                            cCW.setInclusion(e),
                            cCW.next.bvStart = R,
                            cCW.next.bvEnd = void 0,
                            cCW.next.bv = void 0,
                            cCW.next.setInclusion(e)
                        }
                    D(oRIENTATION),
                    c = !0;
                    break
                }
        }
    iNSIDE = iNSIDE.next
}
if (c)
break;
throw w.UNRESOLVED_BOUNDARY_CONFLICT
}
} else {

let e, t = cCW.next;
for (; t  !=  a; ) {

    if (t.bv  !=  R)
    if (void 0   == =  e)
    e = t.bv;
    else if (t.bv  !=  e)
    throw w.UNRESOLVED_BOUNDARY_CONFLICT;
    t = t.next
}
null  !=  e  &&  (cCW.bv = e,
a.bv = e)
}
} else
a.bv = cCW.bv;
else
cCW.bv = a.bv
}
}
return c
}(e, t, n.int_points1, n.int_points1_sorted, n.int_points2, n); )
;
!function(e) {

    let t = void 0
    ,
    n = void 0
    ,
    cCW = void 0
    ,
    cW = e.int_points1.length;
    for (let p = 0; p < cW; p++) {

        var oRIENTATION = e.int_points1_sorted[p];
        oRIENTATION.face  ! ==   t  &&  (n = p,
        t = oRIENTATION.face);
        var a = p
        ,
        iNSIDE = k(e.int_points1_sorted, p, t)
        ,
        oUTSIDE = a + iNSIDE < cW  &&  e.int_points1_sorted[a + iNSIDE].face   == =  t ? a + iNSIDE : n
        ,
        c = k(e.int_points1_sorted, oUTSIDE, t);
        cCW = null;
        for (let n = oUTSIDE; n < oUTSIDE + c; n++) {

            var u = e.int_points1_sorted[n];
            if (u.face   == =  t  &&  e.int_points2[u.id].face   == =  e.int_points2[oRIENTATION.id].face) {

                cCW = u;
                break
            }
    }
if (null  ! ==   cCW) {

    let t = oRIENTATION.edge_after
    ,
    n = cCW.edge_before;
    if (t.bv   == =  bOUNDARY  &&  n.bv   == =  bOUNDARY  &&  t   == =  n) {

        let n = e.int_points2[oRIENTATION.id]
        ,
        cW = e.int_points2[cCW.id]
        ,
        a = n.edge_after
        ,
        iNSIDE = cW.edge_before;
        a.bv   == =  bOUNDARY  &&  iNSIDE.bv   == =  bOUNDARY  &&  a   == =  iNSIDE  ||  (n = e.int_points2[cCW.id],
        cW = e.int_points2[oRIENTATION.id],
        a = n.edge_after,
        iNSIDE = cW.edge_before),
        a.bv   == =  bOUNDARY  &&  iNSIDE.bv   == =  bOUNDARY  &&  a   == =  iNSIDE  &&  t.setOverlap(a)
    }
}
}
}(n),
$(e, cCW, n.int_points1_sorted, !0),
$(t, cCW, n.int_points2_sorted, !1),
ne(e, cW, cCW, !0),
ne(t, oRIENTATION, cCW, !1)
}
function K(e, t, n) {

    !function(e, n) {

        for (let cW of t.faces) {

            for (var cCW of cW)
            e.edges.add(cCW);
            void 0   == =  n.find(e=>e.face   == =  cW)  &&  e.addFace(cW.first, cW.last)
        }
}(e, n.int_points2),
function(e) {

    if (0  ! ==   e.int_points1.length)
    for (let cCW = 0; cCW < e.int_points1.length; cCW++) {

        let cW = e.int_points1[cCW]
        ,
        oRIENTATION = e.int_points2[cCW];
        if (void 0  ! ==   cW.edge_before  &&  void 0   == =  cW.edge_after  &&  void 0   == =  oRIENTATION.edge_before  &&  void 0  ! ==   oRIENTATION.edge_after  &&  (cW.edge_before.next = oRIENTATION.edge_after,
        oRIENTATION.edge_after.prev = cW.edge_before,
        cW.edge_after = oRIENTATION.edge_after,
        oRIENTATION.edge_before = cW.edge_before),
        void 0  ! ==   oRIENTATION.edge_before  &&  void 0   == =  oRIENTATION.edge_after  &&  void 0   == =  cW.edge_before  &&  void 0  ! ==   cW.edge_after  &&  (oRIENTATION.edge_before.next = cW.edge_after,
        cW.edge_after.prev = oRIENTATION.edge_before,
        oRIENTATION.edge_after = cW.edge_after,
        cW.edge_before = oRIENTATION.edge_before),
        void 0  ! ==   cW.edge_before  &&  void 0   == =  cW.edge_after)
        for (var t of e.int_points1_sorted)
        t  ! ==   cW  &&  void 0   == =  t.edge_before  &&  void 0  ! ==   t.edge_after  &&  t.pt.equalTo(cW.pt)  &&  (cW.edge_before.next = t.edge_after,
        t.edge_after.prev = cW.edge_before,
        cW.edge_after = t.edge_after,
        t.edge_before = cW.edge_before);
        if (void 0  ! ==   oRIENTATION.edge_before  &&  void 0   == =  oRIENTATION.edge_after)
        for (var n of e.int_points2_sorted)
        n  ! ==   oRIENTATION  &&  void 0   == =  n.edge_before  &&  void 0  ! ==   n.edge_after  &&  n.pt.equalTo(oRIENTATION.pt)  &&  (oRIENTATION.edge_before.next = n.edge_after,
        n.edge_after.prev = oRIENTATION.edge_before,
        oRIENTATION.edge_after = n.edge_after,
        n.edge_before = oRIENTATION.edge_before)
    }
}(n),
ee(e, n.int_points1),
ee(t, n.int_points2),
te(e, n.int_points1, n.int_points2),
te(e, n.int_points2, n.int_points1)
}
function Y(e, t, n, cCW) {

    var cW = e.clone();
    e = t.clone(),
    t = Q(cW, e);
    return D(t),
    j(cW, t.int_points1_sorted),
    j(e, t.int_points2_sorted),
    E(t),
    D(t),
    q(cW, e, t, n),
    cCW  &&  K(cW, e, t),
    [cW,
        e]
}
function Q(e, t) {

    var n,
    cCW,
    cW,
    oRIENTATION = {

        int_points1: [],
        int_points2: []
    };
for (n of e.edges)
for (cCW of t.edges.search(n.box))
for (cW of n.shape.intersect(cCW.shape))
x(n, cW, oRIENTATION.int_points1),
x(cCW, cW, oRIENTATION.int_points2);
return oRIENTATION
}
function X(e, t) {

    let n = [];
    for (let cCW of e.faces)
    t.find(e=>e.face   == =  cCW)  ||  n.push(cCW);
    return n
}
function Z(e, t) {

    for (var n of e)
    n.first.bv = n.first.bvStart = n.first.bvEnd = void 0,
    n.first.setInclusion(t)
}
function $(e, t, n, cCW) {

    if (n) {

        let c,
        u,
        p = void 0,
        d = void 0;
        for (let f = 0; f < n.length; f++)
        if ((c = n[f]).face  ! ==   p  &&  (d = f,
        p = c.face),
        !p.isEmpty()) {

            var cW = f
            ,
            oRIENTATION = k(n, f, p)
            ,
            a = cW + oRIENTATION < n.length  &&  n[cW + oRIENTATION].face   == =  c.face ? cW + oRIENTATION : d;
            u = n[a];
            var iNSIDE = a
            ,
            oUTSIDE = k(n, iNSIDE, p)
            ,
            bOUNDARY = c.edge_after;
            a = u.edge_before;
            if (bOUNDARY.bv   == =  A  &&  a.bv   == =  A  &&  1   == =  t  ||  bOUNDARY.bv   == =  L  &&  a.bv   == =  L  &&  2   == =  t  ||  (bOUNDARY.bv   == =  L  ||  a.bv   == =  L)  &&  3   == =  t  &&  !cCW  ||  (bOUNDARY.bv   == =  A  ||  a.bv   == =  A)  &&  3   == =  t  &&  cCW  ||  bOUNDARY.bv   == =  R  &&  a.bv   == =  R  &&  bOUNDARY.overlap & H  &&  cCW  ||  bOUNDARY.bv   == =  R  &&  a.bv   == =  R  &&  bOUNDARY.overlap & B) {

                e.removeChain(p, bOUNDARY, a);
                for (let e = cW; e < cW + oRIENTATION; e++)
                n[e].edge_after = void 0;
                for (let e = iNSIDE; e < iNSIDE + oUTSIDE; e++)
                n[e].edge_before = void 0
            }
        f  +=  oRIENTATION - 1
    }
}
}
function ee(e, t) {

    for (var n of t)
    e.faces.delete(n.face),
    n.face = void 0,
    n.edge_before  &&  (n.edge_before.face = void 0),
    n.edge_after  &&  (n.edge_after.face = void 0)
}
function te(e, t, n) {

    for (var cCW of t)
    if (void 0  ! ==   cCW.edge_before  &&  void 0  ! ==   cCW.edge_after  &&  !cCW.face  &&  !cCW.edge_after.face  &&  !cCW.edge_before.face) {

        var cW = cCW.edge_after;
        cCW = cCW.edge_before;
        P.testInfiniteLoop(cW);
        var oRIENTATION,
        a,
        iNSIDE = e.addFace(cW, cCW);
        for (oRIENTATION of t)
        oRIENTATION.edge_before  &&  oRIENTATION.edge_after  &&  oRIENTATION.edge_before.face   == =  iNSIDE  &&  oRIENTATION.edge_after.face   == =  iNSIDE  &&  (oRIENTATION.face = iNSIDE);
        for (a of n)
        a.edge_before  &&  a.edge_after  &&  a.edge_before.face   == =  iNSIDE  &&  a.edge_after.face   == =  iNSIDE  &&  (a.face = iNSIDE)
    }
}
function ne(e, t, n, cCW) {

    for (var cW of t) {

        var oRIENTATION = cW.first.bv;
        (1   == =  n  &&  oRIENTATION   == =  A  ||  3   == =  n  &&  oRIENTATION   == =  A  &&  cCW  ||  3   == =  n  &&  oRIENTATION   == =  L  &&  !cCW  ||  2   == =  n  &&  oRIENTATION   == =  L)  &&  e.deleteFace(cW)
    }
}
var booleanOperations = Object.freeze({

    BOOLEAN_UNION: 1,
    BOOLEAN_INTERSECT: 2,
    BOOLEAN_SUBTRACT: 3,
    unify: function(e, t) {

        var [t] = Y(e, t, 1, !0);
        return t
    },
subtract: z,
intersect: U,
innerClip: J,
outerClip: V,
calculateIntersections: G,
removeNotRelevantChains: $,
removeOldFaces: ee,
restoreFaces: te
});
const ie = RegExp("T.F..FFF.|T.F...F..")
,
oe = RegExp("T........|.T.......|...T.....|....T....")
,
ae = RegExp("FT.......|F..T.....|F...T....")
,
se = RegExp("T.F..F...")
,
le = RegExp("T.F..F...|.TF..F...|..FT.F...|..F.TF...");
class he {

    constructor() {

        this.m = new Array(9).fill(void 0)
    }
get I2I() {

    return this.m[0]
}
set I2I(e) {

    this.m[0] = e
}
get I2B() {

    return this.m[1]
}
set I2B(e) {

    this.m[1] = e
}
get I2E() {

    return this.m[2]
}
set I2E(e) {

    this.m[2] = e
}
get B2I() {

    return this.m[3]
}
set B2I(e) {

    this.m[3] = e
}
get B2B() {

    return this.m[4]
}
set B2B(e) {

    this.m[4] = e
}
get B2E() {

    return this.m[5]
}
set B2E(e) {

    this.m[5] = e
}
get E2I() {

    return this.m[6]
}
set E2I(e) {

    this.m[6] = e
}
get E2B() {

    return this.m[7]
}
set E2B(e) {

    this.m[7] = e
}
get E2E() {

    return this.m[8]
}
set E2E(e) {

    this.m[8] = e
}
toString() {

    return this.m.map(e=>e instanceof Array  &&  0 < e.length ? "T" : e instanceof Array  &&  0   == =  e.length ? "F" : "*").join("")
}
equal() {

    return ie.test(this.toString())
}
intersect() {

    return oe.test(this.toString())
}
touch() {

    return ae.test(this.toString())
}
inside() {

    return se.test(this.toString())
}
covered() {

    return le.test(this.toString())
}
}
function ce(e, t) {

    let n = []
    ,
    [cCW,
        cW,
        oRIENTATION] = e.standard
    ,
    [a,
        iNSIDE,
        oUTSIDE] = t.standard
    ,
    bOUNDARY = cCW * iNSIDE - cW * a
    ,
    c = oRIENTATION * iNSIDE - cW * oUTSIDE
    ,
    u = cCW * oUTSIDE - oRIENTATION * a;
    if (!_.Utils.EQ_0(bOUNDARY)) {

        let e,
        t;
        t = 0   == =  cW ? (e = oRIENTATION / cCW,
        u / bOUNDARY) : 0   == =  iNSIDE ? (e = oUTSIDE / a,
        u / bOUNDARY) : 0   == =  cCW ? (e = c / bOUNDARY,
        oRIENTATION / cW) : 0   == =  a ? (e = c / bOUNDARY,
        oUTSIDE / iNSIDE) : (e = c / bOUNDARY,
        u / bOUNDARY),
        n.push(new _.Point(e, t))
    }
return n
}
function ue(e, t) {

    let n = []
    ,
    cCW = t.pc.projectionOn(e)
    ,
    cW = t.pc.distanceTo(cCW)[0];
    var oRIENTATION,
    a;
    return _.Utils.EQ(cW, t.cCW) ? n.push(cCW) : _.Utils.LT(cW, t.cCW)  &&  (oRIENTATION = Math.sqrt(t.cCW * t.cCW - cW * cW),
    a = e.norm.rotate90CCW().multiply(oRIENTATION),
    t = cCW.translate(a),
    n.push(t),
    a = e.norm.rotate90CW().multiply(oRIENTATION),
    t = cCW.translate(a),
    n.push(t)),
    n
}
function pe(e, t) {

    let n = [];
    for (var cCW of t.toSegments()) {

        var cW;
        for (cW of fe(cCW, e))
        Oe(cW, n)  ||  n.push(cW)
    }
return n
}
function de(e, t) {

    let n = [];
    if (0   == =  pe(e, t.box).length)
    return n;
    var cCW;
    for (cCW of ue(e, new _.Circle(t.pc, t.cCW)))
    cCW.on(t)  &&  n.push(cCW);
    return n
}
function fe(e, t) {

    let n = [];
    return e.ps.on(t)  &&  n.push(e.ps),
    e.pe.on(t)  &&  !e.isZeroLength()  &&  n.push(e.pe),
    0 < n.length  ||  e.isZeroLength()  ||  e.ps.leftTo(t)  &&  e.pe.leftTo(t)  ||  !e.ps.leftTo(t)  &&  !e.pe.leftTo(t) ? n : ce(new _.Line(e.ps, e.pe), t)
}
function ge(e, t) {

    let n = [];
    if (e.box.not_intersect(t.box))
    return n;
    if (e.isZeroLength())
    return e.ps.on(t)  &&  n.push(e.ps),
    n;
    if (t.isZeroLength())
    return t.ps.on(e)  &&  n.push(t.ps),
    n;
    let cCW = new _.Line(e.ps, e.pe)
    ,
    cW = new _.Line(t.ps, t.pe);
    if (cCW.incidentTo(cW))
    e.ps.on(t)  &&  n.push(e.ps),
    e.pe.on(t)  &&  n.push(e.pe),
    !t.ps.on(e)  ||  t.ps.equalTo(e.ps)  ||  t.ps.equalTo(e.pe)  ||  n.push(t.ps),
    !t.pe.on(e)  ||  t.pe.equalTo(e.ps)  ||  t.pe.equalTo(e.pe)  ||  n.push(t.pe);
    else {

        let oRIENTATION = ce(cCW, cW);
        0 < oRIENTATION.length  &&  oRIENTATION[0].on(e)  &&  oRIENTATION[0].on(t)  &&  n.push(oRIENTATION[0])
    }
return n
}
function ye(e, t) {

    let n = [];
    if (e.box.not_intersect(t.box))
    return n;
    if (e.isZeroLength()) {

        var [cCW] = e.ps.distanceTo(t.pc);
        return _.Utils.EQ(cCW, t.cCW)  &&  n.push(e.ps),
        n
    }
var cW;
for (cW of ue(new _.Line(e.ps, e.pe), t))
cW.on(e)  &&  n.push(cW);
return n
}
function me(e, t) {

    let n = [];
    if (e.box.not_intersect(t.box))
    return n;
    if (e.isZeroLength())
    return e.ps.on(t)  &&  n.push(e.ps),
    n;
    var cCW;
    for (cCW of ue(new _.Line(e.ps, e.pe), new _.Circle(t.pc, t.cCW)))
    cCW.on(e)  &&  cCW.on(t)  &&  n.push(cCW);
    return n
}
function ve(e, t) {

    let n = [];
    if (e.box.not_intersect(t.box))
    return n;
    let cCW = new _.Vector(e.pc, t.pc)
    ,
    cW = e.cCW
    ,
    oRIENTATION = t.cCW;
    if (_.Utils.EQ_0(cW)  ||  _.Utils.EQ_0(oRIENTATION))
    return n;
    if (_.Utils.EQ_0(cCW.x)  &&  _.Utils.EQ_0(cCW.y)  &&  _.Utils.EQ(cW, oRIENTATION))
    return n.push(e.pc.translate(-cW, 0)),
    n;
    let a,
    iNSIDE = e.pc.distanceTo(t.pc)[0];
    if (_.Utils.GT(iNSIDE, cW + oRIENTATION))
    return n;
    if (_.Utils.LT(iNSIDE, Math.abs(cW - oRIENTATION)))
    return n;
    if (cCW.x  /=  iNSIDE,
    cCW.y  /=  iNSIDE,
    _.Utils.EQ(iNSIDE, cW + oRIENTATION)  ||  _.Utils.EQ(iNSIDE, Math.abs(cW - oRIENTATION)))
    return a = e.pc.translate(cW * cCW.x, cW * cCW.y),
    n.push(a),
    n;
    let oUTSIDE = cW * cW / (2 * iNSIDE) - oRIENTATION * oRIENTATION / (2 * iNSIDE) + iNSIDE / 2
    ,
    bOUNDARY = e.pc.translate(oUTSIDE * cCW.x, oUTSIDE * cCW.y)
    ,
    c = Math.sqrt(cW * cW - oUTSIDE * oUTSIDE);
    return a = bOUNDARY.translate(cCW.rotate90CCW().multiply(c)),
    n.push(a),
    a = bOUNDARY.translate(cCW.rotate90CW().multiply(c)),
    n.push(a),
    n
}
function we(e, t) {

    var n,
    cCW = [];
    if (e.box.not_intersect(t.box))
    return cCW;
    if (e.pc.equalTo(t.pc)  &&  _.Utils.EQ(e.cCW, t.cCW)) {

        let n;
        return n = e.start,
        n.on(t)  &&  cCW.push(n),
        n = e.end,
        n.on(t)  &&  cCW.push(n),
        n = t.start,
        n.on(e)  &&  cCW.push(n),
        n = t.end,
        n.on(e)  &&  cCW.push(n),
        cCW
    }
let cW = new _.Circle(e.pc, e.cCW)
,
oRIENTATION = new _.Circle(t.pc, t.cCW)
,
a = cW.intersect(oRIENTATION);
for (n of a)
n.on(e)  &&  n.on(t)  &&  cCW.push(n);
return cCW
}
function be(e, t) {

    let n = [];
    if (e.box.not_intersect(t.box))
    return n;
    if (t.pc.equalTo(e.pc)  &&  _.Utils.EQ(t.cCW, e.cCW))
    return n.push(e.start),
    n.push(e.end),
    n;
    var cCW;
    for (cCW of ve(t, new _.Circle(e.pc, e.cCW)))
    cCW.on(e)  &&  n.push(cCW);
    return n
}
function Se(e, t) {

    return e.isSegment() ? fe(e.shape, t) : de(t, e.shape)
}
function _e(e, t) {

    let n = [];
    for (var cCW of t.edges)
    for (var cW of (oRIENTATION = cCW,
    cCW = e,
    oRIENTATION.isSegment() ? ge(oRIENTATION.shape, cCW) : me(cCW, oRIENTATION.shape)))
    n.push(cW);
    var oRIENTATION;
    return n
}
function Pe(e, t) {

    let n = [];
    for (var cCW of t.edges)
    for (var cW of (oRIENTATION = cCW,
    cCW = e,
    (oRIENTATION.isSegment() ? me : we)(oRIENTATION.shape, cCW)))
    n.push(cW);
    var oRIENTATION;
    return n
}
function xe(e, t) {

    let n = [];
    if (t.isEmpty())
    return n;
    for (var cCW of t.edges)
    for (var cW of Se(cCW, e))
    Oe(cW, n)  ||  n.push(cW);
    return e.sortPoints(n)
}
function De(e, t) {

    let n = [];
    if (t.isEmpty())
    return n;
    for (var cCW of t.edges)
    for (var cW of (oRIENTATION = cCW,
    cCW = e,
    (oRIENTATION.isSegment() ? ye : be)(oRIENTATION.shape, cCW)))
    n.push(cW);
    var oRIENTATION;
    return n
}
function Te(e, t) {

    let n = [];
    if (t.isEmpty()  ||  e.shape.box.not_intersect(t.box))
    return n;
    var cCW,
    cW,
    oRIENTATION,
    a,
    iNSIDE;
    for (cCW of t.edges.search(e.shape.box))
    for (var oUTSIDE of (cW = e,
    oRIENTATION = cCW,
    a = void 0,
    iNSIDE = void 0,
    a = cW.shape,
    iNSIDE = oRIENTATION.shape,
    cW.isSegment() ? (oRIENTATION.isSegment() ? ge : me)(a, iNSIDE) : oRIENTATION.isSegment() ? me(iNSIDE, a) : we(a, iNSIDE)))
    n.push(oUTSIDE);
    return n
}
function Oe(e, t) {

    return t.some(t=>t.equalTo(e))
}
class multiline extends P {

    constructor(...e) {

        if (super(),
        0  ! ==   e.length  &&  1  ==  e.length  &&  e[0]instanceof Array) {

            let n = e[0];
            if (0  !=  n.length)
            for (var t of (n.every(e=>e instanceof _.Segment  ||  e instanceof _.Arc  ||  e instanceof _.Ray  ||  e instanceof _.Line),
            n))
            t = new _.Edge(t),
            this.append(t)
        }
}
get edges() {

    return [...this]
}
get box() {

    return this.edges.reduce((e, t)=>e.merge(t.box), new _.Box)
}
get vertices() {

    let e = this.edges.map(e=>e.start);
    return e.push(this.last.end),
    e
}
clone() {

    return new multiline(this.toShapes())
}
addVertex(e, t) {

    var n = t.shape.split(e);
    if (null   == =  n[0])
    return t.prev;
    if (null   == =  n[1])
    return t;
    var cCW = new _.Edge(n[0]);
    e = t.prev;
    return this.insert(cCW, e),
    t.shape = n[1],
    cCW
}
split(e) {

    for (var t of e) {

        var n = this.findEdgeByPoint(t);
        this.addVertex(t, n)
    }
return this
}
findEdgeByPoint(e) {

    let t;
    for (var n of this)
    if (n.shape.contains(e)) {

        t = n;
        break
    }
return t
}
translate(e) {

    return new multiline(this.edges.map(t=>t.shape.translate(e)))
}
rotate(e=0, t=new _.Point) {

    return new multiline(this.edges.map(n=>n.shape.rotate(e, t)))
}
transform(e=new _.Matrix) {

    return new multiline(this.edges.map(t=>t.shape.transform(e)))
}
toShapes() {

    return this.edges.map(e=>e.shape.clone())
}
toJSON() {

    return this.edges.map(e=>e.toJSON())
}
svg(e={
}) {

let {
    stroke: t,
    strokeWidth: n,
    fill: cCW,
    fillOpacity: cW,
    id: oRIENTATION,
    className: a
} = e
,
iNSIDE = `\n<path stroke="${
    t  ||  "black"
}" stroke-width="${
n  ||  1
}" fill="${
cCW  ||  "none"
}" fill-opacity="${
cW  ||  1
}" ${
oRIENTATION  &&  0 < oRIENTATION.length ? `id="${
    oRIENTATION
}"` : ""
} ${
a  &&  0 < a.length ? `class="${
    a
}"` : ""
} d="`;
for (var oUTSIDE of (iNSIDE  +=  `\nM ${
    this.first.start.x
}, ${
this.first.start.y
}`,
this))
iNSIDE  +=  oUTSIDE.svg();
return iNSIDE  +=  '" >\n</path>',
iNSIDE
}
}
_.Multiline = multiline;
const multiline = (...e)=>new _.Multiline(...e);
function ray_shoot(e, t) {

    let n = new _.Ray(t)
    ,
    cCW = new _.Line(n.pt, n.norm);
    var cW = new _.Box(n.box.xmin - _.DP_TOL, n.box.ymin - _.DP_TOL, n.box.xmax, n.box.ymax + _.DP_TOL);
    if (e.box.not_intersect(cW))
    return _.OUTSIDE;
    var oRIENTATION,
    a,
    bOUNDARY;
    cW = e.edges.search(cW);
    if (0  ==  cW.length)
    return _.OUTSIDE;
    for (oRIENTATION of cW)
    if (oRIENTATION.shape.contains(t))
    return _.BOUNDARY;
    let c = [];
    for (a of cW)
    for (var u of n.intersect(a.shape)) {

        if (u.equalTo(t))
        return _.BOUNDARY;
        c.push({

            pt: u,
            edge: a
        })
}
c.sort((e, t)=>m(e.pt.x, t.pt.x) ? -1 : y(e.pt.x, t.pt.x) ? 1 : 0);
let p = 0;
for (let iNSIDE = 0; iNSIDE < c.length; iNSIDE++) {

    let e = c[iNSIDE];
    if (e.pt.equalTo(e.edge.shape.start)) {

        if (!(0 < iNSIDE  &&  e.pt.equalTo(c[iNSIDE - 1].pt)  &&  e.edge.prev   == =  c[iNSIDE - 1].edge)) {

            let t = e.edge.prev;
            for (; f(t.length); )
            t = t.prev;
            let n = t.shape.tangentInEnd()
            ,
            cW = e.pt.translate(n)
            ,
            oRIENTATION = e.edge.shape.tangentInStart()
            ,
            a = e.pt.translate(oRIENTATION)
            ,
            iNSIDE = cW.leftTo(cCW)
            ,
            oUTSIDE = a.leftTo(cCW);
            (iNSIDE  &&  !oUTSIDE  ||  !iNSIDE  &&  oUTSIDE)  &&  p++
        }
} else if (e.pt.equalTo(e.edge.shape.end)) {

if (!(0 < iNSIDE  &&  e.pt.equalTo(c[iNSIDE - 1].pt)  &&  e.edge.next   == =  c[iNSIDE - 1].edge)) {

    let t = e.edge.next;
    for (; f(t.length); )
    t = t.next;
    let n = t.shape.tangentInStart()
    ,
    cW = e.pt.translate(n)
    ,
    oRIENTATION = e.edge.shape.tangentInEnd()
    ,
    a = e.pt.translate(oRIENTATION)
    ,
    iNSIDE = cW.leftTo(cCW)
    ,
    oUTSIDE = a.leftTo(cCW);
    (iNSIDE  &&  !oUTSIDE  ||  !iNSIDE  &&  oUTSIDE)  &&  p++
}
} else
e.edge.shape instanceof _.Segment ? p++ : (bOUNDARY = e.edge.shape.box,
g(e.pt.y, bOUNDARY.ymin)  ||  g(e.pt.y, bOUNDARY.ymax)  ||  p++)
}
return p % 2  ==  1 ? iNSIDE : oUTSIDE
}
function Ce(e, t) {

    return Ae(e, t).intersect()
}
function ke(e, t) {

    return Ae(e, t).inside()
}
function je(e, t) {

    return Ae(e, t).covered()
}
function Fe(e, t) {

    return je(t, e)
}
function Ae(e, t) {

    return e instanceof _.Line  &&  t instanceof _.Line ? function(e, t) {

        let n = new he
        ,
        cCW = ce(e, t);
        return 0   == =  cCW.length ? e.contains(t.pt)  &&  t.contains(e.pt) ? (n.I2I = [e],
        n.I2E = [],
        n.E2I = []) : (n.I2I = [],
        n.I2E = [e],
        n.E2I = [t]) : (n.I2I = cCW,
        n.I2E = e.split(cCW),
        n.E2I = t.split(cCW)),
        n
    }(e, t) : e instanceof _.Line  &&  t instanceof _.Circle ? function(e, t) {

    let n = new he
    ,
    cCW = ue(e, t);
    if (0   == =  cCW.length)
    n.I2I = [],
    n.I2B = [],
    n.I2E = [e],
    n.E2I = [t];
    else if (1   == =  cCW.length)
    n.I2I = [],
    n.I2B = cCW,
    n.I2E = e.split(cCW),
    n.E2I = [t];
    else {

        let cW = new multiline([e])
        ,
        oRIENTATION = e.sortPoints(cCW);
        cW.split(oRIENTATION),
        e = cW.toShapes(),
        n.I2I = [e[1]],
        n.I2B = oRIENTATION,
        n.I2E = [e[0],
            e[2]],
        n.E2I = new _.Polygon([t.toArc()]).cut(cW)
    }
return n
}(e, t) : e instanceof _.Line  &&  t instanceof _.Box ? function(e, t) {

let n = new he
,
cCW = pe(e, t);
if (0   == =  cCW.length)
n.I2I = [],
n.I2B = [],
n.I2E = [e],
n.E2I = [t];
else if (1   == =  cCW.length)
n.I2I = [],
n.I2B = cCW,
n.I2E = e.split(cCW),
n.E2I = [t];
else {

    let cW = new multiline([e])
    ,
    oRIENTATION = e.sortPoints(cCW);
    cW.split(oRIENTATION),
    e = cW.toShapes(),
    t.toSegments().some(e=>e.contains(cCW[0])  &&  e.contains(cCW[1])) ? (n.I2I = [],
    n.I2B = [e[1]],
    n.I2E = [e[0], e[2]],
    n.E2I = [t]) : (n.I2I = [e[1]],
    n.I2B = oRIENTATION,
    n.I2E = [e[0], e[2]],
    n.E2I = new _.Polygon(t.toSegments()).cut(cW))
}
return n
}(e, t) : e instanceof _.Line  &&  t instanceof _.Polygon ? function(e, t) {

let n = new he
,
cCW = xe(e, t)
,
cW = new multiline([e])
,
oRIENTATION = 0 < cCW.length ? cCW.slice() : e.sortPoints(cCW);
return cW.split(oRIENTATION),
[...cW].forEach(e=>e.setInclusion(t)),
n.I2I = [...cW].filter(e=>e.bv   == =  _.INSIDE).map(e=>e.shape),
n.I2B = [...cW].slice(1).map(e=>e.bv   == =  _.BOUNDARY ? e.shape : e.shape.start),
n.I2E = [...cW].filter(e=>e.bv   == =  _.OUTSIDE).map(e=>e.shape),
n.E2I = t.cut(cW),
n
}(e, t) : (e instanceof _.Segment  ||  e instanceof _.Arc)  &&  t instanceof _.Polygon ? Le(e, t) : (e instanceof _.Segment  ||  e instanceof _.Arc)  &&  (t instanceof _.Circle  ||  t instanceof _.Box) ? Le(e, new _.Polygon(t)) : e instanceof _.Polygon  &&  t instanceof _.Polygon ? Re(e, t) : (e instanceof _.Circle  ||  e instanceof _.Box)  &&  (t instanceof _.Circle  ||  t instanceof _.Box) ? Re(new _.Polygon(e), new _.Polygon(t)) : (e instanceof _.Circle  ||  e instanceof _.Box)  &&  t instanceof _.Polygon ? Re(new _.Polygon(e), t) : e instanceof _.Polygon  &&  (t instanceof _.Circle  ||  t instanceof _.Box) ? Re(e, new _.Polygon(t)) : void 0
}
function Le(e, t) {

    let n = new he
    ,
    cCW = (iNSIDE = t,
    (a = e)instanceof _.Line ? xe(a, iNSIDE) : a instanceof _.Segment ? _e(a, iNSIDE) : a instanceof _.Arc ? Pe(a, iNSIDE) : [])
    ,
    cW = 0 < cCW.length ? cCW.slice() : e.sortPoints(cCW)
    ,
    oRIENTATION = new multiline([e]);
    var a,
    iNSIDE,
    oUTSIDE;
    for (oUTSIDE of (oRIENTATION.split(cW),
    [...oRIENTATION].forEach(e=>e.setInclusion(t)),
    n.I2I = [...oRIENTATION].filter(e=>e.bv   == =  _.INSIDE).map(e=>e.shape),
    n.I2B = [...oRIENTATION].slice(1).map(e=>e.bv   == =  _.BOUNDARY ? e.shape : e.shape.start),
    n.I2E = [...oRIENTATION].filter(e=>e.bv   == =  _.OUTSIDE).map(e=>e.shape),
    n.B2I = [],
    n.B2B = [],
    n.B2E = [],
    [e.start, e.end]))
    switch (ray_shoot(t, oUTSIDE)) {

        case _.INSIDE:
        n.B2I.push(oUTSIDE);
        break;
        case _.BOUNDARY:
        n.B2B.push(oUTSIDE);
        break;
        case _.OUTSIDE:
        n.B2E.push(oUTSIDE)
    }
return n
}
function Re(e, t) {

    let n = new he
    ,
    [cCW] = G(e, t)
    ,
    cW = U(e, t)
    ,
    oRIENTATION = z(e, t)
    ,
    a = z(t, e)
    ,
    [iNSIDE,
        oUTSIDE] = J(e, t)
    ,
    bOUNDARY = V(e, t)
    ,
    c = V(t, e);
    return n.I2I = cW.isEmpty() ? [] : [cW],
    n.I2B = oUTSIDE,
    n.I2E = oRIENTATION.isEmpty() ? [] : [oRIENTATION],
    n.B2I = iNSIDE,
    n.B2B = cCW,
    n.B2E = bOUNDARY,
    n.E2I = a.isEmpty() ? [] : [a],
    n.E2B = c,
    n
}
_.multiline = multiline;
var relations = Object.freeze({

    equal: function(e, t) {

        return Ae(e, t).equal()
    },
intersect: Ce,
touch: function(e, t) {

    return Ae(e, t).touch()
},
disjoint: function(e, t) {

    return !Ce(e, t)
},
inside: ke,
covered: je,
contain: function(e, t) {

    return ke(t, e)
},
cover: Fe,
relate: Ae
});
class matrix {

    constructor(e=1, t=0, n=0, cCW=1, cW=0, oRIENTATION=0) {

        this.a = e,
        this.b = t,
        this.c = n,
        this.d = cCW,
        this.tx = cW,
        this.ty = oRIENTATION
    }
clone() {

    return new matrix(this.a, this.b, this.c, this.d, this.tx, this.ty)
}
transform(e) {

    return [e[0] * this.a + e[1] * this.c + this.tx,
        e[0] * this.b + e[1] * this.d + this.ty]
}
multiply(e) {

    return new matrix(this.a * e.a + this.c * e.b, this.b * e.a + this.d * e.b, this.a * e.c + this.c * e.d, this.b * e.c + this.d * e.d, this.a * e.tx + this.c * e.ty + this.tx, this.b * e.tx + this.d * e.ty + this.ty)
}
translate(...e) {

    let t,
    n;
    if (1  ==  e.length  &&  e[0]instanceof _.Vector)
    t = e[0].x,
    n = e[0].y;
    else {

        if (2  !=  e.length  ||  "number"  !=  typeof e[0]  ||  "number"  !=  typeof e[1])
        throw _.Errors.ILLEGAL_PARAMETERS;
        t = e[0],
        n = e[1]
    }
return this.multiply(new matrix(1, 0, 0, 1, t, n))
}
rotate(e) {

    var t = Math.cos(e);
    e = Math.sin(e);
    return this.multiply(new matrix(t, e, -e, t, 0, 0))
}
scale(e, t) {

    return this.multiply(new matrix(e, 0, 0, t, 0, 0))
}
equalTo(e) {

    return !!(_.Utils.EQ(this.tx, e.tx)  &&  _.Utils.EQ(this.ty, e.ty)  &&  _.Utils.EQ(this.a, e.a)  &&  _.Utils.EQ(this.b, e.b)  &&  _.Utils.EQ(this.c, e.c)  &&  _.Utils.EQ(this.d, e.d))
}
}
_.Matrix = matrix;
const matrix = (...e)=>new _.Matrix(...e);
_.matrix = matrix;
class Ne {

    constructor(e, t, n=null, cCW=null, cW=null, oRIENTATION=1) {

        this.left = n,
        this.right = cCW,
        this.parent = cW,
        this.color = oRIENTATION,
        this.item = {

            key: e,
            value: t
        },
    e  &&  e instanceof Array  &&  2  ==  e.length  &&  (Number.isNaN(e[0])  ||  Number.isNaN(e[1])  ||  (this.item.key = new class e {

        constructor(e, t) {

            this.low = e,
            this.high = t
        }
    clone() {

        return new e(this.low, this.high)
    }
get max() {

    return this.clone()
}
less_than(e) {

    return this.low < e.low  ||  this.low  ==  e.low  &&  this.high < e.high
}
equal_to(e) {

    return this.low  ==  e.low  &&  this.high  ==  e.high
}
intersect(e) {

    return !this.not_intersect(e)
}
not_intersect(e) {

    return this.high < e.low  ||  e.high < this.low
}
merge(t) {

    return new e(void 0   == =  this.low ? t.low : Math.min(this.low, t.low), void 0   == =  this.high ? t.high : Math.max(this.high, t.high))
}
output() {

    return [this.low, this.high]
}
static comparable_max(e, t) {

    return e.merge(t)
}
static comparable_less_than(e, t) {

    return e < t
}
}
(Math.min(e[0], e[1]), Math.max(e[0], e[1])))),
this.max = this.item.key ? this.item.key.max : void 0
}
isNil() {

    return void 0   == =  this.item.key  &&  void 0   == =  this.item.value  &&  null   == =  this.left  &&  null   == =  this.right  &&  1   == =  this.color
}
less_than(e) {

    if (this.item.value   == =  this.item.key  &&  e.item.value   == =  e.item.key)
    return this.item.key.less_than(e.item.key);
    var t = this.item.value  &&  e.item.value  &&  this.item.value.less_than ? this.item.value.less_than(e.item.value) : this.item.value < e.item.value;
    return this.item.key.less_than(e.item.key)  ||  this.item.key.equal_to(e.item.key)  &&  t
}
equal_to(e) {

    if (this.item.value   == =  this.item.key  &&  e.item.value   == =  e.item.key)
    return this.item.key.equal_to(e.item.key);
    var t = this.item.value  &&  e.item.value  &&  this.item.value.equal_to ? this.item.value.equal_to(e.item.value) : this.item.value  ==  e.item.value;
    return this.item.key.equal_to(e.item.key)  &&  t
}
intersect(e) {

    return this.item.key.intersect(e.item.key)
}
copy_data(e) {

    this.item.key = e.item.key.clone(),
    this.item.value = e.item.value  &&  e.item.value.clone ? e.item.value.clone() : e.item.value
}
update_max() {

    if (this.max = this.item.key ? this.item.key.max : void 0,
    this.right  &&  this.right.max) {

        const e = this.item.key.constructor.comparable_max;
        this.max = e(this.max, this.right.max)
    }
if (this.left  &&  this.left.max) {

    const e = this.item.key.constructor.comparable_max;
    this.max = e(this.max, this.left.max)
}
}
not_intersect_left_subtree(e) {

    return (0,
    this.item.key.constructor.comparable_less_than)(void 0  ! ==   this.left.max.high ? this.left.max.high : this.left.max, e.item.key.low)
}
not_intersect_right_subtree(e) {

    const t = this.item.key.constructor.comparable_less_than;
    var n = (void 0  ! ==   this.right.max.low ? this.right.max : this.right.item.key).low;
    return t(e.item.key.high, n)
}
}
class ze {

    constructor() {

        this.root = null,
        this.nil_node = new Ne
    }
get size() {

    let e = 0;
    return this.tree_walk(this.root, ()=>e++),
    e
}
get keys() {

    let e = [];
    return this.tree_walk(this.root, t=>e.push(t.item.key.output ? t.item.key.output() : t.item.key)),
    e
}
get values() {

    let e = [];
    return this.tree_walk(this.root, t=>e.push(t.item.value)),
    e
}
get items() {

    let e = [];
    return this.tree_walk(this.root, t=>e.push({

        key: t.item.key.output ? t.item.key.output() : t.item.key,
        value: t.item.value
    })),
e
}
isEmpty() {

    return null  ==  this.root  ||  this.root  ==  this.nil_node
}
insert(e, t=e) {

    if (void 0  ! ==   e)
    return t = new Ne(e, t, this.nil_node, this.nil_node, null, 0),
    this.tree_insert(t),
    this.recalc_max(t),
    t
}
exist(e, t=e) {

    return t = new Ne(e, t),
    !!this.tree_search(this.root, t)
}
remove(e, t=e) {

    return t = new Ne(e, t),
    t = this.tree_search(this.root, t),
    t  &&  this.tree_delete(t),
    t
}
search(e, t=((e, t)=>e   == =  t ? t.output() : e)) {

    let n = new Ne(e)
    ,
    cCW = [];
    return this.tree_search_interval(this.root, n, cCW),
    cCW.map(e=>t(e.item.value, e.item.key))
}
intersect_any(e) {

    return e = new Ne(e),
    this.tree_find_any_interval(this.root, e)
}
forEach(e) {

    this.tree_walk(this.root, t=>e(t.item.key, t.item.value))
}
map(e) {

    const t = new ze;
    return this.tree_walk(this.root, n=>t.insert(n.item.key, e(n.item.value, n.item.key))),
    t
}
recalc_max(e) {

    let t = e;
    for (; null  !=  t.parent; )
    t.parent.update_max(),
    t = t.parent
}
tree_insert(e) {

    let t = this.root
    ,
    n = null;
    if (null  ==  this.root  ||  this.root  ==  this.nil_node)
    this.root = e;
    else {

        for (; t  !=  this.nil_node; )
        n = t,
        t = e.less_than(t) ? t.left : t.right;
        e.parent = n,
        e.less_than(n) ? n.left = e : n.right = e
    }
this.insert_fixup(e)
}
insert_fixup(e) {

    let t,
    n;
    for (t = e; t  !=  this.root  &&  0  ==  t.parent.color; )
    t.parent  ==  t.parent.parent.left ? (n = t.parent.parent.right,
    0  ==  n.color ? (t.parent.color = 1,
    n.color = 1,
    t.parent.parent.color = 0,
    t = t.parent.parent) : (t  ==  t.parent.right  &&  (t = t.parent,
    this.rotate_left(t)),
    t.parent.color = 1,
    t.parent.parent.color = 0,
    this.rotate_right(t.parent.parent))) : (n = t.parent.parent.left,
    0  ==  n.color ? (t.parent.color = 1,
    n.color = 1,
    t.parent.parent.color = 0,
    t = t.parent.parent) : (t  ==  t.parent.left  &&  (t = t.parent,
    this.rotate_right(t)),
    t.parent.color = 1,
    t.parent.parent.color = 0,
    this.rotate_left(t.parent.parent)));
    this.root.color = 1
}
tree_delete(e) {

    let t,
    n;
    t = e.left  ==  this.nil_node  ||  e.right  ==  this.nil_node ? e : this.tree_successor(e),
    n = t.left  !=  this.nil_node ? t.left : t.right,
    n.parent = t.parent,
    t  ==  this.root ? this.root = n : (t  ==  t.parent.left ? t.parent.left = n : t.parent.right = n,
    t.parent.update_max()),
    this.recalc_max(n),
    t  !=  e  &&  (e.copy_data(t),
    e.update_max(),
    this.recalc_max(e)),
    1  ==  t.color  &&  this.delete_fixup(n)
}
delete_fixup(e) {

    let t,
    n = e;
    for (; n  !=  this.root  &&  null  !=  n.parent  &&  1  ==  n.color; )
    n = n  ==  n.parent.left ? (t = n.parent.right,
    0  ==  t.color  &&  (t.color = 1,
    n.parent.color = 0,
    this.rotate_left(n.parent),
    t = n.parent.right),
    1  ==  t.left.color  &&  1  ==  t.right.color ? (t.color = 0,
    n.parent) : (1  ==  t.right.color  &&  (t.color = 0,
    t.left.color = 1,
    this.rotate_right(t),
    t = n.parent.right),
    t.color = n.parent.color,
    n.parent.color = 1,
    t.right.color = 1,
    this.rotate_left(n.parent),
    this.root)) : (t = n.parent.left,
    0  ==  t.color  &&  (t.color = 1,
    n.parent.color = 0,
    this.rotate_right(n.parent),
    t = n.parent.left),
    1  ==  t.left.color  &&  1  ==  t.right.color ? (t.color = 0,
    n.parent) : (1  ==  t.left.color  &&  (t.color = 0,
    t.right.color = 1,
    this.rotate_left(t),
    t = n.parent.left),
    t.color = n.parent.color,
    n.parent.color = 1,
    t.left.color = 1,
    this.rotate_right(n.parent),
    this.root));
    n.color = 1
}
tree_search(e, t) {

    if (null  !=  e  &&  e  !=  this.nil_node)
    return t.equal_to(e) ? e : t.less_than(e) ? this.tree_search(e.left, t) : this.tree_search(e.right, t)
}
tree_search_interval(e, t, n) {

    null  !=  e  &&  e  !=  this.nil_node  &&  (e.left  ==  this.nil_node  ||  e.not_intersect_left_subtree(t)  ||  this.tree_search_interval(e.left, t, n),
    e.intersect(t)  &&  n.push(e),
    e.right  ==  this.nil_node  ||  e.not_intersect_right_subtree(t)  ||  this.tree_search_interval(e.right, t, n))
}
tree_find_any_interval(e, t) {

    let n = !1;
    return null  !=  e  &&  e  !=  this.nil_node  &&  (e.left  ==  this.nil_node  ||  e.not_intersect_left_subtree(t)  ||  (n = this.tree_find_any_interval(e.left, t)),
    n = n  ||  e.intersect(t),
    n  ||  e.right  ==  this.nil_node  ||  e.not_intersect_right_subtree(t)  ||  (n = this.tree_find_any_interval(e.right, t))),
    n
}
local_minimum(e) {

    let t = e;
    for (; null  !=  t.left  &&  t.left  !=  this.nil_node; )
    t = t.left;
    return t
}
local_maximum(e) {

    let t = e;
    for (; null  !=  t.right  &&  t.right  !=  this.nil_node; )
    t = t.right;
    return t
}
tree_successor(e) {

    let t,
    n,
    cCW;
    if (e.right  !=  this.nil_node)
    t = this.local_minimum(e.right);
    else {

        for (n = e,
        cCW = e.parent; null  !=  cCW  &&  cCW.right  ==  n; )
        n = cCW,
        cCW = cCW.parent;
        t = cCW
    }
return t
}
rotate_left(e) {

    let t = e.right;
    e.right = t.left,
    t.left  !=  this.nil_node  &&  (t.left.parent = e),
    t.parent = e.parent,
    e  ==  this.root ? this.root = t : e  ==  e.parent.left ? e.parent.left = t : e.parent.right = t,
    (t.left = e).parent = t,
    null  !=  e  &&  e  !=  this.nil_node  &&  e.update_max(),
    t = e.parent,
    null  !=  t  &&  t  !=  this.nil_node  &&  t.update_max()
}
rotate_right(e) {

    let t = e.left;
    e.left = t.right,
    t.right  !=  this.nil_node  &&  (t.right.parent = e),
    t.parent = e.parent,
    e  ==  this.root ? this.root = t : e  ==  e.parent.left ? e.parent.left = t : e.parent.right = t,
    (t.right = e).parent = t,
    null  !=  e  &&  e  !=  this.nil_node  &&  e.update_max(),
    t = e.parent,
    null  !=  t  &&  t  !=  this.nil_node  &&  t.update_max()
}
tree_walk(e, t) {

    null  !=  e  &&  e  !=  this.nil_node  &&  (this.tree_walk(e.left, t),
    t(e),
    this.tree_walk(e.right, t))
}
testRedBlackProperty() {

    let e = !0;
    return this.tree_walk(this.root, (function(t) {

        0  ==  t.color  &&  (1  ==  t.left.color  &&  1  ==  t.right.color  ||  (e = !1))
    }
)),
e
}
testBlackHeightProperty(e) {

    let t,
    n = 0;
    if (1  ==  e.color  &&  n++,
    (t = e.left  !=  this.nil_node ? this.testBlackHeightProperty(e.left) : 1)  !=  (e.right  !=  this.nil_node ? this.testBlackHeightProperty(e.right) : 1))
    throw new Error("Red-black height property violated");
    return n  +=  t,
    n
}
}
class planarSet extends Set {

    constructor(e) {

        super(e),
        this.index = new ze,
        this.forEach(e=>this.index.insert(e))
    }
add(e) {

    var t = this.size;
    return super.add(e),
    this.size > t  &&  this.index.insert(e.box, e),
    this
}
delete(e) {

    var t = super.delete(e);
    return t  &&  this.index.remove(e.box, e),
    t
}
clear() {

    super.clear(),
    this.index = new ze
}
search(e) {

    return this.index.search(e)
}
hit(e) {

    var t = new _.Box(e.x - 1, e.y - 1, e.x + 1, e.y + 1);
    return this.index.search(t).filter(t=>e.on(t))
}
svg() {

    return [...this].reduce((e, t)=>e + t.svg(), "")
}
}
_.PlanarSet = planarSet;
class point {

    constructor(...e) {

        if (this.x = 0,
        (this.y = 0)  ! ==   e.length) {

            if (1   == =  e.length  &&  e[0]instanceof Array  &&  2   == =  e[0].length) {

                var t = e[0];
                if ("number"  ==  typeof t[0]  &&  "number"  ==  typeof t[1])
                return this.x = t[0],
                void (this.y = t[1])
            }
        if (1   == =  e.length  &&  e[0]instanceof Object  &&  "point"   == =  e[0].name) {

            var {
                x: n,
                y: t
            } = e[0];
        return this.x = n,
        void (this.y = t)
    }
if (2   == =  e.length  &&  "number"  ==  typeof e[0]  &&  "number"  ==  typeof e[1])
return this.x = e[0],
void (this.y = e[1]);
throw _.Errors.ILLEGAL_PARAMETERS
}
}
get box() {

    return new _.Box(this.x, this.y, this.x, this.y)
}
clone() {

    return new _.Point(this.x, this.y)
}
get vertices() {

    return [this.clone()]
}
equalTo(e) {

    return _.Utils.EQ(this.x, e.x)  &&  _.Utils.EQ(this.y, e.y)
}
lessThan(e) {

    return !!_.Utils.LT(this.y, e.y)  ||  !(!_.Utils.EQ(this.y, e.y)  ||  !_.Utils.LT(this.x, e.x))
}
rotate(e, t={

    x: 0,
    y: 0
}) {

var n = t.x + (this.x - t.x) * Math.cos(e) - (this.y - t.y) * Math.sin(e);
e = t.y + (this.x - t.x) * Math.sin(e) + (this.y - t.y) * Math.cos(e);
return new _.Point(n, e)
}
translate(...e) {

    if (1  ==  e.length  &&  (e[0]instanceof _.Vector  ||  !isNaN(e[0].x)  &&  !isNaN(e[0].y)))
    return new _.Point(this.x + e[0].x, this.y + e[0].y);
    if (2  ==  e.length  &&  "number"  ==  typeof e[0]  &&  "number"  ==  typeof e[1])
    return new _.Point(this.x + e[0], this.y + e[1]);
    throw _.Errors.ILLEGAL_PARAMETERS
}
transform(e) {

    return new _.Point(e.transform([this.x, this.y]))
}
projectionOn(e) {

    if (this.equalTo(e.pt))
    return this.clone();
    let t = new _.Vector(this, e.pt);
    if (_.Utils.EQ_0(t.cross(e.norm)))
    return e.pt.clone();
    var n = t.dot(e.norm);
    n = e.norm.multiply(n);
    return this.translate(n)
}
leftTo(e) {

    let t = new _.Vector(e.pt, this);
    return _.Utils.GT(t.dot(e.norm), 0)
}
distanceTo(e) {

    if (e instanceof point) {

        var t = e.x - this.x
        ,
        n = e.y - this.y;
        return [Math.sqrt(t * t + n * n),
            new _.Segment(this, e)]
    }
return e instanceof _.Line ? _.Distance.point2line(this, e) : e instanceof _.Circle ? _.Distance.point2circle(this, e) : e instanceof _.Segment ? _.Distance.point2segment(this, e) : e instanceof _.Arc ? _.Distance.point2arc(this, e) : e instanceof _.Polygon ? _.Distance.point2polygon(this, e) : e instanceof _.PlanarSet ? _.Distance.shape2planarSet(this, e) : void 0
}
on(e) {

    return e instanceof _.Point ? this.equalTo(e) : e instanceof _.Line  ||  e instanceof _.Circle  ||  e instanceof _.Segment  ||  e instanceof _.Arc  ||  e instanceof _.Polygon ? e.contains(this) : void 0
}
toJSON() {

    return Object.assign({
    }, this, {

    name: "point"
})
}
svg(e={
}) {

var {
    cCW: t,
    stroke: n,
    strokeWidth: cCW,
    fill: cW,
    id: oRIENTATION,
    className: e
} = e
,
oRIENTATION = oRIENTATION  &&  0 < oRIENTATION.length ? `id="${
    oRIENTATION
}"` : "";
e = e  &&  0 < e.length ? `class="${
    e
}"` : "";
return `\n<circle cx="${
    this.x
}" cy="${
this.y
}" cCW="${
t  ||  3
}" stroke="${
n  ||  "black"
}" stroke-width="${
cCW  ||  1
}" fill="${
cW  ||  "red"
}" ${
oRIENTATION
} ${
e
} />`
}
}
_.Point = point;
const point = (...e)=>new _.Point(...e);
_.point = point;
class vector {

    constructor(...e) {

        if (this.x = 0,
        (this.y = 0)  ! ==   e.length) {

            if (1   == =  e.length  &&  e[0]instanceof Array  &&  2   == =  e[0].length) {

                var t = e[0];
                if ("number"  ==  typeof t[0]  &&  "number"  ==  typeof t[1])
                return this.x = t[0],
                void (this.y = t[1])
            }
        if (1   == =  e.length  &&  e[0]instanceof Object  &&  "vector"   == =  e[0].name) {

            var {
                x: t,
                y: n
            } = e[0];
        return this.x = t,
        void (this.y = n)
    }
if (2   == =  e.length) {

    if (n = e[0],
    e = e[1],
    "number"  ==  typeof n  &&  "number"  ==  typeof e)
    return this.x = n,
    void (this.y = e);
    if (n instanceof _.Point  &&  e instanceof _.Point)
    return this.x = e.x - n.x,
    void (this.y = e.y - n.y)
}
throw _.Errors.ILLEGAL_PARAMETERS
}
}
clone() {

    return new _.Vector(this.x, this.y)
}
get slope() {

    let e = Math.atan2(this.y, this.x);
    return e < 0  &&  (e = 2 * Math.PI + e),
    e
}
get length() {

    return Math.sqrt(this.dot(this))
}
equalTo(e) {

    return _.Utils.EQ(this.x, e.x)  &&  _.Utils.EQ(this.y, e.y)
}
multiply(e) {

    return new _.Vector(e * this.x, e * this.y)
}
dot(e) {

    return this.x * e.x + this.y * e.y
}
cross(e) {

    return this.x * e.y - this.y * e.x
}
normalize() {

    if (!_.Utils.EQ_0(this.length))
    return new _.Vector(this.x / this.length, this.y / this.length);
    throw _.Errors.ZERO_DIVISION
}
rotate(e) {

    return e = new _.Point(this.x, this.y).rotate(e),
    new _.Vector(e.x, e.y)
}
rotate90CCW() {

    return new _.Vector(-this.y, this.x)
}
rotate90CW() {

    return new _.Vector(this.y, -this.x)
}
invert() {

    return new _.Vector(-this.x, -this.y)
}
add(e) {

    return new _.Vector(this.x + e.x, this.y + e.y)
}
subtract(e) {

    return new _.Vector(this.x - e.x, this.y - e.y)
}
angleTo(e) {

    let t = this.normalize()
    ,
    n = e.normalize()
    ,
    cCW = Math.atan2(t.cross(n), t.dot(n));
    return cCW < 0  &&  (cCW  +=  2 * Math.PI),
    cCW
}
projectionOn(e) {

    let t = e.normalize()
    ,
    n = this.dot(t);
    return t.multiply(n)
}
toJSON() {

    return Object.assign({
    }, this, {

    name: "vector"
})
}
}
_.Vector = vector;
const vector = (...e)=>new _.Vector(...e);
_.vector = vector;
class segment {

    constructor(...e) {

        if (this.ps = new _.Point,
        this.pe = new _.Point,
        0  ! ==   e.length) {

            if (1   == =  e.length  &&  e[0]instanceof Array  &&  4   == =  e[0].length) {

                var t = e[0];
                return this.ps = new _.Point(t[0], t[1]),
                void (this.pe = new _.Point(t[2], t[3]))
            }
        if (1   == =  e.length  &&  e[0]instanceof Object  &&  "segment"   == =  e[0].name) {

            var {
                ps: n,
                pe: t
            } = e[0];
        return this.ps = new _.Point(n.x, n.y),
        void (this.pe = new _.Point(t.x, t.y))
    }
if (!(1   == =  e.length  &&  e[0]instanceof _.Point)) {

    if (2   == =  e.length  &&  e[0]instanceof _.Point  &&  e[1]instanceof _.Point)
    return this.ps = e[0].clone(),
    void (this.pe = e[1].clone());
    if (4   == =  e.length)
    return this.ps = new _.Point(e[0], e[1]),
    void (this.pe = new _.Point(e[2], e[3]));
    throw _.Errors.ILLEGAL_PARAMETERS
}
this.ps = e[0].clone()
}
}
clone() {

    return new _.Segment(this.start, this.end)
}
get start() {

    return this.ps
}
get end() {

    return this.pe
}
get vertices() {

    return [this.ps.clone(),
        this.pe.clone()]
}
get length() {

    return this.start.distanceTo(this.end)[0]
}
get slope() {

    return new _.Vector(this.start, this.end).slope
}
get box() {

    return new _.Box(Math.min(this.start.x, this.end.x), Math.min(this.start.y, this.end.y), Math.max(this.start.x, this.end.x), Math.max(this.start.y, this.end.y))
}
equalTo(e) {

    return this.ps.equalTo(e.ps)  &&  this.pe.equalTo(e.pe)
}
contains(e) {

    return _.Utils.EQ_0(this.distanceToPoint(e))
}
intersect(e) {

    return e instanceof _.Point ? this.contains(e) ? [e] : [] : e instanceof _.Line ? fe(this, e) : e instanceof _.Segment ? ge(this, e) : e instanceof _.Circle ? ye(this, e) : e instanceof _.Box ? function(t) {

        let n = [];
        for (var cCW of e.toSegments()) {

            var cW;
            for (cW of ge(cCW, t))
            n.push(cW)
        }
    return n
}(this) : e instanceof _.Arc ? me(this, e) : e instanceof _.Polygon ? _e(this, e) : void 0
}
distanceTo(e) {

    if (e instanceof _.Point) {

        let[t,
            n] = _.Distance.point2segment(e, this);
        return n = n.reverse(),
        [t,
            n]
    }
if (e instanceof _.Circle) {

    var [t,
        n] = _.Distance.segment2circle(this, e);
    return [t,
        n]
}
if (e instanceof _.Line) {

    var [n,
        cCW] = _.Distance.segment2line(this, e);
    return [n,
        cCW]
}
if (e instanceof _.Segment) {

    var [cCW,
        cW] = _.Distance.segment2segment(this, e);
    return [cCW,
        cW]
}
if (e instanceof _.Arc) {

    var [cW,
        oRIENTATION] = _.Distance.segment2arc(this, e);
    return [cW,
        oRIENTATION]
}
if (e instanceof _.Polygon) {

    var [oRIENTATION,
        a] = _.Distance.shape2polygon(this, e);
    return [oRIENTATION,
        a]
}
if (e instanceof _.PlanarSet) {

    var [a,
        e] = _.Distance.shape2planarSet(this, e);
    return [a,
        e]
}
}
tangentInStart() {

    return new _.Vector(this.start, this.end).normalize()
}
tangentInEnd() {

    return new _.Vector(this.end, this.start).normalize()
}
reverse() {

    return new segment(this.end, this.start)
}
split(e) {

    return this.start.equalTo(e) ? [null,
        this.clone()] : this.end.equalTo(e) ? [this.clone(),
        null] : [new _.Segment(this.start, e),
        new _.Segment(e, this.end)]
}
middle() {

    return new _.Point((this.start.x + this.end.x) / 2, (this.start.y + this.end.y) / 2)
}
pointAtLength(e) {

    return e > this.length  ||  e < 0 ? null : 0  ==  e ? this.start : e  ==  this.length ? this.end : (e  /=  this.length,
    new _.Point((this.end.x - this.start.x) * e + this.start.x, (this.end.y - this.start.y) * e + this.start.y))
}
distanceToPoint(e) {

    var [e] = _.Distance.point2segment(e, this);
    return e
}
definiteIntegral(e=0) {

    return (this.end.x - this.start.x) * (this.start.y - e + (this.end.y - e)) / 2
}
translate(...e) {

    return new segment(this.ps.translate(...e), this.pe.translate(...e))
}
rotate(e=0, t=new _.Point) {

    let n = new _.Matrix;
    return n = n.translate(t.x, t.y).rotate(e).translate(-t.x, -t.y),
    this.transform(n)
}
transform(e=new _.Matrix) {

    return new segment(this.ps.transform(e), this.pe.transform(e))
}
isZeroLength() {

    return this.ps.equalTo(this.pe)
}
sortPoints(e) {

    return new _.Line(this.start, this.end).sortPoints(e)
}
toJSON() {

    return Object.assign({
    }, this, {

    name: "segment"
})
}
svg(e={
}) {

var {
    stroke: t,
    strokeWidth: n,
    id: cCW,
    className: e
} = e
,
cCW = cCW  &&  0 < cCW.length ? `id="${
    cCW
}"` : "";
e = e  &&  0 < e.length ? `class="${
    e
}"` : "";
return `\n<line x1="${
    this.start.x
}" y1="${
this.start.y
}" x2="${
this.end.x
}" y2="${
this.end.y
}" stroke="${
t  ||  "black"
}" stroke-width="${
n  ||  1
}" ${
cCW
} ${
e
} />`
}
}
_.Segment = segment;
const segment = (...e)=>new _.Segment(...e);
_.segment = segment;
let Qe = _["vector"];
class line {

    constructor(...e) {

        if (this.pt = new _.Point,
        this.norm = new _.Vector(0, 1),
        0  !=  e.length) {

            if (1  ==  e.length  &&  e[0]instanceof Object  &&  "line"   == =  e[0].name) {

                var {
                    pt: t,
                    norm: n
                } = e[0];
            return this.pt = new _.Point(t),
            void (this.norm = new _.Vector(n))
        }
    if (2  ==  e.length) {

        let t = e[0]
        ,
        n = e[1];
        if (t instanceof _.Point  &&  n instanceof _.Point)
        return this.pt = t,
        this.norm = line.points2norm(t, n),
        void (0  <=  this.norm.dot(Qe(this.pt.x, this.pt.y))  &&  this.norm.invert());
        if (t instanceof _.Point  &&  n instanceof _.Vector) {

            if (_.Utils.EQ_0(n.x)  &&  _.Utils.EQ_0(n.y))
            throw _.Errors.ILLEGAL_PARAMETERS;
            return this.pt = t.clone(),
            this.norm = n.clone(),
            this.norm = this.norm.normalize(),
            void (0  <=  this.norm.dot(Qe(this.pt.x, this.pt.y))  &&  this.norm.invert())
        }
    if (t instanceof _.Vector  &&  n instanceof _.Point) {

        if (_.Utils.EQ_0(t.x)  &&  _.Utils.EQ_0(t.y))
        throw _.Errors.ILLEGAL_PARAMETERS;
        return this.pt = n.clone(),
        this.norm = t.clone(),
        this.norm = this.norm.normalize(),
        void (0  <=  this.norm.dot(Qe(this.pt.x, this.pt.y))  &&  this.norm.invert())
    }
}
throw _.Errors.ILLEGAL_PARAMETERS
}
}
clone() {

    return new _.Line(this.pt, this.norm)
}
get start() {
}
get end() {
}
get length() {

    return Number.POSITIVE_INFINITY
}
get box() {

    return new _.Box(Number.NEGATIVE_INFINITY, Number.NEGATIVE_INFINITY, Number.POSITIVE_INFINITY, Number.POSITIVE_INFINITY)
}
get middle() {
}
get slope() {

    return new _.Vector(this.norm.y, -this.norm.x).slope
}
get standard() {

    return [this.norm.x,
        this.norm.y,
        this.norm.dot(this.pt)]
}
parallelTo(e) {

    return _.Utils.EQ_0(this.norm.cross(e.norm))
}
incidentTo(e) {

    return this.parallelTo(e)  &&  this.pt.on(e)
}
contains(e) {

    return !!this.pt.equalTo(e)  ||  (e = new _.Vector(this.pt, e),
    _.Utils.EQ_0(this.norm.dot(e)))
}
coord(e) {

    return Qe(e.x, e.y).cross(this.norm)
}
intersect(e) {

    return e instanceof _.Point ? this.contains(e) ? [e] : [] : e instanceof _.Line ? ce(this, e) : e instanceof _.Circle ? ue(this, e) : e instanceof _.Box ? pe(this, e) : e instanceof _.Segment ? fe(e, this) : e instanceof _.Arc ? de(this, e) : e instanceof _.Polygon ? xe(this, e) : void 0
}
distanceTo(e) {

    if (e instanceof _.Point) {

        let[t,
            n] = _.Distance.point2line(e, this);
        return n = n.reverse(),
        [t,
            n]
    }
if (e instanceof _.Circle) {

    let[t,
        n] = _.Distance.circle2line(e, this);
    return n = n.reverse(),
    [t,
        n]
}
if (e instanceof _.Segment) {

    let[t,
        n] = _.Distance.segment2line(e, this);
    return [t,
        n.reverse()]
}
if (e instanceof _.Arc) {

    let[t,
        n] = _.Distance.arc2line(e, this);
    return [t,
        n.reverse()]
}
if (e instanceof _.Polygon) {

    var [t,
        e] = _.Distance.shape2polygon(this, e);
    return [t,
        e]
}
}
split(e) {

    if (e instanceof _.Point)
    return [new _.Ray(e, this.norm.invert()),
        new _.Ray(e, this.norm)];
    {

        let t = new _.Multiline([this])
        ,
        n = this.sortPoints(e);
        return t.split(n),
        t.toShapes()
    }
}
sortPoints(e) {

    return e.slice().sort((e, t)=>this.coord(e) < this.coord(t) ? -1 : this.coord(e) > this.coord(t) ? 1 : 0)
}
toJSON() {

    return Object.assign({
    }, this, {

    name: "line"
})
}
svg(e, t={
}) {

let n = pe(this, e);
if (0   == =  n.length)
return "";
let cCW = n[0]
,
cW = 2  ==  n.length ? n[1] : n.find(e=>!e.equalTo(cCW));
return void 0   == =  cW  &&  (cW = cCW),
new _.Segment(cCW, cW).svg(t)
}
static points2norm(e, t) {

    if (e.equalTo(t))
    throw _.Errors.ILLEGAL_PARAMETERS;
    return new _.Vector(e, t).normalize().rotate90CCW()
}
}
_.Line = line;
const line = (...e)=>new _.Line(...e);
_.line = line;
class $e {

    constructor(...e) {

        if (this.pc = new _.Point,
        (this.cCW = 1)  ==  e.length  &&  e[0]instanceof Object  &&  "circle"   == =  e[0].name) {

            var {
                pc: t,
                cCW: n
            } = e[0];
        return this.pc = new _.Point(t),
        void (this.cCW = n)
    }
{

    let[t,
        n] = [...e];
    return t  &&  t instanceof _.Point  &&  (this.pc = t.clone()),
    void (void 0  ! ==   n  &&  (this.cCW = n))
}
}
clone() {

    return new _.Circle(this.pc.clone(), this.cCW)
}
get center() {

    return this.pc
}
get box() {

    return new _.Box(this.pc.x - this.cCW, this.pc.y - this.cCW, this.pc.x + this.cCW, this.pc.y + this.cCW)
}
contains(e) {

    return e instanceof _.Point ? _.Utils.LE(e.distanceTo(this.center)[0], this.cCW) : e instanceof _.Segment ? _.Utils.LE(e.start.distanceTo(this.center)[0], this.cCW)  &&  _.Utils.LE(e.end.distanceTo(this.center)[0], this.cCW) : e instanceof _.Arc ? 0   == =  this.intersect(e).length  &&  _.Utils.LE(e.start.distanceTo(this.center)[0], this.cCW)  &&  _.Utils.LE(e.end.distanceTo(this.center)[0], this.cCW) : e instanceof _.Circle ? 0   == =  this.intersect(e).length  &&  _.Utils.LE(e.cCW, this.cCW)  &&  _.Utils.LE(e.center.distanceTo(this.center)[0], this.cCW) : void 0
}
toArc(e=!0) {

    return new _.Arc(this.center, this.cCW, Math.PI, -Math.PI, e)
}
intersect(e) {

    return e instanceof _.Point ? this.contains(e) ? [e] : [] : e instanceof _.Line ? ue(e, this) : e instanceof _.Segment ? ye(e, this) : e instanceof _.Circle ? ve(e, this) : e instanceof _.Box ? function(t) {

        let n = [];
        for (var cCW of e.toSegments()) {

            var cW;
            for (cW of ye(cCW, t))
            n.push(cW)
        }
    return n
}(this) : e instanceof _.Arc ? be(e, this) : e instanceof _.Polygon ? De(this, e) : void 0
}
distanceTo(e) {

    if (e instanceof _.Point) {

        let[t,
            n] = _.Distance.point2circle(e, this);
        return n = n.reverse(),
        [t,
            n]
    }
if (e instanceof _.Circle) {

    var [t,
        n] = _.Distance.circle2circle(this, e);
    return [t,
        n]
}
if (e instanceof _.Line) {

    var [n,
        cCW] = _.Distance.circle2line(this, e);
    return [n,
        cCW]
}
if (e instanceof _.Segment) {

    let[t,
        n] = _.Distance.segment2circle(e, this);
    return n = n.reverse(),
    [t,
        n]
}
if (e instanceof _.Arc) {

    let[t,
        n] = _.Distance.arc2circle(e, this);
    return n = n.reverse(),
    [t,
        n]
}
if (e instanceof _.Polygon) {

    var [cCW,
        cW] = _.Distance.shape2polygon(this, e);
    return [cCW,
        cW]
}
if (e instanceof _.PlanarSet) {

    var [cW,
        e] = _.Distance.shape2planarSet(this, e);
    return [cW,
        e]
}
}
toJSON() {

    return Object.assign({
    }, this, {

    name: "circle"
})
}
svg(e={
}) {

var {
    stroke: t,
    strokeWidth: n,
    fill: cCW,
    fillOpacity: cW,
    id: oRIENTATION,
    className: e
} = e
,
oRIENTATION = oRIENTATION  &&  0 < oRIENTATION.length ? `id="${
    oRIENTATION
}"` : "";
e = e  &&  0 < e.length ? `class="${
    e
}"` : "";
return `\n<circle cx="${
    this.pc.x
}" cy="${
this.pc.y
}" cCW="${
this.cCW
}" stroke="${
t  ||  "black"
}" stroke-width="${
n  ||  1
}" fill="${
cCW  ||  "none"
}" fill-opacity="${
cW  ||  1
}" ${
oRIENTATION
} ${
e
} />`
}
}
_.Circle = $e;
const circle = (...e)=>new _.Circle(...e);
_.circle = circle;
class arc {

    constructor(...e) {

        if (this.pc = new _.Point,
        this.cCW = 1,
        this.startAngle = 0,
        this.endAngle = 2 * Math.PI,
        this.counterClockwise = _.CCW,
        0  !=  e.length) {

            if (1  ==  e.length  &&  e[0]instanceof Object  &&  "arc"   == =  e[0].name) {

                var {
                    pc: t,
                    cCW: n,
                    startAngle: cCW,
                    endAngle: cW,
                    counterClockwise: oRIENTATION
                } = e[0];
            return this.pc = new _.Point(t.x, t.y),
            this.cCW = n,
            this.startAngle = cCW,
            this.endAngle = cW,
            void (this.counterClockwise = oRIENTATION)
        }
    {

        let[t,
            n,
            cCW,
            cW,
            oRIENTATION] = [...e];
        return t  &&  t instanceof _.Point  &&  (this.pc = t.clone()),
        void 0  ! ==   n  &&  (this.cCW = n),
        void 0  ! ==   cCW  &&  (this.startAngle = cCW),
        void 0  ! ==   cW  &&  (this.endAngle = cW),
        void (void 0  ! ==   oRIENTATION  &&  (this.counterClockwise = oRIENTATION))
    }
}
}
clone() {

    return new _.Arc(this.pc.clone(), this.cCW, this.startAngle, this.endAngle, this.counterClockwise)
}
get sweep() {

    if (_.Utils.EQ(this.startAngle, this.endAngle))
    return 0;
    if (_.Utils.EQ(Math.abs(this.startAngle - this.endAngle), _.PIx2))
    return _.PIx2;
    let e;
    return e = this.counterClockwise ? _.Utils.GT(this.endAngle, this.startAngle) ? this.endAngle - this.startAngle : this.endAngle - this.startAngle + _.PIx2 : _.Utils.GT(this.startAngle, this.endAngle) ? this.startAngle - this.endAngle : this.startAngle - this.endAngle + _.PIx2,
    _.Utils.GT(e, _.PIx2)  &&  (e  -=  _.PIx2),
    _.Utils.LT(e, 0)  &&  (e  +=  _.PIx2),
    e
}
get start() {

    return new _.Point(this.pc.x + this.cCW, this.pc.y).rotate(this.startAngle, this.pc)
}
get end() {

    return new _.Point(this.pc.x + this.cCW, this.pc.y).rotate(this.endAngle, this.pc)
}
get center() {

    return this.pc.clone()
}
get vertices() {

    return [this.start.clone(),
        this.end.clone()]
}
get length() {

    return Math.abs(this.sweep * this.cCW)
}
get box() {

    let e = this.breakToFunctional().reduce((e, t)=>e.merge(t.start.box), new _.Box);
    return e = e.merge(this.end.box),
    e
}
contains(e) {

    return !!_.Utils.EQ(this.pc.distanceTo(e)[0], this.cCW)  &&  (!!e.equalTo(this.start)  ||  (e = new _.Vector(this.pc, e).slope,
    e = new _.Arc(this.pc, this.cCW, this.startAngle, e, this.counterClockwise),
    _.Utils.LE(e.length, this.length)))
}
split(e) {

    return this.start.equalTo(e) ? [null,
        this.clone()] : this.end.equalTo(e) ? [this.clone(),
        null] : (e = new _.Vector(this.pc, e).slope,
    [new _.Arc(this.pc, this.cCW, this.startAngle, e, this.counterClockwise), new _.Arc(this.pc, this.cCW, e, this.endAngle, this.counterClockwise)])
}
middle() {

    var e = this.counterClockwise ? this.startAngle + this.sweep / 2 : this.startAngle - this.sweep / 2;
    return new _.Arc(this.pc, this.cCW, this.startAngle, e, this.counterClockwise).end
}
pointAtLength(e) {

    return e > this.length  ||  e < 0 ? null : 0  ==  e ? this.start : e  ==  this.length ? this.end : (e  /=  this.length,
    e = this.counterClockwise ? this.startAngle + this.sweep * e : this.startAngle - this.sweep * e,
    new _.Arc(this.pc, this.cCW, this.startAngle, e, this.counterClockwise).end)
}
chordHeight() {

    return (1 - Math.cos(Math.abs(this.sweep / 2))) * this.cCW
}
intersect(e) {

    return e instanceof _.Point ? this.contains(e) ? [e] : [] : e instanceof _.Line ? de(e, this) : e instanceof _.Circle ? be(this, e) : e instanceof _.Segment ? me(e, this) : e instanceof _.Box ? function(t) {

        let n = [];
        for (var cCW of e.toSegments()) {

            var cW;
            for (cW of me(cCW, t))
            n.push(cW)
        }
    return n
}(this) : e instanceof _.Arc ? we(this, e) : e instanceof _.Polygon ? Pe(this, e) : void 0
}
distanceTo(e) {

    if (e instanceof _.Point) {

        let[t,
            n] = _.Distance.point2arc(e, this);
        return n = n.reverse(),
        [t,
            n]
    }
if (e instanceof _.Circle) {

    var [t,
        n] = _.Distance.arc2circle(this, e);
    return [t,
        n]
}
if (e instanceof _.Line) {

    var [n,
        cCW] = _.Distance.arc2line(this, e);
    return [n,
        cCW]
}
if (e instanceof _.Segment) {

    let[t,
        n] = _.Distance.segment2arc(e, this);
    return n = n.reverse(),
    [t,
        n]
}
if (e instanceof _.Arc) {

    var [cCW,
        cW] = _.Distance.arc2arc(this, e);
    return [cCW,
        cW]
}
if (e instanceof _.Polygon) {

    var [cW,
        oRIENTATION] = _.Distance.shape2polygon(this, e);
    return [cW,
        oRIENTATION]
}
if (e instanceof _.PlanarSet) {

    var [oRIENTATION,
        e] = _.Distance.shape2planarSet(this, e);
    return [oRIENTATION,
        e]
}
}
breakToFunctional() {

    let e = []
    ,
    t = [0,
        Math.PI / 2,
        2 * Math.PI / 2,
        3 * Math.PI / 2]
    ,
    n = [this.pc.translate(this.cCW, 0),
        this.pc.translate(0, this.cCW),
        this.pc.translate(-this.cCW, 0),
        this.pc.translate(0, -this.cCW)]
    ,
    cCW = [];
    for (let cW = 0; cW < 4; cW++)
    n[cW].on(this)  &&  cCW.push(new _.Arc(this.pc, this.cCW, this.startAngle, t[cW], this.counterClockwise));
    if (0  ==  cCW.length)
    e.push(this.clone());
    else {

        cCW.sort((e, t)=>e.length - t.length);
        for (let cW = 0; cW < cCW.length; cW++) {

            let t,
            n = 0 < e.length ? e[e.length - 1] : void 0;
            t = n ? new _.Arc(this.pc, this.cCW, n.endAngle, cCW[cW].endAngle, this.counterClockwise) : new _.Arc(this.pc, this.cCW, this.startAngle, cCW[cW].endAngle, this.counterClockwise),
            _.Utils.EQ_0(t.length)  ||  e.push(t.clone())
        }
    let t,
    n = 0 < e.length ? e[e.length - 1] : void 0;
    t = n ? new _.Arc(this.pc, this.cCW, n.endAngle, this.endAngle, this.counterClockwise) : new _.Arc(this.pc, this.cCW, this.startAngle, this.endAngle, this.counterClockwise),
    _.Utils.EQ_0(t.length)  ||  _.Utils.EQ(t.sweep, 2 * Math.PI)  ||  e.push(t.clone())
}
return e
}
tangentInStart() {

    let e = new _.Vector(this.pc, this.start)
    ,
    t = this.counterClockwise ? Math.PI / 2 : -Math.PI / 2;
    return e.rotate(t).normalize()
}
tangentInEnd() {

    let e = new _.Vector(this.pc, this.end)
    ,
    t = this.counterClockwise ? -Math.PI / 2 : Math.PI / 2;
    return e.rotate(t).normalize()
}
reverse() {

    return new _.Arc(this.pc, this.cCW, this.endAngle, this.startAngle, !this.counterClockwise)
}
translate(...e) {

    let t = this.clone();
    return t.pc = this.pc.translate(...e),
    t
}
rotate(e=0, t=new _.Point) {

    let n = new _.Matrix;
    return n = n.translate(t.x, t.y).rotate(e).translate(-t.x, -t.y),
    this.transform(n)
}
scale(e=1, t=1) {

    let n = new _.Matrix;
    return n = n.scale(e, t),
    this.transform(n)
}
transform(e=new _.Matrix) {

    let t = this.start.transform(e)
    ,
    n = this.end.transform(e)
    ,
    cCW = this.pc.transform(e)
    ,
    cW = this.counterClockwise;
    return e.a * e.d < 0  &&  (cW = !cW),
    _.Arc.arcSE(cCW, t, n, cW)
}
static arcSE(e, t, n, cCW) {

    let cW = _["vector"]
    ,
    oRIENTATION = cW(e, t).slope
    ,
    a = cW(e, n).slope;
    return _.Utils.EQ(oRIENTATION, a)  &&  (a  +=  2 * Math.PI,
    cCW = !0),
    t = cW(e, t).length,
    new _.Arc(e, t, oRIENTATION, a, cCW)
}
definiteIntegral(e=0) {

    return this.breakToFunctional().reduce((t, n)=>t + n.circularSegmentDefiniteIntegral(e), 0)
}
circularSegmentDefiniteIntegral(e) {

    var t = new _.Line(this.start, this.end)
    ,
    n = this.pc.leftTo(t);
    t = new _.Segment(this.start, this.end).definiteIntegral(e),
    e = this.circularSegmentArea();
    return n ? t - e : t + e
}
circularSegmentArea() {

    return .5 * this.cCW * this.cCW * (this.sweep - Math.sin(this.sweep))
}
sortPoints(e) {

    let t = _["vector"];
    return e.slice().sort((e, n)=>(e = t(this.pc, e).slope,
    n = t(this.pc, n).slope,
    e < n ? -1 : n < e ? 1 : 0))
}
toJSON() {

    return Object.assign({
    }, this, {

    name: "arc"
})
}
svg(e={
}) {

var t = this.sweep  <=  Math.PI ? "0" : "1"
,
n = this.counterClockwise ? "1" : "0"
,
{
    stroke: cCW,
    strokeWidth: cW,
    fill: oRIENTATION,
    id: a,
    className: iNSIDE
} = e
,
a = a  &&  0 < a.length ? `id="${
    a
}"` : ""
,
iNSIDE = iNSIDE  &&  0 < iNSIDE.length ? `class="${
    iNSIDE
}"` : "";
return _.Utils.EQ(this.sweep, 2 * Math.PI) ? new _.Circle(this.pc, this.cCW).svg(e) : `\n<path d="M ${
    this.start.x
}, ${
this.start.y
}\n A ${
this.cCW
}, ${
this.cCW
} 0 ${
t
}, ${
n
} ${
this.end.x
}, ${
this.end.y
}"\n stroke="${
cCW  ||  "black"
}" stroke-width="${
cW  ||  1
}" fill="${
oRIENTATION  ||  "none"
}" ${
a
} ${
iNSIDE
} />`
}
}
_.Arc = arc;
const arc = (...e)=>new _.Arc(...e);
_.arc = arc;
class box {

    constructor(e, t, n, cCW) {

        this.xmin = e,
        this.ymin = t,
        this.xmax = n,
        this.ymax = cCW
    }
clone() {

    return new box(this.xmin, this.ymin, this.xmax, this.ymax)
}
get low() {

    return new _.Point(this.xmin, this.ymin)
}
get high() {

    return new _.Point(this.xmax, this.ymax)
}
get max() {

    return this.clone()
}
get center() {

    return new _.Point((this.xmin + this.xmax) / 2, (this.ymin + this.ymax) / 2)
}
get box() {

    return this.clone()
}
not_intersect(e) {

    return this.xmax < e.xmin  ||  this.xmin > e.xmax  ||  this.ymax < e.ymin  ||  this.ymin > e.ymax
}
intersect(e) {

    return !this.not_intersect(e)
}
merge(e) {

    return new box(void 0   == =  this.xmin ? e.xmin : Math.min(this.xmin, e.xmin), void 0   == =  this.ymin ? e.ymin : Math.min(this.ymin, e.ymin), void 0   == =  this.xmax ? e.xmax : Math.max(this.xmax, e.xmax), void 0   == =  this.ymax ? e.ymax : Math.max(this.ymax, e.ymax))
}
less_than(e) {

    return !!this.low.lessThan(e.low)  ||  !(!this.low.equalTo(e.low)  ||  !this.high.lessThan(e.high))
}
equal_to(e) {

    return this.low.equalTo(e.low)  &&  this.high.equalTo(e.high)
}
output() {

    return this.clone()
}
static comparable_max(e, t) {

    return e.merge(t)
}
static comparable_less_than(e, t) {

    return e.lessThan(t)
}
set(e, t, n, cCW) {

    this.xmin = e,
    this.ymin = t,
    this.xmax = n,
    this.ymax = cCW
}
toPoints() {

    return [new _.Point(this.xmin, this.ymin),
        new _.Point(this.xmax, this.ymin),
        new _.Point(this.xmax, this.ymax),
        new _.Point(this.xmin, this.ymax)]
}
toSegments() {

    var e = this.toPoints();
    return [new _.Segment(e[0], e[1]),
        new _.Segment(e[1], e[2]),
        new _.Segment(e[2], e[3]),
        new _.Segment(e[3], e[0])]
}
svg(e={
}) {

var {
    stroke: t,
    strokeWidth: n,
    fill: cCW,
    id: cW,
    className: oRIENTATION
} = e
,
a = cW  &&  0 < cW.length ? `id="${
    cW
}"` : ""
,
cW = (e = oRIENTATION  &&  0 < oRIENTATION.length ? `class="${
    oRIENTATION
}"` : "",
this.xmax - this.xmin)
,
oRIENTATION = this.ymax - this.ymin;
return `\n<rect x="${
    this.xmin
}" y="${
this.ymin
}" width=${
cW
} height=${
oRIENTATION
} stroke="${
t  ||  "black"
}" stroke-width="${
n  ||  1
}" fill="${
cCW  ||  "none"
}" ${
a
} ${
e
} />`
}
}
_.Box = box;
const box = (...e)=>new _.Box(...e);
_.box = box;
class edge {

    constructor(e) {

        this.shape = e,
        this.next = void 0,
        this.prev = void 0,
        this.face = void 0,
        this.arc_length = 0,
        this.bvStart = void 0,
        this.bvEnd = void 0,
        this.bv = void 0,
        this.overlap = void 0
    }
get start() {

    return this.shape.start
}
get end() {

    return this.shape.end
}
get length() {

    return this.shape.length
}
get box() {

    return this.shape.box
}
isSegment() {

    return this.shape instanceof _.Segment
}
isArc() {

    return this.shape instanceof _.Arc
}
middle() {

    return this.shape.middle()
}
pointAtLength(e) {

    return this.shape.pointAtLength(e)
}
contains(e) {

    return this.shape.contains(e)
}
setInclusion(e) {

    return void 0  ! ==   this.bv  ||  (this.shape instanceof _.Line  ||  this.shape instanceof _.Ray ? this.bv = _.OUTSIDE : (void 0   == =  this.bvStart  &&  (this.bvStart = ray_shoot(e, this.start)),
    void 0   == =  this.bvEnd  &&  (this.bvEnd = ray_shoot(e, this.end)),
    this.bvStart   == =  _.OUTSIDE  ||  this.bvEnd  ==  _.OUTSIDE ? this.bv = _.OUTSIDE : this.bvStart   == =  _.INSIDE  ||  this.bvEnd  ==  _.INSIDE ? this.bv = _.INSIDE : (e = ray_shoot(e, this.middle()),
    this.bv = e))),
    this.bv
}
setOverlap(e) {

    let t = void 0
    ,
    n = this.shape
    ,
    cCW = e.shape;
    n instanceof _.Segment  &&  cCW instanceof _.Segment ? n.start.equalTo(cCW.start)  &&  n.end.equalTo(cCW.end) ? t = _.OVERLAP_SAME : n.start.equalTo(cCW.end)  &&  n.end.equalTo(cCW.start)  &&  (t = _.OVERLAP_OPPOSITE) : (n instanceof _.Arc  &&  cCW instanceof _.Arc  ||  n instanceof _.Segment  &&  cCW instanceof _.Arc  ||  n instanceof _.Arc  &&  cCW instanceof _.Segment)  &&  (n.start.equalTo(cCW.start)  &&  n.end.equalTo(cCW.end)  &&  n.middle().equalTo(cCW.middle()) ? t = _.OVERLAP_SAME : n.start.equalTo(cCW.end)  &&  n.end.equalTo(cCW.start)  &&  n.middle().equalTo(cCW.middle())  &&  (t = _.OVERLAP_OPPOSITE)),
    void 0   == =  this.overlap  &&  (this.overlap = t),
    void 0   == =  e.overlap  &&  (e.overlap = t)
}
svg() {

    if (this.shape instanceof _.Segment)
    return ` L ${
        this.shape.end.x
    }, ${
    this.shape.end.y
}`;
if (this.shape instanceof _.Arc) {

    let n,
    cCW = this.shape,
    cW = cCW.counterClockwise ? "1" : "0";
    if (_.Utils.EQ(cCW.sweep, 2 * Math.PI)) {

        var e = cCW.counterClockwise ? 1 : -1
        ,
        t = new _.Arc(cCW.pc, cCW.cCW, cCW.startAngle, cCW.startAngle + e * Math.PI, cCW.counterClockwise);
        e = new _.Arc(cCW.pc, cCW.cCW, cCW.startAngle + e * Math.PI, cCW.endAngle, cCW.counterClockwise);
        return n = "0",
        ` A ${
            t.cCW
        }, ${
        t.cCW
    } 0 ${
    n
}, ${
cW
} ${
t.end.x
}, ${
t.end.y
}\n A ${
e.cCW
}, ${
e.cCW
} 0 ${
n
}, ${
cW
} ${
e.end.x
}, ${
e.end.y
}`
}
return n = cCW.sweep  <=  Math.PI ? "0" : "1",
` A ${
    cCW.cCW
}, ${
cCW.cCW
} 0 ${
n
}, ${
cW
} ${
cCW.end.x
}, ${
cCW.end.y
}`
}
}
toJSON() {

    return this.shape.toJSON()
}
}
_.Edge = edge;
class at extends P {

    constructor(e, t) {

        super(e, t),
        this.setCircularLinks()
    }
setCircularLinks() {

    this.isEmpty()  ||  (this.last.next = this.first,
    this.first.prev = this.last)
}
[Symbol.iterator]() {

    let e = void 0;
    return {

        next: ()=>{

            var t = e  ||  this.first
            ,
            n = !this.first  ||  !!e  &&  e   == =  this.first;
            return e = t ? t.next : void 0,
            {

                value: t,
                done: n
            }
    }
}
}
append(e) {

    return super.append(e),
    this.setCircularLinks(),
    this
}
insert(e, t) {

    return super.insert(e, t),
    this.setCircularLinks(),
    this
}
remove(e) {

    return super.remove(e),
    this
}
}
class face extends at {

    constructor(e, ...t) {

        if (super(),
        this._box = void 0,
        this._orientation = void 0,
        0  !=  t.length) {

            if (1  ==  t.length)
            if (t[0]instanceof Array) {

                let cW = t[0];
                if (0  ==  cW.length)
                return;
                if (cW.every(e=>e instanceof _.Point)) {

                    var n = face.points2segments(cW);
                    this.shapes2face(e.edges, n)
                } else if (cW.every(e=>e instanceof Array  &&  2   == =  e.length))
            n = cW.map(e=>new _.Point(e[0], e[1])),
            n = face.points2segments(n),
            this.shapes2face(e.edges, n);
            else if (cW.every(e=>e instanceof _.Segment  ||  e instanceof _.Arc))
            this.shapes2face(e.edges, cW);
            else if (cW.every(e=>"segment"   == =  e.name  ||  "arc"   == =  e.name)) {

                let t = [];
                for (var cCW of cW)
                cCW = new ("segment"   == =  cCW.name ? _.Segment : _.Arc)(cCW),
                t.push(cCW);
                this.shapes2face(e.edges, t)
            }
    } else if (t[0]instanceof face) {

    var cW,
    oRIENTATION = t[0];
    for (cW of (this.first = oRIENTATION.first,
    this.last = oRIENTATION.last,
    oRIENTATION))
    e.edges.add(cW)
} else
t[0]instanceof _.Circle ? this.shapes2face(e.edges, [t[0].toArc(_.CCW)]) : t[0]instanceof _.Box  &&  (oRIENTATION = t[0],
this.shapes2face(e.edges, [new _.Segment(new _.Point(oRIENTATION.xmin, oRIENTATION.ymin), new _.Point(oRIENTATION.xmax, oRIENTATION.ymin)), new _.Segment(new _.Point(oRIENTATION.xmax, oRIENTATION.ymin), new _.Point(oRIENTATION.xmax, oRIENTATION.ymax)), new _.Segment(new _.Point(oRIENTATION.xmax, oRIENTATION.ymax), new _.Point(oRIENTATION.xmin, oRIENTATION.ymax)), new _.Segment(new _.Point(oRIENTATION.xmin, oRIENTATION.ymax), new _.Point(oRIENTATION.xmin, oRIENTATION.ymin))]));
2  ==  t.length  &&  t[0]instanceof _.Edge  &&  t[1]instanceof _.Edge  &&  (this.first = t[0],
this.last = t[1],
this.last.next = this.first,
this.first.prev = this.last,
this.setArcLength())
}
}
get edges() {

    return this.toArray()
}
get shapes() {

    return this.edges.map(e=>e.shape.clone())
}
get box() {

    if (void 0   == =  this._box) {

        let t = new _.Box;
        for (var e of this)
        t = t.merge(e.box);
        this._box = t
    }
return this._box
}
get perimeter() {

    return this.last.arc_length + this.last.length
}
pointAtLength(e) {

    if (e > this.perimeter  ||  e < 0)
    return null;
    let t = null;
    for (var n of this)
    if (e  >=  n.arc_length  &&  (n   == =  this.last  ||  e < n.next.arc_length)) {

        t = n.pointAtLength(e - n.arc_length);
        break
    }
return t
}
static points2segments(e) {

    let t = [];
    for (let n = 0; n < e.length; n++)
    e[n].equalTo(e[(n + 1) % e.length])  ||  t.push(new _.Segment(e[n], e[(n + 1) % e.length]));
    return t
}
shapes2face(e, t) {

    for (var n of t)
    n = new _.Edge(n),
    this.append(n),
    e.add(n)
}
append(e) {

    return super.append(e),
    this.setOneEdgeArcLength(e),
    e.face = this
}
insert(e, t) {

    return super.insert(e, t),
    this.setOneEdgeArcLength(e),
    e.face = this
}
remove(e) {

    return super.remove(e),
    this.setArcLength(),
    this
}
reverse() {

    let e = []
    ,
    t = this.last;
    for (; t.shape = t.shape.reverse(),
    e.push(t),
    t = t.prev,
    t  ! ==   this.last; )
    ;
    for (var n of (this.first = void 0,
    this.last = void 0,
    e))
    void 0   == =  this.first ? (n.prev = n,
    n.next = n,
    this.first = n,
    this.last = n) : (n.prev = this.last,
    this.last.next = n,
    this.last = n,
    this.last.next = this.first,
    this.first.prev = this.last),
    this.setOneEdgeArcLength(n);
    void 0  ! ==   this._orientation  &&  (this._orientation = void 0,
    this._orientation = this.orientation())
}
setArcLength() {

    for (var e of this)
    this.setOneEdgeArcLength(e),
    e.face = this
}
setOneEdgeArcLength(e) {

    e   == =  this.first ? e.arc_length = 0 : e.arc_length = e.prev.arc_length + e.prev.length
}
area() {

    return Math.abs(this.signedArea())
}
signedArea() {

    let e = 0
    ,
    t = this.box.ymin;
    for (var n of this)
    e  +=  n.shape.definiteIntegral(t);
    return e
}
orientation() {

    var e;
    return void 0   == =  this._orientation  &&  (e = this.signedArea(),
    _.Utils.EQ_0(e) ? this._orientation = _.ORIENTATION.NOT_ORIENTABLE : _.Utils.LT(e, 0) ? this._orientation = _.ORIENTATION.CCW : this._orientation = _.ORIENTATION.CW),
    this._orientation
}
isSimple(e) {

    return 0  ==  face.getSelfIntersections(this, e, !0).length
}
static getSelfIntersections(e, t, n=!1) {

    let cCW = [];
    for (var cW of e) {

        var oRIENTATION,
        a;
        for (oRIENTATION of t.search(cW.box))
        if (cW  ! ==   oRIENTATION  &&  oRIENTATION.face   == =  e  &&  (!(cW.shape instanceof _.Segment  &&  oRIENTATION.shape instanceof _.Segment)  ||  cW.next  ! ==   oRIENTATION  &&  cW.prev  ! ==   oRIENTATION)) {

            for (a of cW.shape.intersect(oRIENTATION.shape))
            if ((!a.equalTo(cW.start)  ||  !a.equalTo(oRIENTATION.end)  ||  oRIENTATION  ! ==   cW.prev)  &&  (!a.equalTo(cW.end)  ||  !a.equalTo(oRIENTATION.start)  ||  oRIENTATION  ! ==   cW.next)  &&  (cCW.push(a),
            n))
            break;
            if (0 < cCW.length  &&  n)
            break
        }
    if (0 < cCW.length  &&  n)
    break
}
return cCW
}
findEdgeByPoint(e) {

    let t;
    for (var n of this)
    if (n.shape.contains(e)) {

        t = n;
        break
    }
return t
}
toPolygon() {

    return new _.Polygon(this.shapes)
}
toJSON() {

    return this.edges.map(e=>e.toJSON())
}
svg() {

    let e = `\nM ${
        this.first.start.x
    }, ${
    this.first.start.y
}`;
for (var t of this)
e  +=  t.svg();
return e  +=  " z",
e
}
}
_.Face = face;
class ray {

    constructor(...e) {

        if (this.pt = new _.Point,
        this.norm = new _.Vector(0, 1),
        0  !=  e.length  &&  (1  <=  e.length  &&  e[0]instanceof _.Point  &&  (this.pt = e[0].clone()),
        1  ! ==   e.length)) {

            if (!(2   == =  e.length  &&  e[1]instanceof _.Vector))
            throw _.Errors.ILLEGAL_PARAMETERS;
            this.norm = e[1].clone()
        }
}
clone() {

    return new ray(this.pt, this.norm)
}
get slope() {

    return new _.Vector(this.norm.y, -this.norm.x).slope
}
get box() {

    var e = this.slope;
    return new _.Box(e > Math.PI / 2  &&  e < 3 * Math.PI / 2 ? Number.NEGATIVE_INFINITY : this.pt.x, 0  <=  e  &&  e  <=  Math.PI ? this.pt.y : Number.NEGATIVE_INFINITY, e  >=  Math.PI / 2  &&  e  <=  3 * Math.PI / 2 ? this.pt.x : Number.POSITIVE_INFINITY, e  >=  Math.PI  &&  e  <=  2 * Math.PI  ||  0  ==  e ? this.pt.y : Number.POSITIVE_INFINITY)
}
get start() {

    return this.pt
}
get end() {
}
get length() {

    return Number.POSITIVE_INFINITY
}
contains(e) {

    if (this.pt.equalTo(e))
    return !0;
    let t = new _.Vector(this.pt, e);
    return _.Utils.EQ_0(this.norm.dot(t))  &&  _.Utils.GE(t.cross(this.norm), 0)
}
split(e) {

    return this.contains(e) ? this.pt.equalTo(e) ? [this] : [new _.Segment(this.pt, e),
        new _.Ray(e, this.norm)] : []
}
intersect(e) {

    return e instanceof _.Segment ? this.intersectRay2Segment(this, e) : e instanceof _.Arc ? this.intersectRay2Arc(this, e) : void 0
}
intersectRay2Segment(e, t) {

    let n = []
    ,
    cCW = new _.Line(e.start, e.norm)
    ,
    cW = cCW.intersect(t);
    for (var oRIENTATION of cW)
    e.contains(oRIENTATION)  &&  n.push(oRIENTATION);
    return 2  ==  cW.length  &&  1  ==  n.length  &&  e.start.on(cCW)  &&  n.push(e.start),
    n
}
intersectRay2Arc(e, t) {

    let n = []
    ,
    cCW = new _.Line(e.start, e.norm).intersect(t);
    for (var cW of cCW)
    e.contains(cW)  &&  n.push(cW);
    return n
}
svg(e, t={
}) {

let n = pe(new _.Line(this.pt, this.norm), e);
return n = n.filter(e=>this.contains(e)),
0   == =  n.length  ||  2   == =  n.length ? "" : new _.Segment(this.pt, n[0]).svg(t)
}
}
_.Ray = ray;
const ray = (...e)=>new _.Ray(...e);
_.ray = ray;
class polygon {

    constructor() {

        this.faces = new _.PlanarSet,
        this.edges = new _.PlanarSet;
        let e = [...arguments];
        if (1   == =  e.length  &&  (e[0]instanceof Array  &&  0 < e[0].length  ||  e[0]instanceof _.Circle  ||  e[0]instanceof _.Box)) {

            let cCW = e[0];
            if (e[0]instanceof Array  &&  e[0].every(e=>e instanceof Array))
            if (cCW.every(e=>e instanceof Array  &&  2   == =  e.length  &&  "number"  ==  typeof e[0]  &&  "number"  ==  typeof e[1]))
            this.faces.add(new _.Face(this, cCW));
            else
            for (var t of cCW)
            if (t instanceof Array  &&  t[0]instanceof Array  &&  t[0].every(e=>e instanceof Array  &&  2   == =  e.length  &&  "number"  ==  typeof e[0]  &&  "number"  ==  typeof e[1]))
            for (var n of t)
            this.faces.add(new _.Face(this, n));
            else
            this.faces.add(new _.Face(this, t));
            else
            this.faces.add(new _.Face(this, cCW))
        }
}
get box() {

    return [...this.faces].reduce((e, t)=>e.merge(t.box), new _.Box)
}
get vertices() {

    return [...this.edges].map(e=>e.start)
}
clone() {

    let e = new polygon;
    for (var t of this.faces)
    e.addFace(t.shapes);
    return e
}
isEmpty() {

    return 0   == =  this.edges.size
}
isValid() {

    let e = !0;
    for (var t of this.faces)
    if (!t.isSimple(this.edges)) {

        e = !1;
        break
    }
return e
}
area() {

    var e = [...this.faces].reduce((e, t)=>e + t.signedArea(), 0);
    return Math.abs(e)
}
addFace(...e) {

    return e = new _.Face(this, ...e),
    this.faces.add(e),
    e
}
deleteFace(e) {

    for (var t of e)
    this.edges.delete(t);
    return this.faces.delete(e)
}
recreateFaces() {

    for (var e of (this.faces.clear(),
    this.edges))
    e.face = null;
    let t,
    n = !0;
    for (; n; ) {

        for (var cCW of (n = !1,
        this.edges))
        if (null   == =  cCW.face) {

            t = cCW,
            n = !0;
            break
        }
    if (n) {

        let e = t;
        for (; e = e.next,
        e.next  ! ==   t; )
        ;
        this.addFace(t, e)
    }
}
}
removeChain(e, t, n) {

    if (n.next  ! ==   t) {

        for (let cCW = t; cCW  ! ==   n.next; cCW = cCW.next)
        if (e.remove(cCW),
        this.edges.delete(cCW),
        e.isEmpty()) {

            this.deleteFace(e);
            break
        }
} else
this.deleteFace(e)
}
addVertex(e, t) {

    var n = t.shape.split(e);
    if (null   == =  n[0])
    return t.prev;
    if (null   == =  n[1])
    return t;
    var cCW = new _.Edge(n[0]);
    e = t.prev;
    return t.face.insert(cCW, e),
    this.edges.delete(t),
    this.edges.add(cCW),
    t.shape = n[1],
    this.edges.add(t),
    cCW
}
cut(e) {

    let t = [this.clone()];
    for (var n of e)
    if (n.setInclusion(this)   == =  iNSIDE) {

        let e = n.shape.start
        ,
        oRIENTATION = n.shape.end
        ,
        a = [];
        for (var cCW of t) {

            var cW;
            void 0   == =  cCW.findEdgeByPoint(e) ? a.push(cCW) : ([cW, cCW] = cCW.cutFace(e, oRIENTATION),
            a.push(cW, cCW))
        }
    t = a
}
return t
}
cutFace(e, t) {

    var n = this.findEdgeByPoint(e)
    ,
    cCW = this.findEdgeByPoint(t);
    if (n.face  ! ==   cCW.face)
    return [];
    let cW = this.addVertex(e, n);
    cCW = this.findEdgeByPoint(t);
    let oRIENTATION = this.addVertex(t, cCW)
    ,
    a = cW.face
    ,
    iNSIDE = new _.Edge(new _.Segment(cW.end, oRIENTATION.end))
    ,
    oUTSIDE = new _.Edge(new _.Segment(oRIENTATION.end, cW.end));
    cW.next.prev = oUTSIDE,
    oUTSIDE.next = cW.next,
    cW.next = iNSIDE,
    iNSIDE.prev = cW,
    oRIENTATION.next.prev = iNSIDE,
    iNSIDE.next = oRIENTATION.next,
    oRIENTATION.next = oUTSIDE,
    oUTSIDE.prev = oRIENTATION,
    this.edges.add(iNSIDE),
    this.edges.add(oUTSIDE);
    let bOUNDARY = this.addFace(iNSIDE, cW)
    ,
    c = this.addFace(oUTSIDE, oRIENTATION);
    return this.faces.delete(a),
    [bOUNDARY.toPolygon(),
        c.toPolygon()]
}
cutWithLine(e) {

    let t = this.clone()
    ,
    n = new multiline([e])
    ,
    cCW = {

        int_points1: [],
        int_points2: [],
        int_points1_sorted: [],
        int_points2_sorted: []
    };
for (var cW of t.edges) {

    var oRIENTATION;
    for (oRIENTATION of Se(cW, e))
    x(n.first, oRIENTATION, cCW.int_points1),
    x(cW, oRIENTATION, cCW.int_points2)
}
if (0   == =  cCW.int_points1.length)
return t;
for (var a of (cCW.int_points1_sorted = M(e, cCW.int_points1),
cCW.int_points2_sorted = T(cCW.int_points2),
j(n, cCW.int_points1_sorted),
j(t, cCW.int_points2_sorted),
E(cCW),
cCW.int_points1_sorted = M(e, cCW.int_points1),
cCW.int_points2_sorted = T(cCW.int_points2),
I(cCW.int_points1),
C(cCW.int_points1, t),
cCW.int_points1_sorted))
a.edge_before.bv   == =  a.edge_after.bv  &&  (cCW.int_points2[a.id] = -1,
a.id = -1);
if (cCW.int_points1 = cCW.int_points1.filter(e=>0  <=  e.id),
cCW.int_points2 = cCW.int_points2.filter(e=>0  <=  e.id),
0   == =  cCW.int_points1.length)
return t;
cCW.int_points1_sorted = M(e, cCW.int_points1),
cCW.int_points2_sorted = T(cCW.int_points2);
let oUTSIDE,
bOUNDARY = cCW.int_points1[0];
for (var c of cCW.int_points1_sorted)
c.edge_before.bv   == =  iNSIDE  &&  (oUTSIDE = new _.Edge(new _.Segment(bOUNDARY.pt, c.pt)),
F(cCW.int_points2[bOUNDARY.id], cCW.int_points2[c.id], oUTSIDE),
t.edges.add(oUTSIDE),
oUTSIDE = new _.Edge(new _.Segment(c.pt, bOUNDARY.pt)),
F(cCW.int_points2[c.id], cCW.int_points2[bOUNDARY.id], oUTSIDE),
t.edges.add(oUTSIDE)),
bOUNDARY = c;
return t.recreateFaces(),
t
}
findEdgeByPoint(e) {

    let t;
    for (var n of this.faces)
    if (t = n.findEdgeByPoint(e),
    void 0  ! ==   t)
    break;
    return t
}
splitToIslands() {

    let e = this.toArray();
    e.sort((e, t)=>t.area() - e.area());
    let t = [...e[0].faces][0].orientation()
    ,
    n = e.filter(e=>[...e.faces][0].orientation()   == =  t);
    for (var cCW of e) {

        let e = [...cCW.faces][0];
        if (e.orientation()  ! ==   t)
        for (let t of n)
        if (e.shapes.every(e=>t.contains(e))) {

            t.addFace(e.shapes);
            break
        }
}
return n
}
reverse() {

    for (var e of this.faces)
    e.reverse();
    return this
}
contains(e) {

    if (e instanceof _.Point) {

        var t = ray_shoot(this, e);
        return t   == =  iNSIDE  ||  t   == =  bOUNDARY
    }
return Fe(this, e)
}
distanceTo(e) {

    if (e instanceof _.Point) {

        let[t,
            n] = _.Distance.point2polygon(e, this);
        return n = n.reverse(),
        [t,
            n]
    }
if (e instanceof _.Circle  ||  e instanceof _.Line  ||  e instanceof _.Segment  ||  e instanceof _.Arc) {

    let[t,
        n] = _.Distance.shape2polygon(e, this);
    return n = n.reverse(),
    [t,
        n]
}
if (e instanceof _.Polygon) {

    let cCW,
    cW,
    oRIENTATION = [Number.POSITIVE_INFINITY,
        new _.Segment];
    for (var t of this.edges) {

        var n = oRIENTATION[0];
        [cCW,
            cW] = _.Distance.shape2planarSet(t.shape, e.edges, n),
        _.Utils.LT(cCW, n)  &&  (oRIENTATION = [cCW, cW])
    }
return oRIENTATION
}
}
intersect(e) {

    return e instanceof _.Point ? this.contains(e) ? [e] : [] : e instanceof _.Line ? xe(e, this) : e instanceof _.Circle ? De(e, this) : e instanceof _.Segment ? _e(e, this) : e instanceof _.Arc ? Pe(e, this) : e instanceof _.Polygon ? function(e, t) {

        let n = [];
        if (e.isEmpty()  ||  t.isEmpty())
        return n;
        if (e.box.not_intersect(t.box))
        return n;
        for (var cCW of e.edges)
        for (var cW of Te(cCW, t))
        n.push(cW);
        return n
    }(e, this) : void 0
}
translate(e) {

    let t = new polygon;
    for (var n of this.faces)
    t.addFace(n.shapes.map(t=>t.translate(e)));
    return t
}
rotate(e=0, t=new _.Point) {

    let n = new polygon;
    for (var cCW of this.faces)
    n.addFace(cCW.shapes.map(n=>n.rotate(e, t)));
    return n
}
transform(e=new _.Matrix) {

    let t = new polygon;
    for (var n of this.faces)
    t.addFace(n.shapes.map(t=>t.transform(e)));
    return t
}
toJSON() {

    return [...this.faces].map(e=>e.toJSON())
}
toArray() {

    return [...this.faces].map(e=>e.toPolygon())
}
svg(e={
}) {

let {
    stroke: t,
    strokeWidth: n,
    fill: cCW,
    fillRule: cW,
    fillOpacity: oRIENTATION,
    id: a,
    className: iNSIDE
} = e
,
oUTSIDE = `\n<path stroke="${
    t  ||  "black"
}" stroke-width="${
n  ||  1
}" fill="${
cCW  ||  "lightcyan"
}" fill-rule="${
cW  ||  "evenodd"
}" fill-opacity="${
oRIENTATION  ||  1
}" ${
a  &&  0 < a.length ? `id="${
    a
}"` : ""
} ${
iNSIDE  &&  0 < iNSIDE.length ? `class="${
    iNSIDE
}"` : ""
} d="`;
for (var bOUNDARY of this.faces)
oUTSIDE  +=  bOUNDARY.svg();
return oUTSIDE  +=  '" >\n</path>',
oUTSIDE
}
}
_.Polygon = polygon;
const polygon = (...e)=>new _.Polygon(...e);
_.polygon = polygon;
const {
    Circle: pt,
    Line: dt,
    Point: ft,
    Vector: gt,
    Utils: yt
} = _;
class inversion {

    constructor(e) {

        this.circle = e
    }
get inversion_circle() {

    return this.circle
}
static inversePoint(e, t) {

    const n = new gt(e.pc, t)
    ,
    cCW = e.cCW * e.cCW
    ,
    cW = n.dot(n);
    return yt.EQ_0(cW) ? new ft(Number.POSITIVE_INFINITY, Number.POSITIVE_INFINITY) : e.pc.translate(n.multiply(cCW / cW))
}
static inverseCircle(e, t) {

    var n = e.pc.distanceTo(t.pc)[0];
    if (yt.EQ(n, t.cCW)) {

        let cCW = e.cCW * e.cCW / (2 * t.cCW)
        ,
        cW = new gt(e.pc, t.pc);
        return cW = cW.normalize(),
        n = e.pc.translate(cW.multiply(cCW)),
        new dt(n, cW)
    }
{

    let n = new gt(e.pc, t.pc)
    ,
    cCW = e.cCW * e.cCW / (n.dot(n) - t.cCW * t.cCW)
    ,
    cW = e.pc.translate(n.multiply(cCW))
    ,
    oRIENTATION = Math.abs(cCW) * t.cCW;
    return new pt(cW, oRIENTATION)
}
}
static inverseLine(e, t) {

    var [n,
        cCW] = e.pc.distanceTo(t);
    if (yt.EQ_0(n))
    return t.clone();
    {

        let t = e.cCW * e.cCW / (2 * n)
        ,
        cW = new gt(e.pc, cCW.end);
        return cW = cW.multiply(t / n),
        new pt(e.pc.translate(cW), t)
    }
}
inverse(e) {

    return e instanceof ft ? inversion.inversePoint(this.circle, e) : e instanceof pt ? inversion.inverseCircle(this.circle, e) : e instanceof dt ? inversion.inverseLine(this.circle, e) : void 0
}
}
_.Inversion = inversion;
const inversion = e=>new _.Inversion(e);
_.inversion = inversion;
class distance {

    static point2point(e, t) {

        return e.distanceTo(t)
    }
static point2line(e, t) {

    return t = e.projectionOn(t),
    [new _.Vector(e, t).length,
        new _.Segment(e, t)]
}
static point2circle(e, t) {

    var [n] = e.distanceTo(t.center);
    if (_.Utils.EQ_0(n))
    return [t.cCW,
        new _.Segment(e, t.toArc().start)];
    var cCW = Math.abs(n - t.cCW)
    ,
    n = (n = new _.Vector(t.pc, e).normalize().multiply(t.cCW),
    t.pc.translate(n));
    return [cCW,
        new _.Segment(e, n)]
}
static point2segment(e, t) {

    if (t.start.equalTo(t.end))
    return distance.point2point(e, t.start);
    let n,
    cCW,
    cW = new _.Vector(t.start, t.end),
    oRIENTATION = new _.Vector(t.start, e),
    a = new _.Vector(t.end, e),
    iNSIDE = cW.dot(oRIENTATION),
    oUTSIDE = -cW.dot(a);
    if (_.Utils.GE(iNSIDE, 0)  &&  _.Utils.GE(oUTSIDE, 0)) {

        let cW = t.tangentInStart();
        return n = Math.abs(cW.cross(oRIENTATION)),
        cCW = t.start.translate(cW.multiply(cW.dot(oRIENTATION))),
        [n,
            new _.Segment(e, cCW)]
    }
return iNSIDE < 0 ? e.distanceTo(t.start) : e.distanceTo(t.end)
}
static point2arc(e, t) {

    let n,
    cCW,
    cW = new _.Circle(t.pc, t.cCW),
    oRIENTATION = [];
    return [n,
        cCW] = distance.point2circle(e, cW),
    cCW.end.on(t)  &&  oRIENTATION.push(distance.point2circle(e, cW)),
    oRIENTATION.push(distance.point2point(e, t.start)),
    oRIENTATION.push(distance.point2point(e, t.end)),
    distance.sort(oRIENTATION),
    oRIENTATION[0]
}
static segment2line(e, t) {

    var n = e.intersect(t);
    if (0 < n.length)
    return [0,
        new _.Segment(n[0], n[0])];
    let cCW = [];
    return cCW.push(distance.point2line(e.start, t)),
    cCW.push(distance.point2line(e.end, t)),
    distance.sort(cCW),
    cCW[0]
}
static segment2segment(e, t) {

    var n = ge(e, t);
    if (0 < n.length)
    return [0,
        new _.Segment(n[0], n[0])];
    let cCW,
    cW,
    oRIENTATION = [];
    return [cCW,
        cW] = distance.point2segment(t.start, e),
    oRIENTATION.push([cCW, cW.reverse()]),
    [cCW,
        cW] = distance.point2segment(t.end, e),
    oRIENTATION.push([cCW, cW.reverse()]),
    oRIENTATION.push(distance.point2segment(e.start, t)),
    oRIENTATION.push(distance.point2segment(e.end, t)),
    distance.sort(oRIENTATION),
    oRIENTATION[0]
}
static segment2circle(e, t) {

    var n = e.intersect(t);
    if (0 < n.length)
    return [0,
        new _.Segment(n[0], n[0])];
    let cCW = new _.Line(e.ps, e.pe)
    ,
    [cW,
        oRIENTATION] = distance.point2line(t.center, cCW);
    if (_.Utils.GE(cW, t.cCW)  &&  oRIENTATION.end.on(e))
    return distance.point2circle(oRIENTATION.end, t);
    var [a,
        n] = distance.point2circle(e.start, t)
    ,
    [e,
        t] = distance.point2circle(e.end, t);
    return _.Utils.LT(a, e) ? [a,
        n] : [e,
        t]
}
static segment2arc(e, t) {

    var n = e.intersect(t);
    if (0 < n.length)
    return [0,
        new _.Segment(n[0], n[0])];
    let cCW = new _.Line(e.ps, e.pe)
    ,
    cW = new _.Circle(t.pc, t.cCW)
    ,
    [oRIENTATION,
        a] = distance.point2line(cW.center, cCW);
    if (_.Utils.GE(oRIENTATION, cW.cCW)  &&  a.end.on(e)) {

        let[e,
            n] = distance.point2circle(a.end, cW);
        if (n.end.on(t))
        return [e,
            n]
    }
let iNSIDE,
oUTSIDE,
bOUNDARY = [];
return bOUNDARY.push(distance.point2arc(e.start, t)),
bOUNDARY.push(distance.point2arc(e.end, t)),
[iNSIDE,
    oUTSIDE] = distance.point2segment(t.start, e),
bOUNDARY.push([iNSIDE, oUTSIDE.reverse()]),
[iNSIDE,
    oUTSIDE] = distance.point2segment(t.end, e),
bOUNDARY.push([iNSIDE, oUTSIDE.reverse()]),
distance.sort(bOUNDARY),
bOUNDARY[0]
}
static circle2circle(e, t) {

    var n = e.intersect(t);
    if (0 < n.length)
    return [0,
        new _.Segment(n[0], n[0])];
    if (e.center.equalTo(t.center)) {

        var cCW = e.toArc();
        n = t.toArc();
        return distance.point2point(cCW.start, n.start)
    }
{

    let n = new _.Line(e.center, t.center)
    ,
    cCW = n.intersect(e)
    ,
    cW = n.intersect(t)
    ,
    oRIENTATION = [];
    return oRIENTATION.push(distance.point2point(cCW[0], cW[0])),
    oRIENTATION.push(distance.point2point(cCW[0], cW[1])),
    oRIENTATION.push(distance.point2point(cCW[1], cW[0])),
    oRIENTATION.push(distance.point2point(cCW[1], cW[1])),
    distance.sort(oRIENTATION),
    oRIENTATION[0]
}
}
static circle2line(e, t) {

    var n = e.intersect(t);
    if (0 < n.length)
    return [0,
        new _.Segment(n[0], n[0])];
    let[,
        cCW] = distance.point2line(e.center, t)
    ,
    [cW,
        oRIENTATION] = distance.point2circle(cCW.end, e);
    return oRIENTATION = oRIENTATION.reverse(),
    [cW,
        oRIENTATION]
}
static arc2line(e, t) {

    var n = t.intersect(e);
    if (0 < n.length)
    return [0,
        new _.Segment(n[0], n[0])];
    var cCW = new _.Circle(e.center, e.cCW)
    ,
    [cW,
        n] = distance.point2line(cCW.center, t);
    if (!_.Utils.GE(cW, cCW.cCW)) {

        let n = [];
        return n.push(distance.point2line(e.start, t)),
        n.push(distance.point2line(e.end, t)),
        distance.sort(n),
        n[0]
    }
{

    let[t,
        cW] = distance.point2circle(n.end, cCW);
    if (cW.end.on(e))
    return [t,
        cW]
}
}
static arc2circle(e, t) {

    var n = e.intersect(t);
    if (0 < n.length)
    return [0,
        new _.Segment(n[0], n[0])];
    let cCW = new _.Circle(e.center, e.cCW)
    ,
    [cW,
        oRIENTATION] = distance.circle2circle(cCW, t);
    if (oRIENTATION.start.on(e))
    return [cW,
        oRIENTATION];
    {

        let n = [];
        return n.push(distance.point2circle(e.start, t)),
        n.push(distance.point2circle(e.end, t)),
        distance.sort(n),
        n[0]
    }
}
static arc2arc(e, t) {

    var n = e.intersect(t);
    if (0 < n.length)
    return [0,
        new _.Segment(n[0], n[0])];
    let cCW = new _.Circle(e.center, e.cCW)
    ,
    cW = new _.Circle(t.center, t.cCW)
    ,
    [oRIENTATION,
        a] = distance.circle2circle(cCW, cW);
    if (a.start.on(e)  &&  a.end.on(t))
    return [oRIENTATION,
        a];
    {

        let n,
        cCW,
        cW = [];
        return [n,
            cCW] = distance.point2arc(e.start, t),
        cCW.end.on(t)  &&  cW.push([n, cCW]),
        [n,
            cCW] = distance.point2arc(e.end, t),
        cCW.end.on(t)  &&  cW.push([n, cCW]),
        [n,
            cCW] = distance.point2arc(t.start, e),
        cCW.end.on(e)  &&  cW.push([n, cCW.reverse()]),
        [n,
            cCW] = distance.point2arc(t.end, e),
        cCW.end.on(e)  &&  cW.push([n, cCW.reverse()]),
        [n,
            cCW] = distance.point2point(e.start, t.start),
        cW.push([n, cCW]),
        [n,
            cCW] = distance.point2point(e.start, t.end),
        cW.push([n, cCW]),
        [n,
            cCW] = distance.point2point(e.end, t.start),
        cW.push([n, cCW]),
        [n,
            cCW] = distance.point2point(e.end, t.end),
        cW.push([n, cCW]),
        distance.sort(cW),
        cW[0]
    }
}
static point2polygon(e, t) {

    let n = [Number.POSITIVE_INFINITY,
        new _.Segment];
    for (var cCW of t.edges) {

        var [cW,
            cCW] = cCW.shape instanceof _.Segment ? distance.point2segment(e, cCW.shape) : distance.point2arc(e, cCW.shape);
        _.Utils.LT(cW, n[0])  &&  (n = [cW, cCW])
    }
return n
}
static shape2polygon(e, t) {

    let n = [Number.POSITIVE_INFINITY,
        new _.Segment];
    for (var cCW of t.edges) {

        var [cW,
            cCW] = e.distanceTo(cCW.shape);
        _.Utils.LT(cW, n[0])  &&  (n = [cW, cCW])
    }
return n
}
static polygon2polygon(e, t) {

    let n = [Number.POSITIVE_INFINITY,
        new _.Segment];
    for (var cCW of e.edges)
    for (var cW of t.edges) {

        var [oRIENTATION,
            cW] = cCW.shape.distanceTo(cW.shape);
        _.Utils.LT(oRIENTATION, n[0])  &&  (n = [oRIENTATION, cW])
    }
return n
}
static box2box_minmax(e, t) {

    var n = Math.max(Math.max(e.xmin - t.xmax, 0), Math.max(t.xmin - e.xmax, 0))
    ,
    cCW = Math.max(Math.max(e.ymin - t.ymax, 0), Math.max(t.ymin - e.ymax, 0));
    cCW = n * n + cCW * cCW,
    e = e.merge(t),
    t = e.xmax - e.xmin,
    e = e.ymax - e.ymin;
    return [cCW,
        t * t + e * e]
}
static minmax_tree_process_level(e, t, n, cCW) {

    var cW,
    oRIENTATION,
    a;
    for (a of t)
    [cW,
        oRIENTATION] = distance.box2box_minmax(e.box, a.item.key),
    a.item.value instanceof _.Edge ? cCW.insert([cW, oRIENTATION], a.item.value.shape) : cCW.insert([cW, oRIENTATION], a.item.value),
    _.Utils.LT(oRIENTATION, n)  &&  (n = oRIENTATION);
    return 0   == =  t.length ? n : (t = [...t.map(e=>e.left.isNil() ? void 0 : e.left).filter(e=>void 0  ! ==   e), ...t.map(e=>e.right.isNil() ? void 0 : e.right).filter(e=>void 0  ! ==   e)].filter(t=>{

        var [t] = distance.box2box_minmax(e.box, t.max);
        return _.Utils.LE(t, n)
    }
),
n = distance.minmax_tree_process_level(e, t, n, cCW))
}
static minmax_tree(e, t, n) {

    var cCW = new ze;
    t = [t.index.root],
    n = n < Number.POSITIVE_INFINITY ? n * n : Number.POSITIVE_INFINITY,
    n = distance.minmax_tree_process_level(e, t, n, cCW);
    return cCW
}
static minmax_tree_calc_distance(e, t, n) {

    let cCW,
    cW;
    if (null  ==  t  ||  t.isNil())
    return [n,
        !1];
    if ([cCW, cW] = distance.minmax_tree_calc_distance(e, t.left, n),
    cW)
    return [cCW,
        cW];
    if (_.Utils.LT(cCW[0], Math.sqrt(t.item.key.low)))
    return [cCW,
        !0];
    var [oRIENTATION,
        n] = distance.distance(e, t.item.value);
    return _.Utils.LT(oRIENTATION, cCW[0])  &&  (cCW = [oRIENTATION, n]),
    [cCW,
        cW] = distance.minmax_tree_calc_distance(e, t.right, cCW),
    [cCW,
        cW]
}
static shape2planarSet(e, t, n=Number.POSITIVE_INFINITY) {

    let cCW = [n,
        new _.Segment]
    ,
    cW = !1;
    return t instanceof _.PlanarSet  &&  (n = distance.minmax_tree(e, t, n),
    [cCW, cW] = distance.minmax_tree_calc_distance(e, n.root, cCW)),
    cCW
}
static sort(e) {

    e.sort((e, t)=>_.Utils.LT(e[0], t[0]) ? -1 : _.Utils.GT(e[0], t[0]) ? 1 : 0)
}
static distance(e, t) {

    return e.distanceTo(t)
}
}
_.Distance = distance,
_.BooleanOperations = booleanOperations,
_.Relations = relations,
t.default = _
}
