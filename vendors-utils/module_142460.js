/**
 * Module: module_142460
 * Original ID: 142460
 */

function(A, g, I) {

    "use strict";
    var C = this  &&  this.__read  ||  function(A, g) {

        var I = "function"  ==  typeof Symbol  &&  A[Symbol.iterator];
        if (!I) return A;
        var C,
        e,
        B = I.call(A),
        t = [];
        try {

            for (;
            (void 0   == =  g  ||  g-- > 0)  &&  !(C = B.next()).done;) t.push(C.value)
        } catch (A) {

        e = {

            error: A
        }
} finally {

try {

    C  &&  !C.done  &&  (I = B.return)  &&  I.call(B)
} finally {

if (e) throw e.error
}
}
return t
},
e = this  &&  this.__spread  ||  function() {

    for (var A = [], g = 0; g < arguments.length; g++) A = A.concat(C(arguments[g]));
    return A
};
Object.defineProperty(g, "__esModule", {

    value: !0
}),
g.BodyUtil = void 0;
var B = I(815362),
t = I(819043),
i = function() {

    function A() {
    }
return A.buildEdgeByCurve3d = function(A, g, I, C, e, B, t) {

    if (B.has(g)) return (i = B.get(g)).coedges.push({

        sameDirWithEdge: !I,
        id: g,
        face: t,
        edge: i
    }),
i.coedges[i.coedges.length - 1];
var i = {

    curve3d: A,
    coedges: [],
    id: g,
    from: C,
    to: e
};
return C.edges.push(i),
e.edges.push(i),
i.coedges.push({

    sameDirWithEdge: !I,
    id: g,
    face: t,
    edge: i
}),
B.set(g, i),
i.coedges[i.coedges.length - 1]
},
A._buildFaceByCurve = function(g, I, C, e, t, i, Q, E, o, s, r, n, a, D, c, h) {

    var w,
    M = I,
    l = I.clone().translate(C),
    y = !0;
    switch (I.getType()) {

        case B.EN_GEO_ELEMENT_TYPE.EN_LINE_3D:
        var d = I.getDirection();
        w = new B.Plane(t.point, d, e);
        break;
        case B.EN_GEO_ELEMENT_TYPE.EN_ARC_3D:
        var u = I;
        u.getCoord().getDz().equals(g.getCoord().getDz())  ||  (y = !1),
        w = B.Cylinder.makeCylinderByArc3d(u);
        break;
        default:
        throw "Unsupported"
    }
var p = {

    outer: [],
    surface: {

        surface: w,
        sameDirWithSurface: y
    },
id: a,
shell: c,
oldId: D
},
N = p.outer;
return N.push(A.buildEdgeByCurve3d(new B.Line3d(t.point, i.point), o, !0, t, i, h, p)),
N.push(A.buildEdgeByCurve3d(M, n, !1, t, Q, h, p)),
N.push(A.buildEdgeByCurve3d(new B.Line3d(Q.point, E.point), s, !1, Q, E, h, p)),
N.push(A.buildEdgeByCurve3d(l, r, !0, i, E, h, p)),
c.faces.push(p),
{

    left: N[0],
    bot: N[1],
    right: N[2],
    top: N[3],
    face: p
}
},
A.dirAndNormalSeamSide = function(A, g) {

    if (A.getType()   == =  B.EN_GEO_ELEMENT_TYPE.EN_PLANE) return A.getCoord().getDz().dot(g) > 0;
    throw "dirAndNormalSeamSide"
},
A.processPath = function(A) {

    for (var g = [], I = 0; I < A.length; ++I) {

        for (var C = [], e = 0; e < A[I].length; ++e)
        if (A[I][e].curve.getType()   == =  B.EN_GEO_ELEMENT_TYPE.EN_LINE_2D) C.push(A[I][e]);
        else {

            if (A[I][e].curve.getType()  ! ==   B.EN_GEO_ELEMENT_TYPE.EN_ARC_2D) throw "processPath";
            var t = A[I][e].curve,
            i = t.getA(),
            Q = 2 * Math.acos(1 - .001 / i),
            E = t.getRange(),
            o = Math.floor((E.max - E.min) / Q) + 2;
            o < 5  &&  (o = 5),
            Q = (E.max - E.min) / o,
            C.push({

                curve: new B.Line2d(t.getStartPt(), t.getPtAt(Q + E.min)),
                id: A[I][e].id
            });
        for (var s = 2; s < o; ++s) C.push({

            curve: new B.Line2d(t.getPtAt((s - 1) * Q + E.min), t.getPtAt(s * Q + E.min)),
            id: A[I][e].id
        });
    C.push({

        curve: new B.Line2d(t.getPtAt((o - 1) * Q + E.min), t.getEndPt()),
        id: A[I][e].id
    })
}
g.push(C)
}
return g
},
A.buildBodyBy2dPath = function(g) {

    var I = g.surface,
    C = g.direction,
    e = g.length;
    if (e < 0) throw "buildBodyBy2dPath";
    for (var t = new Map, i = A.dirAndNormalSeamSide(I, C), Q = i ? 1 : -1, E = 0, o = new B.Vector3(C).multiply(e), s = A.processPath(g.region), r = [], n = 0; n < s.length; ++n) {

        for (var a = [], D = (R = s[n]).length, c = 0; D; --D, c = (c + Q + R.length) % R.length) {

            var h = i ? R[c].curve : R[c].curve.reversed(),
            w = I.getCurve3d(h),
            M = {

                curve: w,
                pointBot: {

                    point: w.getStartPt(),
                    edges: [],
                    id: E++
                },
            pointTop: {

                point: w.getStartPt().added(o),
                edges: [],
                id: E++
            },
        faceId: E++,
        edgeIdTop: E++,
        edgeIdBot: E++,
        edgeId: E++,
        oldId: [R[c].id]
    };
a.push(M),
0  ==  e  &&  (M.edgeIdTop = M.edgeIdBot, M.pointTop = M.pointBot)
}
r.push(a)
}
for (var l = {

    faces: [],
    id: g.id
}, y = [], d = [], u = 0; u < r.length; ++u) {

a = r[u];
var p = [],
N = [];
for (n = 0; n < a.length; ++n) {

    var S = (n + 1) % a.length,
    G = A._buildFaceByCurve(I, a[n].curve, o, C, a[n].pointBot, a[n].pointTop, a[S].pointBot, a[S].pointTop, a[n].edgeId, a[S].edgeId, a[n].edgeIdTop, a[n].edgeIdBot, a[n].faceId, a[n].oldId, l, t);
    p.push(G.top),
    N.push(G.bot)
}
y.push(p),
d.push(N)
}
var k = {

    shell: l,
    outer: [],
    holes: [],
    surface: {

        surface: I.clone().translate(o),
        sameDirWithSurface: i
    },
id: "topface"
},
K = {

    shell: l,
    outer: [],
    holes: [],
    surface: {

        surface: I,
        sameDirWithSurface: !i
    },
id: "botface"
};
for (n = 0; n < y.length; ++n) {

    var R = n ? [] : k.outer;
    for (p = y[n], u = 0; u < p.length; ++u) {

        M = {

            edge: p[u].edge,
            sameDirWithEdge: !p[u].sameDirWithEdge,
            face: k,
            id: p[u].id
        };
    p[u].edge.coedges.push(M),
    R.push(M)
}
n  &&  k.holes.push(R)
}
for (n = 0; n < d.length; ++n) {

    for (R = n ? [] : K.outer, N = d[n], u = 0; u < N.length; ++u) {

        M = {

            edge: N[u].edge,
            sameDirWithEdge: !N[u].sameDirWithEdge,
            face: K,
            id: N[u].id
        };
    N[u].edge.coedges.push(M),
    R.push(M)
}
R.reverse(),
n  &&  K.holes.push(R)
}
return l.faces.push(K),
l.faces.push(k),
{

    shell: l,
    botface: K,
    topface: k
}
},
A.buildBodyByProfile = function(g) {

    for (var I = [], C = e([g.region.outer], g.region.holes), B = 0; B < C.length; ++B) {

        for (var t = [], i = 0; i < C[B].length; ++i) t.push({

            curve: C[B][i].isRev ? C[B][i].edge.curve.reversed() : C[B][i].edge.curve,
            id: C[B][i].id
        });
    I.push(t)
}
return A.buildBodyBy2dPath({

    region: I,
    surface: g.surface,
    direction: g.direction,
    length: g.length,
    id: g.region.id
})
},
A.mathShellToPTShell = function(A, g, I, C) {

    for (var e = [], B = 0; B < A.length; ++B) {

        for (var t = A[B].getFaces(), i = new Map, Q = new Map, E = {

            faces: []
        }, o = 0; o < t.length; ++o) {

        var s = {

            surface: t[o].getSurface(),
            sameDirWithSurface: t[o].getSameDirWithSurface()
        },
    r = {

        surface: s,
        outer: [],
        holes: [],
        shell: E,
        id: g
    };
C.set(g++, t[o]);
for (var n = t[o].getWires(), a = 0; a < n.length; ++a) {

    var D = a ? [] : r.outer;
    a  &&  r.holes.push(D);
    for (var c = n[a].getCoedge3ds(), h = 0; h < c.length; ++h) {

        var w = c[h].getEdge();
        if (!w) throw "edge  ==  undefined";
        var M = i.get(w),
        l = w.getStartVertex(),
        y = w.getEndVertex(),
        d = Q.get(l),
        u = Q.get(y);
        d  ||  (d = {

            point: l.getPoint(),
            edges: []
        }, Q.set(l, d)),
    u  ||  (u = {

        point: y.getPoint(),
        edges: []
    }, Q.set(y, u)),
M  ||  (M = {

    curve3d: w.getCurve().clone(),
    coedges: [],
    from: d,
    to: u
}, d.edges.push(M), u.edges.push(M), i.set(w, M));
var p = {

    edge: M,
    sameDirWithEdge: s.sameDirWithSurface ? c[h].getSameDirWithEdge() : !c[h].getSameDirWithEdge(),
    face: r
};
M.coedges.push(p),
D.push(p)
}
s.sameDirWithSurface  ||  D.reverse()
}
E.faces.push(r)
}
E.id = I++,
e.push(E)
}
return e
},
A.toMathBrep = function(A, g) {

    for (var I = new Map, C = new Map, B = new Map, i = new Map, Q = new t.Shell, E = 0; E < A.length; ++E)
    for (var o = 0; o < A[E].faces.length; ++o) {

        var s = [],
        r = [A[E].faces[o].outer];
        A[E].faces[o].holes  &&  r.push.apply(r, e(A[E].faces[o].holes));
        for (var n = A[E].faces[o].surface.sameDirWithSurface ? 1 : -1, a = 0; a < r.length; ++a) {

            for (var D = new t.Wire, c = 0, h = r[a].length; h; c = (c + n + r[a].length) % r[a].length, --h) {

                var w = C.get(r[a][c].edge.from);
                w  ||  (C.set(r[a][c].edge.from, w = new t.Vertex(r[a][c].edge.from.point)), Q.addVertex(w));
                var M = C.get(r[a][c].edge.to);
                M  ||  (C.set(r[a][c].edge.to, M = new t.Vertex(r[a][c].edge.to.point)), Q.addVertex(M));
                var l = B.get(r[a][c].edge);
                l  ||  (B.set(r[a][c].edge, l = new t.Edge(r[a][c].edge.curve3d, w, M)), Q.addEdge(l));
                var y = i.get(r[a][c]);
                y  ||  i.set(r[a][c], y = new t.Coedge3d(l, n > 0 ? r[a][c].sameDirWithEdge : !r[a][c].sameDirWithEdge)),
                D.addCoedge3d(y)
            }
        0  !=  r[a].length  &&  s.push(D)
    }
if (0  !=  s.length) {

    var d = new t.Face(A[E].faces[o].surface.surface, A[E].faces[o].surface.sameDirWithSurface, s),
    u = [],
    p = A[E].faces[o].oldId;
    if (g)
    for (h = 0; h < p.length; ++h) u.push(g.get(p[h]));
    I.set(d, u),
    Q.addFace(d)
}
}
return {

    bodys: [
        [Q]
    ],
originalFace: I
}
},
A
}();
g.BodyUtil = i
}
