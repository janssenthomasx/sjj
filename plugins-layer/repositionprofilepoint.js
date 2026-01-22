/**
 * Module: RepositionProfilePoint
 * Original ID: 350361
 * Exports: RepositionProfilePoint
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.RepositionProfilePoint = void 0;
var a = i(n(684190)),
r = i(n(999944)),
o = i(n(126007)),
s = i(n(474653)),
l = i(n(713688)),
u = i(n(690294));

function c(e, t) {

    var n = "undefined"  !=  typeof Symbol  &&  e[Symbol.iterator]  ||  e["@@iterator"];
    if (!n) {

        if (Array.isArray(e)  ||  (n = function(e, t) {

            if (e) {

                if ("string"  ==  typeof e) return d(e, t);
                var n = {
                }.toString.call(e).slice(8, -1);
            return "Object"   == =  n  &&  e.constructor  &&  (n = e.constructor.name), "Map"   == =  n  ||  "Set"   == =  n ? Array.from(e) : "Arguments"   == =  n  ||  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? d(e, t) : void 0
        }
}(e))  ||  t  &&  e  &&  "number"  ==  typeof e.length) {

n  &&  (e = n);
var i = 0,
a = function() {
};
return {

    s: a,
    n: function() {

        return i  >=  e.length ? {

            done: !0
        } : {

        done: !1,
        value: e[i++]
    }
},
e: function(e) {

    throw e
},
f: a
}
}
throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
}
var r,
o = !0,
s = !1;
return {

    s: function() {

        n = n.call(e)
    },
n: function() {

    var e = n.next();
    return o = e.done,
    e
},
e: function(e) {

    s = !0,
    r = e
},
f: function() {

    try {

        o  ||  null  ==  n.return  ||  n.return()
    } finally {

    if (s) throw r
}
}
}
}

function d(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var n = 0, i = Array(t); n < t; n++) i[n] = e[n];
    return i
}

function p(e, t, n) {

    return t = (0, s.default)(t),
    (0, o.default)(e, f() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
}

function f() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (f = function() {

    return !!e
})()
}

function h(e, t, n, i) {

    var a = (0, l.default)((0, s.default)(1 & i ? e.prototype : e), t, n);
    return 2 & i  &&  "function"  ==  typeof a ? function(e) {

        return a.apply(n, e)
    } : a
}
var g = HSApp.View.SVG.LinearDimension,
y = HSApp.View.SVG.LinearDimensionStateEnum,
v = (t.RepositionProfilePoint = function(e) {

    function t(e, n, i) {

        var r;
        (0, a.default)(this, t), (r = p(this, t, [e, n, i, new v(i, e)])).type = "hsw.view.svg.gizmo.RepositionProfilePoint", r.kDimensionTextOffset = 0, r.leftDim = new g(e, n, i), r.rightDim = new g(e, n, i), r.leftDim.updateState(y.editable, !0), r.rightDim.updateState(y.editable, !0), r.addChildGizmo(r.leftDim), r.addChildGizmo(r.rightDim), r.defaultActiveDim = r.leftDim;
        var o = e.application.appSettings;
        return r.defineField("dimensionType", o.dimensionType), r.gizmoDirty = !0, r
    }
return (0, u.default)(t, e), (0, r.default)(t, [{

        key: "onActivate",
        value: function() {

            var e = this;
            this.update(), this.signalHook.listen(this.entity.signalDirty, (function() {

                e.update()
            }));
        var n = function() {

            e.update()
        },
    i = this.context.application,
    a = i.transManager,
    r = i.appSettings;
    this.signalHook.listen(a.signalUndone, n).listen(a.signalRedone, n).listen(r.signalValueChanged, this._onSettingChanged), this.childItems.forEach((function(t) {

        e.signalHook.listen(t.valueChangeCommit, e._onValueChangeCommit).listen(t.inputSwitching, e._onInputSwitching)
    }), this), this.signalHook.listen(i.signalViewActivated, (function() {

    e.update()
})), this.setActiveDimension(this.defaultActiveDim), h(t, "onActivate", this, 3)([])
}
}, {

key: "onDeactivate",
value: function() {

    this.unlistenAllEvents(), h(t, "onDeactivate", this, 3)([])
}
}, {

key: "onCleanup",
value: function() {

    this.leftDim = void 0, this.rightDim = void 0, this.defaultActiveDim = void 0, h(t, "onCleanup", this, 3)([])
}
}, {

key: "_getEditableCoedges",
value: function() {

    var e = HSCore.Util.Point.getParentEdges(this.entity),
    t = [];
    if (e.forEach((function(e) {

        e.coedge  &&  (t.push(e.coedge), e.coedge.partner  &&  t.push(e.coedge.partner))
    })), 2   == =  t.length  &&  HSCore.Util.Math.isSameLine(t[0].from, t[0].to, t[1].from, t[1].to)) {

    var n = [],
    i = t[0];
    return HSCore.Util.Math.isSamePoint(i.to, this.entity) ? i.next ? n.push(i, i.next) : n.push(i, t[1]) : i.prev ? n.push(i.prev, i) : n.push(t[1], i), n
}
}
}, {

key: "update",
value: function() {

    this.context  &&  this.context.application.isActiveView(this.canvas) ? (this.show(), this.gizmoDirty = !0, this.dirty = !0) : this.hide()
}
}, {

key: "draw",
value: function() {

    this.gizmoDirty  &&  (this._updateChildGizmo(), this.gizmoDirty = !1), h(t, "draw", this, 3)([])
}
}, {

key: "_updateChildGizmo",
value: function() {

    var e = HSApp.View.SVG.Util.ModelToScreenFactor(this.context),
    t = -HSConstants.Constants.DEFAULT_WALL_WIDTH,
    n = this.kDimensionTextOffset / e,
    i = this._getEditableCoedges();
    if (i) {

        var a = [];
        if (!i.every((function(e) {

            var t = HSCore.Util.Math.Vec2.fromCoordinate(e.from),
            n = HSCore.Util.Math.Vec2.fromCoordinate(e.to);
            return a.push({

                start: t,
                end: n
            }), !0
    }), this)) return;
for (var r = HSCore.Util.Math.Vec2.difference(a[0].end, a[0].start), o = HSCore.Util.Math.Vec2.fromCoordinate({

    x: -r.y,
    y: r.x
}).normalize(), s = o.clone().scale(t), l = o.clone().scale(n), u = i[0].rotation, c = a.reduce((function(e, t) {

return e + HSCore.Util.Math.Vec2.distance(t.end, t.start)
}), 0), d = [this.leftDim, this.rightDim], p = 0, f = d.length; p < f; p++) {

var h = a[p],
g = d[p],
y = HSCore.Util.Math.Vec2.fromCoordinate(h.start),
v = HSCore.Util.Math.Vec2.fromCoordinate(h.end),
m = HSCore.Util.Math.Vec2.lerp(y, v, .5);
y.add(s), v.add(s), m.add(s).add(l), g.start = y, g.end = v, g.textPosition = m, g.rotation = u, g.min = .001, g.max = c;
var S = HSCore.Util.Math.Vec2.difference(v, y);
HSCore.Util.Math.Vec2.dot(r, S) < 0 ? g.inverted = !0 : g.inverted = !1
}
}
}
}, {

key: "setActiveDimension",
value: function(e) {

    if (e.state  ! ==   y.disabled  &&  e  ! ==   this.activeDim) {

        this.activeDim = e;
        var t, n = c(this.childItems);
        try {

            for (n.s(); !(t = n.n()).done;) {

                var i = t.value,
                a = i   == =  this.activeDim;
                i.updateState(y.focus, a)
            }
    } catch (e) {

    n.e(e)
} finally {

n.f()
}
}
}
}, {

key: "_onSettingChanged",
value: function(e) {

    "dimensionType"   == =  e.data.fieldName  &&  (this.dimensionType = e.data.value, this.update())
}
}, {

key: "_onValueChangeCommit",
value: function(e) {

    HSCore.Util.Math.nearlyEquals(e.data.value, e.data.oldValue)  ||  (this.controller.dispatch("valueChanged", this.entity, e), this.update())
}
}, {

key: "_onInputSwitching",
value: function(e) {

    if (this.activeDim) {

        var t = [this.leftDim, this.rightDim],
        n = t.indexOf(this.activeDim);
        if (-1   == =  n) return;
        n = (n + 1) % t.length, this.setActiveDimension(t[n])
    }
}
}])
}(HSApp.View.SVG.Gizmo), function(e) {

function t(e, n) {

    return (0, a.default)(this, t), p(this, t, [e, n])
}
return (0, u.default)(t, e), (0, r.default)(t, [{

        key: "dispatch",
        value: function(e, t, n) {

            n.data.gizmo  &&  this._movePointHandler(e, t, n)
        }
}, {

key: "_movePointHandler",
value: function(e, t, n) {

    var i = this;
    if ("valueChanged"   == =  e) ! function() {

        var e = n.data.gizmo;
        if (e) {

            var a = i.entity,
            r = HSCore.Util.Math.Vec2.difference(e.end, e.start).normalize();
            e.inverted  &&  r.invert(), HSCore.Util.Math.Vec2.distance(a, e.start) < HSCore.Util.Math.Vec2.distance(a, e.end)  &&  r.invert();
            var o = i._cmdMgr.createCommand("hsw.cmd.layer.CmdMoveSlabProfileVertex", [t]);
            o.showGizmo = !1, i._cmdMgr.execute(o);
            var s = n.data.value,
            l = r.clone().scale(s - e.getValue());
            i._cmdMgr.receive("gizmo.mousemove", {

                offset: l
            }), i._cmdMgr.receive("gizmo.mouseup", {

            entity: void 0
        })
}
}()
}
}])
}(HSApp.View.Base.DisplayController))
}
