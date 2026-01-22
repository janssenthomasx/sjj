/**
 * Module: module_537054
 * Original ID: 537054
 */

(A, g, I) => {

    "use strict";
    Object.defineProperty(g, "__esModule", {

        value: !0
    }),
g.ClipperD3 = void 0;
var C,
e = I(815362),
B = I(747036),
t = I(79686),
i = I(202888),
Q = I(142460),
E = I(177076);
! function(A) {

    A[A.cross = 0] = "cross",
    A[A.miter_l = 1] = "miter_l",
    A[A.miter_r = 2] = "miter_r"
}(C  ||  (C = {
}));
var o = function() {

    function A(g) {

        void 0   == =  g  &&  (g = 1e-6),
        A._init(g, this),
        this.maxHorEdgeId = 0,
        this.minHorEdgeId = 0
    }
return Object.defineProperty(A.prototype, "applyEdgeId", {

    get: function() {

        return this.edgeMaxID++
    },
enumerable: !1,
configurable: !0
}),
A._init = function(A, g) {

    g.lengthtol = A,
    g.tmpPointInfo = [],
    g.tmp2dInput = [],
    g.idGenerate = new t.IDGenerate,
    g.idToFace = new Map,
    g.newIdToFace = new Map,
    g.idTohorizontalFace = new Map,
    g.disjoint = new i.Disjoint,
    g.withBg = new Set,
    g.regionIdmapFace = new Map,
    g.faceMaploop2d = new Map,
    g.mapVeId = new Map,
    g.currFace = [],
    g.faceMap = new Map,
    g.edgeMaxID = 0,
    g.allFace = [],
    g.afl = [],
    g.allFaceIndex = 0
},
A.curve2dSeamDirection = function(A, g, I) {

    void 0   == =  I  &&  (I = 1e-6);
    var C = A.getType();
    if (C  ! ==   g.getType()) throw "curve2dSeamDirection1";
    if (C   == =  e.EN_GEO_ELEMENT_TYPE.EN_LINE_2D) {

        var B = g;
        return A.getDirection().equals(B.getDirection(), I)
    }
throw "curve2dSeamDirection2"
},
A.curve3dSeamDirection = function(A, g) {

    var I = A.getType();
    if (I  ! ==   g.getType()) throw "curve3dSeamDirection1";
    if (I   == =  e.EN_GEO_ELEMENT_TYPE.EN_LINE_3D) {

        var C = g;
        return A.getDirection().equals(C.getDirection())
    }
throw "curve3dSeamDirection2"
},
A.buildCurve3d = function(A, g) {

    if (A.getType()   == =  e.EN_GEO_ELEMENT_TYPE.EN_LINE_2D) {

        var I = A.getStartPt(),
        C = A.getEndPt();
        return new e.Line3d({

            x: I.x,
            y: I.y,
            z: g
        }, {

        x: C.x,
        y: C.y,
        z: g
    })
}
throw "buildCurve3d"
},
A.getWind = function(A, g) {

    for (var I = 0, C = 0; C < A.length; ++C) I  +=  g.get(A[C]);
    return I
},
A.isEligibleRegion = function(g, I, C) {

    return -1  ! ==   g.id  &&  C(A.getWind(g.oldId, I))
},
A.prototype.preBuild = function(A) {

    this.idToFace = new Map;
    for (var g = 0; g < A.length; ++g)
    for (var I = 0; I < A[g].faces.length; ++I) this.idToFace.set(A[g].faces[I].id, A[g].faces[I])
},
A.prototype.clipper3d = function(A, g, I, C) {

    void 0   == =  C  &&  (C = !1);
    for (var e = new Map, B = A.slice(), t = 0; t < g.length; ++t) B.push(g[t]);
    var i = Q.BodyUtil.mathShellToPTShell(B, 0, 0, e),
    o = new Map;
    for (t = 0; t < i.length; ++t) o.set(i[t].id, t < A.length ? 1 : E.DIVISIONS_NUMBER);
    return Q.BodyUtil.toMathBrep([this.clipper(i, o, E.StOperator[I], C)], e)
},
A.prototype._updateAfl = function(A, g) {

    for (; this.allFaceIndex < this.allFace.length  &&  this.allFace[this.allFaceIndex].box.min.z  <=  g + this.lengthtol;) this.afl.push(this.allFace[this.allFaceIndex++]);
    for (var I = 0; I < this.afl.length; ++I) this.afl[I].box.max.z < A - this.lengthtol  &&  (this.afl[I] = this.afl[this.afl.length - 1], this.afl.pop(), --I)
},
A.prototype.clipper = function(g, I, C, e) {

    A._init(this.lengthtol, this),
    this.preBuild(g);
    var B = this._getCrossList(g, e),
    t = [],
    i = [],
    Q = function(A) {

        for (var g = 0; g < A.length; ++g) i.push(A[g]);
        return A
    };
this.allFace.sort((function(A, g) {

    return A.box.min.z - g.box.min.z
}));
for (var E = 1; E < B.length; ++E) {

    var o = B[E],
    s = B[E - 1],
    r = .5 * (B[E - 1] + B[E]);
    this._updateAfl(s, r + this.lengthtol),
    this._getSection(r);
    var n = Q(this.processSection(s, o, I, C));
    Q(this._processBot(n, t, s)),
    this._updateAfl(r, o),
    t = this._processTop(n, o, this.getHorizontalFace(o), I, C)
}
return this._buildBody(i)
},
A.prototype.mergeEdge = function(A, g) {

    if (A.curve3d.getType()  ! ==   g.curve3d.getType()) return !1;
    if (A.curve3d.getType()  ! ==   e.EN_GEO_ELEMENT_TYPE.EN_LINE_3D) throw " ";
    var I = A.curve3d,
    C = g.curve3d,
    B = I.getDirection(),
    t = C.getDirection();
    if (!B.equals(t, this.lengthtol)  &&  !B.reversed().equals(t, this.lengthtol)) return !1;
    var i = void 0,
    Q = void 0;
    A.from  ==  g.from ? (i = g.to, Q = A.to, A.from) : A.from  ==  g.to ? (i = g.from, Q = A.to, A.from) : A.to  ==  g.to ? (i = A.from, Q = g.from, A.to) : (i = A.from, Q = g.to, A.to),
    A.curve3d = new e.Line3d(i.point, Q.point),
    A.from = i,
    A.to = Q;
    for (var E = 0; E < i.edges.length; ++E)
    if (i.edges[E]   == =  g) {

        i.edges[E] = A;
        break
    }
for (E = 0; E < Q.edges.length; ++E)
if (Q.edges[E]   == =  g) {

    Q.edges[E] = A;
    break
}
return !0
},
A.prototype._buildBody = function(A) {

    for (var g = {

        faces: []
    }, I = new Map, C = new Map, B = new Map, t = [], Q = 0; Q < A.length; ++Q) {

    var E = (J = A[Q].edge.curve3d).getStartPt(),
    o = J.getEndPt();
    t.push([E.x, E.y, E.z]),
    t.push([o.x, o.y, o.z])
}
var s = new i.MergePoint(1e-5).merge(t),
r = [],
n = s.index;
for (Q = 0; Q < s.points.length; ++Q) r.push({

    edges: [],
    point: {

        x: s.points[Q][0],
        y: s.points[Q][1],
        z: s.points[Q][2]
    }
});
var a = [],
D = [];
for (Q = 0; Q < A.length; ++Q)
if (n[Q << 1]  ! ==   n[Q << 1 | 1]) {

    var c = B.get(A[Q].edge);
    if (null  ==  A[Q].face) throw " allCoedgess[i].face  ==  undefined ";
    var h = C.get(A[Q].face);
    if (!c) {

        c = {

            curve3d: new e.Line3d(r[n[Q << 1]].point, r[n[Q << 1 | 1]].point),
            coedges: [],
            from: r[n[Q << 1]],
            to: r[n[Q << 1 | 1]],
            id: A[Q].edge.id
        },
    B.set(A[Q].edge, c),
    D.push(c),
    r[n[Q << 1]].edges.push(c),
    r[n[Q << 1 | 1]].edges.push(c)
}
h  ||  (h = {

    outer: [],
    holes: [],
    surface: A[Q].face.surface,
    shell: g,
    id: A[Q].face.id,
    oldId: this._getFaceOldId(A[Q].face.id)
}, C.set(A[Q].face, h));
var w = I.get(h);
w  ||  (w = [], a.push(w), I.set(h, w));
var M = {

    edge: c,
    face: h,
    sameDirWithEdge: A[Q].sameDirWithEdge,
    id: A[Q].id
};
c.coedges.push(M),
w.push(M)
}
var l = new Set;
for (Q = 0; Q < D.length; ++Q) {

    var y = D[Q];
    if (2   == =  y.coedges.length  &&  y.coedges[0].face   == =  y.coedges[1].face) {

        l.add(y.coedges[0]),
        l.add(y.coedges[1]),
        this.disjoint.merge(y.coedges[0].id, y.coedges[1].id),
        y.coedges.length = 0;
        for (var d = 0; d < y.from.edges.length; ++d)
        if (y.from.edges[d]   == =  y) {

            y.from.edges[d] = y.from.edges[y.from.edges.length - 1],
            y.from.edges.pop();
            break
        }
    for (d = 0; d < y.to.edges.length; ++d)
    if (y.to.edges[d]   == =  y) {

        y.to.edges[d] = y.to.edges[y.to.edges.length - 1],
        y.to.edges.pop();
        break
    }
}
}
for (d = 0; d < r.length; ++d)
for (var u = r[d].edges, p = 0; p < u.length; ++p) u[p].coedges.length  ||  (u[p] = u[u.length - 1], u.pop(), --p);
for (d = 0; d < r.length; ++d)
if (2  ==  r[d].edges.length) {

    u = r[d].edges;
    if (this.mergeEdge(u[0], u[1]))
    for (Q = 0; Q < u[1].coedges.length; ++Q) l.add(u[1].coedges[Q])
}
var N = function(A) {

    for (var g = 0, I = 1, C = 0; I < A.length; ++I) g  +=  A[C].x * A[I].y - A[C].y * A[I].x,
    C = I;
    return .5 * g
},
S = new Map;
for (Q = 0; Q < a.length; ++Q)
for (h = (K = a[Q])[0].face, d = 0; d < K.length; ++d)
if (!l.has(K[d])) {

    var G = this.disjoint.find(K[d].id);
    if (!S.has(G)) {

        var k = {

            outer: [],
            surface: h.surface,
            shell: h.shell,
            id: h.id,
            oldId: h.oldId
        };
    S.set(G, k),
    g.faces.push(k)
}
}
for (Q = 0; Q < a.length; ++Q) {

    var K,
    R = (K = a[Q])[0].face.surface.surface,
    F = K[0].face.surface.sameDirWithSurface;
    for (p = 0; p < K.length; ++p)
    if (!l.has(K[p])) {

        G = this.disjoint.find(K[p].id),
        h = S.get(G);
        for (var f = [], U = K[p], Y = 0; !l.has(U);) {

            var J = R.getCurve2d(U.edge.curve3d);
            U.sameDirWithEdge  ||  J.reverse(),
            Y  +=  N(J.discrete()),
            f.push(U),
            l.add(U);
            var m = U.sameDirWithEdge ? U.edge.to : U.edge.from;
            for (d = 0; d < m.edges.length; ++d) {

                M = m.edges[d].coedges;
                for (var L = !1, H = 0; H < M.length; ++H) {

                    if (!l.has(M[H]))
                    if (M[H].face  ==  U.face)
                    if ((M[H].sameDirWithEdge ? M[H].edge.from : M[H].edge.to)  ==  m  &&  this.disjoint.find(U.id)  ==  this.disjoint.find(M[H].id)) {

                        U = M[H],
                        L = !0;
                        break
                    }
            }
        if (L) break
    }
}
for (d = 0; d < f.length; ++d) f[d].face = h;
Y > 0  &&  F  ||  Y < 0  &&  !F ? h.outer = f : h.holes ? h.holes.push(f) : h.holes = [f]
}
}
return g
},
A.prototype.getCoeEdgeByvEdges = function(A, g) {

    for (var I = [], C = this.maxHorEdgeId, B = 0; B < A.length; B  +=  2) {

        var t = A[B].face;
        if (void 0   == =  t) throw " face   == =  undefined";
        if (t.surface.surface.getType()  ! ==   e.EN_GEO_ELEMENT_TYPE.EN_PLANE) throw "Unsupported curve type";
        var i = {

            curve: g ? new e.Line2d(A[B + 1].edge.curve3d.getEndPt(), A[B].edge.curve3d.getEndPt()) : new e.Line2d(A[B].edge.curve3d.getStartPt(), A[B + 1].edge.curve3d.getStartPt()),
            id: C++,
            lregion: g ? void 0 : 1,
            rregion: g ? 0 : void 0
        };
    this.currFace.push(A[B].face),
    I.push(i),
    this.mapVeId.set(i, A[B].id)
}
return I
},
A.prototype._addEdges2dByHorFace = function(A, g, I, C) {

    var B = new e.Plane({

        x: 0,
        y: 0,
        z: I
    }, e.Vector3.X(), e.Vector3.Y());
this.faceMap.clear();
for (var t = A.length, i = 2, Q = function(g) {

    for (var I = 0; I < g.length; ++I) {

        var C = B.getCurve2d(g[I].edge.curve3d);
        g[I].sameDirWithEdge  ||  C.reverse(), A.push({

            curve: C,
            lregion: i,
            rregion: i + 1,
            id: t++
        })
}
}, E = 0; E < g.length; ++E) {

this.faceMap.set(i, g[E]),
this.faceMap.set(i + 1, g[E]);
var o = g[E].outer,
s = g[E].holes;
if (Q(o), s)
for (var r = 0; r < s.length; ++r) Q(s[r]);
i  +=  2
}
},
A.prototype._processTop = function(A, g, I, C, e) {

    this.mapVeId.clear(),
    this.maxHorEdgeId = 0,
    this.currFace.length = 0;
    var B = this.getCoeEdgeByvEdges(A, !0);
    return this.minHorEdgeId = B.length,
    this._addEdges2dByHorFace(B, I, g, C),
    this.maxHorEdgeId = B.length,
    B
},
A.prototype._processBot = function(g, I, C) {

    for (var t = this.getCoeEdgeByvEdges(g, !1), i = 0; i < I.length; ++i) t.push(I[i]);
    var Q = (new B.ClipperPlusLibWrapper).exbool(t);
    t.sort((function(A, g) {

        return A.id - g.id
    }));
for (var E = Q.list, o = [], s = [], r = new Map, n = new Set, a = new Set, D = 0; D < E.length; ++D) {

    var c = !1,
    h = !1,
    w = E[D].oldId,
    M = [];
    if (w) {

        for (i = 0; i < w.length; ++i) 0  ==  w[i]  &&  (h = !0),
        1  ==  w[i]  &&  (c = !0);
        for (i = 0; i < w.length; ++i) 0  !=  w[i]  &&  1  !=  w[i]  &&  M.push(this.faceMap.get(w[i]).id)
    }
var l = {

    surface: {

        surface: new e.Plane({

            x: 0,
            y: 0,
            z: C
        }, h ? {

        x: 1,
        y: 0,
        z: 0
    } : {

    x: 0,
    y: 1,
    z: 0
}, h ? {

x: 0,
y: 1,
z: 0
} : {

x: 1,
y: 0,
z: 0
}),
sameDirWithSurface: !0
},
outer: [],
oldId: M
};
l.id = this._setFace(M, l);
var y = [E[D].outer],
d = E[D].holes;
if (d)
for (i = 0; i < d.length; ++i) y.push(d[i]);
for (var u = -1, p = 0; p < y.length; ++p)
for (var N = y[p], S = 0; S < N.length; ++S) {

    if (null  ==  N[S].oldId) throw "loop[t].oldId  ==  undefined";
    var G = r.get(N[S].edge);
    G  ||  (G = {

        coedges: [],
        curve3d: A.buildCurve3d(N[S].edge.curve, C),
        id: this.applyEdgeId
    }, r.set(N[S].edge, G), o.push(G));
for (i = 0; i < N[S].oldId.length; ++i) {

    var k = N[S].oldId[i];
    if (k  >=  this.maxHorEdgeId) {

        if (null  ==  g[2 * (k  -=  this.maxHorEdgeId)].face) throw "face  ==  undefined";
        if (a.has(N[S].edge)) continue;
        var K = this.applyEdgeId;
        G.coedges.push({

            edge: G,
            sameDirWithEdge: A.curve2dSeamDirection(t[k + this.maxHorEdgeId].curve, N[S].edge.curve),
            face: g[2 * k].face,
            id: K
        }),
    this.disjoint.merge(K, g[2 * k].id)
} else if (k < this.minHorEdgeId) {

if (n.has(N[S].edge)) continue;
var R = this.mapVeId.get(t[k]);
K = this.applyEdgeId;
this.disjoint.merge(K, R),
G.coedges.push({

    edge: G,
    sameDirWithEdge: A.curve2dSeamDirection(t[k].curve, N[S].edge.curve),
    face: this.currFace[t[k].id],
    id: K
})
}
}
if (a.add(N[S].edge), n.add(N[S].edge), h  ! ==   c) {

    var F = N[S].isRev;
    h  &&  (F = !F);
    var f = this.applyEdgeId;
    this.disjoint.merge(f, u),
    G.coedges.push({

        edge: G,
        sameDirWithEdge: F,
        face: l,
        id: u = f
    })
}
}
}
for (i = 0; i < o.length; ++i)
for (D = 0; D < o[i].coedges.length; ++D) s.push(o[i].coedges[D]);
return s
},
A.prototype._edgeLengthen = function(A, g, I) {

    if (A.getType()   == =  e.EN_GEO_ELEMENT_TYPE.EN_LINE_3D) {

        var C = A,
        B = C.getDirection(),
        t = C.getStartPt(),
        i = (g - t.z) / B.z,
        Q = (I - t.z) / B.z,
        E = t.added(B.multiplied(i)),
        o = t.added(B.multiplied(Q));
        return {

            curve3d: new e.Line3d(E, o),
            coedges: [],
            id: this.applyEdgeId
        }
}
throw "Unsupported curve type"
},
A.prototype._regionFilter = function(g, I, C) {

    for (var e = this, B = [], t = new Set, i = function(g) {

        for (var i = 0; i < g.length; ++i) {

            var Q = g[i];
            if (!t.has(Q.edge)) {

                var E = A.isEligibleRegion(Q.edge.coedges[0].region, I, C),
                o = A.isEligibleRegion(Q.edge.coedges[1].region, I, C);
                if (t.add(Q.edge), E  !=  o) {

                    var s = e.idToFace.get(Q.oldId[0]);
                    if (!s) throw "_regionFilter";
                    var r = {

                        surface: s.surface.surface,
                        sameDirWithSurface: s.surface.sameDirWithSurface
                    },
                n = void 0,
                a = void 0;
                E ? (a = Q.edge.curve.getDerivatives(Q.edge.curve.getRange().min, 1)[1], Q.edge.coedges[0].isRev  &&  a.reverse(), n = s.surface.surface.getNormAt(Q.edge.curve.getStartPt())) : (a = Q.edge.curve.getDerivatives(Q.edge.curve.getRange().min, 1)[1], Q.edge.coedges[1].isRev  &&  a.reverse(), n = s.surface.surface.getNormAt(Q.edge.curve.getStartPt())), r.sameDirWithSurface  ||  n.reverse(), a.cross({

                    x: n.x,
                    y: n.y
                }) > 0  &&  (r.sameDirWithSurface = !r.sameDirWithSurface);
            var D = {

                surface: r,
                outer: [],
                holes: [],
                id: 0
            };
        Q.id = D.id = e._setFace(Q.oldId, D), B.push(Q)
    }
}
}
}, Q = 0; Q < g.length; ++Q)
if (A.isEligibleRegion(g[Q], I, C)) {

    i(g[Q].outer);
    for (var E = 0; E < g[Q].holes.length; ++E) i(g[Q].holes[E])
}
return B
},
A.prototype.processSection = function(g, I, C, t) {

    for (var i = this, Q = (new B.ClipperPlusLibWrapper).exbool(this.tmp2dInput).list, E = this._regionFilter(Q, C, t), o = [], s = new Map, r = new Map, n = function(A) {

        for (var g = 0; g < A.length; ++g) {

            var I = A[g].isRev ? A[g].edge.to : A[g].edge.from,
            C = r.get(I);
            C ? C.push(A[g].edge.oldId[0]) : r.set(I, [A[g].edge.oldId[0]])
        }
}, a = 0; a < Q.length; ++a) {

n(Q[a].outer);
var D = Q[a].holes;
if (void 0  ! ==   D)
for (var c = 0; c < D.length; ++c) n(D[c])
}
var h = function(A, g, I, C) {

    var B = s.get(A);
    if (B) {

        var t = {

            edge: B,
            sameDirWithEdge: !g,
            id: i.applyEdgeId
        };
    return B.coedges.push(t),
    o.push(t),
    t
}
if (A.oldId  &&  A.oldId.length) {

    t = {

        edge: M = i._edgeLengthen(i.tmpPointInfo[A.oldId[0]].edge, I, C),
        sameDirWithEdge: !g,
        id: i.applyEdgeId
    };
return M.coedges.push(t),
s.set(A, M),
o.push(t),
t
}
var Q = r.get(A);
if (void 0   == =  Q) throw "ids   == =  undefined";
for (var E = Q[0], n = void 0, a = 0; a < Q.length; ++a)
if (E  !=  Q[a]) {

    n = Q[a];
    break
}
if (void 0   == =  n) throw "id2   == =  undefined";
var D = i.idToFace.get(E),
c = i.idToFace.get(n);
if (!D  ||  !c) throw "error";
for (var h = i._crossSurface(D.surface, c.surface), w = 0; w < h.length; ++w) {

    if (h[w].getType()   == =  e.EN_GEO_ELEMENT_TYPE.EN_LINE_3D) {

        var M;
        t = {

            edge: M = i._edgeLengthen(h[w], I, C),
            sameDirWithEdge: !g,
            id: i.applyEdgeId
        };
    return M.coedges.push(t),
    s.set(A, M),
    o.push(t),
    t
}
throw "processSection1"
}
throw "processSection2"
};
return function(e) {

    for (var B = 0; B < e.length; ++B) {

        var Q = void 0,
        E = void 0,
        o = !1;
        A.isEligibleRegion(e[B].region, C, t) ? e[B].isRev  &&  (o = !0) : e[B].isRev  ||  (o = !0),
        o ? (Q = e[B].edge.to, E = e[B].edge.from) : (Q = e[B].edge.from, E = e[B].edge.to);
        var s = e[B].oldId;
        if (void 0   == =  s) throw "oldId   == =  undefined";
        var r = h(Q, !0, g, I),
        n = h(E, !1, g, I);
        i.disjoint.merge(r.id, n.id);
        var a = i.idToFace.get(s[0]);
        if (void 0   == =  a) throw "surface   == =  undefined";
        var D = e[B].id,
        c = i._getFace(D);
        c ? (r.face = c, n.face = c) : (n.face = r.face = {

            outer: [],
            surface: a.surface,
            oldId: s,
            id: D
        }, i._setFace(s, r.face))
}
}(E),
o
},
A.prototype.getHorizontalFace = function(A) {

    for (var g = [], I = 0; I < this.afl.length; ++I)
    if (this.afl[I].surface.surface.getType()   == =  e.EN_GEO_ELEMENT_TYPE.EN_PLANE) {

        var C = this.afl[I].surface.surface.getCoord(),
        B = C.getOrigin();
        if (!(Math.abs(B.z - A) > this.lengthtol)) {

            var t = C.getDz();
            (t.equals({

                x: 0,
                y: 0,
                z: -1
            }, this.lengthtol)  ||  t.equals({

            x: 0,
            y: 0,
            z: 1
        }, this.lengthtol))  &&  g.push(this.afl[I])
}
}
return g
},
A.prototype._getSectionFace_PLANE = function(A, g) {

    if (!(Math.abs(g) > 1e30)) {

        var I = A.surface.surface.getCoord().getDz();
        if (!I.equals({

            x: 0,
            y: 0,
            z: 1
        }, this.lengthtol)  &&  !I.equals({

        x: 0,
        y: 0,
        z: -1
    }, this.lengthtol)) {

    var C = [],
    B = A.outer.slice();
    if (A.holes)
    for (var t = 0; t < A.holes.length; ++t)
    for (var i = 0; i < A.holes[t].length; ++i) B.push(A.holes[t][i]);
    var Q = this._crossSurface(A.surface, {

        surface: new e.Plane({

            x: 0,
            y: 0,
            z: g
        }, {

        x: 1,
        y: 0,
        z: 0
    }, {

    x: 0,
    y: 1,
    z: 0
})
});
if (A.surface.sameDirWithSurface  ||  Q[0].reverse(), 1   == =  Q.length) {

    var E = Q[0];
    for (t = 0; t < B.length; ++t) {

        if (B[t].edge.curve3d.getType()  ! ==   e.EN_GEO_ELEMENT_TYPE.EN_LINE_3D) throw "Unsupported curve type";
        var o = B[t].edge.curve3d,
        s = o.getStartPt(),
        r = o.getEndPt();
        if (s.z > r.z  &&  o.reversed(), s.z < g  &&  r.z > g  ||  s.z > g  &&  r.z < g) {

            var n = Math.abs(s.z - g),
            a = Math.abs(r.z - g),
            D = new e.Vector3((s.x * a + r.x * n) / (n + a), (s.y * a + r.y * n) / (n + a), g);
            C.push({

                pos: {

                    x: D.x,
                    y: D.y
                },
            edge: o,
            horizontal: !1,
            t: E.getParamAt(D),
            face: A
        })
}
}
C.sort((function(A, g) {

    return A.t - g.t
}));
for (t = 0; t < C.length; ++t) {

    this.tmpPointInfo.push(C[t]);
    s = C[t].pos;
    var c = this.tmpPointInfo.length - 1;
    this.tmpPointInfo.push(C[++t]);
    var h = this.tmpPointInfo.length - 1;
    r = C[t].pos;
    this.tmp2dInput.push({

        curve: new e.Line2d(s, r),
        lregion: A.shell.id,
        from: c,
        to: h,
        id: A.id
    })
}
}
}
}
},
A.prototype._getSectionFace = function(A, g) {

    if (A.surface.surface.getType()   == =  e.EN_GEO_ELEMENT_TYPE.EN_PLANE) return this._getSectionFace_PLANE(A, g)
},
A.prototype._getSection = function(A) {

    this.tmp2dInput.length = 0;
    for (var g = 0; g < this.afl.length; ++g) this._getSectionFace(this.afl[g], A)
},
A.prototype._processCurvePoint = function(A, g) {

    if (A.getType()  ! ==   e.EN_GEO_ELEMENT_TYPE.EN_LINE_3D) throw "_processCurvePoint";
    g.push(A.getStartPt().z),
    g.push(A.getEndPt().z)
},
A.getCurve2d = function(A, g, I) {

    void 0   == =  I  &&  (I = !1),
    A.sameDirWithSurface  ||  (I = !I);
    var C = A.surface.getCurve2d(g);
    return I  ||  C.reverse(),
    C
},
A.getCurve3d = function(A, g) {

    return A.surface.getCurve3d(g)
},
A.prototype._getLoops2d = function(g) {

    var I = this.faceMaploop2d.get(g);
    if (I) return I;
    I = [];
    var C = [g.outer];
    if (g.holes)
    for (var e = 0; e < g.holes.length; ++e) C.push(g.holes[e]);
    for (e = 0; e < C.length; ++e) {

        for (var B = [], t = 0; t < C[e].length; ++t) B.push(A.getCurve2d(g.surface, C[e][t].edge.curve3d, C[e][t].sameDirWithEdge));
        g.surface.sameDirWithSurface  ||  B.reverse(),
        I.push(B)
    }
return this.faceMaploop2d.set(g, I),
I
},
A.curveIntersectCruve = function(A, g, I) {

    if (A.isLine()  &&  g.isLine()) {

        var e = g,
        B = A.getDirection(),
        t = e.getDirection();
        if (B.equals(t, I)  ||  B.reversed().equals(t, I)) return [];
        var i = A.getStartPt(),
        Q = A.getEndPt(),
        E = g.getStartPt(),
        o = t.cross(i.subtracted(E)),
        s = t.cross(Q.subtracted(E));
        if (0  ==  o  ||  0  ==  s  ||  o < 0  ==  s < 0) return [];
        var r = o / (o - s),
        n = -s / (o - s),
        a = i.multiplied(n).add(Q.multiply(r)),
        D = 0,
        c = 0;
        D = Math.abs(t.x) > Math.abs(t.y) ? (a.x - E.x) / t.x : (a.y - E.y) / t.y,
        c = Math.abs(B.x) > Math.abs(B.y) ? (a.x - i.x) / B.x : (a.y - i.y) / B.y;
        var h = A.getRange().max;
        return [{

                param: D,
                type: Math.abs(c) < I ? B.cross(t) > 0 ? C.miter_r : C.miter_l : Math.abs(c - h) < I ? B.cross(t) > 0 ? C.miter_l : C.miter_r : C.cross
            }]
}
throw " curveIntersectCruve "
},
A.buildIntervalInof = function(A) {

    A.sort((function(A, g) {

        return A.param - g.param
    }));
for (var g = C.cross, I = [], e = !1, B = 0; B < A.length; ++B)
if (A[B].type  ==  C.cross) I.push(A[B].param),
e = !e,
g = C.cross;
else if (g  ==  C.cross  ||  g  ==  A[B].type) {

    if (!e) continue;
    I.push(A[B].param),
    g = A[B].type
} else e  ||  I.push(A[B].param),
e = !e,
g = C.cross;
return I
},
A.splitCurve2d = function(g, I, C) {

    for (var e = [], B = 0; B < g.length; ++B)
    for (var t = 0; t < g[B].length; ++t)
    for (var i = A.curveIntersectCruve(g[B][t], I, C), Q = 0; Q < i.length; ++Q) e.push(i[Q]);
    return A.buildIntervalInof(e)
},
A.prototype._splitCurveByFace_Plane = function(g, I) {

    var C = this._getLoops2d(g),
    e = A.getCurve2d(g.surface, I, g.surface.sameDirWithSurface);
    return A.splitCurve2d(C, e, this.lengthtol)
},
A.prototype._splitCurveByFace = function(A, g) {

    if (A.surface.surface.getType()   == =  e.EN_GEO_ELEMENT_TYPE.EN_PLANE) return this._splitCurveByFace_Plane(A, g);
    throw " _splitCurveByFace"
},
A.prototype._faceIntersectFace = function(A, g) {

    var I = function(A) {

        if (!A.box) {

            var g = new e.Box3,
            I = [A.outer];
            if (A.holes)
            for (var C = 0; C < A.holes.length; ++C) I.push(A.holes[C]);
            var B = [];
            for (C = 0; C < I.length; ++C)
            for (var t = 0; t < I[C].length; ++t) B.push(I[C][t].edge.from.point),
            B.push(I[C][t].edge.to.point);
            g.setFromPoints(B),
            A.box = g
        }
};
if (I(A), I(g), !A.box.intersectsBox(g.box)) return [];
var C = this._crossSurface(A.surface, g.surface);
if (0  ==  C.length) return [];
for (var B = [], t = 0; t < C.length; ++t) {

    var i = this._splitCurveByFace(A, C[t]),
    Q = this._splitCurveByFace(g, C[t]),
    E = !1,
    o = !1,
    s = !1,
    r = 0,
    n = 0;
    i.push(1 / 0),
    Q.push(1 / 0);
    for (var a = -1 / 0, D = -1 / 0; i[r]  !=  1 / 0  ||  Q[n]  !=  1 / 0;) {

        a = D;
        var c = 0;
        i[r] < Q[n] ? (c = i[r++], E = !E) : (c = Q[n++], o = !o),
        E  &&  o ? (s  ||  (a = D, D = c), s = !0) : (s  &&  (a = D, D = c, B.push(new e.Line3d(C[t].getPtAt(a), C[t].getPtAt(D)))), s = !1)
    }
}
return B
},
A.prototype._getCrossList = function(A, g) {

    var I = [],
    C = [],
    B = new Map,
    t = function(A) {

        if (A.box) return A;
        var g = new e.Box3,
        I = [A.outer];
        if (A.holes)
        for (var C = 0; C < A.holes.length; ++C) I.push(A.holes[C]);
        var B = [];
        for (C = 0; C < I.length; ++C)
        for (var t = 0; t < I[C].length; ++t) B.push(I[C][t].edge.from.point),
        B.push(I[C][t].edge.to.point);
        return g.setFromPoints(B),
        A.box = g,
        A
    };
if (g)
for (var i = 0; i < A.length; ++i)
for (var Q = 0; Q < A[i].faces.length; ++Q) {

    this.allFace.push(t(A[i].faces[Q]));
    for (var E = A[i].faces[Q], o = 0; o < E.outer.length; ++o) I.push(E.outer[o].edge.from.point.z),
    I.push(E.outer[o].edge.to.point.z);
    if (E.holes) {

        var s = E.holes;
        for (o = 0; o < s.length; ++o)
        for (var r = 0; r < s[o].length; ++r) I.push(s[o][r].edge.from.point.z),
        I.push(s[o][r].edge.to.point.z)
    }
} else {

for (i = 0; i < A.length; ++i) {

    for (var n = A[i], a = i + 1; a < A.length; ++a) {

        var D = A[a];
        for (Q = 0; Q < n.faces.length; ++Q) {

            var c = n.faces[Q];
            for (r = 0; r < D.faces.length; ++r) {

                var h = D.faces[r],
                w = this._faceIntersectFace(c, h),
                M = B.get(c);
                M  ||  (M = [], C.push(M), B.set(c, M));
                var l = B.get(h);
                l  ||  (l = [], C.push(l), B.set(h, l));
                for (var y = 0; y < w.length; ++y) M.push(w[y]),
                l.push(w[y])
            }
    }
}
for (Q = 0; Q < A[i].faces.length; ++Q) {

    this.allFace.push(t(A[i].faces[Q]));
    for (o = 0; o < A[i].faces[Q].outer.length; ++o) this._processCurvePoint(A[i].faces[Q].outer[o].edge.curve3d, I);
    if (null  !=  A[i].faces[Q].holes)
    for (s = A[i].faces[Q].holes, o = 0; o < s.length; ++o)
    for (r = 0; r < s[o].length; ++r) this._processCurvePoint(s[o][r].edge.curve3d, I)
}
}
for (Q = 0; Q < C.length; ++Q)
for (w = C[Q], i = 0; i < w.length; ++i) {

    for (a = 0; a < w.length; ++a) {

        var d = this._crossCurve3d(w[i], w[a], !0, !0);
        for (o = 0; o < d.length; ++o) I.push(d[o].z)
    }
I.push(w[i].getStartPt().z),
I.push(w[i].getEndPt().z)
}
}
I.push(1e100),
I.push(-1e100),
I.sort((function(A, g) {

    return A - g
}));
var u = 0;
for (Q = 1; Q < I.length; ++Q) Math.abs(I[Q] - I[u]) < this.lengthtol  ||  (I[++u] = I[Q]);
for (++u; I.length > u;) I.pop();
return I
},
A.prototype._crossSurface_PLANE_PLANE = function(A, g) {

    var I = A.surface,
    C = g.surface,
    B = I.getCoord(),
    t = C.getCoord(),
    i = B.getDz(),
    Q = t.getDz();
    if (i.equals(Q, this.lengthtol)) return [];
    var E = B.getDx(),
    o = B.getDy(),
    s = B.getOrigin(),
    r = t.getOrigin(),
    n = E.dot(Q),
    a = o.dot(Q),
    D = s.dot(Q) - r.dot(Q),
    c = 0,
    h = 0;
    Math.abs(n) > Math.abs(a) ? c = -D / n : h = -D / a;
    var w = E.multiply(c).add(o.multiply(h)).added(s);
    return [new e.Line3d(w, w.added(Q.cross(i)))]
},
A.prototype._crossSurface_PLANE = function(A, g) {

    if (g.surface.getType()   == =  e.EN_GEO_ELEMENT_TYPE.EN_PLANE) return this._crossSurface_PLANE_PLANE(A, g);
    throw "Unsupported curve type"
},
A.prototype._crossSurface = function(A, g) {

    if (A.surface.getType()   == =  e.EN_GEO_ELEMENT_TYPE.EN_PLANE) return this._crossSurface_PLANE(A, g);
    throw "Unsupported curve type"
},
A.prototype._crossCoEdge_LINE = function(A, g, I, C) {

    if (void 0   == =  I  &&  (I = !0), void 0   == =  C  &&  (C = !0), g.getType()   == =  e.EN_GEO_ELEMENT_TYPE.EN_LINE_3D) return this._crossCoedge_LINE_LINE(A, g, I, C);
    throw "Unsupported curve type"
},
A.prototype._crossCurve3d = function(A, g, I, C) {

    if (A.getType()   == =  e.EN_GEO_ELEMENT_TYPE.EN_LINE_3D) return this._crossCoEdge_LINE(A, g, I, C);
    throw "Unsupported curve type"
},
A.prototype._crossCoedge_LINE_LINE = function(A, g, I, C) {

    var e = A,
    B = g,
    t = e.getDirection(),
    i = B.getDirection();
    if (t.equals(i, this.lengthtol)) return [];
    if (t.equals(i.reversed(), this.lengthtol)) return [];
    var Q = 0,
    E = 0,
    o = 0,
    s = 0,
    r = 0,
    n = function(A, g, I) {

        Q  +=  A * A,
        E  +=  g * g,
        o  +=  2 * A * g,
        s  +=  2 * A * I,
        r  +=  2 * g * I,
        I * I
    },
a = e.getOrigin(),
D = B.getOrigin();
n(t.x, -i.x, a.x - D.x),
n(t.y, -i.y, a.y - D.y),
n(t.z, -i.z, a.z - D.z);
var c = 4 * Q * E - o * o,
h = -(2 * E * s - o * r) / c,
w = -(2 * Q * r - s * o) / c;
if (I  &&  (h  <=  0  ||  h  >=  e.getRange().max)) return [];
if (C  &&  (w  <=  0  ||  w  >=  B.getRange().max)) return [];
var M = a.added(t.multiplied(h));
return M.equals(D.added(i.multiplied(w)), this.lengthtol) ? [M] : []
},
A.prototype._getFaceId = function(A, g) {

    return g ? this.idGenerate.getid(A) : -this.idGenerate.getid(A)
},
A.prototype._getFace = function(A) {

    var g = this.newIdToFace.get(A);
    if (!g) throw "_getFace";
    return g
},
A.prototype._setFace = function(A, g) {

    var I = this.idGenerate.getid(A);
    return g.surface.sameDirWithSurface  ||  (I = -I),
    this.newIdToFace.has(I)  ||  (g.id = I, g.oldId = A, this.newIdToFace.set(I, g)),
    I
},
A.prototype._getFaceOldId = function(A) {

    A < 0  &&  (A = -A);
    var g = this.idGenerate.getold(A);
    if (!g) throw "_getFaceOldId";
    return g
},
A
}();
g.ClipperD3 = o
}
