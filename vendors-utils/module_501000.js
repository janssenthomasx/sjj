/**
 * Module: module_501000
 * Original ID: 501000
 */

(A, g) => {

    "use strict";
    Object.defineProperty(g, "__esModule", {

        value: !0
    }),
g.RegionUtil = void 0;
var I = function() {

    function A() {
    }
return A.traverseRegion = function(g, I) {

    I(g);
    for (var C = 0; C < g.link.length; ++C) g.link[C].depth  <=  g.depth  ||  A.traverseRegion(g.link[C], I)
},
A.traverseCoEdge = function(g, I) {

    A.traverseRegion(g, (function(A) {

        for (var g = 0; g < A.outer.length; ++g) I(A.outer[g]);
        if (A.holes)
        for (g = 0; g < A.holes.length; ++g)
        for (var C = 0; C < A.holes[g].length; ++C) I(A.holes[g][C])
    }))
},
A.getOriginalRegion = function(g) {

    var I = new Map;
    return A.traverseRegion(g, (function(A) {

        if (A.oldId)
        for (var g = 0; g < A.oldId.length; ++g) {

            var C = I.get(A.oldId[g]);
            C  ||  (C = [], I.set(A.oldId[g], C)), C.push(A)
        }
})),
I
},
A.getCoEdgeOrderByOriginal = function(g, I) {

    for (var C = new Map, e = new Map, B = [], t = [], i = new Map, Q = 0; Q < I.length; ++Q) e.set(I[Q].id, I[Q]);
    A.traverseCoEdge(g, (function(A) {

        if (A.oldId)
        for (var g = A.edge.curve.getMidPt(), I = 0; I < A.oldId.length; ++I) {

            var i = e.get(A.oldId[I]);
            if (i) {

                var Q = C.get(i);
                Q  ||  (Q = [], t.push(i), B.push(Q), C.set(i, Q)), Q.push({

                    e: A.edge,
                    t: i.curve.getParamAt(g)
                })
        }
}
}));
for (Q = 0; Q < B.length; ++Q) {

    B[Q].sort((function(A, g) {

        return A.t - g.t
    }));
for (var E = 0, o = 0; o < B[Q].length; ++o) E  &&  B[Q][o].e  ==  B[Q][E - 1].e  ||  (B[Q][E++] = B[Q][o]);
for (; B[Q].length > E;) B[Q].pop();
i.set(t[Q], B[Q].map((function(A) {

    return A.e
})))
}
return i
},
A.mergeDualRegion = function(A, g, I) {

    for (var C = [A.outer], e = 0; e < A.holes.length; ++e) C.push(A.holes[e]);
    for (e = 0; e < C.length; ++e)
    for (var B = 0; B < C[e].length; ++B) {

        var t = C[e][B].edge;
        (t.coedges[0].region  ==  A  &&  t.coedges[1].region  ==  g  ||  t.coedges[0].region  ==  g  &&  t.coedges[1].region  ==  A)  &&  I.add(t)
    }
var i = [],
Q = function(A) {

    for (var g = 0; g < A.outer.length; ++g) I.has(A.outer[g].edge)  ||  i.push(A.outer[g]);
    for (g = 0; g < A.holes.length; ++g)
    for (var C = 0; C < A.holes[g].length; ++C) I.has(A.holes[g][C].edge)  ||  i.push(A.holes[g][C])
};
Q(A),
Q(g);
var E = [],
o = new Map;
for (B = 0; B < i.length; ++B) {

    var s = o.get(i[B].isRev ? i[B].edge.to : i[B].edge.from);
    s ? s.push(B) : o.set(i[B].isRev ? i[B].edge.to : i[B].edge.from, [B])
}
for (B = 0; B < i.length; ++B) {

    var r = o.get(i[B].isRev ? i[B].edge.from : i[B].edge.to);
    E.push(r)
}
var n = Math.min(A.depth, g.depth),
a = [],
D = [];
for (B = 0; B < i.length; ++B) {

    for (var c = B, h = [], w = 1e100; E[c].length > 0;) {

        h.push(i[c]);
        var M = Math.min(i[c].edge.coedges[0].region.depth, i[c].edge.coedges[1].region.depth);
        M < w  &&  (w = M),
        c = E[c].pop()
    }
0  !=  h.length  &&  (w < n ? a = h : D.push(h))
}
A.depth = n,
A.outer = a,
A.holes = D;
var l = [],
y = new Set;
y.add(A);
for (B = 0; B < i.length; ++B) {

    var d = i[B].edge.coedges;
    for (e = 0; e < d.length; ++e) d[e].region  ==  g  &&  (d[e].region = A),
    y.has(d[e].region)  ||  (l.push(d[e].region), y.add(d[e].region))
}
A.link = l
},
A.adaptiveIdAllocation = function(g, I, C) {

    for (var e, B = function(A) {

        for (var g = 0; g < A.length; ++g)
        if (I(A[g])  &&  C(A[g])  &&  0  !=  A[g].depth)
        for (var e = 0; e < A[g].link.length; ++e)
        if (!I(A[g].link[e])  &&  C(A[g].link[e])  &&  0  !=  A[g].link[e].depth) {

            var B = A[g],
            t = A[g].link[e];
            return A[g] = A[A.length - 1], A.pop(), [t, B]
        }
}, t = new Set; e = B(g);) A.mergeDualRegion(e[0], e[1], t)
},
A
}();
g.RegionUtil = I
}
