/**
 * Module: module_78767
 * Original ID: 78767
 */

(e, t, n) => {

    var o = n(397938),
    r = {

        _fillUpOption: function(e) {

            var t = !0,
            n = !0,
            r = o.global.CLIPPER_SCALE_FACTOR,
            a = ClipperLib.PolyFillType.pftEvenOdd,
            i = ClipperLib.PolyFillType.pftEvenOdd;
            return e  &&  (t = !1  ! ==   e.strictlySimple, n = !1  ! ==   e.scaleUpDown, r = e.scale ? e.scale : o.global.CLIPPER_SCALE_FACTOR, a = void 0  ! ==   e.subjectFillType ? e.subjectFillType : ClipperLib.PolyFillType.pftEvenOdd, i = void 0  ! ==   e.clipFillType ? e.clipFillType : ClipperLib.PolyFillType.pftEvenOdd),
            {

                strictlySimple: t,
                scaleUpDown: n,
                scale: r,
                subjectFillType: a,
                clipFillType: i
            }
    },
mergeFaces: function(e, t, n) {

    if (!(e  &&  0  ! ==   e.length  ||  t  ||  0  ! ==   t.length)) return [];
    if (0   == =  e.length) return t.map((function(e) {

        return [e[0]]
    }));
if (0   == =  t.length) return e.map((function(e) {

    return [e[0]]
}));
(n = r._fillUpOption(n)).scaleUpDown  &&  (e.forEach((function(e) {

    ClipperLib.JS.ScaleUpPaths(e, n.scale)
})), t.forEach((function(e) {

ClipperLib.JS.ScaleUpPaths(e, n.scale)
})));
var o = e.map((function(e) {

    return e[0]
})),
a = r._getContours(o, n.strictlySimple),
i = t.map((function(e) {

    return e[0]
})),
s = r._getContours(i, n.strictlySimple),
c = r._doBoolean(a, s, ClipperLib.ClipType.ctDifference, n.strictlySimple),
l = ClipperLib.JS.ExPolygonsToPaths(c),
d = r._doBoolean(s, a, ClipperLib.ClipType.ctDifference, n.strictlySimple),
u = ClipperLib.JS.ExPolygonsToPaths(d),
h = r._doBoolean(a, s, ClipperLib.ClipType.ctIntersection, n.strictlySimple),
f = ClipperLib.JS.ExPolygonsToPaths(h),
g = [];
l.length > 0  &&  e.forEach((function(e) {

    var t = r._flattenFacesToPaths([e]),
    o = r._doBoolean(l, t, ClipperLib.ClipType.ctIntersection, n.strictlySimple);
    g = g.concat(r._toQualifiedFaces(o, n.scaleUpDown, n.scale))
})),
u.length > 0  &&  t.forEach((function(e) {

    var t = r._flattenFacesToPaths([e]),
    o = r._doBoolean(u, t, ClipperLib.ClipType.ctIntersection, n.strictlySimple);
    g = g.concat(r._toQualifiedFaces(o, n.scaleUpDown, n.scale))
}));
var p = [];
if (f.length > 0) {

    var y = [];
    t.forEach((function(e) {

        var t = r._flattenFacesToPaths([e]);
        r._doBoolean(f, t, ClipperLib.ClipType.ctIntersection, n.strictlySimple).forEach((function(e) {

            y.push(e)
        }))
}));
var m = y.map((function(e) {

    return ClipperLib.JS.ExPolygonsToPaths([e])
})),
b = [];
e.forEach((function(e) {

    var t = r._flattenFacesToPaths([e]);
    r._doBoolean(f, t, ClipperLib.ClipType.ctIntersection, n.strictlySimple).forEach((function(e) {

        b.push(e)
    }))
}));
var v = b.map((function(e) {

    return ClipperLib.JS.ExPolygonsToPaths([e])
})),
T = [];
m.forEach((function(e) {

    v.forEach((function(t) {

        r._doBoolean(e, t, ClipperLib.ClipType.ctIntersection, n.strictlySimple).forEach((function(e) {

            T.push(e)
        }))
}))
}));
var _ = ClipperLib.JS.ExPolygonsToPaths(T),
C = [];
m.forEach((function(e) {

    r._doBoolean(e, _, ClipperLib.ClipType.ctDifference, n.strictlySimple).forEach((function(e) {

        C.push(e)
    }))
}));
var E = [];
v.forEach((function(e) {

    r._doBoolean(e, _, ClipperLib.ClipType.ctDifference, n.strictlySimple).forEach((function(e) {

        E.push(e)
    }))
})),
p = (p = (p = p.concat(r._toQualifiedFaces(C, n.scaleUpDown, n.scale))).concat(r._toQualifiedFaces(E, n.scaleUpDown, n.scale))).concat(r._toQualifiedFaces(T, n.scaleUpDown, n.scale))
}
return g = g.concat(p),
n.scaleUpDown  &&  (e.forEach((function(e) {

    ClipperLib.JS.ScaleDownPaths(e, n.scale)
})), t.forEach((function(e) {

ClipperLib.JS.ScaleDownPaths(e, n.scale)
}))),
g
},
unionFaces: function(e, t, n) {

    if (n = r._fillUpOption(n), !(e  &&  0  ! ==   e.length  ||  t  &&  0  ! ==   t.length)) return [];
    if (0   == =  e.length) return t.map((function(e) {

        return [e[0]]
    }));
if (0   == =  t.length) return e.map((function(e) {

    return [e[0]]
}));
n.scaleUpDown  &&  (e.forEach((function(e) {

    ClipperLib.JS.ScaleUpPaths(e, n.scale)
})), t.forEach((function(e) {

ClipperLib.JS.ScaleUpPaths(e, n.scale)
})));
for (var o = e, a = [], i = 0; i < t.length; i++) {

    for (var s = [], c = t[i], l = 0; l < o.length; l++) {

        var d = o[l],
        u = r._doIntermidiateUnion(d, c, n.strictlySimple);
        u.subject  &&  s.push(u.subject),
        c = u.clip
    }
o = s,
r._doBoolean(c, t[i], ClipperLib.ClipType.ctDifference, n.strictlySimple).length > 0 ? o.push(c) : a.push(c)
}
var h = [];
return n.scaleUpDown  &&  (o.forEach((function(e) {

    ClipperLib.JS.ScaleDownPaths(e, n.scale)
})), a.forEach((function(e) {

ClipperLib.JS.ScaleDownPaths(e, n.scale)
}))),
h = (h = h.concat(o)).concat(a),
n.scaleUpDown  &&  (e.forEach((function(e) {

    ClipperLib.JS.ScaleDownPaths(e, n.scale)
})), t.forEach((function(e) {

ClipperLib.JS.ScaleDownPaths(e, n.scale)
}))),
h
},
_doIntermidiateUnion: function(e, t, n) {

    var o = r._doBoolean(e, t, ClipperLib.ClipType.ctUnion, n);
    return 1  ==  o.length ? {

        subject: void 0,
        clip: ClipperLib.JS.ExPolygonsToPaths(o)
    } : {

    subject: e.map((function(e) {

        return e.map((function(e) {

            return new ClipperLib.IntPoint(e.X, e.Y)
        }))
})),
clip: t.map((function(e) {

    return e.map((function(e) {

        return new ClipperLib.IntPoint(e.X, e.Y)
    }))
}))
}
},
subtractFaces: function(e, t, n) {

    if (!(e  &&  0  ! ==   e.length  ||  t  &&  0  ! ==   t.length)) return [];
    if (0   == =  e.length) return t.map((function(e) {

        return [e[0]]
    }));
if (!t  ||  t.length  <=  0) return e;
(n = r._fillUpOption(n)).scaleUpDown  &&  (e.forEach((function(e) {

    ClipperLib.JS.ScaleUpPaths(e, n.scale)
})), t.forEach((function(e) {

ClipperLib.JS.ScaleUpPaths(e, n.scale)
})));
for (var o = [], a = 0; a < e.length; a++) {

    for (var i = [e[a]], s = 0; s < t.length; s++) {

        for (var c = [], l = t[s], d = 0; d < i.length; d++) {

            var u = i[d];
            r._doIntermidiateSubtract(u, l, n.strictlySimple).forEach((function(e) {

                c.push(e)
            }))
    }
i = c
}
i.forEach((function(e) {

    o.push(e)
}))
}
return n.scaleUpDown  &&  (o.forEach((function(e) {

    ClipperLib.JS.ScaleDownPaths(e, n.scale)
})), e.forEach((function(e) {

ClipperLib.JS.ScaleDownPaths(e, n.scale)
})), t.forEach((function(e) {

ClipperLib.JS.ScaleDownPaths(e, n.scale)
}))),
o
},
_doIntermidiateSubtract: function(e, t, n) {

    var o = r._doBoolean(e, t, ClipperLib.ClipType.ctDifference, n);
    return r._toQualifiedFaces(o, !1)
},
intersectFaces: function(e, t, n) {

    if (!e  ||  e.length  <=  0  ||  !t  ||  t.length  <=  0) return [];
    (n = r._fillUpOption(n)).scaleUpDown  &&  (e.forEach((function(e) {

        ClipperLib.JS.ScaleUpPaths(e, n.scale)
    })), t.forEach((function(e) {

    ClipperLib.JS.ScaleUpPaths(e, n.scale)
})));
for (var o = [], a = 0; a < e.length; a++) {

    for (var i = [e[a]], s = 0; s < t.length; s++) {

        for (var c = [], l = t[s], d = 0; d < i.length; d++) {

            var u = i[d];
            r._doIntermidiateIntersection(u, l, n.strictlySimple).forEach((function(e) {

                c.push(e)
            }))
    }
i = c
}
i.forEach((function(e) {

    o.push(e)
}))
}
return n.scaleUpDown  &&  (o.forEach((function(e) {

    ClipperLib.JS.ScaleDownPaths(e, n.scale)
})), e.forEach((function(e) {

ClipperLib.JS.ScaleDownPaths(e, n.scale)
})), t.forEach((function(e) {

ClipperLib.JS.ScaleDownPaths(e, n.scale)
}))),
o
},
_doIntermidiateIntersection: function(e, t, n) {

    var o = r._doBoolean(e, t, ClipperLib.ClipType.ctIntersection, n);
    return r._toQualifiedFaces(o, !1)
},
unionFace: function(e, t, n) {

    (n = r._fillUpOption(n)).scaleUpDown  &&  (ClipperLib.JS.ScaleUpPaths(e, n.scale), ClipperLib.JS.ScaleUpPaths(t, n.scale));
    var o = r._doBoolean(e, t, ClipperLib.ClipType.ctUnion, n.strictlySimple),
    a = r._toQualifiedFaces(o, n.scaleUpDown, n.scale);
    return n.scaleUpDown  &&  (ClipperLib.JS.ScaleDownPaths(e, n.scale), ClipperLib.JS.ScaleDownPaths(t, n.scale)),
    a
},
subtractFace: function(e, t, n) {

    (n = r._fillUpOption(n)).scaleUpDown  &&  (ClipperLib.JS.ScaleUpPaths(e, n.scale), ClipperLib.JS.ScaleUpPaths(t, n.scale));
    var o = r._doBoolean(e, t, ClipperLib.ClipType.ctDifference, n.strictlySimple),
    a = r._toQualifiedFaces(o, n.scaleUpDown, n.scale);
    return n.scaleUpDown  &&  (ClipperLib.JS.ScaleDownPaths(e, n.scale), ClipperLib.JS.ScaleDownPaths(t, n.scale)),
    a
},
intersectFace: function(e, t, n) {

    (n = r._fillUpOption(n)).scaleUpDown  &&  (ClipperLib.JS.ScaleUpPaths(e, n.scale), ClipperLib.JS.ScaleUpPaths(t, n.scale));
    var o = r._doBoolean(e, t, ClipperLib.ClipType.ctIntersection, n.strictlySimple),
    a = r._toQualifiedFaces(o, n.scaleUpDown, n.scale);
    return n.scaleUpDown  &&  (ClipperLib.JS.ScaleDownPaths(e, n.scale), ClipperLib.JS.ScaleDownPaths(t, n.scale)),
    a
},
_flattenFacesToPaths: function(e) {

    var t = [];
    return e.forEach((function(e) {

        e.forEach((function(e) {

            t.push(e)
        }))
})),
t
},
doBoolean: function(e, t, n, o) {

    (o = r._fillUpOption(o)).scaleUpDown  &&  (ClipperLib.JS.ScaleUpPaths(e, o.scale), ClipperLib.JS.ScaleUpPaths(t, o.scale));
    var a = r._doBoolean(e, t, n, o.strictlySimple, o.subjectFillType, o.clipFillType),
    i = r._toQualifiedFaces(a, o.scaleUpDown, o.scale);
    return o.scaleUpDown  &&  (ClipperLib.JS.ScaleDownPaths(e, o.scale), ClipperLib.JS.ScaleDownPaths(t, o.scale)),
    i
},
_doBoolean: function(e, t, n, o, r, a) {

    void 0   == =  r  &&  (r = ClipperLib.PolyFillType.pftEvenOdd),
    void 0   == =  a  &&  (a = ClipperLib.PolyFillType.pftEvenOdd);
    var i = new ClipperLib.Clipper;
    i.StrictlySimple = !1  ! ==   o  ||  o;
    var s = new ClipperLib.PolyTree;
    return i.AddPaths(e, ClipperLib.PolyType.ptSubject, !0),
    i.AddPaths(t, ClipperLib.PolyType.ptClip, !0),
    i.Execute(n, s, r, a),
    ClipperLib.JS.PolyTreeToExPolygons(s)
},
doBooleanSimple: function(e, t, n, o, a, i) {

    return r._doBooleanSimple(e, t, n, o, a, i)
},
_doBooleanSimple: function(e, t, n, o, r, a) {

    void 0   == =  r  &&  (r = ClipperLib.PolyFillType.pftEvenOdd),
    void 0   == =  a  &&  (a = ClipperLib.PolyFillType.pftEvenOdd);
    var i = new ClipperLib.Clipper;
    i.StrictlySimple = !1  ! ==   o  ||  o;
    var s = new ClipperLib.Paths;
    return i.AddPaths(e, ClipperLib.PolyType.ptSubject, !0),
    i.AddPaths(t, ClipperLib.PolyType.ptClip, !0),
    i.Execute(n, s, ClipperLib.PolyFillType.pftEvenOdd, ClipperLib.PolyFillType.pftEvenOdd),
    s
},
_toQualifiedFaces: function(e, t, n) {

    n = n  ||  o.global.CLIPPER_SCALE_FACTOR;
    var r = [];
    return e.forEach((function(e) {

        var n = ClipperLib.JS.ExPolygonsToPaths([e]);
        Math.abs(ClipperLib.JS.AreaOfPolygons(n))  >=  o.global.CLIPPER_MINI_AREA_SCALE  &&  r.push(n), (t  ||  null  ==  t)  &&  ClipperLib.JS.ScaleDownPaths(n, o.global.CLIPPER_SCALE_FACTOR)
    })),
r
},
scaleUpPathArray: function(e, t) {

    t = t  ||  o.global.CLIPPER_SCALE_FACTOR;
    for (var n = 0; n < e.length; n++) ClipperLib.JS.ScaleUpPaths(e[n], t)
},
scaleDownPathArray: function(e, t) {

    t = t  ||  o.global.CLIPPER_SCALE_FACTOR;
    for (var n = 0; n < e.length; n++) ClipperLib.JS.ScaleDownPaths(e[n], t)
},
pathContainsPath: function(e, t, n, a) {

    (n = r._fillUpOption(n)).scaleUpDown  &&  (ClipperLib.JS.ScaleUpPaths(e, n.scale), ClipperLib.JS.ScaleUpPaths(t, n.scale));
    var i = !1,
    s = r._doBooleanSimple([t[0]], [e[0]], ClipperLib.ClipType.ctDifference, n.strictlySimple, n.subjectFillType, n.clipFillType);
    if ((i = s.length  <=  0  ||  Math.abs(ClipperLib.JS.AreaOfPolygons(s)) < o.global.CLIPPER_MINI_AREA_SCALE)  &&  a) {

        var c = r._doBooleanSimple([e[0]], [t[0]], ClipperLib.ClipType.ctDifference, n.strictlySimple, n.subjectFillType, n.clipFillType);
        i = Math.abs(ClipperLib.JS.AreaOfPolygons(c))  >=  o.global.CLIPPER_MINI_AREA_SCALE
    }
return n.scaleUpDown  &&  (ClipperLib.JS.ScaleDownPaths(e, n.scale), ClipperLib.JS.ScaleDownPaths(t, n.scale)),
i
},
_getContours: function(e, t) {

    function n(e) {

        var n = new ClipperLib.Clipper;
        n.StrictlySimple = !1  ! ==   t;
        var o = new ClipperLib.PolyTree;
        return n.AddPaths([e[0]], ClipperLib.PolyType.ptSubject, !0),
        n.AddPaths(e.slice(1), ClipperLib.PolyType.ptClip, !0),
        n.Execute(ClipperLib.ClipType.ctUnion, o, ClipperLib.PolyFillType.pftEvenOdd, ClipperLib.PolyFillType.pftEvenOdd),
        o.m_Childs.map((function(e) {

            return e.m_polygon
        }))
}
var o = n(e);
return o.length > 1  &&  (o = n(o)),
o
},
areTheSame3dPath: function(e, t) {

    const n = PolygonUtils.getPlaneFromPolygon(e),
    o = PolygonUtils.getPlaneFromPolygon(t);
    if (!PlaneUtils.isTheSamePlane(n, o)) return !1;
    const a = PolygonUtils.projection2DPaths(n, [e]),
    i = PolygonUtils.projection2DPaths(n, [t]);
    return r.areTheSamePaths(a, i)
},
areTheSamePaths: function(e, t) {

    return r.pathContainsPath(e, t)  &&  r.pathContainsPath(t, e)
},
getContours: function(e, t) {

    void 0  ! ==   t  &&  e.forEach((function(e) {

        ClipperLib.JS.ScaleUpPaths(e, t)
    }));
var n = e.map((function(e) {

    return e[0]
})),
o = r._getContours(n);
return void 0  ! ==   t  &&  (e.forEach((function(e) {

    ClipperLib.JS.ScaleDownPaths(e, t)
})), ClipperLib.JS.ScaleDownPaths(o, t)),
o
},
getFacesArea: function(e, t) {

    void 0  ! ==   t  &&  e.forEach((function(e) {

        ClipperLib.JS.ScaleUpPaths(e, t)
    }));
var n = [];
e.forEach((function(e) {

    e.forEach((function(e) {

        n.push(e)
    }))
}));
var o = ClipperLib.JS.AreaOfPolygons(n, t);
return void 0  ! ==   t  &&  e.forEach((function(e) {

    ClipperLib.JS.ScaleDownPaths(e, t)
})),
o
},
simplifyPath: function(e, t) {

    (t = r._fillUpOption(t)).scaleUpDown  &&  r.scaleUpPathArray([e], t.scale);
    var n = ClipperLib.Clipper.SimplifyPolygons(e, ClipperLib.PolyFillType.pftEvenOdd),
    o = r._doBoolean(n, [], ClipperLib.ClipType.ctDifference);
    return n = r._toQualifiedFaces(o, t.scaleUpDown),
    t.scaleUpDown  &&  r.scaleDownPathArray([e], t.scale),
    n
},
formatSubjectPath: function(e) {

    if (ClipperLib.JS.AreaOfPolygons(e) > 0)
    for (var t = 0; t < e.length; t++) e[t].reverse()
},
hasInterSection: function(e, t, n) {

    n = n  ||  o.global.CLIPPER_SCALE_FACTOR,
    ClipperLib.JS.ScaleUpPaths(e, n),
    ClipperLib.JS.ScaleUpPaths(t, n);
    var a = r._doBoolean(e, t, ClipperLib.ClipType.ctIntersection),
    i = r._toQualifiedFaces(a);
    return ClipperLib.JS.ScaleDownPaths(e, n),
    ClipperLib.JS.ScaleDownPaths(t, n),
    i.length > 0
},
vertex3dTo2dForClipper: function(e, t) {

    var n = e.clone().applyMatrix4(t),
    r = o.global.CLIPPER_SCALE_FACTOR;
    return n.x = Math.round(n.x * r) / r,
    n.y = Math.round(n.y * r) / r,
    n
}
};
e.exports = r
}
