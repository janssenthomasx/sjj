/**
 * Module: module_183046
 * Original ID: 183046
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
        (0, o.default)(this, t), (a = p(this, t, [e, n, i, new v(i, e)])).type = "hsw.view.svg.gizmo.CustomizedWallAttachedModelDimension", a.controller.gizmo = a, a.leftDim = new g(e, n, i), a.rightDim = new g(e, n, i), a.leftDim.updateState(m.editable, !0), a.rightDim.updateState(m.editable, !0), a.addChildGizmo(a.leftDim), a.addChildGizmo(a.rightDim), a.defaultActiveDim = null;
        var r = e.application.appSettings;
        return a.defineField("dimensionType", r.dimensionType), a.gizmoDirty = !0, a
    }
return (0, c.default)(t, e), (0, a.default)(t, [{

        key: "onActivate",
        value: function() {

            this.update(), this.signalHook.listen(this.entity.signalDirty, (function() {

                this.update()
            }));
        var e = this.context.application,
        n = e.appSettings;
        this.signalHook.listen(n.signalValueChanged, this._onSettingChanged), this.childItems.forEach((function(e) {

            this.signalHook.listen(e.valueChangeCommit, this._onValueChangeCommit).listen(e.inputSwitching, this._onInputSwitching)
        }), this), this.signalHook.listen(e.signalViewActivated, (function() {

        this.update()
    }));
var i = function(e) {

    var t = e.data.cmd;
    if (t) {

        if (document  &&  document.activeElement) {

            var n = document.activeElement;
            if ("INPUT"   == =  n.nodeName  &&  !g.isDimensionInput(n)) return
        }
    if (t.type   == =  HSFPConstants.CommandType.MoveContent  ||  t.type   == =  HSFPConstants.CommandType.PlaceProduct)
    if ((t.content  ||  t.output)   == =  this.entity) {

        var i, o = u(this.childItems);
        try {

            for (o.s(); !(i = o.n()).done;) {

                var a = i.value,
                r = a   == =  this.activeDim;
                a.updateState(m.focus, r)
            }
    } catch (e) {

    o.e(e)
} finally {

o.f()
}
}
}
},
o = this.context.application.cmdManager;
this.signalHook.listen(o.signalCommandSuspending, i).listen(o.signalCommandTerminating, i), f(t, "onActivate", this, 3)([])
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

key: "update",
value: function() {

    this.show(), this.gizmoDirty = !0, this.dirty = !0
}
}, {

key: "draw",
value: function() {

    this.gizmoDirty  &&  (this._updateChildGizmo(), this.gizmoDirty = !1), f(t, "draw", this, 3)([])
}
}, {

key: "setActiveDimension",
value: function(e) {

    if (e  &&  e.state  ! ==   m.disabled  &&  e  ! ==   this.activeDim) {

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

    this.controller.dispatch(e)
}
}, {

key: "_onInputSwitching",
value: function() {

    if (this.activeDim) {

        var e = [this.leftDim, this.rightDim],
        t = e.indexOf(this.activeDim);
        if (-1  ==  t) return;
        t = (t + 1) % e.length, this.setActiveDimension(e[t])
    }
}
}, {

key: "_updateChildGizmo",
value: function() {

    var e = this.entity.getCoWall ? this.entity.getCoWall() : null;
    if (e) {

        var t = HSCore.Util.Geometry.getWallDimension(e);
        if (t) {

            var n = t.from,
            i = t.to;
            if (HSCore.Util.Math.isSamePoint(n, i)) return;
            var o = HSCore.Util.Math.Vec2.fromCoordinate(n),
            a = HSCore.Util.Math.Vec2.fromCoordinate(i),
            r = this.entity.YSize / 2,
            s = this._computeDimensionData(o, a);
            if (!s) return;
            var l = HSCore.Util.Math.Vec2.difference(i, n),
            c = HSCore.Util.Math.getPerpendicularIntersect(e.middle, n, i),
            u = new HSCore.Util.Math.Vec2(c.x - e.middle.x, c.y - e.middle.y);
            u.normalize();
            var d = u.clone().scale(r),
            p = e.rotation,
            h = {

                left: this.leftDim,
                right: this.rightDim
            };
        for (var f in h) {

            var g = h[f],
            v = s[f],
            y = HSCore.Util.Math.Vec2.fromCoordinate(v.start),
            b = HSCore.Util.Math.Vec2.fromCoordinate(v.end),
            _ = HSCore.Util.Math.Vec2.lerp(y, b, .5);
            y.add(d), b.add(d), _.add(d), g.start = y, g.end = b, g.textPosition = _, g.rotation = p, g.min = v.min, g.max = v.max;
            var C = HSCore.Util.Math.Vec2.difference(b, y);
            HSCore.Util.Math.Vec2.dot(l, C) < 0 ? g.inverted = !0 : g.inverted = !1, g.updateState(m.invalid, v.invalid)
        }
}
}
}
}, {

key: "_computeDimensionData",
value: function(e, t) {

    var n = this.entity,
    i = new HSCore.Util.Math.Line(e.x, e.y, t.x, t.y),
    o = this._computeFeatureWallGeometry(n),
    a = o[0],
    r = o[3],
    s = i.getClosestLinearInterpolation_(a.x, a.y),
    l = i.getClosestLinearInterpolation_(r.x, r.y);
    if (l < s) {

        var c = s;
        s = l, l = c
    }
var u = i.getInterpolatedPoint(s),
d = i.getInterpolatedPoint(l),
p = HSCore.Util.Math.Vec2.difference(e, t).magnitude();
return {

    left: {

        start: e,
        end: u,
        min: 0,
        max: p - n.XSize
    },
right: {

    start: d,
    end: t,
    min: 0,
    max: p - n.XSize
}
}
}
}, {

key: "_computeFeatureWallGeometry",
value: function(e) {

    var t, n = e.getHost();
    t = n  &&  n.instanceOf(HSConstants.ModelClass.NgWall) ? n.width : this.context.document.globalWallWidth;
    var i = {

        x: e.x,
        y: e.y
    },
o = e.rotation;
return HSCore.Util.Math.computeOutline(i, e.XSize, t, o)
}
}])
}(HSApp.View.SVG.Gizmo), function(e) {

function t(e, n, i) {

    var a;
    return (0, o.default)(this, t), (a = p(this, t, [e, n])).gizmo = i, a
}
return (0, c.default)(t, e), (0, a.default)(t, [{

        key: "dispatch",
        value: function(e) {

            if (!HSCore.Util.Math.nearlyEquals(e.data.value, e.data.oldValue)) {

                var t = e.data,
                n = t.gizmo;
                if (n) {

                    var i = t.value - n.getValue(),
                    o = this.entity.getCoWall();
                    if (o) {

                        var a = o.direction.normalize(),
                        r = {

                            x: 0,
                            y: 0
                        };
                    n   == =  this.gizmo.leftDim ? r = a.clone().scale(i) : n   == =  this.gizmo.rightDim  &&  (r = a.clone().scale(-i));
                    var s = this._cmdMgr.createCommand(HSFPConstants.CommandType.MoveContent, [this.entity, void 0, {

                            wallSnapEnable: !1,
                            ceilingSnapEnable: !1,
                            autoFitDirectionEnable: !1
                        }]);
                s.showGizmo = !1, this._cmdMgr.execute(s), s.move([r.x, r.y], {

                    ctrlKey: !0
                }), this._cmdMgr.complete()
        }
}
}
}
}])
}(HSApp.View.Base.DisplayController))
}
