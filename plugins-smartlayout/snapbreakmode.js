/**
 * Module: SnapBreakMode
 * Original ID: 810782
 * Exports: SnapStrategy, SnapResultType, SnapResult, SnapBreakMode
 */

(e, t, n) => {

    "use strict";
    var o = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.SnapStrategy = t.SnapResultType = t.SnapResult = t.SnapBreakMode = void 0;
var i = o(n(684190)),
r = o(n(999944)),
l = function(e, t) {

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
}(n(815362)),
s = n(835775);

function c(e, t) {

    var n = "undefined"  !=  typeof Symbol  &&  e[Symbol.iterator]  ||  e["@@iterator"];
    if (!n) {

        if (Array.isArray(e)  ||  (n = function(e, t) {

            if (e) {

                if ("string"  ==  typeof e) return u(e, t);
                var n = {
                }.toString.call(e).slice(8, -1);
            return "Object"   == =  n  &&  e.constructor  &&  (n = e.constructor.name), "Map"   == =  n  ||  "Set"   == =  n ? Array.from(e) : "Arguments"   == =  n  ||  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? u(e, t) : void 0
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

function u(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var n = 0, o = Array(t); n < t; n++) o[n] = e[n];
    return o
}
var d = t.SnapResultType = function(e) {

    return e[e.Colline = 1] = "Colline",
    e[e.Overlap = 2] = "Overlap",
    e[e.CollineRotation = 3] = "CollineRotation",
    e[e.Tangent = 4] = "Tangent",
    e
}({
}),
p = t.SnapBreakMode = function(e) {

    return e[e.first = 1] = "first",
    e[e.second = 2] = "second",
    e
}({
}),
g = t.SnapResult = function() {

    return (0, r.default)((function e(t) {

        (0, i.default)(this, e), this._master = void 0, this._client = void 0, this._dx = void 0, this._dy = void 0, this._drotation = void 0, this._center = void 0, this._loop = void 0, this._type = void 0, this._master = t._master, this._client = t._client, this._dx = t._dx, this._dy = t._dy, this._drotation = t._drotation, this._center = t._center, this._loop = t._loop, this._type = t._type
    }), [{

        key: "master",
        get: function() {

            return this._master
        }
}, {

key: "client",
get: function() {

    return this._client
}
}, {

key: "dx",
get: function() {

    return this._dx
}
}, {

key: "dy",
get: function() {

    return this._dy
}
}, {

key: "drotation",
get: function() {

    return this._drotation
}
}, {

key: "center",
get: function() {

    return this._center
}
}, {

key: "loop",
get: function() {

    return this._loop
}
}, {

key: "getJSON",
value: function() {

    return {

        dx: this.dx,
        dy: this.dy,
        drotation: this.drotation,
        center: this.center
    }
}
}, {

key: "type",
get: function() {

    return this._type
}
}, {

key: "id",
get: function() {

    return this._master.getID() + "/" + this._client.getID()
}
}])
}(),
m = t.SnapStrategy = function() {

    function e() {

        (0, i.default)(this, e)
    }
return (0, r.default)(e, [{

        key: "execute",
        value: function(e, t) {

            var n = [];
            if (0   == =  e.length  ||  0   == =  t.length) return n;
            var o, a = c(e);
            try {

                for (a.s(); !(o = a.n()).done;) {

                    var i, r = o.value,
                    l = c(t);
                    try {

                        for (l.s(); !(i = l.n()).done;) {

                            var u = i.value,
                            d = void 0;
                            r instanceof s.CircleSnapGeometry  &&  u instanceof s.CircleSnapGeometry ? d = this.doSnapC2C(r, u) : r instanceof s.CircleSnapGeometry  &&  u instanceof s.ArcSnapGeometry ? d = this.doSnapC2A(r, u) : r instanceof s.CircleSnapGeometry  &&  u instanceof s.LineSnapGeometry ? d = this.doSnapC2L(r, u) : r instanceof s.LineSnapGeometry  &&  u instanceof s.CircleSnapGeometry ? d = this.doSnapL2C(r, u) : r instanceof s.LineSnapGeometry  &&  u instanceof s.ArcSnapGeometry ? d = this.doSnapL2A(r, u) : r instanceof s.LineSnapGeometry  &&  u instanceof s.LineSnapGeometry ? d = this.doSnapL2L(r, u) : r instanceof s.PointSnapGeometry  &&  u instanceof s.LineSnapGeometry ? d = this.doSnapP2L(r, u) : r instanceof s.PointSnapGeometry  &&  u instanceof s.PointSnapGeometry  &&  (d = this.doSnapP2P(r, u)), d  &&  n.push(d)
                        }
                } catch (e) {

                l.e(e)
            } finally {

            l.f()
        }
}
} catch (e) {

a.e(e)
} finally {

a.f()
}
return n.filter((function(e) {

    return e.master  ! ==   e.client
}))
}
}, {

key: "exeBreakCalc",
value: function(e, t, n) {

    var o = void 0,
    a = n   == =  p.first ? this.breakIntensity : this.breakIntensity / 4;
    return e instanceof s.CircleSnapGeometry  &&  t instanceof s.CircleSnapGeometry ? o = this.doSnapC2C(e, t, a) : e instanceof s.CircleSnapGeometry  &&  t instanceof s.ArcSnapGeometry ? o = this.doSnapC2A(e, t, a) : e instanceof s.CircleSnapGeometry  &&  t instanceof s.LineSnapGeometry ? o = this.doSnapC2L(e, t, a) : e instanceof s.LineSnapGeometry  &&  t instanceof s.CircleSnapGeometry ? o = this.doSnapL2C(e, t, a) : e instanceof s.LineSnapGeometry  &&  t instanceof s.ArcSnapGeometry ? o = this.doSnapL2A(e, t, a) : e instanceof s.LineSnapGeometry  &&  t instanceof s.LineSnapGeometry ? o = this.doSnapL2L(e, t, a) : e instanceof s.PointSnapGeometry  &&  t instanceof s.LineSnapGeometry ? o = this.doSnapP2L(e, t, a) : e instanceof s.PointSnapGeometry  &&  t instanceof s.PointSnapGeometry  &&  (o = this.doSnapP2P(e, t, a)), o
}
}, {

key: "doSnapC2C",
value: function(e, t) {

    var n = arguments.length > 2  &&  void 0  ! ==   arguments[2] ? arguments[2] : this.intensity,
    o = e.geo.getCenter().distanceTo(t.geo.getCenter()) - e.geo.getRadius() - t.geo.getRadius();
    if (Math.abs(o) < n) {

        var a = t.geo.getCenter().clone().subtracted(e.geo.getCenter().clone()).normalize().multiply(o),
        i = {

            _master: e,
            _client: t,
            _dx: a.x,
            _dy: a.y,
            _type: d.Tangent
        };
    return new g(i)
}
}
}, {

key: "doSnapC2A",
value: function(e, t) {

    var n = arguments.length > 2  &&  void 0  ! ==   arguments[2] ? arguments[2] : this.intensity,
    o = e.geo.getCenter().clone(),
    a = t.geo.getCenter().clone(),
    i = e.geo.getRadius(),
    r = t.geo.getRadius(),
    s = o.distanceTo(a) - i - r;
    if (Math.abs(s) < n) {

        var c = new l.Line2d(o, a);
        if (l.MathAlg.PositionJudge.curveToCurve(c, t.geo)   == =  l.MathAlg.CurveCuvePositonType.NOT_INTERSECT) return;
        var u = a.subtracted(o).normalized().multiplied(s),
        p = {

            _master: e,
            _client: t,
            _dx: u.x,
            _dy: u.y,
            _type: d.Tangent
        };
    return new g(p)
}
var m = o.distanceTo(a) + i - r;
if (Math.abs(m) < n) {

    var h = t.geo.clone().getCircle().getProjectedPtBy(o);
    if (!t.geo.containsPoint(h)) return;
    var f = a.subtracted(o).normalized().multiplied(m),
    v = {

        _master: e,
        _client: t,
        _dx: f.x,
        _dy: f.y,
        _type: d.Tangent
    };
return new g(v)
}
}
}, {

key: "doSnapC2L",
value: function(e, t) {

    var n = arguments.length > 2  &&  void 0  ! ==   arguments[2] ? arguments[2] : this.intensity,
    o = e.geo.getCenter().clone(),
    a = l.MathAlg.CalculateDistance.pointToCurve2d(o, t.geo.clone().extendDouble(1e4)) - e.geo.getRadius();
    if (Math.abs(a) < n) {

        var i = t.geo.getProjectedPtBy(o).clone().subtracted(o).normalized().multiplied(a),
        r = {

            _master: e,
            _client: t,
            _dx: i.x,
            _dy: i.y,
            _type: d.Tangent
        };
    return new g(r)
}
}
}, {

key: "doSnapL2C",
value: function(e, t) {

    var n = arguments.length > 2  &&  void 0  ! ==   arguments[2] ? arguments[2] : this.intensity,
    o = t.geo.getCenter().clone(),
    a = t.geo.getRadius(),
    i = l.MathAlg.CalculateDistance.pointToCurve2d(o, e.geo.clone().extendDouble(1e4)) - a;
    if (Math.abs(i) < n) {

        var r = e.geo.getProjectedPtBy(o);
        if (!e.geo.containsPoint(r)) return;
        var s = o.subtracted(r).normalized().multiplied(i),
        c = {

            _master: e,
            _client: t,
            _dx: s.x,
            _dy: s.y,
            _type: d.Tangent
        };
    return new g(c)
}
}
}, {

key: "doSnapL2A",
value: function(e, t) {

    var n = arguments.length > 2  &&  void 0  ! ==   arguments[2] ? arguments[2] : this.intensity,
    o = t.geo.getCenter().clone(),
    a = t.geo.getRadius(),
    i = l.MathAlg.CalculateDistance.pointToCurve2d(o, e.geo.clone().extendDouble(1e4)) - a;
    if (Math.abs(i) < n) {

        var r = e.geo.getProjectedPtBy(o);
        if (!e.geo.containsPoint(r)) return;
        var s = o.subtracted(r).normalized().multiplied(i),
        c = {

            _master: e,
            _client: t,
            _dx: s.x,
            _dy: s.y,
            _type: d.Tangent
        };
    return new g(c)
}
}
}, {

key: "doSnapL2L",
value: function(e, t) {

    var n = arguments.length > 2  &&  void 0  ! ==   arguments[2] ? arguments[2] : this.intensity;
    if (e.geo.isParallelTo(t.geo)) {

        var o = l.MathAlg.CalculateDistance.curve2dToCurve2d(e.geo.clone().extendDouble(1e4), t.geo.clone().extendDouble(1e4));
        if (Math.abs(o) < n) {

            var a = e.geo.getStartPt(),
            i = t.geo.getProjectedPtBy(a).subtracted(a);
            if (i.getLength() > n) return;
            var r = {

                _master: e,
                _client: t,
                _dx: i.x,
                _dy: i.y,
                _type: d.Colline
            };
        return new g(r)
    }
}
}
}, {

key: "doSnapP2L",
value: function(e, t) {

    var n = arguments.length > 2  &&  void 0  ! ==   arguments[2] ? arguments[2] : this.intensity;
    if (e.type  ! ==   s.SnapGeomType.CenterPoint  &&  t.type  ! ==   s.SnapGeomType.CenterLine) {

        var o = l.MathAlg.CalculateDistance.pointToCurve2d(e.geo, t.geo);
        if (Math.abs(o) < n) {

            var a = t.geo.getProjectedPtBy(e.geo).subtracted(e.geo),
            i = new l.Vector2(e.geo).added(a),
            r = e.getRelatedLineGeometry();
            if (0   == =  r.length) return;
            var u, p, m = 2 * Math.PI,
            h = 2 * Math.PI,
            f = c(r);
            try {

                for (f.s(); !(u = f.n()).done;) {

                    var v = u.value,
                    y = l.Matrix3.makeTranslate(a),
                    b = v.geo.clone().transformed(y),
                    _ = t.geo.clone(),
                    S = this.calcRotate(i, b, _);
                    m > Math.abs(S)  &&  (m = Math.abs(S), h = S)
                }
        } catch (e) {

        f.e(e)
    } finally {

    f.f()
}
if (Math.abs(h) < l.Tolerance.ANGLE_EPS) return;
if (t.relatedGeometries) {

    var w, C = [],
    k = c(t.relatedGeometries.filter((function(e) {

        return e.type   == =  s.SnapGeomType.LineEdge  ||  e.type   == =  s.SnapGeomType.ArcEdge  ||  e.type   == =  s.SnapGeomType.CircleEdge
    })));
try {

    for (k.s(); !(w = k.n()).done;) {

        var x = w.value;
        (x instanceof s.LineSnapGeometry  ||  x instanceof s.ArcSnapGeometry)  &&  C.push(x.geo)
    }
} catch (e) {

k.e(e)
} finally {

k.f()
}
p = new l.Loop(C)
} else {

var P = t.geo,
E = P.getStartPt(),
T = P.getEndPt(),
M = new HSMath.Vector2(-P.getDirection().y, P.getDirection().x).normalized().multiplied(.1),
A = new HSMath.Vector2(P.getDirection().y, -P.getDirection().x).normalized().multiplied(.1),
R = E.added(M),
H = T.added(M),
I = T.added(A),
D = E.added(A),
O = new HSMath.Loop([R, H, I, D]);
O.isAnticlockwise()  ||  O.reverse(), p = O
}
var L = {

    _master: e,
    _client: t,
    _dx: a.x,
    _dy: a.y,
    _drotation: 180 * h / Math.PI,
    _center: i,
    _loop: p,
    _type: d.CollineRotation
};
return new g(L)
}
}
}
}, {

key: "doSnapP2P",
value: function(e, t) {

    var n = arguments.length > 2  &&  void 0  ! ==   arguments[2] ? arguments[2] : this.intensity,
    o = new l.Vector2(e.geo).distanceTo(new l.Vector2(t.geo));
    if (Math.abs(o) < n) {

        var a = {

            _master: e,
            _client: t,
            _dx: t.geo.x - e.geo.x,
            _dy: t.geo.y - e.geo.y,
            _type: d.Overlap
        };
    return new g(a)
}
}
}, {

key: "calcRotate",
value: function(e, t, n) {

    var o = new l.Vector2(e),
    a = t.getStartPt().equals(e) ? t.getEndPt().clone() : t.getStartPt().clone(),
    i = a.subtracted(o),
    r = n.getProjectedPtBy(a).subtracted(o),
    s = i.angleTo(r);
    return s > Math.PI / 2  &&  (s  -=  2 * Math.PI), -s
}
}, {

key: "intensity",
get: function() {

    return HSApp.App.getApp().getActive2DView().canvasLengthToModel(e.pixelIntensity)
}
}, {

key: "breakIntensity",
get: function() {

    return 2 * this.intensity
}
}], [{

key: "getInstance",
value: function() {

    return this._instance  ||  (this._instance = new e, this.pixelIntensity = 7), this._instance
}
}])
}();
m._instance = void 0,
m.pixelIntensity = void 0
}
