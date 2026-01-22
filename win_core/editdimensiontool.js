/**
 * Module: EditDimensionTool
 * Original ID: 213
 * Exports: EditDimensionTool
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
t.EditDimensionTool = void 0;
var a,
s = o(n(0)),
l = n(7),
h = n(8),
c = n(13),
u = n(5),
p = n(2);
a = u.Tool,
i(d, a),
Object.defineProperty(d.prototype, "attrs", {

    get: function() {

        return this.vshape.attrs
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(d.prototype, "robot", {

    get: function() {

        return this.attrs.robot
    },
enumerable: !1,
configurable: !0
}),
d.prototype.dbclick = function(e) {

    var t = this;
    a.prototype.dbclick.call(this, e),
    this.vshape = e.target;
    var n,
    r,
    i = e.target.attrs.data.dimInfo;
    this.view.dimManager.mode   == =  c.dimModeEnum.calculate ? this.showEditor(e.evt.pageX, e.evt.pageY, i.name, (function(n) {

        n.length < 1  ||  (i.name = n,
        t.view.dimManager.updateDimByName(n, i.value),
        t.view.refresh(),
        t.view.mometoManager.checkPoint(),
        t.view.eventBus.emit({

            type: l.EventType.dim_name_modified,
            payload: e
        }))
}
)) : (n = function(e) {

    e = h.UnitConvertion.Ins.unitlessLength(e),
    i.applyDiff(e),
    t.view.refresh(),
    t.view.mometoManager.checkPoint()
}
,
r = h.UnitConvertion.Ins.length(i.value),
h.DrawParams.Ins.customDimEditor  &&  p.SystemParam.isMobileDevice ? this.view.eventBus.emit({

    type: l.EventType.dim_edit,
    payload: {

        event: e.evt,
        initValue: r,
        onConfirm: n
    }
}) : this.showNumberEditor(e, r, n))
}
,
d.prototype.dragstart = function(e) {

    a.prototype.dragstart.call(this, e),
    this.vshape = e.target,
    this.prevPt = this.curPt
}
,
d.prototype.dragmove = function(e) {

    var t = this;
    a.prototype.dragmove.call(this, e),
    this.vshape  &&  p.ShapeHelper.restoreShapeMatrix(this.vshape),
    requestAnimationFrame((function() {

        var e;
        t.vshape  &&  (e = (e = s.default.vector(t.prevPt, t.curPt)).projectionOn(s.default.vector(t.robot.from, t.robot.to).rotate90CW()),
        t.robot.offset = t.robot.offset.add(e),
        t.robot.updatePoly(),
        t.robot.draw(t.view),
        t.view.refresh(),
        t.prevPt = t.curPt)
    }
))
}
,
d.prototype.mousedone = function(e) {

    this.view.mometoManager.checkPoint(),
    this.vshape = void 0,
    a.prototype.mousedone.call(this, e)
}
,
i = d;
function d(e) {

    var t = a.call(this, u.ToolType.editDimension, e)  ||  this;
    return t.view = e,
    t.prevPt = new s.default.Point,
    t
}
t.EditDimensionTool = i
}
