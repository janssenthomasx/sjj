/**
 * Module: module_190054
 * Original ID: 190054
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = i(n(684190)),
a = i(n(999944)),
r = i(n(126007)),
s = i(n(474653)),
l = i(n(713688)),
c = i(n(690294));

function u(e, t) {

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
o = function() {
};
return {

    s: o,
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
f: o
}
}
throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
}
var a,
r = !0,
s = !1;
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

    s = !0,
    a = e
},
f: function() {

    try {

        r  ||  null  ==  n.return  ||  n.return()
    } finally {

    if (s) throw a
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
var g = HSApp.View.SVG.LinearDimension,
m = HSApp.View.SVG.LinearDimensionStateEnum,
v = (t.default = function(e) {

    function t(e, n, i) {

        var a;
        (0, o.default)(this, t), (a = p(this, t, [e, n, i, new v(i, e)])).type = "hsw.view.svg.gizmo.RepositionPoint", a.kDimensionTextOffset = 0, a.leftDim = new g(e, n, i), a.rightDim = new g(e, n, i), a.leftDim.updateState(m.editable, !0), a.rightDim.updateState(m.editable, !0), a.addChildGizmo(a.leftDim), a.addChildGizmo(a.rightDim), a.defaultActiveDim = a.leftDim;
        var r = e.application.appSettings;
        return a.defineField("dimensionType", r.dimensionType), a.gizmoDirty = !0, a
    }
return (0, c.default)(t, e), (0, a.default)(t, [{

        key: "onActivate",
        value: function() {

            this.update(), this.signalHook.listen(this.entity.signalDirty, (function() {

                this.update()
            }));
        var e = function() {

            this.update()
        },
    n = this.context.application,
    i = n.transManager,
    o = n.appSettings;
    this.signalHook.listen(i.signalUndone, e).listen(i.signalRedone, e).listen(o.signalValueChanged, this._onSettingChanged), this.childItems.forEach((function(e) {

        this.signalHook.listen(e.valueChangeCommit, this._onValueChangeCommit).listen(e.inputSwitching, this._onInputSwitching)
    }), this), this.signalHook.listen(n.signalViewActivated, (function() {

    this.update()
})), this.setActiveDimension(this.defaultActiveDim), f(t, "onActivate", this, 3)([])
}
}, {

key: "onDeactivate",
value: function() {

    this.unlistenAllEvents(), f(t, "onDeactivate", this, 3)([])
}
}, {

key: "onCleanup",
value: function() {

    this.leftDim = void 0, this.rightDim = void 0, this.defaultActiveDim = void 0, f(t, "onCleanup", this, 3)([])
}
}, {

key: "_getEditableWalls",
value: function() {

    var e = HSCore.Util.Point.getParentWalls(this.entity);
    if (2  ==  e.length  &&  HSCore.Util.Math.isSameLine(e[0].from, e[0].to, e[1].from, e[1].to)) {

        var t = [],
        n = e[0];
        return HSCore.Util.Math.isSamePoint(n.to, this.entity) ? n.next ? t.push(n, n.next) : t.push(n, e[1]) : n.prev ? t.push(n.prev, n) : t.push(e[1], n), t
    }
}
}, {

key: "update",
value: function() {

    this.context  &&  (this.context.application.isActiveView(this.canvas) ? (this.show(), this.gizmoDirty = !0, this.dirty = !0) : this.hide())
}
}, {

key: "draw",
value: function() {

    this.gizmoDirty  &&  (this._updateChildGizmo(), this.gizmoDirty = !1), f(t, "draw", this, 3)([])
}
}, {

key: "_updateChildGizmo",
value: function() {

    var e = HSApp.View.SVG.Util.ModelToScreenFactor(this.context),
    t = HSConstants.Constants.DEFAULT_WALL_WIDTH,
    n = this.kDimensionTextOffset / e,
    i = this._getEditableWalls();
    if (i) {

        var o = [],
        a = i.every((function(e) {

            var n, i, a = HSCore.Util.Geometry.getInnerDimension([e]);
            if (!a  ||  HSCore.Util.Math.isSamePoint(a.from, a.to)) return !1;
            switch (this.dimensionType) {

                case HSApp.App.DimensionTypeEnum.inner:
                n = HSCore.Util.Math.Vec2.fromCoordinate(a.from), i = HSCore.Util.Math.Vec2.fromCoordinate(a.to);
                break;
                case HSApp.App.DimensionTypeEnum.center:
                n = HSCore.Util.Math.Vec2.fromCoordinate(e.from), i = HSCore.Util.Math.Vec2.fromCoordinate(e.to), t  +=  e.width / 2;
                break;
                default:
                n = HSCore.Util.Math.Vec2.fromCoordinate(a.from), i = HSCore.Util.Math.Vec2.fromCoordinate(a.to)
            }
        return o.push({

            start: n,
            end: i
        }), !0
}), this);
if (!a) return;
for (var r = HSCore.Util.Math.Vec2.difference(o[0].end, o[0].start), s = HSCore.Util.Math.Vec2.fromCoordinate({

    x: -r.y,
    y: r.x
}).normalize(), l = s.clone().scale(t), c = s.clone().scale(n), u = i[0].rotation, d = o.reduce((function(e, t) {

return e + HSCore.Util.Math.Vec2.distance(t.end, t.start)
}), 0), p = [this.leftDim, this.rightDim], h = 0, f = p.length; h < f; h++) {

var g = o[h],
m = p[h],
v = HSCore.Util.Math.Vec2.fromCoordinate(g.start),
y = HSCore.Util.Math.Vec2.fromCoordinate(g.end),
b = HSCore.Util.Math.Vec2.lerp(v, y, .5);
v.add(l), y.add(l), b.add(l).add(c), m.start = v, m.end = y, m.textPosition = b, m.rotation = u, m.min = .001, m.max = d;
var _ = HSCore.Util.Math.Vec2.difference(y, v);
HSCore.Util.Math.Vec2.dot(r, _) < 0 ? m.inverted = !0 : m.inverted = !1
}
}
}
}, {

key: "setActiveDimension",
value: function(e) {

    if (e.state  ! ==   m.disabled  &&  e  ! ==   this.activeDim) {

        this.activeDim = e;
        var t, n = u(this.childItems);
        try {

            for (n.s(); !(t = n.n()).done;) {

                var i = t.value,
                o = i   == =  this.activeDim;
                i.updateState(m.focus, o)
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
        if (-1  ==  n) return;
        n = (n + 1) % t.length, this.setActiveDimension(t[n])
    }
}
}])
}(HSApp.View.SVG.Gizmo), function(e) {

function t(e, n) {

    return (0, o.default)(this, t), p(this, t, [e, n])
}
return (0, c.default)(t, e), (0, a.default)(t, [{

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

            var t = i.entity,
            o = HSCore.Util.Math.Vec2.difference(e.end, e.start).normalize();
            e.inverted  &&  o.invert(), HSCore.Util.Math.Vec2.distance(t, e.start) < HSCore.Util.Math.Vec2.distance(t, e.end)  &&  o.invert();
            var a, r = {

                entity: t,
                position: HSCore.Util.Math.Vec2.fromCoordinate(t)
            };
        a = HSFPConstants.CommandType.MoveNGWallPoint;
        var s = i._cmdMgr.createCommand(a, [r]);
        s.showGizmo = !1, i._cmdMgr.execute(s);
        var l = n.data.value,
        c = o.clone().scale(l - e.getValue());
        i._cmdMgr.receive("gizmo.mousemove", {

            offset: c
        }), i._cmdMgr.receive("gizmo.mouseup", {

        entity: void 0
    }), i._cmdMgr.complete()
}
}()
}
}])
}(HSApp.View.Base.DisplayController))
}
