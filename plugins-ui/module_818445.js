/**
 * Module: module_818445
 * Original ID: 818445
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
        (0, o.default)(this, t), (a = p(this, t, [e, n, i, new v(i, e)])).type = "hsw.view.svg.gizmo.CornerWindowDimension", a.kDimensionOffset = 24, a.kDimensionTextOffset = 0, a.controller.gizmo = a, a.corenerADim = new g(e, n, i), a.corenerBDim = new g(e, n, i), a.corenerCDim = new g(e, n, i), a.corenerDDim = new g(e, n, i), a.corenerADim.updateState(m.editable, !0), a.corenerBDim.updateState(m.editable, !0), a.corenerCDim.updateState(m.editable, !0), a.corenerDDim.updateState(m.editable, !0), a.addChildGizmo(a.corenerADim), a.addChildGizmo(a.corenerBDim), a.addChildGizmo(a.corenerCDim), a.addChildGizmo(a.corenerDDim);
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

    this.corenerADim = void 0, this.corenerBDim = void 0, this.corenerCDim = void 0, this.corenerDDim = void 0, f(t, "onCleanup", this, 3)([])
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

    HSCore.Util.Math.nearlyEquals(e.data.value, e.data.oldValue)  ||  (e.data.gizmo   == =  this.middleDim ? this.controller.dispatch("openingLengthChanged", this.entity, e) : (this.controller.dispatch("valueChangeStart", this.entity, e), this.controller.dispatch("valueChanged", this.entity, e), this.controller.dispatch("valueChangeEnd", this.entity, e)))
}
}, {

key: "_onInputSwitching",
value: function() {

    if (this.activeDim) {

        var e = [this.leftDim, this.middleDim, this.rightDim],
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

            corenerADim: this.corenerADim,
            corenerBDim: this.corenerBDim,
            corenerCDim: this.corenerCDim,
            corenerDDim: this.corenerDDim
        },
    o = new THREE.Vector2;
    for (var a in e.getHost()  ||  (o = new THREE.Vector2(e.x, e.y)), i) {

        var r = i[a],
        s = n[a];
        r.start = s.start.add(o), r.end = s.end.add(o), r.textPosition = s.textPosition.add(o), r.min = s.min, r.max = s.max, r.inverted = s.inverted, r.updateState(m.invalid, s.invalid)
    }
}
}
}, {

key: "_computeDimensionData",
value: function(e) {

    var t = HSApp.View.SVG.Util.ModelToScreenFactor(this.context),
    n = this.kDimensionOffset / t,
    i = this.kDimensionTextOffset / t;
    n  +=  e.width;
    var o = this.entity,
    a = o.partsInfo.boundings.innerBound,
    r = new HSCore.Util.Math.Vec2(a[0].x, a[0].y),
    s = new HSCore.Util.Math.Vec2(a[1].x, a[1].y),
    l = new HSCore.Util.Math.Vec2(a[2].x, a[2].y),
    c = new HSCore.Util.Math.Vec2(a[5].x, a[5].y),
    u = new HSCore.Util.Math.Vec2(a[4].x, a[4].y),
    d = HSApp.View.Util.getDimensionData(c, u, r, n, i, !0),
    p = HSApp.View.Util.getDimensionData(r, c, u, n, i, !1),
    h = HSApp.View.Util.getDimensionData(s, r, l, n, i, !1),
    f = HSApp.View.Util.getDimensionData(l, s, r, n, i, !0),
    g = o.getSideRangeData(),
    m = HSApp.Util.Opening.checkPositionInvalid(this.entity);
    return {

        corenerADim: {

            start: d.start,
            end: d.end,
            textPosition: d.textPosition,
            min: g.sideARange.min,
            max: g.sideARange.max,
            invalid: !1,
            inverted: m
        },
    corenerBDim: {

        start: p.start,
        end: p.end,
        textPosition: p.textPosition,
        min: g.sideBRange.min,
        max: g.sideBRange.max,
        invalid: !1,
        inverted: m
    },
corenerCDim: {

    start: h.start,
    end: h.end,
    textPosition: h.textPosition,
    min: g.sideCRange.min,
    max: g.sideCRange.max,
    invalid: !1,
    inverted: m
},
corenerDDim: {

    start: f.start,
    end: f.end,
    textPosition: f.textPosition,
    min: g.sideDRange.min,
    max: g.sideDRange.max,
    invalid: !1,
    inverted: m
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

                case "valueChangeStart":
                ! function() {

                    if (!i._editCmd) {

                        var e = n.data;
                        e.gizmo  &&  (i._editCmd = i._launchCmd(HSFPConstants.CommandType.EditCornerWindow, i, e))
                    }
            }();
        break;
        case "valueChangeEnd":
        i._editCmd  &&  (i._cmdMgr.complete(), i._editCmd = null);
        break;
        case "valueChanged":
        i._editCmd  &&  n.data.gizmo
    }
}
}, {

key: "_launchCmd",
value: function(e, t, n, i) {

    var o = t.entity,
    a = {
    };
t.gizmo.corenerADim  ==  n.gizmo ? a.sideA = n.value : t.gizmo.corenerBDim  ==  n.gizmo ? a.sideB = n.value : t.gizmo.corenerCDim  ==  n.gizmo ? a.sideC = n.value : t.gizmo.corenerDDim  ==  n.gizmo  &&  (a.sideD = n.value);
var r = this._cmdMgr.createCommand(e, [o, a, !0]);
return this._cmdMgr.execute(r), r
}
}])
}(HSApp.View.Base.DisplayController))
}
