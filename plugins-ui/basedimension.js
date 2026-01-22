/**
 * Module: BaseDimension
 * Original ID: 882243
 * Exports: BaseDimension
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.BaseDimension = void 0;
var o = i(n(684190)),
a = i(n(999944)),
r = i(n(126007)),
s = i(n(474653)),
l = i(n(713688)),
c = i(n(690294)),
u = n(635589),
d = n(518193),
p = n(133171);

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
var y = d.HSApp.View.SVG.LinearDimension,
b = d.HSApp.View.SVG.LinearDimensionStateEnum,
_ = t.BaseDimension = function(e) {

    function t(e, n, i, a) {

        var r;
        return (0, o.default)(this, t),
        (r = g(this, t, [e, n, i, a])).entity = void 0,
        r.linearDimensionGizmoDatas = [],
        r.extendsHelperLinearData = [],
        r.boxHelpLineData = [],
        r.outlineHelpData = [],
        r.cmdMgr = void 0,
        r._defaultBoxElementStyle = void 0,
        r.defaultAuxiliaryLinearStyle = void 0,
        r.activeDimIndex = 0,
        r.outlineElements = void 0,
        r.BoundaryboxElement = void 0,
        r.auxiliaryLinearElement = void 0,
        r._config = {
        },
    r._rules = {
    },
r.isEnable = void 0,
r.entity = i,
r.cmdMgr = e.application.cmdManager,
r._defaultBoxElementStyle = {

    stroke: "#28bb9d",
    "stroke-width": 1,
    "stroke-dasharray": "--",
    "vector-effect": "non-scaling-stroke"
},
r.defaultAuxiliaryLinearStyle = {

    stroke: "#000000",
    "stroke-dasharray": "--"
},
r.setConfig(void 0),
r.reset(),
r._initChildenGizmo(e, n, i),
r._initBoundaryBoxElement(),
r._initauxiliaryLinearElement(),
r.initOutlineHelpData(),
r
}
return (0, c.default)(t, e),
(0, a.default)(t, [{

        key: "setConfig",
        value: function(e) {

            var t = {

                intOnly: !1,
                fixedUnitType: void 0,
                fixedDisplayDigits: void 0
            };
        if (e) {

            var n = e.getPrecisionConfig();
            t.fixedUnitType = n.dimUnitType, t.fixedDisplayDigits = n.dimPrecisionDigits, t.intOnly = n.isIntType, this._config = n
        }
    this._rules = t
}
}, {

key: "_initChildenGizmo",
value: function(e, n, i) {

    this.BoundaryboxElement = [];
    for (var o = 0; o < 4; o++) {

        var a = new p.DimensionHandler(this._config),
        r = new y(e, n, i, this._rules, a);
        r.updateState(b.editable, !0), r.max = t.MAX_DIMENSION_LENGTHS, r.min = t.MIN_DIMENSION_LENGTHS, this.addChildGizmo(r)
    }
}
}, {

key: "_initBoundaryBoxElement",
value: function() {

    this.BoundaryboxElement = [];
    for (var e = 0; e < 5; e++) {

        var t = this.context.rect(0, 0).attr(this._defaultBoxElementStyle);
        this.BoundaryboxElement.push(t), this.layer.appendChild(t)
    }
}
}, {

key: "_initauxiliaryLinearElement",
value: function() {

    this.auxiliaryLinearElement = [];
    for (var e = 0; e < 5; e++) {

        var t = this.context.path().attr(this.defaultAuxiliaryLinearStyle);
        this.auxiliaryLinearElement.push(t), this.layer.appendChild(t)
    }
}
}, {

key: "initOutlineHelpData",
value: function() {

    this.outlineElements = [];
    for (var e = 0; e < 4; e++) {

        var t = this.context.polygon("").fill("none").attr({

            stroke: "#59a4db",
            "stroke-width": 1,
            "vector-effect": "non-scaling-stroke"
        });
    this.outlineElements.push(t), this.layer.appendChild(t)
}
}
}, {

key: "onActivate",
value: function() {

    var e = this.context.application,
    n = e.transManager,
    i = e.appSettings,
    o = this.getCanvas();
    this.signalHook.listen(e.signalViewActivated, this.update).listen(this.entity.signalDirty, this.update).listen(n.signalUndone, this.update).listen(n.signalRedone, this.update).listen(i.signalValueChanged, this._onSettingChanged).listen(o.signalViewBoxChanged, this._onViewBoxChanged), this.childItems.forEach((function(e) {

        this.signalHook.listen(e.valueChangeCommit, this._onValueChangeCommit).listen(e.inputSwitching, this._onInputSwitching)
    }), this), this.isEnable  &&  this.context.application.isActiveView(this.canvas)  &&  this.computeChildGizmoInfo(), v(t, "onActivate", this, 3)([]), this.update()
}
}, {

key: "_onViewBoxChanged",
value: function(e) {

    e  &&  !e.data.scaleChanged  ||  (this.reset(), this.isEnable  &&  this.context.application.isActiveView(this.canvas)  &&  (this.computeChildGizmoInfo(), this._updateGizmos()))
}
}, {

key: "onDeactivate",
value: function() {

    this.unlistenAllEvents(), this.reset(), v(t, "onDeactivate", this, 3)([])
}
}, {

key: "_onSettingChanged",
value: function(e) {

    var t = e.data;
    "contentPrecisionLocation"   == =  t.fieldName  &&  t.oldValue  ! ==   t.value  &&  (this.isEnable = t.value, this.update())
}
}, {

key: "_onValueChangeCommit",
value: function(e) {

    this.controller.dispatch(e)
}
}, {

key: "_onInputSwitching",
value: function() {

    this.activeDimIndex = (this.activeDimIndex + 1) % this.linearDimensionGizmoDatas.length, this.setActiveDimension()
}
}, {

key: "setActiveDimension",
value: function() {

    var e, t = 0,
    n = h(this.childItems);
    try {

        for (n.s(); !(e = n.n()).done;) {

            var i = e.value,
            o = t   == =  this.activeDimIndex;
            i.updateState(b.focus, o), t++
        }
} catch (e) {

n.e(e)
} finally {

n.f()
}
}
}, {

key: "onCleanup",
value: function() {

    this.BoundaryboxElement.forEach((function(e) {

        e  &&  e.remove()
    }), this), this.BoundaryboxElement = [], this.auxiliaryLinearElement.forEach((function(e) {

    e  &&  e.remove()
}), this), this.auxiliaryLinearElement = [], this.activeDimIndex = 0, this.outlineElements.forEach((function(e) {

return e.remove()
})), this.outlineHelpData = [], v(t, "onCleanup", this, 3)([])
}
}, {

key: "update",
value: function() {

    this.dirty = !0
}
}, {

key: "draw",
value: function() {

    this.hide(), this.reset(), this.isEnable  &&  this.context.application.isActiveView(this.canvas)  &&  (this.computeChildGizmoInfo(), this._updateGizmos()), v(t, "draw", this, 3)([])
}
}, {

key: "hide",
value: function() {

    v(t, "hide", this, 3)([]), this.BoundaryboxElement.forEach((function(e) {

        e.hide()
    })), this.auxiliaryLinearElement.forEach((function(e) {

    e.hide()
})), this.outlineElements.forEach((function(e) {

return e.hide()
}))
}
}, {

key: "reset",
value: function() {

    this.linearDimensionGizmoDatas = [], this.extendsHelperLinearData = [], this.boxHelpLineData = [], this.outlineHelpData = []
}
}, {

key: "_isContentInHiddenRoom",
value: function() {

    var e = this.context.auxOptions;
    if (e  &&  e.isCeilingEnv) {

        var t = this.entity.getUniqueParent();
        return !u.HSCore.Util.Content.getCeilingContentIn(this.entity, t)
    }
return !1
}
}, {

key: "_updateGizmos",
value: function() {

    console.assert(!1, "Inherit Implement")
}
}, {

key: "_getTextPosition",
value: function(e, t) {

    var n, i, o, a, r, s = this,
    l = u.HSCore.Util.Math.Vec2.lerp(e, t, .5),
    c = d.HSApp.View.SVG.Util.ModelPointToScreen([e.x, e.y], this.context),
    p = d.HSApp.View.SVG.Util.ModelPointToScreen([t.x, t.y], this.context),
    h = c[0],
    f = c[1],
    g = p[0],
    m = p[1],
    v = d.HSApp.View.SVG.Util.ModelPointToScreen([l.x, l.y], this.context),
    y = v[0],
    b = v[1];
    Math.round(h)   == =  Math.round(g)  &&  (f > m ? n = "eTop" : f < m  &&  (n = "eBottom")), Math.round(f)   == =  Math.round(m)  &&  (h > g ? n = "eLeft" : h < g  &&  (n = "eRight"));
    var _ = function() {

        var e = d.HSApp.View.SVG.Util.ScreenPointToModel([y, b], s.context);
        return l.x = e[0], l.y = e[1], l
    };
if (!n  ||  !this.entity.bound  ||  !this.entity.outline) return _();
var C = JSON.parse(JSON.stringify(this.entity.outline));
for (var k in C) C[k] = d.HSApp.View.SVG.Util.ModelPointToScreen(C[k], this.context);
switch (C.length  &&  (i = Math.max(C[0].x, C[1].x, C[2].x, C[3].x), o = Math.min(C[0].x, C[1].x, C[2].x, C[3].x), a = Math.max(C[0].y, C[1].y, C[2].y, C[3].y), r = Math.min(C[0].y, C[1].y, C[2].y, C[3].y)), n) {

    case "eLeft":
    o - y < 35  &&  (y = o - 35);
    break;
    case "eRight":
    y - i < 35  &&  (y = i + 35);
    break;
    case "eTop":
    r - b < 20  &&  (b = r - 20);
    break;
    case "eBottom":
    b - a < 20  &&  (b = a + 20)
}
return _()
}
}, {

key: "_updateChildGizmo",
value: function(e, t) {

    if (e  &&  t) {

        var n = u.HSCore.Util.Math.Vec2.fromCoordinate(e.startPoint),
        i = u.HSCore.Util.Math.Vec2.fromCoordinate(e.endPoint),
        o = new THREE.Vector2(i.x - n.x, i.y - n.y).length();
        u.HSCore.Util.Math.isZero(o, .001)  ||  (t.start = n, t.end = i, t.textPosition = this._getTextPosition(n, i), t.rotation = 0, t.show())
    }
}
}, {

key: "_updateHelperBoxs",
value: function() {

    var e = 0;
    this.boxHelpLineData.forEach((function(t) {

        var n = this.BoundaryboxElement[e++];
        if (t  &&  t.instanceOf(HSConstants.ModelClass.NgContent)) {

            var i = t.bound;
            n.attr({

                x: i.left * HSFPConstants.Constants.PIXEL_TO_M_FACTOR,
                y: -(i.top + i.height) * HSFPConstants.Constants.PIXEL_TO_M_FACTOR,
                width: i.width * HSFPConstants.Constants.PIXEL_TO_M_FACTOR,
                height: i.height * HSFPConstants.Constants.PIXEL_TO_M_FACTOR
            }), n.show()
    }
}), this)
}
}, {

key: "_updateHelperLinears",
value: function() {

    var e = 0;
    this.extendsHelperLinearData.forEach((function(t) {

        var n = this.auxiliaryLinearElement[e++],
        i = d.HSApp.View.SVG.Util.ModelPointToCanvas(t.start),
        o = d.HSApp.View.SVG.Util.ModelPointToCanvas(t.end),
        a = "M " + i.x + ", " + i.y + " L" + o.x + ", " + o.y;
        n.attr({

            d: a
        }), n.show()
}), this)
}
}, {

key: "drawOutlineHelpData",
value: function(e) {

    for (var t = this, n = function() {

        var n = e[i].outline,
        o = t.outlineElements[i];
        if (o) {

            var a = "";
            n.forEach((function(e) {

                var n = t.canvas.modelPointToCanvas(e);
                a  +=  "".concat(n.x, ", ").concat(n.y, " ")
            })), o.attr({

            points: a
        }).show()
}
}, i = 0; i < e.length; i++) n()
}
}, {

key: "computeChildGizmoInfo",
value: function() {
}
}])
}(d.HSApp.View.SVG.Gizmo);
_.DEFULT_LINEAR_EXTENDS_LENGTHS = .3,
_.MAX_DIMENSION_LENGTHS = 10,
_.MIN_DIMENSION_LENGTHS = 0
}
