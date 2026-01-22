/**
 * Module: ParametricOpeningDimension
 * Original ID: 506864
 * Exports: ParametricOpeningDimension
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ParametricOpeningDimension = void 0;
var o = i(n(684190)),
a = i(n(999944)),
r = i(n(126007)),
s = i(n(474653)),
l = i(n(713688)),
c = i(n(690294)),
u = n(635589),
d = n(518193),
p = n(478346);

function h(e, t) {

    var n = "undefined"  !=  typeof Symbol  &&  e[Symbol.iterator]  ||  e["@@iterator"];
    if (!n) {

        if (Array.isArray(e)  ||  (n = function(e, t) {

            if (e) {

                if ("string"  ==  typeof e) return f(e, t);
                var n = {
                }.toString.call(e).slice(8, -1);
            return "Object"   == =  n  &&  e.constructor  &&  (n = e.constructor.name), "Map"   == =  n  ||  "Set"   == =  n ? Array.from(e) : "Arguments"   == =  n  ||  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? f(e, t) : void 0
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

function f(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var n = 0, i = Array(t); n < t; n++) i[n] = e[n];
    return i
}

function g(e, t, n) {

    return t = (0, s.default)(t),
    (0, r.default)(e, m() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
}

function m() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (m = function() {

    return !!e
})()
}

function v(e, t, n, i) {

    var o = (0, l.default)((0, s.default)(1 & i ? e.prototype : e), t, n);
    return 2 & i  &&  "function"  ==  typeof o ? function(e) {

        return o.apply(n, e)
    } : o
}
var y = d.HSApp.View.SVG.LinearDimensionStateEnum,
b = (t.ParametricOpeningDimension = function(e) {

    function t(e, n, i) {

        var a;
        (0, o.default)(this, t), (a = g(this, t, [e, n, i, void 0])).dimension = [], a.dims = [], a.gizmoDirty = void 0, a.activeDim = void 0, a.dimensionType = void 0, a.kDimensionOffset = 20, a.kDimensionTextOffset = 0, a.controller = new b(i, e, a);
        var r = i.get2DViewData();
        r  &&  (a.dimension = r.dimensionInfos  ||  []), a.dims = a.dimension.map((function(t) {

            var o = new d.HSApp.View.SVG.LinearDimension(e, n, i, {
            });
        return o.updateState(y.editable, !0), a.addChildGizmo(o), o
    }));
var s = e.application.appSettings;
return a.defineField("dimensionType", s.dimensionType), a.gizmoDirty = !0, a
}
return (0, c.default)(t, e), (0, a.default)(t, [{

        key: "type",
        value: function() {

            return t.uniqueType()
        }
}, {

key: "onActivate",
value: function() {

    var e = this;
    this.update(), this.signalHook.listen(this.entity.signalDirty, (function() {

        e.update()
    }));
var n = this.context.application,
i = n.appSettings;
this.signalHook.listen(i.signalValueChanged, this._onSettingChanged), this.childItems.forEach((function(t) {

    e.signalHook.listen(t.valueChangeCommit, e._onValueChangeCommit).listen(t.inputSwitching, e._onInputSwitching)
}), this), this.signalHook.listen(n.signalViewActivated, (function() {

e.update()
}));
var o = function(e) {

    if (e.data.cmd  &&  document  &&  document.activeElement) {

        var t = document.activeElement;
        if ("INPUT"   == =  t.nodeName  &&  !d.HSApp.View.SVG.LinearDimension.isDimensionInput(t)) return
    }
},
a = this.context.application.cmdManager;
this.signalHook.listen(a.signalCommandSuspending, o).listen(a.signalCommandTerminating, o), v(t, "onActivate", this, 3)([])
}
}, {

key: "onDeactivate",
value: function() {

    this.unlistenAllEvents(), v(t, "onDeactivate", this, 3)([])
}
}, {

key: "onCleanup",
value: function() {

    this.dims = [], v(t, "onCleanup", this, 3)([])
}
}, {

key: "update",
value: function() {

    this.entity  &&  (this.entity._host ? (this.show(), this.gizmoDirty = !0, this.dirty = !0) : this.hide())
}
}, {

key: "draw",
value: function() {

    this.gizmoDirty  &&  (this._updateChildGizmo(), this.gizmoDirty = !1), v(t, "draw", this, 3)([])
}
}, {

key: "_setActiveDimension",
value: function(e) {

    if (e  &&  e.state  ! ==   y.disabled  &&  e  ! ==   this.activeDim) {

        this.activeDim = e;
        var t, n = h(this.childItems);
        try {

            for (n.s(); !(t = n.n()).done;) {

                var i = t.value,
                o = i   == =  this.activeDim;
                i.updateState(y.focus, o)
            }
    } catch (e) {

    n.e(e)
} finally {

n.f()
}
}
}
}, {

key: "_findReferenceWall",
value: function() {

    var e = this.entity;
    if (e) {

        var t = e.getHost();
        return t  &&  t.instanceOf(u.HSConstants.ModelClass.NgWall) ? t : void 0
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

    if (!u.HSCore.Util.Math.nearlyEquals(e.data.value, e.data.oldValue)) {

        var t = this.dims.indexOf(e.data.gizmo),
        n = this.dimension[t];
        this.controller.dispatch("", this.entity, {

            event: e,
            dimInfo: n
        })
}
}
}, {

key: "_onInputSwitching",
value: function() {

    if (this.activeDim) {

        var e = this.dims.indexOf(this.activeDim);
        if (-1  ==  e) return;
        e = (e + 1) % this.dims.length, this._setActiveDimension(this.dims[e])
    }
}
}, {

key: "_updateChildGizmo",
value: function() {

    if (this.entity) {

        var e = this._computeDimensionData();
        if (!e) return;
        this.dims.forEach((function(t, n) {

            var i = e[n];
            t.start = i.start, t.end = i.end, t.textPosition = i.textPosition, t.min = i.min, t.max = i.max, t.inverted = i.inverted, t.updateState(y.invalid, i.invalid)
        }))
}
}
}, {

key: "_computeDimensionData",
value: function() {

    var e = (new HSMath.Matrix4).fromArray(this.entity.get3DMatrix().toArray()),
    t = HSMath.Matrix4.makeScale({

        x: 0,
        y: 0,
        z: 0
    }, {

    x: .001,
    y: .001,
    z: .001
}).preMultiply(e);
return this.dimension = this.entity.get2DViewData().dimensionInfos, this.dimension  &&  this.dimension.map((function(e) {

    var n = e.line.clone().transform(t);
    return {

        start: n.getStartPt(),
        end: n.getEndPt(),
        textPosition: n.getMidPt(),
        min: 0,
        max: Number.MAX_VALUE,
        invalid: !1,
        inverted: !1
    }
}))
}
}], [{

key: "uniqueType",
value: function() {

    return p.SVGDimensionType.ParametricopeningDimension
}
}])
}(d.HSApp.View.SVG.Gizmo), function(e) {

function t(e, n, i) {

    var a;
    return (0, o.default)(this, t), (a = g(this, t, [e, n])).gizmo = void 0, a.cmd = void 0, a.gizmo = i, a
}
return (0, c.default)(t, e), (0, a.default)(t, [{

        key: "dispatch",
        value: function(e, t, n) {

            var i = n.event,
            o = n.dimInfo,
            a = t.getPropertiesNode(o.refParam);
            this.cmd  ||  (this.cmd = this._cmdMgr.createCommand(HSFPConstants.CommandType.EditParametricOpening, [t]), this.cmd  &&  this.cmd.receive("changeend", {

                node: a,
                newValue: 1e3 * i.data.value
            }), this._cmdMgr.complete(), this.cmd = void 0)
    }
}])
}(d.HSApp.View.Base.DisplayController))
}
