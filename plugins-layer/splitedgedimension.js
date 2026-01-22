/**
 * Module: SplitEdgeDimension
 * Original ID: 532893
 * Exports: SplitEdgeDimension
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.SplitEdgeDimension = void 0;
var a = i(n(684190)),
r = i(n(999944)),
o = i(n(126007)),
s = i(n(474653)),
l = i(n(713688)),
u = i(n(690294));

function c(e, t, n) {

    return t = (0, s.default)(t),
    (0, o.default)(e, d() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
}

function d() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (d = function() {

    return !!e
})()
}

function p(e, t, n, i) {

    var a = (0, l.default)((0, s.default)(1 & i ? e.prototype : e), t, n);
    return 2 & i  &&  "function"  ==  typeof a ? function(e) {

        return a.apply(n, e)
    } : a
}
var f = HSApp.View.SVG.Gizmo,
h = HSApp.View.SVG.LinearDimensionStateEnum,
g = HSApp.View.Base.DisplayController,
y = n(618106).CmdMoveSplitEdge;

function v(e) {

    if (e) {

        var t = e.getUniqueParent().getUniqueParent(),
        n = 90;
        return t  &&  t instanceof HSCore.Model.Ceiling  &&  (n = 270),
        new HSCore.Util.Math.Vec2(e.to.x - e.from.x, e.to.y - e.from.y).rotate(HSCore.Util.Math.toRadians(n)).normalize()
    }
}
t.SplitEdgeDimension = function(e) {

    function t(e, n, i) {

        var r;
        (0, a.default)(this, t),
        r = c(this, t, [e, n, i, new m(i, e)]);
        var o = y.canMoveEdge(i);
        return r.lengthDimensionLeft = r._createLinearDimension(e, n),
        r.lengthDimensionLeft.updateState(h.editable, o),
        r.lengthDimensionLeft.updateState(h.focus, !0),
        r.lengthDimensionLeft.min = HSConstants.Constants.MIN_WALL_LENGTH,
        r.lengthDimensionLeft.max = HSConstants.Constants.MAX_WALL_LENGTH,
        r.lengthDimensionLeft.signalHook.listen(r.lengthDimensionLeft.valueChangeCommit, r._onLengthLeftValueChangeCommit.bind(r)),
        r.lengthDimensionRight = r._createLinearDimension(e, n),
        r.lengthDimensionRight.updateState(h.editable, o),
        r.lengthDimensionRight.updateState(h.focus, !1),
        r.lengthDimensionRight.min = HSConstants.Constants.MIN_WALL_LENGTH,
        r.lengthDimensionRight.max = HSConstants.Constants.MAX_WALL_LENGTH,
        r.lengthDimensionRight.signalHook.listen(r.lengthDimensionRight.valueChangeCommit, r._onLengthRightValueChangeCommit.bind(r)),
        r.addChildGizmo(r.lengthDimensionLeft),
        r.addChildGizmo(r.lengthDimensionRight),
        r
    }
return (0, u.default)(t, e),
(0, r.default)(t, [{

        key: "_createLinearDimension",
        value: function(e, t) {

            return this.context.hscanvas.gizmoManager.createGizmoByName("LinearDimension", e, t, this.entity, {

                fontSize: 27,
                arrowSize: 20
            })
    }
}, {

key: "canDraw",
value: function() {

    return !0
}
}, {

key: "onActivate",
value: function() {

    this.lengthDimensionLeft.onActivate(), this.lengthDimensionRight.onActivate(), this.update(), p(t, "onActivate", this, 3)([])
}
}, {

key: "onDeactivate",
value: function() {

    this.lengthDimensionLeft  &&  this.lengthDimensionLeft.onDeactivate(), this.lengthDimensionRight  &&  this.lengthDimensionRight.onDeactivate(), this.unlistenAllEvents(), p(t, "onDeactivate", this, 3)([])
}
}, {

key: "onCleanup",
value: function() {

    this.lengthDimensionLeft = void 0, this.lengthDimensionRight = void 0, p(t, "onCleanup", this, 3)([])
}
}, {

key: "_onLengthLeftValueChangeCommit",
value: function(e) {

    HSCore.Util.Math.nearlyEquals(e.data.value, e.data.oldValue)  ||  this.controller.dispatch("valueLeftChanged", this.entity, e)
}
}, {

key: "_onLengthRightValueChangeCommit",
value: function(e) {

    HSCore.Util.Math.nearlyEquals(e.data.value, e.data.oldValue)  ||  this.controller.dispatch("valueRightChanged", this.entity, e)
}
}, {

key: "draw",
value: function() {

    this.canDraw() ? (this._updateDimension(), this.show()) : this.hide(), this.lengthDimensionLeft.draw(), this.lengthDimensionRight.draw(), p(t, "draw", this, 3)([])
}
}, {

key: "update",
value: function() {

    this._updateDimension()
}
}, {

key: "_updateDimension",
value: function() {

    var e = this;
    var t = this.entity;
    if (t) {

        var n = t.coedge;
        if (n) {

            var i = n.partner,
            a = n ? n.getUniqueParent() : void 0,
            r = i ? i.getUniqueParent() : void 0,
            o = a ? a.getUniqueParent() : void 0,
            s = r ? r.getUniqueParent() : void 0,
            l = t.middle,
            u = v(n),
            c = v(i),
            d = g(a, l, u),
            p = g(r, l, c),
            f = function(t, n, i, a, r) {

                if (!n  ||  !i  ||  !t) return a.updateState(h.focus, !1), void a.hide();
                var o = function(e, t) {

                    var n = HSCore.Util.Ceiling.getFaceInnerPath(t),
                    i = {

                        operation: HSCore.Util.Collision.ClipType.inter,
                        closed: !1
                    },
                a = HSCore.Util.Collision.ClipPolygon([e], [n], i);
                return a  &&  a.length > 0 ? a[0] : void 0
            }([n, i], t);
        if (o) {

            HSApp.View.SVG.Util.ModelToScreenFactor(e.context);
            var s = new HSCore.Util.Math.Vec2(i.x - n.x, i.y - n.y);
            s.normalize();
            Math.abs(s.y);
            var l = HSCore.Util.Math.Vec2.rotateAroundPoint(s, {

                x: 0,
                y: 0
            }, -Math.PI / 2),
        u = new HSCore.Util.Math.Vec2(0, 0),
        c = l.clone().scale(0),
        d = -HSCore.Util.Math.getAngleHorizontaleCCW(o[0], o[1]),
        p = HSCore.Util.Math.Vec2.fromCoordinate(o[0]),
        f = HSCore.Util.Math.Vec2.fromCoordinate(o[1]),
        g = HSCore.Util.Math.Vec2.lerp(p, f, .5);
        p.add(u), f.add(u), g.add(u).add(c);
        var y = a;
        y.start = p, y.end = f, y.textPosition = g, y.rotation = d, a.active  ||  a.activate();
        var v = e.controller.canEdit();
        a.updateState(h.editable, v), a.updateState(h.focus, r), a.show()
    }
};
f(o, l, d, this.lengthDimensionLeft, !0), f(s, l, p, this.lengthDimensionRight, !1)
} else this.reset()
} else this.reset();

function g(e, n, i) {

    var a;
    return e ? (e.forEachCoEdge((function(e) {

        if (e.edge  ! ==   t) {

            var r = function(e, t, n, i) {

                var a = new HSCore.Util.Math.Vec2(e.x + t.x, e.y + t.y),
                r = HSCore.Util.Math.raySegmentIntersection(e, a, n, i);
                if (r) return new HSCore.Util.Math.Vec2(r.x, r.y)
            }(n, i, e.from, e.to);
        r  &&  (a  &&  r.distanceToSquared(n) < a.distanceToSquared(n) ? a = r : a  ||  (a = r))
    }
})), a) : a
}
}
}, {

key: "reset",
value: function() {

    this.lengthDimensionLeft.updateState(h.focus, !0), this.lengthDimensionLeft.hide(), this.lengthDimensionLeft.draw(), this.lengthDimensionRight.updateState(h.focus, !1), this.lengthDimensionRight.hide(), this.lengthDimensionRight.draw()
}
}])
}(f);
var m = function(e) {

    function t(e, n) {

        return (0, a.default)(this, t),
        c(this, t, [e, n])
    }
return (0, u.default)(t, e),
(0, r.default)(t, [{

        key: "dispatch",
        value: function(e, t, n) {

            n.data.gizmo  &&  ("valueLeftChanged"   == =  e ? this._moveCoEdgeHandler(t.coedge, n) : "valueRightChanged"   == =  e  &&  this._moveCoEdgeHandler(t.coedge.partner, n))
        }
}, {

key: "canEdit",
value: function() {

    return !this._cmdMgr  ||  !this._cmdMgr.current  ||  "hsw.cmd.layer.CmdMoveSplitEdge"  ! ==   this._cmdMgr.current.type
}
}, {

key: "_moveCoEdgeHandler",
value: function(e, t) {

    var n = t.data.gizmo,
    i = v(e),
    a = e.middle,
    r = -t.data.value + n.getValue(),
    o = i.clone().scale(r),
    s = a.clone().add(o),
    l = {

        entity: e.edge,
        position: a
    },
u = this._cmdMgr.createCommand("hsw.cmd.layer.CmdMoveSplitEdge", [e.edge]);
u.showGizmo = !1, this._cmdMgr.execute(u, l), this._cmdMgr.receive("gizmo.mousedown", {

    position: a
}), this._cmdMgr.receive("gizmo.mousemove", {

offset: o
}), this._cmdMgr.receive("gizmo.mouseup", {

position: s
}), this._cmdMgr.complete()
}
}])
}(g)
}
