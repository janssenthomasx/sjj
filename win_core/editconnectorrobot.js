/**
 * Module: EditConnectorRobot
 * Original ID: 238
 * Exports: EditConnectorRobot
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
t.EditConnectorRobot = void 0;
var a,
s = o(n(0)),
l = n(2),
h = n(5);
a = h.Tool,
i(c, a),
c.prototype.dragstart = function(e) {

    a.prototype.dragstart.call(this, e),
    this.prevPt = this.curPt,
    this.vshape = e.target
}
,
c.prototype.dragmove = function(e) {

    var t = this;
    a.prototype.dragmove.call(this, e),
    l.ShapeHelper.restoreShapeMatrix(this.vshape),
    requestAnimationFrame((function() {

        var e, n;
        void 0  ! ==   t.vshape  &&  (e = t.vshape.attrs.robot.hostShape,
        n = t.vshape.attrs.data.cornerEdgeIndex,
        t.magneticPoint = t.detectSnaps(e.polygon.edge(n), e),
        t.doTask(),
        t.prevPt = t.curPt)
    }
))
}
,
c.prototype.doTask = function(e) {

    var t,
    n,
    r;
    void 0   == =  e  &&  (e = !1),
    void 0  ! ==   this.vshape  &&  (r = this.vshape.attrs.robot.hostShape,
    t = this.vshape.attrs.data.cornerEdgeIndex,
    n = r.polygon.edge(t),
    r = s.default.line(n.start, n.end),
    n = s.default.vector(this.prevPt, this.curPt),
    e  &&  this.magneticPoint  &&  (n = s.default.vector(this.magneticPoint.projectionOn(r), this.magneticPoint)),
    r = this.vshape.attrs.data.poly,
    this.vshape.attrs.robot.dragLength(r, t, n, this.view),
    this.view.shapeManager.refreshTotalHeight(),
    this.view.shapeManager.refreshTotalWidth())
}
,
c.prototype.mousedone = function(e) {

    this.hideSnaps(),
    void 0  ! ==   this.vshape  &&  (this.vshape.attrs.data.isMiddleShape  ||  (this.magneticPoint  &&  (this.curPt = this.magneticPoint),
    this.doTask(!0)),
    this.vshape = void 0,
    this.view.mometoManager.checkPoint(),
    a.prototype.mousedone.call(this, e))
}
,
i = c;
function c(e) {

    var t = a.call(this, h.ToolType.editConnectorRobot, e)  ||  this;
    return t.view = e,
    t.prevPt = new s.default.Point,
    t
}
t.EditConnectorRobot = i
}
