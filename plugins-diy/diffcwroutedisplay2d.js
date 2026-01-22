/**
 * Module: DiffCWRouteDisplay2D
 * Original ID: 606331
 * Exports: DiffCWRouteDisplay2D
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.DiffCWRouteDisplay2D = void 0;
var o = a(n(684190)),
i = a(n(999944)),
r = a(n(126007)),
l = a(n(474653)),
s = a(n(713688)),
c = a(n(690294)),
d = n(815362),
u = n(635589),
p = n(518193),
g = n(82794);

function f(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, h() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function h() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (h = function() {

    return !!e
})()
}

function m(e, t, n, a) {

    var o = (0, s.default)((0, l.default)(1 & a ? e.prototype : e), t, n);
    return 2 & a  &&  "function"  ==  typeof o ? function(e) {

        return o.apply(n, e)
    } : o
}
t.DiffCWRouteDisplay2D = function(e) {

    function t(e, n, a, i, r) {

        var l;
        return (0, o.default)(this, t),
        (l = f(this, t, [e, n, a, i, r  ||  new g.DiffCWRouteController(i, e)]))._element = void 0,
        l._bound = void 0,
        l._arrow = void 0,
        l._eventHooks = void 0,
        l._routeStyle = {

            normal: {

                stroke: "#FFA023",
                "stroke-width": 4,
                "stroke-linecap": "round",
                "pointer-events": "none"
            },
        selected: {

            stroke: "#396EFF",
            "stroke-width": 4,
            "stroke-linecap": "round",
            "pointer-events": "none"
        },
    hover: {

        stroke: "#00F5FF",
        "stroke-width": 4,
        "stroke-linecap": "round",
        "pointer-events": "none"
    }
},
l._boundStyle = {

    stroke: "#FFFFFF",
    "stroke-width": 8,
    "stroke-linecap": "round"
},
l._arrowStyle = {

    normal: {

        stroke: "#FFFFFF",
        "stroke-width": .2,
        fill: "#FFA023"
    },
selected: {

    stroke: "#FFFFFF",
    "stroke-width": .2,
    fill: "#396EFF"
},
hover: {

    stroke: "#FFFFFF",
    "stroke-width": .2,
    fill: "#00F5FF"
}
},
l
}
return (0, c.default)(t, e),
(0, i.default)(t, [{

        key: "init",
        value: function() {

            var e = this.context,
            n = this.entity,
            a = this._getPathPoint(n),
            o = p.HSApp.View.SVG.Util.buildSvgPaths(a, !1);
            this._element = e.path(o), this._bound = e.path(o), this._arrow = this._getArrow(), this._bound.marker("end", this._arrow), this.updateStyle();
            var i = u.HSCore.Util.Layer.getEntityLayer(n);
            this.group.appendChild(this._bound, i.height), this.group.appendChild(this._element, i.height), this.bindCommand(), m(t, "init", this, 3)([])
        }
}, {

key: "onDraw",
value: function() {

    if (this.geometryDirty  ||  this.positionDirty) {

        var e = this.entity,
        t = this._getPathPoint(e),
        n = p.HSApp.View.SVG.Util.buildSvgPaths(t, !1);
        this._element  &&  this._element.attr({

            d: n
        }), this._bound  &&  this._bound.attr({

        d: n
    })
}
this.updateStyle()
}
}, {

key: "onCleanup",
value: function() {

    this._eventHooks  &&  this._eventHooks.forEach((function(e) {

        e.dispose()
    })), this._element  &&  (this.group.removeChild(this._element), this._element.remove(), this._element = null), this._bound  &&  (this.group.removeChild(this._bound), this._bound.remove(), this._bound = null), this._arrow  &&  (this._arrow.remove(), this._arrow = null), this._eventHooks = [], m(t, "onCleanup", this, 3)([])
}
}, {

key: "bindCommand",
value: function() {

    var e = this,
    t = this.context,
    n = this.entity,
    a = new p.HSApp.View.SVG.Events.Hook(this._bound, this.entity, t);
    this._eventHooks = [], this._eventHooks.push(a), a.mouseover((function() {

        t.application.is2DViewActive()  &&  (n.setFlagOn(u.HSCore.Model.WallFlagEnum.hoverOn, !0), e.updateStyle())
    })).mouseout((function() {

    t.application.is2DViewActive()  &&  (n.setFlagOff(u.HSCore.Model.WallFlagEnum.hoverOn, !0), e.updateStyle())
}))
}
}, {

key: "updateStyle",
value: function() {

    var e, t, n = this.entity;
    switch (!0) {

        case n.isFlagOn(u.HSCore.Model.EntityFlagEnum.selected):
        e = this._routeStyle.selected, t = this._arrowStyle.selected;
        break;
        case n.isFlagOn(u.HSCore.Model.WallFlagEnum.hoverOn):
        e = this._routeStyle.hover, t = this._arrowStyle.hover;
        break;
        default:
        e = this._routeStyle.normal, t = this._arrowStyle.normal
    }
this._element.attr(e);
this._arrow.path("M0, 0 L0, 1.5 L1.5, 0.75 z").attr(t), this._bound.attr(this._boundStyle)
}
}, {

key: "_getArrow",
value: function() {

    return this.context.marker(1.5, 1.5).attr({

        refX: 0,
        refY: .75
    })
}
}, {

key: "_getPathPoint",
value: function(e) {

    var t = [];
    return e.path.forEach((function(e) {

        var n = e.getStartPt(),
        a = e.getEndPt(),
        o = n.subtracted(a).normalize();
        u.HSCore.Util.Math.isZero(Math.abs(o.z) - 1)  ||  t.push([new d.Vector2(n), new d.Vector2(a)])
    })), t
}
}, {

key: "updateVisibleStatus",
value: function(e) {

    if (e) return this._element.show(), this._bound.show(), void this._arrow.show();
    this._element.hide(), this._bound.hide(), this._arrow.hide()
}
}])
}(p.HSApp.View.SVG.Base.Display2D)
}
