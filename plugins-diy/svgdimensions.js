/**
 * Module: SvgDimensions
 * Original ID: 688674
 * Exports: SvgDimensions
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.SvgDimensions = void 0;
var o = a(n(126007)),
i = a(n(474653)),
r = a(n(690294)),
l = a(n(684190)),
s = a(n(999944)),
c = a(n(797560)),
d = n(635589),
u = n(183542),
p = n(157475);

function g(e, t, n) {

    return t = (0, i.default)(t),
    (0, o.default)(e, f() ? Reflect.construct(t, n  ||  [], (0, i.default)(e).constructor) : t.apply(e, n))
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
var h = "mm",
m = "cm",
y = "m",
_ = "km",
v = "ft",
C = "in",
b = (0, c.default)((0, c.default)((0, c.default)((0, c.default)((0, c.default)((0, c.default)({
}, v, .3048), C, .0254), m, .01), y, 1), _, 1e3), h, .001),
S = /^\s*([+-])?\s*(\d+(?:\.\d+)?)\s*$/,
w = /^\s*([+-])?\s*(?:(\d+(?:\.\d+)?)\s*['`])?\s*(?:(?:(\d+(?:\.\d+)?)|(\d+)\s+(\d+)\/(\d+)|(\d+)\/(\d+))\s*(?:"|''|``))?\s*$/,
I = function() {

    return (0, s.default)((function e(t, n, a, o, i) {

        (0, l.default)(this, e), this.start = void 0, this.end = void 0, this.textPosition = void 0, this.textOffset = void 0, this.style = void 0, this.isLast = void 0, assert(!(isNaN(t.x)  ||  isNaN(t.y)  ||  isNaN(n.x)  ||  isNaN(n.y)  ||  isNaN(a.x)  ||  isNaN(a.y))), this.start = d.HSCore.Util.Math.Vec2.fromCoordinate(t), this.end = d.HSCore.Util.Math.Vec2.fromCoordinate(n), this.textPosition = d.HSCore.Util.Math.Vec2.fromCoordinate(a), this.textOffset = void 0, this.style = o, this.isLast = i
    }), [{

        key: "getDimExt1Start",
        value: function() {

            return d.HSCore.Util.Math.Vec2.sum(this.start, this.style.dimExtOffset1)
        }
}, {

key: "getDimExt1End",
value: function() {

    return d.HSCore.Util.Math.Vec2.sum(this.end, this.style.dimExtOffset1)
}
}, {

key: "getDimExt2Start",
value: function() {

    return d.HSCore.Util.Math.Vec2.sum(this.start, this.style.dimExtOffset2)
}
}, {

key: "getDimExt2End",
value: function() {

    return d.HSCore.Util.Math.Vec2.sum(this.end, this.style.dimExtOffset2)
}
}, {

key: "setTextOffset",
value: function(e) {

    this.textOffset = e
}
}], [{

key: "getTextOffsetDirection",
value: function(e) {

    var t = new THREE.Vector2(e.x, e.y);
    t.normalize();
    var n = t.angle(),
    a = 1e-4;
    return Math.abs(n - Math.PI / 2) < a  ||  Math.abs(n - 1.5 * Math.PI) < a ? new THREE.Vector2(0, 1) : Math.abs(n - Math.PI) < a  ||  Math.abs(n) < a  ||  Math.abs(n - 2 * Math.PI) < a ? new THREE.Vector2(-1, 0) : n > Math.PI / 2  &&  n < Math.PI ? t : n > Math.PI  &&  n < 1.5 * Math.PI  ||  n > 1.5 * Math.PI  &&  n < 2 * Math.PI ? t.negate() : (n > 0  &&  Math.PI, t)
}
}])
}();
t.SvgDimensions = function(e) {

    function t(e, n) {

        var a;
        return (0, l.default)(this, t), (a = g(this, t, [e, n]))._outerDimensions = void 0, a._internalDimensions = void 0, a.exteriorDimData = void 0, a.baseLines = void 0, a.floorplan = void 0, a._group = void 0, a.drawBound = void 0, a.innerPaths = void 0, a.outerPaths = void 0, a.innerBound = void 0, a.outerBound = void 0, a._outerDimensions = [], a._internalDimensions = [], a.exteriorDimData = {

            left: {
            },
        bottom: {
        },
    right: {
    },
top: {
}
}, a.baseLines = [], a.floorplan = e.floorplan, a._group = n.layers().dimensions, a
}
return (0, r.default)(t, e), (0, s.default)(t, [{

        key: "build",
        value: function() {

            var e = this._ctx.geometryInfo(),
            t = this._ctx.modelBox();
            if (t) {

                var n = t.x / this.unitScale(),
                a = t.y / this.unitScale(),
                o = t.width / this.unitScale(),
                i = t.height / this.unitScale();
                this.drawBound = new d.HSCore.Util.BrepBound(n, a, o, i), e  &&  (this.innerPaths = e.innerPaths, this.outerPaths = e.outerPaths, this.innerBound = e.innerBound, this.outerBound = e.outerBound), this.outerPaths.forEach((function(e) {

                    for (var t = e.length - 2; t  >=  1; --t) {

                        var n = e[t - 1],
                        a = e[t + 1],
                        o = e[t];
                        d.HSCore.Util.Math.isParallel(n, o, o, a, .001)  &&  e.splice(t, 1)
                    }
            })), this.createDimensions()
    }
}
}, {

key: "handleFractional",
value: function(e) {

    var t = w.exec(e);
    if (t  &&  t[0]) {

        var n = "-"   == =  t[1],
        a = t.map((function(e) {

            return Number(e)
        })),
    o = 12 * (a[2] ? a[2] : 0);
    if (t[3]) o  +=  +t[3];
    else if (t[4]) {

        if (o  +=  +t[4], 0   == =  a[6]) return {

            inchValue: void 0,
            isNegative: n
        };
    o  +=  a[5] / a[6]
} else if (t[7]) {

if (t[8]) return {

    inchValue: void 0,
    isNegative: n
};
o  +=  a[7] / a[8]
}
return {

    inchValue: o,
    isNegative: n
}
}
return {

    inchValue: +e  ||  void 0,
    isNegative: !1
}
}
}, {

key: "ConvertNumberToFractional",
value: function(e) {

    if (S.test(e)) {

        var t = Math.round(+e),
        n = (t  >=  0 ? Math.floor : Math.ceil)(t / 12);
        return "".concat(Object.is(n, -0) ? "-" : "").concat(n, "' ").concat(Math.abs(t) % 12, "''")
    }
return e
}
}, {

key: "ConvertUnitToFractional",
value: function(e, t, n) {

    var a;
    if (t   == =  C  ||  t   == =  v) {

        var o = this.handleFractional(e),
        i = o.inchValue,
        r = o.isNegative;
        if (void 0   == =  i) return 0;
        a = r ? -i : i
    } else if (!(a = +e)) return 0;
return t  &&  n  &&  b[t]  &&  b[n] ? this.ConvertNumberToFractional(b[t] * a * Number((1 / b[n]).toFixed(0))) : a
}
}, {

key: "draw",
value: function() {

    var e, t = this,
    n = this._ctx.pageSetting(),
    a = this._getModelLength(n.dimension.levelSpan),
    o = this._getModelLength(n.dimension.fontSize);
    o > a  &&  (o = a);
    var i = this._getModelLength(n.dimension.textOffset),
    r = null   == =  (e = n.dimension)  ||  void 0   == =  e ? void 0 : e.showTextThreshold;
    this._outerDimensions.forEach((function(e) {

        var a = e.start,
        l = e.end,
        s = e.getDimExt1Start(),
        c = e.getDimExt1End(),
        u = e.getDimExt2Start(),
        p = e.getDimExt2End(),
        g = n.dimension.lineColor  ||  "black",
        f = t._getModelLength(2),
        m = {

            color: g,
            width: f
        };
    t._drawLine(s, u, m), t._drawLine(a, l, m), n.dimension.showEndPoint  &&  t._drawPoint(a, 4 * f, g), e.isLast  &&  (t._drawLine(c, p, m), n.dimension.showEndPoint  &&  t._drawPoint(l, 4 * f, g));
    var y = 1e3 * new d.HSCore.Util.Math.Vec2(l.x - a.x, l.y - a.y).magnitude();
    if (!(void 0  ! ==   r  &&  Math.floor(y)  <=  r)) {

        var _ = "fp"   == =  HSApp.Config.TENANT ? "in"  ! ==   HSApp.App.getApp().floorplan.displayLengthUnit ? y.toFixed(0) + "mm" : t.ConvertUnitToFractional(y.toFixed(0), h, C) : y.toFixed(0);
        if (e.textOffset) {

            var v = d.HSCore.Util.Math.Vec2.sum(a, e.textOffset),
            b = d.HSCore.Util.Math.Vec2.sum(l, e.textOffset);
            t._drawText(t._group, _, v, b, o, i)
        } else t._drawText(t._group, _, a, l, o, i)
}
}))
}
}, {

key: "_drawPoint",
value: function(e, t, n) {

    var a = this.unitScale();
    this._group.circle(t).center(e.x * a, -e.y * a).fill({

        color: n
    }).stroke(n)
}
}, {

key: "_drawLine",
value: function(e, t, n) {

    var a = this.unitScale();
    this._group.line(e.x * a, -e.y * a, t.x * a, -t.y * a).stroke(n)
}
}, {

key: "_drawText",
value: function(e, t, n, a, o, i) {

    var r = this._ctx.pageSetting(),
    l = e.text((function(e) {

        e.tspan(t).dy(i)
    })),
s = this.unitScale(),
c = Math.sqrt((n.x - a.x) * (n.x - a.x) + (n.y - a.y) * (n.y - a.y)) * s;
if (c < 3 * o) {

    var d = 3 * o / c,
    u = .5 * (n.x + a.x),
    p = .5 * (n.y + a.y),
    g = u + (n.x - u) * d,
    f = u + (a.x - u) * d;
    n = {

        x: g,
        y: p + (n.y - p) * d
    }, a = {

    x: f,
    y: p + (a.y - p) * d
}
}
var h = "M".concat(n.x * s, ", ").concat(-n.y * s, " ").concat(a.x * s, ", ").concat(-a.y * s);
return l.path(h).attr({

    fill: "none"
}), l.textPath().attr({

startOffset: "50%",
"text-anchor": "middle"
}), l.style({

fill: r.dimension.textColor,
"dominant-baseline": "baseline"
}), l.font({

size: o
}), l
}
}, {

key: "createDimensions",
value: function() {

    this._createExteriorDimensions()
}
}, {

key: "outerDimensions",
value: function() {

    return this._outerDimensions
}
}, {

key: "internalDimensions",
value: function() {

    return this._internalDimensions
}
}, {

key: "_createExteriorDimensions",
value: function() {

    var e, t = this._ctx.pageSetting().dimension,
    n = t.showLevels,
    a = t.offsetBase,
    o = t.levelSpan;
    this._computeExteriorFirstLevelDimensionData(), (n.second  ||  n.third)  &&  (e = this._computeExteriorSecondLevelDimensionData()), n.third  &&  this._computeExteriorThirdLevelDimensionData(e);
    var i = 0;
    n.first  &&  i++, n.second  &&  i++, n.third  &&  i++;
    var r = a + (i - 1) * o;
    n.first  &&  (this._createExteriorFirstLevelDimensions(r), r  -=  o), n.second  &&  (this._createExteriorSecondLevelDimensions(r), r  -=  o), n.third  &&  (this._createExteriorThirdLevelDimensions(r), r  -=  o)
}
}, {

key: "_computeExteriorFirstLevelDimensionData",
value: function() {

    var e = function(e, t, n, a) {

        return new p.Line(new d.HSCore.Util.Math.Vec2(e, t), new d.HSCore.Util.Math.Vec2(n, a))
    };
if (this.outerBound) {

    var t = this.outerBound.toBox(),
    n = this.drawBound.toBox(),
    a = e(n.left, t.top, n.left, t.bottom),
    o = e(t.left, n.bottom, t.right, n.bottom),
    i = e(n.right, t.bottom, n.right, t.top),
    r = e(t.right, n.top, t.left, n.top);
    this.exteriorDimData.left.baseLine = a, this.exteriorDimData.bottom.baseLine = o, this.exteriorDimData.right.baseLine = i, this.exteriorDimData.top.baseLine = r, Object.values(this.exteriorDimData).forEach((function(e) {

        var t = e.baseLine;
        e.first = [t.v0, t.v1]
    }))
}
}
}, {

key: "_computeExteriorSecondLevelDimensionData",
value: function() {

    var e = this;
    Object.values(this.exteriorDimData).forEach((function(e) {

        e.first  &&  (e.second = e.first.slice(), e.outerPath = [])
    }));
var t = this,
n = [];
this.outerPaths  &&  (n = this._findOutmostLines(this.outerPaths)), n.forEach((function(e) {

    var n = t._findExteriorDimensionSide(e);
    if (n) {

        var a = t.exteriorDimData[n],
        o = a.baseLine,
        i = e.projectTo(o);
        a.second.push(i.v0, i.v1), a.outerPath.push(i.v0, i.v1)
    }
})), this.baseLines = this.baseLines.concat(n);
var a = {
};
Object.keys(this.exteriorDimData).forEach((function(e) {

    Object.assign(a, (0, c.default)({
    }, e, []))
})), this.innerPaths  &&  (n = this._findOutmostLines(this.innerPaths));
var o = new Map;
return n.forEach((function(e) {

    var n = t._findExteriorDimensionSide(e.invert());
    if (n) {

        o.has(n)  ||  o.set(n, []), o.get(n).push(e);
        var i = t.exteriorDimData[n],
        r = i.baseLine,
        l = e.projectTo(r);
        l.segmentLength() < .5 ? a[n].push(l.v0, l.v1) : i.second.push(l.v0, l.v1)
    }
})), n.forEach((function(n) {

var a = e._canBelongToSomeSides(n, o);
a.length > 0  &&  a.forEach((function(e) {

    var a = t.exteriorDimData[e],
    o = a.baseLine,
    i = n.projectTo(o);
    i.segmentLength() < .001  &&  a.second.push(i.v0, i.v1)
}))
})), this.baseLines = this.baseLines.concat(n), a
}
}, {

key: "_computeExteriorThirdLevelDimensionData",
value: function(e) {

    var t = this,
    n = this,
    a = [];
    this.outerPaths  &&  (a = this._findOutmostLines(this.outerPaths));
    Object.keys(this.exteriorDimData).forEach((function(n) {

        var a = t.exteriorDimData[n];
        a.third = a.second.slice(), a.third = a.third.concat(e[n])
    })), this.floorplan.forEachWall((function(e) {

    e.isValid()  &&  Object.values(e.openings).forEach((function(e) {

        ! function(e) {

            for (var t, o, i = p.Util.Constants.TOLERANCE, r = p.Util.computeOpeningGeometry(e), l = [new p.Line(r[0], r[1]), new p.Line(r[2], r[3])], s = !1, c = 0; c < l.length; ++c) {

                t = l[c];
                for (var u = 0; u < a.length; ++u)
                if (o = a[u], d.HSCore.Util.Math.isSegmentsOverlapped(o.v0, o.v1, t.v0, t.v1, i)) {

                    s = !0;
                    break
                }
            if (s) break
        }
    if (s) {

        var g = n._findExteriorDimensionSide(o);
        if (g) {

            var f = n.exteriorDimData[g],
            h = f.baseLine,
            m = t.projectTo(h);
            f.third.push(m.v0, m.v1)
        }
}
}(e)
}))
}))
}
}, {

key: "_canBelongToSomeSides",
value: function(e, t) {

    var n = this,
    a = [];
    return t.forEach((function(o, i) {

        var r = t.get(i),
        l = n.exteriorDimData[i].baseLine,
        s = e.projectTo(l);
        if (s.segmentLength() < .001) {

            var c = !1;
            r.forEach((function(e) {

                var t = e.projectTo(l);
                d.HSCore.Util.Math.isSegmentsOverlapped(s.v0, s.v1, t.v0, t.v1)  &&  (c = !0)
            })), c  ||  a.push(i)
    }
})), a
}
}, {

key: "_findExteriorDimensionSide",
value: function(e) {

    var t = this,
    n = e.direction();
    return Object.keys(this.exteriorDimData).find((function(a) {

        var o = t.exteriorDimData[a].baseLine;
        return d.HSCore.Util.Math.lineLineAngle(e.v0, e.v1, o.v0, o.v1)  <=  45  &&  d.HSCore.Util.Math.Vec2.dot(o.direction(), n) < 0
    }))
}
}, {

key: "_computeExteriorDimOffset",
value: function(e, t) {

    var n = new d.HSCore.Util.Math.Vec2(0, 0);
    switch (e) {

        case "left":
        n = new d.HSCore.Util.Math.Vec2(-t, 0);
        break;
        case "bottom":
        n = new d.HSCore.Util.Math.Vec2(0, t);
        break;
        case "right":
        n = new d.HSCore.Util.Math.Vec2(t, 0);
        break;
        case "top":
        n = new d.HSCore.Util.Math.Vec2(0, -t)
    }
return n
}
}, {

key: "_createExteriorFirstLevelDimensions",
value: function(e) {

    var t = this,
    n = this._ctx.pageSetting().dimension,
    a = this._getModelLength(e) / this.unitScale(),
    o = this._getModelLength(n.textOffset) / this.unitScale(),
    i = -this._getModelLength(n.innerExtend) / this.unitScale(),
    r = this._getModelLength(n.outerExtend) / this.unitScale();
    Object.keys(this.exteriorDimData).forEach((function(e) {

        var n = t.exteriorDimData[e],
        l = {

            dimOffset: t._computeExteriorDimOffset(e, a),
            textOffset: t._computeExteriorDimOffset(e, o),
            dimExtOffset1: t._computeExteriorDimOffset(e, i),
            dimExtOffset2: t._computeExteriorDimOffset(e, r),
            isExterior: !0,
            outerPath: n.outerPath,
            type: e
        };
    t._createDimensions("exterior_first_dimension", n.first, l)
}))
}
}, {

key: "_createExteriorSecondLevelDimensions",
value: function(e) {

    var t = this,
    n = this._ctx.pageSetting().dimension,
    a = this._getModelLength(e) / this.unitScale(),
    o = this._getModelLength(n.textOffset) / this.unitScale(),
    i = -this._getModelLength(n.innerExtend) / this.unitScale(),
    r = this._getModelLength(n.outerExtend) / this.unitScale();
    Object.keys(this.exteriorDimData).forEach((function(e) {

        var n = t.exteriorDimData[e],
        l = {

            dimOffset: t._computeExteriorDimOffset(e, a),
            textOffset: t._computeExteriorDimOffset(e, o),
            dimExtOffset1: t._computeExteriorDimOffset(e, i),
            dimExtOffset2: t._computeExteriorDimOffset(e, r),
            isExterior: !0,
            outerPath: n.outerPath,
            type: e
        };
    t._createDimensions("exterior_second_dimension", n.second, l)
}))
}
}, {

key: "_createExteriorThirdLevelDimensions",
value: function(e) {

    var t = this,
    n = this._ctx.pageSetting().dimension,
    a = this._getModelLength(e) / this.unitScale(),
    o = this._getModelLength(n.textOffset) / this.unitScale(),
    i = -this._getModelLength(n.innerExtend) / this.unitScale(),
    r = this._getModelLength(n.outerExtend) / this.unitScale();
    Object.keys(this.exteriorDimData).forEach((function(e) {

        var n = t.exteriorDimData[e],
        l = {

            dimOffset: t._computeExteriorDimOffset(e, a),
            textOffset: t._computeExteriorDimOffset(e, o),
            dimExtOffset1: t._computeExteriorDimOffset(e, i),
            dimExtOffset2: t._computeExteriorDimOffset(e, r),
            isExterior: !0,
            outerPath: n.outerPath,
            type: e
        };
    t._createDimensions("exterior_third_dimension", n.third, l)
}))
}
}, {

key: "_createDimensions",
value: function(e, t, n) {

    if (t  &&  !(t.length < 2)) {

        var a = this._ctx.pageSetting(),
        o = (t = p.Util.sortColinearPoints(t)).filter((function(e, t, n) {

            return 0   == =  t  ||  !d.HSCore.Util.Math.isSamePoint(e, n[t - 1], .001)
        })),
    i = [];
    if ("exterior_third_dimension"   == =  e  ||  "interior_wall_dimension"   == =  e)
    for (var r = p.Util.DWGLengthToModelLength(a.dimension.threshold.first), l = 0, s = 1; s < o.length; s++) {

        d.HSCore.Util.Math.Vec2.distance(o[s - 1], o[s]) < r ? ++l % 2  ==  0  &&  i.push(s - 1) : l = 0
    }
var c, u = n.outerPath;
if ("exterior_second_dimension"   == =  e  &&  u) {

    for (var g = p.Util.DWGLengthToModelLength(a.dimension.threshold.second), f = [], h = 1; h < o.length; h++) {

        var m = d.HSCore.Util.Math.Vec2.distance(o[h - 1], o[h]);
        m < g  &&  Math.abs(m - g) > .001  &&  f.push(h - 1)
    }
0  ! ==   f.length  &&  (o = o.filter((function(e, t) {

    return -1   == =  f.indexOf(t)
})))
}
if (void 0  ! ==   n.textOffset  &&  0  ! ==   i.length) {

    var y = new THREE.Vector2(n.textOffset.x, n.textOffset.y);
    (c = I.getTextOffsetDirection(y)).negate(), c.setLength(.4 * y.length())
}
for (var _ = 0; _ < o.length - 1; _++) {

    var v = d.HSCore.Util.Math.Vec2.fromCoordinate(o[_]),
    C = d.HSCore.Util.Math.Vec2.fromCoordinate(o[_ + 1]),
    b = d.HSCore.Util.Math.Vec2.lerp(v, C, .5);
    void 0  ! ==   n.textOffset  &&  b.add(n.textOffset), void 0  ! ==   n.dimOffset  &&  (v.add(n.dimOffset), C.add(n.dimOffset), b.add(n.dimOffset));
    var S = this._createDimension(e, v, C, b, n, _  ==  o.length - 2);
    c  &&  i.includes(_)  &&  S.setTextOffset(c)
}
}
}
}, {

key: "_createDimension",
value: function(e, t, n, a, o, i) {

    var r = new I(t, n, a, o, i);
    return "interior_wall_dimension"   == =  e ? this._internalDimensions.push(r) : this._outerDimensions.push(r), r
}
}, {

key: "_findOutmostLines",
value: function(e) {

    var t = [];
    return e.forEach((function(e) {

        for (var n = 0; n < e.length; ++n) {

            var a = e[n],
            o = e[(n + 1) % e.length],
            i = new p.Line(a, o);
            t.push(i)
        }
})), p.Util.findOutmostLines(t)
}
}, {

key: "_getModelLength",
value: function(e) {

    return e / this._ctx.layoutScale()
}
}])
}(u.SvgBase)
}
