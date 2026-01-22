/**
 * Module: BeamClipper
 * Original ID: 695165
 * Exports: BeamClipper
 */

(e, t, n) => {

    "use strict";
    var o = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.BeamClipper = void 0;
var i = o(n(420799)),
r = o(n(684190)),
l = o(n(999944)),
s = n(635589),
c = d(n(815362)),
u = d(n(158960));

function d(e, t) {

    if ("function"  ==  typeof WeakMap) var n = new WeakMap,
    o = new WeakMap;
    return (d = function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var i, r, l = {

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
})(e, t)
}

function p(e, t) {

    var n = "undefined"  !=  typeof Symbol  &&  e[Symbol.iterator]  ||  e["@@iterator"];
    if (!n) {

        if (Array.isArray(e)  ||  (n = function(e, t) {

            if (e) {

                if ("string"  ==  typeof e) return g(e, t);
                var n = {
                }.toString.call(e).slice(8, -1);
            return "Object"   == =  n  &&  e.constructor  &&  (n = e.constructor.name), "Map"   == =  n  ||  "Set"   == =  n ? Array.from(e) : "Arguments"   == =  n  ||  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? g(e, t) : void 0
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

function g(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var n = 0, o = Array(t); n < t; n++) o[n] = e[n];
    return o
}
var m = t.BeamClipper = function() {

    function e() {

        (0, r.default)(this, e),
        this.roomPolygonCache = []
    }
return (0, l.default)(e, [{

        key: "clipBeam",
        value: function(e, t) {

            var n = this,
            o = s.HSCore.Util.Room.getRoomsStructureIn(e);
            if (0  ! ==   o.length) {

                var a = e.positionCurve,
                r = a.getLeftNormal().normalized().multiplied(e.XSize / 2),
                l = a.getRightNormal().normalized().multiplied(e.XSize / 2),
                u = c.Matrix3.makeTranslate(r),
                d = c.Matrix3.makeTranslate(l),
                g = a.clone().transformed(u),
                m = a.clone().transformed(d);
                a.extendDouble(1e4), g.extendDouble(1e4), m.extendDouble(1e4);
                var h = o[0].parent;
                if (h) {

                    var f = [];
                    if (0   == =  this.roomPolygonCache.length) {

                        var v = Object.values(h.walls).filter((function(e) {

                            return e.isFlagOff(s.HSCore.Model.WallFlagEnum.heightEditable)
                        })),
                    y = Object.values(h.structures).filter((function(e) {

                        return e.isWallPart()
                    }));
                f = this.calcRoomPathFromStructureWalls(v, y), this.roomPolygonCache = f
            } else f = this.roomPolygonCache;
        var b, _ = void 0,
        S = 1e3,
        w = p(o);
        try {

            var C, k = function() {

                var o = b.value,
                r = [];
                h.forEachBeam((function(t) {

                    t instanceof s.HSCore.Model.NCustomizedBeam  &&  t.isContentInRoom(o)  &&  t.id  ! ==   e.id  &&  r.push(t)
                }));
            var l = r.map((function(e) {

                return new c.Polygon(new c.Loop(e.profile))
            })),
        u = c.MathAlg.BoolOperate2d.polygonExDifference(f, l);
        u = u.map((function(e) {

            return new c.Polygon(e.toPaths())
        }));
    var d = c.MathAlg.BoolOperate2d.polylineIntersect(new c.PolyCurve([g]), u, !0).map((function(e) {

        return n.mergePolyCurve(e)
    }));
d.forEach((function(e) {

    e.userData = {

        type: "left"
    }, e.getAllCurves().forEach((function(e) {

    return e.userData = {

        type: "left"
    }
}))
}));
var p = c.MathAlg.BoolOperate2d.polylineIntersect(new c.PolyCurve([m]), u, !0).map((function(e) {

    return n.mergePolyCurve(e)
}));
p.forEach((function(e) {

    e.userData = {

        type: "right"
    }, e.getAllCurves().forEach((function(e) {

    return e.userData = {

        type: "right"
    }
}))
}));
var v = [];
if ([].concat((0, i.default)(d), (0, i.default)(p)).forEach((function(e) {

    e.getAllCurves().forEach((function(e) {

        var n = e.getParamAt(t);
        e.getRange().containsPoint(n)  &&  (e.getDirection().isSameDirection(a.getDirection())  ||  e.reverse(), v.push(e))
    }))
})), 0   == =  v.length) return {

v: void 0
};
var y = n.calcCuttedBeamDiretion(u, v, a.clone()),
w = y.getLength();
w < S  &&  (S = w, _ = y)
};
for (w.s(); !(b = w.n()).done;)
if (C = k()) return C.v
} catch (e) {

w.e(e)
} finally {

w.f()
}
if (_  &&  _) {

    var x = _.getMidPt();
    e.x = x.x, e.y = x.y;
    var P = _.getLength() / e.YLength;
    e.YScale = P
}
}
}
}
}, {

key: "clearCache",
value: function() {

    this.roomPolygonCache = []
}
}, {

key: "calcRoomPathFromStructureWalls",
value: function(e, t) {

    var n = new u.ClipperPlusLibWrapper,
    o = [];
    e.map((function(e) {

        e.path.forEach((function(t, n) {

            o.push({

                curve: t,
                lregion: e.id,
                id: "".concat(e.id, "_").concat(n)
            })
    }))
})), t.map((function(e) {

e.profile.forEach((function(t, n) {

    o.push({

        curve: t,
        lregion: e.id,
        id: "".concat(e.id, "_").concat(n)
    })
}))
}));
var a, r = [],
l = p(n.exbool(o, 1e-6, {

    clean: 1,
    scaleFix: 0
}).list.filter((function(e) {

return e.outer.length > 0  &&  0   == =  e.oldId.length
})));
try {

    for (l.s(); !(a = l.n()).done;) {

        var s = a.value,
        d = s.outer.map((function(e) {

            return e.isRev ? e.edge.curve.reversed() : e.edge.curve
        })),
    g = s.holes.map((function(e) {

        return e.map((function(e) {

            return e.isRev ? e.edge.curve.reversed() : e.edge.curve
        }))
}));
r.push(new c.Polygon([new c.Loop(d)].concat((0, i.default)(g.map((function(e) {

    return new c.Loop(e)
}))))))
}
} catch (e) {

l.e(e)
} finally {

l.f()
}
return r
}
}, {

key: "calcCuttedBeamDiretion",
value: function(e, t, n) {

    var o = 0,
    a = 0,
    i = e.map((function(e) {

        return e.getAllCurves()
    })).flat(),
r = t.filter((function(e) {

    return "left"   == =  e.userData.type
})),
l = t.filter((function(e) {

    return "right"   == =  e.userData.type
})),
s = r.length > 0 ? r[0] : void 0,
u = l.length > 0 ? l[0] : void 0,
d = s ? s.getStartPt() : new c.Vector2({

    x: 1e8,
    y: 1e8
}),
p = u ? u.getStartPt() : new c.Vector2({

    x: 1e8,
    y: 1e8
}),
g = i.filter((function(e) {

    return e.containsPoint(d)
})),
m = i.filter((function(e) {

    return e.containsPoint(p)
}));
o = 0   == =  g.length  &&  0   == =  m.length ? 0 : 0  ! ==   g.length  &&  0   == =  m.length ? n.getParamAt(d) : 0   == =  g.length  &&  0  ! ==   m.length ? n.getParamAt(p) : g.some((function(e) {

    return m.includes(e)  ||  m.some((function(t) {

        return t instanceof c.Line2d  &&  e instanceof c.Line2d  &&  !!c.MathAlg.CurveCurveColinear.curve2ds(e, t)
    }))
})) ? n.getParamAt(d) < n.getParamAt(p) ? n.getParamAt(d) : n.getParamAt(p) : n.getParamAt(d) < n.getParamAt(p) ? n.getParamAt(p) : n.getParamAt(d);
var h = s ? s.getEndPt() : new c.Vector2({

    x: 1e8,
    y: 1e8
}),
f = u ? u.getEndPt() : new c.Vector2({

    x: 1e8,
    y: 1e8
}),
v = i.filter((function(e) {

    return e.containsPoint(h)
})),
y = i.filter((function(e) {

    return e.containsPoint(f)
}));
return a = 0   == =  v.length  &&  0   == =  y.length ? 0 : 0  ! ==   v.length  &&  0   == =  y.length ? n.getParamAt(h) : 0   == =  v.length  &&  0  ! ==   y.length ? n.getParamAt(f) : v.some((function(e) {

    return y.includes(e)  ||  y.some((function(t) {

        return t instanceof c.Line2d  &&  e instanceof c.Line2d  &&  !!c.MathAlg.CurveCurveColinear.curve2ds(e, t)
    }))
})) ? n.getParamAt(h) > n.getParamAt(f) ? n.getParamAt(h) : n.getParamAt(f) : n.getParamAt(h) > n.getParamAt(f) ? n.getParamAt(f) : n.getParamAt(h), n.setRange(o, a)
}
}, {

key: "mergePolyCurve",
value: function(e) {

    var t = e.getAllCurves();
    if (!t.every((function(e) {

        return e instanceof c.Line2d
    }))) return e;
for (var n = void 0, o = [], a = 0, i = t; a < i.length; a++) {

    var r = i[a];
    if (n)
    if (n.isParallelTo(r)) {

        var l = n.getRange(),
        s = n.getParamAt(r.getStartPt()),
        u = n.getParamAt(r.getEndPt());
        l.expandByPt(s), l.expandByPt(u), n.setRange(l)
    } else o.push(n.clone()), n = r;
else n = r
}
return n  &&  o.push(n.clone()), new c.PolyCurve(o)
}
}], [{

key: "getInstance",
value: function() {

    return this._instance  ||  (this._instance = new e), this._instance
}
}])
}();
m._instance = void 0
}
