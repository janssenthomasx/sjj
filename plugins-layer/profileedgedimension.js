/**
 * Module: ProfileEdgeDimension
 * Original ID: 933764
 * Exports: ProfileEdgeDimension
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ProfileEdgeDimension = void 0;
var a = i(n(684190)),
r = i(n(999944)),
o = i(n(126007)),
s = i(n(474653)),
l = i(n(713688)),
u = i(n(690294)),
c = n(635589),
d = n(800128),
p = n(815362),
f = n(762374);

function h(e, t, n) {

    return t = (0, s.default)(t),
    (0, o.default)(e, g() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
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

function y(e, t, n, i) {

    var a = (0, l.default)((0, s.default)(1 & i ? e.prototype : e), t, n);
    return 2 & i  &&  "function"  ==  typeof a ? function(e) {

        return a.apply(n, e)
    } : a
}
t.ProfileEdgeDimension = function(e) {

    function t(e, n, i) {

        var r;
        (0, a.default)(this, t),
        (r = h(this, t, [e, n, i])).dimension = void 0,
        r.type = "hsw.view.svg.gizmo.ProfileEdgeDimension",
        r.kMinScreenLengthToShowDim = 12.5;
        var o = i.edge.curve.getStartPt(),
        s = i.edge.curve.getEndPt();
        r.dimension = new d.Dimension(e, {

            type: d.InputBoxType.Number
        }, {

        offset: f.dimOffsetLength,
        offsetByScreen: !1
    }),
r.dimension.path = new p.Line2d(o, s),
r.dimension.show();
var l = e.application.appSettings;
return r.defineField("dimensionType", l.dimensionType),
r
}
return (0, u.default)(t, e),
(0, r.default)(t, [{

        key: "onActivate",
        value: function() {

            var e = this;
            this.signalHook.listen(this.entity.signalDirty, (function() {

                e.dirty = !0
            })), this.signalHook.listen(this.entity.signalFlagChanged, (function(t) {

            var n = t.data.flag;
            n  ! ==   c.HSCore.Model.EntityFlagEnum.freezed  &&  n  ! ==   c.HSCore.Model.EntityFlagEnum.hidden  &&  n  ! ==   c.HSCore.Model.WallFlagEnum.dimensionOff  ||  (e.dirty = !0)
        }));
    var n = function(t) {

        e.dirty = !0
    },
i = this.context.application,
a = i.transManager;
this.signalHook.listen(a.signalUndone, n).listen(a.signalRedone, n).listen(i.signalViewActivated, (function(t) {

    t.data.newView   == =  e.canvas ? e.show() : e.hide()
})), y(t, "onActivate", this, 3)([])
}
}, {

key: "onDeactivate",
value: function() {

    this.dimension  &&  this.dimension.dispose(), this.unlistenAllEvents(), y(t, "onDeactivate", this, 3)([])
}
}, {

key: "onCleanup",
value: function() {

    this.dimension = void 0, y(t, "onCleanup", this, 3)([])
}
}, {

key: "canDraw",
value: function() {

    var e = this.entity;
    return !!this.context.application.isActiveView(this.canvas)  &&  (!e.isFlagOn(c.HSCore.Model.EntityFlagEnum.hidden)  &&  (!GeLib.MathUtils.smallerOrEqual(e.length, .05)  &&  !(HSApp.View.SVG.Util.ModelToScreenFactor(this.context) < this.kMinScreenLengthToShowDim)))
}
}, {

key: "draw",
value: function() {

    this.canDraw() ? (this.updateDimension(), this.show()) : this.hide(), y(t, "draw", this, 3)([])
}
}, {

key: "updateDimension",
value: function() {

    var e = this.entity,
    t = HSApp.View.SVG.Util.ModelToScreenFactor(this.context),
    n = c.HSConstants.Constants.DEFAULT_WALL_WIDTH,
    i = 0 / t,
    a = {

        from: GeLib.VectorUtils.toTHREEVector3(e.from),
        to: GeLib.VectorUtils.toTHREEVector3(e.to)
    };
if (a  &&  !GeLib.VectorUtils.isPointEqual(a.from, a.to)) {

    var r = a.from.clone(),
    o = a.to.clone(),
    s = a.from.clone().sub(a.to),
    l = GeLib.VectorUtils.getPerpendicularVector(s);
    GeLib.MathUtils.isZero(l.lengthSq())  ||  l.normalize();
    var u = l.clone().multiplyScalar(n),
    d = l.clone().multiplyScalar(i),
    f = r.clone(),
    h = o.clone(),
    g = h.clone().sub(f).multiplyScalar(.5),
    y = f.clone().add(g);
    f.add(u), h.add(u), y.add(u).add(d), this.dimension.path = new p.Line2d(f, h)
}
}
}])
}(HSApp.View.SVG.Gizmo)
}
