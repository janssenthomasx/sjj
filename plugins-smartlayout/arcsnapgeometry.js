/**
 * Module: ArcSnapGeometry
 * Original ID: 835775
 * Exports: SnapGeometry, SnapGeomType, SnapGeomHelper, PointSnapGeometry, LineSnapGeometry, CircleSnapGeometry, ArcSnapGeometry
 */

(e, t, n) => {

    "use strict";
    var o = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.SnapGeometry = t.SnapGeomType = t.SnapGeomHelper = t.PointSnapGeometry = t.LineSnapGeometry = t.CircleSnapGeometry = t.ArcSnapGeometry = void 0;
var i = o(n(420799)),
r = o(n(126007)),
l = o(n(474653)),
s = o(n(690294)),
c = o(n(684190)),
u = o(n(999944)),
d = n(635589),
p = function(e, t) {

    if ("function"  ==  typeof WeakMap) var n = new WeakMap,
    o = new WeakMap;
    return function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var i,
        r,
        l = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  a(e)  &&  "function"  !=  typeof e) return l;
    if (i = t ? o : n) {

        if (i.has(e)) return i.get(e);
        i.set(e, l)
    }
for (var s in e) "default"  ! ==   s  &&  {
}.hasOwnProperty.call(e, s)  &&  ((r = (i = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, s))  &&  (r.get  ||  r.set) ? i(l, s, r) : l[s] = e[s]);
return l
}(e, t)
}(n(815362));

function g(e, t) {

    var n = "undefined"  !=  typeof Symbol  &&  e[Symbol.iterator]  ||  e["@@iterator"];
    if (!n) {

        if (Array.isArray(e)  ||  (n = function(e, t) {

            if (e) {

                if ("string"  ==  typeof e) return m(e, t);
                var n = {
                }.toString.call(e).slice(8, -1);
            return "Object"   == =  n  &&  e.constructor  &&  (n = e.constructor.name), "Map"   == =  n  ||  "Set"   == =  n ? Array.from(e) : "Arguments"   == =  n  ||  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? m(e, t) : void 0
        }
}(e))  ||  t  &&  e  &&  "number"  ==  typeof e.length) {

n  &&  (e = n);
var o = 0,
a = function() {
};
return {

    s: a,
    n: function() {

        return o  >=  e.length ? {

            done: !0
        } : {

        done: !1,
        value: e[o++]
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
var i,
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
    i = e
},
f: function() {

    try {

        r  ||  null  ==  n.return  ||  n.return()
    } finally {

    if (l) throw i
}
}
}
}

function m(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var n = 0, o = Array(t); n < t; n++) o[n] = e[n];
    return o
}

function h(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, f() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function f() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (f = function() {

    return !!e
})()
}
var v = t.SnapGeomType = function(e) {

    return e[e.CenterPoint = 1] = "CenterPoint",
    e[e.CornerPoint = 2] = "CornerPoint",
    e[e.CenterLine = 3] = "CenterLine",
    e[e.LineEdge = 4] = "LineEdge",
    e[e.CircleEdge = 5] = "CircleEdge",
    e[e.ArcEdge = 6] = "ArcEdge",
    e
}({
}),
y = t.SnapGeometry = function() {

    return (0, u.default)((function e(t, n) {

        (0, c.default)(this, e), this.from = void 0, this.type = void 0, this._userID = void 0, this.relatedGeometries = void 0, this.from = t, this.type = n, this._userID = ""
    }), [{

        key: "getID",
        value: function() {

            return this.from.tag + ":" + this.type.toString() + ":" + this.userID
        }
}, {

key: "userID",
get: function() {

    return this._userID
},
set: function(e) {

    this._userID = e
}
}, {

key: "setupRelationShip",
value: function(e) {

    this.relatedGeometries = e
}
}])
}(),
b = t.PointSnapGeometry = function(e) {

    function t(e, n, o) {

        var a;
        return (0, c.default)(this, t),
        (a = h(this, t, [n, o])).geo = void 0,
        a.geo = e,
        a
    }
return (0, s.default)(t, e),
(0, u.default)(t, [{

        key: "getRelatedLineGeometry",
        value: function() {

            var e = [];
            if (!this.relatedGeometries) return e;
            var t, n = g(this.relatedGeometries);
            try {

                for (n.s(); !(t = n.n()).done;) {

                    var o = t.value;
                    o instanceof _  &&  (o.type  ! ==   v.CenterLine  &&  (o.geo.getStartPt().equals(this.geo)  ||  o.geo.getEndPt().equals(this.geo))  &&  e.push(o))
                }
        } catch (e) {

        n.e(e)
    } finally {

    n.f()
}
return e
}
}])
}(y),
_ = t.LineSnapGeometry = function(e) {

    function t(e, n, o) {

        var a;
        return (0, c.default)(this, t),
        (a = h(this, t, [n, o])).geo = void 0,
        a.geo = e,
        a
    }
return (0, s.default)(t, e),
(0, u.default)(t)
}(y),
S = t.CircleSnapGeometry = function(e) {

    function t(e, n, o) {

        var a;
        return (0, c.default)(this, t),
        (a = h(this, t, [n, o])).geo = void 0,
        a.geo = e,
        a
    }
return (0, s.default)(t, e),
(0, u.default)(t)
}(y),
w = t.ArcSnapGeometry = function(e) {

    function t(e, n, o) {

        var a;
        return (0, c.default)(this, t),
        (a = h(this, t, [n, o])).geo = void 0,
        a.geo = e,
        a
    }
return (0, s.default)(t, e),
(0, u.default)(t)
}(y),
C = t.SnapGeomHelper = function() {

    function e() {

        (0, c.default)(this, e)
    }
return (0, u.default)(e, [{

        key: "extract",
        value: function(e) {

            var t, n = arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : {

                includeRoomCurves: !1
            },
        o = [],
        a = g(e.walls);
        try {

            for (a.s(); !(t = a.n()).done;) {

                var r, l = t.value;
                o = (r = o).concat.apply(r, (0, i.default)(this.extractFromWall(l)))
            }
    } catch (e) {

    a.e(e)
} finally {

a.f()
}
var s, c = g(e.structures);
try {

    for (c.s(); !(s = c.n()).done;) {

        var u, d = s.value;
        o = (u = o).concat.apply(u, (0, i.default)(this.extractFromStructure(d)))
    }
} catch (e) {

c.e(e)
} finally {

c.f()
}
var p, m = g(e.beams);
try {

    for (m.s(); !(p = m.n()).done;) {

        var h, f = p.value;
        o = (h = o).concat.apply(h, (0, i.default)(this.extractFromBeam(f)))
    }
} catch (e) {

m.e(e)
} finally {

m.f()
}
var v, y, b = g(e.holes);
try {

    for (b.s(); !(v = b.n()).done;) {

        var _, S = v.value;
        o = (_ = o).concat.apply(_, (0, i.default)(this.extractFromHole(S)))
    }
} catch (e) {

b.e(e)
} finally {

b.f()
}
e.room  &&  (o = (y = o).concat.apply(y, (0, i.default)(this.extractFromRoom(e.room, n))));
return o
}
}, {

key: "extractFromWall",
value: function(e) {

    var t, n = [],
    o = g(e.geometry);
    try {

        for (o.s(); !(t = o.n()).done;) {

            var a = t.value;
            n.push(new b(a, e, v.CornerPoint))
        }
} catch (e) {

o.e(e)
} finally {

o.f()
}
var i = e.curve.getMidPt();
n.push(new b(i, e, v.CenterPoint));
var r, l = g(e.faceList);
try {

    var s = function() {

        var t, o = r.value,
        a = o.getOuterLoopPolygon();
        if (!a  ||  0   == =  a.length) return 0;
        if (a.every((function(e) {

            return e.z   == =  a[0].z
        }))) return 0;
    var i = null   == =  (t = o.faceInfo)  ||  void 0   == =  t ? void 0 : t.curve;
    if (!i) return 0;
    i instanceof p.Line2d ? n.push(new _(i, e, v.LineEdge)) : i instanceof p.Arc2d ? n.push(new w(i, e, v.ArcEdge)) : console.assert(!1, "extractFromWall: unknown curve type!")
};
for (l.s(); !(r = l.n()).done;) s()
} catch (e) {

l.e(e)
} finally {

l.f()
}
if (e.isArcWall()) {

    var c = new p.Vector2(e.center),
    u = e.radius,
    d = i.clone().distanceTo(c) - u,
    m = i.clone().subtract(c).normalize().multiply(d),
    h = i.clone().subtract(m),
    f = i.clone().add(m);
    n.push(new w(e.curve, e, v.ArcEdge)), n.push(new _(new p.Line2d(h, f), e, v.CenterLine))
} else {

var y = e.width,
S = e.curve.getDirection().clone().vecRotate(p.CONST.PI_2).normalize().multiply(y / 2),
C = i.clone().subtract(S),
k = i.clone().add(S);
n.push(new _(e.curve, e, v.LineEdge)), n.push(new _(new p.Line2d(C, k), e, v.CenterLine))
}
for (var x = 0, P = n; x < P.length; x++) {

    P[x].setupRelationShip(n)
}
return n
}
}, {

key: "extractFromStructure",
value: function(e) {

    return e instanceof d.HSCore.Model.NCustomizedSquareColumn  ||  e instanceof d.HSCore.Model.NCustomizedFlue  ||  e instanceof d.HSCore.Model.NCustomizedRiser ? this.extractFromSquareStructure(e) : e instanceof d.HSCore.Model.NCustomizedCircleColumn  ||  e instanceof d.HSCore.Model.NCustomizedOutlet ? this.extractFromCircleStructure(e) : []
}
}, {

key: "extractFromBeam",
value: function(e) {

    var t = [],
    n = e.geometry;
    if (!n) return t;
    var o, a = g(n);
    try {

        for (a.s(); !(o = a.n()).done;) {

            var i = o.value,
            r = new b(i, e, v.CornerPoint);
            i.userData  &&  i.userData.ptid  &&  (r.userID = i.userData.ptid), t.push(r)
        }
} catch (e) {

a.e(e)
} finally {

a.f()
}
var l = new b(e.middle, e, v.CenterPoint);
l.userID = "midPt", t.push(l);
var s, c = g(e.profile);
try {

    for (c.s(); !(s = c.n()).done;) {

        var u = s.value,
        d = new _(u, e, v.LineEdge);
        u.userData  &&  u.userData.curveid  &&  (d.userID = u.userData.curveid), t.push(d)
    }
} catch (e) {

c.e(e)
} finally {

c.f()
}
var m = new _(e.positionCurve, e, v.CenterLine);
m.userID = "midL1", t.push(m);
var h = new p.Vector2(e.middle),
f = e.positionCurve.getDirection().clone().vecRotate(p.CONST.PI_2).normalize().multiply(e.YSize / 2),
y = h.clone().subtract(f),
S = h.clone().add(f),
w = new _(new p.Line2d(y, S), e, v.CenterLine);
w.userID = "midL2", t.push(w);
for (var C = 0, k = t; C < k.length; C++) {

    k[C].setupRelationShip(t)
}
return t
}
}, {

key: "extractFromSquareStructure",
value: function(e) {

    var t = [],
    n = e.geometry;
    if (!n) return t;
    var o, a = g(n);
    try {

        for (a.s(); !(o = a.n()).done;) {

            var i = o.value,
            r = new b(i, e, v.CornerPoint);
            i.userData  &&  i.userData.ptid  &&  (r.userID = i.userData.ptid), t.push(r)
        }
} catch (e) {

a.e(e)
} finally {

a.f()
}
var l = new b(e.middle, e, v.CenterPoint);
l.userID = "midPt", t.push(l);
var s, c = g(e.profile);
try {

    for (c.s(); !(s = c.n()).done;) {

        var u = s.value,
        d = new _(u, e, v.LineEdge);
        u.userData  &&  u.userData.curveid  &&  (d.userID = u.userData.curveid), t.push(d)
    }
} catch (e) {

c.e(e)
} finally {

c.f()
}
var m = new _(e.positionCurve, e, v.CenterLine);
m.userID = "midL1", t.push(m);
var h = new p.Vector2(e.middle),
f = e.positionCurve.getDirection().clone().vecRotate(p.CONST.PI_2).normalize().multiply(e.YSize / 2),
y = h.clone().subtract(f),
S = h.clone().add(f),
w = new _(new p.Line2d(y, S), e, v.CenterLine);
w.userID = "midL2", t.push(w);
for (var C = 0, k = t; C < k.length; C++) {

    k[C].setupRelationShip(t)
}
return t
}
}, {

key: "extractFromCircleStructure",
value: function(e) {

    var t = [];
    t.push(new b(e.middle, e, v.CenterPoint)), t.push(new S(e.profile[0], e, v.CircleEdge)), t.push(new _(e.positionCurve, e, v.CenterLine));
    var n = new p.Vector2(e.middle),
    o = e.positionCurve.getDirection().clone().vecRotate(p.CONST.PI_2).normalize().multiply(e.YSize / 2),
    a = n.clone().subtract(o),
    i = n.clone().subtract(o);
    t.push(new _(new p.Line2d(a, i), e, v.CenterLine));
    for (var r = 0, l = t; r < l.length; r++) {

        l[r].setupRelationShip(t)
    }
return t
}
}, {

key: "extractFromHole",
value: function(e) {

    for (var t = [], n = 0, o = 0, a = new d.HSCore.Model.OpeningHelper(e).getRealFrontProfile(e.frontProfile).outer.map((function(e) {

        return e.curve
    })).filter((function(e) {

    return e instanceof p.Line2d
})), i = [a[0]], r = 1; r < a.length; ++r) {

var l = i[i.length - 1],
s = a[r];
l.getDirection().isPerpendicular(s.getDirection(), 1e-6)  &&  i.push(s)
}
console.assert(4   == =  i.length, "snapgeometry: hole rectangle lines calculate failed!");
for (var c = [], u = 0; u < i.length; u++) {

    var g = i[u].clone().extendDouble(100),
    m = i[u   == =  i.length - 1 ? 0 : u + 1].clone().extendDouble(100);
    if (!g.isParallelTo(m)) {

        var h = p.MathAlg.CalculateIntersect.curve2ds(g, m)[0].point;
        c.push(h)
    }
}
var f = new p.Loop(c),
y = f.getAllPoints();
if (!y  ||  0   == =  y.length) return t;
for (var S = 0; S < y.length; S++) {

    var w = y[S];
    n  +=  w.x, o  +=  w.y;
    var C = new b(w, e, v.CornerPoint);
    C.userID = "hole_" + S, t.push(C)
}
var k = new p.Vector2(n / y.length, o / y.length),
x = new b(k, e, v.CenterPoint);
x.userID = "midPt", t.push(x);
for (var P = f.getAllCurves(), E = 0; E < P.length; ++E) {

    var T = P[E],
    M = new _(T, e, v.LineEdge);
    M.userID = e.id + "_" + E, t.push(M)
}
for (var A = 0, R = t; A < R.length; A++) {

    R[A].setupRelationShip(t)
}
return t
}
}, {

key: "extractFromRoom",
value: function(e) {

    for (var t = arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : {

        includeRoomCurves: !1
    }, n = [], o = e.roomInfos.length ? e.roomInfos[0].splitCurves : [], a = 0; a < o.length; a++) {

    var i = o[a],
    r = i instanceof p.Line2d ? new _(i, e, v.LineEdge) : new w(i, e, v.ArcEdge);
    r.userID = a + "", n.push(r)
}
return t.includeRoomCurves  &&  e.wirePath.outer.forEach((function(t, o) {

    if (t instanceof p.Line3d) {

        var a = new p.Line2d(t.getStartPt(), t.getEndPt()),
        i = new _(a, e, v.LineEdge);
        i.userID = e.tag + "_" + o, n.push(i)
    }
})), n
}
}], [{

key: "getInstance",
value: function() {

    return this._instance  ||  (this._instance = new e), this._instance
}
}])
}();
C._instance = void 0
}
