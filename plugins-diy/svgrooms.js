/**
 * Module: SvgRooms
 * Original ID: 20015
 * Exports: SvgRooms
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.SvgRooms = void 0;
var o = a(n(416996)),
i = a(n(684190)),
r = a(n(999944)),
l = a(n(126007)),
s = a(n(474653)),
c = a(n(690294)),
d = n(635589),
u = n(518193),
p = n(183542),
g = n(19982),
f = a(n(345532)),
h = n(812962),
m = n(234274);

function y(e, t) {

    var n = "undefined"  !=  typeof Symbol  &&  e[Symbol.iterator]  ||  e["@@iterator"];
    if (!n) {

        if (Array.isArray(e)  ||  (n = function(e, t) {

            if (e) {

                if ("string"  ==  typeof e) return _(e, t);
                var n = {
                }.toString.call(e).slice(8, -1);
            return "Object"   == =  n  &&  e.constructor  &&  (n = e.constructor.name), "Map"   == =  n  ||  "Set"   == =  n ? Array.from(e) : "Arguments"   == =  n  ||  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? _(e, t) : void 0
        }
}(e))  ||  t  &&  e  &&  "number"  ==  typeof e.length) {

n  &&  (e = n);
var a = 0,
o = function() {
};
return {

    s: o,
    n: function() {

        return a  >=  e.length ? {

            done: !0
        } : {

        done: !1,
        value: e[a++]
    }
},
e: function(e) {

    throw e
},
f: o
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

function _(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
    return a
}

function v(e, t, n) {

    return t = (0, s.default)(t),
    (0, l.default)(e, C() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
}

function C() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (C = function() {

    return !!e
})()
}
var b = n(764297),
S = n(719040),
w = (t.SvgRooms = function(e) {

    function t(e, n, a) {

        var o;
        return (0, i.default)(this, t), (o = v(this, t, [e, n]))._rooms = void 0, o._patterns = void 0, o._node = void 0, o._setting = void 0, o._rooms = [], o._patterns = new Map, o._node = n.layers().rooms, o._setting = a, o
    }
return (0, c.default)(t, e), (0, r.default)(t, [{

        key: "build",
        value: function() {

            var e, t = this,
            n = this._app.floorplan.scene.activeLayer,
            a = !0;
            switch (this._setting.lang) {

                case "en_US":
                e = S, "ezhome"   == =  u.HSApp.Config.TENANT  &&  (a = !1);
                break;
                case "zh_CN":
                e = b, "fp"   == =  u.HSApp.Config.TENANT  &&  (a = !1)
            }
        e  ||  (e = "ezhome"   == =  u.HSApp.Config.TENANT ? b : S);
        var o = function(n) {

            var o, i = arguments.length > 1  &&  void 0  ! ==   arguments[1]  &&  arguments[1],
            r = y(n.values());
            try {

                var l = function() {

                    var n = o.value;
                    n.forEach((function(o) {

                        var r = {

                            room: o,
                            floor: t._node.group().id("room_".concat(o.ID)),
                            loadbearing: t._ctx.layers().loadbearings,
                            annotation: t._ctx.layers().roomtexts.group().id("".concat(o.ID)),
                            parent: t,
                            groupRoom: n,
                            isOutDoor: i
                        },
                    l = new w(t._app, t._ctx, r, e, a);
                    l.build(), t._rooms.push(l)
                }))
        };
    for (r.s(); !(o = r.n()).done;) l()
} catch (e) {

r.e(e)
} finally {

r.f()
}
};
if (n.forEachFloorSlab((function(e) {

    var n = e.getFaces("top"),
    a = new Map;
    Object.values(n).forEach((function(e) {

        if (t._ctx._withPaint  ||  e instanceof d.HSCore.Model.Floor) {

            var n = e.material.mixpaint  &&  e.material.mixpaint.faceGroupId;
            n ? a.has(n) ? a.get(n).push(e) : a.set(n, [e]) : a.set(e.id, [e])
        }
})), o(a)
})), n   == =  this._app.floorplan.scene.rootLayer) {

var i = this._app.floorplan.scene.outdoorLayer,
r = new Map;
i.forEachFloorSlab((function(e) {

    var n = e.getFaces("top");
    Object.values(n).forEach((function(e) {

        if (t._ctx._withPaint  ||  e instanceof d.HSCore.Model.Floor) {

            var n = e.material.mixpaint  &&  e.material.mixpaint.faceGroupId;
            n ? r.has(n) ? r.get(n).push(e) : r.set(n, [e]) : r.set(e.id, [e])
        }
}))
})), o(r, !0)
}
}
}, {

key: "draw",
value: function() {

    this._rooms.forEach((function(e) {

        e.draw()
    })), this._ctx._withPaint  &&  this._drawRoomsMixPaint()
}
}, {

key: "drawPattern",
value: function(e) {

    var t = this,
    n = this._patterns.get(e);
    if (n) return n;
    var a = [e.width, e.height].map((function(e) {

        return e / 1e3 * t.unitScale()
    })),
i = (0, o.default)(a, 2),
r = i[0],
l = i[1],
s = this._ctx.context().pattern(r, l, (function(t) {

    t.image(e.url).size(r, l).attr("preserveAspectRatio", "none")
}));
return this._patterns.set(e, s), s
}
}, {

key: "exportM",
value: function() {

    this.build(), this._rooms.forEach((function(e) {

        e.drawM()
    }))
}
}, {

key: "_drawRoomsMixPaint",
value: function() {

    var e = [],
    t = [];
    this._rooms.forEach((function(n) {

        n.isOutDoor ? t.push(n) : e.push(n)
    }));
var n = this._app.floorplan.scene,
a = n.activeLayer,
o = n.outdoorLayer;
t.length  &&  this._drawRoomsFloorsCapture(o), e.length  &&  this._drawRoomsFloorsCapture(a)
}
}, {

key: "_drawRoomsFloorsCapture",
value: function(e) {

    var t = u.HSApp.View.SVG.PixiGroupTypeEnum,
    n = new h.MixPaintCapture(e).getCapture([t.Floor, t.Content]);
    if (n) {

        var a = {

            unitScale: this.unitScale(),
            image: n.capture,
            box2d: n.modelBox,
            svgContext: this._ctx,
            svgNode: this._node
        };
    (new m.SvgCommon).drawImage(a)
}
}
}])
}(p.SvgBase), function(e) {

function t(e, n, a, o) {

    var r, l = !(arguments.length > 4  &&  void 0  ! ==   arguments[4])  ||  arguments[4];
    return (0, i.default)(this, t), (r = v(this, t, [e, n]))._room = void 0, r._floor = void 0, r._loadbearing = void 0, r._annotation = void 0, r._parent = void 0, r._groupRoom = void 0, r._isOutDoor = void 0, r._geometry = void 0, r._bearwalls = void 0, r._svgPaints = void 0, r._resource = void 0, r._useDisplayName = void 0, r._room = a.room, r._floor = a.floor, r._loadbearing = a.loadbearing, r._annotation = a.annotation, r._geometry = null, r._bearwalls = [], r._parent = a.parent, r._svgPaints = void 0, r._groupRoom = a.groupRoom, r._isOutDoor = a.isOutDoor, r._resource = o, r._useDisplayName = l, r
}
return (0, c.default)(t, e), (0, r.default)(t, [{

        key: "room",
        get: function() {

            return this._room
        }
}, {

key: "isOutDoor",
get: function() {

    return this._isOutDoor
}
}, {

key: "geometry",
get: function() {

    return this._geometry
}
}, {

key: "resource",
get: function() {

    return this._resource
}
}, {

key: "getRoomText",
value: function(e) {

    return this._useDisplayName  &&  u.HSApp.Util.Room.getRoomTypeDisplayName(e)  ||  this.resource[e.roomType  ||  "none"]
}
}, {

key: "build",
value: function() {

    var e = this._room.rawGeometry.outer;
    if (e  &&  e.filter  &&  (this._geometry = d.HSCore.Util.Geometry.getPoints(e, !0)), this._bearwalls = [], this._ctx._withPaint) {

        var t = [];
        this._groupRoom.forEach((function(e) {

            t.push(e.rawGeometry.outer)
        })), this._svgPaints = new g.SvgPaints(this._app, this._ctx, this._room, e, t), this._svgPaints.build()
}
}
}, {

key: "_buildSVGString",
value: function(e, t) {

    var n = e.rawGeometry,
    a = n  &&  n.outer;
    if (!a  ||  a.length < 3) return "";
    var o = u.HSApp.View.SVG.Util.buildFloorPathString(a, t);
    if (null  !=  n  &&  n.holes  &&  n.holes.length > 0)
    for (var i = n.holes, r = 0, l = i.length; r < l; r++) {

        var s = i[r];
        o  +=  u.HSApp.View.SVG.Util.buildFloorPathString(s, t)
    }
return o
}
}, {

key: "draw",
value: function() {

    var e = this;
    if (this._room  &&  this._geometry  &&  this._parent  &&  this._loadbearing  &&  this._annotation)
    if (this._geometry.length < 3) assert(!1, "wrong room geometry");
    else {

        var t = this._ctx.pageSetting(),
        n = this._buildSVGString(this._room, this.unitScale()),
        a = this._floor.path(n).stroke({

            width: t.room.edgeWidth,
            color: t.room.edgeColor
        });
    if (this._ctx._withPaint) a.fill("#fff"), this._svgPaints.draw();
    else {

        var o = this._getImage();
        o ? a.fill(this._parent.drawPattern(o)) : a.fill(t.backgroundColor  ||  "#fff")
    }
this._bearwalls.forEach((function(n) {

    var a = e._app.geometryManager.getGeometry(n);
    if (a.geometry) {

        var o = d.HSCore.Util.Geometry.getPoints(a.geometry, !0).map((function(t) {

            return "".concat((t.x * e.unitScale()).toFixed(2), ", ").concat((-t.y * e.unitScale()).toFixed(2))
        })).join(", ");
    e._loadbearing.polygon(o).id("".concat(n.ID)).fill(t.wall.loadBearingColor).stroke({

        width: t.room.edgeWidth,
        color: t.room.edgeColor
    })
}
}));
var i, r = this._geometry.map((function(t) {

    return e._toPath(t)
})),
l = ClipperLib.JS.BoundsOfPath(r),
s = this.getRoomText(this._room),
c = this._ctx.pageSetting(),
u = this._calcArea();
if (u)
if (!s  ||  null  ! ==   (i = t.room)  &&  void 0  ! ==   i  &&  i.isHideRoomName  ||  (this._drawText(this._annotation, l, s, 1, c.room.typeTextSize.size, c.room.typeTextSize.padding), this._drawText(this._annotation, l, s, 0, c.room.typeTextSize.size, c.room.typeTextSize.padding)), c.room.areaVisible) {

    var p = s ? c.room.areaTextSize.paddingSmall : c.room.areaTextSize.paddingBig;
    this._drawText(this._annotation, l, u, 1, c.room.areaTextSize.size, p), this._drawText(this._annotation, l, u, 0, c.room.areaTextSize.size, p)
}
}
}
}, {

key: "drawM",
value: function() {

    var e = this;
    if (this._room  &&  this._geometry  &&  this._parent  &&  this._loadbearing  &&  this._annotation) {

        var t = this._ctx.pageSetting();
        if (t.room.drawGroundImg) {

            var n = this._getImage(),
            a = this._parent.drawPattern(n),
            o = this._geometry.map((function(t) {

                return "".concat((t.x * e.unitScale()).toFixed(2), ", ").concat((-t.y * e.unitScale()).toFixed(2))
            })).join(", ");
        this._floor.polygon(o).fill(a).stroke({

            width: t.room.edgeWidth,
            color: t.room.edgeColor
        })
}
var i = this._geometry.map((function(t) {

    return e._toPath(t)
})),
r = ClipperLib.JS.BoundsOfPath(i),
l = this.getRoomText(this._room),
s = this._ctx.pageSetting();
if (l) {

    var c = this._ctx.getUnitPerPixel(),
    d = s.room.typeTextSize.sizelist.map((function(e) {

        return e * c
    }));
this._drawTextM(this._annotation, r, l, d, 0)
}
}
}
}, {

key: "_drawTextM",
value: function(e, t, n, a, o) {

    if (!(this._geometry.length < 3)) {

        var i = this._ctx.pageSetting(),
        r = this._calcTextPos(),
        l = r.y + o,
        s = e.text((function(e) {

            e.tspan(n)
        }));
    s.style({

        fill: i.room.fontColor
    });
var c = 100 + (t.right - t.left) / 2,
d = "M " + (r.x - c) + ", " + l + " " + (r.x + c) + ", " + l;
s.path(d).attr({

    fill: "none"
}), s.textPath().attr({

startOffset: "50%",
"text-anchor": "middle",
"dominant-baseline": "middle"
});
for (var u = 0; u < a.length; u++) {

    var p = a[u];
    if (s.font({

        size: p,
        family: "'Frutiger Next LT W1G', Calibri, Arial, Helvetica, sans-serif"
    }), s.bbox().width / 2 < c - 100) break
}
}
}
}, {

key: "_calcArea",
value: function() {

    var e = this._geometry.slice(0),
    t = d.HSCore.Util.Geometry.getMassProperties(e),
    n = Math.abs(t[0]),
    a = "in"   == =  u.HSApp.App.getApp().floorplan.displayLengthUnit ? "ft" : "m";
    if (!(n < HSConstants.Constants.MINIMUM_ROOMSIZE)) return u.HSApp.Util.UnitFormater.toAreaDisplayString(n, a, 2, !0)
}
}, {

key: "_calcTextPos",
value: function() {

    var e = d.HSCore.Util.Room.getProperCenterPositionWithHoles(this._room.rawGeometry);
    return this.modelToCanvas(e)
}
}, {

key: "_toPath",
value: function(e) {

    var t = this.unitScale();
    return {

        X: Math.round(e.x * t),
        Y: -Math.round(e.y * t)
    }
}
}, {

key: "_drawText",
value: function(e, t, n, a, o, i) {

    if (!(this._geometry.length < 3)) {

        var r = this._ctx.pageSetting(),
        l = this._calcTextPos(),
        s = l.y + i,
        c = e.text(n);
        c.style({

            fill: r.room.fontColor
        });
    var d = 100 + (t.right - t.left) / 2,
    u = "M " + (l.x - d) + ", " + s + " " + (l.x + d) + ", " + s;
    c.path(u).attr({

        fill: "none"
    }), c.textPath().attr({

    startOffset: "50%",
    "text-anchor": "middle",
    "dominant-baseline": "middle"
}), c.font({

size: o,
family: "'Frutiger Next LT W1G', Calibri, Arial, Helvetica, sans-serif"
});
var p = a ? r.room.textOutlineStrokeWidth : r.room.textStrokeWidth,
g = a ? r.room.fontOutlineColor : r.room.fontColor;
c.stroke({

    width: p,
    color: g
})
}
}
}, {

key: "_getImage",
value: function() {

    var e, t = this,
    n = null   == =  (e = this._ctx.pageSetting().room)  ||  void 0   == =  e ? void 0 : e.style;
    if (n) {

        var a = function() {

            var e = n[t._room.roomType];
            return e  ||  ((e = Object.values(t._room.parents)[0]   == =  t._app.floorplan.scene.outdoorLayer ? n.Outdoors : n.None)  ||  f.default.Constants.m1)
        }();
    return f.default.get().lookup(a)
}
}
}])
}(p.SvgBase))
}
