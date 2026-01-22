/**
 * Module: EditLabelTool
 * Original ID: 214
 * Exports: EditLabelTool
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
t.EditLabelTool = void 0;
var a,
s = o(n(0)),
l = n(2),
h = n(5);
a = h.Tool,
i(c, a),
c.prototype.dragstart = function(e) {

    a.prototype.dragstart.call(this, e),
    this.prevPt = this.curPt,
    this.vshape = e.target,
    this.label = this.vshape.attrs.robot
}
,
c.prototype.dragmove = function(e) {

    var t = this;
    a.prototype.dragmove.call(this, e),
    void 0  ! ==   this.label  &&  (requestAnimationFrame((function() {

        t.vshape  &&  t.doTask()
    }
)),
l.ShapeHelper.restoreShapeMatrix(this.vshape))
}
,
c.prototype.mousedone = function(e) {

    void 0  ! ==   this.label  &&  (this.doTask(),
    this.view.mometoManager.checkPoint(),
    l.ShapeHelper.restoreShapeMatrix(this.vshape),
    this.label = void 0,
    this.vshape = void 0,
    a.prototype.mousedone.call(this, e))
}
,
c.prototype.doTask = function() {

    var e,
    t;
    void 0  ! ==   this.label  &&  (e = this.curPt,
    t = s.default.vector(e.x - this.prevPt.x, e.y - this.prevPt.y),
    this.label.offvec = this.label.offvec.add(t),
    this.label.updatePoly(),
    this.label.draw(this.view),
    this.prevPt = e)
}
,
i = c;
function c(e) {

    var t = a.call(this, h.ToolType.editLabel, e)  ||  this;
    return t.view = e,
    t.prevPt = new s.default.Point,
    t
}
t.EditLabelTool = i
}
