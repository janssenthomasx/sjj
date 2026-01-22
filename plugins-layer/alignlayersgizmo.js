/**
 * Module: AlignLayersGizmo
 * Original ID: 243592
 * Exports: AlignLayersGizmo
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.AlignLayersGizmo = void 0;
var a = i(n(420799)),
r = i(n(684190)),
o = i(n(999944)),
s = i(n(126007)),
l = i(n(474653)),
u = i(n(713688)),
c = i(n(690294)),
d = n(635589),
p = n(518193),
f = n(862993),
h = n(815362);

function g(e, t, n) {

    return t = (0, l.default)(t),
    (0, s.default)(e, y() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function y() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (y = function() {

    return !!e
})()
}
var v = p.HSApp.View.SVG.LinearDimensionStateEnum,
m = function(e) {

    return e.linePoint = "linePoint",
    e.snapPoint = "snapPoint",
    e
}(m  ||  {
});
t.AlignLayersGizmo = function(e) {

    function t(e, n, i, a) {

        var o;
        if ((0, r.default)(this, t), (o = g(this, t, [e, n, i, a])).startIndicator = void 0, o.penIndicator = void 0, o.offset = void 0, o.beginPosition = void 0, o.offsetDimension = void 0, o.pos = void 0, o._isValid = void 0, o._snapHelper = void 0, o._selectInCurrentLayer = void 0, o._selectInTargetLayer = void 0, o._onViewBoxChanged = function() {

            o.updateElements(), o.setDirty()
        }, o.element = [], o._selectInCurrentLayer = ResourceManager.getString("plugin_structure_select_src_layer_point"), "toAbove"   == =  i.params) o._selectInTargetLayer = ResourceManager.getString("plugin_structure_select_above_layer_point");
    else o._selectInTargetLayer = ResourceManager.getString("plugin_structure_select_below_layer_point");
    return o._snapHelper = new f.SnapHelper(e, {

        orthoModeOn: !1,
        prePointOrthoSnap: !0,
        avoidSnapRay: !0
    }),
o.offset = {

    x: 0,
    y: 0
},
o._isValid = !1,
o.signalHook.listen(o.context.hscanvas.signalViewBoxChanged, o._onViewBoxChanged),
o.pointType = m.linePoint,
o._mixinIndicatorStyles(),
o
}
return (0, c.default)(t, e),
(0, o.default)(t, [{

        key: "isValidPointer",
        get: function() {

            return this._isValid
        }
}, {

key: "refreshSnapHelper",
value: function() {

    var e = p.HSApp.App.getApp().floorplan.scene.activeLayer;
    switch (this.cmd.currentStep) {

        case 0:
        e = this.cmd.activeLayer;
        break;
        case 1:
        e = this.cmd.targetLayer
    }
var t = Object.values(e.walls),
n = [].concat((0, a.default)(Object.values(e.structures)), (0, a.default)(Object.values(e.beams)));
this._snapHelper.refreshForMovePoint(t, n)
}
}, {

key: "onMouseMove",
value: function(e, t, n) {

    var i = this._getModelPoint(e);
    this._snapHelper.hide(), this._isValid = !1, this.pointType = m.linePoint;
    var a = this._snapHelper.snap(i, this.cmd.currentStep, this.beginPosition);
    null  !=  a  &&  a.offset  &&  (i.add(a.offset), this.pointType = m.snapPoint, this._isValid = !0);
    var r = "";
    switch (this.cmd.currentStep) {

        case 0:
        r = this._selectInCurrentLayer;
        break;
        case 1:
        r = this._selectInTargetLayer, this.offset = {

            x: i.x - this.beginPosition.x,
            y: i.y - this.beginPosition.y
        }
}
updateMouseTips(r, {

    x: t,
    y: n
}), this.pos = i, p.HSApp.App.getApp().cmdManager.receive("gizmo.".concat(e.type), {

offset: this.offset,
pos: i,
event: e
}), this.dirtyGraph()
}
}, {

key: "updateElements",
value: function() {

    this.updateStartIndicator(), this.updatePenIndicator(), this.updateOffsetDimensionLine()
}
}, {

key: "createStartIndicator",
value: function() {

    this.startIndicator = this.context.circle(6).center(0, 0).attr(this.styles.startIndicator).hide()
}
}, {

key: "updateStartIndicator",
value: function() {

    var e = this.startIndicator;
    if (e  &&  this.beginPosition) {

        var t = this.getIndicatorCircleRadius(),
        n = this.beginPosition,
        i = this.canvas.modelPointToCanvas(n);
        e.attr({

            cx: i.x,
            cy: i.y,
            r: t
        }), e.show()
}
}
}, {

key: "createElements",
value: function() {

    this.element  &&  (this.createStartIndicator(), this.element.push(this.startIndicator), this.createPenIndicator(), this.element.push(this.penIndicator), this.createOffsetDimensionLine(this.context, this.layer), this.element.push(this.offsetDimensionLine)), this.onDraw()
}
}, {

key: "createPenIndicator",
value: function() {

    this.penIndicator = this.context.circle(6).center(0, 0).attr(this.styles.penIndicator).hide()
}
}, {

key: "updatePenIndicator",
value: function() {

    var e = this.penIndicator;
    if (e  &&  this.pos) {

        var t = this.getIndicatorCircleRadius(),
        n = this.canvas.modelPointToCanvas(this.pos),
        i = this.getPenIndicatorStyle();
        e.attr(i), e.attr({

            cx: n.x,
            cy: n.y,
            r: t
        }), e.show()
}
}
}, {

key: "createOffsetDimensionLine",
value: function(e, t) {

    var n = p.HSApp.View.SVG.Util.createLinearDimension(e, t, void 0, {

        showArrow: !1
    });
n.updateState(v.editable, !1), n.min = HSConstants.Constants.MIN_WALL_LENGTH, n.max = HSConstants.Constants.MAX_WALL_LENGTH, this.offsetDimension = n
}
}, {

key: "clearOffsetDimension",
value: function() {

    var e;
    null   == =  (e = this.offsetDimension)  ||  void 0   == =  e  ||  e.clear(), this.offsetDimension = void 0
}
}, {

key: "updateOffsetDimensionLine",
value: function() {

    var e;
    if (this.beginPosition) {

        var t = {

            x: this.beginPosition.x + this.offset.x,
            y: this.beginPosition.y + this.offset.y
        },
    n = [this.beginPosition, t];
    d.HSCore.Util.Math.getDistance(n[0], n[1]) < .01 ? this._hideOffsetDimension() : (this.offsetDimension  &&  this.updateDimension(this.offsetDimension, n[0], n[1]), this.offsetDimension  &&  !this.offsetDimension.active  &&  this.offsetDimension.activate(), null   == =  (e = this.offsetDimension)  ||  void 0   == =  e  ||  e.draw())
}
}
}, {

key: "onDraw",
value: function() {

    this.element  &&  0  ! ==   this.element.length ? this.updateElements() : this.createElements()
}
}, {

key: "updateOffset",
value: function(e) {

    this.offset = e, this.dirtyGraph()
}
}, {

key: "onCleanup",
value: function() {

    var e, n, i, a, r;
    this.drawing  &&  (this.layer.removeChild(this.drawing), this.drawing.remove(), this.drawing = void 0), this._snapHelper.dispose(), updateMouseTips(), this.reset(), this.cleanUpElements(), (e = t, n = "onCleanup", i = this, a = 3, r = (0, u.default)((0, l.default)(1 & a ? e.prototype : e), n, i), 2 & a  &&  "function"  ==  typeof r ? function(e) {

        return r.apply(i, e)
    } : r)([])
}
}, {

key: "reset",
value: function() {

    this.resetElemets()
}
}, {

key: "cleanUpElements",
value: function() {

    this.cleanUpStartIndicator(), this.cleanUpPenIndicator(), this.clearOffsetDimension(), this.element  &&  (this.element.length = 0)
}
}, {

key: "resetElemets",
value: function() {

    this.cleanUpElements(), this.createElements()
}
}, {

key: "cleanUpStartIndicator",
value: function() {

    this.startIndicator  &&  (this.startIndicator.remove(), this.startIndicator = void 0)
}
}, {

key: "getPenIndicatorStyle",
value: function() {

    var e = this.styles;
    if (!this._isValid) return e.redPenIndicator;
    switch (this.pointType) {

        case m.linePoint:
        return e.linePointIndicator;
        case m.snapPoint:
        return e.snapIndicator;
        default:
        return e.penIndicator
    }
}
}, {

key: "cleanUpPenIndicator",
value: function() {

    this.penIndicator  &&  (this.penIndicator.remove(), this.penIndicator = void 0)
}
}, {

key: "getIndicatorCircleRadius",
value: function() {

    return 4 / p.HSApp.View.SVG.Util.CanvasToScreenFactor(this.context)
}
}, {

key: "_mixinIndicatorStyles",
value: function() {

    this.styles = Object.assign(this.styles, {

        linePointIndicator: {

            fill: "#000",
            stroke: "#fff",
            "stroke-width": "1px",
            "vector-effect": "non-scaling-stroke",
            "pointer-events": "none"
        },
    redPenIndicator: {

        fill: "#f84b4d",
        stroke: "#ffffff",
        "stroke-width": "1px",
        "vector-effect": "non-scaling-stroke",
        "pointer-events": "none"
    },
snapIndicator: {

    fill: "#77FED5",
    stroke: "#000",
    "stroke-width": "1px",
    "vector-effect": "non-scaling-stroke",
    "pointer-events": "none"
}
})
}
}, {

key: "_getModelPoint",
value: function(e) {

    var t = [e.clientX, e.clientY];
    return new h.Vector2(p.HSApp.View.SVG.Util.ScreenPointToModel(t, this.canvas.context))
}
}, {

key: "_hideOffsetDimension",
value: function() {

    var e, t;
    null   == =  (e = this.offsetDimension)  ||  void 0   == =  e  ||  e.hide(), null   == =  (t = this.offsetDimension)  ||  void 0   == =  t  ||  t.draw()
}
}])
}(p.HSApp.Sketch2d.Gizmo.Sketch2dTemp)
}
