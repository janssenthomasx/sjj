/**
 * Module: module_747036
 * Original ID: 747036
 */

function(A, g, I) {

    "use strict";
    var C = this  &&  this.__values  ||  function(A) {

        var g = "function"  ==  typeof Symbol  &&  Symbol.iterator,
        I = g  &&  A[g],
        C = 0;
        if (I) return I.call(A);
        if (A  &&  "number"  ==  typeof A.length) return {

            next: function() {

                return A  &&  C  >=  A.length  &&  (A = void 0),
                {

                    value: A  &&  A[C++],
                    done: !A
                }
        }
};
throw new TypeError(g ? "Object is not iterable." : "Symbol.iterator is not defined.")
};
Object.defineProperty(g, "__esModule", {

    value: !0
}),
g.ClipperPlusLibWrapper = g.ClipPathMode = g.JointType = void 0;
var e = I(322850);
Object.defineProperty(g, "JointType", {

    enumerable: !0,
    get: function() {

        return e.JointType
    }
}),
Object.defineProperty(g, "ClipPathMode", {

    enumerable: !0,
    get: function() {

        return e.ClipPathMode
    }
});
var B = I(815362),
t = I(748175),
i = I(497980),
Q = I(241352),
E = I(874072),
o = I(413848),
s = I(102259),
r = I(926385),
n = I(641140),
a = I(142460),
D = I(537054),
c = I(792029);

function h(A, g) {

    switch (void 0   == =  g  &&  (g = -1), A.getType()) {

        case B.EN_GEO_ELEMENT_TYPE.EN_LINE_2D:
        var I = A;
        return new o.Line2d(I.getStartPt(), I.getEndPt(), g);
        case B.EN_GEO_ELEMENT_TYPE.EN_ARC_2D:
        var C = (I = A).getCoord(),
        e = I.getA(),
        t = I.getB(),
        s = I.getRange();
        if (Math.abs(e - t) < 1e-10) return new i.Arc2d(I.getStartPt(), I.getEndPt(), e, (s.max - s.min) * (I.isCCW() ? 1 : -1), C.getOrigin(), g);
        var r = C.getDx();
        return new E.Ellipse(I.getStartPt(), I.getEndPt(), e, t, Math.atan2(r.y, r.x), C.getOrigin(), (s.max - s.min) * (I.isCCW() ? 1 : -1), g);
        case B.EN_GEO_ELEMENT_TYPE.EN_NURBS_CURVE_2D:
        if (!(I = A).isBezier()  ||  1  !=  I.getDegree()) throw "Unsupported data type" + A.getType();
        var n = I.getStartPt(),
        a = I.getEndPt(),
        D = I.getControlPoints();
        return new Q.Bezier2d3({

            x: n.x,
            y: n.y
        }, {

        x: a.x,
        y: n.x
    }, {

    x: D[0].x,
    y: D[0].y
}, g);
default:
throw "Unsupported data type " + A.getType()
}
}

function w(A, g) {

    for (var I = 0; I < g.length; ++I) A[I] = g[I]
}
var M = function() {

    function A(A) {

        A  ||  (A = n.getClipperInstance()),
        this.instance = A
    }
return Object.defineProperty(A.prototype, "BodyUtil", {

    get: function() {

        return a.BodyUtil
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(A.prototype, "ClipperD3", {

    get: function() {

        return D.ClipperD3
    },
enumerable: !1,
configurable: !0
}),
A.prototype.clipper3d = function(A, g, I, C) {

    void 0   == =  C  &&  (C = !1);
    for (var e = new c.Dumper, B = c.wasm_dump(A, e), t = c.wasm_dump(g, e), i = this.instance._malloc(B.length), Q = this.instance._malloc(t.length), E = new Uint8Array(this.instance.HEAPF64.buffer, i), o = new Uint8Array(this.instance.HEAPF64.buffer, Q), s = 0; s < B.length; ++s) E[s] = B[s];
    for (s = 0; s < t.length; ++s) o[s] = t[s];
    var r = this.instance.clipper3d(i, B.length, Q, t.length, I, C);
    this.instance._free(i),
    this.instance._free(Q);
    var n = new Uint8Array(this.instance.HEAPF64.buffer, r.ptr, r.size),
    a = c.wasm_load(n),
    D = a.bodys,
    h = new Map;
    for (s = 0; s < D.length; ++s)
    for (var w = 0; w < D[s].length; ++w)
    for (var M = D[s][w].getFaces(), l = 0; l < M.length; ++l) {

        for (var y = [], d = Number.parseInt(M[l].tag), u = a.load.faceOldId.get(d), p = 0; p < u.length; ++p) y.push(e.allFace[u[p]]);
        h.set(M[l], y)
    }
return {

    bodys: D,
    originalFace: h
}
},
A.prototype.getNativeInstance = function() {

    return this.instance
},
A.prototype.union = function(A, g, I, C) {

    void 0   == =  I  &&  (I = {

        angleEps: 1e-4,
        lengthEps: 1e-6
    }),
void 0   == =  C  &&  (C = !1);
for (var e = 0, B = 0; B < A.length; ++B) e  +=  A[B].length;
return C ? this.cueveLoopsTomathCurveLoops(this._clipperUnion(this.mathCurveToCueves(A, g), I.lengthEps, I.angleEps, -1e100, 1e100, !1, e)) : this.cueveLoopsTomathCurveLoops(this._clipperUnion(this.mathCurveToCueves(A, g), I.lengthEps, I.angleEps, -1e100, 1e100, !0, e))
},
A.prototype.intersect = function(A, g, I, C) {

    if (void 0   == =  I  &&  (I = {

        angleEps: 1e-4,
        lengthEps: 1e-6
    }), void 0   == =  C  &&  (C = !0), 0   == =  g.length  ||  0   == =  A.length) return [];
var e = -1e100,
B = 1e100,
t = this.mathCurveToCueves(A),
i = this.mathCurveToCueves(g),
Q = i.length;
if (C) {

    for (var E = new r.Box2d, o = new r.Box2d, s = 0; s < t.length; ++s) t[s].updateBox2d(E);
    for (s = 0; s < i.length; ++s) i[s].updateBox2d(o);
    if (E.max.x < o.min.x) return [];
    if (o.max.x < E.min.x) return [];
    e = Math.max(E.min.x, o.min.x) - .001,
    B = Math.min(E.max.x, o.max.x) + .001;
    for (s = 0; s < t.length; ++s) i.push(t[s]);
    return this.cueveLoopsTomathCurveLoops(this._clipperInter(i, I.lengthEps, I.angleEps, e, B, !0, Q))
}
for (s = 0; s < t.length; ++s) i.push(t[s]);
return this.cueveLoopsTomathCurveLoops(this._clipperInter(i, I.lengthEps, I.angleEps, e, B, !0, Q))
},
A.prototype.different = function(A, g, I, C) {

    void 0   == =  I  &&  (I = {

        angleEps: 1e-4,
        lengthEps: 1e-6
    }),
void 0   == =  C  &&  (C = !1);
var e = -1e100,
B = 1e100,
t = this.mathCurveToCueves(A),
i = t.length;
if (C) {

    for (var Q = this.intersect(A, g, I, !0), E = [], o = 0; o < Q.length; ++o)
    for (var s = 0; s < Q[o].length; ++s) E.push(Q[o][s]);
    var r = this.mathCurveToCueves(E);
    for (o = 0; o < r.length; ++o) t.push(r[o]);
    return this.cueveLoopsTomathCurveLoops(this._clipperDiff(t, I.lengthEps, I.angleEps, e, B, !0, i))
}
var n = this.mathCurveToCueves(g);
for (o = 0; o < n.length; ++o) t.push(n[o]);
return this.cueveLoopsTomathCurveLoops(this._clipperDiff(t, I.lengthEps, I.angleEps, e, B, !0, i))
},
A.prototype.xor = function(A, g, I, C) {

    if (void 0   == =  I  &&  (I = {

        angleEps: 1e-4,
        lengthEps: 1e-6
    }), void 0   == =  C  &&  (C = !0), C) {

    for (var e = this.intersect(A, g, I, !0), B = [], t = 0; t < e.length; ++t)
    for (var i = 0; i < e[t].length; ++i) B.push(e[t][i]);
    var Q = this.mathCurveToCueves(B),
    E = this.mathCurveToCueves(A),
    o = this.mathCurveToCueves(g),
    s = E.length,
    r = o.length;
    for (t = 0; t < Q.length; ++t) E.push(Q[t]),
    o.push(Q[t]);
    var n = this.cueveLoopsTomathCurveLoops(this._clipperDiff(E, I.lengthEps, I.angleEps, -1e100, 1e100, !1, s)),
    a = this.cueveLoopsTomathCurveLoops(this._clipperDiff(o, I.lengthEps, I.angleEps, -1e100, 1e100, !1, r));
    for (t = 0; t < n.length; ++t) a.push(n[t]);
    return a
}
var D = this.mathCurveToCueves(A),
c = D.length,
h = this.mathCurveToCueves(g);
for (t = 0; t < h.length; ++t) D.push(h[t]);
return this.cueveLoopsTomathCurveLoops(this._clipperXor(D, I.lengthEps, I.angleEps, -1e100, 1e100, !0, c))
},
A.prototype.simplfy = function(A, g) {

    return void 0   == =  g  &&  (g = {

        angleEps: 1e-4,
        lengthEps: 1e-6
    }),
this.union(A, [], g)
},
A.prototype.curvesToloops = function(A, g) {

    return void 0   == =  g  &&  (g = {

        angleEps: 1e-4,
        lengthEps: 1e-6
    }),
this.union([A], [], g)
},
A.prototype.offset = function(A, g, I, C, B) {

    for (var t = [], i = 0; i < A.length; ++i) {

        t.push([]);
        for (var Q = 0; Q < A[i].length; ++Q) t[i].push(h(A[i][Q]))
    }
var E = [];
for (i = 0; i < t.length; ++i) E.push(this.curvesToBuffer(t[i]));
var o = this._paraseBuffer(this.instance.offset(E, I, C   == =  e.JointType.jtRound ? e.JointType.jtRound : e.JointType.jtSquare, -g, B  ||  .06)),
s = this.cueveLoopsTomathCurveLoops(o);
for (i = 0; i < E.length; ++i) this.instance._free(E[i].ptr);
return s
},
A.prototype.configurableOffset = function(A, g, I, C, B, t) {

    void 0   == =  B  &&  (B = 4);
    for (var i = [], Q = [], E = 0; E < A.length; ++E) {

        for (var o = [], s = [], r = 0, n = A[E].length; r < n; ++r) o.push(A[E][r].curve),
        s.push(A[E][r].rate  ||  0   == =  A[E][r].rate ? A[E][r].rate : 1);
        i.push(s),
        Q.push(o)
    }
var a = [];
for (E = 0; E < Q.length; ++E) {

    a.push([]);
    for (r = 0; r < Q[E].length; ++r) a[E].push(h(Q[E][r]))
}
var D = [];
for (E = 0; E < a.length; ++E) D.push(this.curvesToBuffer(a[E]));
var c = this._paraseBuffer(this.instance.offset2(D, i, -g, I, C, t   == =  e.JointType.jtRound ? e.JointType.jtRound : e.JointType.jtSquare, B)),
w = this.cueveLoopsTomathCurveLoops(c);
for (E = 0; E < D.length; ++E) this.instance._free(D[E].ptr);
return w
},
A.prototype.getConfigurableOffsetOriginMap = function(A, g, I, C, B, t) {

    void 0   == =  B  &&  (B = 4);
    for (var i = [], Q = [], E = 0; E < A.length; ++E) {

        for (var o = [], s = [], r = 0, n = A[E].length; r < n; ++r) o.push(A[E][r].curve),
        s.push(A[E][r].rate  ||  0   == =  A[E][r].rate ? A[E][r].rate : 1);
        i.push(s),
        Q.push(o)
    }
var a = [];
for (E = 0; E < Q.length; ++E) {

    a.push([]);
    for (r = 0; r < Q[E].length; ++r) a[E].push(h(Q[E][r]))
}
var D = [];
for (E = 0; E < a.length; ++E) D.push(this.curvesToBuffer(a[E]));
var c = this.instance.getConfigurableOffsetOriginMap(D, i, -g, I, C, t   == =  e.JointType.jtRound ? e.JointType.jtRound : e.JointType.jtSquare, B),
w = [];
for (E = 0; E < c.size(); ++E) w.push(this.cueveTomathCurve(c[E]));
return w
},
A.prototype._processExboolBuffer_Edge = function(A) {

    for (var g = new Int32Array(this.instance.HEAPF64.buffer, A.ptr, A.edgeCount * this.instance.getCurveSize() / Int32Array.BYTES_PER_ELEMENT), I = new Float64Array(this.instance.HEAPF64.buffer, A.ptr, A.edgeCount * this.instance.getCurveSize() / Float64Array.BYTES_PER_ELEMENT), C = this.instance.getCurveSize() / Int32Array.BYTES_PER_ELEMENT, e = this.instance.getCurveSize() / Float64Array.BYTES_PER_ELEMENT, B = this._getPathByBufferEx(g, I, C, e, A.edgeCount), t = [], i = new Int32Array(this.instance.HEAPF64.buffer, A.curveData), Q = new Int32Array(this.instance.HEAPF64.buffer, A.idData), E = 0, o = 0; E < B.length; ++E) {

        for (var s = B[E], r = i[o++], n = i[o++], a = i[o++], D = i[o++], c = i[o++], h = i[o++], w = i[o++], M = []; h < w;) M.push(Q[h++]);
        t.push({

            c: s,
            l: r,
            r: n,
            f: a,
            t: D,
            id: c,
            o: M
        })
}
return this.instance._free(A.ptr),
this.instance._free(A.idData),
this.instance._free(A.curveData),
t
},
A.prototype._processExboolBuffer_Points = function(A) {

    for (var g = new Float64Array(this.instance.HEAPF64.buffer, A.data), I = new Int32Array(this.instance.HEAPF64.buffer, A.begin), C = new Int32Array(this.instance.HEAPF64.buffer, A.list), e = A.count, B = [], t = [], i = [0], Q = 0; Q < e; ++Q) B.push({

        x: g[2 * Q],
        y: g[2 * Q + 1]
    });
var E = 0;
for (Q = 0; Q < e; ++Q) {

    var o = I[Q + 1];
    i.push(o),
    E < o  &&  (E = o)
}
for (var s = 0; s < E; ++s) t.push(C[s]);
return {

    points: B,
    list: t,
    begin: i
}
},
A.prototype._processExboolBuffer_Regions = function(A) {

    for (var g = [], I = new Int32Array(this.instance.HEAPF64.buffer, A.loopsPtr), C = new Int32Array(this.instance.HEAPF64.buffer, A.regionOldPtr), e = 0; e < A.regions.length; ++e) {

        for (var B = A.regions[e].id, t = [], i = A.regions[e].obegin, Q = A.regions[e].oend, E = []; i < Q;) E.push(C[i++]);
        for (var o = A.regions[e].loopbegin, s = A.regions[e].loopend; o < s;) t.push({

            ind: I[o],
            isrev: I[o + 1]
        }),
    o  +=  2;
    for (var r = [], n = 0; n < A.regions[e].holes.length; ++n) {

        o = A.regions[e].holes[n].loopbegin,
        s = A.regions[e].holes[n].loopend;
        for (var a = []; o < s;) a.push({

            ind: I[o],
            isrev: I[o + 1]
        }),
    o  +=  2;
    r.push(a)
}
g.push({

    id: B,
    o: E,
    outer: t,
    holes: r
})
}
return g
},
A.prototype._processExboolBuffer = function(A) {

    var g = this._processExboolBuffer_Edge(A.alledge),
    I = this._processExboolBuffer_Points(A.point),
    C = this._processExboolBuffer_Regions(A.regions);
    return {

        allEdge: g,
        points: I.points,
        begin: I.begin,
        list: I.list,
        regions: C
    }
},
A.prototype.exbool = function(A, g, I) {

    var C;
    void 0   == =  g  &&  (g = 1e-6),
    void 0   == =  I  &&  (I = {

        clean: 0,
        scaleFix: 0
    });
var e = 1   == =  I.scaleFix ? 100 : 1,
t = 0,
i = A.map((function(A) {

    return A.curve instanceof B.Line2d ? A.curve.getDirection().angle({

        x: 1,
        y: 0
    }) : 0
})).map((function(A) {

return Math.PI / 2 - A
}));
t = 0;
for (var Q = 1 * Math.PI / 180; i.some((function(A) {

    return 180 * Math.abs(A - t) / Math.PI < 28
}));) t  +=  Q;
var E = B.Matrix3.makeRotate(B.Vector2.O(), t),
o = B.Matrix3.makeRotate(B.Vector2.O(), -t);
A.forEach((function(A) {

    I.scaleFix  &&  A.curve.scale(e), A.curve = A.curve.transformed(E)
}));
var s = new Map,
r = new Map,
n = new Map,
a = new Map,
D = new Map,
c = new Map,
w = [],
M = 0,
l = 0,
y = 0,
d = [];
! function(A) {

    for (var g = 0; g < A.length; ++g) {

        0  ! ==   A[g].id  &&  !A[g].id  ||  D.has(A[g].id)  ||  (r.set(l, A[g].id), D.set(A[g].id, l++));
        var I = -1,
        C = -1;
        0  ! ==   A[g].from  &&  !A[g].from  ||  c.has(A[g].from)  ||  (n.set(y, A[g].from), c.set(A[g].from, y), I = y++),
        0  ! ==   A[g].to  &&  !A[g].to  ||  c.has(A[g].to)  ||  (n.set(y, A[g].to), c.set(A[g].to, y), C = y++),
        0  ! ==   A[g].lregion  &&  !A[g].lregion  ||  a.has(A[g].lregion)  ||  (s.set(M, A[g].lregion), a.set(A[g].lregion, M++)),
        0  ! ==   A[g].rregion  &&  !A[g].rregion  ||  a.has(A[g].rregion)  ||  (s.set(M, A[g].rregion), a.set(A[g].rregion, M++));
        var e = a.get(A[g].lregion),
        B = a.get(A[g].rregion);
        void 0   == =  e  &&  (e = -1),
        void 0   == =  B  &&  (B = -1);
        var t = D.get(A[g].id);
        null  ==  t  &&  (t = l++),
        d.push(h(A[g].curve, t)),
        w.push(e, B, I, C)
    }
}(A);
for (var u = this.instance._malloc(Int32Array.BYTES_PER_ELEMENT * w.length), p = new Int32Array(this.instance.HEAPF64.buffer, u), N = 0; N < w.length; ++N) p[N] = w[N];
var S = this.curvesToBuffer(d),
G = this.instance.exbool(S.ptr, S.bitsize, u, w.length, g, I.clean);
A.forEach((function(A) {

    I.scaleFix  &&  A.curve.scale(1 / e), A.curve.transform(o)
})),
this.instance._free(u),
this.instance._free(S.ptr);
var k = this._processExboolBuffer(G),
K = [],
R = new Map;
for (N = 0; N < k.regions.length; ++N) R.set(k.regions[N].id, {

    id: k.regions[N].id,
    oldId: [],
    outer: [],
    holes: [],
    link: [],
    depth: -1
});
var F = k.points,
f = k.list,
U = k.begin,
Y = [];
for (N = 0; N < F.length; ++N) {

    for (var J = [], m = U[N]; m < U[N + 1]; ++m) J.push(n.get(f[m]));
    var L = new B.Vector2({

        x: F[N].x / e,
        y: F[N].y / e
    });
L.transform(o),
Y.push({

    point: L,
    id: N,
    oldId: J
})
}
for (N = 0; N < k.allEdge.length; ++N) {

    var H = this.cueveTomathCurve(k.allEdge[N].c);
    I.scaleFix  &&  H.scale(1 / e),
    H.transform(o);
    var x = k.allEdge[N].id,
    v = R.get(k.allEdge[N].l),
    T = R.get(k.allEdge[N].r);
    for (J = [], m = 0; m < k.allEdge[N].o.length; ++m) {

        var q = r.get(k.allEdge[N].o[m]);
        (q  ||  0  ==  q)  &&  J.push(q)
    }
var P = {

    curve: H,
    coedges: [],
    from: Y[k.allEdge[N].f],
    to: Y[k.allEdge[N].t],
    oldId: J
},
b = H.getStartPt(),
_ = H.getEndPt();
P.from.point.x = b.x,
P.from.point.y = b.y,
P.to.point.x = _.x,
P.to.point.y = _.y;
var O = {

    edge: P,
    isRev: !1,
    id: x,
    region: v,
    oldId: J
},
j = {

    edge: P,
    isRev: !0,
    id: x,
    region: T,
    oldId: J
};
P.coedges.push(O, j),
K.push(P)
}
var V = {

    id: -1,
    oldId: [],
    outer: [],
    holes: [],
    link: [],
    depth: -1
};
for (N = 0; N < k.regions.length; ++N) {

    var W = R.get(k.regions[N].id);
    W.id = k.regions[N].id;
    var X = k.regions[N].outer,
    Z = new Set;
    W.link = [];
    for (m = 0; m < X.length; ++m) {

        var z = K[X[m].ind];
        W.outer.push(z.coedges[X[m].isrev ? 1 : 0]);
        for (var $ = 0; $ < z.coedges.length; ++$) z.coedges[$].region.id  ! ==   W.id  &&  (Z.has(z.coedges[$].region)  ||  (Z.add(z.coedges[$].region), W.link.push(z.coedges[$].region), z.coedges[$].region.link.includes(W)  ||  z.coedges[$].region.link.push(W)))
    }
var AA = k.regions[N].holes;
for (m = 0; m < AA.length; ++m) {

    for (var gA = [], IA = 0; IA < AA[m].length; ++IA) {

        z = K[AA[m][IA].ind];
        gA.push(z.coedges[AA[m][IA].isrev ? 1 : 0]);
        for ($ = 0; $ < z.coedges.length; ++$) z.coedges[$].region.id  ! ==   W.id  &&  (Z.has(z.coedges[$].region)  ||  (Z.add(z.coedges[$].region), W.link.push(z.coedges[$].region), z.coedges[$].region.link.includes(W)  ||  z.coedges[$].region.link.push(W)))
    }
W.holes.push(gA)
}
for (m = 0; m < k.regions[N].o.length; ++m) null   == =  (C = W.oldId)  ||  void 0   == =  C  ||  C.push(s.get(k.regions[N].o[m]));
- 1   == =  W.id  &&  (V = W)
}
var CA = function(A) {

    var g = [A];
    A.depth = 0;
    for (var I = 0; I < g.length;)
    for (var C = g[I++], e = 0; e < C.link.length; ++e) C.link[e].depth > -1  ||  (C.link[e].depth = C.depth + 1, g.push(C.link[e]));
    return g
}(V).filter((function(A) {

return function(A) {

    if (2   == =  A.outer.length) {

        var g = A.outer[0].isRev ? A.outer[0].edge.curve.reversed() : A.outer[0].edge.curve,
        C = A.outer[1].isRev ? A.outer[1].edge.curve.reversed() : A.outer[1].edge.curve;
        if (I.clean  &&  g instanceof B.Line2d  &&  C instanceof B.Line2d) {

            var e = A.outer[0],
            t = A.outer[1];
            return e.id  &&  t.id  &&  e.id  ! ==   t.id  &&  (e.edge.id = t.edge.id, e.edge.coedges.forEach((function(A) {

                return A.id = t.id
            }))), !1
    }
if ((g instanceof B.Arc2d  ||  C instanceof B.Arc2d)  &&  (g.getLength() < 1e-5  ||  C.getLength() < 1e-5)  &&  Math.abs(new B.Loop([g, C]).calcArea()) < 1e-10) return !1
}
return !(1   == =  A.outer.length  &&  A.outer[0].edge.curve instanceof B.Line2d)
}(A)
})).map((function(A) {

return A.holes = A.holes.filter((function(A) {

    if (2   == =  A.length) {

        var g = A[0].isRev ? A[0].edge.curve.reversed() : A[0].edge.curve,
        C = A[1].isRev ? A[1].edge.curve.reversed() : A[1].edge.curve;
        if (I.clean  &&  g instanceof B.Line2d  &&  C instanceof B.Line2d) return !1;
        if ((g instanceof B.Arc2d  ||  C instanceof B.Arc2d)  &&  (g.getLength() < 1e-5  ||  C.getLength() < 1e-5)  &&  Math.abs(new B.Loop([g, C]).calcArea()) < 1e-10) return !1;
        if (I.clean  &&  g instanceof B.Arc2d  &&  C instanceof B.Arc2d  &&  Math.abs(new B.Loop([g, C]).calcArea()) < 1e-10) return !1
    }
return !0
})), A
}));
return {

    root: V,
    list: CA
}
},
A.prototype.getClipPath = function(A, g, I, C) {

    return this._getPathByLocation(this._getClipLocation(A, g, I), g, C)
},
A.prototype._getClipLocationFix = function(A, g) {

    for (var I = [], C = new Int32Array(this.instance.HEAPF64.buffer, A.begin, g.units.length + 1), e = new Int32Array(this.instance.HEAPF64.buffer, A.offset, 2 * C[C.length - 1]), B = 0; B < g.units.length; ++B)
    for (var t = C[B], i = C[B + 1]; t < i; ++t) I.push({

        unitId: B,
        column: e[t << 1],
        row: e[t << 1 | 1]
    });
return I
},
A.prototype.getClipLocation = function(A, g, I) {

    return this._getClipLocationFix(this._getClipLocation(A, g, I), g)
},
A.prototype.getPathByLocation = function(A, g, I, C, e) {

    void 0   == =  C  &&  (C = !0),
    void 0   == =  e  &&  (e = !1),
    g.sort((function(A, g) {

        return A.unitId - g.unitId
    }));
for (var B = this.instance._malloc(g.length * Int32Array.BYTES_PER_ELEMENT * 2), t = this.instance._malloc(A.units.length * Int32Array.BYTES_PER_ELEMENT + 4), i = new Int32Array(this.instance.HEAPF64.buffer, B, 2 * g.length), Q = new Int32Array(this.instance.HEAPF64.buffer, t, A.units.length + 1), E = 0; E < Q.length; ++E) Q[E] = 0;
for (var o = 0, s = g.length; o < s;) i[o << 1] = g[o].column,
i[o << 1 | 1] = g[o].row,
++Q[g[o].unitId + 1],
++o;
for (var r = 1; r < Q.length; ++r) Q[r]  +=  Q[r - 1];
var n = this._getPathByLocation({

    offset: B,
    begin: t
}, A, I, C, e);
return this.instance._free(B),
this.instance._free(t),
n
},
A.prototype.iPathDump = function(A) {

    var g;
    if (A) return {

        outer: A.outer.map((function(A) {

            return A.dump()
        })),
    holes: null   == =  (g = A.holes)  ||  void 0   == =  g ? void 0 : g.map((function(A) {

        return A.map((function(A) {

            return A.dump()
        }))
}))
}
},
A.prototype.iPathsDump = function(A) {

    if (A) {

        if (!Array.isArray(A)) return this.iPathDump(A);
        for (var g = [], I = 0; I < A.length; ++I) g.push(this.iPathDump(A[I]));
        return g
    }
},
A.prototype.iPTRegionsDump = function(A) {

    var g,
    I,
    e = this,
    B = function(A) {

        return {

            x: A.x,
            y: A.y
        }
},
t = [];
try {

    for (var i = C(A), Q = i.next(); !Q.done; Q = i.next()) {

        var E = Q.value,
        o = E.pattern;
        t.push({

            path: this.iPathDump(E.path),
            pattern: {

                uDir: B(o.uDir),
                vDir: B(o.vDir),
                coordinate: {

                    origin: B(o.coordinate.origin),
                    xAxis: B(o.coordinate.xAxis),
                    yAxis: B(o.coordinate.yAxis)
                },
            gap: o.gap,
            units: o.units.map((function(A) {

                return {

                    path: e.iPathDump(A.path),
                    materials: A.materials,
                    seed: A.seed,
                    uvCoordinate: {

                        origin: B(A.uvCoordinate.origin),
                        xAxis: B(A.uvCoordinate.xAxis),
                        yAxis: B(A.uvCoordinate.yAxis)
                    }
            }
    })),
modifyNodes: o.modifyNodes
}
})
}
} catch (A) {

g = {

    error: A
}
} finally {

try {

    Q  &&  !Q.done  &&  (I = i.return)  &&  I.call(i)
} finally {

if (g) throw g.error
}
}
return t
},
A.prototype.iPathLoad = function(A) {

    var g;
    return {

        outer: A.outer.map((function(A) {

            return B.Loader.load(A)
        })),
    holes: null   == =  (g = A.holes)  ||  void 0   == =  g ? void 0 : g.map((function(A) {

        return A.map((function(A) {

            return B.Loader.load(A)
        }))
}))
}
},
A.prototype.iPathsLoad = function(A) {

    for (var g = [], I = 0; I < A.length; ++I) g.push(this.iPathLoad(A[I]));
    return g
},
A.prototype.iPTRegionsLoad = function(A) {

    for (var g = [], I = 0; I < A.length; ++I) {

        var C = A[I];
        C.path = this.iPathLoad(C.path);
        for (var e = C.pattern.units, B = 0; B < e.length; ++B) e[B].path = this.iPathLoad(e[B].path);
        g.push(C)
    }
return g
},
A._processBackground = function(A) {

    var g;
    if (!A) return [];
    if (Array.isArray(A)) {

        if (0   == =  A.length) return [];
        g = A
    } else {

    if (0   == =  A.outer.length) return [];
    g = [A]
}
return g
},
A.prototype.getRegionsMesh = function(g, I, C, e) {

    void 0   == =  C  &&  (C = !1);
    for (var B = e  &&  e.discreteTol > 0  &&  e.discreteTol  <=  1 ? e.discreteTol : .001, t = A._processBackground(I), i = [], Q = 0; Q < g.length; ++Q) i.push(this._IPTRegionToWasmRegion(g[Q], e));
    var E = [];
    if (Array.isArray(t))
    for (Q = 0; Q < t.length; ++Q) {

        var o;
        (o = this._mathCurveDiscretization(t[Q], B))  &&  E.push(this._discretPathToBuffer(o))
    } else(o = this._mathCurveDiscretization(t, B))  &&  E.push(this._discretPathToBuffer(this._mathCurveDiscretization(t, B)));
if (I  &&  !E.length) return [];
this._clearMaterialCallbackbinding();
for (Q = 0; Q < g.length; ++Q)
for (var s = g[Q].pattern.units, r = 0; r < s.length; ++r) {

    var n = "materialCallback" + Q + "_" + r,
    a = s[r];
    window[n] = a.materialCallback
}
var D = this.instance.GetRegionsMesh(i, E, !C);
this._freeWasmRegions(i);
for (Q = 0; Q < E.length; ++Q) this._freePathBuffer(E[Q]);
var c = [];
for (Q = 0; Q < D.length; ++Q) c.push({

    vertices: D[Q].pos.slice(),
    uvs: D[Q].uvs.slice(),
    indices: D[Q].index.slice(),
    normals: D[Q].normal ? D[Q].normal.slice() : void 0,
    id: D[Q].materialId,
    dimension: D[Q].posDim
});
for (Q = 0; Q < D.length; ++Q) this.instance._free(D[Q].pos.byteOffset),
this.instance._free(D[Q].uvs.byteOffset),
this.instance._free(D[Q].index.byteOffset),
D[Q].normal  &&  this.instance._free(D[Q].normal.byteOffset);
return this._clearMaterialCallbackbinding(),
c
},
A.prototype.getRegionsMeshTransform = function(g, I, C, e) {

    void 0   == =  C  &&  (C = !1);
    for (var t = e  &&  e.discreteTol > 0  &&  e.discreteTol  <=  1 ? e.discreteTol : .001, i = A._processBackground(I), Q = [], E = 0; E < g.length; ++E) Q.push(this._IPTRegionToWasmRegion(g[E], e));
    var o = [];
    if (Array.isArray(i))
    for (E = 0; E < i.length; ++E) {

        var s;
        (s = this._mathCurveDiscretization(i[E], t))  &&  o.push(this._discretPathToBuffer(s))
    } else(s = this._mathCurveDiscretization(i, t))  &&  o.push(this._discretPathToBuffer(this._mathCurveDiscretization(i, t)));
if (I  &&  !o.length) return [];
this._clearMaterialCallbackbinding();
for (E = 0; E < g.length; ++E)
for (var r = g[E].pattern.units, n = 0; n < r.length; ++n) {

    var a = "materialCallback" + E + "_" + n,
    D = r[n];
    window[a] = D.materialCallback
}
var c = this.instance.GetRegionsMeshTransform(Q, o, !C);
this._freeWasmRegions(Q);
for (E = 0; E < o.length; ++E) this._freePathBuffer(o[E]);
var h = [],
w = function(A) {

    for (var g = [], I = 0; I < c[A].polygon.length; ++I) {

        for (var C = c[A].polygon[I], t = [], i = 0; i < C.length; ++i) t.push({

            x: C[i].x,
            y: C[i].y
        });
    (E = new B.Loop(t)).isAnticlockwise()  ||  E.reverse(),
    g.push(E)
}
var Q = [];
for (I = 0; I < g.length; I++) {

    var E = g[I];
    if (0   == =  I) {

        var o = {

            outer: s = E.getAllPoints(),
            holes: void 0
        };
    Q.push(o)
} else if (B.MathAlg.PositionJudge.ptToLoop(E.getCentroidPoint(), g[0]).type   == =  B.MathAlg.PtLoopPositonType.IN) {

var s = E.reverse().getAllPoints();
Q[0].holes ? Q[0].holes.push(s) : Q[0].holes = [s]
} else {

o = {

    outer: s = E.getAllPoints(),
    holes: void 0
};
Q.push(o)
}
}
Q.forEach((function(g) {

    for (var I = [], C = 0; C < c[A].matrix.length; ++C) I.push(c[A].matrix[C]);
    var t = (new B.Matrix3).fromArray(I),
    i = void 0;
    (null  ==  e ? void 0 : e.withMesh)  &&  (i = {

        vertices: c[A].mesh.pos.slice(),
        uvs: c[A].mesh.uvs.slice(),
        indices: c[A].mesh.index.slice(),
        normals: c[A].mesh.normal ? c[A].mesh.normal.slice() : void 0,
        id: c[A].mesh.materialId,
        dimension: c[A].mesh.posDim
    }), h.push({

    polyId: c[A].polyId,
    materialId: c[A].materialId,
    path: g,
    uvTransform: t,
    mesh: i
})
}))
};
for (E = 0; E < c.length; ++E) w(E);
return this._clearMaterialCallbackbinding(),
h
},
A.prototype.coreComputing = function(A, g, I, C, e) {

    return this.instance.CoreComputing(A, g, I, C, e)
},
A.prototype.cutMesh2D = function(A, g) {

    for (var I = [], C = 0; C < g.length; ++C) I.push(s.createIHalfPlane2D(g[C].getStartPt(), g[C].getEndPt()));
    var e = this.instance._malloc(A.uvs.byteLength);
    w(new Float32Array(this.instance.HEAPF64.buffer, e, A.uvs.length), A.uvs);
    var B = this.instance._malloc(A.vertices.byteLength);
    w(new Float32Array(this.instance.HEAPF64.buffer, B, A.vertices.length), A.vertices);
    var t = this.instance._malloc(A.indices.byteLength);
    w(new Uint32Array(this.instance.HEAPF64.buffer, t, A.indices.length), A.indices);
    var i = void 0;
    A.normals  &&  (i = this.instance._malloc(A.normals.byteLength), w(new Float32Array(this.instance.HEAPF64.buffer, i, A.normals.length), A.normals));
    var Q = this.instance.meshCut2D({

        id: A.id,
        dimension: A.dimension,
        n: A.indices.length / 3,
        vertexcnt: A.vertices.length,
        uvs: e,
        vertices: B,
        indices: t,
        normals: i
    }, I);
if (this.instance._free(e), this.instance._free(B), this.instance._free(t), i  &&  this.instance._free(i), Q) {

    var E = Object.assign({
    }, A);
return E.id = A.id,
E.uvs = Q.uvs.slice(),
E.vertices = Q.vertices.slice(),
E.indices = Q.indices.slice(),
E.dimension = A.dimension,
E.normals = A.normals ? Q.normals.slice() : void 0,
E
}
},
A.prototype.getMtIndexByLocation = function(A, g, I, C) {

    var e = function(A, g) {

        var I = (A > 0 ? A : -A) + (g > 0 ? g : -g),
        C = I ? 1 + 2 * I * (I - 1) : 0;
        return A > -I  &&  (C  +=  1, C  +=  2 * (A + I - 1), g > 0  &&  (C  +=  1)),
        C
    }(A, g),
B = 786432,
t = function(A, g, I) {

    for (var C = 1; g;) 1 & g  &&  (C = C * A % I),
    g > >=  1,
    A = A * A % I;
    return C
}(10, ((e %= B) * e + e * I) % B + 1, 786433);
return 2   == =  C ? t % 10 < 5 ? 0 : 1 : t % C
},
A.prototype.helloword = function() {

    this.instance.helloword()
},
A.prototype.getCurveSize = function() {

    return this.instance.getCurveSize()
},
A.prototype.getVersion = function() {

    return this.instance.package.version
},
A.prototype.previewRelease = function() {

    this.instance.previewMemRelease()
},
A.prototype.previewInit = function(A, g) {

    var I = this._IPTRegionToWasmRegion(A),
    C = [];
    if (Array.isArray(g))
    for (var e = 0; e < g.length; ++e) C.push(this._discretPathToBuffer(this._mathCurveDiscretization(g[e])));
    else C.push(this._discretPathToBuffer(this._mathCurveDiscretization(g)));
    this.instance.previewInit(I, C, 0),
    this._freeWasmRegions([I]);
    for (e = 0; e < C.length; ++e) this._freePathBuffer(C[e])
},
A.prototype.getPreviewMesh = function(A, g, I, C, e) {

    for (var B = this.instance.getPreviewMesh(A, g, I, C, e), t = [], i = 0; i < B.length; ++i)
    for (var Q = B[i], E = 0; E < Q.length; ++E) t.push({

        vertices: Q[E].pos.slice(),
        uvs: Q[E].uvs.slice(),
        indices: Q[E].index.slice(),
        normals: Q[E].normal ? Q.normal.slice() : void 0,
        id: Q[E].materialId,
        dimension: Q[E].posDim
    });
return t
},
A.prototype.mathCurveToCueves = function(A, g, I) {

    void 0   == =  I  &&  (I = 1e-6);
    for (var C = [], e = g ? [A, g] : [A], B = 0; B < e.length; ++B)
    for (var t = e[B], i = 0; i < t.length; ++i) {

        for (var Q = C.length, E = 0; E < t[i].length; ++E) C.push(h(t[i][E]));
        if (C.length) {

            var o = C[C.length - 1].end,
            s = 1 / 0,
            r = -1;
            for (E = Q; E < C.length; ++E) C[E].start = o,
            o = C[E].end,
            s < C[E].start.y  ||  (s = C[E].start.y, r = E);
            E = r;
            for (var n = C.length - Q; n--; ++E) E   == =  C.length  &&  (E = Q),
            Math.abs(C[E].start.x - C[E].end.x)  <=  I  &&  (C[E].end.x = C[E].start.x)
        }
}
return C
},
A.prototype.curvesToBuffer = function(A) {

    for (var g = A.length * this.instance.getCurveSize(), I = this.instance._malloc(g), C = new Int32Array(this.instance.HEAPF64.buffer, I, g / Int32Array.BYTES_PER_ELEMENT), e = new Float64Array(this.instance.HEAPF64.buffer, I, g / Float64Array.BYTES_PER_ELEMENT), B = this.instance.getCurveSize() / Int32Array.BYTES_PER_ELEMENT, t = this.instance.getCurveSize() / Float64Array.BYTES_PER_ELEMENT, i = 0; i < A.length; ++i) A[i].toBuffer(C, e, B, t, i);
    return {

        ptr: I,
        bitsize: g
    }
},
A.prototype.cueveTomathCurve = function(A) {

    switch (A.type) {

        case t.Curve2dType.line:
        return o.Line2d.toMathCurve(A);
        case t.Curve2dType.arc:
        return i.Arc2d.toMathCurve(A);
        case t.Curve2dType.ellipse:
        return E.Ellipse.toMathCurve(A);
        case t.Curve2dType.bezier2d3:
        return Q.Bezier2d3.toMathCurve(A)
    }
return o.Line2d.toMathCurve(A)
},
A.prototype.cueveLoopsTomathCurveLoops = function(A) {

    for (var g = [], I = 0; I < A.length; ++I) {

        g.push([]);
        for (var C = 0; C < A[I].length; ++C) {

            g[I].push([]);
            for (var e = 0; e < A[I][C].length; ++e) g[I][C].push(this.cueveTomathCurve(A[I][C][e]))
        }
}
return g
},
A.prototype._IPTModifToBuffer = function(A) {

    if (0   == =  A.length) return {

        data: 0,
        count: 0
    };
for (var g = this.instance._malloc(4 * A.length * Int32Array.BYTES_PER_ELEMENT), I = new Int32Array(this.instance.HEAPF64.buffer, g, 4 * A.length), C = 0; C < A.length; ++C) {

    var e = C << 2;
    I[e++] = A[C].column,
    I[e++] = A[C].row,
    I[e++] = A[C].unitId,
    I[e++] = A[C].material.id
}
return {

    data: g,
    count: A.length
}
},
A.prototype._IPTRegionToWasmRegion = function(A, g) {

    var I = this,
    C = g  &&  g.discreteTol > 0  &&  g.discreteTol  <=  1 ? g.discreteTol : .001;
    return {

        path: this._discretPathToBuffer(this._mathCurveDiscretization(A.path, C)),
        pattern: {

            uDir: A.pattern.uDir,
            vDir: A.pattern.vDir,
            coordinate: A.pattern.coordinate,
            gap: A.pattern.gap,
            modifyNodes: this._IPTModifToBuffer(A.pattern.modifyNodes),
            units: A.pattern.units.map((function(A) {

                return {

                    path: I._discretPathToBuffer(I._mathCurveDiscretization(A.path, C)),
                    coordinate: A.uvCoordinate,
                    materials: A.materials,
                    seed: A.seed
                }
        }))
}
}
},
A.prototype._fixOuterline = function(A, g) {

    for (var I = [], C = [], e = A.length - 1, t = 0; t < A.length; ++t) C.push(new B.Line2d(A[e], A[t])),
    e = t;
    I.push(C);
    for (var i = 0; i < g.length; ++i) {

        C = [],
        e = g[i].length - 1;
        for (t = 0; t < g[i].length; ++t) C.push(new B.Line2d(g[i][e], g[i][t])),
        e = t;
        I.push(C)
    }
var Q = this.simplfy(I),
E = [];
for (t = 0; t < Q.length; ++t) {

    var o = [];
    for (i = 0; i < Q[t].length; ++i) {

        for (var s = [], r = 0; r < Q[t][i].length; ++r) {

            var n = Q[t][i][r].getStartPt();
            s.push({

                x: n.x,
                y: n.y
            })
    }
o.push(s)
}
E.push(o)
}
return E
},
A.prototype._freePathBuffer = function(A) {

    A.loopCount  &&  (this.instance._free(A.allPoint), this.instance._free(A.begin))
},
A.prototype._freeModifBuffer = function(A) {

    A.count  &&  this.instance._free(A.data)
},
A.prototype._freeWasmRegions = function(A) {

    for (var g = 0; g < A.length; ++g) {

        this._freePathBuffer(A[g].path);
        for (var I = 0, C = A[g].pattern.units; I < C.length; ++I) this._freePathBuffer(C[I].path);
        this._freeModifBuffer(A[g].pattern.modifyNodes)
    }
},
A.prototype._discretPathToBuffer = function(A) {

    if (void 0   == =  A) return {

        allPoint: 0,
        begin: 0,
        loopCount: 0
    };
var g = A.outer.length;
if (A.holes)
for (var I = 0; I < A.holes.length; ++I) g  +=  A.holes[I].length;
if (0   == =  g) return {

    allPoint: 0,
    begin: 0,
    loopCount: 0
};
var C = 1 + (A.holes ? A.holes.length : 0),
e = this.instance._malloc(2 * g * Float64Array.BYTES_PER_ELEMENT),
B = this.instance._malloc((C + 1) * Int32Array.BYTES_PER_ELEMENT),
t = new Float64Array(this.instance.HEAPF64.buffer, e, 2 * g),
i = new Int32Array(this.instance.HEAPF64.buffer, B, C + 1);
i[0] = 0;
I = 0;
for (var Q = A.outer; I < Q.length; ++I) t[I << 1] = Q[I].x,
t[I << 1 | 1] = Q[I].y;
if (i[1] = A.outer.length, A.holes)
for (var E = 2 * i[1], o = 2, s = (I = 0, A.holes); I < s.length; ++I) {

    for (var r = 0, n = s[I]; r < n.length; ++r) t[E++] = n[r].x,
    t[E++] = n[r].y;
    i[o++] = E / 2
}
return {

    allPoint: e,
    begin: B,
    loopCount: C
}
},
A.prototype._mathCurveDiscretization = function(A, g) {

    if (void 0   == =  g  &&  (g = .001), null  !=  A) {

        for (var I = [], C = 0; C < A.outer.length; ++C) {

            var e = void 0;
            switch (A.outer[C].getType()) {

                case B.EN_GEO_ELEMENT_TYPE.EN_LINE_2D:
                e = [A.outer[C].getStartPt(),
                    A.outer[C].getEndPt()];
                break;
                case B.EN_GEO_ELEMENT_TYPE.EN_ARC_2D:
                var t = A.outer[C].getRadius(),
                i = A.outer[C].getRange(),
                Q = Math.floor((i.max - i.min) / (2 * Math.acos(1 - g / t)) + 1);
                if (e = [], 0   == =  (r = (i.max - i.min) / Q)) e = [A.outer[C].getStartPt(),
                    A.outer[C].getEndPt()];
                else
                for (var E = i.min; E  <=  i.max; E  +=  r) e.push(A.outer[C].getPtAt(E));
                break;
                default:
                e = A.outer[C].discrete()
            }
        for (var o = 0; o < e.length; ++o) I.push({

            x: e[o].x,
            y: e[o].y
        })
}
var s = [];
if (A.holes)
for (C = 0; C < A.holes.length; ++C) {

    s.push([]);
    for (o = 0; o < A.holes[C].length; ++o) {

        e = void 0;
        switch (A.holes[C][o].getType()) {

            case B.EN_GEO_ELEMENT_TYPE.EN_LINE_2D:
            e = [A.holes[C][o].getStartPt(),
                A.holes[C][o].getEndPt()];
            break;
            case B.EN_GEO_ELEMENT_TYPE.EN_ARC_2D:
            var r;
            t = A.holes[C][o].getRadius(),
            i = A.holes[C][o].getRange(),
            Q = Math.floor((i.max - i.min) / (2 * Math.acos(1 - g / t)) + 1);
            if (e = [], 0   == =  (r = (i.max - i.min) / Q)) e = [A.holes[C][o].getStartPt(),
                A.holes[C][o].getEndPt()];
            else
            for (E = i.min; E  <=  i.max; E  +=  r) e.push(A.holes[C][o].getPtAt(E));
            break;
            default:
            e = A.holes[C][o].discrete()
        }
    for (E = 0; E < e.length; ++E) s[C].push({

        x: e[E].x,
        y: e[E].y
    })
}
}
var n = this._fixOuterline(I, s);
if (0  ! ==   n.length) return this._MultiContourToSingleContourr(n.map((function(A) {

    return {

        outer: A[0],
        holes: A.slice(1)
    }
})))
}
},
A.prototype._mathCurveRotate = function(A, g, I) {

    for (var C = [], e = 0; e < A.length; ++e) C.push(A[e].clone().rotate(g).translate(I));
    return C
},
A.prototype._getClipLocation = function(A, g, I) {

    var C = this._IPTRegionToWasmRegion({

        path: A,
        pattern: g
    }),
e = this.instance.getClipPathOffset(C, I);
return this._freeWasmRegions([C]),
e
},
A.prototype._getPathByLocation = function(A, g, I, C, e) {

    void 0   == =  C  &&  (C = !0),
    void 0   == =  e  &&  (e = !0);
    for (var t = Math.atan2(g.coordinate.xAxis.y, g.coordinate.xAxis.x), i = [], Q = 0; Q < g.units.length; ++Q) i.push(this._mathCurveRotate(g.units[Q].path.outer, t, g.coordinate.origin));
    var E = [],
    o = [];
    for (Q = 0; Q < i.length; ++Q) {

        E.push([]);
        for (var s = 0; s < i[Q].length; ++s) E[Q].push(h(i[Q][s]))
    }
if (I) {

    var r = void 0;
    r = Array.isArray(I) ? I : [I];
    var n = 0;
    for (Q = 0; Q < r.length; ++Q) {

        o.push([]);
        for (s = 0; s < r[Q].outer.length; ++s) o[n].push(h(r[Q].outer[s]));
        ++n;
        var a = r[Q].holes;
        if (a)
        for (s = 0; s < a.length; ++s) {

            o.push([]);
            for (var D = 0; D < a[s].length; ++D) o[n].push(h(a[s][D]));
            ++n
        }
}
}
var c = new B.Vector2(g.uDir),
w = new B.Vector2(g.vDir);
c.rotate({

    x: 0,
    y: 0
}, t),
w.rotate({

    x: 0,
    y: 0
}, t);
var M = this.instance.calcClipPath(E, [c, w], o, A.offset, A.begin, C, e);
return this.cueveLoopsTomathCurveLoops(M).map((function(A) {

    return {

        outer: A[0],
        holes: A.slice(1)
    }
}))
},
A.prototype._getPathByBufferEx = function(A, g, I, C, e) {

    for (var B = [], s = 0; s < e; ++s) {

        var r = s * I,
        n = s * C + 1;
        switch (A[r]) {

            case t.Curve2dType.line:
            B.push(new o.Line2d({

                x: g[n],
                y: g[n + 1]
            }, {

            x: g[n + 2],
            y: g[n + 3]
        }, A[r + 1]));
    break;
    case t.Curve2dType.arc:
    B.push(new i.Arc2d({

        x: g[n],
        y: g[n + 1]
    }, {

    x: g[n + 2],
    y: g[n + 3]
}, g[n + 4], g[n + 7], {

x: g[n + 5],
y: g[n + 6]
}, A[r + 1]));
break;
case t.Curve2dType.bezier2d3:
B.push(new Q.Bezier2d3({

    x: g[n],
    y: g[n + 1]
}, {

x: g[n + 2],
y: g[n + 3]
}, {

x: g[n + 4],
y: g[n + 5]
}, A[r + 1]));
break;
case t.Curve2dType.ellipse:
B.push(new E.Ellipse({

    x: g[n],
    y: g[n + 1]
}, {

x: g[n + 2],
y: g[n + 3]
}, g[n + 4], g[n + 5], g[n + 6], {

x: g[n + 7],
y: g[n + 8]
}, g[n + 9], A[r + 1]))
}
}
return B
},
A.prototype._getPathByBuffer = function(A, g, I, C, e, B, s) {

    var r = [];
    do {

        for (var n = [], a = g[s], D = g[s + 1]; a < D; ++a) {

            var c = a * e,
            h = a * B + 1;
            switch (I[c]) {

                case t.Curve2dType.line:
                n.push(new o.Line2d({

                    x: C[h],
                    y: C[h + 1]
                }, {

                x: C[h + 2],
                y: C[h + 3]
            }, I[c + 1]));
        break;
        case t.Curve2dType.arc:
        n.push(new i.Arc2d({

            x: C[h],
            y: C[h + 1]
        }, {

        x: C[h + 2],
        y: C[h + 3]
    }, C[h + 4], C[h + 7], {

    x: C[h + 5],
    y: C[h + 6]
}, I[c + 1]));
break;
case t.Curve2dType.bezier2d3:
n.push(new Q.Bezier2d3({

    x: C[h],
    y: C[h + 1]
}, {

x: C[h + 2],
y: C[h + 3]
}, {

x: C[h + 4],
y: C[h + 5]
}, I[c + 1]));
break;
case t.Curve2dType.ellipse:
n.push(new E.Ellipse({

    x: C[h],
    y: C[h + 1]
}, {

x: C[h + 2],
y: C[h + 3]
}, C[h + 4], C[h + 5], C[h + 6], {

x: C[h + 7],
y: C[h + 8]
}, C[h + 9], I[c + 1]))
}
}++s,
r.push(n)
} while (0  ==  A[s]);
return {

    result: r,
    index: s
}
},
A.prototype._paraseBuffer = function(A) {

    for (var g = A.isOuter, I = A.polyBegin, C = new Int32Array(this.instance.HEAPF64.buffer, A.edge, A.edgeCount * this.instance.getCurveSize() / Int32Array.BYTES_PER_ELEMENT), e = new Float64Array(this.instance.HEAPF64.buffer, A.edge, A.edgeCount * this.instance.getCurveSize() / Float64Array.BYTES_PER_ELEMENT), B = this.instance.getCurveSize() / Int32Array.BYTES_PER_ELEMENT, t = this.instance.getCurveSize() / Float64Array.BYTES_PER_ELEMENT, i = 0, Q = A.count, E = []; i < Q;) {

        var o = this._getPathByBuffer(g, I, C, e, B, t, i),
        s = o.result;
        i = o.index,
        E.push(s)
    }
return this.instance._free(A.edge),
E
},
A.prototype._clipperInter = function(A, g, I, C, e, B, t) {

    void 0   == =  t  &&  (t = 0);
    var i = this.curvesToBuffer(A),
    Q = i.ptr,
    E = i.bitsize,
    o = this._paraseBuffer(this.instance.clipperInter(Q, E, g, I, C, e, B, t));
    return this.instance._free(Q),
    o
},
A.prototype._clipperDiff = function(A, g, I, C, e, B, t) {

    void 0   == =  t  &&  (t = 0);
    var i = this.curvesToBuffer(A),
    Q = i.ptr,
    E = i.bitsize,
    o = this._paraseBuffer(this.instance.clipperDiff(Q, E, g, I, C, e, B, t));
    return this.instance._free(Q),
    o
},
A.prototype._clipperUnion = function(A, g, I, C, e, B, t) {

    void 0   == =  t  &&  (t = 0);
    var i = this.curvesToBuffer(A),
    Q = i.ptr,
    E = i.bitsize,
    o = this._paraseBuffer(this.instance.clipperUnion(Q, E, g, I, C, e, B, t));
    return this.instance._free(Q),
    o
},
A.prototype._clipperXor = function(A, g, I, C, e, B, t) {

    void 0   == =  t  &&  (t = 0);
    var i = this.curvesToBuffer(A),
    Q = i.ptr,
    E = i.bitsize,
    o = this.instance.clipperXor(Q, E, g, I, C, e, B, t);
    return this.instance._free(Q),
    o
},
A.prototype._MultiContourToSingleContourr = function(A) {

    if (1   == =  A.length) return A[0];
    if (0   == =  A.length) return {

        outer: []
    };
for (var g = new r.Box2d, I = 0; I < A.length; ++I)
if (g.update(A[I].outer), A[I].holes)
for (var C = A[I].holes, e = 0; e < C.length; ++e) g.update(C[e]);
var B = g.toArray(),
t = [g.toArray().reverse()];
for (I = 0; I < A.length; ++I) {

    t.push(A[I].outer);
    var i = A[I].holes;
    if (i)
    for (var Q = 0; Q < i.length; ++Q) t.push(i[Q])
}
return {

    outer: B,
    holes: t
}
},
A.prototype._clearMaterialCallbackbinding = function() {

    Object.keys(window).filter((function(A) {

        return A.startsWith("materialCallback")
    })).forEach((function(A) {

    window[A] = void 0
}))
},
A
}();
g.ClipperPlusLibWrapper = M
}
