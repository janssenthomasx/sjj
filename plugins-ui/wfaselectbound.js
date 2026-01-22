/**
 * Module: WFASelectBound
 * Original ID: 51998
 * Exports: WFASelectBound
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.WFASelectBound = void 0;
var o = i(n(684190)),
a = i(n(999944)),
r = i(n(126007)),
s = i(n(474653)),
l = i(n(713688)),
c = i(n(690294)),
u = n(815362),
d = n(518193);

function p(e, t, n) {

    return t = (0, s.default)(t),
    (0, r.default)(e, h() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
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

function f(e, t, n, i) {

    var o = (0, l.default)((0, s.default)(1 & i ? e.prototype : e), t, n);
    return 2 & i  &&  "function"  ==  typeof o ? function(e) {

        return o.apply(n, e)
    } : o
}
t.WFASelectBound = function(e) {

    function t(e, n, i) {

        var a;
        return (0, o.default)(this, t),
        (a = p(this, t, [e, n, i])).element = void 0,
        a.element = void 0,
        a.signalHook.listen(i.signalFieldChanged, (function() {

            a.dirty = !0
        })),
    a
}
return (0, c.default)(t, e),
(0, a.default)(t, [{

        key: "draw",
        value: function() {

            f(t, "draw", this, 3)([]);
            var e = this._getBound(),
            i = this._boundToScreen(e);
            this.element  ||  (this.element = this.context.rect(i.width, i.height).move(i.left, i.top).attr({

                stroke: d.HSApp.View.SVG.Constants.COLOR_CONTENT_STROKE_SELECTED,
                "stroke-width": 2,
                "fill-opacity": 1,
                "pointer-events": "none",
                "vector-effect": "non-scaling-stroke"
            }), this.layer.appendChild(this.element)), this.element.attr({

            x: i.left,
            y: i.top,
            width: i.width,
            height: i.height,
            transform: (new n.g.SVG.Matrix).rotate(e.rotation, i.left + .5 * i.width, i.top + .5 * i.height)
        })
}
}, {

key: "onCleanup",
value: function() {

    this.element  &&  (this.layer.removeChild(this.element), this.element.remove(), this.element = void 0), f(t, "onCleanup", this, 3)([])
}
}, {

key: "_getBound",
value: function() {

    var e = this.entity.xSize,
    t = this.entity.ySize,
    n = this.entity.x - e / 2,
    i = this.entity.y - t / 2,
    o = 0;
    if (this.entity.wallFace) {

        var a = this.entity.wallFace.surfaceObj.getNormal();
        o = 180 * -u.Vector2.Y(-1).angleTo(a) / Math.PI
    }
return {

    left: n,
    top: i,
    width: e,
    height: t,
    rotation: o
}
}
}, {

key: "_boundToScreen",
value: function(e) {

    var t = d.HSApp.View.SVG.Util.ModelPointToCanvas([e.left, e.top + e.height]),
    n = d.HSApp.View.SVG.Util.ModelPointToCanvas([e.left + e.width, e.top]);
    return {

        left: t[0],
        top: t[1],
        width: n[0] - t[0],
        height: n[1] - t[1]
    }
}
}])
}(d.HSApp.View.Base.Gizmo)
}
