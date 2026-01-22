/**
 * Module: TriangleGizmo
 * Original ID: 738335
 * Exports: TriangleGizmo
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.TriangleGizmo = void 0;
var r = a(n(684190)),
o = a(n(999944)),
i = a(n(126007)),
s = a(n(474653)),
l = a(n(713688)),
u = a(n(690294)),
c = n(815362),
d = n(518193),
p = n(635589);

function f(e, t, n) {

    return t = (0, s.default)(t),
    (0, i.default)(e, g() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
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

function h(e, t, n, a) {

    var r = (0, l.default)((0, s.default)(1 & a ? e.prototype : e), t, n);
    return 2 & a  &&  "function"  ==  typeof r ? function(e) {

        return r.apply(n, e)
    } : r
}
t.TriangleGizmo = function(e) {

    function t(e, n, a) {

        var o;
        return (0, r.default)(this, t),
        (o = f(this, t, [e, n, a]))._eventHooks = void 0,
        o._buttons = void 0,
        o._scale = void 0,
        o._roofPitchTriangleStyle = void 0,
        o._roofPitchCircleStyle = void 0,
        o._selectedIndex = void 0,
        o._buttons = [],
        o._eventHooks = [],
        o._scale = 1 / e.getScaleFactor(),
        o._selectedIndex = 0,
        o.signalHook.listen(e.hscanvas.signalViewBoxChanged, o._onViewBoxChanged).listen(a.roof.signalDirty, o._onRoofDirty),
        o._roofPitchCircleStyle = {

            selected: {

                stroke: "#396EFE",
                fill: "#396EFE",
                opacity: 1
            },
        normal: {

            stroke: "#7E7E7E",
            fill: "#F2F2F2",
            opacity: .7
        },
    hover: {

        stroke: "#7E7E7E",
        fill: "#F2F2F2",
        opacity: .7
    }
},
o._roofPitchTriangleStyle = {

    selected: {

        fill: "#FFFFFF",
        stroke: "#FFFFFF",
        "pointer-events": "none"
    },
normal: {

    fill: "#000000",
    "pointer-events": "none"
},
hover: {

    fill: "#396EFE",
    "pointer-events": "none"
}
},
o
}
return (0, u.default)(t, e),
(0, o.default)(t, [{

        key: "_onViewBoxChanged",
        value: function(e) {

            var t = this;
            if (!e  ||  e.data.scaleChanged) {

                var n = this.context.getScaleFactor();
                this._scale = 1 / n, this._buttons.forEach((function(e) {

                    var n = e[0].cx(),
                    a = e[0].cy();
                    e[0].attr("transform", "translate(".concat(n, ", ").concat(a, ") scale(").concat(t._scale, ") translate(").concat(-n, ", ").concat(-a, ")")), e[1].attr("transform", "translate(".concat(n, ", ").concat(a, ") scale(").concat(t._scale, ") translate(").concat(-n, ", ").concat(-a, ")"))
                }))
        }
}
}, {

key: "_onRoofDirty",
value: function() {

    this._reset(), this.createButtons(), this.bindEventHook(), this._updateStyle(), this.dirtyGraph()
}
}, {

key: "roof",
get: function() {

    return this.entity.roof
}
}, {

key: "onDraw",
value: function() {

    h(t, "onDraw", this, 3)([]), 0  ==  this._buttons.length ? (this.createButtons(), this.bindEventHook(), this._updateStyle()) : this.UpdateButtons()
}
}, {

key: "_reset",
value: function() {

    var e;
    null   == =  (e = this._eventHooks)  ||  void 0   == =  e  ||  e.forEach((function(e) {

        e.dispose()
    })), this._eventHooks = [], this._buttons.forEach((function(e) {

    e[0].remove(), e[1].remove()
})), this._buttons = [], this._selectedIndex = 0
}
}, {

key: "onCleanup",
value: function() {

    this._reset(), h(t, "onCleanup", this, 3)([])
}
}, {

key: "createButtons",
value: function() {

    var e = this,
    t = this.roof,
    n = .001 * (p.HSCore.Util.Roof.getRoofParamNodes(t).find((function(e) {

        return "offset"   == =  e.name
    })).value  ||  0),
a = t.parameters.roomLoop.clone().scale(.001).getAllCurves();
p.HSCore.Util.Roof.getInitialCurves(a).forEach((function(t) {

    e._buttons.push(e.buildBtnSvg(t, n))
}))
}
}, {

key: "UpdateButtons",
value: function() {
}
}, {

key: "bindEventHook",
value: function() {

    var e = this;
    this._buttons.forEach((function(t) {

        var n = new d.HSApp.View.SVG.Events.Hook(t[0], e.roof, e.context);
        e._eventHooks.push(n), n.mouseover((function(t) {

            return e.onHover(!0, t), !0
        })).mouseout((function(t) {

        return e.onHover(!1, t), !0
    })).mousedown((function(t) {

    return e.onMouseDown(t), !0
}))
}))
}
}, {

key: "onHover",
value: function(e, t) {

    var n = t.target  ||  t.srcElement;
    e ? updateMouseTips(ResourceManager.getString("roof_change_start_position"), {

        x: t.clientX,
        y: t.clientY
    }) : updateMouseTips(), this._updateStyle(e  &&  n)
}
}, {

key: "_updateStyle",
value: function(e) {

    var t = this;
    if (this._buttons.forEach((function(e) {

        e[0].attr(t._roofPitchCircleStyle.normal), e[1].attr(t._roofPitchTriangleStyle.normal)
    })), e) {

    var n = this._buttons.findIndex((function(t) {

        return t[0].node  ==  e
    }));
if (n  !=  this._selectedIndex) {

    var a = this._buttons[n];
    a  &&  (a[0].attr(this._roofPitchCircleStyle.hover), a[1].attr(this._roofPitchTriangleStyle.hover))
}
}
var r = this._buttons[this._selectedIndex];
r  &&  (r[0].attr(this._roofPitchCircleStyle.selected), r[1].attr(this._roofPitchTriangleStyle.selected))
}
}, {

key: "onMouseDown",
value: function(e) {

    var t = this.roof.parameters.roomLoop.clone().scale(.001).getAllCurves(),
    n = p.HSCore.Util.Roof.getInitialCurves(t),
    a = e.target  ||  e.srcElement;
    this._selectedIndex = this._buttons.findIndex((function(e) {

        return e[0].node  ==  a
    }));
var r = d.HSApp.App.getApp().cmdManager,
o = r.createCommand(HSFPConstants.CommandType.UpdateRoofDirection, [this.roof, n[this._selectedIndex].clone().scale(1e3)]);
r.execute(o), this._updateStyle()
}
}, {

key: "buildBtnSvg",
value: function(e, t) {

    var n = e.getMidPt(),
    a = e.getDirection().rotate(c.Vector2.readonlyO(), -Math.PI / 2),
    r = .2,
    o = n.added(a.multiplied(t + r)),
    i = this.canvas.modelPointToCanvas([r, r])[0],
    s = this.canvas.modelPointToCanvas(o),
    l = this.context.circle(i).center(s.x, s.y);
    l.attr(this._roofPitchCircleStyle.normal);
    var u = o.added(a.multiplied(.26 * -.2)),
    d = u.added(a.rotated(c.Vector2.readonlyO(), -Math.PI / 4).multiply(.1)),
    p = u.added(a.rotated(c.Vector2.readonlyO(), Math.PI / 4).multiply(.1)),
    f = this.context.path(this._buildTrianglePaths(u, d, p));
    return f.attr(this._roofPitchTriangleStyle.normal), l.attr("transform", "translate(".concat(s.x, ", ").concat(s.y, ") scale(").concat(this._scale, ") translate(").concat(-s.x, ", ").concat(-s.y, ")")), f.attr("transform", "translate(".concat(s.x, ", ").concat(s.y, ") scale(").concat(this._scale, ") translate(").concat(-s.x, ", ").concat(-s.y, ")")), [l, f]
}
}, {

key: "_buildTrianglePaths",
value: function(e, t, n) {

    var a = this.canvas.modelPointToCanvas(e),
    r = this.canvas.modelPointToCanvas(t),
    o = this.canvas.modelPointToCanvas(n);
    return "M ".concat(a.x, " ").concat(a.y, " L ").concat(r.x, " ").concat(r.y, " L ").concat(o.x, " ").concat(o.y, " Z")
}
}])
}(d.HSApp.View.SVG.Gizmo)
}
