/**
 * Module: SvgBase
 * Original ID: 183542
 * Exports: SvgRawContext, SvgPaveContext, SvgOutline, SvgMinimapContext, SvgContext, SvgBase
 */

(e, t, n) => {

    "use strict";
    var a = n(283673),
    o = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.SvgRawContext = t.SvgPaveContext = t.SvgOutline = t.SvgMinimapContext = t.SvgContext = t.SvgBase = void 0;
var i = a(n(420799)),
r = a(n(126007)),
l = a(n(474653)),
s = a(n(690294)),
c = a(n(684190)),
d = a(n(999944)),
u = a(n(345532)),
p = a(n(434822)),
g = function(e, t) {

    if ("function"  ==  typeof WeakMap) var n = new WeakMap,
    a = new WeakMap;
    return function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var i,
        r,
        l = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  o(e)  &&  "function"  !=  typeof e) return l;
    if (i = t ? a : n) {

        if (i.has(e)) return i.get(e);
        i.set(e, l)
    }
for (var s in e) "default"  ! ==   s  &&  {
}.hasOwnProperty.call(e, s)  &&  ((r = (i = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, s))  &&  (r.get  ||  r.set) ? i(l, s, r) : l[s] = e[s]);
return l
}(e, t)
}(n(815362)),
f = n(635589),
h = n(284218),
m = n(157475);

function y(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, _() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function _() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (_ = function() {

    return !!e
})()
}
var v = t.SvgBase = function() {

    return (0, d.default)((function e(t, n) {

        (0, c.default)(this, e), this._app = void 0, this._ctx = void 0, this._app = t, this._ctx = n
    }), [{

        key: "export",
        value: function() {

            var e = this;
            return this.initialized().then((function() {

                e.build(), e.draw()
            }))
    }
}, {

key: "exportM",
value: function() {
}
}, {

key: "build",
value: function() {
}
}, {

key: "draw",
value: function() {
}
}, {

key: "unitScale",
value: function() {

    return 100
}
}, {

key: "precision",
value: function() {

    return 1e6
}
}, {

key: "modelToCanvas",
value: function(e) {

    var t = this.unitScale();
    return {

        x: e.x * t,
        y: -e.y * t
    }
}
}, {

key: "initialized",
value: function() {

    return new Promise((function(e) {

        e(void 0)
    }))
}
}, {

key: "isItemValid",
value: function(e) {

    return e.isFlagOff(f.HSCore.Model.EntityFlagEnum.removed)
}
}])
}(),
C = function() {

    return (0, d.default)((function e() {

        (0, c.default)(this, e), this._floorplanOutline = void 0, this._geometryInfo = void 0, this._layers = void 0, this._root = void 0, this._bbox = void 0, this._layoutScale = void 0, this._context = void 0, this._pageRoot = void 0, this._pageSetting = void 0, this._wallsMask = void 0
    }), [{

        key: "init",
        value: function(e, t) {

            this._floorplanOutline = t, this._geometryInfo = e
        }
}, {

key: "_initLayers",
value: function() {

    this._floorplanOutline = [], this._layers = {

        outline: this._root.group().id("walls"),
        rooms: this._root.group().id("rooms"),
        loadbearings: this._root.group().id("bearingwalls"),
        openings: this._root.group().id("openings"),
        cornerwindows: this._root.group().id("cornerwindows"),
        dimensions: this._root.group().id("dimensions"),
        entry: this._root.group().id("entry"),
        contents: this._root.group().id("contents"),
        paints: this._root.group().id("paints"),
        roomtexts: this._root.group().id("roominfos")
    }, this._bbox = void 0
}
}, {

key: "layoutScale",
value: function() {

    return this._layoutScale
}
}, {

key: "context",
value: function() {

    return this._context
}
}, {

key: "getWallsMask",
value: function() {

    return this._wallsMask
}
}, {

key: "root",
value: function() {

    return this._root
}
}, {

key: "pageRoot",
value: function() {

    return this._pageRoot
}
}, {

key: "floorplanOutline",
value: function() {

    return this._floorplanOutline
}
}, {

key: "layers",
value: function() {

    return this._layers
}
}, {

key: "pageSetting",
value: function() {

    return this._pageSetting
}
}, {

key: "geometryInfo",
value: function() {

    return this._geometryInfo
}
}, {

key: "modelBox",
value: function() {

    return this._bbox
}
}, {

key: "updateModelBox",
value: function(e, t, n, a) {

    if (this._bbox) {

        var o = this._bbox.x,
        i = o + this._bbox.width,
        r = this._bbox.y,
        l = r + this._bbox.height,
        s = e + n,
        c = t + a;
        o = Math.min(e, o), r = Math.min(t, r), i = Math.max(i, s), l = Math.max(l, c), this._bbox.x = o, this._bbox.y = r, this._bbox.width = i - o, this._bbox.height = l - r
    } else this._bbox = {

    x: e,
    y: t,
    width: n,
    height: a
}
}
}])
}(),
b = t.SvgContext = function(e) {

    function t(e, n) {

        var a;
        (0, c.default)(this, t),
        (a = y(this, t))._setting = void 0,
        a._withPaint = void 0,
        a._frameRoot = void 0,
        a._materialRoot = void 0,
        a._materialTableWidth = void 0,
        a._position = void 0,
        a._materialTitle = void 0,
        a._setting = e,
        a._pageSetting = (0, h.getExportSetting)(e.thumbnail2D ? h.ENUM_EXPORT_TYPE.Thumbnail2DPage : h.ENUM_EXPORT_TYPE.FullPage),
        n  &&  m.Util.deepAssign(a._pageSetting, n),
        a._withPaint = e.withPaint;
        var o = a._pageSetting.fullWidth,
        i = a._pageSetting.fullHeight;
        e.clearDoc  &&  (document.documentElement.innerHTML = ""),
        a._context = SVG(document.documentElement).viewbox(0, 0, o, i),
        a._context.size(o, i),
        a._pageRoot = a._context.group().id("pageRoot");
        var r = a._pageSetting.backgroundColor  ||  "white";
        return a._pageRoot.rect(o, i).id("background").fill(r),
        a._frameRoot = a._pageRoot.group().id("frame"),
        a._root = a._pageRoot.group().id("floorplan"),
        a._materialRoot = a._pageRoot.group().id("material"),
        a._materialTableWidth = 0,
        a._position = void 0,
        a._initLayers(),
        a
    }
return (0, s.default)(t, e),
(0, d.default)(t, [{

        key: "_setupMaterialTable",
        value: function() {

            var e = this,
            t = u.default.get().getBom(),
            n = 400,
            a = {

                x: 0,
                y: 0
            };
        t.forEach((function(t) {

            void 0   == =  t.color ? e._materialRoot.image(u.default.get().getBrickTexture(t.imageUrl)).size(n, n).move(a.x, a.y) : e._materialRoot.rect(n, n).attr({

                fill: "#".concat(f.HSCore.Material.Util.convertColorToString(t.color)),
                stroke: "none"
            }).move(a.x, a.y), a.y = a.y + n + 15;
        for (var o = "", i = Math.ceil(n / 47) + 3, r = 0, l = 0; l < t.name.length; l  +=  i) {

            r++;
            var s = l + i > t.name.length ? t.name.length : l + i;
            o  +=  t.name.slice(l, s) + "\n"
        }
    if (o = o.slice(0, o.length - 1), e._materialRoot.text(o).font({

        size: 47,
        anchor: "start"
    }).move(a.x, a.y), a.y = a.y + 62 * r, void 0   == =  t.color) {

    var c = (1e3 * t.size.x).toFixed(0).toString() + "X" + (1e3 * t.size.y).toFixed(0).toString();
    t.count  &&  (c  +=  "(" + Math.ceil(t.count).toString() + t.unit + ")"), e._materialRoot.text(c).font({

        size: 47,
        anchor: "start"
    }).move(a.x, a.y), a.y = a.y + 47 + 15
}
}));
var o = this._materialRoot.bbox(),
i = o.x,
r = o.y,
l = o.width,
s = o.height,
c = this._pageSetting.fullHeight,
d = this._pageSetting.frameSpan,
p = (c - d.top - d.bottom - 1.5 * this._pageSetting.materialTitleHeight) / s,
g = Math.min(1, p);
if (g  !=  1 / 0) {

    this._materialTableWidth = l * g + 400;
    var h = -i * g + d.left,
    m = -r * g + d.top + 1.5 * this._pageSetting.materialTitleHeight;
    this._materialRoot.scale(g).translate(h, m), this._materialTitle = this._pageRoot.group().id("materialtitle"), this._materialTitle.text("材质表").font({

        size: this._pageSetting.materialTitleHeight,
        anchor: "start"
    }).move(-i * g + d.left, d.top)
}
}
}, {

key: "_setupFrame",
value: function() {

    this._context.defs().svg(u.default.FrameSvg.defs);
    var e = this._frameRoot.svg(u.default.FrameSvg.data),
    t = this._pageSetting.fullWidth,
    n = this._pageSetting.fullHeight,
    a = e.bbox(),
    o = t / (a.width + 2),
    i = n / (a.height + 2);
    e.scale(o, i, 0, 0), e.translate(o - a.x * o, i - a.y * i);
    var r = HSApp.App.getApp().designMetadata.get("designName"),
    l = new Date;
    e.text(r).font({

        size: u.default.FrameSvg.designNameFont,
        anchor: "start"
    }).move(u.default.FrameSvg.designName.x, u.default.FrameSvg.designName.y), e.text(l.getFullYear().toString() + "-" + (l.getMonth() + 1).toString() + "-" + l.getDate().toString()).font({

    size: u.default.FrameSvg.desingnDateFont,
    anchor: "start"
}).move(u.default.FrameSvg.designDate.x, u.default.FrameSvg.designDate.y)
}
}, {

key: "setupPage",
value: function() {

    var e;
    this._setting.withPaint  &&  (this._setupFrame(), this._setupMaterialTable()), this._bbox  ||  (this._bbox = {
    });
var t = this._geometryInfo.wallsBound;
this._bbox.x = t.left, this._bbox.y = t.bottom, this._bbox.width = t.width, this._bbox.height = t.height;
var n = this._pageSetting.fullWidth - this._materialTableWidth,
a = this._pageSetting.fullHeight,
o = this._setting.withPaint ? this._pageSetting.frameSpan : this._pageSetting.floorplanSpan,
i = 0;
if (this._pageSetting.dimension  &&  (null   == =  (e = this._pageSetting.dimension)  ||  void 0   == =  e  ||  !e.isIgnoreDimensionOffset)) {

    var r = this._pageSetting.dimension,
    l = r.offsetBase,
    s = r.showLevels,
    c = r.levelSpan;
    i = l + (s.second ? c : 0)
}
var d = n - o.left - o.right - 2 * i,
u = a - o.top - o.bottom - 2 * i,
p = this._bbox.x + this._bbox.width / 2,
g = this._bbox.y + this._bbox.height / 2,
f = Math.min(d / this._bbox.width, u / this._bbox.height);
if (f  !=  1 / 0) {

    var h = -p * f + (o.left + i + d / 2 + this._materialTableWidth),
    m = g * f + (o.top + i + u / 2);
    this._root.scale(f).translate(h, m)
}
this._layoutScale = f;
var y = p - n / 2 / f,
_ = g - a / 2 / f,
v = a / f,
C = n / f;
this._position = {

    svg: {

        left: y,
        bottom: _,
        width: C,
        height: v,
        scale: f
    },
wallsbound: {

    bottom: this._bbox.y,
    left: this._bbox.x,
    width: this._bbox.width,
    height: this._bbox.height
}
}, this._wallsMask = this._pageRoot.mask().id("wallsmask");
var b = this._pageRoot.rect(t.width, t.height).move(t.left, -t.bottom - t.height).id("maskBackground").fill("white");
this._wallsMask.add(b)
}
}, {

key: "getPositionInfo",
value: function() {

    return this._position
}
}])
}(C),
S = (t.SvgPaveContext = function(e) {

    function t() {

        return (0, c.default)(this, t), y(this, t, arguments)
    }
return (0, s.default)(t, e), (0, d.default)(t, [{

        key: "_setupFrame",
        value: function() {
        }
}, {

key: "_setupMaterialTable",
value: function() {
}
}])
}(b), t.SvgRawContext = function(e) {

function t() {

    var e, n = arguments.length > 0  &&  void 0  ! ==   arguments[0] ? arguments[0] : (0, h.getExportSetting)(h.ENUM_EXPORT_TYPE.Thumbnail2DPage),
    a = arguments.length > 1 ? arguments[1] : void 0;
    return (0, c.default)(this, t), (e = y(this, t))._pageSetting = n, a.clearDoc  &&  (document.documentElement.innerHTML = ""), e._context = SVG(document.documentElement), e._pageRoot = e._context.group().id("pageRoot"), e._root = e._pageRoot.group().id("floorplan"), e._initLayers(), e._layoutScale = 1, e
}
return (0, s.default)(t, e), (0, d.default)(t, [{

        key: "setupPage",
        value: function() {

            var e = this.pageSetting(),
            t = this._root.bbox(),
            n = e.fullWidth - e.floorplanSpan.left - e.floorplanSpan.right,
            a = e.fullHeight - e.floorplanSpan.top - e.floorplanSpan.bottom,
            o = t.width / n,
            i = t.height / a,
            r = Math.max(o, i),
            l = r * e.fullWidth,
            s = r * e.fullHeight,
            c = (l - t.w) / 2,
            d = (s - t.h) / 2,
            u = t.x - c,
            p = t.y - d;
            this._context.viewbox(u, p, l, s)
        }
}])
}(C), {

black: {

    backgroundColor: "#FFFFFF",
    room: {

        fontColor: "#444444",
        fontOutlineColor: "#444444",
        drawGroundImg: !1
    },
wall: {

    normalColor: "#444444"
},
door: {

    lineColor: "#444444"
},
window: {

    lineColor: "#444444",
    strokeColor: "#FFFFFF",
    glassColor: "#FFFFFF",
    glassStrokeColor: "#000000",
    wallColor: "#444444"
},
entry: {

    lineColor: "#444444"
}
},
white: {

    backgroundColor: "#444444",
    room: {

        fontColor: "#FFFFFF",
        fontOutlineColor: "#F4F4F4",
        drawGroundImg: !1
    },
wall: {

    normalColor: "#FFFFFF"
},
door: {

    lineColor: "#FFFFFF"
},
window: {

    lineColor: "#FFFFFF",
    strokeColor: "#444444",
    glassColor: "#444444",
    glassStrokeColor: "#FFFFFF",
    wallColor: "#FFFFFF"
},
entry: {

    lineColor: "#FFFFFF"
}
},
color: {

    backgroundColor: "#444444",
    room: {

        fontColor: "#444444",
        fontOutlineColor: "#F4F4F4",
        drawGroundImg: !0
    },
wall: {

    normalColor: "#7A7A7A"
},
door: {

    lineColor: "#444444"
},
window: {

    lineColor: "#444444",
    strokeColor: "#FFFFFF",
    glassColor: "#FFFFFF",
    glassStrokeColor: "#000000",
    wallColor: "#7a7a7a"
},
entry: {

    lineColor: "#444444"
}
}
}),
w = t.SvgMinimapContext = function(e) {

    function t(e, n, a) {

        var o;
        (0, c.default)(this, t),
        (o = y(this, t))._pageSetting = n;
        var i = S[a.style];
        i  &&  m.Util.deepAssign(o._pageSetting, i),
        a.clearDoc  &&  (document.documentElement.innerHTML = ""),
        o._context = SVG(document.documentElement),
        o._pageRoot = o._context.group().id("pageRoot"),
        o._root = o._pageRoot.group().id("floorplan"),
        o._initLayers(),
        o._layoutScale = 1,
        o._initModelBox(e),
        o._wallsMask = o._pageRoot.mask().id("wallsmask");
        var r = o.getViewBox(),
        l = o._pageRoot.rect().id("background").attr(r).fill("white");
        return o._wallsMask.add(l),
        o
    }
return (0, s.default)(t, e),
(0, d.default)(t, [{

        key: "_initModelBox",
        value: function(e) {

            var t = this,
            n = e.floorplan,
            a = [];
            n.forEachWall((function(t) {

                var n = e.geometryManager.getGeometry(t),
                o = n.geometry;
                if (o)
                if (f.HSCore.Util.Wall.isArcWall(t)) {

                    var i = o.map((function(e) {

                        return e.clone()
                    }));
                i[n.indices[0]].arcInfo = o[n.indices[0]].arcInfo, i[n.indices[2]].arcInfo = o[n.indices[2]].arcInfo, a.push({

                    entity: t,
                    geometry: i
                })
        } else a.push({

        entity: t,
        geometry: o
    })
})), a.forEach((function(e) {

var n = f.HSCore.Util.Geometry.getPoints(e.geometry, !0).map((function(e) {

    return {

        X: Math.round(100 * e.x),
        Y: -Math.round(100 * e.y)
    }
})),
a = ClipperLib.JS.BoundsOfPath(n);
t.updateModelBox(a.left, a.top, a.right - a.left, a.bottom - a.top)
})), this._expandModelBox(150), this._bbox  ||  (this._bbox = {

x: 0,
y: 0,
width: 1,
height: 1
})
}
}, {

key: "_expandModelBox",
value: function(e) {

    this._bbox  &&  (this._bbox.x  -=  e, this._bbox.y  -=  e, this._bbox.width  +=  2 * e, this._bbox.height  +=  2 * e)
}
}, {

key: "getUnitPerPixel",
value: function() {

    var e = this.pageSetting(),
    t = this.modelBox(),
    n = e.fullWidth - e.floorplanSpan.left - e.floorplanSpan.right,
    a = e.fullHeight - e.floorplanSpan.top - e.floorplanSpan.bottom,
    o = t.width / n,
    i = t.height / a;
    return Math.max(o, i)
}
}, {

key: "getViewBox",
value: function() {

    var e = this.getUnitPerPixel(),
    t = this.pageSetting(),
    n = this.modelBox(),
    a = e * t.fullWidth,
    o = e * t.fullHeight,
    i = (a - n.width) / 2,
    r = (o - n.height) / 2;
    return {

        x: n.x - i,
        y: n.y - r,
        width: a,
        height: o
    }
}
}, {

key: "getWallModelWidth",
value: function(e) {

    var n = this.pageSetting(),
    a = !!e  &&  t.isInnerWall(e) ? n.wall.innerWidth : n.wall.outerWidth;
    return this.getUnitPerPixel() * a
}
}, {

key: "setupPage",
value: function() {

    var e = this.getViewBox();
    this._context.viewbox(e.x, e.y, e.width, e.height)
}
}], [{

key: "isInnerWall",
value: function(e) {

    return e.coedge  &&  e.coedge.partner
}
}])
}(C);
t.SvgOutline = function(e) {

    function t(e, n) {

        var a;
        return (0, c.default)(this, t),
        (a = y(this, t, [e, n]))._wallStructurePaths = void 0,
        a._node = void 0,
        a._wallStructurePaths = null,
        a._node = a._ctx.layers().outline,
        a
    }
return (0, s.default)(t, e),
(0, d.default)(t, [{

        key: "export",
        value: function() {

            var e = this;
            return this.build(), this.initialized().then((function() {

                e.draw()
            }))
    }
}, {

key: "exportM",
value: function() {

    var e = this._ctx.pageSetting(),
    t = this._ctx.layers().outline,
    n = this._app.floorplan.scene.activeLayer,
    a = this.unitScale(),
    o = this._ctx.getUnitPerPixel(),
    i = this._ctx.getWallsMask(),
    r = new Set;

    function l(e, t) {

        if (f.HSCore.Util.Wall.isArcWall(e)) {

            var n = e instanceof f.HSCore.Model.NCustomizedStructure ? e.geometry : function(e, t) {

                var n = e;
                if (!GeLib.MathUtils.smallerOrEqual(t, 0)) {

                    var a = GeLib.VectorUtils.toTHREEVector3(n.from),
                    o = GeLib.VectorUtils.toTHREEVector3(n.to);
                    if (!GeLib.VectorUtils.isPointEqual(a, o)) {

                        var i = f.HSCore.Util.Wall.toArcCurve(n);
                        if (i) {

                            var r = i.getTangent(0);
                            r = new THREE.Vector3(r.x, r.y, 0);
                            var l = i.getTangent(1);
                            l = new THREE.Vector3(l.x, l.y, 0);
                            var s = GeLib.VectorUtils.getPerpendicularVector(r),
                            c = GeLib.VectorUtils.getPerpendicularVector(l);
                            s.multiplyScalar(t / 2), c.multiplyScalar(t / 2);
                            var d = a.clone().add(s),
                            u = o.clone().add(c),
                            p = o.clone().sub(c),
                            g = a.clone().sub(s);
                            d.arcInfo = {

                                center: n.center.clone(),
                                radius: f.HSCore.Util.Wall.getArcWallSideRadius(n, !0),
                                clockwise: e.from   == =  n.from ? n.clockwise : !n.clockwise
                            }, u.arcInfo = d.arcInfo, p.arcInfo = {

                            center: n.center.clone(),
                            radius: f.HSCore.Util.Wall.getArcWallSideRadius(n, !1),
                            clockwise: e.from   == =  n.from ? !n.clockwise : n.clockwise
                        }, g.arcInfo = p.arcInfo;
                    var h = [d, u, p, g];
                    return e.from  ! ==   n.from  &&  (h = [p, g, d, u]), h
                }
        }
}
}(e, t);
return function(e, t) {

    var n = "";
    n  +=  "M" + e[0].x * t + ", " + -e[0].y * t;
    for (var a = 1, o = e.length; a  <=  o; a++) {

        var i = e[a - 1],
        r = e[a % o];
        if (i.arcInfo  &&  r.arcInfo  &&  GeLib.MathUtils.nearlyEqual(i.arcInfo.radius, r.arcInfo.radius)) {

            var l = i.arcInfo;
            n  +=  HSApp.Util.Wall.toSvgArc(i, r, l.center, l.radius, l.clockwise, t).slice(3).join(" ")
        } else n  +=  "L" + r.x * t + ", " + -r.y * t
}
return n + "Z"
}(n, a)
}
var o = e instanceof f.HSCore.Model.NCustomizedStructure ? e.geometry : function(e, t) {

    if (!GeLib.MathUtils.smallerOrEqual(t, 0)) {

        var n = e.direction;
        if (n) {

            if (assert(!isNaN(n.x)), !isNaN(n.x)) {

                var a = GeLib.VectorUtils.toTHREEVector3(e.from),
                o = GeLib.VectorUtils.toTHREEVector3(e.to);
                if (!GeLib.VectorUtils.isPointEqual(a, o)) {

                    var i = f.HSCore.Util.Wall.getWallDirection(e, 0),
                    r = GeLib.VectorUtils.getPerpendicularVector(i);
                    r.multiplyScalar(t / 2), i.multiplyScalar(t / 2);
                    var l = a.clone().sub(i).add(r),
                    s = o.clone().add(i).add(r),
                    c = a.clone().sub(i).sub(r);
                    return [l, s, o.clone().add(i).sub(r), c]
                }
        }
} else assert(!1, "We got unwanted wall, please check!!")
}
}(e, t);
return o ? "M" + o.map((function(e) {

    return "".concat((e.x * a).toFixed(1), ", ").concat((-e.y * a).toFixed(1))
})).join("L") : void 0
}
n.forEachWall((function(e) {

    r.add(e)
})), n.forEachStructure((function(e) {

r.add(e)
})), r.forEach((function(n) {

if (f.HSCore.Util.Wall.isArcWall(n)) {

    var r = w.isInnerWall(n) ? e.wall.innerWidth : e.wall.outerWidth,
    s = {

        stroke: e.wall.normalColor,
        "stroke-width": r,
        "vector-effect": "non-scaling-stroke",
        "stroke-linecap": f.HSCore.Util.Wall.isArcWall(n) ? "round" : "square",
        fill: "none"
    },
c = t.group().id("wall_".concat(n.ID)),
d = function(e) {

    if (f.HSCore.Util.Wall.isArcWall(e)) {

        var t = GeLib.VectorUtils.toTHREEVector3(e.from),
        n = GeLib.VectorUtils.toTHREEVector3(e.to),
        o = new THREE.Vector3(e.cx, e.cy, 0);
        return HSApp.Util.Wall.toSvgArc(t, n, o, e.radius, e.clockwise, a).join(" ")
    }
return "M" + [e.from, e.to].map((function(e) {

    return "".concat((e.x * a).toFixed(1), ", ").concat((-e.y * a).toFixed(1))
})).join("L")
}(n);
c.path(d).attr(s).maskWith(i)
} else {

var u = w.isInnerWall(n) ? e.wall.innerWidth : e.wall.outerWidth;
u  *=  o / a;
var p = {

    stroke: "none",
    fill: e.wall.normalColor
},
g = t.group().id("wall_".concat(n.ID)),
h = l(n, u);
h  &&  g.path(h).attr(p).maskWith(i)
}
}))
}
}, {

key: "filterWalls",
value: function(e) {

    var t = this;
    this._app.floorplan.scene.activeLayer.forEachWall((function(n) {

        var a = t._app.geometryManager.getGeometry(n),
        o = a.geometry;
        if (o)
        if (f.HSCore.Util.Wall.isArcWall(n)) {

            var i = o.map((function(e) {

                return e.clone()
            }));
        i[a.indices[0]].arcInfo = o[a.indices[0]].arcInfo, i[a.indices[2]].arcInfo = o[a.indices[2]].arcInfo, e.push({

            entity: n,
            geometry: i,
            path: {

                outer: n.crossPath,
                holes: []
            }
    })
} else e.push({

entity: n,
geometry: o,
path: {

    outer: n.crossPath,
    holes: []
}
})
}))
}
}, {

key: "filterStructures",
value: function(e) {

    this._app.floorplan.scene.activeLayer.forEachStructure((function(t) {

        if (t.isWallPart()) {

            var n = t.profile,
            a = new HSMath.Loop(n).toPath();
            a  &&  e.push({

                entity: t,
                geometry: a,
                path: {

                    outer: t.profile,
                    holes: []
                }
        })
}
}))
}
}, {

key: "build",
value: function() {

    var e = this,
    t = [],
    n = [];
    this.filterWalls(t), this.filterStructures(n);
    var a = t.map((function(e) {

        return e.path
    })),
o = n.map((function(e) {

    return e.path
})),
r = [].concat((0, i.default)(a), (0, i.default)(o));
if (!(r.length < 1  ||  (this._wallStructurePaths = this._union(r), this._wallStructurePaths.length  <=  0))) {

    var l, s, c, d, u = this._wallStructurePaths.map((function(t) {

        return t.map((function(t) {

            return t.discrete().map((function(t) {

                return e._scale(t)
            }))
    }))
})).flat().flat(),
g = this.precision() / this.unitScale(),
h = [];
u.forEach((function(e) {

    h.push({

        x: e.X / g,
        y: e.Y / g
    })
})), this._wallStructurePaths.forEach((function(t) {

return t.map((function(t) {

    return t.discrete().map((function(t) {

        return e._scale(t)
    })).forEach((function(e) {

    l = null  ==  l ? e.X : Math.max(e.X, l), s = null  ==  s ? e.X : Math.min(e.X, s), c = null  ==  c ? e.Y : Math.max(e.Y, c), d = null  ==  d ? e.Y : Math.min(e.Y, d)
}))
}))
}));
var m = {

    left: s  /=  g,
    bottom: -(c  /=  g),
    width: (l  /=  g) - s,
    height: c - (d  /=  g)
},
y = new p.default(this._app.floorplan);
y.eval();
var _ = new f.HSCore.Util.BrepBound(m.left / this.unitScale(), m.bottom / this.unitScale(), m.width / this.unitScale(), m.height / this.unitScale()),
v = {

    innerPaths: y.innerPaths,
    outerPaths: y.outerPaths,
    innerBound: y.innerBound,
    outerBound: _,
    wallsBound: m
};
this._ctx.init(v, h), this._ctx.setupPage()
}
}
}, {

key: "_union",
value: function(e) {

    return HSPaveSDK.ClipperService.ins.clip(e, [], HSPaveSDK.ClipMode.Union).map((function(e) {

        return e.outer
    }))
}
}, {

key: "draw",
value: function() {

    var e = this;
    if (this._wallStructurePaths) {

        var t = this._ctx.pageSetting();
        this._wallStructurePaths.forEach((function(n) {

            var a = e.loop2SVG(n);
            e._node.path(a).fill(t.wall.normalColor).stroke({

                width: t.room.edgeWidth,
                color: t.room.edgeColor
            })
    }))
}
}
}, {

key: "loop2SVG",
value: function(e) {

    for (var t = "", n = 0; n < e.length; n++) t  +=  this.curve2SVG(e[n], 0   == =  n);
    return t  +=  "Z"
}
}, {

key: "curve2SVG",
value: function(e, t) {

    var n = "",
    a = this.unitScale();
    if (t) {

        var o = e.getStartPt();
        n  +=  "M".concat(o.x.toFixed(2) * a, ", ").concat(-o.y.toFixed(2) * a)
    }
var i = e.getEndPt();
if (e instanceof g.Line2d) n  +=  " L".concat(i.x.toFixed(2) * a, ", ").concat(-i.y.toFixed(2) * a);
else if (e instanceof g.Arc2d) {

    var r = e.getRadius(),
    l = e.isCCW();
    n  +=  " A".concat(r * a, ", ").concat(r * a, ", ", 0, ", ").concat(e.getRange().getLength() > Math.PI ? 1 : 0, ", ").concat(l ? 0 : 1, ", ").concat(i.x.toFixed(2) * a, ", ").concat(-i.y.toFixed(2) * a)
}
return n
}
}, {

key: "_scale",
value: function(e) {

    var t = this.precision();
    return {

        X: Math.round(e.x * t),
        Y: -Math.round(e.y * t)
    }
}
}])
}(v)
}
