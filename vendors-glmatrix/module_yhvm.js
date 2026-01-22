/**
 * Module: module_yhVm
 * Original ID: yhVm
 */

function(A, t, e) {

    "use strict";
    var g = e("7MbC"),
    I = e("D/ms"),
    i = e("nQ3c"),
    o = e("sqCH").Node,
    r = e("UvYV"),
    C = r.EPSILON,
    n = r.Orientation,
    s = r.orient2d,
    a = r.inScanArea,
    B = r.isAngleObtuse;

    function E(A, t) {

        var e = A.locateNode(t),
        g = function(A, t, e) {

            var g = new i(t, e.point, e.next.point);
            g.markNeighbor(e.triangle),
            A.addToMap(g);
            var I = new o(t);
            return I.next = e.next,
            I.prev = e,
            e.next.prev = I,
            e.next = I,
            D(A, g)  ||  A.mapTriangleToNodes(g),
            I
        }(A, t, e);
    return t.x  <=  e.point.x + C  &&  l(A, e),
    function(A, t) {

        var e = t.next;
        for (; e.next  &&  !B(e.point, e.next.point, e.prev.point);) l(A, e),
        e = e.next;
        e = t.prev;
        for (; e.prev  &&  !B(e.point, e.next.point, e.prev.point);) l(A, e),
        e = e.prev;
        t.next  &&  t.next.next  &&  u(t)  &&  function(A, t) {

            s(t.point, t.next.point, t.next.next.point)   == =  n.CCW ? A.basin.left_node = t.next.next : A.basin.left_node = t.next,
            A.basin.bottom_node = A.basin.left_node;
            for (; A.basin.bottom_node.next  &&  A.basin.bottom_node.point.y  >=  A.basin.bottom_node.next.point.y;) A.basin.bottom_node = A.basin.bottom_node.next;
            if (A.basin.bottom_node  ! ==   A.basin.left_node) {

                for (A.basin.right_node = A.basin.bottom_node; A.basin.right_node.next  &&  A.basin.right_node.point.y < A.basin.right_node.next.point.y;) A.basin.right_node = A.basin.right_node.next;
                A.basin.right_node  ! ==   A.basin.bottom_node  &&  (A.basin.width = A.basin.right_node.point.x - A.basin.left_node.point.x, A.basin.left_highest = A.basin.left_node.point.y > A.basin.right_node.point.y, p(A, A.basin.bottom_node))
            }
    }(A, t)
}(A, g),
g
}

function Q(A, t, e) {

    A.edge_event.constrained_edge = t,
    A.edge_event.right = t.p.x > t.q.x,
    h(e.triangle, t.p, t.q)  ||  (function(A, t, e) {

        A.edge_event.right ? function(A, t, e) {

            for (; e.next.point.x < t.p.x;) s(t.q, e.next.point, t.p)   == =  n.CCW ? w(A, t, e) : e = e.next
        }(A, t, e) : function(A, t, e) {

        for (; e.prev.point.x > t.p.x;) s(t.q, e.prev.point, t.p)   == =  n.CW ? m(A, t, e) : e = e.prev
    }(A, t, e)
}(A, t, e), c(A, t.p, t.q, e.triangle, t.q))
}

function c(A, t, e, g, i) {

    if (!h(g, t, e)) {

        var o = g.pointCCW(i),
        r = s(e, o, t);
        if (r   == =  n.COLLINEAR) throw new I("poly2tri EdgeEvent: Collinear not supported!", [e, o, t]);
        var C = g.pointCW(i),
        a = s(e, C, t);
        if (a   == =  n.COLLINEAR) throw new I("poly2tri EdgeEvent: Collinear not supported!", [e, C, t]);
        r   == =  a ? c(A, t, e, g = r   == =  n.CW ? g.neighborCCW(i) : g.neighborCW(i), i) : R(A, t, e, g, i)
    }
}

function h(A, t, e) {

    var g = A.edgeIndex(t, e);
    if (-1  ! ==   g) {

        A.markConstrainedEdgeByIndex(g);
        var I = A.getNeighbor(g);
        return I  &&  I.markConstrainedEdgeByPoints(t, e),
        !0
    }
return !1
}

function l(A, t) {

    var e = new i(t.prev.point, t.point, t.next.point);
    e.markNeighbor(t.prev.triangle),
    e.markNeighbor(t.triangle),
    A.addToMap(e),
    t.prev.next = t.next,
    t.next.prev = t.prev,
    D(A, e)  ||  A.mapTriangleToNodes(e)
}

function u(A) {

    var t = A.point.x - A.next.next.point.x,
    e = A.point.y - A.next.next.point.y;
    return g(e  >=  0, "unordered y"),
    t  >=  0  ||  Math.abs(t) < e
}

function D(A, t) {

    for (var e = 0; e < 3; ++e)
    if (!t.delaunay_edge[e]) {

        var g = t.getNeighbor(e);
        if (g) {

            var I = t.getPoint(e),
            i = g.oppositePoint(t, I),
            o = g.index(i);
            if (g.constrained_edge[o]  ||  g.delaunay_edge[o]) {

                t.constrained_edge[e] = g.constrained_edge[o];
                continue
            }
        if (d(I, t.pointCCW(I), t.pointCW(I), i)) {

            t.delaunay_edge[e] = !0,
            g.delaunay_edge[o] = !0,
            f(t, I, g, i);
            var r = !D(A, t);
            return r  &&  A.mapTriangleToNodes(t),
            (r = !D(A, g))  &&  A.mapTriangleToNodes(g),
            t.delaunay_edge[e] = !1,
            g.delaunay_edge[o] = !1,
            !0
        }
}
}
return !1
}

function d(A, t, e, g) {

    var I = A.x - g.x,
    i = A.y - g.y,
    o = t.x - g.x,
    r = t.y - g.y,
    C = I * r - o * i;
    if (C  <=  0) return !1;
    var n = e.x - g.x,
    s = e.y - g.y,
    a = n * i - I * s;
    return !(a  <=  0)  &&  (I * I + i * i) * (o * s - n * r) + (o * o + r * r) * a + (n * n + s * s) * C > 0
}

function f(A, t, e, g) {

    var I,
    i,
    o,
    r,
    C,
    n,
    s,
    a,
    B,
    E,
    Q,
    c;
    I = A.neighborCCW(t),
    i = A.neighborCW(t),
    o = e.neighborCCW(g),
    r = e.neighborCW(g),
    C = A.getConstrainedEdgeCCW(t),
    n = A.getConstrainedEdgeCW(t),
    s = e.getConstrainedEdgeCCW(g),
    a = e.getConstrainedEdgeCW(g),
    B = A.getDelaunayEdgeCCW(t),
    E = A.getDelaunayEdgeCW(t),
    Q = e.getDelaunayEdgeCCW(g),
    c = e.getDelaunayEdgeCW(g),
    A.legalize(t, g),
    e.legalize(g, t),
    e.setDelaunayEdgeCCW(t, B),
    A.setDelaunayEdgeCW(t, E),
    A.setDelaunayEdgeCCW(g, Q),
    e.setDelaunayEdgeCW(g, c),
    e.setConstrainedEdgeCCW(t, C),
    A.setConstrainedEdgeCW(t, n),
    A.setConstrainedEdgeCCW(g, s),
    e.setConstrainedEdgeCW(g, a),
    A.clearNeighbors(),
    e.clearNeighbors(),
    I  &&  e.markNeighbor(I),
    i  &&  A.markNeighbor(i),
    o  &&  A.markNeighbor(o),
    r  &&  e.markNeighbor(r),
    A.markNeighbor(e)
}

function p(A, t) {

    if (! function(A, t) {

        var e;
        return e = A.basin.left_highest ? A.basin.left_node.point.y - t.point.y : A.basin.right_node.point.y - t.point.y, A.basin.width > e
    }(A, t)  &&  (l(A, t), t.prev  ! ==   A.basin.left_node  ||  t.next  ! ==   A.basin.right_node)) {

    if (t.prev   == =  A.basin.left_node) {

        if (s(t.point, t.next.point, t.next.next.point)   == =  n.CW) return;
        t = t.next
    } else if (t.next   == =  A.basin.right_node) {

    if (s(t.point, t.prev.point, t.prev.prev.point)   == =  n.CCW) return;
    t = t.prev
} else t = t.prev.point.y < t.next.point.y ? t.prev : t.next;
p(A, t)
}
}

function w(A, t, e) {

    e.point.x < t.p.x  &&  (s(e.point, e.next.point, e.next.next.point)   == =  n.CCW ? M(A, t, e) : (y(A, t, e), w(A, t, e)))
}

function M(A, t, e) {

    l(A, e.next),
    e.next.point  ! ==   t.p  &&  s(t.q, e.next.point, t.p)   == =  n.CCW  &&  s(e.point, e.next.point, e.next.next.point)   == =  n.CCW  &&  M(A, t, e)
}

function y(A, t, e) {

    s(e.next.point, e.next.next.point, e.next.next.next.point)   == =  n.CCW ? M(A, t, e.next) : s(t.q, e.next.next.point, t.p)   == =  n.CCW  &&  y(A, t, e.next)
}

function m(A, t, e) {

    e.point.x > t.p.x  &&  (s(e.point, e.prev.point, e.prev.prev.point)   == =  n.CW ? S(A, t, e) : (N(A, t, e), m(A, t, e)))
}

function N(A, t, e) {

    s(e.prev.point, e.prev.prev.point, e.prev.prev.prev.point)   == =  n.CW ? S(A, t, e.prev) : s(t.q, e.prev.prev.point, t.p)   == =  n.CW  &&  N(A, t, e.prev)
}

function S(A, t, e) {

    l(A, e.prev),
    e.prev.point  ! ==   t.p  &&  s(t.q, e.prev.point, t.p)   == =  n.CW  &&  s(e.point, e.prev.point, e.prev.prev.point)   == =  n.CW  &&  S(A, t, e)
}

function R(A, t, e, i, o) {

    var r = i.neighborAcross(o);
    g(r, "FLIP failed due to missing triangle!");
    var C = r.oppositePoint(i, o);
    if (i.getConstrainedEdgeAcross(o)) {

        var n = i.index(o);
        throw new I("poly2tri Intersecting Constraints", [o, C, i.getPoint((n + 1) % 3), i.getPoint((n + 2) % 3)])
    }
if (a(o, i.pointCCW(o), i.pointCW(o), C))
if (f(i, o, r, C), A.mapTriangleToNodes(i), A.mapTriangleToNodes(r), o   == =  e  &&  C   == =  t) e   == =  A.edge_event.constrained_edge.q  &&  t   == =  A.edge_event.constrained_edge.p  &&  (i.markConstrainedEdgeByPoints(t, e), r.markConstrainedEdgeByPoints(t, e), D(A, i), D(A, r));
else {

    R(A, t, e, i = G(A, s(e, C, t), i, r, o, C), o)
}
else Y(A, t, e, i, r, _(t, e, r, C)),
c(A, t, e, i, o)
}

function G(A, t, e, g, I, i) {

    var o;
    return t   == =  n.CCW ? (o = g.edgeIndex(I, i), g.delaunay_edge[o] = !0, D(A, g), g.clearDelaunayEdges(), e) : (o = e.edgeIndex(I, i), e.delaunay_edge[o] = !0, D(A, e), e.clearDelaunayEdges(), g)
}

function _(A, t, e, g) {

    var i = s(t, g, A);
    if (i   == =  n.CW) return e.pointCCW(g);
    if (i   == =  n.CCW) return e.pointCW(g);
    throw new I("poly2tri [Unsupported] nextFlipPoint: opposing point on constrained edge!", [t, g, A])
}

function Y(A, t, e, I, i, o) {

    var r = i.neighborAcross(o);
    g(r, "FLIP failed due to missing triangle");
    var C = r.oppositePoint(i, o);
    a(e, I.pointCCW(e), I.pointCW(e), C) ? R(A, e, C, r, C) : Y(A, t, e, I, r, _(t, e, r, C))
}
t.triangulate = function(A) {

    A.initTriangulation(),
    A.createAdvancingFront(),
    function(A) {

        var t,
        e = A.pointCount();
        for (t = 1; t < e; ++t)
        for (var g = A.getPoint(t), I = E(A, g), i = g._p2t_edge_list, o = 0; i  &&  o < i.length; ++o) Q(A, i[o], I)
    }(A),
function(A) {

    var t = A.front().head().next.triangle,
    e = A.front().head().next.point;
    for (; !t.getConstrainedEdgeCW(e);) t = t.neighborCCW(e);
    A.meshClean(t)
}(A)
}
}
