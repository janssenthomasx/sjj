/**
 * Module: EditSashTool
 * Original ID: 215
 * Exports: EditSashTool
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
t.EditSashTool = void 0;
var a,
s = o(n(0)),
l = n(2),
h = n(5);
a = h.Tool,
i(c, a),
Object.defineProperty(c.prototype, "editTarget", {

    get: function() {

        if (this.sash)
        return this.sash
    },
enumerable: !1,
configurable: !0
}),
c.prototype.dragstart = function(e) {

    a.prototype.dragstart.call(this, e),
    this.prevPt = this.curPt,
    this.vshape = e.target,
    e = this.vshape.attrs.robot,
    this.sash = e.parent
}
,
c.prototype.dragmove = function(e) {

    var t = this;
    a.prototype.dragmove.call(this, e),
    void 0  ! ==   this.sash  &&  (!this.editTarget  ||  this.editTarget.offvecEnabled ? requestAnimationFrame((function() {

        t.vshape  &&  t.doTask()
    }
)) : l.ShapeHelper.restoreShapeMatrix(this.vshape))
}
,
c.prototype.mousedone = function(e) {

    void 0  ! ==   this.sash  &&  (this.editTarget  &&  !this.editTarget.offvecEnabled  ||  (this.doTask(!0),
    this.view.mometoManager.checkPoint(),
    l.ShapeHelper.restoreShapeMatrix(this.vshape),
    this.sash = void 0,
    this.vshape = void 0,
    a.prototype.mousedone.call(this, e)))
}
,
c.prototype.doTask = function(e) {

    void 0   == =  e  &&  (e = !1);
    var t = this.curPt
    ,
    n = s.default.vector(t.x - this.prevPt.x, t.y - this.prevPt.y)
    ,
    r = this.editTarget;
    r  &&  (r.offvec = r.offvec.add(n),
    r.translate(n),
    this.vshape.attrs.robot.translate(n.invert()),
    e  &&  (r.polygon.translate(r.offvec.invert()),
    r.updatePoly(r.polygon),
    r.draw(this.view))),
    this.prevPt = t
}
,
i = c;
function c(e) {

    var t = a.call(this, h.ToolType.editSash, e)  ||  this;
    return t.view = e,
    t.prevPt = new s.default.Point,
    t
}
t.EditSashTool = i
}
