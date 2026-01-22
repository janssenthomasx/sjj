/**
 * Module: EditGlassHoleDimTool
 * Original ID: 266
 * Exports: EditGlassHoleDimTool
 */

function(e, t, n) {

    "use strict";
    var r,
    i = this  &&  this.__extends  ||  (r = function(e, t) {

        return (r = Object.setPrototypeOf  ||  {

            __proto__: []
        }instanceof Array  &&  function(e, t) {

        e.__proto__ = t
    }
 ||  function(e, t) {

    for (var n in t)
    t.hasOwnProperty(n)  &&  (e[n] = t[n])
}
)(e, t)
}
,
function(e, t) {

    function n() {

        this.constructor = e
    }
r(e, t),
e.prototype = null   == =  t ? Object.create(t) : (n.prototype = t.prototype,
new n)
}
),
o = this  &&  this.__importDefault  ||  function(e) {

    return e  &&  e.__esModule ? e : {

        default: e
    }
}
;
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.EditGlassHoleDimTool = void 0;
var a,
s = o(n(0)),
l = n(7),
h = n(2),
c = n(8),
u = n(5);
a = u.Tool,
i(p, a),
Object.defineProperty(p.prototype, "attrs", {

    get: function() {

        return this.vshape.attrs
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(p.prototype, "dim", {

    get: function() {

        return this.attrs.robot
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(p.prototype, "hole", {

    get: function() {

        return this.dim.parent
    },
enumerable: !1,
configurable: !0
}),
p.prototype.dbclick = function(e) {

    a.prototype.dbclick.call(this, e),
    this.vshape = e.target,
    c.DrawParams.Ins.customDimEditor  &&  h.SystemParam.isMobileDevice ? this.emitDimEdit(e.evt) : this.showNumberEditor(e, this.dim.value, this.onConfirm.bind(this))
}
,
p.prototype.dragstart = function(e) {

    a.prototype.dragstart.call(this, e),
    this.vshape = e.target,
    this.prevPt = this.curPt
}
,
p.prototype.dragmove = function(e) {

    var t = this;
    a.prototype.dragmove.call(this, e),
    this.vshape  &&  h.ShapeHelper.restoreShapeMatrix(this.vshape),
    requestAnimationFrame((function() {

        var e;
        t.vshape  &&  (e = (e = s.default.vector(t.prevPt, t.curPt)).projectionOn(s.default.vector(t.dim.from, t.dim.to).rotate90CW()),
        t.dim.offset = t.dim.offset.add(e),
        t.dim.updatePoly(),
        t.dim.draw(t.view),
        t.prevPt = t.curPt)
    }
))
}
,
p.prototype.mousedone = function(e) {

    this.view.mometoManager.checkPoint(),
    this.vshape = void 0,
    a.prototype.mousedone.call(this, e)
}
,
p.prototype.onConfirm = function(e) {

    var t = this.dim   == =  this.hole.hMarginDim;
    this.hole.constraint[t ? 0 : 1].distance = e,
    this.hole.updatePoly(),
    this.hole.glass.draw(this.view),
    this.view.refresh()
}
,
p.prototype.emitDimEdit = function(e) {

    this.view.eventBus.emit({

        type: l.EventType.dim_edit,
        payload: {

            event: e,
            initValue: c.UnitConvertion.Ins.length(this.dim.value),
            onConfirm: this.onConfirm.bind(this),
            style: u.EditorStyle.Normal,
            isVertical: !1
        }
})
}
,
i = p;
function p(e) {

    var t = a.call(this, u.ToolType.editGlassHoleDim, e)  ||  this;
    return t.view = e,
    t.prevPt = new s.default.Point,
    t
}
t.EditGlassHoleDimTool = i
}
