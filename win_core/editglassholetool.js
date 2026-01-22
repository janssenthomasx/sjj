/**
 * Module: EditGlassHoleTool
 * Original ID: 265
 * Exports: EditGlassHoleTool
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
);
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.EditGlassHoleTool = void 0;
var o,
a = n(7),
s = n(8),
l = n(2),
h = n(5),
c = n(1);
o = h.Tool,
i(u, o),
Object.defineProperty(u.prototype, "attrs", {

    get: function() {

        return this.vshape.attrs
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(u.prototype, "glassHole", {

    get: function() {

        return this.attrs.robot
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(u.prototype, "poly", {

    get: function() {

        return this.attrs.data.poly
    },
enumerable: !1,
configurable: !0
}),
u.prototype.dbclick = function(e) {

    o.prototype.dbclick.call(this, e),
    this.vshape = e.target,
    this.poly instanceof c.Text  &&  (s.DrawParams.Ins.customDimEditor  &&  l.SystemParam.isMobileDevice  &&  this.glassHole.style   == =  c.HoleStyle.Circle ? this.emitDimEdit(e.evt) : this.showTextEditor(e, this.glassHole.size, this.onConfirm.bind(this)))
}
,
u.prototype.dragstart = function(e) {

    o.prototype.dragstart.call(this, e),
    this.vshape = e.target
}
,
u.prototype.dragmove = function(e) {

    var t = this;
    o.prototype.dragmove.call(this, e),
    this.vshape  &&  l.ShapeHelper.restoreShapeMatrix(this.vshape),
    requestAnimationFrame((function() {

        t.vshape  &&  (t.glassHole.locate(t.curPt),
        t.glassHole.updatePoly(),
        t.glassHole.glass.draw(t.view))
    }
))
}
,
u.prototype.mousedone = function(e) {

    this.view.mometoManager.checkPoint(),
    this.vshape = void 0,
    o.prototype.mousedone.call(this, e)
}
,
u.prototype.emitDimEdit = function(e) {

    this.view.eventBus.emit({

        type: a.EventType.dim_edit,
        payload: {

            event: e,
            initValue: this.glassHole.size,
            onConfirm: this.onConfirm.bind(this),
            style: h.EditorStyle.Normal,
            isVertical: !1
        }
})
}
,
u.prototype.onConfirm = function(e) {

    this.glassHole.size = e,
    this.glassHole.updatePoly(),
    this.glassHole.glass.draw(this.view),
    this.view.mometoManager.checkPoint(),
    this.view.refresh()
}
,
i = u;
function u(e) {

    var t = o.call(this, h.ToolType.editGlassHole, e)  ||  this;
    return t.view = e,
    t
}
t.EditGlassHoleTool = i
}
