/**
 * Module: SvgOpenings
 * Original ID: 165174
 * Exports: SvgOpenings
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.SvgOpenings = void 0;
var o = a(n(684190)),
i = a(n(999944)),
r = a(n(126007)),
l = a(n(474653)),
s = a(n(690294)),
c = n(183542),
d = a(n(345532)),
u = n(157475);

function p(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, g() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function g() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (g = function() {

    return !!e
})()
}
t.SvgOpenings = function(e) {

    function t(e, n) {

        var a;
        return (0, o.default)(this, t),
        (a = p(this, t, [e, n]))._openings = void 0,
        a._node = void 0,
        a._openings = [],
        a._node = n.layers().openings,
        a
    }
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "build",
        value: function() {

            var e = this;
            Object.values(this._app.floorplan.scene.activeLayer.openings).forEach((function(t) {

                if (e.isItemValid(t)  &&  !e._isOpeningHidden(t)) {

                    var n = e._createOpening(t);
                    n  &&  (n.build(), e._openings.push(n))
                }
        })), this._openings.length > 0  &&  d.default.get().buildOpeinings(this._ctx)
}
}, {

key: "draw",
value: function() {

    this._openings.forEach((function(e) {

        e.draw()
    }))
}
}, {

key: "exportM",
value: function() {

    this.build(), this._openings.forEach((function(e) {

        e.drawM()
    }))
}
}, {

key: "_createOpening",
value: function(e) {

    if (e.instanceOf(HSConstants.ModelClass.NgOpening)) {

        var t = "opening";
        return e.instanceOf(HSConstants.ModelClass.NgWindow) ? t = "window" : e.instanceOf(HSConstants.ModelClass.NgHole) ? t = "hole" : e.instanceOf(HSConstants.ModelClass.NgDoor)  &&  (t = "door"), new f(this._app, this._ctx, e, this._node.group().id("".concat(t, "_").concat(e.ID)))
    }
}
}, {

key: "_isOpeningHidden",
value: function(e) {

    var t = this._ctx.pageSetting();
    return !t.door.visible  &&  e instanceof HSCore.Model.Door  ||  !(t.window.visible  ||  !HSApp.Util.Opening.isWindow(e))
}
}])
}(c.SvgBase);
var f = function(e) {

    function t(e, n, a, i) {

        var r;
        return (0, o.default)(this, t),
        (r = p(this, t, [e, n]))._entity = void 0,
        r._node = void 0,
        r._background = void 0,
        r._base = void 0,
        r._swing = void 0,
        r._paints = void 0,
        r._entity = a,
        r._node = i,
        r._background = i.group(),
        r._base = i.group().id("base"),
        r._swing = i.group().id("swing"),
        r._paints = [],
        r
    }
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "draw",
        value: function() {

            if (this._entity  &&  this._node) {

                this._paints.forEach((function(e) {

                    e.draw()
                }));
            var e = this._entity.topView,
            t = "transparent"   == =  this._ctx.pageSetting().backgroundColor;
            if (t) {

                var n = u.Util.loop2SVG(this._entity.bottomProfile, this.unitScale()),
                a = this._node.path(n).id("opening_path_".concat(this._entity.id)).fill("black");
                if (this._ctx.getWallsMask().add(a), !e) return
            }
        e  &&  !this._ctx._withPaint  ||  (e = "HSCore.Model.Hole");
        var o = d.default.get().lookupSvg(e);
        if (!o) {

            var i = e.split("/").pop();
            if ("bay_window"   == =  i  &&  t  &&  (i = "bay_window_transparent"), !(o = d.default.get().lookupSvgByName(i))) return
        }
    var r = o.background ? o.background : "",
    l = o.base ? o.base : "",
    s = o.swing ? o.swing : "";
    this._background.svg(r), this._base.svg(l), this._swing.svg(s);
    var c = this.unitScale(),
    p = HSCore.Model.Opening.SWING_SCALE_TABLE[this._entity.swing];
    this._node.move(this._entity.x * c, -this._entity.y * c), this._node.transform({

        rotation: this._entity.rotation,
        cx: 0,
        cy: 0
    }), this._node.transform({

    scaleX: p.x,
    scaleY: p.y,
    cx: 0,
    cy: 0
});
var g = this._app.floorplan.globalWallWidth;
if (HSCore.Util.Content.isWallNiche(this._entity)) g = this._entity.YSize;
else {

    var f = this._entity.getHost();
    g = f  &&  f.instanceOf(HSConstants.ModelClass.NgWall) ? f.width : this._entity.YSize
}
var h = this._entity.XSize * c / 100,
m = g * c / 20,
y = 10 * (m - h);
this._swing.move(0, y), this._background.transform({

    scaleX: h,
    scaleY: m,
    cx: 0,
    cy: 0
}), this._base.transform({

scaleX: h,
scaleY: m,
cx: 0,
cy: 0
}), this._swing.transform({

scaleX: h,
scaleY: h,
cx: 0,
cy: 0
})
}
}
}, {

key: "build",
value: function() {
}
}, {

key: "drawM",
value: function() {

    if (this._entity  &&  this._node) {

        var e, n, a, o = this._entity,
        i = this._ctx.pageSetting(),
        r = this._ctx.getUnitPerPixel(),
        l = this._ctx.getWallsMask();
        if (o.instanceOf("HSCore.Model.Window") ? (a = d.default.OpeningMobileSvgs.window, e = i.window.lineWidth, n = i.window.lineColor) : o.instanceOf("HSCore.Model.Hole") ? a = d.default.OpeningMobileSvgs.hole : o.instanceOf("HSCore.Model.Door")  &&  (t.isEntryDoor(o) ? (a = d.default.OpeningMobileSvgs.entry, e = i.entry.lineWidth, n = i.entry.lineColor) : (a = d.default.OpeningMobileSvgs.door, e = i.door.lineWidth, n = i.door.lineColor)), a) {

            var s = a.height,
            c = a.width,
            u = this.unitScale(),
            p = HSCore.Model.Opening.SWING_SCALE_TABLE[this._entity.swing];
            this._node.move(this._entity.x * u, -this._entity.y * u), this._node.transform({

                rotation: this._entity.rotation,
                cx: 0,
                cy: 0
            }), this._node.transform({

            scaleX: p.x,
            scaleY: p.y,
            cx: 0,
            cy: 0
        });
    var g = this._ctx.getWallModelWidth() / u,
    f = this._entity.getHost();
    f  &&  f.instanceOf(HSConstants.ModelClass.NgWall)  &&  (g = this._ctx.getWallModelWidth(f) / u);
    var h = this._entity.XSize * u / c,
    m = g * u / s;
    this._base.transform({

        scaleX: h,
        scaleY: m,
        cx: 0,
        cy: 0
    }), this._swing.transform({

    scaleX: h,
    scaleY: h,
    cx: 0,
    cy: 0
}), e  *=  r;
var y = a.base ? a.base(n, e / m) : "",
_ = a.swing ? a.swing(n, e / h) : "";
this._base.svg(y), this._swing.svg(_);
var v = a.background ? a.background("black") : "";
this._background.svg(v), this._background.move(this._entity.x * u, -this._entity.y * u), this._background.transform({

    rotation: this._entity.rotation,
    cx: 0,
    cy: 0
}), this._background.transform({

scaleX: h,
scaleY: 1.5 * m,
cx: 0,
cy: 0
}), l.add(this._background)
}
}
}
}], [{

key: "isEntryDoor",
value: function(e) {

    var t = e.getHost();
    return !(!t  ||  !t.instanceOf(HSConstants.ModelClass.NgWall))  &&  !c.SvgMinimapContext.isInnerWall(t)
}
}])
}(c.SvgBase)
}
