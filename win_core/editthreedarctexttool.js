/**
 * Module: EditThreedArcTextTool
 * Original ID: 267
 * Exports: EditThreedArcTextTool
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
t.EditThreedArcTextTool = void 0;
var a,
s = o(n(0)),
l = n(7),
h = n(8),
c = n(5),
u = n(2),
p = n(1);
a = c.Tool,
i(d, a),
Object.defineProperty(d.prototype, "frame", {

    get: function() {

        return this.vshape.attrs.robot
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(d.prototype, "text", {

    get: function() {

        return this.vshape.attrs.data.poly
    },
enumerable: !1,
configurable: !0
}),
d.prototype.getTextValue = function() {

    return +this.text.content.split(":")[1]
}
,
d.prototype.getTextType = function() {

    return this.text.content.split(":")[0]
}
,
d.prototype.dbclick = function(e) {

    var t = this;
    a.prototype.dbclick.call(this, e),
    this.vshape = e.target;
    var n = this.getTextValue();
    this.getTextType()  ! ==   h.DrawParams.Ins.lang("radius")  &&  (h.DrawParams.Ins.customDimEditor  &&  u.SystemParam.isMobileDevice ? this.emitThreedArc(e) : this.showNumberEditor(e, n, (function(e) {

        t.onConfirm(e)
    }
)))
}
,
d.prototype.emitThreedArc = function(e) {

    this.view.eventBus.emit({

        type: l.EventType.edit_threed_arc_text,
        payload: {

            event: e,
            initValue: this.getTextValue(),
            onConfirm: this.onConfirm.bind(this)
        }
})
}
,
d.prototype.onConfirm = function(e) {

    this.getTextValue()  ! ==   e  &&  (this.frame.updateDimText(this.getTextType(), e),
    this.frame.draw(this.view),
    p.TopView.optimize(this.view.shapeManager.shapem),
    this.view.mometoManager.checkPoint(),
    this.view.refresh())
}
,
d.prototype.dragstart = function(e) {

    a.prototype.dragstart.call(this, e),
    this.prevPt = this.curPt,
    this.vshape = e.target
}
,
d.prototype.dragmove = function(e) {

    a.prototype.dragmove.call(this, e);
    var t = this.curPt
    ,
    n = s.default.vector(t.x - this.prevPt.x, t.y - this.prevPt.y);
    u.ShapeHelper.restoreShapeMatrix(e.target),
    this.text.offVec = this.text.offVec.add(n),
    this.prevPt = t,
    this.frame.draw(this.view),
    this.view.refresh()
}
,
i = d;
function d(e) {

    var t = a.call(this, c.ToolType.editExtraDim, e)  ||  this;
    return t.view = e,
    t.prevPt = new s.default.Point,
    t
}
t.EditThreedArcTextTool = i
}
