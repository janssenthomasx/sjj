/**
 * Module: module_243644
 * Original ID: 243644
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
        (0, o.default)(this, t), (a = p(this, t, [e, n, i, new v(i, e)])).type = "hsw.view.svg.gizmo.BayWindowDimension", a.kDimensionOffset = 20, a.kDimensionTextOffset = 0, a.controller.gizmo = a, a.leftDim = new g(e, n, i), a.rightDim = new g(e, n, i), a.bayADim = new g(e, n, i), a.bayBDim = new g(e, n, i), a.leftDim.updateState(m.editable, !0), a.rightDim.updateState(m.editable, !0), a.bayADim.updateState(m.editable, !0), a.bayBDim.updateState(m.editable, !0), a.addChildGizmo(a.leftDim), a.addChildGizmo(a.rightDim), a.addChildGizmo(a.bayADim), a.addChildGizmo(a.bayBDim);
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

    if (e.data.cmd  &&  document  &&  document.activeElement) {

        var t = document.activeElement;
        if ("INPUT"   == =  t.nodeName  &&  !g.isDimensionInput(t)) return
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

    this.leftDim = void 0, this.rightDim = void 0, this.bayADim = void 0, this.bayBDim = void 0, this.defaultActiveDim = void 0, f(t, "onCleanup", this, 3)([])
}
}, {

key: "update",
value: function() {

    this.entity  &&  (this.entity._host ? (this.show(), this.gizmoDirty = !0, this.dirty = !0) : this.hide())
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

key: "findReferenceWall",
value: function() {

    var e = this.entity;
    if (e) {

        var t = e.getHost();
        return t.instanceOf(HSConstants.ModelClass.NgWall) ? t : void 0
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

    HSCore.Util.Math.nearlyEquals(e.data.value, e.data.oldValue)  ||  (e.data.gizmo   == =  this.leftDim  ||  e.data.gizmo   == =  this.rightDim ? this.controller.dispatch("editLocationDimension", this.entity, e) : this.controller.dispatch("editBayWindow", this.entity, e))
}
}, {

key: "_onInputSwitching",
value: function() {

    if (this.activeDim) {

        var e = [this.bayADim, this.leftDim, this.rightDim, this.bayBDim],
        t = e.indexOf(this.activeDim);
        if (-1  ==  t) return;
        t = (t + 1) % e.length, this.setActiveDimension(e[t])
    }
}
}, {

key: "_updateChildGizmo",
value: function() {

    var e = this.entity,
    t = this.findReferenceWall();
    if (e  &&  t) {

        var n = this._computeDimensionData(t);
        if (!n) return;
        var i = {

            left: this.leftDim,
            right: this.rightDim,
            bayADim: this.bayADim,
            bayBDim: this.bayBDim
        };
    for (var o in i) {

        var a = i[o],
        r = n[o];
        a.start = r.start, a.end = r.end, a.textPosition = r.textPosition, a.min = r.min, a.max = r.max, a.inverted = r.inverted, a.updateState(m.invalid, r.invalid)
    }
}
}
}, {

key: "_computeDimensionData",
value: function(e) {

    var t = HSApp.View.SVG.Util.ModelToScreenFactor(this.context),
    n = this.kDimensionOffset / t,
    i = this.kDimensionTextOffset / t,
    o = HSCore.Util.Geometry.getWallDimension(e),
    a = o.from,
    r = o.to,
    s = o.walls[0],
    l = o.walls[o.walls.length - 1],
    c = n;
    switch (this.dimensionType) {

        case HSApp.App.DimensionTypeEnum.inner:
        HSCore.Util.Math.Vec2.fromCoordinate(a), HSCore.Util.Math.Vec2.fromCoordinate(r), c = n  +=  e.width / 2;
        break;
        case HSApp.App.DimensionTypeEnum.center:
        HSCore.Util.Math.Vec2.fromCoordinate(s.from), HSCore.Util.Math.Vec2.fromCoordinate(l.to), n  +=  e.width / 2;
        break;
        default:
        HSCore.Util.Math.Vec2.fromCoordinate(a), HSCore.Util.Math.Vec2.fromCoordinate(r)
    }
var u = this.entity,
d = u.partsInfo.boundings.innerBound,
p = new HSCore.Util.Math.Vec2(d[1].x, d[1].y),
h = new HSCore.Util.Math.Vec2(d[2].x, d[2].y),
f = new HSCore.Util.Math.Vec2(d[3].x, d[3].y),
g = new HSCore.Util.Math.Vec2(d[4].x, d[4].y),
m = HSApp.View.Util.getDimensionData(f, g, h, n, i, !0),
v = HSApp.View.Util.getDimensionData(f, h, p, n, i, !0),
y = u.getSideRangeData(),
b = new HSCore.Util.Math.Vec2(f.x - g.x, f.y - g.y);
b.normalize();
var _ = b.clone().scale(c + u.sideA),
C = HSApp.Util.Opening.getClosestAdjacentPointOnWall(this.entity, this.dimensionType, o.walls),
k = C.start,
x = C.end;
k.add(_), x.add(_);
var S = HSCore.Util.Math.Vec2.difference(k, x).magnitude(),
w = new THREE.Vector2(u.x, u.y),
T = v.start.clone().add(w),
M = v.end.clone().add(w),
P = HSCore.Util.Math.Vec2.difference(r, a),
E = HSCore.Util.Math.Vec2.difference(x, T),
A = HSCore.Util.Math.Vec2.difference(M, k);
return {

    bayADim: {

        start: m.start.clone().add(w),
        end: m.end.clone().add(w),
        textPosition: m.textPosition.clone().add(w),
        min: y.sideCRange.min,
        max: y.sideCRange.max,
        invalid: !1,
        inverted: !1
    },
bayBDim: {

    start: v.start.clone().add(w),
    end: v.end.clone().add(w),
    textPosition: v.textPosition.clone().add(w),
    min: y.sideBRange.min,
    max: y.sideBRange.max,
    invalid: !1,
    inverted: !1
},
left: {

    start: x,
    end: T,
    textPosition: HSCore.Util.Math.Vec2.lerp(x, T, .5),
    min: 0,
    max: S - u.sideB,
    invalid: !1,
    inverted: HSCore.Util.Math.Vec2.dot(P, E) < 0
},
right: {

    start: M,
    end: k,
    textPosition: HSCore.Util.Math.Vec2.lerp(M, k, .5),
    min: 0,
    max: S - u.sideB,
    invalid: !1,
    inverted: HSCore.Util.Math.Vec2.dot(P, A) < 0
}
}
}
}])
}(HSApp.View.SVG.Gizmo), function(e) {

function t(e, n, i) {

    var a;
    return (0, o.default)(this, t), (a = p(this, t, [e, n])).gizmo = i, a
}
return (0, c.default)(t, e), (0, a.default)(t, [{

        key: "dispatch",
        value: function(e, t, n) {

            var i = this;
            switch (e) {

                case "editBayWindow":
                if (i._editCmd) return;
                if (!(a = (o = n.data).gizmo)) return;
                i._editCmd = i._launchCmd(HSFPConstants.CommandType.EditCornerWindow, i, o), i._cmdMgr.complete(), i._editCmd = null;
                break;
                case "editLocationDimension":
                var o, a, r = i.gizmo.findReferenceWall();
                if (!r) return;
                if (!(a = (o = n.data).gizmo)) return;
                i._moveCmd = i._cmdMgr.createCommand(HSFPConstants.CommandType.MoveContent, [i.entity]), i._moveCmd.showGizmo = !1;
                n = {

                    wallSnapEnable: !1,
                    ceilingSnapEnable: !1,
                    autoFitDirectionEnable: !1
                };
            i._cmdMgr.execute(i._moveCmd, n);
            var s = o.value - a.getValue(),
            l = r.transDirection.normalize(),
            c = {

                x: 0,
                y: 0
            };
        a   == =  i.gizmo.leftDim ? c = l.clone().scale(-s) : a   == =  i.gizmo.rightDim  &&  (c = l.clone().scale(s)), i._cmdMgr.receive("moveto", {

            position: {

                x: i.entity.x + c.x,
                y: i.entity.y + c.y
            }
    }), i._cmdMgr.complete()
}
}
}, {

key: "_launchCmd",
value: function(e, t, n, i) {

    var o = {
    };
t.gizmo.bayADim  ==  n.gizmo ? (o.sideA = n.value, o.sideC = n.value) : t.gizmo.bayBDim  ==  n.gizmo  &&  (o.sideB = n.value);
var a = this._cmdMgr.createCommand(e, [t.entity, o, !0]);
return this._cmdMgr.execute(a), a
}
}])
}(HSApp.View.Base.DisplayController))
}
