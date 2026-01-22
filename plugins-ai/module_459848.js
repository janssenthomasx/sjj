/**
 * Module: module_459848
 * Original ID: 459848
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = a(n(684190)),
i = a(n(999944)),
r = a(n(126007)),
l = a(n(474653)),
s = a(n(713688)),
c = a(n(690294)),
u = n(518193),
p = n(24454);

function d(e, t, n) {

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

function f(e, t, n, a) {

    var o = (0, s.default)((0, l.default)(1 & a ? e.prototype : e), t, n);
    return 2 & a  &&  "function"  ==  typeof o ? function(e) {

        return o.apply(n, e)
    } : o
}
t.default = function(e) {

    function t(e, n, a) {

        var i;
        return (0, o.default)(this, t),
        (i = d(this, t, [e, n, a[0]])).entities = a,
        i.context = e,
        i.layer = n,
        i.app = e.application,
        i.cmdMgr = i.app.cmdManager,
        i.element = void 0,
        i._signalHook1 = new HSCore.Util.SignalHook(i),
        i.entities.forEach((function(e) {

            var t = this;
            this._signalHook1.listen(e.signalFieldChanged, (function() {

                t.dirty = !0
            }))
    }), i),
i
}
return (0, c.default)(t, e),
(0, i.default)(t, [{

        key: "onActivate",
        value: function() {

            this._signalHook1.unlistenAll()
        }
}, {

key: "draw",
value: function() {

    var e = this;
    f(t, "draw", this, 3)([]);
    for (var a = new HSCore.Util.BrepBound(1 / 0, 1 / 0, 0, 0), o = 0; o < this.entities.length; o++) a.appendBound(this.entities[o].bound);
    var i = this._BoundtoScreen(a),
    r = (0, p.getContentsSVGAttributes)(this.entities);
    this.element  ||  (this._memberBoundElements = r.map((function(t) {

        return e.context.rect(t.width, t.height).move(t.left, t.top).attr({

            stroke: u.HSApp.View.SVG.Constants.COLOR_CONTENT_STROKE_SELECTED,
            "stroke-width": 2,
            "fill-opacity": 1,
            "pointer-events": "none",
            "vector-effect": "non-scaling-stroke"
        })
})), this.element = [this.context.rect(i.width, i.height).move(i.left, i.top).attr({

    stroke: u.HSApp.View.SVG.Constants.COLOR_CONTENT_STROKE_SELECTED,
    "stroke-width": 2,
    "fill-opacity": 1,
    "vector-effect": "non-scaling-stroke"
})].concat(this._memberBoundElements), this.element.forEach((function(t) {

return e.layer.appendChild(t)
}))), this.element[0].attr({

x: i.left,
y: i.top,
width: i.width,
height: i.height
}), this._memberBoundElements.forEach((function(e, t) {

var a = r[t];
e.attr({

    x: a.left,
    y: a.top,
    width: a.width,
    height: a.height
}), e.attr("transform", (new n.g.SVG.Matrix).rotate(a.rotation, a.left + .5 * a.width, a.top + .5 * a.height))
}))
}
}, {

key: "onCleanup",
value: function() {

    this._signalHook1  &&  (this._signalHook1.dispose(), this._signalHook1 = void 0), this._cleanUpElements(this.element), f(t, "onCleanup", this, 3)([])
}
}, {

key: "_cleanUpElements",
value: function(e) {

    if (e)
    for (var t = this.layer, n = 0; n < e.length; n++) t.removeChild(e[n]), e[n].remove(), e[n] = void 0
}
}, {

key: "_BoundtoScreen",
value: function(e) {

    var t = u.HSApp.View.SVG.Util.ModelPointToCanvas([e.left, e.top + e.height]),
    n = u.HSApp.View.SVG.Util.ModelPointToCanvas([e.left + e.width, e.top]);
    return {

        left: t[0],
        top: t[1],
        width: n[0] - t[0],
        height: n[1] - t[1]
    }
}
}])
}(u.HSApp.View.Base.Gizmo)
}
