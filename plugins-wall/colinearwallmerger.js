/**
 * Module: ColinearWallMerger
 * Original ID: 843293
 * Exports: ColinearWallMerger
 */

(e, t, n) => {

    "use strict";
    var i = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ColinearWallMerger = void 0;
var o = i(n(420799)),
r = i(n(684190)),
l = i(n(999944)),
s = u(n(815362)),
c = u(n(158960));

function u(e, t) {

    if ("function"  ==  typeof WeakMap) var n = new WeakMap,
    i = new WeakMap;
    return (u = function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var o, r, l = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  a(e)  &&  "function"  !=  typeof e) return l;
    if (o = t ? i : n) {

        if (o.has(e)) return o.get(e);
        o.set(e, l)
    }
for (var s in e) "default"  ! ==   s  &&  {
}.hasOwnProperty.call(e, s)  &&  ((r = (o = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, s))  &&  (r.get  ||  r.set) ? o(l, s, r) : l[s] = e[s]);
return l
})(e, t)
}

function d(e, t) {

    var n = "undefined"  !=  typeof Symbol  &&  e[Symbol.iterator]  ||  e["@@iterator"];
    if (!n) {

        if (Array.isArray(e)  ||  (n = function(e, t) {

            if (e) {

                if ("string"  ==  typeof e) return p(e, t);
                var n = {
                }.toString.call(e).slice(8, -1);
            return "Object"   == =  n  &&  e.constructor  &&  (n = e.constructor.name), "Map"   == =  n  ||  "Set"   == =  n ? Array.from(e) : "Arguments"   == =  n  ||  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? p(e, t) : void 0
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

function p(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var n = 0, i = Array(t); n < t; n++) i[n] = e[n];
    return i
}
t.ColinearWallMerger = function() {

    function e() {

        (0, r.default)(this, e)
    }
return (0, l.default)(e, null, [{

        key: "mergeColinearWall",
        value: function(t) {

            e.normalize(t), e.iterateMerge(t), e.splitInnerWalls(t), e.filterZeroLengthWalls(t)
        }
}, {

key: "iterateMerge",
value: function(t) {

    for (var n = [], i = t.model.walls, a = t.model.openings, o = e._getWallOpeningMp(i, a), r = [], l = 0; l < i.length; l++)
    if (!r.includes(l)) {

        var c = i[l],
        u = l;
        if (!(c.arc  &&  c.arc.height > 0))
        for (; u < i.length;)
        if (r.includes(u)) u++;
        else {

            var d = i[u];
            if (l   == =  u  ||  d.arc  &&  d.arc.height > 0  ||  d.type  ! ==   c.type  ||  d.bearing  ! ==   c.bearing  ||  Math.abs(d.thickness - c.thickness) > .001) u++;
            else {

                var p = new s.Line3d(c.from, c.to),
                g = new s.Line3d(d.from, d.to),
                h = e._mergeConnectColine(p, g);
                h ? (r.push(u), c = e._mergeWall(c, d, h, o), u = l) : u++
            }
    }
n.push(c)
}
t.model.originWalls = t.model.walls, t.model.walls = n
}
}, {

key: "splitInnerWalls",
value: function(t) {

    var n = e._extractOuterWallMp(t),
    i = e._splitInnerWalls(t, n);
    t.model.walls = i
}
}, {

key: "filterZeroLengthWalls",
value: function(e) {

    e.model.walls = e.model.walls.filter((function(e) {

        var t = new s.Vector2(e.from),
        n = new s.Vector2(e.to);
        return !(t.distanceTo(n)  <=  1e-6)
    }))
}
}, {

key: "_extractOuterWallMp",
value: function(e) {

    var t, n = new c.ClipperPlusLibWrapper,
    i = new Map,
    a = [],
    o = 0,
    r = d(e.model.originWalls);
    try {

        for (r.s(); !(t = r.n()).done;) {

            var l = t.value;
            l.id = ++o, a.push({

                curve: new s.Line2d(l.from, l.to),
                id: l.id
            })
    }
} catch (e) {

r.e(e)
} finally {

r.f()
}
return n.exbool(a, 1e-6, {

    clean: 1,
    scaleFix: 0
}).root.holes.forEach((function(e) {

return e.map((function(e) {

    e.oldId  &&  e.oldId.length > 0  &&  e.oldId.forEach((function(t) {

        i.has(t) ? i.get(t).push(e.isRev ? e.edge.curve.reversed() : e.edge.curve) : i.set(t, [e.isRev ? e.edge.curve.reversed() : e.edge.curve])
    }))
}))
})), i
}
}, {

key: "_splitInnerWalls",
value: function(t, n) {

    var i, a = [],
    o = d(t.model.walls);
    try {

        for (o.s(); !(i = o.n()).done;) {

            var r = i.value;
            if (r.originWalls  &&  0  ! ==   r.originWalls.length) {

                var l = new s.Line3d(r.from, r.to),
                c = r.originWalls.filter((function(e) {

                    return !n.has(e.id)  ||  !(Math.abs(n.get(e.id).reduce((function(e, t) {

                        return e  +=  t.getLength()
                    }), 0) - new s.Line3d(e.from, e.to).getLength()) < 1e-6)
            }));
        if (0  ! ==   c.length) {

            var u = e._splitInnerWallsFromBaseLine(l, r, c);
            a = a.concat(u)
        } else a.push({

        from: l.getStartPt().toXYZ(),
        to: l.getEndPt().toXYZ(),
        thickness: r.thickness,
        bearing: r.bearing,
        height: r.height,
        type: r.type
    })
} else a.push(r)
}
} catch (e) {

o.e(e)
} finally {

o.f()
}
return a
}
}, {

key: "_splitInnerWallsFromBaseLine",
value: function(e, t, n) {

    var i, a = [],
    o = [],
    r = d(n);
    try {

        for (r.s(); !(i = r.n()).done;) {

            var l = i.value,
            s = e.getClosestPoint(l.from),
            c = e.getClosestPoint(l.to);
            c.subtracted(s).isSameDirection(e.getDirection()) ? (o.push({

                p1: e.getParamAt(s),
                p2: e.getParamAt(c)
            }), a.push({

            from: s.toXYZ(),
            to: c.toXYZ(),
            thickness: t.thickness,
            bearing: t.bearing,
            height: t.height,
            type: t.type
        })) : (o.push({

        p1: e.getParamAt(c),
        p2: e.getParamAt(s)
    }), a.push({

    from: c.toXYZ(),
    to: s.toXYZ(),
    thickness: t.thickness,
    bearing: t.bearing,
    height: t.height,
    type: t.type
}))
}
} catch (e) {

r.e(e)
} finally {

r.f()
}
var u = [];
o.sort((function(e, t) {

    return e.p1 - t.p1
}));
for (var p = 0; p < o.length; p++) {

    var g = o[p];
    if (p  ! ==   o.length - 1)
    for (var h = p + 1; h < o.length; h++) {

        var f = o[h];
        if (f.p1 > g.p2) break;
        f.p2 > g.p2  &&  (g.p2 = f.p2), p++
    }
u.push(g)
}
var m = 0,
v = e.getStartParam();
for (Math.abs(e.getStartParam() - u[0].p1) < 1e-6  &&  (v = u[0].p2, m = 1); m < u.length; m++) a.push({

    from: e.getPtAt(v).toXYZ(),
    to: e.getPtAt(u[m].p1).toXYZ(),
    thickness: t.thickness,
    bearing: t.bearing,
    height: t.height,
    type: t.type
}), v = u[m].p2;
return Math.abs(v - e.getEndParam()) > 1e-6  &&  a.push({

    from: e.getPtAt(v).toXYZ(),
    to: e.getEndPt().toXYZ(),
    thickness: t.thickness,
    bearing: t.bearing,
    height: t.height,
    type: t.type
}), a
}
}, {

key: "_mergeWall",
value: function(e, t, n, i) {

    var a, r, l = {

        thickness: e.thickness,
        bearing: e.bearing,
        from: n.getStartPt().toXYZ(),
        to: n.getEndPt().toXYZ(),
        height: e.height,
        type: e.type,
        originWalls: []
    },
c = i.has(e) ? i.get(e) : [],
u = new s.Vector2(e.to).subtracted(new s.Vector2(e.from)),
p = new s.Vector2(t.to).subtracted(new s.Vector2(t.from)),
g = Math.min(u.angleTo(p), p.angleTo(u)),
h = i.get(t),
f = g > Math.PI / 2;
if (h.length > 0) {

    var m, v = d(h);
    try {

        for (v.s(); !(m = v.n()).done;) {

            var y = m.value,
            A = n.getClosestPoint(y.position);
            y.position = A, f  &&  void 0  ! ==   y.swing  &&  (y.swing = [2, 3, 0, 1][y.swing]), c.push(y)
        }
} catch (e) {

v.e(e)
} finally {

v.f()
}
i.has(e)  &&  i.set(e, []), i.has(t)  &&  i.set(t, [])
}(i.set(l, c), void 0   == =  e.originWalls) ? l.originWalls.push(e): (a = l.originWalls).push.apply(a, (0, o.default)(e.originWalls));
void 0   == =  t.originWalls ? l.originWalls.push(t) : (r = l.originWalls).push.apply(r, (0, o.default)(t.originWalls));
return l
}
}, {

key: "_mergeConnectColine",
value: function(e, t) {

    var n = .45 * .001,
    i = Math.PI / 1800,
    a = s.MathAlg.PositionJudge.curveToCurve(e, t, n, i);
    if (e.isParallelTo(t, i)  &&  [s.MathAlg.CurveCuvePositonType.INTERSECT_IN, s.MathAlg.CurveCuvePositonType.INTERSECT_ON, s.MathAlg.CurveCuvePositonType.OVERLAP, s.MathAlg.CurveCuvePositonType.TOTALLY_OVERLAP].includes(a)) {

        var o = !1;
        if ((e.getEndPt().equals(t.getStartPt(), n)  ||  e.getStartPt().equals(t.getEndPt(), n)  ||  e.getEndPt().equals(t.getEndPt(), n)  ||  e.getStartPt().equals(t.getStartPt(), n))  &&  (o = !0), s.MathAlg.CalculateIntersect.curve2ds(e, t, n).length > 0  &&  (o = !0), o) {

            var r = e.clone().extendDouble(1e3),
            l = [r.getParamAt(e.getStartPt()), r.getParamAt(e.getEndPt()), r.getParamAt(t.getStartPt()), r.getParamAt(t.getEndPt())];
            return l.sort((function(e, t) {

                return e - t
            })), r.setRange(l[0], l[3]), r
    }
}
}
}, {

key: "_getWallOpeningMp",
value: function(e, t) {

    var n, i = new Map,
    a = d(e);
    try {

        for (a.s(); !(n = a.n()).done;) {

            var o, r = n.value,
            l = new s.Line2d(r.from, r.to),
            c = [],
            u = d(t);
            try {

                for (u.s(); !(o = u.n()).done;) {

                    var p = o.value;
                    l.containsPoint(p.position, 1e-6)  &&  c.push(p)
                }
        } catch (e) {

        u.e(e)
    } finally {

    u.f()
}
i.set(r, c)
}
} catch (e) {

a.e(e)
} finally {

a.f()
}
return i
}
}, {

key: "normalize",
value: function(e) {

    var t, n = d(e.model.walls);
    try {

        for (n.s(); !(t = n.n()).done;) {

            var i = t.value;
            i.from.z = 0, i.to.z = 0, i.thickness = Math.ceil(1e3 * i.thickness) / 1e3
        }
} catch (e) {

n.e(e)
} finally {

n.f()
}
}
}, {

key: "_printOutput",
value: function(e, t) {

    var n, i = [],
    a = d(e);
    try {

        for (a.s(); !(n = a.n()).done;) {

            var o = n.value;
            i.push(new s.Line2d(o.from, o.to))
        }
} catch (e) {

a.e(e)
} finally {

a.f()
}
var r, l = d(t);
try {

    for (l.s(); !(r = l.n()).done;) {

        var c = r.value;
        i.push(new s.Vector3(c.position))
    }
} catch (e) {

l.e(e)
} finally {

l.f()
}
s.Log.d(i)
}
}])
}()
}
