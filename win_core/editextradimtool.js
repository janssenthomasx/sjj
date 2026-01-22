/**
 * Module: EditExtraDimTool
 * Original ID: 231
 * Exports: EditExtraDimTool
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
t.EditExtraDimTool = void 0;
var a,
s = o(n(0)),
l = n(7),
h = n(8),
c = n(13),
u = n(5),
p = n(2),
d = n(1);
a = u.Tool,
i(f, a),
Object.defineProperty(f.prototype, "dim", {

    get: function() {

        return this.vshape.attrs.robot
    },
enumerable: !1,
configurable: !0
}),
f.prototype.dbclick = function(e) {

    var t = this;
    if (a.prototype.dbclick.call(this, e),
    this.vshape = e.target,
    this.dim) {

        if (this.view.dimManager.mode  ! ==   c.dimModeEnum.calculate) {

            if (this.dim instanceof d.ExtraDimHorizontal  ||  this.dim instanceof d.ExtraDimVertical) {

                var n = e.target.attrs.data.segs[2].length;
                return h.DrawParams.Ins.customDimEditor  &&  p.SystemParam.isMobileDevice ? void this.emitDimEdit(e.evt, n) : void this.showNumberEditor(e, n, this.onConfirm.bind(this))
            }
        return this.dim instanceof d.ExtraDimAngle ? h.DrawParams.Ins.customDimEditor  &&  p.SystemParam.isMobileDevice ? void this.emitDimEdit(e.evt, this.dim.value) : void this.showNumberEditor(e, this.dim.textNumber, this.onConfirm.bind(this)) : void 0
    }
this.showEditor(e.evt.pageX, e.evt.pageY, this.dim.name, (function(n) {

    n.length < 1  ||  (t.dim.name = n,
    t.view.dimManager.updateDimByName(n, t.dim.value),
    t.view.refresh(),
    t.view.mometoManager.checkPoint(),
    t.view.eventBus.emit({

        type: l.EventType.dim_name_modified,
        payload: e
    }))
}
))
}
}
,
f.prototype.dragstart = function(e) {

    a.prototype.dragstart.call(this, e),
    this.prevPt = this.curPt,
    this.vshape = e.target
}
,
f.prototype.dragmove = function(e) {

    a.prototype.dragmove.call(this, e);
    var t = this.curPt
    ,
    n = s.default.vector(t.x - this.prevPt.x, t.y - this.prevPt.y);
    p.ShapeHelper.restoreShapeMatrix(this.vshape),
    e = e.target.attrs.robot,
    e instanceof d.ExtraDimHorizontal ? n = n.projectionOn(s.default.vector(0, 1)) : e instanceof d.ExtraDimVertical  &&  (n = n.projectionOn(s.default.vector(1, 0))),
    e.offVec = e.offVec.add(n),
    this.prevPt = t,
    e.create(),
    e.draw(this.view.activeLayer),
    this.view.refresh()
}
,
f.prototype.mousedone = function(e) {

    this.view.mometoManager.checkPoint(),
    a.prototype.mousedone.call(this, e)
}
,
f.prototype.onConfirm = function(e) {

    this.dim.applyDiff(e),
    this.view.refresh(),
    this.view.mometoManager.checkPoint()
}
,
f.prototype.emitDimEdit = function(e, t) {

    this.view.eventBus.emit({

        type: l.EventType.dim_edit,
        payload: {

            event: e,
            initValue: t,
            onConfirm: this.onConfirm.bind(this)
        }
})
}
,
i = f;
function f(e) {

    var t = a.call(this, u.ToolType.editExtraDim, e)  ||  this;
    return t.view = e,
    t.prevPt = new s.default.Point,
    t
}
t.EditExtraDimTool = i
}
