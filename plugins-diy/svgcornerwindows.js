/**
 * Module: SvgCornerWindows
 * Original ID: 414201
 * Exports: SvgCornerWindows
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.SvgCornerWindows = void 0;
var o = a(n(684190)),
i = a(n(999944)),
r = a(n(126007)),
l = a(n(474653)),
s = a(n(690294)),
c = n(183542),
d = n(157475);

function u(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, p() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function p() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (p = function() {

    return !!e
})()
}
t.SvgCornerWindows = function(e) {

    function t(e, n) {

        var a;
        return (0, o.default)(this, t),
        (a = u(this, t, [e, n]))._cornerwindows = void 0,
        a._node = void 0,
        a._styles = void 0,
        a._cornerwindows = [],
        a._node = n.layers().cornerwindows,
        a._styles = {
        },
    a
}
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "build",
        value: function() {

            var e = this;
            Object.values(this._app.floorplan.scene.activeLayer.contents).concat(Object.values(this._app.floorplan.scene.activeLayer.parametricOpenings)).forEach((function(t) {

                if (e.isItemValid(t)) {

                    var n = e._createCornerwindows(t);
                    n  &&  (n.build(), e._cornerwindows.push(n))
                }
        }));
    var t = this._ctx.pageSetting();
    this._styles.strokeStyle = {

        fill: t.window.strokeColor,
        stroke: t.room.edgeColor,
        "fill-opacity": 1
    }, this._styles.middlePathStyle = {

    stroke: "#808080",
    "stroke-width": .6
}, this._styles.innerPathStyle = {

fill: "#ffffff",
stroke: "#000000",
"stroke-width": 1
}, this._styles.wallStyle = {

fill: t.window.wallColor,
stroke: t.room.edgeColor
}, this._styles.wallInnerStyle = {

fill: t.wall.normalColor,
stroke: t.wall.normalColor,
"stroke-width": 3
}, this._styles.glassStyle = {

fill: t.window.glassColor,
stroke: t.window.glassStrokeColor
}
}
}, {

key: "draw",
value: function() {

    this._cornerwindows.forEach((function(e) {

        e.draw()
    }))
}
}, {

key: "exportM",
value: function() {

    this.build(), this._cornerwindows.forEach((function(e) {

        e.drawM()
    }))
}
}, {

key: "_createCornerwindows",
value: function(e) {

    return e.instanceOf("HSCore.Model.CornerWindow")  ||  e.instanceOf(HSConstants.ModelClass.NgCornerWindow)  ||  e.instanceOf("HSCore.Model.ParametricOpening") ? e.instanceOf(HSConstants.ModelClass.NgCornerFlatWindow) ? new h(this._app, this._ctx, e, this._node.group().id("".concat(e.ID)), this._styles) : e.instanceOf(HSConstants.ModelClass.NgPOrdinaryWindow) ? new m(this._app, this._ctx, e, this._node.group().id("".concat(e.ID)), this._styles) : e.instanceOf(HSConstants.ModelClass.ParametricOpening) ? new g(this._app, this._ctx, e, this._node.group().id("".concat(e.ID)), this._styles) : new f(this._app, this._ctx, e, this._node.group(), this._styles) : null
}
}])
}(c.SvgBase);
var g = function(e) {

    function t(e, n, a, i, r) {

        var l;
        return (0, o.default)(this, t),
        (l = u(this, t, [e, n])).parametricopening = void 0,
        l._node = void 0,
        l._styles = void 0,
        l.parametricopening = a,
        l._node = i,
        l._styles = r,
        l
    }
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "draw",
        value: function() {

            var e, t, n, a, o, i = this,
            r = this.unitScale(),
            l = this.parametricopening.get2DViewData(),
            s = HSApp.View.SVG.Util.ModelPointToCanvas.bind(HSApp.View.SVG.Util);
            null  ==  l  ||  null   == =  (e = l.innerPath)  ||  void 0   == =  e  ||  e.forEach((function(e) {

                i._appendPathtoElement(e, i._styles.strokeStyle)
            })), null  ==  l  ||  null   == =  (t = l.walls)  ||  void 0   == =  t  ||  t.forEach((function(e) {

            i._appendPathtoElement(e, i._styles.wallStyle);
            var t = s(e[0], r),
            n = s(e[3], r),
            a = "M" + Math.round(t.x) + ", " + Math.round(t.y);
            a  +=  "L" + Math.round(n.x) + ", " + Math.round(n.y), i._node.path(a).attr(i._styles.wallInnerStyle)
        })), null  ==  l  ||  null   == =  (n = l.innerPath)  ||  void 0   == =  n  ||  n.forEach((function(e) {

        i._appendPathtoElement(e, i._styles.strokeStyle, !0)
    })), null  ==  l  ||  null   == =  (a = l.glass)  ||  void 0   == =  a  ||  a.forEach((function(e) {

    i._appendPathtoElement(e.outer, i._styles.glassStyle), e.middleLine.forEach((function(e) {

        var t = i._buildLineSvgPath(e);
        i._node.path(t).attr(i._styles.middlePathStyle)
    }))
}));
var c = HSApp.View.SVG.Util.ModelPointToCanvas(this.parametricopening, r);
this._node.attr({

    transform: (new SVG.Matrix).rotate(this.parametricopening.ZRotation, c.x, c.y).translate(c.x, c.y)
});
var u = this._ctx.pageSetting(),
p = d.Util.loop2SVG(this.parametricopening.pathSegments, this.unitScale()),
g = this._node.path(p).id("cornerwindow_path_".concat(this.parametricopening.id)).attr({

    fill: "black",
    "stroke-width": u.window.wallsMaskStrokeWidth  ||  0
});
null   == =  (o = this._ctx.getWallsMask())  ||  void 0   == =  o  ||  o.add(g)
}
}, {

key: "drawM",
value: function() {

    var e, t, n, a = this,
    o = HSApp.View.SVG.Util.ModelPointToCanvas.bind(HSApp.View.SVG.Util),
    i = this._ctx.pageSetting(),
    r = this.unitScale(),
    l = this._ctx.getUnitPerPixel(),
    s = this.parametricopening.get2DViewData(),
    c = i.wall.normalColor,
    d = {

        fill: "black",
        stroke: "none"
    },
u = this._node.group(),
p = this._ctx.getWallsMask();
null  ==  s  ||  null   == =  (e = s.innerPath)  ||  void 0   == =  e  ||  e.forEach((function(e) {

    var t = a._buildSvgString(e, !0);
    u.path(t).attr(d)
}));
var g = {

    fill: c,
    stroke: "none"
};
null  ==  s  ||  null   == =  (t = s.walls)  ||  void 0   == =  t  ||  t.forEach((function(e) {

    a._appendPathtoElement(e, g);
    var t = o(e[0], r),
    n = o(e[3], r),
    i = "M" + Math.round(t.x) + ", " + Math.round(t.y);
    i  +=  "L" + Math.round(n.x) + ", " + Math.round(n.y), a._node.path(i).attr(g)
}));
var f = {

    fill: "none",
    "stroke-width": i.window.lineWidth * l,
    stroke: i.window.lineColor,
    "stroke-linejoin": "miter"
};
null  ==  s  ||  null   == =  (n = s.glass)  ||  void 0   == =  n  ||  n.forEach((function(e) {

    a._appendPathtoElement(e.outer, f), e.middleLine.forEach((function(e) {

        var t = a._buildLineSvgPath(e);
        a._node.path(t).attr(f)
    }))
}));
var h = HSApp.View.SVG.Util.ModelPointToCanvas(this.parametricopening, r);
this._node.attr({

    transform: (new SVG.Matrix).rotate(this.parametricopening.ZRotation, h.x, h.y).translate(h.x, h.y)
}), u.attr({

transform: (new SVG.Matrix).rotate(this.parametricopening.ZRotation, h.x, h.y).translate(h.x, h.y)
}), p.add(u)
}
}, {

key: "_appendPathtoElement",
value: function(e, t) {

    var n = !(arguments.length > 2  &&  void 0  ! ==   arguments[2])  ||  arguments[2],
    a = this._buildSvgString(e, n);
    this._node.path(a).attr(t)
}
}, {

key: "_buildSvgString",
value: function(e, t) {

    if (!e) return "";
    for (var n = this.unitScale(), a = HSApp.View.SVG.Util.ModelPointToCanvas.bind(HSApp.View.SVG.Util), o = "", i = 0, r = e.length; i < r; ++i) {

        var l = {

            x: e[i].x,
            y: e[i].y
        };
    assert(!isNaN(l.x)  &&  !isNaN(l.y)), l = a(l, n), o  +=  (0   == =  i ? "M" : "L") + Math.round(l.x) + ", " + Math.round(l.y)
}
return t  &&  (o  +=  "Z "), o
}
}, {

key: "_buildLineSvgPath",
value: function(e) {

    var t = this,
    n = "";
    if (e) {

        var a = !0;
        e.forEach((function(e) {

            var o = t.modelToCanvas(e);
            a ? (n  +=  "M" + Math.round(o.x) + ", " + Math.round(o.y), a = !1) : (n  +=  "L" + Math.round(o.x) + ", " + Math.round(o.y), n  +=  "M" + Math.round(o.x) + ", " + Math.round(o.y))
        }))
}
return n
}
}])
}(c.SvgBase),
f = function(e) {

    function t(e, n, a, i, r) {

        var l;
        return (0, o.default)(this, t),
        (l = u(this, t, [e, n]))._entity = void 0,
        l._node = void 0,
        l._styles = void 0,
        l._entity = a,
        l._node = i,
        l._styles = r,
        l
    }
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "draw",
        value: function() {

            if (this._entity) {

                var e = this._entity.getTopProjection(),
                t = this._buildSvgString(e.outPath, !0);
                if (this._node.path(t).attr(this._styles.strokeStyle), this._entity.getHost()) {

                    if (e.wallA) {

                        var n = this._buildSvgString(e.wallA, !1);
                        this._node.path(n).attr(this._styles.wallStyle);
                        var a = this.modelToCanvas(e.wallA[0]),
                        o = this.modelToCanvas(e.wallA[3]),
                        i = "M" + Math.round(a.x) + ", " + Math.round(a.y);
                        i  +=  "L" + Math.round(o.x) + ", " + Math.round(o.y), this._node.path(i).attr(this._styles.wallInnerStyle)
                    }
                if (e.wallD) {

                    var r = this._buildSvgString(e.wallD, !1);
                    this._node.path(r).attr(this._styles.wallStyle);
                    var l = this.modelToCanvas(e.wallD[0]),
                    s = this.modelToCanvas(e.wallD[3]),
                    c = "M" + Math.round(l.x) + ", " + Math.round(l.y);
                    c  +=  "L" + Math.round(s.x) + ", " + Math.round(s.y), this._node.path(c).attr(this._styles.wallInnerStyle)
                }
        } else {

        if (e.wallA) {

            var d = this._buildSvgString(e.wallA, !0);
            this._node.path(d).attr(this._styles.wallStyle)
        }
    if (e.wallD) {

        var u = this._buildSvgString(e.wallD, !0);
        this._node.path(u).attr(this._styles.wallStyle)
    }
}
var p = this.getMiddlePathStyle(),
g = this._buildLineSvgPath(e.middle1Path);
this._node.path(g).attr(p);
var f = this._buildLineSvgPath(e.middle2Path);
if (this._node.path(f).attr(p), this.hasInner()) {

    var h = this._buildSvgString(e.innerPath, !1);
    this._node.path(h).attr(this._styles.innerPathStyle)
}
if (!this._entity.getHost()  ||  this._entity.instanceOf(HSConstants.ModelClass.NgBayWindow)  ||  this._entity.instanceOf(HSConstants.ModelClass.NgPOrdinaryWindow)) {

    var m = this.unitScale();
    this._node.move(this._entity.x * m, -this._entity.y * m)
}
}
}
}, {

key: "drawM",
value: function() {

    if (this._entity) {

        var e = this._ctx.pageSetting(),
        t = this._ctx.getUnitPerPixel(),
        n = e.wall.normalColor,
        a = this._ctx.getWallsMask(),
        o = this._entity.getTopProjection(),
        i = this._node.group(),
        r = {

            fill: "black",
            stroke: "none"
        };
    if (o.outPath) {

        var l = this._buildSvgString(o.outPath, !0);
        i.path(l).attr(r), a.add(i)
    }
var s = {

    fill: n,
    stroke: "none"
};
if (this._entity.getHost()) {

    if (o.wallA) {

        var c = this._buildSvgString(o.wallA, !1);
        this._node.path(c).attr(s)
    }
if (o.wallD) {

    var d = this._buildSvgString(o.wallD, !1);
    this._node.path(d).attr(s)
}
} else {

if (o.wallA) {

    var u = this._buildSvgString(o.wallA, !0);
    this._node.path(u).attr(s)
}
if (o.wallD) {

    var p = this._buildSvgString(o.wallD, !0);
    this._node.path(p).attr(s)
}
}
var g = e.window.lineWidth,
f = e.window.lineColor,
h = this.unitScale(),
m = {

    fill: "none",
    "stroke-width": g * t,
    stroke: f,
    "stroke-linejoin": "miter"
};
if (o.middle1Path  &&  o.middle2Path) {

    var y = [4, 2, 0];
    if (this._entity.instanceOf(HSConstants.ModelClass.NgPOrdinaryWindow)) {

        y = [3, 1, -1];
        var _ = T(o.middle2Path, o.middle1Path, t * g / h * y[0]),
        v = T(o.middle2Path, o.middle1Path, t * g / h * y[2]),
        C = this._buildSvgString(_.concat(v.reverse()), !0);
        i.path(C).attr(r)
    }
var b = T(o.middle2Path, o.middle1Path, t * g / h * y[0]),
S = T(o.middle2Path, o.middle1Path, t * g / h * y[1]),
w = T(o.middle2Path, o.middle1Path, t * g / h * y[2]),
I = this._buildSvgString(b, !1);
this._node.path(I).attr(m);
var M = this._buildSvgString(S, !1);
this._node.path(M).attr(m);
var A = this._buildSvgString(w, !1);
this._node.path(A).attr(m)
}(!this._entity.getHost()  ||  this._entity.instanceOf(HSConstants.ModelClass.NgBayWindow)  ||  this._entity.instanceOf(HSConstants.ModelClass.NgPOrdinaryWindow))  &&  (this._node.move(this._entity.x * h, -this._entity.y * h), i.move(this._entity.x * h, -this._entity.y * h))
}

function T(e, t, n) {

    for (var a = [], o = n / new THREE.Vector2(t[0].x - e[0].x, t[0].y - e[0].y).length(), i = 0, r = e.length; i < r; ++i) {

        var l = {

            x: t[i].x - e[i].x,
            y: t[i].y - e[i].y
        };
    a.push({

        x: e[i].x + l.x * o,
        y: e[i].y + l.y * o
    })
}
return a
}
}
}, {

key: "hasInner",
value: function() {

    return !0
}
}, {

key: "getMiddlePathStyle",
value: function() {

    return this._styles.middlePathStyle
}
}, {

key: "_buildSvgString",
value: function(e, t) {

    var n = "";
    if (e) {

        for (var a = 0, o = e.length; a < o; ++a) {

            var i = {

                x: e[a].x,
                y: e[a].y
            };
        assert(!isNaN(i.x)  &&  !isNaN(i.y)), i = this.modelToCanvas(i), n  +=  (0   == =  a ? "M" : "L") + Math.round(i.x) + ", " + Math.round(i.y)
    }
t  &&  n.length > 0  &&  (n  +=  "Z ")
}
return n
}
}, {

key: "_buildLineSvgPath",
value: function(e) {

    var t = this,
    n = "";
    if (e) {

        var a = !0;
        e.forEach((function(e) {

            var o = t.modelToCanvas(e);
            a ? (n  +=  "M" + Math.round(o.x) + ", " + Math.round(o.y), a = !1) : (n  +=  "L" + Math.round(o.x) + ", " + Math.round(o.y), n  +=  "M" + Math.round(o.x) + ", " + Math.round(o.y))
        }))
}
return n
}
}])
}(c.SvgBase),
h = function(e) {

    function t(e, n, a, i, r) {

        return (0, o.default)(this, t),
        u(this, t, [e, n, a, i, r])
    }
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "hasInner",
        value: function() {

            return !1
        }
}, {

key: "getMiddlePathStyle",
value: function() {

    return {

        stroke: "#000000",
        "stroke-width": .6
    }
}
}])
}(f),
m = function(e) {

    function t(e, n, a, i, r) {

        var l;
        return (0, o.default)(this, t),
        (l = u(this, t, [e, n, a, i, r]))._background = void 0,
        l._base = void 0,
        l._swing = void 0,
        l._background = i.group().id("background"),
        l._base = i.group().id("base"),
        l._swing = i.group().id("swing"),
        l
    }
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "hasInner",
        value: function() {

            return !1
        }
}])
}(f)
}
